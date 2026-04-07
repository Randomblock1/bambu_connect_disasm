# Chunk 54

**Lines:** 30694-32546  
**File:** `chunk_0054.js`

---

- **Purpose**: Implements a full-featured asynchronous FTP/FTPS client for file transfer, directory management, and connection lifecycle handling. Supports explicit/implicit TLS, passive mode negotiation, resume-capable downloads, and real-time progress tracking. Likely a bundled/adapted Node.js FTP library (e.g., `basic-ftp`) integrated into the Bambu Lab SDK for firmware/file management.
- **Key functions**:
  - `func_unknown_748674`/`748714`: Directory navigation & cleanup (`cd`, `pwd`, `cdup`, `clearWorkingDir`, `removeEmptyDir`)
  - `func_unknown_748442`/`748100`: Directory listing with fallback iteration (`MLSD` → `LIST -a` → `LIST`)
  - `func_unknown_747757`/`747468`/`747353`: Download handlers (`_downloadToFile`, `_downloadToStream`, supports `REST` for resume)
  - `func_unknown_747040`/`746814`/`746695`: Upload handlers (`_uploadLocalFile`, `_uploadFromStream`, uses `STOR`/`APPE`)
  - `func_unknown_744853`: Connection & auth orchestration (`connect`, `connectImplicitTLS`, `useTLS`, `login`)
  - `func_unknown_744416`: Post-login capability negotiation (`TYPE I`, `STRU F`, `PBSZ 0`, `PROT P`, `OPTS MLST`)
  - `func_unknown_744107`/`744237`: FTP handshake (`USER`/`PASS`, handles `331` password prompt)
  - `func_unknown_743883`: Explicit TLS upgrade (`AUTH TLS`, socket upgrade)
- **Data structures**:
  - Transfer config: `{ftp, tracker, command, remotePath, type: "list"|"download"|"upload"}`
  - Stream options: `{fd, start, end, autoClose}`
  - Connection config: `{host, port, secure, secureOptions, user, password}`
  - State: `this["ftp"]` (`FTPContext`), `this["_progressTracker"]` (`ProgressTracker`), `this["availableListCommands"]` (fallback command array)
- **External calls**:
  - Node.js streams: `createReadStream`, `createWriteStream`, `StringWriter`
  - Network: `socket.connect`, `upgradeSocket`, `Scope[1][1272]["connect"]`
  - FTP protocol: Direct command dispatch via `send()`/`sendIgnoringError()` (`CWD`, `PWD`, `DELE`, `RNFR`, `RNTO`, `SIZE`, `MDTM`, `FEAT`, `REST`, `RETR`, `STOR`, `APPE`, `MLSD`, `LIST`, etc.)
- **Crypto/auth**:
  - FTPS/TLS: Supports explicit (`AUTH TLS`) and implicit TLS, socket upgrade via `upgradeSocket`, TLS option passthrough
  - Auth: Standard FTP `USER`/`PASS` exchange with `331` code handling; no custom crypto, relies on underlying TLS stack
- **Interesting strings**:
  - Defaults: `host: "localhost"`, `port: 21`, `user: "anonymous"`, `password: "guest"`, timeout: `30000`
  - Regex: `/\"(.+)\"/` (parses `PWD` response)
  - Logs/Errors: `"Can't parse response to command 'PWD':"`, `"Deprecated call using send(command, flag)..."`, `"Control socket is using:"`, `"Unexpected FTP response is requesting an answer:"`
- **Red flags**:
  - Hardcoded fallback credentials (`anonymous`/`guest`) could enable unintended access if connection config is incomplete
  - `sendIgnoringError()` used for security-critical setup (`PBSZ 0`, `PROT P`, `STRU F`) may silently downgrade protection or mask server incompatibilities
  - Heavy reliance on string parsing/regex for FTP responses (`PWD`, `SIZE`, `MDTM`) is fragile and potentially vulnerable to response injection on untrusted/malicious servers
  - Decompiled async generator state (`_GeneratorGetResumeMode`, `Scope[...]`) obscures error propagation; network drops during transfers may leave sockets or file descriptors in an inconsistent state
  - Deprecation warning indicates legacy API usage, suggesting potential unmaintained dependencies or mixed code versions