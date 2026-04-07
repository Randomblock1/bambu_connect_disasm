# Chunk 98

**Lines:** 92222-93552  
**File:** `chunk_0098.js`

---

- **Purpose**: Implements a standards-compliant `fetch` API polyfill/network stack. Handles HTTP request preparation, response parsing, automatic body decompression, redirect following, CORS/tainting validation, performance timing collection, and URL scheme routing.
- **Key functions**:
  - `func_unknown_1287747`: HTTP response processor; parses headers, detects `content-encoding`, and instantiates Zlib/Brotli decompression streams.
  - `func_unknown_1282368`: Core request builder; configures headers (cache, encoding, auth, user-agent), credentials, and dispatches the network call.
  - `func_unknown_1281053`: Redirect handler; enforces 20-redirect limit, switches POST→GET on 301/302/303, and strips auth headers on cross-origin redirects.
  - `func_unknown_1280399`: Response dispatcher; manages `responseTainting` (CORS), `serviceWorkers` flag, and `follow`/`manual`/`error` redirect modes.
  - `func_unknown_1277555`: URL scheme router; dispatches based on protocol (`blob:`, `data:`, `file:`, `http:`, `https:`), with partial `blob:` range request support.
  - `func_unknown_1289126`/`1288940`/`1286713`: Stream abort/termination controllers and error propagators.
- **Data structures**:
  - Request/Response objects: `statusText`, `headersList`, `socket`, `urlList`, `redirectCount`, `responseTainting`, `timingInfo`, `cacheState`, `bodyInfo`.
  - Timing/Metrics: `finalNetworkResponseStartTime`, `postRedirectStartTime`, `fullTimingInfo`, `encodedBodySize`.
  - Decompression config: Objects using `Z_SYNC_FLUSH` and `BROTLI_OPERATION_FLUSH` constants.
- **External calls**:
  - Node.js/Zlib: `createGunzip`, `createBrotliDecompress`, `createInflate`/`createDeflate` (obfuscated as `Scope[651][10]`/`[42]`).
  - Web APIs: `resolveObjectURL` (Blob), `Promise.resolve`, `TypeError`, `Date.now`, `Array.from`, `GetIterator`, `reflect_apply`.
- **Interesting strings**:
  - `"not implemented... yet..."` (explicitly returned for `file:` scheme)
  - `"proxy authentication required"`, `"redirect count exceeded"`, `"URL scheme must be a HTTP(S) scheme"`
  - `"br, gzip, deflate"`, `"cache-control"`, `"max-age=0"`, `"no-store"`, `"pragma"`
  - `"latin1"` (used for header value encoding)
- **Red flags**:
  - `file:` scheme explicitly stubbed with `"not implemented... yet..."`, indicating incomplete local filesystem sandboxing or a future attack surface.
  - Manual decompression stream setup without visible size/iteration limits could be vulnerable to decompression bombs if upstream validation is missing.
  - Credential stripping logic during redirects is heavily obfuscated; flaws here could leak `Authorization`/`Proxy-Authorization` headers to untrusted origins.
  - Heavy use of `reflect_apply`, custom iterators, and dynamic property mapping increases risk of prototype pollution or deserialization quirks if input isn't strictly validated.