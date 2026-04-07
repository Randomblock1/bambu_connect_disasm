# Chunk 89

**Lines:** 81648-82589  
**File:** `chunk_0089.js`

---

- **Purpose**: Implements Node.js-compatible polyfills for `EventSource` (Server-Sent Events) and `WebSocket` APIs, strongly indicating integration with the `undici` HTTP client library. Handles SSE stream parsing (BOM stripping, CR/LF state machine, field extraction) and WebSocket connection lifecycle/state management.
- **Key functions**:
  - `func_unknown_1346508`: `EventSource` constructor. Configures underlying fetch options, CORS, credentials, and emits an experimental warning.
  - `func_unknown_1343891` & `func_unknown_1345308`: Core SSE `TransformStream` logic. Manages buffering, BOM detection, line splitting on `:`/CR/LF, and dispatches parsed events.
  - `func_unknown_1336318`: `WebSocket` class factory. Initializes WebIDL converters, connection states (`CONNECTING`/`OPEN`/`CLOSING`/`CLOSED`), and internal queues/parsers.
  - `func_unknown_1345699`: SSE event processor. Updates `lastEventId`, `reconnectionTime`, and fires `message` events.
- **Data structures**:
  - Internal private state stored via `WeakMap`s and `Scope` arrays (simulating JS private fields).
  - SSE event payload shape: `{data, type, id, retry, lastEventId}`.
  - Fetch request config: `{redirect: "follow", keepalive: true, mode: "cors", credentials: "same-origin"/"omit", headersList: [["accept", "text/event-stream"]], cache: "no-store"}`.
  - Parser constants: UTF-8 BOM `[239, 187, 191]`, LF `10`, CR `13`, Colon `58`, Space `32`.
- **External calls**:
  - `process.emitWarning(..., {code: "UNDICI-ES"})`
  - `Buffer.alloc`, `Buffer.concat`, `Promise`, `setTimeout` (with `.unref()`)
  - Delegates to internal Undici modules: `webidl`, `URLSerializer`, `ByteParser`, `SendQueue`, `establishWebSocketConnection`.
- **Interesting strings**:
  - `"EventSource is experimental, expect them to change at any time."`
  - `"UNDICI-ES"`
  - `"text/event-stream"`, `"same-origin"`, `"omit"`, `"cors"`, `"no-store"`
- **Red flags**:
  - **Experimental Polyfill**: The `UNDICI-ES` warning indicates a non-standard, potentially unstable SSE implementation that may diverge from W3C specs or change without notice.
  - **Manual Stream Parsing**: Custom BOM/CR/LF state machine in `func_unknown_1343891` is prone to edge-case buffer handling bugs, memory leaks, or DoS via malformed/malicious streams.
  - **Hardcoded Fetch Behavior**: `keepalive: true` and `mode: "cors"` are baked into the `EventSource` constructor, which may cause unexpected credential transmission or persistent connections in server-side contexts.
  - **Heavy State Obfuscation**: Private instance state is heavily abstracted behind `Scope` arrays and `WeakMap`s, complicating security auditing, state tracking, and prototype pollution analysis.