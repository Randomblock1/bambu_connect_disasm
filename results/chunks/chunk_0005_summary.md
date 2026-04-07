# Chunk 5

**Lines:** 2476-2492  
**File:** `chunk_0005.js`

---

- **Purpose**: Inlines and sequentially populates the `package.json` metadata for the `MQTT.js` library, confirming it is bundled as a core dependency within the Bambu Lab client/SDK.
- **Data structures**: Repeated full-object literal assignments (decompiler/bundler artifact) constructing a standard npm manifest object.
- **Interesting strings**: 
  - Repository: `git://github.com/mqttjs/MQTT.js.git`
  - Keywords: `["mqtt", "publish/subscribe", "publish", "subscribe"]`
  - Core dependencies: `ws`, `mqtt-packet`, `readable-stream`, `socks`, `lru-cache`, `minimist`, `rfdc`, `commist`
  - Dev/Release tooling: `release-it`, `conventional-changelog`, `esbuild`, `tsc`, `eslint`, `nyc`
  - Hex-decoded keys: `<invalid-map:6f707865>` → `exports`, `<invalid-map:75626564>` → `debug`, `<invalid-map:74736574>` → `test`
- **Red flags**: 
  - `minimist` dependency historically targeted for prototype pollution; verify `^1.2.8` resolves known CVEs in this bundle.
  - `debug` package inclusion may leak verbose internal state or connection details if not disabled in production builds.
  - Full dependency tree and CI/CD scripts (`release-it`, `nyc`, `wtr`) are exposed, aiding supply-chain mapping and version fingerprinting.