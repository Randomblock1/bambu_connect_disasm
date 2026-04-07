# Chunk 96

**Lines:** 89668-91012  
**File:** `chunk_0096.js`

---

- **Purpose**: Implements a spec-compliant polyfill for the Web API `FileReader` and `ProgressEvent`, including async stream reading, BOM detection, and comprehensive character encoding normalization. Likely bundled from `jsdom`/`whatwg` libraries to enable file/blob processing in non-browser or restricted SDK runtimes.
- **Key functions**:
  - `func_unknown_1297889`: `FileReader` constructor (initializes state machine & event handler map)
  - `func_unknown_1298610`/`1298373`/`1298211`/`1298043`: Public read wrappers (`readAsDataURL`, `readAsText`, `readAsBinaryString`, `readAsArrayBuffer`)
  - `func_unknown_1295802`/`1295984`: Core async read loop & stream chunk processing with abort/progress handling
  - `func_unknown_1290957`: WHATWG-compliant charset alias mapper (normalizes 100+ encoding names to canonical values)
  - `func_unknown_1297289`: BOM sniffing logic for UTF-8/UTF-16 detection
  - `func_unknown_1289880`: `ProgressEvent` class/dictionary definition & property converters
- **Data structures**:
  - `FileReader` internal state: `{ kState: "empty"|"loading"|"done", kResult, kError, kAborted, kLastProgressEventFired }`
  - Event handler registry: `{ abort, progress, loadstart, error, loadend, onload }`
  - `ProgressEventInit` schema: `{ lengthComputable, loaded, total, bubbles, cancelable, composed }`
- **Interesting strings**:
  - Method identifiers: `"FileReader.readAsDataURL"`, `"FileReader.readAsText"`, etc.
  - BOM byte sequences: `239, 187, 191` (UTF-8), `254, 255` (UTF-16BE), `255, 254` (UTF-16LE)
  - Charset aliases: `"unicode-1-1-utf-8"`, `"windows-1252"`, `"gbk"`, `"shift-jis"`, `"replacement"`
  - Error/State strings: `"InvalidStateError"`, `"ProgressEvent state"`
- **Red flags**:
  - Inclusion of a full `FileReader` + encoding stack in an IoT SDK implies client-side file/blob manipulation (e.g., G-code, firmware, or telemetry logs). If exposed to untrusted input, could enable DoS via large file reads or encoding-based parsing bypasses.
  - Heavy obfuscation of standard WebIDL boilerplate (`brandCheck`, `argumentLengthCheck`) complicates static analysis but aligns with polyfill bundling rather than malicious intent.