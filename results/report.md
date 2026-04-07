I'll retrieve the highest-value chunks covering crypto, auth, network endpoints, and security-critical configurations.



# Bambu Lab IoT Client SDK — Reverse Engineering Report

## 1. Overall Purpose and Architecture

This is a **heavily obfuscated, bundled JavaScript SDK** for **Bambu Lab**, a smart 3D printer manufacturer. The application functions as a **cloud-connected IoT controller** packaged as an **Electron desktop application**, routing traffic through a multi-environment, multi-region API infrastructure. It manages printer discovery, telemetry, print job control, firmware updates, and file transfers.

### Architecture Overview

The codebase follows a layered architecture:

| Layer | Components |
|-------|-----------|
| **Runtime/VM** | Custom `Scope[1]` array-based function registry, register-style variables (`ACCU`, `r0`–`r30`), control-flow flattening |
| **Transport** | Bundled `undici` HTTP client, `mqtt.js` v5.14.1, custom WebSocket/SSE polyfills, FTPS client, SOCKS4/5 proxy |
| **Validation** | Bundled `ajv` (JSON Schema Draft 2020-12), `semver`, URI/URN parsers |
| **Application** | LAN device discovery (SSDP/UDP), MQTT telemetry, FTPS file transfer, auto-update engine, Electron IPC bridge |
| **Crypto** | Node.js `crypto` module, X.509 certificate chains, RSA-SHA256 signing, AES encryption for config store |

### Key Bundled Third-Party Libraries

- **`mqtt.js` v5.14.1** — MQTT v3.1.1/v5.0 client for device telemetry
- **`undici`** — HTTP/1.1 & HTTP/2 client (polyfills `fetch`)
- **`ws`** — WebSocket client/server implementation
- **`ajv` + `ajv-formats`** — JSON Schema validation
- **`semver`** — Semantic versioning for firmware compatibility
- **`socks`** — SOCKS4/5 proxy client
- **`smart-buffer`** / **`ip-address`** — Binary protocol parsing
- **`electron-updater`** — Auto-update with differential downloads
- **`js-yaml`** — YAML parsing/serialization
- **`fs-extra`** / **`graceful-fs`** — Filesystem utilities
- **`debug`** — Namespaced logging

---

## 2. Authentication and Authorization Mechanisms

### 2.1 Cloud MQTT Authentication

The SDK connects to Bambu Lab's MQTT brokers using token-based authentication:

```
MQTT username: "u_" + uid
MQTT password: raw token
Protocol: mqtts:// on port 8883
```

The `CONNECT` packet includes `username` and `password` fields. No additional challenge-response or signing is performed at the MQTT layer — the broker validates the token server-side.

### 2.2 LAN Mode Authentication

For local network communication, the SDK uses:

- **MQTT over LAN**: Username `"bblp"` (Bambu Lab Printer) with a dynamically provided password, connecting to the printer's local MQTT broker on port 1883/8883 with TLS.
- **FTPS**: Implicit TLS on port 990, username `"bblp"`, password passed dynamically. Strict TLS validation with `rejectUnauthorized: true` and a pinned CA certificate (`Scope[1][67]`).
- **TCP Login Handshake**: A proprietary `getTCPLoginTicket` command sends a JSON payload containing `command: "login"`, `wifi`, `tutk`, `iot`, `apix`, `emqx`, `timezone`, `user_id`, and `environment` fields. The printer responds with `wait_auth` → `SUCCESS`/`FAILURE`.

### 2.3 HTTP Request Signing

Chunk 88 reveals a custom request signing mechanism:

```javascript
// Headers injected into every API request
"x-bbl-app-certification-id"  // Device/app identifier
"x-bbl-device-security-sign"  // Timestamped signature via pe1()

// URL parameters
aes256=<key>&ver=1
```

The signing functions (`pe1()`, `eak()`, `up1()`) are sourced from `process["report"]["CM"]` — a custom native/crypto module whose implementation is opaque. The `aes256` key is injected directly into URL query strings, which is a **significant security concern** (see Section 6).

### 2.4 Certificate Exchange

Chunk 141 shows a certificate exchange flow:
- On `result === "SUCCESS"`, the SDK extracts `printer_cert` from the device
- It injects `app_cert` and `crl` (Certificate Revocation List) into the security payload via `gc()`/`gfc()` calls
- The auth check is a **simple string comparison** (`result === "SUCCESS"`), which could be bypassed if a MITM can inject this string

### 2.5 Electron `safeStorage` for Local Secrets

Chunk 120 shows local credential persistence using Electron's `safeStorage.encryptString/decryptString` API (OS keychain on macOS, DPAPI on Windows), wrapped with Base64 encoding.

---

## 3. Network Communication

### 3.1 Cloud API Endpoints

The SDK routes through a multi-region infrastructure:

| Region | API Domain | MQTT Broker |
|--------|-----------|-------------|
| Global | `api.bambulab.com` | `us.mqtt.bambulab.com`, `eu.mqtt.bambulab.com` |
| China | `api.bambulab.com.cn` | `cn.mqtt.bambulab.com` |
| Dev/Pre/QA | `dev.api.bambulab.com`, `pre.api.bambulab.com`, `qa.api.bambulab.com` | — |

Key REST endpoints:
- `/v1/accounts/` — Identity management
- `/api/v3` — Device operations
- `/api/v1/iot-service/api` — IoT service routing

### 3.2 MQTT Topics

The SDK subscribes to device-specific topics:
```
device/{id}/report   — Telemetry from printer
device/{id}/request  — Commands to printer
```

Supported IoT commands include: `app_cert_install`, `project_file`, `gcode_line`, `ams_filament_setting`, `pause`, `resume`, `set_ctt`, `upgrade_confirm`, `consistency_confirm`.

### 3.3 LAN Discovery

- **SSDP/UDP multicast** to `239.255.255.250` with device URN `urn:bambulab-com:device:3dprinter:1`
- Custom Bambu-specific UDP headers: `DevModel.bambu.com`, `DevName.bambu.com`, `DevConnect.bambu.com`, `DevBind.bambu.com`, `Devseclink.bambu.com`, `DevVersion.bambu.com`
- No validation of SSDP responses — vulnerable to local network spoofing

### 3.4 WebSocket and SSE

- Custom `EventSource` polyfill (from `undici`) for Server-Sent Events with BOM stripping and CR/LF state machine parsing
- Full RFC 6455 WebSocket implementation with `permessage-deflate` compression, frame masking, and binary parsing
- WebSocket upgrade uses `fetch` with `mode: "websocket"`, generating `Sec-WebSocket-Key` via 16-byte random buffer → Base64

### 3.5 FTPS File Transfer

- Implicit TLS on port 990
- Commands: `STOR`, `APPE`, `RETR`, `REST` (resume), `MLSD`, `LIST`, `CWD`, `PWD`, `MKD`, `RMD`, `DELE`, `RNFR`/`RNTO`
- Recursive directory traversal for upload/download/clear operations
- No depth limits or symlink validation — potential DoS or path traversal

### 3.6 SOCKS Proxy Support

Full SOCKS4/4a/5 client with:
- `CONNECT`, `BIND`, `ASSOCIATE` commands
- `NoAuth` and `UserPass` (RFC 1929) authentication
- Custom auth method hooks (`custom_auth_request_handler`, `custom_auth_response_handler`) — **arbitrary code execution risk** if proxy config is user-controllable
- Proxy chaining with `randomizeChain`/`shuffleArray` for traffic obfuscation

### 3.7 HTTP Client Stack

The SDK bundles a complete `undici` HTTP client with:
- Connection pooling, HTTP/2 multiplexing, request pipelining
- Custom `k*` Symbol-keyed internal state for connection lifecycle
- `maxRedirections: 0` on some requests (manual redirect handling)
- Manual header construction with CRLF — potential header injection risk
- `Error.stackTraceLimit = 0` during response parsing — obscures errors

---

## 4. Cryptography and Key Handling

### 4.1 TLS Certificate Pinning

Chunk 3 contains a **hardcoded PEM certificate chain** for `BBL Technologies Co., Ltd`:

| Certificate | Type | Valid From | Valid To |
|------------|------|-----------|----------|
| `BBL CA2 RSA` | RSA Intermediate | 2025-06-17 | 2050-06-17 |
| `BBL CA2 ECC` | ECC Intermediate | 2025-06-17 | 2050-06-17 |
| `BBL CA` | RSA Root | 2022-04-04 | 2032-04-01 |

These are used for TLS certificate pinning in FTPS connections (`rejectUnauthorized: true` with pinned CA).

### 4.2 Update Payload Signing

Chunk 44 shows firmware/update payload signing:
```javascript
{
  "sign_ver": "v1.0",
  "sign_alg": "RSA_SHA256",
  "sign_string": <computed>,
  "cert_id": <from device cert>,
  "payload_len": <size>
}
```

Uses `RSA_PKCS1_PADDING` (PKCS#1 v1.5) — **vulnerable to padding oracle attacks** if not strictly validated. Modern standards prefer RSA-OAEP.

### 4.3 Config Store Encryption

Chunk 56 implements an encrypted configuration store:
- **KDF**: PBKDF2 with SHA-512, **10,000 iterations**, 32-byte output
- **Cipher**: AES via `createCipheriv`/`createDecipheriv`
- **Payload format**: `[16-byte random IV/salt]:[ciphertext]`

**Weakness**: 10k iterations is below modern baselines (≥100k recommended by OWASP), increasing brute-force risk.

### 4.4 SHA-512 Integrity Verification

Update payloads are verified with SHA-512 checksums:
- Stream-based hashing pipeline during download
- `ERR_CHECKSUM_MISMATCH` thrown on mismatch
- Blockmap differential downloads also validated

### 4.5 WebSocket Handshake

Standard RFC 6455 SHA-1 handshake:
```
Sec-WebSocket-Accept = SHA1(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11") → Base64
```

The magic GUID is stored obfuscated in `Scope[616][2]`.

### 4.6 SRI (Subresource Integrity)

Chunk 99/111 implements SRI validation:
```
Regex: /(?<algo>sha256|sha384|sha512)-.../i
```
Hash comparison is string-based after base64 padding removal — **potentially non-constant-time**, theoretically enabling timing attacks.

---

## 5. Data Storage and Persistence

### 5.1 Encrypted Config Store

- Schema-validated via AJV (Draft 2020-12)
- Dot-notation access (`accessPropertiesByDotNotation: true`)
- Version-based migrations with automatic rollback on failure
- Cross-platform file watchers (`fs.watch`/`watchFile`)
- Reserved key validation to prevent internal state corruption

### 5.2 Update Cache

- Downloaded updates cached in `userData/pending` directory
- `update-info.json` stores `{fileName, sha512, isAdminRightsRequired}`
- SHA-512 cross-check on cached updates; mismatches trigger cache purge

### 5.3 LRU Cache

Chunk 79–81 implement a vendored `lru-cache` (v7+) with:
- TTL expiration, stale-while-revalidate fetching
- `max: 1000` entries, `Map`-backed
- Background fetch with `AbortController` cancellation
- Stats tracking: `hit`, `miss`, `stale`, `fetchDispatched`, etc.

### 5.4 Logging

- Multi-transport logging framework (file, console, IPC, remote HTTP)
- Log rotation at 1MB threshold (unusually low)
- Synchronous file writes (`fs.*Sync`) — can block the event loop
- IPC channel `__ELECTRON_LOG_IPC__` for renderer→main log forwarding
- Remote HTTP log shipping with only `Content-Type`/`Content-Length` headers — **no auth or TLS pinning**

---

## 6. Security Concerns and Vulnerabilities

### 6.1 Critical: Electron Security Misconfiguration

**Chunk 38** reveals:
```javascript
webPreferences: {
  sandbox: false,
  webSecurity: false
}
```

This **disables Chromium's site isolation and same-origin policy**, exposing the renderer to:
- Cross-site scripting (XSS)
- Prototype pollution
- Arbitrary code execution via compromised IPC or loaded content

Additionally, `openDevTools()` is called unconditionally in the window init path — debugging capabilities may leak in production.

### 6.2 Critical: AES Key in URL Query String

**Chunk 88** shows the `aes256` key appended to URL query parameters:
```
?aes256=<key>&ver=1
```

This is susceptible to:
- **Logging exposure** (server logs, proxy logs, browser history)
- **Referrer leakage** to third-party sites
- **Cache poisoning** if intermediaries cache URLs with keys

### 6.3 High: String-Based Auth Bypass

**Chunk 141** validates device authentication with:
```javascript
if (result === "SUCCESS") { ... }
```

A MITM attacker who can inject `"SUCCESS"` into the response could bypass certificate validation and establish a secure channel.

### 6.4 High: Legacy RSA Padding

**Chunk 44** uses `RSA_PKCS1_PADDING` for encryption, which is vulnerable to **Bleichenbacher padding oracle attacks** if error messages or timing differences leak padding validation results.

### 6.5 High: Arbitrary Code Execution via SOCKS Custom Auth

**Chunks 143–144** expose `custom_auth_request_handler` and `custom_auth_response_handler` hooks in the SOCKS proxy configuration. If proxy settings are user-controllable, this enables **arbitrary code execution**.

### 6.6 High: Privilege Escalation via Auto-Update

**Chunks 120–122** show the update system:
- Falls back to `elevate.exe` on Windows when `isAdminRightsRequired=true` or on `EACCES` errors
- Uses `--allow-unsigned-rpm` for `zypper` on SUSE/openSUSE — **bypasses RPM signature verification**
- Windows signature validation is **silently skipped** if PowerShell version checks or JSON conversion fail
- Constructs `/bin/bash -c` commands via string concatenation — potential command injection if update metadata is tampered

### 6.7 Medium: Unencrypted LAN FTP

**Chunk 16** shows `bbl:lanFtp` uses standard FTP (ports 21/2021) for file transfers, exposing print jobs and credentials to local network sniffing.

### 6.8 Medium: Prototype Pollution Surface

Multiple locations show prototype pollution guards (`Set(["__proto__", "prototype", "constructor"])`), but the heavy use of dynamic property assignment via `Scope` arrays and `_CopyDataProperties` creates risk if untrusted JSON/YAML reaches these paths.

### 6.9 Medium: YAML Deserialization

**Chunks 125–128** bundle a full `js-yaml` engine with `resolve`/`construct` hooks. If untrusted YAML configs are processed, this enables prototype pollution or arbitrary object construction.

### 6.10 Medium: Weak PBKDF2 Parameters

**Chunk 56** uses only 10,000 PBKDF2 iterations for config store encryption — below the OWASP-recommended minimum of 100,000+.

### 6.11 Medium: Excessive WebSocket Payload Limit

**Chunk 149** sets `maxPayload: 104857600` (100MB) — unusually high for IoT telemetry, risking memory exhaustion or DoS.

### 6.12 Low: `rejectUnauthorized` Can Be Disabled

**Chunk 142** shows TLS configuration where `rejectUnauthorized` can be explicitly set to `false`, creating a MITM vector if misconfigured.

### 6.13 Low: Hardcoded Fallback Credentials

**Chunk 54** defaults to `anonymous`/`guest` for FTP if connection config is incomplete.

### 6.14 Low: Predictable Temp File Names

**Chunk 68** uses `Math.random()` (non-cryptographic) for temp file suffix generation, making filenames predictable in shared environments.

---

## 7. Notable Hardcoded Values, Secrets, and Configuration

### 7.1 Certificate Chain (Chunk 3)

Full PEM-encoded X.509 certificates for `BBL CA2 RSA`, `BBL CA2 ECC`, and `BBL CA` — used for TLS pinning.

### 7.2 WebSocket Magic GUID (Chunk 92)

```
258EAFA5-E914-47DA-95CA-C5AB0DC85B11
```
Standard RFC 6455 GUID, stored obfuscated.

### 7.3 Default Credentials

| Service | Username | Password | Port |
|---------|----------|----------|------|
| LAN MQTT | `bblp` | dynamic | 1883/8883 |
| LAN FTPS | `bblp` | dynamic | 990 |
| FTP fallback | `anonymous` | `guest` | 21 |

### 7.4 Environment/Region Config (Chunk 2)

Maps keys (`mainland`, `dev`, `qa`, `pre`, `asia-pacific`, `europe`, `north-america`, `others`, `pre-us`) to infrastructure objects with `base_domain_host`, `iot_server_host`, `api_server_host`, `mqtt_remote_host`, `tutk_server_host`, `wifi_code`, and `environment`.

### 7.5 Electron IPC Channels

- `set-title`, `dialog:openFile`, `show-save-file-dialog`, `write-file`, `read-file`, `open-url`, `open-url-callback`, `open-path`, `electron-log`
- `bbl:bridge`, `__ELECTRON_LOG__`, `__ELECTRON_LOG_IPC__`
- `electron-store-get-data`

### 7.6 Printer Models (Chunk 69)

Hardcoded dictionary: `C11`, `BL-P001`, `BL-P002`, `N1`, `N2S`, `O1D`, `O1S`, `O1E`, `O1C2`, `N7`.

### 7.7 Update Provider Endpoints

- GitHub: `api.github.com`, `/repos/{owner}/{repo}/releases`
- Keygen.sh: `api.keygen.sh/v1/accounts/{account}/artifacts?product={product}`
- Bitbucket: `api.bitbucket.org/2.0/repositories/{owner}/{slug}/downloads`
- AWS S3: `s3.amazonaws.com`, `s3-accelerate.amazonaws.com`, `s3.{region}.amazonaws.com.cn`

### 7.8 Obfuscation Pattern

All standard JS method names are hex-encoded and reversed:
- `6c6c6163` → `call`
- `68737570` → `push`
- `656c6564` → `delete`
- `74736574` → `test`
- `4e4f534a` → `JSON`
- `6e726177` → `warn`
- `6f666e69` → `info`

This is applied systematically across the entire codebase, indicating a custom bundler/obfuscator pipeline designed to resist static analysis.

---

## 8. Recommendations

1. **Fix Electron security settings**: Enable `sandbox: true` and `webSecurity: true` in `webPreferences`.
2. **Remove AES key from URLs**: Move the `aes256` key to request headers or a secure body parameter.
3. **Strengthen auth validation**: Replace string comparison with cryptographic challenge-response or certificate-based mutual TLS.
4. **Upgrade RSA padding**: Migrate from `RSA_PKCS1_PADDING` to RSA-OAEP.
5. **Increase PBKDF2 iterations**: Raise from 10,000 to ≥100,000 for config store encryption.
6. **Remove SOCKS custom auth hooks** or strictly sandbox them.
7. **Enable code signing enforcement**: Remove `--allow-unsigned-rpm` and ensure Windows signature validation never silently fails.
8. **Encrypt LAN FTP**: Use FTPS exclusively; disable plaintext FTP.
9. **Implement rate limiting** on MQTT reconnection (currently 5s fixed interval, no exponential backoff).
10. **Add depth limits** to recursive FTP directory traversal.