# Chunk 50

**Lines:** 24559-26194  
**File:** `chunk_0050.js`

---

- **Purpose**: Implements a streaming SAX-style XML/HTML parser with Node.js stream compatibility. Handles UTF-8 decoding, entity resolution, and a character-by-character state machine for markup parsing, likely used to process device configurations, telemetry payloads, or API responses.
- **Key functions**: 
  - `func_unknown_793994`: Core parser state machine (~34 states covering tags, attributes, CDATA, comments, DOCTYPE, processing instructions, etc.)
  - `func_unknown_784613`: Stream `write` handler (detects `Buffer`, uses `StringDecoder` for UTF-8, forwards to parser, emits `"data"`)
  - `func_unknown_793388`: XML entity resolver (supports named entities, hex `&#x;`, and decimal `&#;` formats)
  - `func_unknown_792470`: Closing tag handler (validates against open tag stack, manages namespaces, emits `"onclosetag"`)
  - `func_unknown_800874`: `String.fromCodePoint` polyfill (validates 0–1114111 range, handles surrogate pairs, chunks output at 16384 chars)
- **Data structures**: 
  - Parser context object: `state`, `position`, `line`, `column`, `tagName`, `attribName`, `attribValue`, `textNode`, `comment`, `cdata`, `script`, `sgmlDecl`, `tags` (LIFO stack), `opt` (flags: `strict`, `xmlns`, `unquotedAttributeValues`, `unparsedEntities`)
  - `Scope[131][2]["ENTITIES"]`: Named entity lookup table
- **External calls**: Node.js/Browser built-ins only (`Buffer`, `StringDecoder`, `Array`, `Object`, `String`, `Error`, `RangeError`). No network or crypto calls in this chunk.
- **Interesting strings**: 
  - Parser states: `BEGIN_WHITESPACE`, `OPEN_WAKA`, `SGML_DECL`, `DOCTYPE`, `COMMENT`, `CDATA`, `PROC_INST`, `OPEN_TAG`, `ATTRIB`, `CLOSE_TAG`, `TEXT_ENTITY`
  - Errors: `"Invalid code point:"`, `"Text data outside of root node."`, `"Unencoded <"`, `"Inappropriately located doctype declaration"`, `"Malformed comment"`, `"Unexpected close tag"`, `"Unmatched closing tag:"`
  - Events: `"onopencdata"`, `"onsgmldeclaration"`, `"ondoctype"`, `"oncomment"`, `"onclosecdata"`, `"onprocessinginstruction"`, `"onattribute"`, `"onscript"`, `"onclosetag"`, `"data"`
- **Red flags**: 
  - Relaxed parsing options (`unquotedAttributeValues`, `unparsedEntities`) may enable injection or parser confusion if downstream consumers trust parsed output without sanitization.
  - Manual tag stack and namespace (`xmlns`) handling could be vulnerable to XML namespace confusion or mismatched-tag exploitation if `strict` mode is disabled.
  - Heavy obfuscation (`<invalid-map:...>` hex strings decode to standard methods like `pop`, `join`, `slice`, `hasOwnProperty`, `fromCharCode`) complicates static analysis and may mask edge-case behavior.
  - Character-by-character iteration without explicit buffer/depth limits could theoretically be abused for memory exhaustion or parser confusion on malformed payloads.