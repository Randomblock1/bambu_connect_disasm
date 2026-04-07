# Chunk 118

**Lines:** 110490-110500  
**File:** `chunk_0118.js`

---

- **Purpose**: Object iteration and transformation utility. Extracts keys from input object `a0`, iterates over them, and populates a fresh accumulator object via a callback. Likely used for payload sanitization, field filtering, or data normalization before API transmission.
- **Key functions**: 
  - `func_unknown_1003080`: Wrapper that sets up iteration state and returns the transformed object.
  - `func_unknown_1003125`: Callback executed per key; likely handles value mapping, type coercion, or conditional inclusion.
- **Data structures**: Relies on a shared `Scope` array for state management (`Scope[787][2]` = input object, `Scope[787][3]` = output accumulator `{}`).
- **External calls**: `Object.keys()`
- **Crypto/auth**: None in this chunk.
- **Interesting strings**: `<invalid-map:45726f66>` is a decompiler artifact; hex `45726f66` corresponds to ASCII `Erof` (likely a truncated/mangled `forEach` or `map` reference).
- **Red flags**: 
  - Heavy reliance on a global/module `Scope` array for local function state creates race condition risks in async/event-driven IoT contexts.
  - Opaque callback `func_unknown_1003125` likely contains critical business logic (e.g., stripping sensitive telemetry fields, enforcing schema compliance).
  - Obfuscated property access and register-style variables (`r0`, `r1`, `ACCU`) indicate deliberate anti-analysis measures; dynamic property resolution could be exploited if `a0` is attacker-controlled.