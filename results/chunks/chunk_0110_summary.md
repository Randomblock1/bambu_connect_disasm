# Chunk 110

**Lines:** 104651-106118  
**File:** `chunk_0110.js`

---

- **Purpose**: Implements a low-level, standards-compliant `multipart/form-data` parser alongside polyfilled `FormData` and `FileLike` classes. Handles streaming async iteration, RFC 2046 boundary validation, header extraction, payload decoding, and strict WebIDL type checking for HTTP request/response bodies.

- **Key functions**:
  - `func_unknown_1176316`: Async generator (`async function*`) managing chunked stream iteration with complex resume/yield/await state switching.
  - `func_unknown_1171538` (`multipartFormDataParser`): Core parser. Validates boundaries, slices byte buffers, parses headers, decodes `base64`/`utf8`, and constructs `File`/`Blob` objects.
  - `func_unknown_1171349` (`validateBoundary`): RFC 2046 boundary validator (length 27–70, allows `A-Za-z0-9'`-`_`).
  - `func_unknown_1172656`: Parses multipart headers (`content-disposition`, `content-type`, `content-transfer-encoding`) and extracts `name`, `filename`, `encoding`.
  - `func_unknown_1167984` & helpers: Defines a custom `FormData` class with `append`, `set`, `get`, `getAll`, `has`, `delete`, and iterator methods, backed by strict `brandCheck` and `argumentLengthCheck`.
  - `func_unknown_1166968` & helpers: Defines a `FileLike` wrapper exposing `name`, `type`, `size`, `lastModified`, `text()`, and `stream()`.
  - `func_unknown_1175718` / `1175787`: String normalization & URL-encoding helpers for line endings and quotes.

- **Data structures**:
  - `FormData` internal state: Array of `{name, value}` entries stored at `this[Scope[759][3]]`.
  - `FileLike` state: `{blobLike, name, lastModified, type, size}`.
  - Parser cursor: `{position: number}` for manual byte-array traversal.
  - Multipart entry schema: `{name, filename, encoding, type, value}`.

- **External calls**:
  - `Buffer.from()` for boundary/prefix creation and base64 decoding.
  - `globalThis` / `Scope[1][45]` feature detection for native `File`/`Blob` constructors.
  - WebIDL converters (`Scope[759][6]["converters"]`) for strict type validation (`USVString`, `Blob` checks).
  - *No direct network/fetch calls in this chunk.*

- **Crypto/auth**:
  - None. Only handles `base64` decoding for multipart payloads. No cryptographic signing, hashing, or key management present.

- **Interesting strings**:
  - `"form-data; name=\""`, `"; filename"`, `"--"`, `"--\r\n"` (Multipart delimiters)
  - `"content-disposition"`, `"content-type"`, `"content-transfer-encoding"`
  - `"base64"`, `"utf8"`, `"multipart/form-data"`
  - `"Failed to execute 'set' on 'FormData': parameter 2 is not of type 'Blob'"`
  - Hex-encoded method names (deobfuscation artifacts): `6c706572`→`replace`, `61627573`→`subarray`, `646e6966`→`findIndex`, `746c6966`→`filter`, `68737570`→`push`, `72616863`→`charCodeAt`.

- **Red flags**:
  - **Manual Byte Parsing**: Operates on raw buffers with explicit cursor management (`position`). While bounds checks exist, off-by-one or state-desync bugs could lead to payload corruption or DoS in malformed multipart streams.
  - **Aggressive Obfuscation**: Heavy use of `Scope` arrays, `ACCU` register emulation, and hex-mapped property names indicates deliberate anti-analysis packing, complicating vulnerability auditing.
  - **Custom WebIDL Enforcement**: Strict `brandCheck` and `argumentLengthCheck` suggest the SDK enforces its own type system to prevent prototype pollution or type confusion, but misconfigurations could break standard browser/node interop.
  - **Complex Async Generator State Machine**: `func_unknown_1176316` contains deeply nested `try/catch` and manual resume-mode switching. High risk of unhandled promise rejections or resource leaks if stream termination isn't perfectly synchronized.