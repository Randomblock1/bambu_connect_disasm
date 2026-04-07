# Chunk 106

**Lines:** 99614-100883  
**File:** `chunk_0106.js`

---

- **Purpose**: Implements a low-level, custom HTTP client and Fetch API polyfill. Handles connection pooling, HTTP/1.1 & HTTP/2 dispatch, async request/response body streaming, redirect following, and header normalization. Strongly resembles a bundled/obfuscated version of `undici`.

- **Key functions**:
  - `func_unknown_1222448` / `1221260` / `1221504`: Response body consumption logic. Routes to `.text()`, `.json()`, `.arrayBuffer()`, `.blob()`, or `.bytes()` based on `type` field.
  - `func_unknown_1222201` / `1222026`: `Uint8Array` buffer concatenation and UTF-8 decoding with manual BOM (`EF BB BF`) stripping.
  - `func_unknown_1210227`: Async connection establishment. Extracts URL components, handles IPv6 brackets, publishes lifecycle events (`beforeConnect`, `connected`, `connectError`), and negotiates ALPN (`h2` for HTTP/2).
  - `func_unknown_1211851` / `1211739`: Connection pool dispatcher. Manages request pipelining, queue draining, `servername` updates, and TLS error routing.
  - `func_unknown_1204462` / `1204502`: Redirect middleware. Wraps requests to enforce `maxRedirections` limits.
  - `func_unknown_1204171` / `1203869`: Header normalization & security filtering. Strips sensitive headers (`authorization`, `proxy-authorization`) during cross-origin redirects.
  - `func_unknown_1200902`: Async iterable request body streaming. Pipes `Symbol.asyncIterator` payloads to the underlying socket with `drain`/`onBodySent` backpressure handling.

- **Data structures**:
  - Stream wrapper: `{ type, stream, resolve, reject, length, <undefined>: [] }` used to bridge Node.js streams with Promise-based Fetch responses.
  - Connection state: Tracks `host`, `hostname`, `protocol`, `port`, `servername`, `alpnProtocol`, `destroyed`, `_readableState`, `bufferIndex`, and pipelining counters.
  - Header representation: Normalized to flat `[key, value, key, value]` arrays or objects.

- **External calls**:
  - Native APIs: `Buffer.allocUnsafeSlow`, `Uint8Array`, `Promise`, `Symbol.asyncIterator`, `Object.keys`, `Array.isArray`.
  - Event/Dispatcher hooks: `Scope[1][2109]["beforeConnect"]["publish"]`, `Scope[1][2109]["connected"]["publish"]`, `Scope[1][2108]["errorRequest"]`.
  - Stream events: `"error"`, `"drain"`, `"end"`, `"connect"`, `"connectionError"`.

- **Crypto/auth**:
  - No direct crypto routines, but handles TLS/ALPN negotiation (`h2`), `servername` validation, and implements redirect-safe header stripping to prevent credential leakage.

- **Interesting strings**:
  - Error codes: `"UND_ERR_INFO"`, `"UND_ERR_SOCKET"`, `"ERR_TLS_CERT_ALTNAME_INVALID"`
  - Header filters: `"host"`, `"content-"`, `"authorization"`, `"proxy-authorization"`
  - Response types: `"text"`, `"json"`, `"arrayBuffer"`, `"blob"`, `"bytes"`
  - Hex-decoded method names: `push` (`68737570`), `JSON.parse` (`4e4f534a`+`73726170`), `concat` (`636e6f63`), `indexOf` (`65646e69`), `substring` (`73627573`), `splice` (`696c7073`), `isArray` (`72417369`), `startsWith` (`72617473`)

- **Red flags**:
  - **Custom HTTP stack**: Manual connection pooling, pipelining, and stream handling bypass standard library safeguards, increasing risk of request smuggling, race conditions, or improper backpressure.
  - **TLS validation bypass potential**: `ERR_TLS_CERT_ALTNAME_INVALID` handling includes a retry loop that increments request indices; misconfiguration could allow fallback to unvalidated connections.
  - **Encoding vulnerabilities**: Manual BOM stripping and UTF-8 slicing (`utf8Slice`) without strict validation could be exploited for encoding-based injection or parser differential attacks.
  - **Header sanitization reliance**: Redirect security depends entirely on `func_unknown_1203869` correctly matching header names; obfuscation makes audit difficult, and flaws could leak tokens to untrusted hosts.