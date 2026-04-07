# Chunk 85

**Lines:** 75705-77415  
**File:** `chunk_0085.js`

---

- **Purpose**: Implements a custom `EventEmitter` class, Electron IPC bridge management, and an asynchronous file writer/logger module for the desktop client.
- **Key functions**:
  - `func_unknown_53031`/`53566`: EventEmitter constructor & prototype setup (`on`, `once`, `emit`, `removeListener`, `off`, `addListener`)
  - `func_unknown_54124`: Optimized `emit` dispatcher (switch-case on argument count 1–6, falls back to `apply`)
  - `func_unknown_56666`/`56306`/`56040`: Electron IPC bridge initialization, teardown, and cross-process event routing (`ipcMain`, `mainWindow`, `electronAPI`)
  - `func_unknown_42076`/`42590`: Registers and clears main-process IPC handlers
  - `func_unknown_42217`: IPC handler for file writes (CSV vs binary/Buffer) with progress/success reporting
  - `func_unknown_34431`/`35452`/`35925`: Async file writer class with queue management, byte tracking, and error emission
- **Data structures**:
  - EventEmitter internals: `_events` map, `_eventsCount`, listener wrappers (`{fn, context, once}`)
  - IPC state: `ipcMain`, `mainWindow`, `electronAPI`, `onEvent` callback
  - File Writer state: `path`, `writeOptions`, `writeAsync`, `asyncWriteQueue`, `bytesWritten`, `initialSize`, `hasActiveAsyncWriting`
  - Event objects: DOM-like properties (`bubbles`, `cancelable`, `currentTarget`, `eventPhase`, `stopped`, `canceled`)
- **External calls**:
  - Electron: `ipcMain.on`, `ipcMain.handle`, `dialog.showSaveDialog`
  - Node.js: `fs.readFileSync`, `fs.writeFileSync`, `fs.writeFile`, `fs.statSync`, `fs.mkdirSync`, `path.dirname`, `path.resolve`, `Buffer.from`, `Buffer.byteLength`
  - Custom: `Logger.getInstance`, `Logger.scope`
- **Interesting strings**:
  - `"~"` (Internal event name prefix)
  - `".csv"` (File type branching logic)
  - `"[log cropped]"` (Log rotation/truncation marker)
  - `"Couldn't write to"`, `"Couldn't crop file"` (Error messages)
  - Hex-encoded property names in `<invalid-map:...>` (e.g., `656d6974`=`emit`, `6c6c6163`=`call`, `68737570`=`push`, `6e696f6a`=`join`)
- **Red flags**:
  - Direct filesystem writes via IPC (`a1["filePath"]`) without visible path sanitization or validation, risking path traversal
  - Broad `try/catch` blocks in IPC handlers that swallow errors or return generic failure objects, potentially masking security-relevant failures
  - Async write queue relies on a simple boolean flag (`hasActiveAsyncWriting`) without explicit concurrency limits or backpressure controls
  - Heavy string obfuscation via hex maps complicates static analysis and may hide hardcoded paths or secrets
  - Event prefixing with `~` could cause namespace collisions if mixed with standard DOM or Node events