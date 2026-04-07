# Chunk 144

**Lines:** 146912-148288  
**File:** `chunk_0144.js`

---

- **Purpose**: Implements a complete SOCKS4/SOCKS5 client library for TCP proxy tunneling. Handles handshake negotiation, authentication routing, binary packet framing, state machine progression, and sequential proxy chaining. Likely adapted from the open-source `socks` npm package.
- **Key functions**:
  - `func_unknown_514149` / `513624` / `511876`: SOCKS5/4 handshake request builders and response parsers.
  - `func_unknown_510497`: Central state-machine dispatcher that routes incoming buffer data to the correct protocol handler.
  - `func_unknown_507256`: Async proxy chain executor; iterates through an array of proxies, optionally shuffles them, and pipes sockets sequentially.
  - `func_unknown_508833` / `506664`: `SocksClient` constructor and socket initialization (event binding, timeout setup, `ReceiveBuffer` allocation).
  - `func_unknown_504992` / `505109`: `ReceiveBuffer` class managing dynamic binary stream buffering, slicing, and bounds checking.
  - `func_unknown_504677` / `504568` / `504472`: IP conversion utilities (IPv4/IPv6 string ↔ Buffer ↔ 32-bit int).
- **Data structures**:
  - `SocksClientState`: Lifecycle enum (`Created`, `Connecting`, `Connected`, `SentInitialHandshake`, `SentAuthentication`, `SentFinalHandshake`, `BoundWaitingForConnection`, `Established`, `Error`).
  - Proxy config object: `{ host, port, type (4|5), userId, password, custom_auth_method, custom_auth_request_handler, custom_auth_response_handler }`.
  - Frame packet: `{ frameNumber, remoteHost: { host, port }, data }`.
  - `ReceiveBuffer`: `{ buffer, offset, originalSize }` with dynamic reallocation.
- **External calls**:
  - `net.Socket` (or equivalent) for raw TCP I/O.
  - `Buffer.allocUnsafe`, `Buffer.from`, `Buffer.isBuffer`, `Buffer.byteLength`.
  - `Object.assign`, `Math.max`, `Array.prototype.join/map`, `String.prototype.padStart` (all heavily obfuscated via reversed hex property names).
  - `setImmediate` for async event emission after connection establishment.
- **Crypto/auth**:
  - No native cryptography in this chunk.
  - Implements SOCKS5 auth negotiation: `NoAuth`, `UserPass`, and a pluggable `custom_auth_method` requiring user-supplied async request/response handlers.
  - Validates custom auth method falls within `SOCKS5_CUSTOM_AUTH_START` to `SOCKS5_CUSTOM_AUTH_END` range.
- **Interesting strings**:
  - Error keys: `"InvalidSocks5IntiailHandshakeSocksVersion"`, `"InvalidSocks5InitialHandshakeNoAcceptedAuthType"`, `"Socks4ProxyRejectedIncomingBoundConnection"`, `"ProxyConnectionTimedOut"`.
  - Protocol constants: `"Socks5HostType"`, `"IPv4"`, `"IPv6"`, `"Hostname"`, `"SocksCommand"`, `"bind"`, `"connect"`.
  - Obfuscated property hex: `69737361` (`assign`), `63696c73` (`slice`), `79706f63` (`copy`), `6e696f6a` (`join`), `70616d` (`map`) → all stored/reversed to evade static analysis.
- **Red flags**:
  - `Buffer.allocUnsafe` used in `ReceiveBuffer` without explicit zeroing; potential info-leak if buffer contents are read before overwrite.
  - Custom auth handlers are passed as raw functions in config; if proxy options are user-controllable, this enables arbitrary code execution or credential exfiltration.
  - Proxy chaining with `randomizeChain`/`shuffleArray` suggests traffic obfuscation or geo-restriction evasion capabilities.
  - State machine relies on `nextRequiredPacketBufferSize` thresholds; malformed or fragmented packets could trigger infinite loops or unhandled `InternalError` states if bounds checks are bypassed.