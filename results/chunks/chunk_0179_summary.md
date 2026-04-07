# Chunk 179

**Lines:** 192362-194115  
**File:** `chunk_0179.js`

---

- **Purpose**: Implements Node.js `stream.Readable` core logic and its internal `BufferList`. Manages stream backpressure, flowing/paused modes, async iteration (`Symbol.asyncIterator`), chunk buffering/decoding, and `highWaterMark` calculations. This is standard library infrastructure, not application-specific code.
- **Key functions**:
  - `func_unknown_97728`: `Readable` constructor; binds `_read`, `_destroy`, `_construct`, and handles `AbortSignal`.
  - `func_unknown_97138`: `ReadableState` constructor; initializes stream state flags via bitmask, `highWaterMark`, and `decoder`.
  - `func_unknown_98602`: `readableAddChunk`; validates input types (string/Buffer/Uint8Array), handles encoding conversion, and pushes chunks to the buffer.
  - `func_unknown_107436`: Async generator implementing `Readable.prototype[Symbol.asyncIterator]` with `destroyOnReturn`/`autoDestroy` handling.
  - `func_unknown_94836`: `Readable.from()` factory; wraps strings, buffers, or iterables into a readable stream.
  - `func_unknown_100139`: Bitwise `highWaterMark` alignment (rounds up to next power of 2, caps at 1GiB).
  - `func_unknown_92956`/`93374`/`93639`: `BufferList` methods for concatenating, slicing, and consuming linked buffer chunks.
- **Data structures**:
  - `ReadableState`: Tracks `flowing`, `ended`, `destroyed`, `errored`, `highWaterMark`, `buffer` (linked list), `state` (bitmask), `decoder`, `awaitDrainWriters`.
  - `BufferList`: Doubly-linked list of chunks (`head`, `tail`, `length`) with slice/consume/concat utilities.
- **External calls**:
  - `Scope[1441][2]["nextTick"]` → `process.nextTick`
  - `Scope[1459][5]["allocUnsafe"]` / `Scope[1441][12]["from"]` → `Buffer.allocUnsafe` / `Buffer.from`
  - `Scope[1459][6]` → `util.inspect`
- **Interesting strings**: `"readable"`, `"data"`, `"endReadable"`, `"pipeOnDrain"`, `"maybeReadMore read 0"`, `"<= 1GiB"`, `"utf8"`, `"ERR_INVALID_ARG_TYPE"`, `"ERR_STREAM_NULL_VALUES"`, `"nodejs.util.inspect.custom"`
- **Red flags**:
  - Heavy obfuscation of standard Node.js internals (`stream`/`buffer` modules), complicating static analysis.
  - `Buffer.allocUnsafe` usage is standard but requires careful downstream handling to prevent info-leak if uninitialized memory is exposed.
  - Bitwise state management (`state & ~(flag)`) is typical for streams but heavily mangled here, increasing risk of misinterpreting stream lifecycle states during dynamic analysis.