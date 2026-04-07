# Chunk 52

**Lines:** 27651-28903  
**File:** `chunk_0052.js`

---

- **Purpose**: Implements the HTTP request/response lifecycle (error handling, redirects, timeouts), a custom cancellation token system, local device discovery via SSDP/UDP, initial TCP login handshake with printers, and file upload streaming.
- **Key functions**:
  - `func_unknown_770217`/`770517`: HTTP request builders with timeout, redirect, and error/abort handler attachment.
  - `func_unknown_760207`/`760317`/`760425`: Custom `CancellationToken` implementation with parent/child chaining, event listeners, and promise integration.
  - `func_unknown_758963`/`759496`: TCP login payload construction and socket response parser (`wait_auth`, `SUCCESS`, `FAILURE`).
  - `func_unknown_756652`/`756833`: SSDP/UDP multicast discovery and device list management.
  - `func_unknown_755035`: Device file upload handler (supports file paths and `Readable` streams).
  - `func_unknown_768055`/`768222`: Throttled (~1s) upload/download progress tracker.
- **Data structures**:
  - `CancellationToken`: `{ _cancelled, _parent, parentCancelHandler, onCancel(), cancel() }`
  - `HttpError`: `{ statusCode, name: "HttpError", code: "HTTP_ERROR_<status>" }`
  - Progress Object: `{ total, delta, transferred, percent, bytesPerSecond }`
  - SSDP Device Object: `{ ip, id, devModel, devName, connectMode, bind, secure, version }`
  - Login Payload: `{ sequence_id, command: "login", wifi, tutk, iot, apix, emqx, timezone, user_id, environment }`
- **External calls**:
  - UDP socket operations (`createSocket("udp4")`, `addMembership`, `setBroadcast`) for local discovery.
  - TCP socket communication for device login (`getTCPLoginTicket`, `socket.on("data")`).
  - Internal HTTP client methods: `doApiRequest`, `createRequest`, `handleResponse`, `addRedirectHandlers`.
  - Electron app lifecycle: `app.once("window-all-closed")` (confirms desktop client context).
- **Crypto/auth**:
  - No direct cryptographic operations in this chunk.
  - Manages auth state via TCP handshake (`wait_auth` → `SUCCESS`/`FAILURE`) and emits `loginReport`.
  - Relies on upstream token/session management for HTTP requests.
- **Interesting strings**:
  - `"command": "login"`, `"wait_auth"`, `"SUCCESS"`, `"FAILURE"`
  - `"ssl://...:8883"` (MQTT/EMQX broker endpoint)
  - SSDP headers: `"DevModel.bambu.com"`, `"DevName.bambu.com"`, `"DevConnect.bambu.com"`, `"DevBind.bambu.com"`, `"Devseclink.bambu.com"`, `"DevVersion.bambu.com"`
  - `"HTTP_ERROR_"`, `"Request has been aborted by the server"`
  - `"window-all-closed"`
- **Red flags**:
  - Aggressive obfuscation (`Scope` arrays, register variables, reversed/mangled property access like `JSON`/`Date.now`/`Math.round`) complicates static analysis.
  - Custom `CancellationToken` and complex promise chaining introduce potential race conditions or unhandled rejection paths.
  - SSDP discovery trusts custom Bambu-specific UDP headers without validation, enabling local network spoofing.
  - File upload (`uploadFileToDevice`) accepts raw `Readable` streams without explicit size limits or sanitization in this scope.
  - TCP login resolves on `"wait_auth"` and leaves the socket open for subsequent steps, creating a stateful auth window that could be exploited if upstream validation is weak.