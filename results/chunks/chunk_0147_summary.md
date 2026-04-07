# Chunk 147

**Lines:** 151237-152640  
**File:** `chunk_0147.js`

---

- **Purpose**: Bundled dependency code for low-level networking utilities. Implements IP address/subnet validation, SOCKS4/5 proxy client constants & error handling, and a `SmartBuffer` class for binary protocol serialization/deserialization. Likely corresponds to `ip-address`, `socks`, and `smart-buffer` npm packages.
- **Key functions**:
  - `func_unknown_481827` / `func_unknown_481181`: IPv4 regex validation, subnet mask parsing, and bitwise address testing.
  - `func_unknown_480805` / `func_unknown_475975`: SOCKS proxy state machine, command/response enums, and detailed error class definitions.
  - `func_unknown_465390` & ~80 attached methods: `SmartBuffer` class managing dynamic `Buffer` allocation, read/write offsets, and typed number/string I/O.
  - `func_unknown_481018`: Fisher-Yates shuffle (likely for proxy endpoint rotation).
- **Data structures**:
  - `SocksClientState` enum: `Created` → `Connecting` → `Connected` → `SentInitialHandshake` → ... → `Established`/`Disconnected`/`Error`
  - `SocksCommand`: `connect`, `bind`, `associate`
  - `Socks5Auth`: `NoAuth` (0), `GSSApi` (1), `UserPass` (2)
  - `SmartBuffer` internals: `_buff`, `_readOffset`, `_writeOffset`, `_encoding`, `length`
  - IP constants: `BITS=32`, `GROUPS=4`, `RE_ADDRESS` (IPv4), `RE_SUBNET_STRING`
- **External calls**: Node.js `Buffer` API (`allocUnsafe`, `prototype.write/readUInt8/16/32/64`, `prototype.write/readFloat/Double`, `copy`, `toString`, `slice`).
- **Crypto/auth**: Defines SOCKS authentication method constants and custom auth range (`0x80`–`0xFE`). No cryptographic primitives implemented here; delegates to higher-level handlers.
- **Interesting strings**:
  - `"InvalidSocksClientOptionsProxiesLength"`, `"Socks5AuthenticationFailed"`, `"ProxyConnectionTimedOut"`
  - IPv4 regex: `/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(...)$/g`
  - `"__esModule"`, `"default"` (bundler interop markers)
- **Red flags**:
  - Heavy binary buffer manipulation with manual offset tracking; vulnerable to out-of-bounds reads/writes if upstream protocol parsers miscalculate payload lengths.
  - Proxy rotation logic (`shuffleArray`) suggests intentional evasion of IP-based rate limiting or geo-fencing.
  - Custom SOCKS auth range (`0x80`–`0xFE`) indicates support for non-standard authentication extensions, which could be abused if not strictly validated server-side.