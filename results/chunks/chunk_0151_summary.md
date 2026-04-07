# Chunk 151

**Lines:** 156609-158170  
**File:** `chunk_0151.js`

---

- **Purpose**: Implements RFC 6455 WebSocket client handshake validation, extension header parsing, a custom event system, and a state-managed frame sender with `permessage-deflate` compression, fragmentation, and blob handling. Strongly resembles a heavily obfuscated fork of the `ws` Node.js library.
- **Key functions**:
  - `func_unknown_447224`: Validates server upgrade response (headers, SHA-1 accept key, subprotocols, extensions) and binds the underlying socket.
  - `func_unknown_446817`: Handles HTTP 3xx redirects during handshake, enforcing `maxRedirects` and emitting `unexpected-response` on failure.
  - `func_unknown_435746`: Character-by-character parser for `Sec-WebSocket-Extensions` headers; handles tokens, quoted strings, and escape sequences.
  - `func_unknown_433371`: Factory for WebSocket-specific Event classes (`Event`, `CloseEvent`, `ErrorEvent`, `MessageEvent`) and manual listener management.
  - `func_unknown_431263` / `func_unknown_432405`: Core frame dispatch/sending engine with async queue, compression toggling, and state tracking.
- **Data structures**:
  - Custom Event objects using `Symbol`-keyed internal properties (`kCode`, `kData`, `kWasClean`, `kReason`, `kTarget`, `kType`).
  - WebSocket instance state: `_state`, `_queue`, `_bufferedBytes`, `_firstFragment`, `_compress`, `_extensions`.
  - Socket options: `allowSynchronousEvents`, `generateMask`, `maxPayload`, `skipUTF8Validation`.
- **External calls**:
  - `Scope[1195][7]("sha1")` → `.update()` → `.digest("base64")` for handshake validation.
  - `Buffer.alloc()`, `Buffer.byteLength()`, `randomFillSync` (Node.js buffer/crypto).
  - `process.nextTick()` for async callback scheduling.
  - Standard JS: `Object.defineProperty()`, `Object.keys()`, `Symbol()`.
- **Crypto/auth**:
  - Standard SHA-1 hashing for `Sec-WebSocket-Accept` verification (RFC 6455 compliance, not custom auth).
  - Client-side frame masking via `generateMask`/`maskBuffer` (protocol requirement to prevent cache poisoning).
- **Interesting strings**:
  - `"Invalid Upgrade header"`, `"Invalid Sec-WebSocket-Accept header"`
  - `"Server sent an invalid subprotocol"`, `"Server sent no subprotocol"`
  - `"Opening handshake has timed out"`, `"Maximum redirects exceeded"`
  - `"server_no_context_takeover"`, `"client_no_context_takeover"` (permessage-deflate params)
  - `"The socket was closed while data was being compressed"`
- **Red flags**:
  - Aggressive obfuscation (`Scope` arrays, register variables, `<invalid-map:hex>` property names) obscures control flow and method resolution.
  - `skipUTF8Validation` and `allowSynchronousEvents` exposed as config; disabling validation or enabling sync events can introduce injection vectors or event-loop blocking.
  - Manual event listener management bypasses native `EventTarget`, increasing risk of listener leaks or prototype pollution if `Scope` arrays are mishandled.
  - Complex async state machine for frame sending (`_state` transitions: idle → compressing → reading blob) is prone to race conditions or socket corruption if error paths aren't strictly enforced.