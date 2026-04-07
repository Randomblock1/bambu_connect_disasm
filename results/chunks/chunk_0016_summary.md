# Chunk 16

**Lines:** 4735-5380  
**File:** `chunk_0016.js`

---

- **Purpose**: Implements local network (LAN) device discovery, FTP file transfer, and HTTP client utilities for Bambu Lab printers. Handles SSDP/UPnP discovery, MQTT/FTP session management, robust file system operations (`graceful-fs`), and async request control (cancellation/retry).
- **Key functions**:
  - `FTPContext` / `Client`: Full FTP client with passive mode (`IPv4/6`), directory listing parsing (`parseList`, `parseLine`), and `uploadFrom`/`downloadTo`.
  - `LanDeviceManager` / `SSDPPrinter`: LAN discovery via SSDP multicast and management of local MQTT/FTP connections.
  - `HttpExecutor` / `HttpError`: HTTP request wrapper with status mapping, JSON handling, and `DigestTransform` (likely for HTTP Digest Auth or checksums).
  - `CancellationToken` / `retry`: Async operation lifecycle and retry logic.
  - `graceful-fs` patcher: Wraps Node.js `fs`/`process` methods (`mkdir`, `readdir`, `chdir`) for cross-platform robustness.
- **Data structures**:
  - `Scope[1][1351]`: HTTP status code → message map (400–505).
  - `Scope[1][1247]`: FTP file metadata schema (`size`, `modify`, `type`, `unix.mode`, `unix.owner`, `unix.group`, etc.).
  - `Scope[1][1375]`/`[1376]`: Hex lookup tables for UUID generation.
  - `Scope[1][1228]["Client"]`: Main FTP client class definition.
- **External calls**:
  - Node.js: `crypto.randomBytes`, `events.EventEmitter`, `stream.Transform`/`Writable`, `fs` (via `graceful-fs`), `http`/`https` (implied).
  - Environment: `electron-builder` detection, `process.cwd`/`chdir` overrides.
  - Network: SSDP (`239.255.255.250`), FTP (`21`, `2021`, `1990`), custom TCP (`3000`, `3002`, `42405`, `42919`, `20000`).
- **Crypto/auth**:
  - `DigestTransform`: Stream transform for HTTP Digest Authentication or payload checksums.
  - `UUID` generation via `crypto.randomBytes(16)` with RFC 4122 v4 bit manipulation.
  - `bbl:getTCPLoginTicket`: Proprietary local TCP authentication handshake.
- **Interesting strings**:
  - `"bbl:LanMQTT"`, `"bbl:lanFtp"`, `"bbl:lanMqttDevice"`, `"bbl:LanDeviceManager"`, `"bbl:SSDPPrinter"`, `"bbl:getTCPLoginTicket"`
  - `"urn:bambulab-com:device:3dprinter:1"` (SSDP device URN)
  - `"239.255.255.250"` (SSDP multicast address)
  - `"electron-builder"`, `"graceful-fs.queue"`, `"gfs4"`
  - Complex regex for parsing Unix `ls -l` output (split across `r709`/`r710`/`r711` for obfuscation).
- **Red flags**:
  - **Unencrypted LAN FTP**: `bbl:lanFtp` uses standard FTP (ports 21/2021) for file transfers, exposing print jobs/credentials to local network sniffing.
  - **SSDP Exposure**: Multicast discovery broadcasts device presence and metadata to all local listeners.
  - **Proprietary TCP Auth**: `bbl:getTCPLoginTicket` and hardcoded ports (`42405`, `42919`) suggest undocumented local APIs with potentially weak or reversible authentication.
  - **Global Process Patching**: Overrides `process.cwd` and `process.chdir` via `graceful-fs`, risking path traversal or environment pollution in shared runtimes.
  - **Heavy Obfuscation**: `Scope[1][...]` array indexing and `func_unknown_*` references hinder static analysis; dynamic class definition (`DefineClass`) and `Object.defineProperty` usage suggest runtime code injection or anti-tampering measures.