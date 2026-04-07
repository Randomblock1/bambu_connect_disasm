# Chunk 163

**Lines:** 173418-175100  
**File:** `chunk_0163.js`

---

- **Purpose**: Implements low-level stream, buffer, and text-encoding primitives. Functions as a Node.js `stream`/`buffer`/`string_decoder` polyfill or internal runtime module for handling async iteration, binary chunking, backpressure, and stream cancellation in a non-Node environment.
- **Key functions**:
  - `func_unknown_225765` / `func_unknown_226387`: Async iterable-to-ReadableStream adapter with `objectMode` and backpressure handling.
  - `func_unknown_222684` (StringDecoder): Stateful multi-byte decoder (UTF-8, UTF-16LE, Base64, Latin1) managing split sequences across chunk boundaries.
  - `func_unknown_218785` (BufferList/Queue): Linked-list buffer manager implementing `push`, `unshift`, `shift`, `concat`, `slice`, and `toString` for internal stream buffering.
  - `func_unknown_221168` / `func_unknown_221327`: `Buffer` API wrapper/polyfill exposing `alloc`, `from`, `allocUnsafe`, and `allocUnsafeSlow`.
  - `func_unknown_218136` / `func_unknown_218332`: `AbortSignal` attachment logic for graceful stream cancellation and error propagation.
- **Data structures**:
  - Stream queue nodes: `{data: Buffer/String, next: Node}` tracked via `head`/`tail`/`length`.
  - Decoder state: `{encoding, lastNeed, lastTotal, lastChar}` for boundary-aware multi-byte reconstruction.
  - `Scope[1324]`–`Scope[1333]`: Module-level caches for built-ins (`SymbolAsyncIterator`, `Promise`, `Buffer`, error constructors, `Math`/`Number` helpers).
- **External calls**: None. Purely internal utility/polyfill logic with no network or DOM API usage in this chunk.
- **Crypto/auth**: None.
- **Interesting strings**:
  - Reversed hex-encoded property names (decompiler artifact): `68737570` → `push`, `63696c73` → `slice`, `66696873` → `shift`, `6f4c6f74` → `toLowerCase`, `726f66` → `for`, `6f707865` → `exports`.
  - Node.js error codes: `ERR_INVALID_ARG_TYPE`, `ERR_STREAM_NULL_VALUES`, `ERR_INVALID_ARG_VALUE`.
  - Encoding constants: `"utf8"`, `"utf16le"`, `"base64"`, `"latin1"`, `"ascii"`, `"hex"`.
- **Red flags**:
  - Manual multi-byte state machine (`lastNeed`/`lastChar`) is complex and prone to off-by-one errors or data corruption on malformed/truncated input.
  - Heavy polyfilling of Node.js stream internals in an IoT/browser context increases attack surface for stream exhaustion, prototype pollution, or memory leaks if backpressure isn't strictly enforced.
  - Reversed hex property obfuscation hinders static data-flow analysis and suggests deliberate anti-reversing measures in the build pipeline.