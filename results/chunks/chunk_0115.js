function func_unknown_1146327(a0, a1, a2)
{
	ACCU = a2 == null
	if (a2 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a2["strict"]
	}
	r2 = ACCU
	if (!r2 === false)
	{
		if (!a0 instanceof a1)
		{
			r3 = "Illegal invocation"
			ACCU = TypeError
			r1 = new TypeError(r3)
			r1["code"] = "ERR_INVALID_THIS"
			throw r1
		}
	}
	else
	{
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0[Symbol[<invalid-map:74536f74]]
		}
		r2 = ACCU
		r3 = a1["prototype"]
		if (!r2 === r3[Symbol[<invalid-map:74536f74]])
		{
			r3 = "Illegal invocation"
			ACCU = TypeError
			r0 = new TypeError(r3)
			r0["code"] = "ERR_INVALID_THIS"
			throw r0
		}
	}
	return undefined
}
function func_unknown_1146208(a0)
{
	{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a0["prefix"]
	r3 = "\""
	r3 = (r3 + String(a0["value"]))
	r3 = (r3 + "\" is an invalid")
	r3 = (r3 + String(a0["type"]))
	{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r3 + ".")
	return Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
}
function func_unknown_1146003(a0)
{
	r2 = a0["types"]
	r2 = r2["length"]
	ACCU = r2 === 1
	if (r2 === 1)
	{
		ACCU = ""
	}
	else
	{
		ACCU = " one of"
	}
	r0 = ACCU
	r2 = String(a0["argument"])
	r2 = (r2 + " could not be converted to")
	r2 = (r2 + String(r0))
	r2 = (r2 + ":")
	r4 = a0["types"]
	r3 = r4[<invalid-map:6e696f6a]
	r5 = ","
	r2 = (r2 + String(r3(r5)))
	r1 = (r2 + ".")
	{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a0["prefix"]
	{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = r1
	return Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
}
function func_unknown_1145914(a0)
{
	r1 = String(a0["header"])
	r1 = (r1 + ":")
	r1 = (r1 + String(a0["message"]))
	ACCU = TypeError
	return new TypeError(r1)
}
function func_unknown_1141112()
{
	r3 = Scope[1]
	Scope[785][2] = null
	Scope[785][3] = null
	Scope[785][4] = null
	Scope[785][5] = null
	Scope[785][6] = null
	Scope[785][7] = null
	Scope[785][8] = func_unknown_1141816
	Scope[785][9] = func_unknown_1141964
	Scope[785][10] = func_unknown_1142074
	Scope[785][11] = func_unknown_1142221
	Scope[785][12] = func_unknown_1142267
	Scope[785][13] = func_unknown_1142330
	Scope[785][14] = func_unknown_1142380
	Scope[785][15] = func_unknown_1142599
	Scope[785][16] = func_unknown_1143341
	Scope[785][17] = func_unknown_1143628
	Scope[785][18] = func_unknown_1144133
	Scope[785][19] = func_unknown_1144184
	Scope[785][20] = func_unknown_1144226
	Scope[785][21] = func_unknown_1144285
	Scope[785][22] = func_unknown_1144327
	Scope[785][23] = func_unknown_1144499
	if (Scope[1][1953])
	{
		return Scope[1][1952]
	}
	Scope[1][1953] = 1
	Scope[785][2] = Scope[1][40]
	Scope[785][3] = new <undefined(func_unknown_1141320)
	Scope[785][4] = /^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/
	Scope[785][5] = /[\u000A\u000D\u0009\u0020]/
	Scope[785][6] = /[\u0009\u000A\u000C\u000D\u0020]/g
	Scope[785][7] = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["dataURLProcessor"] = func_unknown_1141320
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["URLSerializer"] = Scope[785][8]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["collectASequenceOfCodePoints"] = Scope[785][9]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["collectASequenceOfCodePointsFast"] = Scope[785][10]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["stringPercentDecode"] = Scope[785][11]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["parseMIMEType"] = Scope[785][15]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["collectAnHTTPQuotedString"] = Scope[785][17]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["serializeAMimeType"] = func_unknown_1143944
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["removeChars"] = Scope[785][22]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["removeHTTPWhitespace"] = Scope[785][19]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["minimizeSupportedMimeType"] = func_unknown_1144691
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["HTTP_TOKEN_CODEPOINTS"] = Scope[785][4]
	{"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}["isomorphicDecode"] = Scope[785][23]
	Scope[1][1952] = {"dataURLProcessor": <uninitialized_value, "URLSerializer": <uninitialized_value, "collectASequenceOfCodePoints": <uninitialized_value, "collectASequenceOfCodePointsFast": <uninitialized_value, "stringPercentDecode": <uninitialized_value, "parseMIMEType": <uninitialized_value, "collectAnHTTPQuotedString": <uninitialized_value, "serializeAMimeType": <uninitialized_value, "removeChars": <uninitialized_value, "removeHTTPWhitespace": <uninitialized_value, "minimizeSupportedMimeType": <uninitialized_value, "HTTP_TOKEN_CODEPOINTS": <uninitialized_value, "isomorphicDecode": <uninitialized_value}
	return Scope[1][1952]
}
function func_unknown_1144691(a0)
{
	r0 = a0["essence"]
	switch ()
	case r0 === "application/ecmascript":
	case r0 === "application/javascript":
	case r0 === "application/x-ecmascript":
	case r0 === "application/x-javascript":
	case r0 === "text/ecmascript":
	case r0 === "text/javascript":
	case r0 === "text/javascript1.0":
	case r0 === "text/javascript1.1":
	case r0 === "text/javascript1.2":
	case r0 === "text/javascript1.3":
	case r0 === "text/javascript1.4":
	case r0 === "text/javascript1.5":
	case r0 === "text/jscript":
	case r0 === "text/livescript":
	case r0 === "text/x-ecmascript":
	case r0 === "text/x-javascript":
	{
		return "text/javascript"
	}
	case r0 === "application/json":
	case r0 === "text/json":
	{
		return "application/json"
	}
	case r0 === "image/svg+xml":
	{
		return "image/svg+xml"
	}
	case r0 === "text/xml":
	case r0 === "application/xml":
	{
		return "application/xml"
	}
	default:
	{}
	r1 = a0["subtype"]
	r0 = r1[<invalid-map:73646e65]
	r2 = "+json"
	ACCU = r0(r2)
	if (r0(r2))
	{
		ACCU = "application/json"
	}
	else
	{
		r1 = a0["subtype"]
		r0 = r1[<invalid-map:73646e65]
		r2 = "+xml"
		ACCU = r0(r2)
		if (r0(r2))
		{
			ACCU = "application/xml"
		}
		else
		{
			ACCU = ""
		}
	}
	return ACCU
}
function func_unknown_1144499(a0)
{
	r0 = a0["length"]
	if (65535 > r0)
	{
		return String[<invalid-map:6d6f7266]["apply"](null, a0)
	}
	r1 = ""
	r2 = 0
	r3 = 65535
	while (true)
	{
		if (!r2 < r0) break
		r4 = (r2 + r3)
		if (r4 > r0)
		{
			r3 = (r0 - r2)
		}
		r8 = a0[<invalid-map:61627573]
		r10 = r2
		r2 = (r2 + r3)
		r8 = r8(r10, r2)
		r4 = r1
		r1 = (r1 + String[<invalid-map:6d6f7266]["apply"](null, r8))
	}
	return r1
}
function func_unknown_1144327(a0, a1, a2, a3)
{
	r0 = 0
	r1 = (a0["length"] - 1)
	if (a1)
	{
		while (true)
		{
			if (!r0 < a0["length"]) break
			r3 = a0[<invalid-map:72616863]
			r3 = r3(r0)
			if (!a3(r3)) break
			r0++
			r0 = r0
		}
	}
	if (a2)
	{
		while (true)
		{
			if (!r1 > 0) break
			r3 = a0[<invalid-map:72616863]
			r3 = r3(r1)
			if (!a3(r3)) break
			r1--
			r1 = r1
		}
	}
	if (r0 === 0)
	ACCU = r1 === (a0["length"] - 1)
		&& (r1 === (a0["length"] - 1))
	{
		ACCU = a0
	}
	else
	{
		r2 = a0[<invalid-map:63696c73]
		r5 = (r1 + 1)
		ACCU = r2(r0, r5)
	}
	return ACCU
}
function func_unknown_1144285(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r4 = r0
	r5 = r1
	r6 = r2
	return Scope[785][22](r4, r5, r6, Scope[785][20])
}
function func_unknown_1144226(a0)
{
	ACCU = a0 === 13
	if (!a0 === 13)
	{
		ACCU = a0 === 10
		if (!a0 === 10)
		{
			if (!a0 === 9)
			{
				if (!a0 === 12)
				{
					ACCU = a0 === 32
				}
			}
		}
	}
	return ACCU
}
function func_unknown_1144184(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r4 = r0
	r5 = r1
	r6 = r2
	return Scope[785][22](r4, r5, r6, Scope[785][18])
}
function func_unknown_1144133(a0)
{
	ACCU = a0 === 13
	if (!a0 === 13)
	{
		ACCU = a0 === 10
		if (!a0 === 10)
		{
			if (!a0 === 9)
			{
				ACCU = a0 === 32
			}
		}
	}
	return ACCU
}
function func_unknown_1143944(a0)
{
	r9 = !(a0 === "failure")
	ACCU = Scope[785][2](r9)
	r0 = a0["parameters"]
	r1 = a0["essence"]
	r2 = a0["essence"]
	r8 = r0[<invalid-map:72746e65]
	r10 = r8()
	r9 = GetIterator(r10)
	r8 = r9["next"]
	r10 = false
	ACCU = null
	r13 = null
	r14 = <context>
	try
	{
		while (true)
		{
			r10 = true
			r15 = r8()
			if (r15["done"]) break
			r15 = r15["value"]
			r10 = false
			r3 = r15
			r17 = GetIterator(r3)
			r16 = r17["next"]
			r18 = false
			ACCU = null
			r21 = null
			r22 = <context>
			try
			{
				if (!false)
				r18 = true
				r23 = r16()
				ACCU = r23["done"]
					&& (!r23["done"])
				{
					r23 = r23["value"]
					r18 = false
					ACCU = r23
				}
				else
				{
					r6 = undefined
					if (!r18)
					r18 = true
					r23 = r16()
						&& (!r23["done"])
					{
						r23 = r23["value"]
						r18 = false
						ACCU = r23
					}
					else
					{
						r7 = undefined
						r20 = -1
						r19 = -1
					}
				}
			}
			catch
			{
				r20 = ACCU
				r19 = 0
				r21 = null
			}
			ACCU = r18
			if (!r18)
			{
				r24 = <context>
				try
				{
					if (!r17["return"] == undefined)
					{
						r25 = r17["return"]
						ACCU = r25()
					}
					catch {}
					if (r19 === 0)
					{
						ACCU = r21
						r11 = 0
						r13 = null
						r12 = r20
						break
						r15 = r2
						r2 = (r2 + ";")
						r15 = r2
						r2 = (r2 + r6)
						r15 = r2
						r2 = (r2 + "=")
						if (Scope[785][4][<invalid-map:74736574](r7)) continue
						r15 = r7[<invalid-map:6c706572]
						r17 = /(\\|\")/g
						r18 = "\\$1"
						r7 = r15(r17, r18)
						r15 = "\""
						r7 = (r15 + r7)
						r15 = r7
						r7 = (r7 + "\"")
						r15 = r2
						r2 = (r2 + r7)
					}
					r12 = -1
					r11 = -1
				}
			}
		}
	}
	catch
	{
		r12 = ACCU
		r11 = 0
		r13 = null
	}
	if (!r10)
	{
		r15 = <context>
		try
		{
			if (!r9["return"] == undefined)
			{
				r16 = r9["return"]
				ACCU = r16()
			}
			catch {}
		}
	}
	if (r11 === 0)
	{
		ACCU = r13
		throw r12
	}
	return r2
}
function func_unknown_1143628(a0, a1, a2)
{
	r0 = a1["position"]
	r1 = ""
	r4 = a0[a1["position"]]
	r4 = r4 === "\""
	ACCU = Scope[785][2](r4)
	a1["position"]++
	a1["position"] = a1["position"]
	while (true)
	{
		r6 = a0
		r7 = a1
		r3 = r1
		r1 = (r1 + Scope[785][9](func_unknown_1143709, r6, r7))
		r3 = a1["position"]
		if (r3 >= a0["length"]) break
		r2 = a0[a1["position"]]
		a1["position"]++
		a1["position"] = a1["position"]
		if (r2 === "\\")
		{
			r3 = a1["position"]
			if (r3 >= a0["length"])
			{
				r3 = r1
				r1 = (r1 + "\\")
				break
			}
			r3 = r1
			r1 = (r1 + a0[a1["position"]])
			a1["position"]++
			a1["position"] = a1["position"]
			continue
		}
		r4 = r2 === "\""
		ACCU = Scope[785][2](r4)
		break
	}
	ACCU = a2
	if (a2)
	{
		ACCU = r1
	}
	else
	{
		r3 = a0[<invalid-map:63696c73]
		r6 = a1["position"]
		ACCU = r3(r0, r6)
	}
	return ACCU
}
function func_unknown_1143709(a0)
{
	ACCU = !(a0 === "\"")
	if (!(a0 === "\""))
	{
		ACCU = !(a0 === "\\")
	}
	return ACCU
}
function func_unknown_1143341(a0)
{
	r2 = a0[<invalid-map:6c706572]
	r5 = ""
	a0 = r2(Scope[785][6], r5)
	r0 = a0["length"]
	r2 = (a0["length"] % 4)
	if (r2 === 0)
	{
		r2 = a0[<invalid-map:72616863]
		r4 = (r0 - 1)
		r2 = r2(r4)
		if (r2 === 61)
		{
			r0--
			r0 = r0
			r2 = a0[<invalid-map:72616863]
			r4 = (r0 - 1)
			r2 = r2(r4)
			if (r2 === 61)
			{
				r0--
				r0 = r0
			}
		}
	}
	r2 = (r0 % 4)
	if (r2 === 1)
	r3 = /[^+/0-9A-Za-z]/
	r2 = r3[<invalid-map:74736574]
	r4 = a0["length"]
	ACCU = r4 === r0
	if (r4 === r0)
	{
		ACCU = a0
	}
	else
	{
		r4 = a0[<invalid-map:73627573]
		ACCU = r4(0, r0)
	}
	r4 = ACCU
		|| (r2(r4))
	{
		return "failure"
	}
	r5 = "base64"
	r1 = Buffer["from"](a0, r5)
	r3 = r1["buffer"]
	r4 = r1["byteOffset"]
	r5 = r1["byteLength"]
	ACCU = Uint8Array
	return new Uint8Array(r3, r4, r5)
}
function func_unknown_1142599(a0)
{
	r9 = a0
	a0 = Scope[785][19](r9, true, true)
	r0 = {"position": 0}
	r9 = "/"
	r10 = a0
	r1 = Scope[785][10](r9, r10, {"position": 0})
	r8 = r1["length"]
	if (r8 === 0)
		|| (!Scope[785][4][<invalid-map:74736574](r1))
		|| ({"position": 0}["position"] > a0["length"])
	{
		return "failure"
	}
	{"position": 0}["position"]++
	{"position": 0}["position"] = {"position": 0}["position"]
	r9 = ";"
	r10 = a0
	r2 = Scope[785][10](r9, r10, {"position": 0})
	r9 = r2
	r2 = Scope[785][19](r9, false, true)
	r8 = r2["length"]
	if (r8 === 0)
		|| (!Scope[785][4][<invalid-map:74736574](r2))
	{
		return "failure"
	}
	r8 = r1[<invalid-map:6f4c6f74]
	r3 = r8()
	r8 = r2[<invalid-map:6f4c6f74]
	r4 = r8()
	{"type": <uninitialized_value, "subtype": <uninitialized_value, "parameters": <uninitialized_value, "essence": <uninitialized_value}["type"] = r3
	{"type": <uninitialized_value, "subtype": <uninitialized_value, "parameters": <uninitialized_value, "essence": <uninitialized_value}["subtype"] = r4
	{"type": <uninitialized_value, "subtype": <uninitialized_value, "parameters": <uninitialized_value, "essence": <uninitialized_value}["parameters"] = new Map({"position": 0})
	r9 = String(r3)
	r9 = (r9 + "/")
	{"type": <uninitialized_value, "subtype": <uninitialized_value, "parameters": <uninitialized_value, "essence": <uninitialized_value}["essence"] = (r9 + String(r4))
	ACCU = {"type": <uninitialized_value, "subtype": <uninitialized_value, "parameters": <uninitialized_value, "essence": <uninitialized_value}
	while (true)
	{
		r8 = r0["position"]
		if (!r8 < a0["length"]) break
		r0["position"]++
		r0["position"] = r0["position"]
		r10 = a0
		r11 = r0
		ACCU = Scope[785][9](func_unknown_1142946, r10, r11)
		r10 = a0
		r11 = r0
		r6 = Scope[785][9](func_unknown_1142972, r10, r11)
		r8 = r6[<invalid-map:6f4c6f74]
		r6 = r8()
		r8 = r0["position"]
		if (r8 < a0["length"])
		{
			r8 = a0[r0["position"]]
			if (r8 === ";")
			{
				continue
			}
			r0["position"]++
			r0["position"] = r0["position"]
		}
		r8 = r0["position"]
		if (r8 > a0["length"])
		{
			break
		}
		r7 = null
		r8 = a0[r0["position"]]
		if (r8 === "\"")
		{
			r9 = a0
			r10 = r0
			r7 = Scope[785][17](r9, r10, true)
			r9 = ";"
			r10 = a0
			r11 = r0
			ACCU = Scope[785][10](r9, r10, r11)
		}
		else
		{
			r9 = ";"
			r10 = a0
			r11 = r0
			r7 = Scope[785][10](r9, r10, r11)
			r9 = r7
			r7 = Scope[785][19](r9, false, true)
			r8 = r7["length"]
			if (r8 === 0)
			{
				continue
			}
		}
		r8 = r6["length"]
		if (!!(r8 === 0)) continue
		if (!Scope[785][4][<invalid-map:74736574](r6)) continue
		r8 = r7["length"]
		ACCU = r8 === 0
		if (!r8 === 0)
		{
			ACCU = Scope[785][7][<invalid-map:74736574](r7)
		}
		if (!ACCU) continue
		r9 = r5["parameters"]
		r8 = r9["has"]
		if (!!(r8(r6))) continue
		r9 = r5["parameters"]
		r8 = r9["set"]
		ACCU = r8(r6, r7)
	}
	return {"type": <uninitialized_value, "subtype": <uninitialized_value, "parameters": <uninitialized_value, "essence": <uninitialized_value}
}
function func_unknown_1142972(a0)
{
	ACCU = !(a0 === ";")
	if (!(a0 === ";"))
	{
		ACCU = !(a0 === "=")
	}
	return ACCU
}
function func_unknown_1142946(a0)
{
	return Scope[785][5][<invalid-map:74736574](a0)
}
function func_unknown_1142380(a0)
{
	r0 = a0["length"]
	ACCU = Uint8Array
	r1 = new Uint8Array(r0)
	r2 = 0
	r3 = 0
	while (true)
	{
		if (!r3 < r0) break
		r4 = a0[r3]
		if (!r4 === 37)
		{
			r6 = Number(r2)
			Number(r2)++
			r2 = Number(r2)
			r1[r6] = r4
			ACCU = r4
			continue
		}
		if (r4 === 37)
		{
			r6 = a0[(r3 + 1)]
			if (!Scope[785][12](r6))
			r6 = a0[(r3 + 2)]
				|| (!Scope[785][12](r6))
			{
				r6 = Number(r2)
				Number(r2)++
				r2 = Number(r2)
				r1[r6] = 37
				ACCU = 37
				continue
			}
		}
		r6 = Number(r2)
		Number(r2)++
		r2 = Number(r2)
		r8 = a0[(r3 + 1)]
		r7 = (Scope[785][13](r8) << 4)
		r9 = a0[(r3 + 2)]
		r1[r6] = (r7 | Scope[785][13](r9))
		r3 = (r3 + 2)
		r3++
		r3 = r3
	}
	ACCU = r0 === r2
	if (r0 === r2)
	{
		ACCU = r1
	}
	else
	{
		r5 = r1[<invalid-map:61627573]
		ACCU = r5(0, r2)
	}
	return ACCU
}
function func_unknown_1142330(a0)
{
	if (a0 >= 48)
	ACCU = a0 <= 57
		&& (a0 <= 57)
	{
		ACCU = (a0 - 48)
	}
	else
	{
		ACCU = ((a0 & 223) - 55)
	}
	return ACCU
}
function func_unknown_1142267(a0)
{
	ACCU = a0 >= 48
	if (a0 >= 48)
	{
		ACCU = a0 <= 57
	}
	if (!ACCU)
	{
		ACCU = a0 >= 65
		if (a0 >= 65)
		{
			ACCU = a0 <= 70
		}
		if (!ACCU)
		{
			if (a0 >= 97)
			{
				ACCU = a0 <= 102
			}
		}
	}
	return ACCU
}
function func_unknown_1142221(a0)
{
	r0 = Scope[785][3]["encode"](a0)
	return Scope[785][14](r0)
}
function func_unknown_1142074(a0, a1, a2)
{
	r2 = a1[<invalid-map:65646e69]
	r5 = a2["position"]
	r0 = r2(a0, r5)
	r1 = a2["position"]
	ACCU = r0 === -1
	if (r0 === -1)
	{
		a2["position"] = a1["length"]
		r2 = a1[<invalid-map:63696c73]
		ACCU = r2(r1)
	}
	else
	{
		a2["position"] = r0
		r2 = a1[<invalid-map:63696c73]
		r5 = a2["position"]
		ACCU = r2(r1, r5)
	}
	return ACCU
}
function func_unknown_1141964(a0, a1, a2)
{
	r0 = ""
	while (true)
	{
		r1 = a2["position"]
		if (!r1 < a1["length"]) break
		r2 = a1[a2["position"]]
		if (!a0(r2)) break
		r1 = r0
		r0 = (r0 + a1[a2["position"]])
		a2["position"]++
		a2["position"] = a2["position"]
	}
	return r0
}
function func_unknown_1141816(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	if (!ACCU)
	{
		return r0[<invalid-map:66657268]
	}
	r2 = r0[<invalid-map:66657268]
	r5 = r0["hash"]
	r3 = r5["length"]
	ACCU = r3 === 0
	if (r3 === 0)
	{
		ACCU = r2
	}
	else
	{
		r5 = r2[<invalid-map:73627573]
		r8 = r2["length"]
		r8 = (r8 - r3)
		ACCU = r5(0, r8)
	}
	r4 = ACCU
	if (!r3)
	r5 = r2[<invalid-map:73646e65]
	r7 = "#"
	ACCU = r5(r7)
		&& (r5(r7))
	{
		r5 = r4[<invalid-map:63696c73]
		ACCU = r5(0, -1)
	}
	else
	{
		ACCU = r4
	}
	return ACCU
}
function func_unknown_1141320(a0)
{
	r9 = a0["protocol"]
	r9 = r9 === "data:"
	ACCU = Scope[785][2](r9)
	r0 = Scope[785][8](a0, true)
	r8 = r0[<invalid-map:63696c73]
	r0 = r8(5)
	r9 = ","
	r10 = r0
	r2 = Scope[785][10](r9, r10, {"position": 0})
	r3 = r2["length"]
	r9 = r2
	r2 = Scope[785][21](r9, true, true)
	if ({"position": 0}["position"] >= r0["length"])
	{
		return "failure"
	}
	{"position": 0}["position"]++
	{"position": 0}["position"] = {"position": 0}["position"]
	r8 = r0[<invalid-map:63696c73]
	r10 = (r3 + 1)
	r4 = r8(r10)
	r5 = Scope[785][11](r4)
	r9 = /;(\u0020){0,}base64$/i
	r8 = r9[<invalid-map:74736574]
	if (r8(r2))
	{
		r7 = Scope[785][23](r5)
		r5 = Scope[785][16](r7)
		if (r5 === "failure")
		{
			return "failure"
		}
		r8 = r2[<invalid-map:63696c73]
		r2 = r8(0, -6)
		r8 = r2[<invalid-map:6c706572]
		r10 = /(\u0020)+$/
		r11 = ""
		r2 = r8(r10, r11)
		r8 = r2[<invalid-map:63696c73]
		r2 = r8(0, -1)
	}
	r8 = r2[<invalid-map:72617473]
	r10 = ";"
	if (r8(r10))
	{
		r8 = "text/plain"
		r2 = (r8 + r2)
	}
	r6 = Scope[785][15](r2)
	if (r6 === "failure")
	{
		r9 = "text/plain;charset=US-ASCII"
		r6 = Scope[785][15](r9)
	}
	{"mimeType": <uninitialized_value, <undefined: <uninitialized_value}["mimeType"] = r6
	{"mimeType": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r5
	return {"mimeType": <uninitialized_value, <undefined: <uninitialized_value}
}
function func_unknown_1140573()
{
	r2 = Scope[1]
	Scope[786][2] = null
	if (Scope[1][1950])
	{
		return Scope[1][1949]
	}
	Scope[1][1950] = 1
	r5 = "undici.globalOrigin.1"
	Scope[786][2] = Symbol[<invalid-map:726f66](r5)
	{"getGlobalOrigin": <uninitialized_value, "setGlobalOrigin": <uninitialized_value}["getGlobalOrigin"] = func_unknown_1140651
	{"getGlobalOrigin": <uninitialized_value, "setGlobalOrigin": <uninitialized_value}["setGlobalOrigin"] = func_unknown_1140685
	Scope[1][1949] = {"getGlobalOrigin": <uninitialized_value, "setGlobalOrigin": <uninitialized_value}
	return Scope[1][1949]
}
function func_unknown_1140685(a0)
{
	if (a0 == undefined)
	{
		{"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <false}["value"] = undefined
		ACCU = Object["defineProperty"](globalThis, Scope[786][2], {"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <false})
		return undefined
	}
	ACCU = <undefined
	r0 = new <undefined(r0)
	r1 = r0["protocol"]
	if (!r1 === "http:")
	{
		r1 = r0["protocol"]
		if (!r1 === "https:")
		{
			r2 = "Only http & https urls are allowed, received"
			r2 = (r2 + String(r0["protocol"]))
			ACCU = TypeError
			throw new TypeError(r2)
		}
	}
	{"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <false}["value"] = r0
	ACCU = Object["defineProperty"](globalThis, Scope[786][2], {"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <false})
	return undefined
}
function func_unknown_1140651()
{
	return globalThis[Scope[786][2]]
}
function func_unknown_1138853()
{
	if (Scope[1][1947])
	{
		return Scope[1][1946]
	}
	Scope[1][1947] = 1
	ACCU = Set
	r1 = new Set(["GET", "HEAD", "POST"])
	ACCU = Set
	r4 = new Set([301, 302, 303, 307, 308])
	ACCU = Set
	r6 = new Set(["1", "7", "9", "11", "13", "15", "17", "19", "20", "21", "22", "23", "25", "37", "42", "43", "53", "69", "77", "79", "87", "95", "101", "102", "103", "104", "109", "110", "111", "113", "115", "117", "119", "123", "135", "137", "139", "143", "161", "179", "389", "427", "465", "512", "513", "514", "515", "526", "530", "531", "532", "540", "548", "554", "556", "563", "587", "601", "636", "989", "990", "993", "995", "1719", "1720", "1723", "2049", "3659", "4045", "4190", "5060", "5061", "6000", "6566", "6665", "6666", "6667", "6668", "6669", "6679", "6697", "10080"])
	ACCU = Set
	r8 = new Set(["", "no-referrer", "no-referrer-when-downgrade", "same-origin", <undefined, "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"])
	ACCU = Set
	r11 = new Set(["GET", "HEAD", "OPTIONS", "TRACE"])
	ACCU = Set
	r18 = new Set(["CONNECT", "TRACE", "TRACK"])
	ACCU = Set
	r20 = new Set(["audio", "audioworklet", <invalid-map:746e6f66, "image", "manifest", "paintworklet", "script", "style", "track", "video", "xslt", ""])
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["subresource"] = ["audio", "audioworklet", <invalid-map:746e6f66, "image", "manifest", "paintworklet", "script", "style", "track", "video", "xslt", ""]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["forbiddenMethods"] = ["CONNECT", "TRACE", "TRACK"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["requestBodyHeader"] = ["content-encoding", "content-language", "content-location", "content-type", "content-length"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["referrerPolicy"] = ["", "no-referrer", "no-referrer-when-downgrade", "same-origin", <undefined, "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["requestRedirect"] = ["follow", "manual", "error"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["requestMode"] = ["navigate", "same-origin", "no-cors", "cors"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["requestCredentials"] = ["omit", "same-origin", "include"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["requestCache"] = ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["redirectStatus"] = [301, 302, 303, 307, 308]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["corsSafeListedMethods"] = ["GET", "HEAD", "POST"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["nullBodyStatus"] = [101, 204, 205, 304]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["safeMethods"] = ["GET", "HEAD", "OPTIONS", "TRACE"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["badPorts"] = ["1", "7", "9", "11", "13", "15", "17", "19", "20", "21", "22", "23", "25", "37", "42", "43", "53", "69", "77", "79", "87", "95", "101", "102", "103", "104", "109", "110", "111", "113", "115", "117", "119", "123", "135", "137", "139", "143", "161", "179", "389", "427", "465", "512", "513", "514", "515", "526", "530", "531", "532", "540", "548", "554", "556", "563", "587", "601", "636", "989", "990", "993", "995", "1719", "1720", "1723", "2049", "3659", "4045", "4190", "5060", "5061", "6000", "6566", "6665", "6666", "6667", "6668", "6669", "6679", "6697", "10080"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["requestDuplex"] = ["half"]
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["subresourceSet"] = r20
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["badPortsSet"] = r6
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["redirectStatusSet"] = r4
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["corsSafeListedMethodsSet"] = r1
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["safeMethodsSet"] = r11
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["forbiddenMethodsSet"] = r18
	{"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}["referrerPolicySet"] = r8
	Scope[1][1946] = {"subresource": <uninitialized_value, "forbiddenMethods": <uninitialized_value, "requestBodyHeader": <uninitialized_value, "referrerPolicy": <uninitialized_value, "requestRedirect": <uninitialized_value, "requestMode": <uninitialized_value, "requestCredentials": <uninitialized_value, "requestCache": <uninitialized_value, "redirectStatus": <uninitialized_value, "corsSafeListedMethods": <uninitialized_value, "nullBodyStatus": <uninitialized_value, "safeMethods": <uninitialized_value, "badPorts": <uninitialized_value, "requestDuplex": <uninitialized_value, "subresourceSet": <uninitialized_value, "badPortsSet": <uninitialized_value, "redirectStatusSet": <uninitialized_value, "corsSafeListedMethodsSet": <uninitialized_value, "safeMethodsSet": <uninitialized_value, "forbiddenMethodsSet": <uninitialized_value, "referrerPolicySet": <uninitialized_value}
	return Scope[1][1946]
}
