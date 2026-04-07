# Chunk 133

**Lines:** 132701-134377  
**File:** `chunk_0133.js`

---

**Purpose**: Implements a low-level FTP/FTPS client with custom binary/JSON packet framing, a `printf`-style debug logger, and multi-format directory listing parsers (Unix, DOS, MLSD). Handles passive/extended passive connections, TLS negotiation, NAT/private IP fallback, and stream piping for firmware/file transfers.

**Key functions**:
- `func_unknown_758369`/`758396`: TCP/TLS socket connector with 15s timeout and event routing (`connect`, `error`, `timeout`, `end`).
- `func_unknown_741256`/`740553`: FTP download/upload controllers managing control vs. data socket separation and FTP response code handling (150, 125, 350).
- `func_unknown_738374`/`737779`: `PASV`/`EPSV` response parsers that establish data connections and handle private IP fallback.
- `func_unknown_735092`/`731209`/`730333`: Directory listing parsers for MLSD, Unix (`ls -l`), and DOS (`dir`) formats, including symlink resolution.
- `func_unknown_761725`/`761552`: Debug logger with djb2 hash-based namespace coloring and `%` placeholder formatting.
- `func_unknown_757911`/`758086`: Binary packet encoder/decoder wrapping JSON payloads with length-prefixed headers.

**Data structures**:
- `FileInfo` objects: `type`, `size`, `user`, `group`, `permissions`, `rawModifiedAt`, `isSymbolicLink`, `link`.
- `UnixPermission` bitmask mapping (`Read`, `Write`, `Execute`).
- `Map` for symlink resolution via `uniqueID`.
- Scope arrays (`Scope[1015]`–`Scope[1031]`) tracking connection state, parsers, and logger config.

**External calls**:
- Node.js `net` (`createConnection`) and `tls` (`connect`, `TLSSocket`) modules (obfuscated via `Scope[1]` indices).
- `JSON.parse`/`JSON.stringify` (hex-mapped: `4e4f534a`/`73726170`/`69727473`).
- `Uint8Array`, `DataView`, `ArrayBuffer` for binary framing.

**Crypto/auth**:
- TLS validation via `authorized`/`authorizationError` checks.
- TLS session resumption (`getSession()` passed to subsequent connections).
- Relies entirely on Node.js TLS stack; no custom crypto in this chunk.

**Interesting strings**:
- `"TLS Authorization Failed"`, `"Connection Timeout"`, `"Packet length mismatch"`
- FTP response codes: `150`, `125`, `350`
- PASV regex: `/([-\d]+,[-\d]+,[-\d]+,[-\d]+),([-\d]+),([-\d]+)/`
- EPSV regex: `/[|!]{3}(.+)[|!]/`
- Private IP checks: `10.`, `172.16-31.`, `192.168.`, `127.0.0.1`, `::ffff:`

**Red flags**:
- `rejectUnauthorized: false` is hardcoded in TLS connection logic (`func_unknown_758396`), creating a direct MITM vector if traffic is intercepted or routed through untrusted proxies.
- Heavy regex reliance for FTP control parsing; malformed server responses could trigger ReDoS or bypass connection state machines.
- Custom binary framing lacks payload integrity checks (e.g., HMAC/signature); relies solely on TLS for transport security.
- Aggressive hex-mapping of standard JS methods (`JSON.parse`, `String.split`, `Math.abs`, etc.) indicates deliberate anti-analysis, complicating static review and automated scanning.