# Chunk 90

**Lines:** 82590-84003  
**File:** `chunk_0090.js`

---

- **Purpose**: Implements a custom, RFC 6455-compliant WebSocket client stack (constructor, event handlers, send queue, and binary frame parser). Likely a bundled polyfill or `undici`/`ws`-derived implementation replacing native `WebSocket` for consistent cross-environment behavior in the SDK.

- **Key functions**:
  - `func_unknown_1336965`: `WebSocket` constructor. Validates URL, normalizes `http`/`https` → `ws`/`wss`, rejects fragments, deduplicates protocols, initializes connection state.
  - `func_unknown_1338667`: `send()` method. Type-checks payloads (`string`, `ArrayBuffer`, `TypedArray`, `Blob`), tracks `bufferedAmount`, and enqueues frames.
  - `func_unknown_1338206`: `close()` method. Validates close codes (1000 or 3000–4999) and reason strings (≤123 bytes per spec).
  - `func_unknown_1331077`: Core frame parser state machine (`INFO` → `PAYLOADLENGTH_16/64` → `READ_DATA`). Handles opcodes, masking validation, fragmentation rules, and `permessage-deflate` decompression.
  - `func_unknown_1334251`: Control frame handler. Parses `CLOSE`, auto-responds to `PING` with `PONG`, and publishes to internal event channels.
  - `func_unknown_1335831`: Async `SendQueue` processor. Sequentially drains pending frames, awaiting promises for `Blob`→`ArrayBuffer` conversions.

- **Data structures**:
  - `SendQueue` class: Uses `WeakMap`/`WeakSet` for private fields, manages frame buffering, promise resolution, and backpressure.
  - `ByteParser` class: Extends `Writable` stream; maintains parser state, opcode tracking, payload buffers, and close info.
  - Internal state objects: Track `readyState`, `binaryType`, `bufferedAmount`, `url`, `protocol`, and event callbacks (`onmessage`, `onerror`, etc.).

- **External calls**:
  - `Buffer.from()`, `Buffer.allocUnsafe()`, `Buffer.byteLength()`
  - `new URL()`, `new Set()`
  - `Scope[602][9]["converters"]` (WebIDL-style type coercion library)
  - `permessage-deflate` decompression routine
  - Internal pub/sub channels (`Scope[611][19]["ping"]["publish"]`)

- **Crypto/auth**: None in this chunk. Focus is strictly on transport-layer protocol mechanics.

- **Interesting strings**:
  - `"Sent before connected."`, `"InvalidStateError"`
  - `"invalid code"`, `"InvalidAccessError"`
  - `"Reason must be less than 123 bytes; received"`
  - `"Expected a ws: or wss: protocol, got"`
  - `"Frame cannot be masked"`, `"RSV1, RSV2, RSV3 must be clear"`
  - `"Received payload length > 2^31 bytes."`
  - `"Invalid UTF-8"`, `"Invalid status code"`

- **Red flags**:
  - **Custom parser attack surface**: Replacing native `WebSocket` with a JS-implemented parser introduces risks for frame injection, state machine desync, or buffer mishandling if edge cases aren't rigorously tested.
  - `Buffer.allocUnsafe` usage in `consume()` and close-frame parsing could leak uninitialized memory if not explicitly overwritten, though standard for performance.
  - Heavy `Scope` array indirection and `<invalid-map>` decompiler artifacts obscure exact control flow, complicating vulnerability auditing.
  - Strict RFC compliance checks (masking rejection, RSV validation, payload limits) are present, but custom implementations historically suffer from bypasses in fragmentation or extension negotiation (`permessage-deflate`).