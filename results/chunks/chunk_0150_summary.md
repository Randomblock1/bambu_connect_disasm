# Chunk 150

**Lines:** 155072-156608  
**File:** `chunk_0150.js`

---

- **Purpose**: Implements a full-featured, Node.js-compatible WebSocket client (closely mirroring the `ws` library). Manages connection lifecycle, HTTP upgrade handshakes, message framing, ping/pong, extensions (`perMessageDeflate`), and automatic redirects for real-time device telemetry/control.
- **Key functions**:
  - `func_unknown_443794`: Core handshake initiator. Parses URLs, constructs WebSocket headers, manages redirects, and dispatches `http`/`https` upgrade requests.
  - `func_unknown_441936`: `send()` implementation. Handles binary/text detection, masking, compression flags, and delegates to `_sender`.
  - `func_unknown_441074` / `func_unknown_441430`: `ping()` / `pong()` frame transmission with auto-respond toggle.
  - `func_unknown_440446` / `func_unknown_440138`: Graceful `close()` handshake and final socket cleanup/event emission.
  - `func_unknown_439467`: Attaches underlying socket, initializes `_sender`/`_receiver`, and binds core event listeners (`message`, `error`, `drain`, `conclude`).
  - `func_unknown_438335`: Constructor/initializer. Sets default state (`CONNECTING`, `_closeCode: 1006`, `_binaryType`, etc.) and routes client vs. server mode.
- **Data structures**:
  - Internal WebSocket state: `_readyState`, `_socket`, `_sender`, `_receiver`, `_extensions`, `_binaryType`, `_closeCode`, `_closeMessage`, `_paused`, `_bufferedAmount`, `_isServer`, `_redirects`, `_req`, `_url`, `_protocol`.
  - Configuration object: `allowSynchronousEvents`, `autoPong`, `protocolVersion`, `maxPayload` (100MB), `skipUTF8Validation`, `perMessageDeflate`, `followRedirects`, `maxRedirects`.
  - State constants: `CONNECTING`, `OPEN`, `CLOSING`, `CLOSED` (mapped via `Scope` arrays).
- **External calls**:
  - Node.js `http`/`https` modules for the initial upgrade request (`Scope[1195][2/3]["request"]`).
  - `process.nextTick()` for async error/callback scheduling.
  - `Buffer.from().toString("base64")` for key generation and Basic Auth encoding.
  - Standard `URL` parsing and `Set` for subprotocol validation.
- **Crypto/auth**:
  - Generates `Sec-WebSocket-Key` via 16-byte random buffer → Base64 (standard WebSocket handshake).
  - Implements HTTP Basic Auth: `"Basic " + Buffer.from("user:pass").toString("base64")`.
  - No custom cryptography; relies entirely on standard WebSocket handshake and Node.js TLS stack.
- **Interesting strings**:
  - `"Sec-WebSocket-Version"`, `"Sec-WebSocket-Key"`, `"Connection": "Upgrade"`, `"Upgrade": "websocket"`
  - `"Sec-WebSocket-Extensions"`, `"Sec-WebSocket-Protocol"`, `"Sec-WebSocket-Origin"`
  - `"WebSocket is not open: readyState 0 (CONNECTING)"`
  - `"Unsupported protocol version:"`, `"Invalid URL:"`, `"The URL's protocol must be one of \"ws:\", \"wss:\", \"http:\", \"https:\", or \"ws+unix:\""`
  - `"An invalid or duplicated subprotocol was specified"`
  - `"Basic "` (auth prefix)
- **Red flags**:
  - **Redirect Logic**: Auto-follows up to 10 redirects. Strips `Authorization`/`Host` on cross-origin hops, but misconfiguration or SSRF-like URL manipulation could leak credentials or internal tokens.
  - **Compression Enabled**: `perMessageDeflate: true` by default. Potentially vulnerable to WebSocket compression side-channels (e.g., crafted payloads extracting sensitive telemetry).
  - **State Race Conditions**: Heavy reliance on synchronous `_readyState` checks before async socket operations. Rapid `close()`/`send()` sequences could trigger unhandled errors or resource leaks.
  - **Obfuscation Depth**: Register-style variables (`r0`, `ACCU`, `Scope[...]`) and indirect property access (`<invalid-map:...>`) severely hinder static analysis and vulnerability scanning.
  - **No TLS Pinning**: Uses standard Node.js `https` without certificate pinning, relying entirely on the host's CA trust store.