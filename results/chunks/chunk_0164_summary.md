# Chunk 164

**Lines:** 175101-176639  
**File:** `chunk_0164.js`

---

- **Purpose**: Implements core Node.js stream utilities, lifecycle management, and promisified completion handling (`stream.finished`). Manages readable/writable state tracking, destruction, error propagation, and event listener wiring for stream piping. This is a decompiled/bundled version of Node.js `internal/streams/utils.js` and `stream/promises.js`.
- **Key functions**:
  - `func_unknown_216609`: Initializes `Stream` class, inherits from `EventEmitter`, attaches `pipe` and `prependListener`.
  - `func_unknown_216791`: Implements `pipe()` logic; wires `data`, `drain`, `end`, `error`, and `close` events between source/destination streams.
  - `func_unknown_217231`: Cleanup routine for `pipe()`; removes all bound event listeners to prevent leaks.
  - `func_unknown_213657`: Exports stream destruction/construct utilities (`destroy`, `undestroy`, `errorOrDestroy`, `construct`).
  - `func_unknown_211125` (`finished`): Promisified stream completion handler; attaches lifecycle listeners and integrates `AbortSignal` cancellation.
  - `func_unknown_205306`: Initializes type-checking utilities (`isReadable`, `isWritable`, `isNodeStream`, `isWebStream`, `isDuplexNodeStream`, `isServerRequest`, etc.).
- **Data structures**:
  - Internal state objects: `_readableState`, `_writableState` (track `destroyed`, `errored`, `constructed`, `closeEmitted`, `endEmitted`, `finished`, `reading`, `writable`).
  - Utility export map: Contains `isDestroyed`, `isReadable`, `isWritable`, `isNodeStream`, `isWebStream`, `isDuplexNodeStream`, `isServerRequest`, `isServerResponse`, `willEmitClose`.
  - Symbol keys: `nodejs.stream.destroyed`, `nodejs.stream.errored`, `nodejs.stream.readable`, `nodejs.stream.writable`, `nodejs.stream.disturbed`, `nodejs.webstream.isClosedPromise`.
- **External calls**:
  - `EventEmitter` API: `on`, `emit`, `removeListener`, `prependListener`, `listenerCount`, `once`.
  - `process.nextTick` (via `Scope[...]["nextTick"]`) for async state transitions and error propagation.
  - `AbortSignal` / `addAbortListener` for cancellation handling.
  - *Note*: No direct network, WebSocket, or HTTP calls in this chunk; purely internal stream plumbing.
- **Crypto/auth**: None. Standard stream lifecycle/state management only.
- **Interesting strings**:
  - `"nodejs.stream.destroyed"`, `"nodejs.stream.errored"`, `"nodejs.stream.readable"`, `"nodejs.stream.writable"`, `"nodejs.stream.disturbed"`
  - `"nodejs.webstream.isClosedPromise"`, `"nodejs.webstream.controllerErrorFunction"`
  - Error codes: `"ERR_MULTIPLE_CALLBACK"`, `"ERR_STREAM_PREMATURE_CLOSE"`, `"AbortError"`
  - Stream events: `"data"`, `"drain"`, `"end"`, `"error"`, `"close"`, `"finish"`, `"abort"`, `"request"`, `"complete"`
- **Red flags**:
  - Heavy obfuscation of standard Node.js `stream` internals suggests deliberate bundling to hide modifications or prevent tampering analysis.
  - Manual event listener attachment/detachment in `pipe` and `finished` could introduce memory leaks or race conditions if the obfuscated control flow is altered.
  - Reliance on `nextTick` for error/state propagation is standard but could be exploited if callback queues are intercepted or manipulated in the host environment.
  - No direct vulnerabilities observed, but the obfuscation layer obscures potential backdoors or altered stream behavior (e.g., silent data interception, modified error handling, or bypassed `AbortSignal` checks).