#!/usr/bin/env python3
"""
analyze.py -- Decompiled JS analyzer via OpenRouter + Qwen3.6-plus
Usage: python analyze.py <file.js> [--api-key KEY] [--chunk-tokens 8000] [--output report.md]
"""

import re
import sys
import json
import time
import argparse
import textwrap
from pathlib import Path

import httpx

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------

MODEL = "qwen/qwen3.6-plus:free"
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
DEFAULT_CHUNK_TOKENS = 8000   # ~8k tokens per chunk
CHARS_PER_TOKEN = 4           # rough estimate

RETRY_DELAY = 5               # seconds base, doubles each attempt
MAX_RETRY_DELAY = 120         # cap at 2 minutes

# OpenRouter free tier limits
RATE_LIMIT_PER_MINUTE = 20
DAILY_REQUEST_LIMIT = 1000
SYNTHESIS_REQUEST_OVERHEAD = 20  # metadata + synthesis rounds + tool calls

# Model context/output config
# Qwen3.6-plus supports 1M context; cap at 500k to be safe.
# Each get_chunk call adds ~chunk_tokens to context, so budget accordingly.
MODEL_CONTEXT_LIMIT = 500_000   # tokens
MODEL_MAX_OUTPUT = 32_768       # tokens -- request this for synthesis
SYNTHESIS_CHUNK_ANALYSIS_TOKENS = 8_000  # tokens per chunk summary (conservative)


# ---------------------------------------------------------------------------
# Rate limiter -- sliding window
# ---------------------------------------------------------------------------

class RateLimiter:
    def __init__(self, per_minute: int = RATE_LIMIT_PER_MINUTE):
        self.per_minute = per_minute
        self.timestamps: list[float] = []

    def wait(self):
        while True:
            now = time.monotonic()
            self.timestamps = [t for t in self.timestamps if now - t < 60.0]
            if len(self.timestamps) < self.per_minute:
                self.timestamps.append(now)
                return
            wait_for = 60.0 - (now - self.timestamps[0]) + 0.1
            print(f"  [rate limit] {len(self.timestamps)}/{self.per_minute} req/min -- "
                  f"waiting {wait_for:.1f}s ...", file=sys.stderr)
            time.sleep(wait_for)


_rate_limiter = RateLimiter()


# ---------------------------------------------------------------------------
# Phase 1: Metadata extraction
# ---------------------------------------------------------------------------

def extract_metadata(source: str) -> dict:
    urls = sorted(set(re.findall(r'https?://[^\s"\'`>),;\\]{4,}', source)))
    strings = sorted(set(re.findall(r'(?<![<\w])"([^"\\]{8,})"', source)))
    api_paths = sorted(set(re.findall(r'["\'](/[\w/\-_\.]+(?:/[\w/\-_\.]+)+)["\']', source)))
    func_names = sorted(set(re.findall(
        r'(?:function\s+([\w$]+)|(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s+)?(?:function|\())',
        source
    )))
    func_names_flat = [a or b for a, b in func_names if a or b]
    classes = sorted(set(re.findall(r'\b([A-Z][a-zA-Z0-9]{2,})\b', source)))[:200]
    crypto = sorted(set(re.findall(
        r'\b(crypto|subtle|encrypt|decrypt|sign|verify|hash|hmac|aes|rsa|sha[0-9]*|md5|base64|btoa|atob)\b',
        source, re.IGNORECASE
    )))
    network = sorted(set(re.findall(
        r'\b(fetch|XMLHttpRequest|axios|WebSocket|EventSource|navigator\.sendBeacon)\b', source
    )))
    storage = sorted(set(re.findall(
        r'\b(localStorage|sessionStorage|indexedDB|cookie|document\.cookie)\b', source
    )))
    return {
        "urls": urls[:100],
        "api_paths": api_paths[:100],
        "strings_sample": strings[:150],
        "function_names": func_names_flat[:300],
        "class_names": classes,
        "crypto_apis": crypto,
        "network_apis": network,
        "storage_apis": storage,
    }


def format_metadata_raw(meta: dict) -> str:
    sections = []
    def add(title, items):
        if items:
            sections.append("### " + title + "\n" + "\n".join("  - " + str(i) for i in items))
    add("URLs", meta["urls"])
    add("API paths", meta["api_paths"])
    add("String literals (sample)", meta["strings_sample"])
    add("Named functions (sample)", meta["function_names"][:200])
    add("Crypto/hashing APIs", meta["crypto_apis"])
    add("Network APIs", meta["network_apis"])
    add("Storage APIs", meta["storage_apis"])
    return "\n\n".join(sections)


METADATA_SUMMARIZE_SYSTEM = textwrap.dedent("""\
    You are a reverse engineering assistant. You have been given raw metadata
    extracted from a large decompiled JavaScript file: URLs, API paths, string
    literals, function names, and API usage patterns.

    Produce a SHORT, dense summary (aim for ~200-300 words) that captures:
    - What this application appears to be / do overall
    - Key external services or domains it communicates with
    - Notable API endpoints or paths
    - Authentication or crypto patterns apparent from the metadata
    - Anything else a security researcher should know going in

    Do NOT just list things -- synthesize and interpret. Be terse.
""")


def summarize_metadata(meta: dict, api_key: str) -> str:
    raw = format_metadata_raw(meta)
    messages = [
        {"role": "system", "content": METADATA_SUMMARIZE_SYSTEM},
        {"role": "user", "content": "Here is the extracted metadata:\n\n" + raw},
    ]
    summary = call_openrouter_with_retry(messages, api_key, label="metadata summary")
    return "## Global Context (metadata summary)\n\n" + summary


# ---------------------------------------------------------------------------
# Phase 2: Function-boundary splitting
# ---------------------------------------------------------------------------

FUNC_START_RE = re.compile(
    r'^(?:'
    r'(?:async\s+)?function\s+\w+'
    r'|(?:const|let|var)\s+\w+\s*=\s*(?:async\s+)?(?:function|\()'
    r'|class\s+\w+'
    r'|\w[\w$.]*\.prototype\.\w+\s*='
    r')',
    re.MULTILINE
)


def split_on_functions(source: str, max_chars: int) -> list[dict]:
    lines = source.splitlines(keepends=True)
    total_lines = len(lines)

    boundary_lines = set()
    for i, line in enumerate(lines):
        if FUNC_START_RE.match(line.lstrip()):
            boundary_lines.add(i)

    chunks = []
    chunk_start = 0
    current_chars = 0

    for i, line in enumerate(lines):
        current_chars += len(line)
        if current_chars >= max_chars and i > chunk_start:
            lookahead = min(i + 200, total_lines)
            split_at = next((j for j in range(i, lookahead) if j in boundary_lines), i)
            chunk_text = "".join(lines[chunk_start:split_at])
            if chunk_text.strip():
                chunks.append({
                    "index": len(chunks),
                    "start_line": chunk_start + 1,
                    "end_line": split_at,
                    "text": chunk_text,
                })
            chunk_start = split_at
            current_chars = sum(len(lines[k]) for k in range(split_at, min(split_at + 10, total_lines)))

    remainder = "".join(lines[chunk_start:])
    if remainder.strip():
        chunks.append({
            "index": len(chunks),
            "start_line": chunk_start + 1,
            "end_line": total_lines,
            "text": remainder,
        })

    return chunks


# ---------------------------------------------------------------------------
# OpenRouter API
# ---------------------------------------------------------------------------

def call_openrouter(
    messages: list[dict],
    api_key: str,
    tools: list[dict] | None = None,
    temperature: float = 0.3,
    max_tokens: int = 2048,
) -> dict:
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://github.com/Randomblock1/bambu_connect_disasm",
        "X-Title": "JS Decompilation Analyzer",
    }
    payload = {
        "model": MODEL,
        "messages": messages,
        "temperature": temperature,
        "max_tokens": max_tokens,
    }
    if tools:
        payload["tools"] = tools

    attempt = 0
    while True:
        _rate_limiter.wait()
        try:
            resp = httpx.post(OPENROUTER_URL, json=payload, headers=headers, timeout=120)

            if resp.status_code == 429:
                retry_after = resp.headers.get("Retry-After")
                wait = min(float(retry_after) + 1.0 if retry_after else RETRY_DELAY * (2 ** min(attempt, 6)),
                           MAX_RETRY_DELAY)
                print(f"  [429] Rate limited -- waiting {wait:.0f}s (attempt {attempt+1}) ...", file=sys.stderr)
                time.sleep(wait)
                attempt += 1
                continue

            resp.raise_for_status()
            return resp.json()

        except httpx.ConnectError:
            wait = min(RETRY_DELAY * (attempt + 1), MAX_RETRY_DELAY)
            print(f"  [network unreachable] attempt {attempt+1} -- retrying in {wait}s ...", file=sys.stderr)
            time.sleep(wait)
            attempt += 1

        except httpx.ReadTimeout:
            wait = min(RETRY_DELAY * (attempt + 1), MAX_RETRY_DELAY)
            print(f"  [timeout] attempt {attempt+1} -- retrying in {wait}s ...", file=sys.stderr)
            time.sleep(wait)
            attempt += 1

        except httpx.HTTPStatusError as e:
            wait = min(RETRY_DELAY * (attempt + 1), MAX_RETRY_DELAY)
            print(f"  [HTTP {e.response.status_code}] attempt {attempt+1} -- retrying in {wait}s ...",
                  file=sys.stderr)
            time.sleep(wait)
            attempt += 1


def extract_text(response: dict) -> str:
    try:
        return response["choices"][0]["message"]["content"] or ""
    except (KeyError, IndexError):
        return ""


def call_openrouter_with_retry(
    messages: list[dict],
    api_key: str,
    tools: list[dict] | None = None,
    temperature: float = 0.3,
    max_tokens: int = 2048,
    label: str = "request",
) -> str:
    """call_openrouter + retry until we get non-empty text back."""
    attempt = 0
    while True:
        resp = call_openrouter(messages, api_key, tools=tools,
                               temperature=temperature, max_tokens=max_tokens)
        text = extract_text(resp)
        finish_reason = resp.get("choices", [{}])[0].get("finish_reason", "unknown")
        if text.strip():
            return text
        print(f"  [{label}] Empty response (finish_reason={finish_reason}), "
              f"retrying (attempt {attempt+1}) ...", file=sys.stderr)
        time.sleep(min(RETRY_DELAY * (attempt + 1), MAX_RETRY_DELAY))
        attempt += 1


def extract_tool_calls(response: dict) -> list[dict]:
    try:
        msg = response["choices"][0]["message"]
        return msg.get("tool_calls", []) or []
    except (KeyError, IndexError):
        return []


# ---------------------------------------------------------------------------
# Phase 3: Per-chunk analysis
# ---------------------------------------------------------------------------

CHUNK_SYSTEM = textwrap.dedent("""\
    You are a reverse engineering assistant analyzing decompiled JavaScript.
    The code may be malformed, use placeholder syntax like <undefined> or <unknown>,
    and have mangled variable names. Do your best to infer intent from what is readable.

    For each chunk you receive, produce a concise structured summary:
    - **Purpose**: What this section of code appears to do
    - **Key functions**: Names and brief descriptions of significant functions
    - **Data structures**: Any notable objects, schemas, or state shapes
    - **External calls**: API endpoints, fetch calls, WebSocket usage
    - **Crypto/auth**: Any authentication, encryption, or signing logic
    - **Interesting strings**: Hardcoded values worth noting
    - **Red flags**: Anything suspicious, obfuscated, or security-relevant

    Be terse. Omit sections that have nothing to report. Use bullet points.
""")


def analyze_chunk(chunk: dict, global_context: str, api_key: str) -> str:
    header = f"[Chunk {chunk['index']+1} -- lines {chunk['start_line']}-{chunk['end_line']}]"
    user_content = (
        f"{global_context}\n\n---\n\n"
        f"Now analyze this chunk:\n\n{header}\n\n"
        f"```javascript\n{chunk['text']}\n```"
    )
    messages = [
        {"role": "system", "content": CHUNK_SYSTEM},
        {"role": "user", "content": user_content},
    ]
    return call_openrouter_with_retry(messages, api_key, label=f"chunk {chunk['index']+1}")


# ---------------------------------------------------------------------------
# Phase 3b: Distilled summary
# ---------------------------------------------------------------------------

DISTILL_SYSTEM = textwrap.dedent("""\
    You are a reverse engineering assistant. You have been given per-chunk summaries
    of an entire decompiled JavaScript file, plus a global context summary.

    Produce a distilled reference document in Markdown that a security researcher
    can use as a quick-reference map of the codebase. It should be dense but
    navigable -- not a wall of text.

    Structure it as:
    ## Overview
    2-3 sentences on what the app does overall.

    ## Architecture Map
    A quick breakdown of major functional areas and which chunks cover them
    (e.g. "Chunks 12-18: authentication and token handling").

    ## Key Findings
    Bullet list of the most security-relevant discoveries: hardcoded values,
    crypto patterns, suspicious endpoints, notable data flows.

    ## Chunk Index
    A one-line summary per chunk: "Chunk N (lines X-Y): <what it does>"
    Keep each line under 15 words.

    This document will be used as a starting point for deeper investigation.
    Prioritize clarity and navigability over completeness.
""")


def distill_summaries(
    global_context: str,
    chunk_summaries: list[str],
    chunks: list[dict],
    api_key: str,
) -> str:
    summaries_text = "\n\n".join(
        f"### Chunk {c['index']+1} (lines {c['start_line']}-{c['end_line']})\n{s}"
        for c, s in zip(chunks, chunk_summaries)
    )
    user_content = (
        f"{global_context}\n\n---\n\n"
        f"## All Chunk Summaries\n\n{summaries_text}"
    )
    messages = [
        {"role": "system", "content": DISTILL_SYSTEM},
        {"role": "user", "content": user_content},
    ]
    return call_openrouter_with_retry(messages, api_key, max_tokens=MODEL_MAX_OUTPUT, label="distill")


# ---------------------------------------------------------------------------
# Phase 4: Synthesis with tool use
# ---------------------------------------------------------------------------

TOOL_CALL_WARNING_THRESHOLD = 15

GET_CHUNK_TOOL = {
    "type": "function",
    "function": {
        "name": "get_chunk",
        "description": "Retrieve the raw decompiled source of a chunk by zero-based index.",
        "parameters": {
            "type": "object",
            "properties": {
                "chunk_index": {
                    "type": "integer",
                    "description": "Zero-based index of the chunk to retrieve",
                }
            },
            "required": ["chunk_index"],
        },
    },
}


def compute_get_chunk_budget(
    chunk_tokens: int,
    global_context_chars: int,
    summaries: list[str],
) -> int:
    """
    Estimate how many get_chunk calls can fit before hitting MODEL_CONTEXT_LIMIT.
    Uses actual summary sizes rather than chunk source sizes.
    """
    global_context_tokens = global_context_chars // CHARS_PER_TOKEN
    summaries_tokens = sum(len(s) for s in summaries) // CHARS_PER_TOKEN
    overhead = global_context_tokens + summaries_tokens + MODEL_MAX_OUTPUT
    remaining = MODEL_CONTEXT_LIMIT - overhead
    if remaining <= 0:
        return 0
    return max(0, remaining // chunk_tokens)


def run_synthesis(
    global_context: str,
    chunk_summaries: list[str],
    chunks: list[dict],
    api_key: str,
    chunk_tokens: int = DEFAULT_CHUNK_TOKENS,
) -> str:
    get_chunk_budget = compute_get_chunk_budget(
        chunk_tokens, len(global_context), chunk_summaries
    )
    print(f"  Synthesis: get_chunk budget = {get_chunk_budget} calls "
          f"(context limit: {MODEL_CONTEXT_LIMIT:,} tokens)", file=sys.stderr)

    summaries_text = "\n\n".join(
        f"### Chunk {c['index']+1} (lines {c['start_line']}-{c['end_line']})\n{s}"
        for c, s in zip(chunks, chunk_summaries)
    )
    system_prompt = textwrap.dedent(f"""\
        You are a reverse engineering assistant. You have been given:
        1. A brief global context about the full decompiled JavaScript file
        2. Per-chunk summaries covering the entire file ({len(chunks)} chunks total)
        3. A tool `get_chunk` that retrieves the raw source of any specific chunk
           by its zero-based index

        Context budget: you may call get_chunk up to {get_chunk_budget} times before
        the context window fills. Use this budget on the highest-value chunks --
        those with auth logic, crypto, hardcoded secrets, suspicious network calls,
        or anything the summary flags as notable.

        Before writing the report, identify the most interesting chunks and call
        get_chunk on them to read the actual code. Then write the full report.

        Produce a comprehensive reverse engineering report in clean Markdown covering:
        - Overall purpose and architecture
        - Authentication and authorization mechanisms
        - Network communication (endpoints, protocols, data formats)
        - Cryptography and key handling
        - Data storage and persistence
        - Security concerns or vulnerabilities
        - Notable hardcoded values, secrets, or configuration

        Write in depth. You have up to {MODEL_MAX_OUTPUT:,} output tokens -- use them.
    """)

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": f"{global_context}\n\n---\n\n## Chunk Summaries\n\n{summaries_text}"},
    ]

    total_tool_calls = 0
    accumulated_text = []

    while True:
        resp = call_openrouter(messages, api_key, tools=[GET_CHUNK_TOOL], max_tokens=MODEL_MAX_OUTPUT)
        tool_calls = extract_tool_calls(resp)
        assistant_text = extract_text(resp)
        finish_reason = resp.get("choices", [{}])[0].get("finish_reason", "unknown")

        if assistant_text:
            accumulated_text.append(assistant_text)

        print(f"  [synthesis] finish_reason={finish_reason}, "
              f"tool_calls={len(tool_calls)}, text_len={len(assistant_text)}", file=sys.stderr)

        if finish_reason == "length" and not tool_calls:
            print("  [synthesis] Output truncated -- sending continuation prompt ...", file=sys.stderr)
            messages.append(resp["choices"][0]["message"])
            messages.append({"role": "user", "content": "Continue writing the report from where you left off."})
            continue

        if not tool_calls:
            if not assistant_text.strip() and finish_reason in ("unknown", "error", ""):
                print(f"  [synthesis] Empty response (finish_reason={finish_reason}), retrying ...",
                      file=sys.stderr)
                time.sleep(RETRY_DELAY)
                continue
            result = "\n\n".join(accumulated_text)
            if not result.strip():
                print("  [synthesis] WARNING: empty report. Raw response:", file=sys.stderr)
                print(json.dumps(resp, indent=2)[:2000], file=sys.stderr)
            return result

        messages.append(resp["choices"][0]["message"])

        for tc in tool_calls:
            total_tool_calls += 1
            if total_tool_calls == TOOL_CALL_WARNING_THRESHOLD:
                print(f"  [synthesis] Warning: {total_tool_calls} get_chunk calls made -- "
                      f"still running. Ctrl+C to abort if needed.", file=sys.stderr)

            fn = tc.get("function", {})
            call_id = tc.get("id", "")
            try:
                args = json.loads(fn.get("arguments", "{}"))
                idx = int(args["chunk_index"])
                if 0 <= idx < len(chunks):
                    result = (
                        f"[Chunk {idx+1} -- lines {chunks[idx]['start_line']}-{chunks[idx]['end_line']}]\n\n"
                        f"```javascript\n{chunks[idx]['text']}\n```"
                    )
                    print(f"  [synthesis] get_chunk({idx}) -- call #{total_tool_calls}", file=sys.stderr)
                else:
                    result = f"Error: chunk_index {idx} out of range (0-{len(chunks)-1})"
            except Exception as e:
                result = f"Error retrieving chunk: {e}"

            messages.append({
                "role": "tool",
                "tool_call_id": call_id,
                "content": result,
            })


# ---------------------------------------------------------------------------
# File output helpers
# ---------------------------------------------------------------------------

def write_chunk_files(chunks: list[dict], summaries: list[str], chunks_dir: Path):
    """Write per-chunk source and summary files to chunks_dir."""
    chunks_dir.mkdir(exist_ok=True)
    for chunk, summary in zip(chunks, summaries):
        idx = chunk["index"]
        name = f"chunk_{idx+1:04d}"
        # Raw source
        (chunks_dir / f"{name}.js").write_text(chunk["text"], encoding="utf-8")
        # Summary as markdown with frontmatter
        md = (
            f"# Chunk {idx+1}\n\n"
            f"**Lines:** {chunk['start_line']}-{chunk['end_line']}  \n"
            f"**File:** `{name}.js`\n\n"
            f"---\n\n{summary}"
        )
        (chunks_dir / f"{name}_summary.md").write_text(md, encoding="utf-8")


# ---------------------------------------------------------------------------
# Progress helpers
# ---------------------------------------------------------------------------

def load_progress(progress_path: Path) -> dict:
    if progress_path.exists():
        try:
            return json.loads(progress_path.read_text())
        except Exception:
            pass
    return {"summaries": {}}


def save_progress(progress_path: Path, state: dict):
    progress_path.write_text(json.dumps(state, indent=2))


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    parser = argparse.ArgumentParser(description="Analyze decompiled JS with Qwen via OpenRouter")
    parser.add_argument("file", help="Path to decompiled JS file")
    parser.add_argument("--api-key", help="OpenRouter API key (or set OPENROUTER_API_KEY env var)")
    parser.add_argument("--chunk-tokens", type=int, default=DEFAULT_CHUNK_TOKENS,
                        help=f"Approximate tokens per chunk (default: {DEFAULT_CHUNK_TOKENS})")
    parser.add_argument("--output", default="report.md", help="Output report path (default: report.md)")
    parser.add_argument("--skip-to-synthesis", metavar="SUMMARIES_JSON",
                        help="Skip chunk analysis and load summaries from a JSON file")
    parser.add_argument("--yes", action="store_true",
                        help="Skip confirmation prompts")
    args = parser.parse_args()

    import os
    api_key = args.api_key or os.environ.get("OPENROUTER_API_KEY")
    if not api_key:
        print("ERROR: Provide --api-key or set OPENROUTER_API_KEY", file=sys.stderr)
        sys.exit(1)

    source_path = Path(args.file)
    if not source_path.exists():
        print(f"ERROR: File not found: {args.file}", file=sys.stderr)
        sys.exit(1)

    output_path = Path(args.output)
    progress_path = output_path.with_suffix(".progress.json")
    context_path = output_path.with_suffix(".context.md")
    summaries_json_path = output_path.with_suffix(".summaries.json")
    distilled_path = output_path.with_suffix(".distilled.md")
    chunks_dir = output_path.parent / "chunks"

    print(f"Reading {source_path} ...", file=sys.stderr)
    source = source_path.read_text(encoding="utf-8", errors="replace")
    print(f"  {len(source):,} chars", file=sys.stderr)

    # Split first so we can estimate costs before any API calls
    max_chars = args.chunk_tokens * CHARS_PER_TOKEN
    print(f"Splitting into chunks (~{args.chunk_tokens} tokens / {max_chars} chars each) ...", file=sys.stderr)
    chunks = split_on_functions(source, max_chars)
    print(f"  {len(chunks)} chunks", file=sys.stderr)

    if args.skip_to_synthesis:
        progress = {"summaries": {}}
    else:
        progress = load_progress(progress_path)

    already_done = len(progress["summaries"])
    remaining_chunks = len(chunks) - already_done
    estimated_requests = remaining_chunks + SYNTHESIS_REQUEST_OVERHEAD
    if not context_path.exists():
        estimated_requests += 1

    if estimated_requests > DAILY_REQUEST_LIMIT and not args.yes:
        print(f"\n  WARNING: Daily request limit may be exceeded.", file=sys.stderr)
        print(f"   Chunks total:     {len(chunks)}", file=sys.stderr)
        print(f"   Already done:     {already_done}", file=sys.stderr)
        print(f"   Remaining:        {remaining_chunks}", file=sys.stderr)
        print(f"   Overhead:         ~{SYNTHESIS_REQUEST_OVERHEAD}", file=sys.stderr)
        print(f"   Estimated total:  ~{estimated_requests}", file=sys.stderr)
        print(f"   Daily limit:      {DAILY_REQUEST_LIMIT}", file=sys.stderr)
        print(f"\n   Progress saves after every chunk -- re-run tomorrow to resume.", file=sys.stderr)
        if input("\n   Continue anyway? [y/N] ").strip().lower() != "y":
            print("Aborted.", file=sys.stderr)
            sys.exit(0)
    elif estimated_requests > DAILY_REQUEST_LIMIT * 0.8:
        print(f"  Note: ~{estimated_requests} requests estimated "
              f"({estimated_requests * 100 // DAILY_REQUEST_LIMIT}% of daily limit).", file=sys.stderr)

    # Phase 1: Metadata
    print("Extracting metadata ...", file=sys.stderr)
    meta = extract_metadata(source)
    print(f"  {len(meta['urls'])} URLs, {len(meta['function_names'])} functions, "
          f"{len(meta['api_paths'])} API paths", file=sys.stderr)

    if context_path.exists():
        print(f"  Reusing cached context from {context_path}", file=sys.stderr)
        global_context = context_path.read_text()
    else:
        print("  Summarizing metadata via LLM ...", file=sys.stderr)
        global_context = summarize_metadata(meta, api_key)
        context_path.write_text(global_context)
        print(f"  Saved to {context_path} ({len(global_context)} chars)", file=sys.stderr)

    # Phase 3: Chunk analysis
    if args.skip_to_synthesis:
        print(f"Loading summaries from {args.skip_to_synthesis} ...", file=sys.stderr)
        raw = json.loads(Path(args.skip_to_synthesis).read_text())
        summaries = raw if isinstance(raw, list) else [raw["summaries"][str(i)] for i in range(len(chunks))]
    else:
        for i, chunk in enumerate(chunks):
            key = str(i)
            if key in progress["summaries"]:
                print(f"  Chunk {i+1}/{len(chunks)} already done, skipping.", file=sys.stderr)
                continue
            print(f"  Analyzing chunk {i+1}/{len(chunks)} "
                  f"(lines {chunk['start_line']}-{chunk['end_line']}) ...", file=sys.stderr)
            summary = analyze_chunk(chunk, global_context, api_key)
            progress["summaries"][key] = summary
            save_progress(progress_path, progress)

        summaries = [progress["summaries"][str(i)] for i in range(len(chunks))]
        summaries_json_path.write_text(json.dumps(summaries, indent=2))
        print(f"  All summaries complete. Saved to {summaries_json_path}", file=sys.stderr)

    # Write per-chunk files
    print(f"Writing per-chunk files to {chunks_dir}/ ...", file=sys.stderr)
    write_chunk_files(chunks, summaries, chunks_dir)
    print(f"  {len(chunks)} source + {len(chunks)} summary files written.", file=sys.stderr)

    # Distilled summary
    if distilled_path.exists():
        print(f"  Reusing cached distilled summary from {distilled_path}", file=sys.stderr)
    else:
        print("Generating distilled summary ...", file=sys.stderr)
        distilled = distill_summaries(global_context, summaries, chunks, api_key)
        distilled_path.write_text(distilled, encoding="utf-8")
        print(f"  Saved to {distilled_path}", file=sys.stderr)

    # Phase 4: Synthesis
    print("Running synthesis ...", file=sys.stderr)
    report = run_synthesis(global_context, summaries, chunks, api_key, args.chunk_tokens)

    output_path.write_text(report, encoding="utf-8")
    print(f"\nDone. Output files:", file=sys.stderr)
    print(f"  {output_path}        -- full synthesis report", file=sys.stderr)
    print(f"  {distilled_path}   -- distilled reference (for Claude etc.)", file=sys.stderr)
    print(f"  {chunks_dir}/        -- per-chunk source + summaries", file=sys.stderr)

    if progress_path.exists():
        progress_path.unlink()

    print(report[:2000])


if __name__ == "__main__":
    main()
