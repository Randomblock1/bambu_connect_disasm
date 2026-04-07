# Chunk 120

**Lines:** 112270-113573  
**File:** `chunk_0120.js`

---

- **Purpose**: Electron IPC bridge setup, secure local storage management, and cross-platform auto-update orchestration (structurally identical to `electron-updater`). Handles file dialogs, dev log retrieval, cloud ticket fetching, and differential/full update downloads with signature verification.
- **Key functions**:
  - `func_unknown_960654`: Registers IPC handlers (`openFileDialog`, `readFile`, `secureStorageRead/Write/Delete`, `getCloudDeviceTicket`, `getDevLogs`) and initializes secure config/connection state.
  - `func_unknown_961365` / `func_unknown_961186`: Secure storage write/read using Electron's `safeStorage` API + Base64 encoding.
  - `func_unknown_960102` / `func_unknown_960561`: Auto-update check and installation flow (`setFeedURL`, `checkForUpdates`, `downloadUpdate`, `quitAndInstall`).
  - `func_unknown_958991`: Platform-specific updater factory (`win32` → NSIS, `darwin` → MacUpdater, Linux → AppImage/Deb/Rpm/Pacman based on `package-type`).
  - `func_unknown_955763`: NSIS installer execution with CLI arg construction (`/S`, `--force-run`, `/D=`, `--package-file=`) and privilege escalation via `elevate.exe`.
  - `func_unknown_954451`: Core download logic supporting blockmap differential downloads, fallback to full download, and SHA512/signature verification.
- **Data structures**:
  - IPC command registry: Maps string actions to async handlers.
  - Updater config objects: `{newUrl, oldFile, logger, newFile, requestHeaders, isUseMultipleRangeRequest, cancellationToken}`
  - Update response shapes: `{"ok": true, "version": ...}` or `{"ok": false, "error": ...}`
  - Stream adapters: Normalizes Node.js streams (`pipe`, `on`) vs Web Streams (`pipeTo`, `readableDidRead`).
- **External calls**:
  - `Scope[1][15]["safeStorage"]["encryptString/decryptString"]` (Electron OS keychain/DPAPI)
  - `Scope[1][15]["dialog"]["showOpenDialog"]`, `Scope[1][15]["shell"]["openPath"]`
  - `Scope[1][1834]["autoUpdater"]` methods (`setFeedURL`, `checkForUpdates`, `downloadUpdate`, `quitAndInstall`)
  - `process["platform"]`, `process["resourcesPath"]` environment checks
  - `elevate.exe` spawning for Windows privilege escalation
- **Crypto/auth**:
  - Local secret persistence via Electron `safeStorage` (Base64-wrapped ciphertext).
  - Update package integrity: SHA512 hash validation (`packageInfo["sha512"]`) and code signature verification (`_verifyUpdateCodeSignature`, `verifySignature`).
  - Cloud device ticket retrieval (`getCloudDeviceTicket` → `Scope[1][1328]`).
- **Interesting strings**:
  - `"Query params cannot be passed when url already contains \"?\" or \"#\"."`
  - `"Cannot download differentially, fallback to full download:"`
  - `"ERR_UPDATER_WEB_INSTALLER_DISABLED"`, `"ERR_UPDATER_INVALID_SIGNATURE"`
  - `"elevate.exe"`, `"/S"`, `"--force-run"`, `"/D="`, `"--package-file="`
  - `"package-type"`, `"deb"`, `"rpm"`, `"pacman"`
  - `"secure-config"`, `"getCloudDeviceTicket"`
- **Red flags**:
  - **Privilege Escalation**: Explicit fallback to `elevate.exe` on Windows when `isAdminRightsRequired=true` or on `EACCES` errors. Compromised update feed could trigger silent elevated execution.
  - **Web Installer Exposure**: Logic warns when `disableWebInstaller=false`, indicating potential execution of remote web installers without strict sandboxing.
  - **Silent Fallbacks**: Differential download failures are caught and silently fall back to full downloads, potentially masking MITM or corruption.
  - **Swallowed Exceptions**: Numerous empty `catch {}` blocks return `null`/`undefined`, which could hide decryption failures, signature mismatches, or IPC validation errors.
  - **Broad IPC Surface**: Exposes low-level FS (`readFile`) and secure storage operations directly to renderer processes; lacks visible input validation or path traversal guards in this chunk.