# Chunk 29

**Lines:** 6523-6530  
**File:** `chunk_0029.js`

---

- **Purpose**: Module export wiring for a low-level HTTP/fetch utility library. Strongly matches `undici` (Node.js's native `fetch` implementation) or a similar polyfill, populating a shared namespace with stream handling, type-checking, and header parsing helpers.
- **Key functions**: `isStream`, `isIterable`, `isAsyncIterable`, `isDestroyed`, `headerNameToString`, `bufferToLowerCasedHeaderName`, `addListener`, `removeAllListeners` (all mapped to `Scope[1][*]` indices or `func_unknown_*` placeholders).
- **Data structures**: Single utility object being incrementally populated. Contains a static `safeHTTPMethods` array.
- **Interesting strings**: `safeHTTPMethods: ["GET", "HEAD", "OPTIONS", "TRACE"]`; property names indicate HTTP/Stream protocol utilities.
- **Red flags**: 
  - Decompiler artifact: The identical object literal is repeated on every line, obscuring the original `module.exports = { ... }` or `Object.assign` pattern.
  - Confirms the SDK bundles a full, complex HTTP/fetch stack rather than relying on native browser APIs, expanding the potential attack surface for request smuggling, stream exhaustion, or header injection if improperly exposed.
  - Heavy `Scope[1][*]` and `func_unknown_*` references indicate aggressive bundler closure optimization, making static analysis of these utilities difficult without runtime tracing.