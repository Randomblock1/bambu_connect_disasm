# Chunk 97

**Lines:** 91013-92221  
**File:** `chunk_0097.js`

---

- **Purpose**: Implements a low-level, custom HTTP/Fetch transport layer (structurally identical to `undici`'s fetch implementation). Handles request dispatching, response streaming, progress tracking, connection lifecycle management, and abort/termination logic for the SDK's network operations.
- **Key functions**:
  - `func_unknown_1271164`: Module initializer; populates `Scope[651]` with networking utilities (CORS checks, URL parsing, header handling, stream helpers) and detects runtime environment (`node` vs `undici`).
  - `func_unknown_1272661` / `1272757` / `1272891`: Fetch controller constructor and state machine. Manages transitions (`ongoing` → `aborted`/`terminated`), connection teardown, and event emission.
  - `func_unknown_1284590`: Core async fetch orchestrator. Sets up request context, initializes a `ReadableStream` for the response body, handles aborts, and returns the final response object.
  - `func_unknown_1286188`: Async generator loop that pulls response body chunks, tracks decoded size, and enqueues data to the stream.
  - `func_unknown_1287032`: Constructs the dispatch payload and attaches HTTP lifecycle callbacks (`onConnect`, `onData`, `onHeaders`, `onComplete`, `onError`, `onUpgrade`) before invoking the dispatcher.
- **Data structures**:
  - `Scope[651]`: Central registry for networking helpers (`corsCheck`, `filterResponse`, `HeadersList`, `urlIsLocal`, `webidl`, `STATUS_CODES`, etc.).
  - Request/Response Context (`Scope[652]`/`Scope[653]`): Holds `controller`, `request`, `timingInfo`, `cache`, `mode`, `stream`, `source`, `length`.
  - Progress/State Objects: `{lengthComputable, loaded, total}` for `ProgressEvent`; `FileReader` symbol keys (`kState`, `kResult`, `kError`, `kAborted`).
  - Dispatcher Payload: `{path, method, headers, maxRedirections: 0, upgrade, body}` + callback map for HTTP lifecycle events.
- **External calls**:
  - `Scope[662][3]["dispatch"](...)`: Low-level HTTP dispatch invocation (likely `undici` client or equivalent).
  - Runtime detection: `__UNDICI_IS_NODE__`, `esbuildDetection`.
  - Web/Node APIs: `ReadableStream`, `Uint8Array`, `Promise`, `Symbol.asyncIterator`, `AbortError`.
- **Crypto/auth**: None present in this chunk.
- **Interesting strings**:
  - `"undici"`, `"node"`, `__UNDICI_IS_NODE__`, `esbuildDetection`
  - `"AbortError"`, `"The operation was aborted."`
  - `"maxRedirections": 0`
  - `"websocket"`, `"GET"`, `"HEAD"`
  - `"ProgressEvent constructor"`, `"FileReader state/result/error"`
- **Red flags**:
  - Aggressive obfuscation of standard Fetch/Undici internals obscures potential modifications to request/response handling or security bypasses.
  - `maxRedirections: 0` explicitly disables automatic redirects, likely to manually intercept/manipulate 3xx responses or bypass standard redirect validation.
  - Custom async generator stream handling lacks visible backpressure limits or payload size caps, creating potential DoS/memory exhaustion vectors on large responses.
  - Cross-runtime detection (`__UNDICI_IS_NODE__`) implies divergent behavior between Node.js and browser environments, which may lead to inconsistent security controls or CORS handling.
  - Direct dispatcher callback hooks (`onData`, `onHeaders`) could be targeted for request/response tampering if upstream integrity checks are weak or absent.