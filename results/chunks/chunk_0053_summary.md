# Chunk 53

**Lines:** 28904-30693  
**File:** `chunk_0053.js`

---

- **Purpose**: Implements LAN-mode device communication and file transfer management for Bambu Lab printers. Wraps MQTT for real-time telemetry/command routing and provides a comprehensive FTPS client for uploading/downloading G-code files, managing printer directories, and handling connection lifecycle.
- **Key functions**:
  - `func_unknown_754114` / `func_unknown_754159`: Event router dispatching LAN MQTT operations (`publishMqttMessage`, `connectAndSubscribeLanDevice`, etc.)
  - `func_unknown_753357` / `func_unknown_752408`: Session constructors initializing MQTT and FTPS clients with device options
  - `func_unknown_752650`: FTPS connection handler with TLS configuration and credential injection
  - `func_unknown_749590` / `func_unknown_749216` / `func_unknown_748876`: Recursive directory traversal for downloading, uploading, and clearing printer storage
  - `func_unknown_751539` et al.: TypeScript/Node module polyfills (`__createBinding`, `__exportStar`, property descriptors) indicating a bundled third-party library
- **Data structures**:
  - `this["devices"]`: Array tracking active LAN device sessions
  - FTP config object: `{ secure: "implicit", host, user: "bblp", password, port: 990, secureOptions: { ca, rejectUnauthorized: true, servername } }`
  - Transfer strategy array: Iterated to negotiate optimal FTP data connection mode
- **External calls**:
  - MQTT: `connect()`, `subscribe()`, `unsubscribe()`, `publish()`, `destroy()`
  - FTPS: `connect()`, `upload()`, `list()`, `cd()`, `pwd()`, `mkd()`, `rmd()`, `downloadTo()`, `uploadFrom()`
  - Event routing: `Scope[1][175]["on"]` / `["handle"]`
  - Logging: `Scope[1][148]["info"]` (likely `console.info` or custom logger)
- **Crypto/auth**:
  - FTPS uses implicit TLS on port `990`
  - Hardcoded default username: `"bblp"` (Bambu Lab Printer)
  - Strict TLS validation: `rejectUnauthorized: true` with a pinned/custom CA (`Scope[1][67]`)
  - Password passed dynamically but stored in `this["password"]`
- **Interesting strings**:
  - `"bblp"`, `"publishMqttMessage"`, `"uploadFileToDevice"`, `"connectAndSubscribeLanDevice"`, `"disconnectLanMqtt"`
  - `"%s subscribing"`, `"uploaded file success %s"`, `"connected to ftp server success %s"`
  - Deprecation warnings: `"Warning: downloadDir() has been deprecated, use downloadToDir()."`
  - `"Trying to find optimal transfer strategy..."`
  - Raw FTP commands: `"RMD"`, `"MKD"`
- **Red flags**:
  - **Verbose FTP logging**: `this["client"]["ftp"]["verbose"] = true` may leak paths, credentials, or internal commands to logs in production
  - **Swallowed errors**: Numerous empty `catch {}` blocks obscure failure states and complicate security auditing
  - **Recursive traversal risks**: Directory upload/download/clear functions lack depth limits or symlink validation, potentially enabling DoS or path traversal if the printer firmware responds maliciously
  - **Bundled third-party code**: Heavy transpiler artifacts suggest inclusion of an external FTP library (likely `basic-ftp`), expanding the attack surface if upstream vulnerabilities exist
  - **Rigid TLS config**: Hardcoded CA and `rejectUnauthorized: true` may cause connection failures if printer certificates rotate or use self-signed certs without proper provisioning