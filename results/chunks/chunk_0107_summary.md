# Chunk 107

**Lines:** 100884-102218  
**File:** `chunk_0107.js`

---

- **Purpose**: Low-level HTTP/1.1 & HTTP/2 client request dispatcher and stream handler. Manages connection lifecycle, request body serialization (buffers, blobs, streams, async iterators), header normalization, H2 frame/error handling, and backpressure. Strongly matches `undici`'s internal HTTP/2 client implementation.
- **Key functions**:
  - `func_unknown_1197703`: Main request router. Normalizes headers, validates methods, handles `CONNECT`/`GET`/`POST`/`PUT`/`PATCH`, and initializes H2 streams.
  - `func_unknown_1195452`: H2 connection initializer. Attaches `goaway`, `frameError`, `error`, and `end` listeners; emits experimental H2 warning.
  - `func_unknown_1200622` / `func_unknown_1200128`: Blob/buffer body writers using `cork`/`uncork`/`write`/`end` stream patterns.
  - `func_unknown_1192633`: Async iterator body handler with `drain`/`pause` backpressure management.
  - `func_unknown_1199200` / `func_unknown_1199401` / `func_unknown_1199450`: H2 response lifecycle handlers (`onHeaders`, `onData`, stream completion).
  - `func_unknown_1197615`: HTTP method safety/idempotency checker (`GET`, `HEAD`, `OPTIONS`, `TRACE`, `CONNECT`).
- **Data structures**:
  - `Scope[731]`, `Scope[733]`, `Scope[734]`: Request/connection state containers holding client refs, sockets, request options, body streams, content lengths, and pending stream counters.
  - Request options shape: `{ method, path, headers, host, upgrade, signal, aborted, completed, expectContinue, contentLength }`
  - H2 stream/client objects with `id`, `pending`, `state`, `resume`, `pause`, `destroy`, `ref`/`unref`.
- **External calls**:
  - `process.emitWarning("H2 support is experimental...", { code: "UNDICI-H2" })` → Confirms `undici` dependency.
  - `Buffer.from()`, Node.js stream APIs (`cork`, `uncork`, `write`, `end`, `pause`, `resume`, `destroy`, `on`, `once`).
  - `Scope[1][2073]["connect"]` → Likely `http2.connect` or `undici`'s H2 connector.
- **Crypto/auth**: None present in this chunk.
- **Interesting strings**:
  - `"UNDICI-H2"`, `"H2 support is experimental, expect them to change at any time."`
  - `"HTTP/2: \"GOAWAY\" frame received with code"`, `"HTTP/2: \"frameError\" received - type"`
  - `"Upgrade not supported for H2"`, `"ERR_TLS_CERT_ALTNAME_INVALID"`
  - `"blob/buffer body must have content length"`, `"stream/iterator body cannot be pipelined"`
- **Red flags**:
  - **Experimental H2**: Explicit warning indicates unstable/unvetted HTTP/2 implementation; potential for protocol-level edge cases, stream exhaustion, or DoS.
  - **Manual Stream Control**: Direct `cork`/`uncork`/`write` usage without robust backpressure handling could lead to memory leaks or stalled requests under high load.
  - **Obfuscated Standard Lib**: Heavy mangling of what appears to be `undici` internals complicates vulnerability patching, dependency tracking, and auditability.
  - **TLS Error Propagation**: `ERR_TLS_CERT_ALTNAME_INVALID` is caught and forwarded; surrounding code should be audited to ensure strict certificate validation isn't silently bypassed in higher-level wrappers.