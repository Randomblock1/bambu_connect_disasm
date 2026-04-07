# Chunk 152

**Lines:** 158171-159626  
**File:** `chunk_0152.js`

---

- **Purpose**: Implements a complete WebSocket frame parser and sender state machine. Handles RFC 6455 frame construction, masking, fragmentation, payload length encoding (125/126/127 thresholds), permessage-deflate decompression, and UTF-8/status code validation. Architecturally identical to the Node.js `ws` library (`lib/receiver.js` / `lib/sender.js`).

- **Key functions**:
  - `func_unknown_421388`: Receiver/parser constructor; initializes state, buffers, max payload limits, and binary type preferences.
  - `func_unknown_422604`: Main parsing loop (`startLoop`); routes execution through a numeric state machine (`_state` 0–6).
  - `func_unknown_422890`: Frame header parser (`getInfo`); validates FIN, RSV1-3, opcode, MASK bits, and transitions to length/mask states.
  - `func_unknown_428929`: Generic frame builder; packs FIN/RSV/opcode, encodes payload length, applies client masking, and returns frame buffers.
  - `func_unknown_430763` / `func_unknown_430264`: Pong (opcode 10) and Ping (opcode 9) frame generators.
  - `func_unknown_429633`: Close frame generator (opcode 8); validates status codes and attaches reason payloads.
  - `func_unknown_426663`: Message reassembler; concatenates fragments, validates UTF-8, and emits `message` events.
  - `func_unknown_427511`: Control message handler; processes close/ping/pong, validates close codes, emits `conclude`/`ping`/`pong`.

- **Data structures**:
  - **Parser state**: `_state` (enum 0–6), `_bufferedBytes`, `_buffers` (chunk queue), `_fragments`, `_opcode`, `_fin`, `_masked`, `_payloadLength`, `_maxPayload`, `_extensions`, `_binaryType` (`nodebuffer`/`arraybuffer`/`blob`).
  - **Frame config**: `{ fin, rsv1, opcode, mask, maskBuffer, generateMask, readOnly, length }`.
  - **Validation tables**: `tokenChars` (256-byte lookup for valid WS header tokens), UTF-8 validation fallbacks.

- **External calls**:
  - `Buffer.allocUnsafe`, `Buffer.from`, `Buffer.byteLength`, `Buffer.alloc`
  - `Uint8Array` slicing/copying, `setImmediate` (async event deferral)
  - `this.emit()` (EventEmitter pattern for `message`, `ping`, `pong`, `conclude`)
  - `this._extensions[...].decompress()` (permessage-deflate integration)

- **Crypto/auth**:
  - Implements RFC 6455 client-to-server **XOR masking** (`generateMask`, `_maskBuffer`, `Scope[1207][9]`). Not cryptographic; purely protocol compliance.
  - No JWT, TLS, or application-level auth logic in this chunk.

- **Interesting strings**:
  - `"The data size must not be greater than 125 bytes"` / `"The message must not be greater than 123 bytes"`
  - `"Max payload size exceeded"`, `"invalid UTF-8 sequence"`, `"invalid status code"`
  - `"RSV2 and RSV3 must be clear"`, `"RSV1 must be clear"`, `"MASK must be set/clear"`, `"FIN must be set"`
  - Error codes: `WS_ERR_INVALID_CLOSE_CODE`, `WS_ERR_INVALID_UTF8`, `WS_ERR_UNSUPPORTED_MESSAGE_LENGTH`, `WS_ERR_UNEXPECTED_RSV_2_3`, `WS_ERR_INVALID_OPCODE`, `WS_ERR_EXPECTED_FIN`, `WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH`, `WS_ERR_EXPECTED_MASK`, `WS_ERR_UNEXPECTED_MASK`, `WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH`
  - `process.env.WS_NO_UTF_8_VALIDATE`

- **Red flags**:
  - Heavy use of `Buffer.allocUnsafe` without explicit zeroing; standard for performance but risks info leaks if buffers are reused or partially overwritten.
  - `allowSynchronousEvents` toggle switches between sync `emit()` and `setImmediate()`; misconfiguration could enable stack exhaustion or ReDoS-like event loop starvation.
  - Fragmentation state (`_fragmented`, `_totalPayloadLength`) relies on JS floating-point math; while capped at `2^53-1`, edge-case payload accumulation could bypass `_maxPayload` checks if not strictly validated.
  - Obfuscated state transitions and dynamic property access (`Scope[1207][*]`) complicate auditing for frame injection, RSV bypass, or masking evasion attacks.