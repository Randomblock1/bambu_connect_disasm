# Chunk 113

**Lines:** 106389-108037  
**File:** `chunk_0113.js`

---

- **Purpose**: Implements core web standards polyfills and networking utilities, specifically handling HTTP stream decompression, header parsing, Subresource Integrity (SRI) verification, Referrer Policy enforcement, secure context detection, and Resource Timing data collection. Appears to be a bundled WHATWG Fetch/Streams implementation or custom HTTP client layer.
- **Key functions**:
  - `func_unknown_1164041` / `1164396`: Zlib/deflate stream initialization, event binding (`data`, `end`, `error`), and cleanup.
  - `func_unknown_1164539`: MIME `Content-Type` header parser with parameter extraction.
  - `func_unknown_1163212` / `1163871`: HTTP `Range` header parser and `Content-Range` string formatter.
  - `func_unknown_1162691`: Async stream consumer that accumulates `Uint8Array` chunks into a single buffer.
  - `func_unknown_1158959` / `1158512`: SRI hash string parser and cryptographic verifier.
  - `func_unknown_1157188`: Referrer Policy evaluation (`strict-origin-when-cross-origin`, `same-origin`, etc.).
  - `func_unknown_1158052` / `1158221`: Secure context & localhost detection (`127.0.0.0/8`, `::1`).
  - `func_unknown_1161271` / `1160363`: Generic iterator/iterable class definitions (`keys`, `values`, `entries`, `forEach`).
- **Data structures**:
  - Stream state: `_inflateStream`, `byobRequest`, controller states (`"aborted"`, `"terminated"`).
  - Timing objects: `{startTime, redirectStartTime, domainLookupStartTime, connectionStartTime, ALPNNegotiatedProtocol, ...}`.
  - SRI metadata: `{algo, hash}` arrays.
  - Range objects: `{rangeStartValue, rangeEndValue}`.
  - Deferred promises: `{promise, resolve, reject}` triplets.
- **External calls**:
  - `createInflate` / `createInflateRaw` (zlib/deflate)
  - `Buffer.concat`
  - `createHash`, `update`, `digest` (crypto)
  - `performance.now()`
  - `JSON.stringify`
- **Crypto/auth**:
  - **SRI Verification**: Parses `sha384-`/`sha512-` prefixes, computes hash via `createHash`, outputs base64, strips trailing `=` padding, and compares against expected digest.
  - **Base64 URL-safe normalization**: Compares payloads while treating `+`/`-` and `/`/`_` as equivalent.
  - **Secure Context Checks**: Validates `https:`, `wss:`, `localhost`, and loopback IPs to enforce mixed-content/security boundaries.
- **Interesting strings**:
  - `"policyContainer"`, `"content-type"`, `"bytes"`, `"no-referrer"`, `"strict-origin-when-cross-origin"`
  - Hex-encoded method names: `6c636e69` (`includes`), `636e6f63` (`concat`), `74736574` (`test`/`has`), `74536f74` (`toStringTag`), `776f6e` (`now`)
  - Localhost regex: `/^127(?:\.[0-9]+){0,2}\.[0-9]+$|^\[(?:0*:)*?:?0*1\]$/`
- **Red flags**:
  - **Custom Polyfill Stack**: Heavy reimplementation of Fetch/Streams/SRI suggests the SDK runs in a non-standard JS environment (e.g., custom engine, Electron, or Node) where native security guarantees may be bypassed or inconsistent.
  - **Timing-Vulnerable SRI Check**: String comparison of base64 digests after padding removal is likely non-constant-time, theoretically enabling padding oracle or timing attacks.
  - **Aggressive Stream Lifecycle Management**: Manual `byobRequest.respond(0)` and catching `"Controller is already closed"` errors indicate fragile stream teardown logic, risking resource leaks or DoS under network instability.
  - **Anti-Analysis Obfuscation**: Standard DOM/Node methods are hex-encoded and dynamically resolved, complicating static analysis and signature-based detection.