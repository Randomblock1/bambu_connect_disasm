# Chunk 31

**Lines:** 6539-6546  
**File:** `chunk_0031.js`

---

- **Purpose**: Populates a shared utility module with low-level HTTP networking, request validation, and stream-handling helpers. Strongly resembles internals of a custom `fetch` polyfill or Node.js HTTP client (e.g., `undici`).
- **Key functions**:
  - `isBuffer`, `isFormDataLike`, `isStream`, `isBlobLike`: Payload type detection
  - `validateHandler`, `isValidHTTPToken`, `isValidHeaderValue`, `isValidPort`, `isHttpOrHttpsPrefixed`: HTTP compliance & input sanitization
  - `buildURL`, `parseURL`, `parseOrigin`: URL manipulation
  - `parseHeaders`, `parseRawHeaders`, `headerNameToString`: Header normalization
  - `getSocketInfo`, `parseKeepAliveTimeout`, `addListener`/`removeAllListeners`: Connection lifecycle & socket management
- **Data structures**:
  - Large utility object (repeated identically per line due to decompiler artifact; likely a single `exports`/`utils` reference in source)
  - `safeHTTPMethods`: `["GET", "HEAD", "OPTIONS", "TRACE"]`
  - `nodeMajor`, `nodeMinor`: Runtime version tracking
- **External calls**: None in this chunk.
- **Crypto/auth**: None.
- **Interesting strings**: `safeHTTPMethods` array; `nodeMajor`/`nodeMinor` (indicates Node.js environment detection or conditional polyfilling).
- **Red flags**:
  - **Decompiler artifact**: Identical object literal repeated across assignments indicates failed reference resolution during deobfuscation; actual code uses a single shared object.
  - **Custom HTTP layer**: Heavy low-level HTTP validation suggests a non-standard networking stack, which may bypass browser security controls or introduce header/parsing edge-case vulnerabilities.
  - **Scope reference**: `isBuffer` pulls from `Scope[1][1870]`, typical of closure-based bundler output; verify if this references a native `Buffer` polyfill or a custom implementation.