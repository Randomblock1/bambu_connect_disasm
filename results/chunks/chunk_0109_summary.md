# Chunk 109

**Lines:** 103468-104650  
**File:** `chunk_0109.js`

---

- **Purpose**: Implements a Fetch API-compatible `Body` mixin and HTTP response/request body handling pipeline. Integrates a WebAssembly-based HTTP parser (likely `llhttp`) for high-performance streaming, manages stream lifecycle, cloning, MIME type extraction, and multipart/form-data parsing.
- **Key functions**: 
  - `func_unknown_1179883`: Detects test env (`JEST_WORKER_ID`), then compiles/instantiates a WASM HTTP parser module.
  - `func_unknown_1180xxx` series: WASM-to-JS bridge callbacks mapping parser events (`onBody`, `onHeaderField`, `onHeadersComplete`, etc.) to JS handlers.
  - `func_unknown_1174238`: Initializes the body/stream utility registry (`extractBody`, `cloneBody`, `mixinBody`, `webidl` checks).
  - `func_unknown_1174888`: Core `extractBody` logic; normalizes inputs (strings, buffers, `FormData`, streams) into `{stream, source, length}` tuples.
  - `func_unknown_1177801`: Parses `multipart/form-data` and `application/x-www-form-urlencoded` payloads.
  - `func_unknown_1177326`: Implements `cloneBody` via `stream.tee()` with GC-aware cleanup.
- **Data structures**: 
  - `Scope[745]`: Central registry for stream utilities (`isDisturbed`, `isErrored`, `kState`, `multipartFormDataParser`, `FinalizationRegistry`).
  - WASM callback map: `{wasm_on_url, wasm_on_status, wasm_on_message_begin, wasm_on_header_field, wasm_on_header_value, wasm_on_headers_complete, wasm_on_body, wasm_on_message_complete}`.
  - Body state tuple: `{stream, source, length}` returned by extraction routines.
- **External calls**: 
  - `WebAssembly.compile` / `WebAssembly.instantiate` (obfuscated via reversed hex: `706d6f63` → `comp`, `74736e69` → `inst`).
  - `process.env.JEST_WORKER_ID` & `process.version` (Node v18+ detection for `FinalizationRegistry`).
  - `Buffer.allocUnsafe`, `Buffer.byteLength`, `TextEncoder.encode`.
- **Interesting strings**: 
  - `"----formdata-undici-0"` (confirms vendored/polyfilled `undici` fetch implementation)
  - `"Response object has been garbage collected"`
  - `"Body is unusable: Body has already been read"`
  - `"Failed to parse body as FormData."`
  - `"Content-Type was not one of \"multipart/form-data\" or \"application/x-www-form-urlencoded\"."`
- **Red flags**: 
  - Heavy reliance on `FinalizationRegistry`/`WeakRef` for stream cancellation may cause resource leaks if GC is delayed or suppressed in long-running IoT contexts.
  - WASM HTTP parser integration bypasses standard JS parsing layers, creating potential parser differential vulnerabilities or memory corruption risks if bounds checks fail.
  - `undici`-derived code may carry unpatched CVEs if the vendored version is outdated.
  - Obfuscated property access (`<invalid-map:...>`) and register-style variables hinder static analysis of exact WASM imports and memory handling.
  - `Buffer.allocUnsafe(0)` usage indicates low-level memory patterns that could be risky if scaled or misused elsewhere.