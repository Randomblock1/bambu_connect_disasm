# Chunk 94

**Lines:** 86892-88517  
**File:** `chunk_0094.js`

---

- **Purpose**: Implements the standard Web Cache API (`CacheStorage` and `Cache` objects) alongside strict RFC-compliant cookie validation/parsing routines. Likely a polyfill or internal runtime module (resembling `undici`/`node-fetch` internals) for HTTP caching and session header management within the SDK's network layer.
- **Key functions**:
  - `func_unknown_1312584`–`1311432`: Cookie attribute validators (`max-age`, domain, path, name, value) and RFC 6265 GMT date formatter.
  - `func_unknown_1309687`/`1309822`/`1310xxx`: `CacheStorage` class definition and methods (`keys`, `delete`, `open`, `has`, `match`).
  - `func_unknown_1301627`/`1306591`/`1305949`: `Cache` class definition, batch operations (`put`/`delete`), and query methods with `ignoreSearch`/`ignoreMethod`/`ignoreVary` support.
- **Data structures**:
  - `Scope[628]`–`631`: Internal state registries using `WeakMap`/`WeakSet` for private instance data and prototype chains.
  - WebIDL converters: `CacheQueryOptions`, `MultiCacheQueryOptions`, `RequestInfo`, `DOMString`.
  - Validation limits: `maxAttributeValueSize: 1024`, `maxNameValuePairSize: 4096`.
- **External calls**: None. Relies entirely on standard JS built-ins (`Date`, `Map`, `WeakMap`, `Array.from`, `Object.defineProperty`) and internal `Scope` references.
- **Crypto/auth**: None.
- **Interesting strings**:
  - Cookie errors: `"Invalid cookie max-age"`, `"Invalid cookie domain"`, `"Invalid cookie path"`, `"Invalid cookie value"`, `"Invalid cookie name"`
  - Cache identifiers: `"CacheStorage"`, `"Cache"`, `"CacheStorage.delete"`, `"Cache.keys"`
  - Validation messages: `"operation type does not match \"delete\" or \"put\""`, `"expected http or https scheme"`, `"not get method"`
  - Cache options: `"ignoreSearch"`, `"ignoreMethod"`, `"ignoreVary"`, `"vary"`, `"immutable"`
- **Red flags**:
  - Matches `undici`/Node.js fetch cache internals (`brandCheck`, `kConstruct`, `webidl` converters). Heavy obfuscation of standard Web APIs suggests a custom runtime or deliberate anti-analysis.
  - `batchCacheOperations` enforces `GET`-only and `http/https` schemes, but complex `Vary` header parsing and `Request`/`Response` cloning logic could introduce cache poisoning or response splitting vectors if upstream responses are untrusted.
  - Cookie validators use manual ASCII range checks; bypasses via Unicode normalization, percent-encoding, or non-standard whitespace should be tested if raw `Set-Cookie` headers are processed here.