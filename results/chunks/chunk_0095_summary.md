# Chunk 95

**Lines:** 88518-89667  
**File:** `chunk_0095.js`

---

- **Purpose**: Implements polyfills for the Web **Cache API** and **FileReader** interface. Handles HTTP request/response caching, strict RFC validation, and asynchronous file/blob reading. Likely bundled to enable offline capabilities, asset preloading, or local storage management within the SDK.
- **Key functions**: 
  - `func_unknown_1305412` / `1302141` / `1302401`: `Cache.delete`, `Cache.match`, `Cache.matchAll` implementations.
  - `func_unknown_1304286` / `1302788` / `1302612`: `Cache.put`, `Cache.addAll`, `Cache.add` implementations.
  - `func_unknown_1297649`: Defines the `FileReader` class, exposing states (`EMPTY`, `LOADING`, `DONE`) and read methods.
  - `func_unknown_1301414` / `1301472`: URL equality checking and HTTP header field value parsing.
- **Data structures**: 
  - `Scope[630][12]`: WebIDL validation/conversion engine (`brandCheck`, `argumentLengthCheck`, `converters`, `errors`).
  - Cache operation payloads: `{ type: "delete"|"put", request: <Request>, options/response: <Object> }`.
  - `FileReader` state machine: Tracks `kState`, `kResult`, `kError`, `kAborted`, and event listeners.
- **External calls**: 
  - Internal runtime dispatch via `Scope` arrays (e.g., `Scope[1][13]`, `Scope[630][20]` for Promise creation).
  - Standard JS APIs: `Promise`, `Object.defineProperty`, `Symbol`, `GetIterator`.
- **Crypto/auth**: None in this chunk.
- **Interesting strings**: 
  - Cache validation errors: `"Expected an http/s scheme when method is not GET"`, `"Got 206 status"`, `"Got * vary field value"`, `"Response body is locked or disturbed"`.
  - FileReader API: `"readAsArrayBuffer"`, `"readAsBinaryString"`, `"readAsText"`, `"readAsDataURL"`, `"abort"`, `"result"`, `"error"`, `"onloadend"`.
  - Hex decompiler artifacts decode to standard methods: `68737570` → `push`, `6c6c6163` → `call`, `74617473` → `stat` (status), `696c7073` → `split`, `6d697274` → `trim`.
- **Red flags**: 
  - **Heavy Obfuscation**: Extensive `Scope` array indexing and mangled names obscure control flow, though logic maps directly to WHATWG specifications.
  - **Strict Cache Validation**: Explicitly rejects non-GET methods and `206 Partial Content` responses. While RFC-compliant, this may break if the SDK attempts to cache dynamic, chunked, or POST-based payloads.
  - **Vary Header Handling**: Rejects `Vary: *` to prevent overly broad cache matches, but relies on custom string splitting/trimming that could be brittle against malformed headers.
  - **Stream/State Exposure**: `FileReader` and `Cache` internals are exposed via `Scope` references. Improper sandboxing or unclosed streams could lead to memory leaks or state manipulation.