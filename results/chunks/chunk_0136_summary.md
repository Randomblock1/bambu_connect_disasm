# Chunk 136

**Lines:** 137330-137672  
**File:** `chunk_0136.js`

---

- **Purpose**: URL parsing, normalization, comparison, and relative resolution utilities. Likely a vendored or custom URI handling module used to safely construct/validate API, WebSocket, and device-control endpoints before network dispatch.
- **Key functions**:
  - `func_unknown_614621`: Character validation loop; iterates input string, checks char codes against a lookup table (`Scope[1][965]`), and returns `true` if restricted characters are found.
  - `func_unknown_613626`: URL serialization; assembles parsed URL components into a final string, handling scheme prefixes, path escaping/unescaping, query/fragment appending, and array joining.
  - `func_unknown_613296`: URL equality checker; normalizes two inputs (strings or objects) and compares their serialized outputs.
  - `func_unknown_612531`: Relative URL resolver; merges a relative URL (`a1`) against a base URL (`a0`) following RFC 3986-style path resolution (handles absolute vs. relative paths, authority inheritance, query/fragment overrides).
- **Data structures**:
  - Extended URL component object: `{host, scheme, userinfo, port, path, query, nid, nss, uuid, fragment, reference, resourceName, secure, error}`. The `nid`, `nss`, `uuid`, and `resourceName` fields suggest IoT-specific routing or device-addressing extensions beyond standard URI specs.
- **External calls**: None direct. Relies on `Scope[1][xxx]` for standard JS string/array methods and URL parsing/serialization helpers.
- **Interesting strings**:
  - Hex-obfuscated method names (reversed 4-byte ASCII): `72616863` (`char`), `69737361` (`assi`/`assign`), `73656e75` (`unes`), `61637365` (`esca`), `68737570` (`push`), `6e696f6a` (`join`), `6c706572` (`repl`), `63696c73` (`slic`), `7473616c` (`last`).
  - Regex `/^\/\//u` for protocol-relative URL detection.
  - Hardcoded `%3A` (URL-encoded `:`) for scheme/path separation.
- **Red flags**:
  - Use of deprecated `escape`/`unescape` can cause encoding inconsistencies or bypass WAF/URL validation rules.
  - Custom URI fields (`nid`, `nss`, `uuid`) lack visible sanitization; if passed directly to network requests, they could enable SSRF or path traversal.
  - Systematic hex-reversal obfuscation of standard methods indicates deliberate anti-analysis, potentially masking malicious URL manipulation or redirect logic.