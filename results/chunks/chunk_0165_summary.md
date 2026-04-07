# Chunk 165

**Lines:** 176640-176753  
**File:** `chunk_0165.js`

---

- **Purpose**: Detects if a stream-like object (`a0`) has entered an error state by cascading through multiple Node.js version-dependent stream properties.
- **Key functions**: `func_unknown_209425(a0)` – Cross-version stream error checker. Returns the first truthy error indicator found, or `undefined`/`false`.
- **Data structures**: Expects a Node.js `Stream`/`Duplex` object or polyfill. Inspects internal state objects (`_readableState`, `_writableState`) and public error flags.
- **External calls**: None.
- **Crypto/auth**: None.
- **Interesting strings**: `"readableErrored"`, `"writableErrored"`, `"_readableState"`, `"_writableState"`, `"errorEmitted"`, `"errored"`, `Scope[1350][5]` (obfuscated property key).
- **Red flags**: 
  - Decompilation artifacts heavily distort the original logic (likely a simple nullish-coalescing chain: `a0.prop ?? a0.readableErrored ?? a0._readableState.errorEmitted ...`).
  - Confirms the SDK bundles or polyfills Node.js stream internals, which is atypical for a pure browser client and suggests Electron packaging, SSR, or a custom stream abstraction layer.
  - No direct security impact, but indicates complex internal state tracking that could mask unhandled stream errors in telemetry/print job pipelines.