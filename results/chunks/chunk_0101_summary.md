# Chunk 101

**Lines:** 94867-95690  
**File:** `chunk_0101.js`

---

- **Purpose**: Implements/polyfills the `Request` constructor and internal request state normalization for a Fetch API implementation. Validates `RequestInit` options, enforces CORS/mode constraints, integrates `AbortSignal`, and processes request bodies/streams.
- **Key functions**:
  - `Request` constructor (main block): Parses init options, validates against Fetch spec, normalizes headers/methods, and attaches abort listeners.
  - `func_unknown_1260605`: Binds abort callback to `AbortSignal`.
  - `func_unknown_1269406`: Instantiates a new internal request object from normalized state.
  - `func_unknown_1269319`: Clones/initializes request init configuration.
  - `func_unknown_1267979`: Applies spec-compliant default values to all internal request properties.
- **Data structures**:
  - Internal Request Record: ~30+ properties matching the Fetch spec (`method`, `mode`, `credentials`, `cache`, `redirect`, `integrity`, `keepalive`, `urlList`, `headersList`, `client`, `referrerPolicy`, `useCORSPreflightFlag`, `responseTainting`, `preventNoCacheCacheControlHeaderModification`, etc.).
  - `Scope[675]`: Lookup table/module array containing validators, error constructors, header parsers, and utility functions.
- **External calls**:
  - `process.emitWarning("UNDICI-FETCH-patch", ...)`: Node.js-specific deprecation warning for lowercase `patch` method.
  - `Array.from()`, `Object.keys()`, `WeakRef`, `GetIterator`: Standard JS built-ins for state copying and stream iteration.
- **Interesting strings**:
  - `"UNDICI-FETCH-patch"` (Confirms `undici` fetch polyfill usage)
  - `"Using \`patch\` is highly likely to result in a \`405 Method Not Allowed\`. \`PATCH\` is much more likely to succeed."`
  - `"Request with GET/HEAD method cannot have body."`
  - `"RequestInit: duplex option is required when sending a body."`
  - `"If request is made from ReadableStream, mode should be \"same-origin\" or \"cors\""`
  - `"Cannot construct a Request with a Request object that has already been used."`
- **Red flags**:
  - Heavy obfuscation (`Scope[675][...]` indirection, register variables) obscures validation logic and potential bypasses.
  - Complex `try/catch/finally` iterator patterns for body consumption could mask insecure stream handling or prototype pollution if `Scope` methods are compromised.
  - Global state flag (`Scope[675][37] = true`) used to suppress warnings once; could be manipulated to hide runtime errors or alter behavior.
  - Direct Node.js `process` API usage indicates this SDK bundles a server-side fetch polyfill, potentially exposing SSRF vectors if improperly sandboxed or if request validation is bypassed.