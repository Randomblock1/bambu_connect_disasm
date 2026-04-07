# Chunk 100

**Lines:** 94499-94866  
**File:** `chunk_0100.js`

---

- **Purpose**: Implements the `Request` interface for the Fetch API (likely a polyfill or custom runtime wrapper). Handles object construction, URL parsing/validation, `AbortSignal` propagation, property accessors, and string inspection.
- **Key functions**:
  - `func_unknown_1261015`: `Request` constructor. Validates `input`/`init`, parses URLs, rejects embedded credentials, initializes internal state, and handles cloning vs new requests.
  - `func_unknown_1267106`: `AbortSignal` cloning/propagation. Manages listener attachment via `WeakRef` and `Set` to safely forward cancellation signals.
  - `func_unknown_1267468`: Request stringifier/inspector. Formats all standard request properties using `formatWithOptions`.
  - `func_unknown_1266xxx` series: Standard property getters (`method`, `url`, `headers`, `mode`, `credentials`, `cache`, `redirect`, `integrity`, `keepalive`, `referrer`, `destination`, `bodyUsed`/`isDisturbed`, `dispatcher`).
- **Data structures**: Internal request state stored at `this[Scope[675][23]]` mirrors the Fetch spec: `{method, url, headers, destination, referrerPolicy, mode, credentials, cache, redirect, integrity, keepalive, isReloadNavigation, isHistoryNavigation, signal, body, dispatcher}`.
- **External calls**: Relies on internal `Scope` registry for `converters`, `brandCheck`, `util`, `formatWithOptions`. Uses native `TypeError`, `WeakRef`, `Set`, and implicit `URL` constructor.
- **Interesting strings**: `"Request cannot be constructed from a URL that includes credentials:"`, `"Failed to parse URL from"`, `"no-referrer"`, `"about:client"`, `"EnvironmentSettingsObject"`, `"cors"`, `"unusable"`, `"RequestInit"`, `"signal"`.
- **Red flags**: 
  - Heavy obfuscation of standard Web API polyfill code; `Scope` array indexing suggests a bundled/internal module registry that could be targeted if exposed.
  - Manual `AbortSignal` handling via `WeakRef`/`Set` may introduce memory leaks or race conditions in long-running IoT/embedded contexts if GC behavior differs from standard browsers/Node.
  - Strict `brandCheck` enforcement is typical of polyfills but can be fragile against prototype manipulation or cross-realm object passing.