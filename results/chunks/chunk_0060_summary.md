# Chunk 60

**Lines:** 39705-40616  
**File:** `chunk_0060.js`

---

- **Purpose**: Implements strict ISO-8601 date/time validators, version comparators, and bootstraps the `ajv` JSON Schema validator (Draft 2020-12). The bulk of the chunk focuses on a custom implementation of the `discriminator` keyword for polymorphic `oneOf` schema validation.
- **Key functions**:
  - `func_unknown_671943`: Initializes and exports the `Ajv2020` class alongside core utilities (`KeywordCxt`, `CodeGen`, `ValidationError`, `MissingRefError`).
  - `func_unknown_672221` / `672589` / `672440` / `672295`: Ajv constructor wrapper, default meta-schema injection, and vocabulary registration.
  - `func_unknown_662473` → `664070`: Custom `discriminator` keyword handler. Validates `propertyName`, enforces `oneOf`, rejects `mapping`, and builds a value-to-schema-index lookup table.
  - `func_unknown_678841` / `678574` / `678442`: Regex-based time, date, and leap-year validators with manual boundary/rollover checks.
  - `func_unknown_679245`: Semantic version/string comparator (returns `1`, `-1`, `0`).
- **Data structures**:
  - `Scope[229]`/`Scope[232]`/`Scope[233]`: Bundler-managed registries holding compiled regexes, Ajv class definitions, and validator state.
  - `Scope[236][2]`: Discriminator mapping object (`{ [propertyValue]: schemaIndex }`).
  - Comparator wrapper: `{ value: a0, compare: a1 }` used for sorted comparisons.
- **External calls**: None. Relies exclusively on JS built-ins (`Date`, `RegExp`, `Object.defineProperty`, `Error`, `Symbol.iterator`).
- **Crypto/auth**: None in this chunk.
- **Interesting strings**:
  - `"https://json-schema.org/draft/2020-12/schema"`
  - `"discriminator: requires discriminator option"`
  - `"discriminator: mapping is not supported"`
  - `"discriminator: oneOf subschemas (or referenced schemas) must have \"properties/...\""`
  - `"2020-01-01T"` (anchor date for time-only delta calculations)
  - Hex-mangled property names (e.g., `74736574` → `test`, `6e497369` → `isNaN`, `6c6c6163` → `call`, `6f707865` → `exports`)
- **Red flags**:
  - **Validation gap**: Explicitly throws on `discriminator.mapping`, which may cause schema validation failures if the Bambu Lab API relies on explicit mapping overrides.
  - **Manual date/time math**: Regex parsing + arithmetic instead of native `Date`/`Temporal` APIs increases risk of timezone/leap-second edge-case bugs.
  - **Obfuscation pattern**: Heavy use of `Scope` arrays and reversed hex property names indicates a custom bundler/obfuscator designed to hinder static analysis and tamper with prototype chains.
  - **Error handling**: Several `catch {}` blocks silently swallow iterator cleanup errors, potentially masking malformed payload states during schema validation.