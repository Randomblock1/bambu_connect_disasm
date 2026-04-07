# Chunk 119

**Lines:** 110501-112269  
**File:** `chunk_0119.js`

---

- **Purpose**: Low-level HTTP/HTTPS client implementation handling socket creation, TLS negotiation, connection pooling, strict header validation, stream abstraction, timeout scheduling, and URL normalization. Appears to be a vendored or custom Node.js-compatible HTTP agent (resembles `undici`/`node-fetch` internals).
- **Key functions**:
  - `func_unknown_1001296`: Core socket connector. Branches on `https:` vs `http:`, configures ALPN (`h2`/`http/1.1`), TLS session caching, `keepAlive`, `setNoDelay`, and attaches `connect`/`error`/`session` listeners.
  - `func_unknown_994721`: Strict HTTP header validator/normalizer. Enforces character sets, validates `host`, `content-length`, `connection`, rejects `expect`/`upgrade`/`transfer-encoding`, and handles array-valued headers.
  - `func_unknown_998985`: Custom timer/keep-alive scheduler. Iterates over an idle connection array, checks `_idleTimeout`, triggers `_onTimeout`, and compacts the array.
  - `func_unknown_983931`/`984021`: `ReadableStream` byte adapter. Implements `start`/`pull`/`cancel`, manages backpressure via `desiredSize`, and handles `byobRequest` with `Buffer`/`Uint8Array`.
  - `func_unknown_979030`: URL parser/validator. Enforces `http:`/`https:` protocols, normalizes ports/paths, and throws detailed validation errors.
- **Data structures**:
  - `Scope[788]`/`Scope[789]`: Connection config objects (`allowH2`, `maxCachedSessions`, `timeout`, `session` cache, `servername`).
  - `Scope[1][1919]`: Array of timer entries with `_state`, `_idleStart`, `_idleTimeout`, `_onTimeout`, `_timerArg`.
  - Header representation: Flat `[key, value, key, value]` arrays normalized to objects, with special `latin1` encoding for `content-disposition`.
  - Socket info shape: `{localAddress, localPort, remoteAddress, remotePort, remoteFamily, timeout, bytesWritten, bytesRead}`.
- **External calls**:
  - `Scope[1][1935]["connect"]` / `Scope[1][1928]["connect"]`: Likely wrappers for `tls.connect()` and `net.connect()`.
  - `Scope[1][1850]["isIP"]`: IP address validation.
  - `Buffer["from"]`, `Buffer["isBuffer"]`, `Uint8Array`: Binary stream handling.
  - Hex-obfuscated standard methods: `JSON.parse`, `parseInt`, `isFinite`, `isArray`, `push`, `toLowerCase`, `match`, `indexOf`, `substring`, `search`.
- **Crypto/auth**: None in this chunk. Focus is purely transport/network layer. TLS session caching is present but no key derivation or signing logic.
- **Interesting strings**:
  - `"Connect Timeout Error"`, `"maxCachedSessions must be a positive integer or zero"`
  - `"http/1.1"`, `"h2"` (ALPN negotiation)
  - `"/^bytes (\d+)-(\d+)\/(\d+)?$/"` (HTTP Range header parser)
  - `"Invalid URL protocol: the URL must start with \`http:\` or \`https:\`."`
  - `"invalid connection header"`, `"expect header not supported"`, `"invalid content-length header"`
- **Red flags**:
  - Aggressive register-style obfuscation (`r0`, `ACCU`, `Scope[...]`) and hex-encoded property names hinder static analysis and signature detection.
  - Custom timer/stream implementations bypass native Node.js `http`/`https` modules, increasing risk of race conditions, memory leaks, or parser differential vulnerabilities.
  - Forced `latin1` encoding for `content-disposition` may cause UTF-8 filename corruption or be exploited for header injection if upstream sanitization is weak.
  - Strict header validation could be leveraged for HTTP request smuggling if the backend uses a different parser with looser rules.