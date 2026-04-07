# Chunk 108

**Lines:** 102219-103467  
**File:** `chunk_0108.js`

---

- **Purpose**: Low-level HTTP/1.1 client pipeline implementation. Handles raw request construction, body streaming (Buffer/Blob/Stream/FormData/Iterable), connection lifecycle management (keep-alive, WebSocket upgrade, pipelining), timeout routing, and error propagation. Forms the transport layer for the SDK's API communications.
- **Key functions**:
  - `func_unknown_1189177`: Core request dispatcher. Validates HTTP methods, extracts/normalizes request bodies, manually constructs HTTP/1.1 request strings, and routes to type-specific send handlers.
  - `func_unknown_1192295` / `1191871`: Body transmission handlers for Blob/Buffer payloads. Validates `content-length`, uses `cork`/`uncork` for atomic socket writes, and triggers `onBodySent`/`onRequestSent` callbacks.
  - `func_unknown_1190880`: Stream piping orchestrator. Attaches `data`/`end`/`error`/`drain` listeners, manages backpressure, and handles stream teardown/cleanup.
  - `func_unknown_1187199`: HTTP/1.1 client initializer. Creates connection state object (`version: "h1"`, `defaultPipelining: 1`), binds socket lifecycle events, and exposes `resume`/`destroy`/`busy` controls.
  - `func_unknown_1186889`: Timeout router. Dispatches logic for headers, body, and idle timeouts, triggering socket destruction on expiration.
  - `func_unknown_1189089`: Idempotency/safety checker for HTTP methods (`GET`, `HEAD`, `OPTIONS`, `TRACE`, `CONNECT`).
- **Data structures**:
  - Obfuscated state arrays (`Scope[738]`, `Scope[742]`, `Scope[744]`) holding request/connection context: `abort`, `socket`, `request`, `contentLength`, `client`, `expectsPayload`, `header`, `statusCode`, `shouldKeepAlive`, `timeoutType`.
  - Body type guards: `isBuffer`, `isBlobLike`, `isStream`, `isFormDataLike`, `isIterable`, `bodyLength`.
  - Error classes: `Scope[1][1980]` (generic), `Scope[1][1985]` (socket error), `Scope[1][1986]` (timeout error).
- **External calls**:
  - Node.js built-ins: `Buffer.from`, `process.emitWarning`, `setImmediate`, `DefineAccessorPropertyUnchecked`.
  - Stream/Socket APIs: `cork`, `uncork`, `resume`, `pause`, `destroy`, `on`/`off`/`removeListener`, `ref`/`unref`, `writableNeedDrain`.
  - Internal SDK/Undici-like utilities: `Scope[1][1977]` (helpers), `Scope[1][1982]` (error wrapper), `Scope[1][2041].call` (dispatcher).
- **Crypto/auth**: None in this chunk. Focus is strictly on HTTP transport and stream management.
- **Interesting strings**:
  - Protocol/Headers: `"HTTP/1.1\r\n"`, `"content-length:"`, `"connection: keep-alive\r\n"`, `"connection: close\r\n"`, `"connection: upgrade\r\nupgrade:"`, `"host:"`, `"\r\n\r\n"`, `"latin1"`
  - Methods: `PUT`, `POST`, `PATCH`, `QUERY`, `PROPFIND`, `PROPPATCH`, `HEAD`, `CONNECT`, `GET`, `OPTIONS`, `TRACE`
  - Errors/Warnings: `"UND_ERR_INFO"`, `"ECONNRESET"`, `"ERR_TLS_CERT_ALTNAME_INVALID"`, `"socket idle timeout"`, `"blob body must have content length"`, `"stream body cannot be pipelined"`
  - Config: `"h1"`, `defaultPipelining: 1`
- **Red flags**:
  - **CRLF Injection Risk**: Manual header/path concatenation (`r19 = (r19 + String(Scope[742][2]["path"]))`) without explicit sanitization could allow header injection if upstream validation is bypassed.
  - **Request Smuggling Potential**: `process.emitWarning` on `content-length` mismatch instead of hard-failing suggests lenient parsing that may diverge from backend proxy behavior.
  - **Obfuscated `undici` Fingerprint**: `UND_ERR_INFO`, `h1` versioning, and pipelining logic strongly indicate a heavily minified `undici` or fork. Known CVEs in older `undici` versions (e.g., header parsing, pipelining desync) should be cross-referenced.
  - **Raw Socket Manipulation**: Direct `cork`/`uncork` and manual `\r\n` injection bypass standard HTTP library abstractions, increasing surface for stream exhaustion or protocol desync attacks.
  - **TLS Validation Bypass Vector**: Explicit check for `ERR_TLS_CERT_ALTNAME_INVALID` implies custom certificate validation logic that may be improperly configured or overridable.