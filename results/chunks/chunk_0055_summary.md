# Chunk 55

**Lines:** 32547-34002  
**File:** `chunk_0055.js`

---

- **Purpose**: Implements a local network communication stack for Bambu printers, featuring an FTP client for file transfers/progress tracking, a LAN MQTT bridge for real-time telemetry/command routing, and Electron IPC/store initialization for persistent app configuration.

- **Key functions**:
  - `func_unknown_726193`–`func_unknown_728168`: FTP client core. Manages control/data sockets, TLS negotiation, command/response parsing, task tracking, and timeout/error handling.
  - `func_unknown_735712`–`func_unknown_735870`: Transfer progress tracker. Polls `bytesRead`/`bytesWritten` at 500ms intervals and emits structured progress objects.
  - `func_unknown_722768`–`func_unknown_723926`: LAN MQTT client wrapper. Handles async connect/subscribe/unsubscribe, topic routing (`device/{id}/request`, `device/{id}/report`), and JSON payload parsing.
  - `func_unknown_721497`–`func_unknown_721181`: Electron config sync. Bridges main/renderer processes via IPC to resolve `userData` paths, app version, and working directories.

- **Data structures**:
  - `FileType` enum: `Unknown` (0), `File` (1), `Directory` (2), `SymbolicLink` (3).
  - FTP file metadata: `{name, type, size, rawModifiedAt, modifiedAt, permissions: {user, group, world}, hardLinkCount, link, group, user, uniqueID}`.
  - MQTT connection config: `{clean: true, connectTimeout: 4000, clientId, protocol, hostname, port, username: "bblp", password, rejectUnauthorized: true, servername, ca}`.
  - Progress payload: `{name, type, bytes, bytesOverall}`.

- **External calls**:
  - MQTT: `connectAsync`, `subscribeAsync`, `unsubscribeAsync`, `publish` (ports 1883/8883).
  - Electron IPC: `ipcRenderer.sendSync("electron-store-get-data")`, `ipcMain.on("electron-store-get-data", ...)`.
  - Node/Electron APIs: `app.getPath("userData")`, `app.getVersion()`, `shell.openPath()`, `Buffer.alloc()`, `Object.defineProperty()`.

- **Crypto/auth**:
  - MQTT TLS: Enforces `openSSL` with `rejectUnauthorized: true`, pins `servername` to device ID, and injects a bundled CA certificate (`Scope[1][67]`).
  - Credentials: Hardcoded MQTT username `"bblp"` (Bambu Lab default); password passed dynamically from options.
  - FTP: Masks `PASS` command in verbose logs (`> PASS ###`).

- **Interesting strings**:
  - `"Data transfer should start but there is no data connection."`
  - `"User launched a task while another one is still running. Forgot to use 'await' or '.then()'?"`
  - `"device/{id}/request"`, `"device/{id}/report"`
  - `"lanMqttConnected"`, `"lanMqttDisconnected"`, `"mqttMessage"`
  - `"electron-store-get-data"`
  - `"Server closed connection unexpectedly."`

- **Red flags**:
  - Hardcoded CA reference (`Scope[1][67]`) with `rejectUnauthorized: true` could be bypassed or misconfigured, weakening TLS pinning.
  - Synchronous IPC (`ipcRenderer.sendSync`) blocks the renderer thread; vulnerable to main-process hangs or DoS.
  - ESM polyfill helpers (`func_unknown_734657`) iterate object properties without strict `hasOwnProperty` guards, creating potential prototype pollution vectors.
  - Heavy `Scope` array/register obfuscation masks control flow; dynamic property access (`<invalid-map:hex>`) suggests anti-tamper or environment-checking routines.