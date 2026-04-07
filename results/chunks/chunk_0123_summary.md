# Chunk 123

**Lines:** 116109-117393  
**File:** `chunk_0123.js`

---

- **Purpose**: Implements the Electron-based application update lifecycle. Handles version checking, differential/blockmap downloads, phased rollout (staging) eligibility, download orchestration with temp/cache management, and graceful fallback to full downloads.
- **Key functions**: 
  - `func_unknown_934969`: Differential download controller; fetches blockmaps, instantiates `GenericDifferentialDownloader`, and falls back to full download on failure.
  - `func_unknown_935244`: Downloads, gunzips, and JSON-parses blockmap files.
  - `func_unknown_933578`: Core download orchestrator; manages cache dirs, temp files, `EBUSY` retries, and emits progress/cancellation events.
  - `func_unknown_932370`: Generates/persists a UUID v5 staging user ID (`.updaterId`) for phased rollouts.
  - `func_unknown_930160` / `func_unknown_928739`: Update availability logic; validates semver, compares against `currentVersion`, respects `allowDowngrade`, and triggers `autoDownload`.
  - `func_unknown_928278`: Client-side staging calculator; hashes UUID to determine rollout eligibility against server `stagingPercentage`.
- **Data structures**: 
  - `Scope[853]`: Module registry (`fs`/`fs-extra`, `path`, `semver`, `uuid`, `zlib`, `electron-updater` core).
  - Generator state arrays (`Scope[855]`, `Scope[859]`, `Scope[863]`, `Scope[866]`): Hold `this`, promises, and intermediate async state.
  - Download config: `{ newUrl, oldFile, logger, newFile, isUseMultipleRangeRequest, requestHeaders, cancellationToken }`
  - Update state: `{ isUpdateAvailable, versionInfo, updateInfo, cancellationToken, downloadPromise }`
- **External calls**: 
  - `fs`/`fs-extra`: `mkdir`, `readFile`, `outputFile`, `rename`, `unlink`
  - `path`: `join`, `extname`, `basename`
  - `semver`: `parse`, `lt`, `eq`, `gt`
  - `zlib`: `gunzipSync`
  - `electron`: `app.whenReady()`, `app.userDataPath`, `process.platform`
  - `electron-updater` internals: `GenericDifferentialDownloader`, `DownloadedUpdateHelper`, `createClient`, `CancellationToken`
- **Crypto/auth**: 
  - UUID v5 generation for staging IDs (`Scope[853][2]["UUID"]["v5"]`)
  - Phased rollout math: `readUInt32BE(12) / 4294967295.0` compared against server `stagingPercentage`
  - Header inspection for `authorization` and `private-token`
  - Passes `sha2`/`sha512` hashes to downloader (integrity verification likely occurs downstream)
- **Interesting strings**: 
  - `"app-update.yml"`, `"updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?"`
  - `".updaterId"`, `"x-user-staging-id"`
  - `"ERR_UPDATER_INVALID_VERSION"`, `"EBUSY:"`
  - Event names: `"checking-for-update"`, `"update-available"`, `"update-not-available"`, `"update-cancelled"`, `"DOWNLOAD_PROGRESS"`
- **Red flags**: 
  - **Client-side rollout bypass**: Staging percentage logic is fully client-computed; modifying `.updaterId` or intercepting the update manifest can force early update access.
  - **Weak fallback safety**: Blockmap parse/download failures silently trigger full downloads without re-validating the manifest signature in this chunk.
  - **File lock race condition**: Aggressive `EBUSY` retry loop (60 attempts @ 500ms) on `rename` could cause DoS or leave orphaned temp files if interrupted.
  - **Information leakage**: Emits raw error stacks and full download URLs via event bus; could expose internal paths or infrastructure details.
  - **Heavy obfuscation/decompiler artifacts**: Reversed hex strings (`<invalid-map:...>` decodes to `info`, `join`, `map`, `JSON`, etc.) and `Scope` array usage indicate aggressive packing or a custom decompiler, complicating static analysis.