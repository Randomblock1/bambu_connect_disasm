# Chunk 92

**Lines:** 84977-85598  
**File:** `chunk_0092.js`

---

- **Purpose**: Implements a custom/polyfilled WebSocket API and associated DOM event interfaces (`MessageEvent`, `CloseEvent`, `ErrorEvent`). Handles low-level frame parsing, opcode/state validation, UTF-8 decoding, binary type conversion, and internal state management via Symbols/WeakMaps. Likely a bundled Node.js-compatible WebSocket polyfill for the IoT SDK.

- **Key functions**:
  - `func_unknown_1324434`: UTF-8 string conversion/validation; throws on invalid encoding.
  - `func_unknown_1324224`: Numeric-only string validator (checks char codes 48–57).
  - `func_unknown_1324060`: Parses `key=value;` delimited strings (cookies/headers) into a `Map`.
  - `func_unknown_1323708`: WebSocket abort/close handler; safely destroys underlying socket and dispatches error events.
  - `func_unknown_1323627`: RFC 6455 WebSocket close code validator (allows `1000–1014` excluding reserved, and `3000–4999`).
  - `func_unknown_1323365`: Strict HTTP header/token character validator; rejects control chars and special symbols (`"`, `(`, `)`, `,`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\`, `]`, `{`, `}`).
  - `func_unknown_1323011`: Incoming message dispatcher; decodes `TEXT` (UTF-8) or `BINARY` (`Blob`/`ArrayBuffer`), validates `readyState`, and fires `message` events.
  - `func_unknown_1322201` & `func_unknown_1321639`: Initialize WebSocket internal symbols, opcodes, connection states, and parser state machine config.
  - `func_unknown_1317187`: Defines `MessageEvent`, `CloseEvent`, `ErrorEvent` classes with WebIDL-style converters, property descriptors, and `WeakMap`-backed internal slots.

- **Data structures**:
  - `Scope[1][2423]`: Symbol registry for WebSocket internals (`kWebSocketURL`, `kReadyState`, `kController`, `kBinaryType`, `kSentClose`, `kReceivedClose`, `kByteParser`).
  - `Scope[1][2420]`: Runtime config object (`uid`, `states`, `opcodes`, `parserStates`, `sendHints`, `emptyBuffer`).
  - `Scope[620][5]`: WebIDL converter registry for event init dictionaries (`MessageEventInit`, `CloseEventInit`, `ErrorEventInit`).
  - Multiple `WeakMap` instances: Store private/internal state for event objects to prevent prototype pollution.

- **Crypto/auth**: None directly implemented here. Contains the RFC 6455 WebSocket handshake magic GUID (`258EAFA5-E914-47DA-95CA-C5AB0DC85B11`) used for `Sec-WebSocket-Accept` SHA-1 derivation, but the hash logic resides elsewhere.

- **Interesting strings**:
  - `"258EAFA5-E914-47DA-95CA-C5AB0DC85B11"` (WebSocket handshake GUID)
  - `"Invalid utf-8 received."` / `"Received invalid UTF-8 in text frame."`
  - Opcodes: `CONTINUATION`, `TEXT`, `BINARY`, `CLOSE`, `PING`, `PONG`
  - States: `CONNECTING`, `OPEN`, `CLOSING`, `CLOSED`
  - Parser states: `INFO`, `PAYLOADLENGTH_16`, `PAYLOADLENGTH_64`, `READ_DATA`

- **Red flags**:
  - **Custom protocol implementation**: Replaces native `WebSocket` with a hand-rolled parser. Increases attack surface for frame-splitting, payload-length overflow, or state-machine bypass vulnerabilities.
  - **Manual char-code validation**: `func_unknown_1323365` uses a long `if` chain for header validation. Prone to off-by-one errors or RFC non-compliance, potentially enabling header injection or smuggling.
  - **Obfuscated error handling**: Multiple `try/catch` blocks assign `ACCU = null` or swallow exceptions, which could mask malformed frame parsing failures or lead to silent state corruption.
  - **Heavy `Scope` indirection**: Core APIs (`Scope[619][14]`, `Scope[620][5]`, etc.) are resolved via array indices, complicating static analysis and dynamic hooking.