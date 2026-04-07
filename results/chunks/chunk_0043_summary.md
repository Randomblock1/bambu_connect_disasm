# Chunk 43

**Lines:** 14920-16783  
**File:** `chunk_0043.js`

---

- **Purpose**: Implements the core HTTP/1.1 & WebSocket request lifecycle, validation, and event publishing for a low-level HTTP client. The code strongly fingerprints as a bundled/minified version of **`undici`** (Node.js's official HTTP client), handling request construction, header parsing, body normalization, async iteration, and a comprehensive custom error hierarchy.
- **Key functions**:
  - `func_unknown_990637`: Request constructor/validator. Validates `path`, `method`, `headers`, body types, timeouts, and initializes request state before publishing to the internal event bus.
  - `func_unknown_993xxx` series (`onHeaders`, `onData`, `onComplete`, `onError`, `onUpgrade`, etc.): Lifecycle callbacks that guard against aborted/completed states, publish telemetry to `Scope[1][1894]`, and delegate to underlying handlers.
  - `func_unknown_976xxx`/`977xxx`: Custom radix/trie implementation for fast, case-insensitive ASCII header/key storage and retrieval (`add`, `find`, `clear`).
  - `func_unknown_973xxx`–`970xxx`: Custom error constructors (`ResponseError`, `AbortError`, `HTTPParserError`, `SocketError`, etc.) extending `Error` with `UND_ERR_*` codes.
  - `func_unknown_990193`–`987856`: Debug/logging formatters for connection, request, and WebSocket ping/pong events.
- **Data structures**:
  - **Request state object**: `{ path, method, headers, body, aborted, completed, upgrade, idempotent, blocking, reset, host, contentLength, expectContinue, servername, headersTimeout, bodyTimeout }`
  - **Trie/Node**: `{ code, value, left, middle, right }` for O(log n) header lookups.
  - **Pub-Sub channels**: `Scope[1][1894]` exposes `headers`, `trailers`, `bodySent`, `error`, and `create` subscribers for telemetry/hook injection.
- **External calls**:
  - `Buffer.from()` for body normalization (strings, ArrayBuffers, TypedArrays).
  - Runtime async iterator polyfills: `Symbol.asyncIterator`, `_AsyncGeneratorAwait`, `_AsyncGeneratorResolve`, `_AsyncGeneratorReject`.
  - Internal `publish()` calls to the event bus for request/response lifecycle hooks.
- **Interesting strings**:
  - Error codes: `UND_ERR_PRX_TLS`, `UND_ERR_RESPONSE`, `UND_ERR_REQ_RETRY`, `UND_ERR_RES_EXCEEDED_MAX_SIZE`, `UND_ERR_SOCKET`, `UND_ERR_CLOSED`, `UND_ERR_DESTROYED`, `UND_ERR_RES_CONTENT_LENGTH_MISMATCH`, `UND_ERR_REQ_CONTENT_LENGTH_MISMATCH`, `UND_ERR_ABORTED`, `UND_ERR_INVALID_ARG`, `UND_ERR_RESPONSE_STATUS_CODE`
  - Validation: `"path must be an absolute URL or start with a slash"`, `"headers array must be even"`, `"key must be ascii string"`, `"body must be a string, a Buffer, a Readable stream, an iterable, or an async iterable"`
  - Logs: `"connecting to %s%s using %s%s"`, `"received response to %s %s/%s - HTTP %d"`, `"pong received"`, `"ping received"`
- **Red flags**:
  - **Third-party bundling**: This is `undici`, not custom Bambu code. Vulnerabilities or misconfigurations in this dependency directly impact the SDK's network layer.
  - **Strict ASCII enforcement**: The trie throws `TypeError` on any header byte `> 127`. Malformed or internationalized headers could trigger unhandled crashes or DoS.
  - **Async generator polyfill**: Custom `_GeneratorGetResumeMode`/`_AsyncGeneratorAwait` logic is fragile; interruption or unhandled promise rejections could corrupt request state or leak memory.
  - **Event bus exposure**: `Scope[1][1894]` publishes raw request/response objects. If the bus is accessible externally, it could leak auth headers, tokens, or printer telemetry.
  - **Duplicate `AbortError`**: Two distinct constructors with different messages/codes (`UND_ERR_ABORTED` vs generic) may cause inconsistent error handling downstream.