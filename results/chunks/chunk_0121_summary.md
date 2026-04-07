# Chunk 121

**Lines:** 113574-114824  
**File:** `chunk_0121.js`

---

- **Purpose**: Implements cross-platform desktop application update mechanisms (Windows code signature verification, macOS Squirrel.Mac local proxy serving, Linux RPM package installation). Strongly matches `electron-updater` / `app-builder-lib` internals.
- **Key functions**:
  - `func_unknown_951438` / `951752`: Windows Authenticode verification via PowerShell. Executes `Get-AuthenticodeSignature`, parses JSON output, validates `Status === 0`, matches `LiteralPath`, and checks certificate Subject DN against an allowlist.
  - `func_unknown_948433` / `949000` / `949212` / `950521`: macOS `MacUpdater`. Spins up a local `127.0.0.1` HTTP proxy to serve downloaded `.zip` updates to the native Squirrel.Mac updater. Implements random Basic Auth.
  - `func_unknown_946531` / `947251`: Update asset resolution. Detects macOS Rosetta (`sysctl.proc_translated`) and ARM64 (`uname -a`, `process.arch`) to select correct binary URLs.
  - `func_unknown_945237`: Linux `RpmUpdater`. Executes package manager commands (`zypper`, `dnf`, `yum`) with privilege escalation (`pkexec`/`sudo`).
- **Data structures**:
  - Update task config: `{"fileExtension": "zip", "fileInfo": ..., "downloadUpdateOptions": ..., "task": ..., "done": ...}`
  - Proxy auth headers: `{"Cache-Control": "no-cache", "Authorization": "Basic <base64>"}`
  - `Scope[8xx]` arrays: Decompiled closure/lexical environment state holders.
- **External calls**:
  - `powershell.exe` (Windows signature validation)
  - `sysctl`, `uname` (macOS architecture/environment detection)
  - `/bin/bash`, `pkexec`, `sudo`, `zypper`, `dnf`, `yum` (Linux package management)
  - `http.createServer`, `listen`, `pipe` (Node.js local update proxy)
- **Crypto/auth**:
  - Windows: Delegates to `Get-AuthenticodeSignature`. Validates certificate Subject DN against `publisherNames` config.
  - macOS: Local proxy uses HTTP Basic Auth with a 64-byte cryptographically random token (`randomBytes(64)`), URL-safe base64 encoded.
  - Signature verification fallback: Explicitly disables validation if PowerShell < v3 or `ConvertTo-Json` fails.
- **Interesting strings**:
  - `"Cannot execute Get-AuthenticodeSignature: ... Ignoring signature validation due to unsupported powershell version."`
  - `"set \"PSModulePath=\" & chcp 65001 >NUL & powershell.exe"`
  - `"autoupdater:"` (Basic Auth username prefix)
  - `"sysctl.proc_translated"`, `"ARM"`
  - `"--allow-unsigned-rpm"`
  - `"ERR_UPDATER_ZIP_FILE_NOT_FOUND"`
- **Red flags**:
  - **Security Degradation Fallback**: Windows signature validation is silently skipped if PowerShell version checks or JSON conversion fail.
  - **Unsigned Package Installation**: Hardcoded `--allow-unsigned-rpm` flag for `zypper` bypasses RPM signature verification on SUSE/openSUSE.
  - **Command Execution**: Heavy reliance on `execFile`/`execFileSync` with shell command concatenation. While mostly parameterized, improper path escaping in the PowerShell `-LiteralPath` argument could theoretically lead to injection.
  - **Local Proxy Exposure**: The macOS updater binds a local HTTP server to `127.0.0.1` with Basic Auth. If the random port/token is leaked or brute-forced locally, it could serve malicious payloads to the native updater.