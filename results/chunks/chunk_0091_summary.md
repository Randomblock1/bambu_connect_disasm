# Chunk 91

**Lines:** 84004-84976  
**File:** `chunk_0091.js`

---

- **Purpose**: Implements a custom, RFC 6455-compliant WebSocket client stack. Handles HTTP upgrade via `fetch`, manual frame construction/masking, `permessage-deflate` compression, connection state management, and graceful closure. Likely a polyfill or internal runtime implementation (resembles Node.js `undici` WebSocket internals).
- **Key functions**:
  - `func_unknown_1326211` (`establishWebSocketConnection`): Generates `Sec-WebSocket-Key`, sets upgrade headers, dispatches `fetch` with `mode: "websocket"`.
  - `func_unknown_1326871` (`processResponse`): Validates 101 status, verifies `Sec-WebSocket-Accept` hash, attaches raw socket listeners, finalizes connection.
  - `func_unknown_1328122` (`closeWebSocketConnection`): Manages close handshake, sends Close frames with codes/reasons, updates state machine.
  - `func_unknown_1325226`/`1325194` (`WebsocketFrameSend`): Constructs binary frames, handles payload length encoding (125/126/127), applies XOR masking.
  - `func_unknown_1329243`/`1329619` (`PerMessageDeflate`): Negotiates and streams zlib inflation for `permessage-deflate` extension.
- **Data structures**:
  - State machine constants: `kReadyState`, `states` (CONNECTING/OPEN/CLOSING/CLOSED), `opcodes`, `sentCloseFrameState`.
  - Frame buffers: Symbol-keyed `kBuffer` and `kLength` for streaming decompression.
  - Fetch config: `mode: "websocket"`, `credentials: "include"`, custom `headersList` object.
- **External calls**:
  - `fetch` (via wrapper) for initial HTTP upgrade.
  - `node:crypto` (`randomBytes`, `createHash`, `createInflateRaw`) with fallback polyfills.
  - `Buffer` APIs (`allocUnsafe`, `from`, `writeUInt16BE`, `writeUIntBE`).
  - `TextDecoder`/ICU-based UTF-8 decoding.
- **Crypto/auth**:
  - Handshake verification: `SHA1(key + magic_guid)` compared against `Sec-WebSocket-Accept` header.
  - Frame masking: 4-byte random key XORed with payload per RFC 6455.
  - Compression: `zlib.createInflateRaw` with `server_max_window_bits` validation.
- **Interesting strings**:
  - `"sec-websocket-key"`, `"sec-websocket-version"`, `"13"`
  - `"permessage-deflate; client_max_window_bits"`
  - `"Upgrade"`, `"websocket"`, `"Connection"`, `"upgrade"`
  - `"Sec-WebSocket-Accept"`, `"sha1"`, `"base64"`
  - `"Invalid server_max_window_bits"`, `"Received network error or non-101 status code."`
- **Red flags**:
  - **Weak RNG Fallback**: `func_unknown_1324990` uses `Math.random()` if `node:crypto` is unavailable. Predictable masking keys violate RFC 6455, enabling cache poisoning, MITM, or frame injection.
  - **Custom Protocol Stack**: Bypasses native WebSocket implementations. Manual frame parsing/state tracking increases risk of desync, buffer overflows, or extension parsing bypasses.
  - **Obfuscated Magic GUID**: `Scope[616][2]` (used in SHA1 hash) is dynamically loaded, hiding the standard WS GUID from static analysis.
  - **Aggressive State Mutation**: Heavy reliance on `Scope` arrays and direct property assignment without encapsulation increases race condition potential during rapid connect/close cycles.