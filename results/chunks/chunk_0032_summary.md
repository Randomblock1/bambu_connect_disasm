# Chunk 32

**Lines:** 6547-6554  
**File:** `chunk_0032.js`

---

- **Purpose**: Populates a shared utility/constants object with HTTP request validation helpers, method normalization maps, and Node.js runtime version detection. Strongly indicates a bundled or patched HTTP client layer (e.g., `undici`, `node-fetch`, or custom fetch polyfill) handling low-level request parsing before network dispatch.
- **Key functions**: 
  - `parseRangeHeader`, `isValidPort`, `isHttpOrHttpsPrefixed`, `isTokenCharCode`: HTTP/URL syntax validation and header parsing.
  - `normalizedMethodRecordsBase` / `normalizedMethodRecords`: Case-insensitive HTTP method normalization.
- **Data structures**: 
  - Repeated utility object (decompiler artifact showing sequential property assignment to a single namespace)
  - `safeHTTPMethods`: `["GET", "HEAD", "OPTIONS", "TRACE"]`
  - `normalizedMethodRecordsBase`: Maps lowercase verbs to uppercase (`"delete" → "DELETE"`, `"get" → "GET"`, etc.)
  - `nodeMajor` / `nodeMinor`: Integer runtime version identifiers
- **Interesting strings**: `safeHTTPMethods` array, HTTP method mapping dictionary, `nodeMajor`, `nodeMinor`
- **Red flags**: 
  - Decompiler artifact (`<uninitialized_value>` repeated across lines) obscures the actual object reference; manual tracing needed to locate the base namespace.
  - `nodeMajor`/`nodeMinor` detection suggests environment-specific branching or polyfilling, which could be leveraged for runtime fingerprinting or version-targeted exploits.
  - Inclusion of `TRACE` in `safeHTTPMethods` is notable; while standard in HTTP specs, many secure environments disable it to prevent Cross-Site Tracing (XST).