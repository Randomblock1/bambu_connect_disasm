# Chunk 99

**Lines:** 93553-94498  
**File:** `chunk_0099.js`

---

- **Purpose**: Implements a standards-compliant `fetch` API (likely `undici` or `node-fetch` derived), handling HTTP request lifecycle, CORS modes, Subresource Integrity (SRI), abort signals, and response processing within the obfuscated SDK.
- **Key functions**:
  - `func_unknown_1273157`: Main `fetch()` entry point; validates arguments, instantiates `Request`, attaches `AbortSignal`, returns a promise.
  - `func_unknown_1275961`: Core HTTP fetch algorithm; manages `responseTainting` (basic/cors/opaque), referrer policies, SRI checks, and `HEAD`/`CONNECT` method handling.
  - `func_unknown_1276241`: Request mode router (`navigate`, `websocket`, `same-origin`, `no-cors`, `cors`) with URL scheme validation.
  - `func_unknown_1274727`: Fetch controller/task setup; initializes timing info, body stream callbacks, and cross-origin isolation flags.
  - `func_unknown_1277420` / `1277326`: SRI hash validation and integrity mismatch error routing.
  - `func_unknown_1259827`: Module bootstrap; defines `Request` class, `RequestInit` dictionary converters, and exports the fetch implementation.
- **Data structures**:
  - `Scope[670]`/`[672]`/`[673]`: Context arrays holding request state, controllers, timing objects, and promise resolvers/rejecters.
  - `RequestInit` schema: Array of converter objects for `method`, `headers`, `body`, `mode`, `credentials`, `cache`, `redirect`, `integrity`, `signal`, `duplex`.
  - Timing & policy objects: `startTime`/`endTime` tracking, `policyContainer`, `crossOriginIsolatedCapability`.
- **External calls**:
  - `globalThis.fetch`, `ServiceWorkerGlobalScope`, `TypeError`, `WeakRef`, `FinalizationRegistry`, `AbortController`, `Symbol`.
  - Internal dispatcher invocations (`Scope[651][77]`, `Scope[651][80]`) route to underlying HTTP/WebSocket transports.
- **Crypto/auth**:
  - Subresource Integrity (SRI) validation via `Scope[651][11]` (hash comparison); throws `"integrity mismatch"` on failure.
- **Interesting strings**:
  - `"local URLs only"`, `"bad port"`, `"request mode cannot be \"same-origin\""`, `"redirect mode cannot be \"follow\" for \"no-cors\" request"`, `"URL scheme must be a HTTP(S) scheme"`, `"fetch failed"`, `"integrity mismatch"`, `"ERR_INVALID_STATE"`, `"ServiceWorkerGlobalScope"`.
- **Red flags**:
  - Custom `fetch` implementation bypasses native runtime security boundaries; potential for subtle CORS/SRI bypasses or request smuggling if validation logic is flawed.
  - Heavy register-style obfuscation (`ACCU`, `Scope` arrays, `<invalid-map:hex>` property access) obscures control flow and makes static analysis brittle.
  - `WeakRef`/`FinalizationRegistry` usage for response lifecycle management could introduce GC-timing side channels or memory leaks if mismanaged.
  - Stream cancellation silently catches `ERR_INVALID_STATE`, potentially masking transport-layer failures or leaving connections in a half-open state.