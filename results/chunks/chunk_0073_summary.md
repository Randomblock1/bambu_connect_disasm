# Chunk 73

**Lines:** 57361-58893  
**File:** `chunk_0073.js`

---

- **Purpose**: Implements a custom, highly optimized collection framework (doubly linked list + hash map hybrid) with full iterator support, alongside ES6 polyfills for generators, class inheritance, and prototype manipulation. Likely a transpiled utility module or internal standard library ported from a C++-like STL.
- **Key functions**:
  - `func_unknown_351800`/`355230`/`358361`: Collection constructors attaching methods for `insert`, `erase` (by key/pos/iterator), `getElementByKey`, `begin`/`end`, `forEach`, `find`, and `clear`.
  - `func_unknown_356788`/`353831`: `__generator` state machine polyfill managing `label`, `sent`, `trys`, `ops`, and `next`/`throw`/`return` control flow.
  - `func_unknown_356313`/`353356`: `__extends` class inheritance polyfill with `Object.setPrototypeOf` fallbacks and dummy constructor chaining.
  - `func_unknown_357855`/`354898`: Iterator wrapper using `Proxy` to expose a `.pointer` property for safe traversal.
- **Data structures**:
  - Node schema: `{ u: key, p: payload/value, m: next, L: prev }`
  - Collection state: `{ H: head, h: tail/sentinel, l: last, M: size, _: hash bucket array, I: direct index map, HASH_TAG: property key for hashing }`
  - Generator context: `{ label, sent, trys, ops }`
- **External calls**: None. Relies exclusively on JS built-ins (`Object.defineProperty`, `Object.setPrototypeOf`, `Object.create`, `Proxy`, `Symbol.iterator`, `RangeError`, `TypeError`).
- **Interesting strings**:
  - Hex-decoded/obfuscated method names: `call` (`6c6c6163`), `forEach` (`45726f66`), `find` (`646e6966`), `iter` (`72657469`), `pop` (`706f70`), `push` (`68737570`), `create` (`61657263`)
  - Hardcoded errors: `"Class extends value ... is not a constructor or null"`, `"Generator is already executing."`, `"props must be 1"`
- **Red flags**:
  - Aggressive register-style obfuscation (`ACCU`, `r0-r9`, `Scope[N][M]`) obscures control flow and complicates static analysis.
  - `HASH_TAG` is attached directly to user-provided objects via `Object.defineProperty`. If not a unique `Symbol`, this risks prototype pollution or property collision.
  - `Proxy` trap enforces strict numeric index access (`"props must be 1"`), but improper iterator state management could lead to out-of-bounds traversal or memory leaks in long-running sessions.
  - Fallback to `__proto__` mutation in older environments introduces standard prototype chain risks.