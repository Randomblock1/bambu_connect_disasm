# Chunk 137

**Lines:** 137673-139321  
**File:** `chunk_0137.js`

---

- **Purpose**: Implements URI/URN parsing, normalization, and validation (IPv4/IPv6, dot-segment path resolution, scheme/port handling), coupled with JSON Schema `$ref` resolution and dynamic validation function compilation. This chunk is the core URI resolver and schema compiler (strongly matches `ajv` internals).
- **Key functions**:
  - `func_unknown_611xxx`/`610xxx`: URI/URN serialization & parsing; handles `scheme`, `nid`, `nss`, `path`, `query`, `fragment`, and `secure` (`ws`/`wss`/`http`/`https`) normalization.
  - `func_unknown_609635`/`608986`: Authority string construction and RFC 3986 dot-segment (`.`/`..`) path normalization.
  - `func_unknown_607xxx`/`608431`: IPv4 regex validation and IPv6 address parsing (bracket handling, zone IDs via `%`).
  - `func_unknown_606xxx`/`605xxx`/`602782`: JSON Schema base ID tracking, `$ref` resolution, and dynamic code generation (`new Function`) for validation routines.
- **Data structures**:
  - URI/URN objects: `{ scheme, nid, nss, path, query, fragment, host, port, userinfo, secure, error }`
  - IP validation results: `{ host, isIPV4, isIPV6, escapedHost, zone, error }`
  - Schema compilation context: `{ schema, schemaId, root, baseId, refs, schemas, _compilations, opts, gen, data, parentData, schemaPath, errSchemaPath, validateName, ValidationError }`
- **External calls**: None. Relies entirely on internal `Scope[1][...]` references and standard JS built-ins (`Object`, `String`, `Set`, `Function`, `Error`, iterators).
- **Crypto/auth**: None in this chunk.
- **Interesting strings**:
  - `"UUID is not valid."`
  - `"URN can not be parsed"` / `"URN can not be parsed."`
  - `"HTTP URIs must have a host."`
  - IPv4 regex: `/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/u`
  - `"Error compiling schema, function code:"`
- **Red flags**:
  - **Dynamic Code Execution**: Uses `new Function(...)` to compile JSON Schema validators at runtime. If schema inputs are user-controllable, this enables arbitrary code execution or CSP bypass.
  - **Heavy Obfuscation**: Standard methods (`push`, `match`, `split`, `call`, `toLowerCase`) are mapped via `<invalid-map:hex>` placeholders, hindering static analysis and automated auditing.
  - **Transpilation Artifacts**: Complex `try/catch` state machines (`r16`/`r17` flags) simulate `for...of`/`yield` behavior, increasing complexity and potential DoS vectors via malformed URI/schema inputs.
  - **Schema Leakage**: Compiled validation functions attach `source`, `validateName`, and `scopeValues` to schema objects, which could expose internal validation logic if serialized or logged.