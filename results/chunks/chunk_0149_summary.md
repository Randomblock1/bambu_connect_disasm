# Chunk 149

**Lines:** 154095-155071  
**File:** `chunk_0149.js`

---

- **Purpose**: Implements a heavily obfuscated WebSocket library (functionally identical to the `ws` npm package v8+). Provides server-side connection management (`WebSocketServer`), client-side duplex stream wrappers, HTTP upgrade handling, subprotocol negotiation, and connection lifecycle state tracking.
- **Key functions**:
  - `func_unknown_453399`: `WebSocketServer` constructor. Validates options, initializes underlying HTTP server, and binds `upgrade`/`listening`/`error`/`connection` listeners.
  - `func_unknown_437837`: Main `WebSocket` class factory. Registers state constants, instance properties, and `on<event>` getters/setters.
  - `func_unknown_451462` + stream helpers (`452318`, `452021`, `451812`, etc.): `createWebSocketStream` implementation. Bridges WS frames to Node.js `Duplex` streams with backpressure, pause/resume, and cleanup logic.
  - `func_unknown_452548`: Subprotocol header parser. Validates RFC-compliant tokens, detects duplicates, and throws `SyntaxError` on malformed input.
  - `func_unknown_453914` & `458162`: Manual HTTP response writers (e.g., `426 Upgrade Required`, generic error pages).
- **Data structures**:
  - Default options: `{ maxPayload: 104857600, perMessageDeflate: false, clientTracking: true, allowSynchronousEvents: true, autoPong: true, skipUTF8Validation: false }`
  - State array: `["CONNECTING", "OPEN", "CLOSING", "CLOSED"]`
  - `clients`: `Set` for active connection tracking.
  - Internal symbols/keys: `kForOnEventAttribute`, `kStatusCode`, `kWebSocket`, `kAborted`.
- **External calls**:
  - `process.nextTick` for async state transitions and deferred cleanup.
  - `http.createServer` (via `Scope[1][2]["createServer"]`).
  - `crypto.randomBytes` & `crypto.createHash` (imported for handshake key generation).
  - `Object.defineProperty`, custom `DefineClass` & `_CopyDataProperties` runtime helpers.
- **Crypto/auth**:
  - Imports `randomBytes`/`createHash` for standard WebSocket handshake (`Sec-WebSocket-Key`/`Accept` computation), though the actual handshake routine is abstracted in this chunk.
- **Interesting strings**:
  - `"One and only one of the \"port\", \"server\", or \"noServer\" options must be specified"`
  - `"The server is operating in \"noServer\" mode"` / `"The server is not running"`
  - `"Unexpected character at index"`, `"The \"...\" subprotocol is duplicated"`
  - Regex: `/^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/` (valid HTTP token characters)
  - Hex-deobfuscated methods: `indexOf` (`65646e69`), `slice` (`63696c73`), `map`/`join`/`charAt`/`push`/`parse`.
- **Red flags**:
  - **Excessive Payload Limit**: `maxPayload: 104857600` (100MB) is unusually high for IoT/3D printer telemetry, risking memory exhaustion or DoS if upstream validation is missing.
  - **Synchronous Event Execution**: `allowSynchronousEvents: true` can trigger stack overflows or reentrancy bugs in high-throughput or deeply nested event chains.
  - **Manual HTTP Construction**: `func_unknown_458162` manually concatenates HTTP status lines and headers, bypassing Node's built-in sanitization. Potential CRLF/header injection if untrusted data flows into `a2`.
  - **Aggressive Obfuscation**: Standard `ws` code is deliberately mangled with register-style variables and custom scope arrays, likely to hide patches, telemetry hooks, or anti-analysis measures.
  - **Prototype Pollution Risk**: Heavy reliance on `_CopyDataProperties` and dynamic object merging on user-supplied options without strict schema validation.