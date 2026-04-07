# Chunk 160

**Lines:** 169521-171106  
**File:** `chunk_0160.js`

---

- **Purpose**: Implements Node.js-compatible `stream.Writable` and `stream.Readable` internal state management, lifecycle methods, and prototype definitions. Handles buffering, backpressure (`highWaterMark`), corking/uncorking, async iteration, error propagation, and stream teardown.
- **Key functions**:
  - `func_unknown_244460` / `func_unknown_245463`: Core `.write()` logic with backpressure checks, buffer queuing, and drain signaling.
  - `func_unknown_248078`: `.end()` implementation; handles pending writes, `finish`/`prefinish` events, and auto-destroy.
  - `func_unknown_247282`: Internal write queue processor; batches chunks, calls `_write`/`_writev`, and manages `bufferedIndex`.
  - `func_unknown_246120`: `onwrite` completion handler; updates state, triggers drain, schedules next ticks.
  - `func_unknown_226651`: Module initializer; defines `Readable`/`Writable` prototypes, property descriptors, bitmask state flags, and links to `EventEmitter`/`Stream` bases.
- **Data structures**:
  - `_writableState` / `_readableState`: Track lifecycle (`corked`, `destroyed`, `ending`, `finished`, `errored`, `highWaterMark`, `length`, `buffered`, `bufferedIndex`, `pendingcb`, `sync`, `writecb`, `afterWriteTickInfo`, `objectMode`, `autoDestroy`, `emitClose`).
  - Bitmask constants: Powers of 2 (`1`, `2`, `4`, `8`...`262144`) representing stream state flags (`objectMode`, `ended`, `reading`, `needReadable`, `autoDestroy`, etc.).
  - `Scope[1306]` / `Scope[1311]`: Array-based module registries holding standard utilities, error constructors, and base class references.
- **External calls**:
  - `Scope[1306][2]["nextTick"]`: Async scheduling polyfill (`process.nextTick` or `setTimeout(fn, 0)`).
  - `Scope[1306][8]["isEncoding"]` / `["from"]`: Buffer/encoding validation & conversion.
  - `Scope[1306][7]["_isUint8Array"]` / `["_uint8ArrayToBuffer"]`: Type checking & normalization.
  - `Scope[1][394]` / `Scope[1][395]`: Module caching/export mechanism.
- **Crypto/auth**: None. Pure stream infrastructure.
- **Interesting strings**:
  - Standard Node.js stream error codes: `ERR_INVALID_ARG_TYPE`, `ERR_METHOD_NOT_IMPLEMENTED`, `ERR_STREAM_PUSH_AFTER_EOF`, `ERR_STREAM_UNSHIFT_AFTER_END_EVENT`.
  - Stream events: `"finish"`, `"prefinish"`, `"drain"`, `"end"`.
  - Obfuscated property names (`<invalid-map:...>`): `68737570` → `push`, `696c7073` → `splice`, `6e756f63` → `count`, `6c6c6163` → `call` (reversed ASCII).
- **Red flags**:
  - Aggressive obfuscation of standard library internals via `Scope` arrays and reversed property names complicates static analysis.
  - Heavy reliance on `pendingcb` counters and `nextTick` scheduling could lead to unhandled rejections or resource leaks if stream teardown (`autoDestroy`, `emitClose`) is misconfigured or bypassed.
  - No direct vulnerabilities, but the complexity makes it a potential vector for prototype pollution if stream state objects are exposed or improperly merged downstream.