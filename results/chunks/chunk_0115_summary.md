# Chunk 115

**Lines:** 109380-110465  
**File:** `chunk_0115.js`

---

- **Purpose**: Implements core web standards parsing and validation logic, specifically WHATWG URL, MIME type, data URI, and Fetch API specifications. This chunk is a bundled/transpiled HTTP client layer (strongly matches `undici` or a Node.js-compatible `fetch` polyfill) used to sanitize and construct outbound requests.
- **Key functions**:
  - `func_unknown_1141112`: Initializes URL/MIME parsing utilities (`dataURLProcessor`, `parseMIMEType`, `serializeAMimeType`, `collectASequenceOfCodePoints`, etc.)
  - `func_unknown_1142599` (`parseMIMEType`): Parses MIME strings into structured objects with strict token validation.
  - `func_unknown_1143944` (`serializeAMimeType`): Reconstructs MIME strings, handling parameter escaping and quoting per HTTP spec.
  - `func_unknown_1141320` (`dataURLProcessor`): Parses `data:` URIs, splits MIME/payload, detects `base64`, and decodes to `Uint8Array`.
  - `func_unknown_1143341`: Base64 decoder (`Buffer.from` → `Uint8Array`) with padding normalization.
  - `func_unknown_1142380`: Percent-decoding implementation for URL-encoded byte sequences.
  - `func_unknown_1140573`/`1140685`/`1140651`: Global origin management (`getGlobalOrigin`/`setGlobalOrigin`) using a dedicated Symbol.
  - `func_unknown_1138853`: Defines Fetch/HTTP security constants (safe/forbidden methods, bad ports, CORS policies, redirect statuses).
- **Data structures**:
  - MIME object: `{type, subtype, parameters: Map, essence}`
  - Fetch constants registry: `{subresource, forbiddenMethods, requestBodyHeader, referrerPolicy, requestRedirect, requestMode, requestCredentials, requestCache, redirectStatus, corsSafeListedMethods, nullBodyStatus, safeMethods, badPorts, requestDuplex}`
  - Position tracker: `{"position": 0}` used for iterative, low-allocation string parsing.
- **External calls**:
  - `Buffer.from(data, "base64")`
  - `TextEncoder.encode()` (via `Scope[785][3]`)
  - `Object.defineProperty(globalThis, ...)`
  - `TypeError` throws with `ERR_INVALID_THIS` / `"Illegal invocation"`
- **Crypto/auth**: None. Only standard encoding/decoding (Base64, percent-encoding, UTF-8).
- **Interesting strings**:
  - `"undici.globalOrigin.1"` (Symbol key for global fetch origin)
  - `"ERR_INVALID_THIS"`, `"Illegal invocation"`
  - Regex: `/^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/` (HTTP token validation)
  - Extensive `"badPorts"` list (1, 7, 9... 10080) enforcing browser security restrictions.
  - MIME normalization mappings (e.g., `application/ecmascript` → `text/javascript`, `+json` → `application/json`)
- **Red flags**:
  - `<invalid-map:hex>` artifacts are reversed ASCII property names caused by the decompiler (e.g., `72616863` → `rahc` → `charCodeAt`, `63696c73` → `cils` → `slice`, `74736574` → `tset` → `test`). Not intentional obfuscation.
  - Strict enforcement of Fetch spec security boundaries (`badPorts`, `forbiddenMethods`, `referrerPolicy`) indicates this layer actively blocks SSRF/CORS bypass attempts.
  - No direct vulnerabilities, but tampering with `Scope[785]` or `Scope[1]` constants could weaken request sanitization.