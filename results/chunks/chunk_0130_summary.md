# Chunk 130

**Lines:** 127936-129456  
**File:** `chunk_0130.js`

---

- **Purpose**: Implements a robust, cross-platform file system utility layer (clearly a vendored/obfuscated combination of `fs-extra` and `graceful-fs`). Handles recursive directory copying/moving, path validation, inode/device equality checks, timestamp preservation, and automatic retry/queueing for file descriptor exhaustion (`EMFILE`/`ENFILE`).

- **Key functions**:
  - `func_unknown_822070` / `func_unknown_819823`: Async/sync entry points for `copy`/`move` operations. Normalizes options (`overwrite`, `clobber`, `preserveTimestamps`, `dereference`, `errorOnExist`).
  - `func_unknown_821319` / `func_unknown_821087`: Recursive parent-path validation to prevent copying/moving a directory into a subdirectory of itself.
  - `func_unknown_820485` / `func_unknown_819860`: Source/destination stat comparison. Checks `ino`/`dev` equality to prevent self-overwrites and validates type mismatches (dir vs file).
  - `func_unknown_816572` / `func_unknown_816456` / `func_unknown_816385`: Retry queue manager. Intercepts `EMFILE`/`ENFILE` errors, applies exponential backoff (`Math.max/min`), enforces a 60-second timeout, and re-enqueues failed operations.
  - `func_unknown_813102`: `gracefulify` wrapper. Monkey-patches the native `fs` module (`readFile`, `writeFile`, `copyFile`, `readdir`, `ReadStream`, `WriteStream`) to inject retry logic globally.

- **Data structures**:
  - **Retry Queue**: `Scope[1][1397][Scope[1][1401]]` stores arrays of `[fn, args, callback, enqueueTime, lastRetryTime]`.
  - **Options Schema**: `{ overwrite: bool, clobber: bool, preserveTimestamps: bool, dereference: bool, errorOnExist: bool }`.
  - **Stat Wrapper**: `{ srcStat, destStat, isChangingCase: bool }` used to pass validation results through callback chains.

- **External calls**:
  - Native `fs`: `stat`, `lstat`, `statSync`, `lstatSync`, `copyFile`, `readdir`, `mkdir`, `unlink`, `chmod`, `openSync`, `closeSync`, `futimes`, `futimesSync`, `access`.
  - Native `path`: `resolve`, `dirname`, `basename`, `sep`, `parse`.
  - Native `process`: `cwd()`, `version`, `emitWarning()`, `arch`.

- **Interesting strings**:
  - `"Cannot copy '...' to a subdirectory of itself, '...'."`
  - `"Source and destination must not be the same."`
  - `"Using the preserveTimestamps option in 32-bit node is not recommended;\n\n\tsee https://github.com/jprichardson/node-fs-extra/issues/269"`
  - Queue state markers: `"ENQUEUE"`, `"RETRY"`, `"TIMEOUT"`
  - Error codes: `"EINVAL"`, `"UNKNOWN"`, `"ENOENT"`, `"EMFILE"`, `"ENFILE"`

- **Red flags**:
  - **Global monkey-patching**: `gracefulify` overwrites native `fs` methods and stream prototypes. This can silently intercept or alter all file I/O in the runtime, complicating debugging and creating potential race conditions.
  - **Synchronous FS calls**: Heavy use of `statSync`, `openSync`, `futimesSync` within async flows risks blocking the Node.js event loop under load.
  - **Obfuscated standard methods**: `<invalid-map:...>` placeholders decode to common JS/Node methods (`join`, `filter`, `split`, `reduce`, `parse`, `toLower`, `catch`, `all`, `now`, `Math.max/min`, `push`, `concat`, `shift`, `pop`, `call`, `create`, `substr`). Indicates aggressive anti-analysis tooling.
  - **Retry queue memory risk**: The queue relies on `Date.now()` deltas and array `push`/`shift`. Persistent `EMFILE` errors could cause unbounded queue growth or stale callback retention if not properly garbage-collected.