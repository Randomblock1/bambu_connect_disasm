# Chunk 93

**Lines:** 85599-86891  
**File:** `chunk_0093.js`

---

- **Purpose**: Implements WHATWG WebIDL-compliant DOM event constructors (`ErrorEvent`, `CloseEvent`, `MessageEvent`) and a full RFC 6265/WHATWG Cookie Store API. Handles cookie parsing, validation, serialization, and lifecycle management (`get/set/delete`), likely bundled as a polyfill or runtime dependency for standardized network/session handling.

- **Key functions**:
  - `func_unknown_1319125` / `1318671` / `1317341`: Constructors for `ErrorEvent`, `CloseEvent`, and `MessageEvent` with strict WebIDL type conversion and `brandCheck` validation.
  - `func_unknown_1315061`: Initializes the Cookie API module (`getCookies`, `setCookie`, `deleteCookie`, `getSetCookies`).
  - `func_unknown_1313691` / `1314000`: Recursive `Set-Cookie` header parser and attribute extractor.
  - `func_unknown_1315177`: `getCookies` implementation; parses raw `Cookie` header strings into key-value maps.
  - `func_unknown_1312647`: Cookie serializer; enforces `__Secure-`/`__Host-` prefix rules, formats `Expires` (IMF-date), and joins attributes.
  - `func_unknown_1311277`: Cookie validation registry (`validateCookieName`, `validateCookieValue`, `validateCookiePath`, `isCTLExcludingHtab`).

- **Data structures**:
  - Cookie attribute dictionaries: `{name, value, expires, maxAge, domain, path, secure, httpOnly, sameSite, unparsed}`
  - WebIDL converter schemas: `DOMString`, `boolean`, `long long`, `USVString`, `dictionaryConverter`, `sequenceConverter`
  - Event init objects: `ErrorEventInit`, `CloseEventInit`, `MessageEventInit`
  - `Scope[625-627]` arrays act as module registries for converters, parsers, and validators.

- **External calls**: None. Pure JavaScript/polyfill logic relying on built-ins (`Date`, `Array`, `Object`, `String`, `Number`, `Error`) and internal `Scope` references.

- **Crypto/auth**: No cryptographic operations. Implements strict session cookie security: automatically enforces `secure=true` and `path="/"` for `__Secure-` and `__Host-` prefixed cookies.

- **Interesting strings**:
  - `"__Secure-"`, `"__Host-"` (cookie prefix enforcement)
  - `"Strict"`, `"Lax"`, `"None"` (SameSite values)
  - `"expires"`, `"max-age"`, `"path"`, `"secure"`, `"httponly"`, `"samesite"`, `"domain"`
  - `"Sun"..."Sat"`, `"Jan"..."Dec"` (IMF-date formatting arrays)
  - `"Invalid unparsed"`, `"Invalid Date"`

- **Red flags**:
  - **Decompiler artifacts**: `<invalid-map:696c7073>`, `<invalid-map:6c636e69>`, etc., are hex-encoded property names (`split`, `includes`, `trim`, `push`, `join`, `slice`, `starts`) mangled by the reverse engineering tool.
  - **Complex recursive parser**: `func_unknown_1314000` uses deep recursion and iterator-heavy loops for cookie attribute parsing. Malformed `Set-Cookie` headers could trigger stack overflow or ReDoS if not strictly bounded.
  - **Spec-compliance overhead**: Heavy `brandCheck` and `argumentLengthCheck` usage indicates strict WHATWG conformance, but obfuscation makes it difficult to verify if custom overrides or backdoors exist in the `Scope` registry.
  - **Session surface**: While this chunk only handles parsing/serialization, improper integration with the SDK's HTTP transport layer could lead to cookie injection or session fixation if `setCookie`/`getCookies` bypass browser security contexts.