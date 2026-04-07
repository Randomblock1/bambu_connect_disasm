# Chunk 27

**Lines:** 6352-6370  
**File:** `chunk_0027.js`

---

- **Purpose**: Defines a custom HTTP/network error hierarchy, strongly matching the `undici` client library's error module. Each line assigns a constructor function to a specific error type for use in request/response handling.
- **Key functions**: `func_unknown_970036` through `func_unknown_973203` act as error class constructors (e.g., base `UndiciError`, timeout errors, status code errors, pool/connection errors).
- **Data structures**: A shared namespace object used to register/export error constructors. The repeated `<uninitialized_value>` placeholders are decompiler artifacts, likely representing `undefined` or empty prototype slots in a heavily minified IIFE or module export pattern.
- **External calls**: None directly in this chunk, but confirms the SDK bundles or polyfills `undici` for high-performance HTTP/1.1 & HTTP/2 communication, connection pooling, and retry logic.
- **Interesting strings**: `UndiciError`, `HeadersTimeoutError`, `BodyTimeoutError`, `ResponseStatusCodeError`, `RequestContentLengthMismatchError`, `ClientDestroyedError`, `BalancedPoolMissingUpstreamError`, `ResponseExceededMaxSizeError`, `SecureProxyConnectionError`
- **Red flags**: 
  - Aggressive obfuscation of standard library error constructors complicates stack trace analysis and error-type filtering during reverse engineering.
  - Bundling `undici` implies the SDK manages its own connection pooling, proxy routing, and request retries, which may bypass standard browser `fetch` interceptors or proxy tools if not properly configured.
  - The decompiler's failure to reconstruct the object assignment pattern suggests the original code uses non-standard minification or register-style variable reuse, increasing the likelihood of hidden initialization logic nearby.