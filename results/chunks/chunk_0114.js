function func_unknown_1156182(a0, a1)
{
	return a0
}
function func_unknown_1155707(a0)
{
	r0 = a0[<undefined]
	if (!r0 === "client")
	{
		if (!r0 == undefined)
		{
			r1 = a0["responseTainting"]
			if (r1 === "cors")
			r1 = a0["mode"]
				|| (r1 === "websocket")
			{
				r2 = a0["headersList"]
				r1 = r2[<undefined]
				r3 = <undefined
				r4 = r0
				ACCU = r1(r3, r4, true)
			}
			else
			{
				r1 = a0["method"]
				if (!r1 === "GET")
				{
					r1 = a0["method"]
					if (!r1 === "HEAD")
					{
						r1 = a0["referrerPolicy"]
						CASE_4 = r1 === "same-origin"
						switch ()
						case r1 === "no-referrer":
						{
							r0 = null
							break
						}
						case r1 === "no-referrer-when-downgrade":
						case r1 === "strict-origin":
						case r1 === "strict-origin-when-cross-origin":
						{
							if (a0[<undefined])
							{
								r2 = a0[<undefined]
								if (Scope[768][39](r2))
								{
									r2 = Scope[768][22](a0)
									if (!(Scope[768][39](r2)))
									{
										r0 = null
									}
								}
							}
							break
						}
						case CASE_4:
						{
							r3 = Scope[768][22](a0)
							if (!Scope[768][33](a0, r3))
							{
								r0 = null
							}
						}
						default:
						{}
						r2 = a0["headersList"]
						r1 = r2[<undefined]
						r3 = <undefined
						r4 = r0
						ACCU = r1(r3, r4, true)
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_1155632(a0)
{
	r0 = null
	r0 = a0["mode"]
	r2 = a0["headersList"]
	r1 = r2["set"]
	r3 = "sec-fetch-mode"
	r4 = r0
	ACCU = r1(r3, r4, true)
	return undefined
}
function func_unknown_1155603()
{
	return "success"
}
function func_unknown_1155574()
{
	return "success"
}
function func_unknown_1155545()
{
	return "allowed"
}
function func_unknown_1155318(a0, a1)
{
	r0 = a1["headersList"]
	r6 = r0["get"]
	r8 = "referrer-policy"
	ACCU = r6(r8, true)
	if (!r6(r8, true) == undefined)
	{
		ACCU = ""
	}
	r6 = ACCU
	r5 = r6[<invalid-map:696c7073]
	r7 = ","
	r1 = r5(r7)
	r2 = ""
	r5 = r1["length"]
	if (r5 > 0)
	{
		r3 = r1["length"]
		while (true)
		{
			if (r3 === 0) break
			r6 = r1[(r3 - 1)]
			r5 = r6[<invalid-map:6d697274]
			r4 = r5()
			if (!Scope[768][5]["has"](r4)) continue
			r2 = r4
			ACCU = r2
			break
			r3--
			r3 = r3
		}
	}
	if (!(r2 === ""))
	{
		a0["referrerPolicy"] = r2
		ACCU = r2
	}
	return undefined
}
function func_unknown_1155173(a0)
{
	r0 = a0[0]
	ACCU = r0 === "\x09"
	if (!r0 === "\x09")
	{
		r0 = a0[0]
		ACCU = r0 === ""
		if (!r0 === "")
		{
			r0 = a0[(a0["length"] - 1)]
			if (!r0 === "\x09")
			{
				r0 = a0[(a0["length"] - 1)]
				if (!r0 === "")
				{
					r0 = a0[<invalid-map:6c636e69]
					r2 = "\n"
					if (!r0(r2))
					{
						r0 = a0[<invalid-map:6c636e69]
						r2 = "\r"
						if (!r0(r2))
						{
							r0 = a0[<invalid-map:6c636e69]
							r2 = "\x00"
							ACCU = r0(r2)
						}
					}
				}
			}
		}
	}
	r0 = ACCU
	return r0 === false
}
function func_unknown_1155030(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (r1 === 9) continue
		if (r1 >= 32)
		{
			if (r1 <= 126) continue
		}
		if (r1 >= 128)
		{
			if (r1 <= 255) continue
		}
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1154840(a0)
{
	ACCU = a0 instanceof Error
	if (!a0 instanceof Error)
	{
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["constructor"]
		}
		r0 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["name"]
		}
		r2 = ACCU
		ACCU = r2 === "Error"
		if (!r2 === "Error")
		{
			ACCU = a0 == null
			if (a0 == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = a0["constructor"]
			}
			r1 = ACCU
			ACCU = ACCU == null
			if (ACCU == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = r1["name"]
			}
			r2 = ACCU
			ACCU = r2 === <undefined
		}
	}
	return ACCU
}
function func_unknown_1154765(a0)
{
	r0 = Scope[768][22](a0)
	if (Scope[768][40](r0))
	r3 = r0["port"]
	ACCU = Scope[768][6]["has"](r3)
		&& (Scope[768][6]["has"](r3))
	{
		ACCU = "blocked"
	}
	else
	{
		ACCU = "allowed"
	}
	return ACCU
}
function func_unknown_1154714(a0)
{
	r0 = a0["urlList"]
	r1 = a0["urlList"]
	return r0[(r1["length"] - 1)]
}
function func_unknown_1154652(a0)
{
	r4 = "binary"
	r1 = Buffer["from"](a0, r4)
	r0 = r1["toString"]
	r2 = "utf8"
	return r0(r2)
}
function func_unknown_1154550(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (!r1 > 126)
		{
			if (!r1 < 32) continue
		}
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1154368(a0, a1)
{
	r3 = a0[<invalid-map:74617473]
	if (!Scope[768][4]["has"](r3))
	{
		return null
	}
	r2 = a0["headersList"]
	r1 = r2["get"]
	r3 = <undefined
	r0 = r1(r3, true)
	if (!(r1(r3, true) === null))
	{
		if (Scope[768][23](r0))
		{
			if (!Scope[768][20](r0))
			{
				r0 = Scope[768][21](r0)
			}
			r3 = Scope[768][19](a0)
			ACCU = <undefined
			r2 = r0
			r0 = new <undefined(r2, r3)
		}
	}
	if (r0)
	{
		if (!(r0["hash"]))
		{
			r0["hash"] = a1
			ACCU = a1
		}
	}
	return r0
}
function func_unknown_1154286(a0)
{
	r0 = a0["urlList"]
	r1 = r0["length"]
	ACCU = r1 === 0
	if (r1 === 0)
	{
		ACCU = null
	}
	else
	{
		r3 = r0[(r1 - 1)]
		r2 = r3["toString"]
		ACCU = r2()
	}
	return ACCU
}
function func_unknown_1145741()
{
	r2 = Scope[1]
	Scope[779][2] = null
	Scope[779][3] = null
	Scope[779][4] = null
	if (Scope[1][1956])
	{
		return Scope[1][1955]
	}
	Scope[1][1956] = 1
	Scope[779][2] = Scope[1][37]["types"]
	Scope[779][3] = Scope[1][37]["inspect"]
	Scope[779][4] = {}
	Scope[779][4]["converters"] = {}
	Scope[779][4]["util"] = {}
	Scope[779][4]["errors"] = {}
	Scope[779][4]["errors"]["exception"] = func_unknown_1145914
	Scope[779][4]["errors"]["conversionFailed"] = func_unknown_1146003
	Scope[779][4]["errors"]["invalidArgument"] = func_unknown_1146208
	Scope[779][4]["brandCheck"] = func_unknown_1146327
	Scope[779][4]["argumentLengthCheck"] = func_unknown_1146663
	Scope[779][4]["illegalConstructor"] = func_unknown_1146834
	Scope[779][4]["util"]["Type"] = func_unknown_1146935
	ACCU = Scope[1][51]["markAsUncloneable"]
	if (!Scope[1][51]["markAsUncloneable"])
	{
		ACCU = func_unknown_1147223
	}
	Scope[779][4]["util"]["markAsUncloneable"] = ACCU
	Scope[779][4]["util"]["ConvertToInt"] = func_unknown_1147259
	Scope[779][4]["util"]["IntegerPart"] = func_unknown_1148210
	Scope[779][4]["util"]["Stringify"] = func_unknown_1148290
	Scope[779][4]["sequenceConverter"] = func_unknown_1148467
	Scope[779][4]["recordConverter"] = func_unknown_1148952
	Scope[779][4]["interfaceConverter"] = func_unknown_1149463
	Scope[779][4]["dictionaryConverter"] = func_unknown_1149699
	Scope[779][4]["nullableConverter"] = func_unknown_1150420
	Scope[779][4]["converters"]["DOMString"] = func_unknown_1150491
	Scope[779][4]["converters"]["ByteString"] = func_unknown_1150739
	Scope[779][4]["converters"]["USVString"] = Scope[1][1876]["toUSVString"]
	Scope[779][4]["converters"]["boolean"] = func_unknown_1151059
	Scope[779][4]["converters"][<invalid-map:796e61] = func_unknown_1151099
	Scope[779][4]["converters"]["long long"] = func_unknown_1151147
	Scope[779][4]["converters"]["unsigned long long"] = func_unknown_1151252
	Scope[779][4]["converters"]["unsigned long"] = func_unknown_1151354
	Scope[779][4]["converters"]["unsigned short"] = func_unknown_1151457
	Scope[779][4]["converters"]["ArrayBuffer"] = func_unknown_1151551
	Scope[779][4]["converters"][<invalid-map:ffe2f80a] = func_unknown_1152043
	Scope[779][4]["converters"][<invalid-map:61746144] = func_unknown_1152574
	Scope[779][4]["converters"]["BufferSource"] = func_unknown_1153045
	Scope[779][4]["converters"]["sequence<ByteString"] = Scope[779][4]["sequenceConverter"](Scope[779][4]["converters"]["ByteString"])
	Scope[779][4]["converters"]["sequence<sequence<ByteString"] = Scope[779][4]["sequenceConverter"](Scope[779][4]["converters"]["sequence<ByteString"])
	Scope[779][4]["converters"]["record<ByteString, ByteString"] = Scope[779][4]["recordConverter"](Scope[779][4]["converters"]["ByteString"], Scope[779][4]["converters"]["ByteString"])
	{"webidl": <uninitialized_value}["webidl"] = Scope[779][4]
	Scope[1][1955] = {"webidl": <uninitialized_value}
	return Scope[1][1955]
}
function func_unknown_1153045(a0, a1, a2, a3)
{
	if (Scope[779][2]["isAnyArrayBuffer"](a0))
	{
		r5 = { ...a3 }
		r5["allowShared"] = false
		r2 = a0
		r3 = a1
		r4 = a2
		return Scope[779][4]["converters"]["ArrayBuffer"](r2, r3, r4, r5)
	}
	if (Scope[779][2]["isTypedArray"](a0))
	{
		r3 = a0["constructor"]
		r6 = { ...a3 }
		r6["allowShared"] = false
		r2 = a0
		r4 = a1
		r5 = a2
		return Scope[779][4]["converters"][<invalid-map:ffe2f80a](r2, r3, r4, r5, r6)
	}
	if (Scope[779][2]["isDataView"](a0))
	{
		r5 = { ...a3 }
		r5["allowShared"] = false
		r2 = a0
		r3 = a1
		r4 = a2
		return Scope[779][4]["converters"][<invalid-map:61746144](r2, r3, r4, r5)
	}
	{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": ["BufferSource"]}["prefix"] = a1
	r3 = String(a2)
	r3 = (r3 + " (\"")
	r3 = (r3 + String(Scope[779][4]["util"]["Stringify"](a0)))
	{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": ["BufferSource"]}["argument"] = (r3 + "\")")
	throw Scope[779][4]["errors"]["conversionFailed"]({"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": ["BufferSource"]})
}
function func_unknown_1152574(a0, a1, a2, a3)
{
	r0 = Scope[779][4]["util"]["Type"](a0)
	if (!r0 === "Object")
		|| (!Scope[779][2]["isDataView"](a0))
	{
		{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
		r3 = String(a2)
		{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r3 + " is not a DataView.")
		throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
	}
	ACCU = a3 == null
	if (a3 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a3["allowShared"]
	}
	r0 = ACCU
	if (r0 === false)
	{
		r2 = a0["buffer"]
		if (Scope[779][2]["isSharedArrayBuffer"](r2))
		{
			throw Scope[779][4]["errors"]["exception"]({"header": "ArrayBuffer", "message": "SharedArrayBuffer is not allowed."})
		}
	}
	r0 = a0["buffer"]
	if (r0["resizable"])
	r0 = a0["buffer"]
		|| (r0["growable"])
	{
		throw Scope[779][4]["errors"]["exception"]({"header": "ArrayBuffer", "message": "Received a resizable ArrayBuffer."})
	}
	return a0
}
function func_unknown_1152043(a0, a1, a2, a3, a4)
{
	r0 = Scope[779][4]["util"]["Type"](a0)
	if (!r0 === "Object")
		|| (!Scope[779][2]["isTypedArray"](a0))
	r0 = a0["constructor"]
	r0 = r0["name"]
		|| (!r0 === a1["name"])
	{
		{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": <uninitialized_value}["prefix"] = a2
		r3 = String(a3)
		r3 = (r3 + " (\"")
		r3 = (r3 + String(Scope[779][4]["util"]["Stringify"](a0)))
		{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": <uninitialized_value}["argument"] = (r3 + "\")")
		[0][0] = a1["name"]
		{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": <uninitialized_value}["types"] = [0]
		throw Scope[779][4]["errors"]["conversionFailed"]({"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": <uninitialized_value})
	}
	ACCU = a4 == null
	if (a4 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a4["allowShared"]
	}
	r0 = ACCU
	if (r0 === false)
	{
		r2 = a0["buffer"]
		if (Scope[779][2]["isSharedArrayBuffer"](r2))
		{
			throw Scope[779][4]["errors"]["exception"]({"header": "ArrayBuffer", "message": "SharedArrayBuffer is not allowed."})
		}
	}
	r0 = a0["buffer"]
	if (r0["resizable"])
	r0 = a0["buffer"]
		|| (r0["growable"])
	{
		throw Scope[779][4]["errors"]["exception"]({"header": "ArrayBuffer", "message": "Received a resizable ArrayBuffer."})
	}
	return a0
}
function func_unknown_1151551(a0, a1, a2, a3)
{
	r0 = Scope[779][4]["util"]["Type"](a0)
	if (!r0 === "Object")
		|| (!Scope[779][2]["isAnyArrayBuffer"](a0))
	{
		{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": ["ArrayBuffer"]}["prefix"] = a1
		r3 = String(a2)
		r3 = (r3 + " (\"")
		r3 = (r3 + String(Scope[779][4]["util"]["Stringify"](a0)))
		{"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": ["ArrayBuffer"]}["argument"] = (r3 + "\")")
		throw Scope[779][4]["errors"]["conversionFailed"]({"prefix": <uninitialized_value, "argument": <uninitialized_value, "types": ["ArrayBuffer"]})
	}
	ACCU = a3 == null
	if (a3 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a3["allowShared"]
	}
	r0 = ACCU
	if (r0 === false)
	{
		if (Scope[779][2]["isSharedArrayBuffer"](a0))
		{
			throw Scope[779][4]["errors"]["exception"]({"header": "ArrayBuffer", "message": "SharedArrayBuffer is not allowed."})
		}
	}
	if (a0["resizable"])
		|| (a0["growable"])
	{
		throw Scope[779][4]["errors"]["exception"]({"header": "ArrayBuffer", "message": "Received a resizable ArrayBuffer."})
	}
	return a0
}
function func_unknown_1151457(a0, a1, a2, a3)
{
	r4 = "unsigned"
	r2 = a0
	r5 = a3
	r6 = a1
	r7 = a2
	return Scope[779][4]["util"]["ConvertToInt"](r2, 16, r4, r5, r6, r7)
}
function func_unknown_1151354(a0, a1, a2)
{
	r4 = "unsigned"
	r5 = undefined
	r2 = a0
	r6 = a1
	r7 = a2
	return Scope[779][4]["util"]["ConvertToInt"](r2, 32, r4, r5, r6, r7)
}
function func_unknown_1151252(a0, a1, a2)
{
	r4 = "unsigned"
	r5 = undefined
	r2 = a0
	r6 = a1
	r7 = a2
	return Scope[779][4]["util"]["ConvertToInt"](r2, 64, r4, r5, r6, r7)
}
function func_unknown_1151147(a0, a1, a2)
{
	r4 = "signed"
	r5 = undefined
	r2 = a0
	r6 = a1
	r7 = a2
	return Scope[779][4]["util"]["ConvertToInt"](r2, 64, r4, r5, r6, r7)
}
function func_unknown_1151099(a0)
{
	return a0
}
function func_unknown_1151059(a0)
{
	//ToBoolean
	return a0
}
function func_unknown_1150739(a0, a1, a2)
{
	r4 = a0
	r5 = a1
	r6 = a2
	r0 = Scope[779][4]["converters"]["DOMString"](r4, r5, r6)
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[<invalid-map:72616863]
		r2 = r2(r1)
		if (!r2 > 255) continue
		r3 = "Cannot convert argument to a ByteString because the character at index"
		r3 = (r3 + String(r1))
		r3 = (r3 + " has a value of")
		r4 = r0[<invalid-map:72616863]
		r3 = (r3 + String(r4(r1)))
		r3 = (r3 + " which is greater than 255.")
		ACCU = TypeError
		throw new TypeError(r3)
		r1++
		r1 = r1
	}
	return r0
}
function func_unknown_1150491(a0, a1, a2, a3)
{
	if (a0 == null)
	{
		if (!a3 == null)
		{
			if (a3["legacyNullToEmptyString"])
			{
				return ""
			}
		}
	}
	if (typeof(a0) == "symbol")
	{
		{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
		r3 = String(a2)
		{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r3 + " is a symbol, which cannot be converted to a DOMString.")
		throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
	}
	return String(a0)
}
function func_unknown_1150420(a0)
{
	r0 = Scope[779]
	Scope[780][2] = a0
	return func_unknown_1150430
}
function func_unknown_1150430(a0, a1, a2)
{
	ACCU = a0
	if (a0 == null)
	{
		ACCU = a0
	}
	else
	{
		r1 = a0
		r2 = a1
		r3 = a2
		ACCU = Scope[780][2](r1, r2, r3)
	}
	return ACCU
}
function func_unknown_1149699(a0)
{
	r0 = Scope[779]
	Scope[781][2] = a0
	return func_unknown_1149709
}
function func_unknown_1149709(a0, a1, a2)
{
	r0 = Scope[779][4]["util"]["Type"](a0)
	r1 = {}
	if (r0 === "Null")
		|| (r0 === "Undefined")
	{
		return r1
	}
	if (!r0 === "Object")
	{
		{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
		r14 = "Expected"
		r14 = (r14 + String(a0))
		{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r14 + " to be one of: Null, Undefined, Object.")
		throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
	}
	r12 = GetIterator(Scope[781][2])
	r11 = r12["next"]
	r13 = false
	ACCU = null
	r16 = null
	r17 = <context>
	try
	{
		while (true)
		{
			r13 = true
			r18 = r11()
			if (r18["done"]) break
			r18 = r18["value"]
			r13 = false
			r2 = r18
			r4 = r2
			r5 = r18["key"]
			r6 = r18["defaultValue"]
			r7 = r18["required"]
			r8 = r18["converter"]
			ACCU = r7 === true
			if (r7 === true)
			{
				if (!Object[<invalid-map:4f736168](a0, r5))
				{
					{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
					r21 = "Missing required key \""
					r21 = (r21 + String(r5))
					{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r21 + "\".")
					throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
					r9 = a0[r5]
					r21 = "defaultValue"
					r10 = Object[<invalid-map:4f736168](r4, r21)
					if (Object[<invalid-map:4f736168](r4, r21))
					{
						if (!(r9 === null))
						{
							if (!r9 == undefined)
							{
								r9 = r6()
								if (!r7)
								{
									if (!r10)
									{
										if (r9 == undefined) continue
										r21 = String(a2)
										r21 = (r21 + ".")
										r21 = (r21 + String(r5))
										r19 = r9
										r20 = a1
										r9 = r8(r19, r20, r21)
										if (!r4["allowedValues"]) continue
										r19 = r4["allowedValues"]
										r18 = r19[<invalid-map:6c636e69]
										if (r18(r9)) continue
										{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
										r21 = String(r9)
										r21 = (r21 + " is not an accepted type. Expected one of")
										r23 = r4["allowedValues"]
										r22 = r23[<invalid-map:6e696f6a]
										r24 = ","
										r21 = (r21 + String(r22(r24)))
										{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r21 + ".")
										throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
										r1[r5] = r9
									}
									r15 = -1
									r14 = -1
								}
							}
						}
					}
				}
			}
		}
	}
	catch
	{
		r15 = ACCU
		r14 = 0
		r16 = null
	}
	if (!r13)
	{
		r18 = <context>
		try
		{
			if (!r12["return"] == undefined)
			{
				r19 = r12["return"]
				ACCU = r19()
			}
			catch {}
		}
	}
	if (r14 === 0)
	{
		ACCU = r16
		throw r15
	}
	return r1
}
function func_unknown_1149463(a0)
{
	r0 = Scope[779]
	Scope[782][2] = a0
	return func_unknown_1149473
}
function func_unknown_1149473(a0, a1, a2, a3)
{
	ACCU = a3 == null
	if (a3 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a3["strict"]
	}
	r0 = ACCU
	if (!r0 === false)
	{
		if (!a0 instanceof Scope[782][2])
		{
			{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
			r3 = "Expected"
			r3 = (r3 + String(a2))
			r3 = (r3 + " (\"")
			r3 = (r3 + String(Scope[779][4]["util"]["Stringify"](a0)))
			r3 = (r3 + "\") to be an instance of")
			r3 = (r3 + String(Scope[782][2]["name"]))
			{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r3 + ".")
			throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
		}
	}
	return a0
}
function func_unknown_1148952(a0, a1)
{
	r0 = Scope[779]
	Scope[783][3] = a0
	Scope[783][2] = a1
	return func_unknown_1148964
}
function func_unknown_1148964(a0, a1, a2)
{
	r14 = Scope[779][4]["util"]["Type"](a0)
	if (!r14 === "Object")
	{
		{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
		r17 = String(a2)
		r17 = (r17 + " (\"")
		r17 = (r17 + String(Scope[779][4]["util"]["Type"](a0)))
		{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r17 + "\") is not an Object.")
		throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
	}
	r0 = {}
	r15 = Scope[779][2]
	r14 = Scope[779][2]["isProxy"]
	if (!Scope[779][2]["isProxy"](a0))
	{
		r14 = Array.from(Object[<invalid-map:4f746567](a0))
		r15 = r14["length"]
		r18 = Object[<invalid-map:4f746567](a0)
		r17 = GetIterator(r18)
		r16 = r17["next"]
		while (true)
		{
			r18 = r16()
			if (r18["done"]) break
			r14[r15] = r18["value"]
			r15++
			r15 = r15
		}
		r9 = r14
		r15 = GetIterator(r9)
		r14 = r15["next"]
		r16 = false
		ACCU = null
		r19 = null
		r20 = <context>
		try
		{
			while (true)
			{
				r16 = true
				r21 = r14()
				if (r21["done"]) break
				r21 = r21["value"]
				r16 = false
				r2 = r21
				r11 = r2
				r22 = r2
				r23 = a1
				r24 = a2
				r12 = Scope[783][3](r22, r23, r24)
				r22 = a0[r2]
				r23 = a1
				r24 = a2
				r13 = Scope[783][2](r22, r23, r24)
				ACCU = r13
				r0[r12] = r13
			}
			ACCU = -1
			r18 = -1
			r17 = -1
		}
		catch
		{
			r18 = ACCU
			r17 = 0
			r19 = null
		}
		if (!r16)
		{
			r21 = <context>
			try
			{
				if (!r15["return"] == undefined)
				{
					r22 = r15["return"]
					ACCU = r22()
				}
				catch {}
			}
		}
		if (r17 === 0)
		{
			ACCU = r19
			throw r18
		}
		return r0
	}
	r1 = <invalid-map:6c666552["ownKeys"](a0)
	r15 = GetIterator(r1)
	r14 = r15["next"]
	r16 = false
	ACCU = null
	r19 = null
	r20 = <context>
	try
	{
		while (true)
		{
			r16 = true
			r21 = r14()
			if (r21["done"]) break
			r21 = r21["value"]
			r16 = false
			r3 = r21
			r5 = r3
			r6 = <invalid-map:6c666552["getOwnPropertyDescriptor"](a0, r3)
			if (<invalid-map:6c666552["getOwnPropertyDescriptor"](a0, r3) == null) continue
			if (!r6["enumerable"]) continue
			r22 = r5
			r23 = a1
			r24 = a2
			r7 = Scope[783][3](r22, r23, r24)
			r22 = a0[r5]
			r23 = a1
			r24 = a2
			r8 = Scope[783][2](r22, r23, r24)
			ACCU = r8
			r0[r7] = r8
		}
		ACCU = -1
		r18 = -1
		r17 = -1
	}
	catch
	{
		r18 = ACCU
		r17 = 0
		r19 = null
	}
	if (!r16)
	{
		r21 = <context>
		try
		{
			if (!r15["return"] == undefined)
			{
				r22 = r15["return"]
				ACCU = r22()
			}
			catch {}
		}
	}
	if (r17 === 0)
	{
		ACCU = r19
		throw r18
	}
	return r0
}
function func_unknown_1148467(a0)
{
	r0 = Scope[779]
	Scope[784][2] = a0
	return func_unknown_1148477
}
function func_unknown_1148477(a0, a1, a2, a3)
{
	r6 = Scope[779][4]["util"]["Type"](a0)
	if (!r6 === "Object")
	{
		{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
		r9 = String(a2)
		r9 = (r9 + " (")
		r9 = (r9 + String(Scope[779][4]["util"]["Stringify"](a0)))
		{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r9 + ") is not iterable.")
		throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
	}
	ACCU = typeof(a3) == "function"
	if (typeof(a3) == "function")
	{
		ACCU = a3()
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
			ACCU = a0[Symbol[<invalid-map:72657469]]
		}
		r0 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			r6 = r0[<invalid-map:6c6c6163]
			ACCU = r6(a0)
		}
	}
	r1 = ACCU
	r2 = []
	r3 = 0
	if (r1 == undefined)
		|| (!typeof(r1["next"]) == "function")
	{
		{"header": <uninitialized_value, "message": <uninitialized_value}["header"] = a1
		r9 = String(a2)
		{"header": <uninitialized_value, "message": <uninitialized_value}["message"] = (r9 + " is not iterable.")
		throw Scope[779][4]["errors"]["exception"]({"header": <uninitialized_value, "message": <uninitialized_value})
	}
	while (true)
	{
		r6 = r1["next"]
		r6 = r6()
		r4 = r6["done"]
		r5 = r6["value"]
		if (r4)
		{
			break
		}
		r6 = r2[<invalid-map:68737570]
		r11 = String(a2)
		r11 = (r11 + "[")
		r12 = Number(r3)
		Number(r3)++
		r3 = Number(r3)
		r11 = (r11 + String(r12))
		r11 = (r11 + "]")
		r9 = r5
		r10 = a1
		r8 = Scope[784][2](r9, r10, r11)
		ACCU = r6(r8)
	}
	return r2
}
function func_unknown_1148290(a0)
{
	r0 = Scope[779][4]["util"]["Type"](a0)
	CASE_1 = r0 === "Object"
	CASE_2 = r0 === "String"
	switch ()
	case r0 === "Symbol":
	{
		r0 = "Symbol("
		r0 = (r0 + String(a0[<invalid-map:63736564]))
		return (r0 + ")")
	}
	case CASE_1:
	{
		return Scope[779][3](a0)
	}
	case CASE_2:
	{
		r0 = "\""
		r0 = (r0 + String(a0))
		return (r0 + "\"")
	}
	default:
	{}
	return String(a0)
}
function func_unknown_1148210(a0)
{
	r3 = <invalid-map:6874614d[<invalid-map:736261](a0)
	r0 = <invalid-map:6874614d["floor"](r3)
	ACCU = a0 < 0
	if (a0 < 0)
	{
		ACCU = (r0 * -1)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_1147259(a0, a1, a2, a3)
{
	r0 = undefined
	r1 = undefined
	if (a1 === 64)
	{
		r0 = (<invalid-map:6874614d[<invalid-map:776f70](2, 53) - 1)
		if (a2 === "unsigned")
		{
			r1 = 0
		}
		else
		{
			r1 = (<invalid-map:6874614d[<invalid-map:776f70](-2, 53) + 1)
		}
	}
	else
	{
		if (a2 === "unsigned")
		{
			r1 = 0
			r0 = (<invalid-map:6874614d[<invalid-map:776f70](2, a1) - 1)
		}
		else
		{
			r1 = (<invalid-map:6874614d[<invalid-map:776f70](-2, a1) - 1)
			r6 = (a1 - 1)
			r0 = (<invalid-map:6874614d[<invalid-map:776f70](2, r6) - 1)
		}
	}
	r2 = Number(a0)
	if (r2 === 0)
	{
		r2 = 0
	}
	ACCU = a3 == null
	if (a3 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a3["enforceRange"]
	}
	r3 = ACCU
	if (r3 === true)
	{
		if (Number[<invalid-map:614e7369](r2))
			|| (r2 === Number[<invalid-map:49534f50])
			|| (r2 === Number[<invalid-map:4147454e])
		{
			r6 = "Could not convert"
			r6 = (r6 + String(Scope[779][4]["util"]["Stringify"](a0)))
			{"header": "Integer conversion", "message": <uninitialized_value}["message"] = (r6 + " to an integer.")
			throw Scope[779][4]["errors"]["exception"]({"header": "Integer conversion", "message": <uninitialized_value})
		}
		r2 = Scope[779][4]["util"]["IntegerPart"](r2)
		if (r2 < r1)
			|| (r2 > r0)
		{
			r6 = "Value must be between"
			r6 = (r6 + String(r1))
			r6 = (r6 + "-")
			r6 = (r6 + String(r0))
			r6 = (r6 + ", got")
			r6 = (r6 + String(r2))
			{"header": "Integer conversion", "message": <uninitialized_value}["message"] = (r6 + ".")
			throw Scope[779][4]["errors"]["exception"]({"header": "Integer conversion", "message": <uninitialized_value})
		}
		return r2
	}
	if (!Number[<invalid-map:614e7369](r2))
	ACCU = a3 == null
	if (a3 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a3["clamp"]
	}
	r3 = ACCU
	ACCU = r3 === true
		&& (r3 === true)
	{
		r5 = <invalid-map:6874614d[<invalid-map:78616d](r2, r1)
		r2 = <invalid-map:6874614d[<invalid-map:6e696d](r5, r0)
		r3 = (<invalid-map:6874614d["floor"](r2) % 2)
		if (r3 === 0)
		{
			r2 = <invalid-map:6874614d["floor"](r2)
		}
		else
		{
			r2 = <invalid-map:6874614d["ceil"](r2)
		}
		ACCU = r2
	}
	else
	{
		if (Number[<invalid-map:614e7369](r2))
			|| (r2 === 0)
			&& (Object[heap object (INTERNALIZED_TWO_BYTE_STRING_TYPE)](0, r2))
			|| (r2 === Number[<invalid-map:49534f50])
		ACCU = r2 === Number[<invalid-map:4147454e]
			|| (r2 === Number[<invalid-map:4147454e])
		{
			ACCU = 0
		}
		else
		{
			r2 = Scope[779][4]["util"]["IntegerPart"](r2)
			r2 = (r2 % <invalid-map:6874614d[<invalid-map:776f70](2, a1))
			if (a2 === "signed")
				&& (r2 >= (<invalid-map:6874614d[<invalid-map:776f70](2, a1) - 1))
			{
				ACCU = (r2 - <invalid-map:6874614d[<invalid-map:776f70](2, a1))
			}
			else
			{
				ACCU = r2
			}
		}
	}
	return ACCU
}
function func_unknown_1147223()
{
	return undefined
}
function func_unknown_1146935(a0)
{
	r0 = typeof(a0)
	switch ()
	case r0 === "undefined":
	{
		return "Undefined"
	}
	case r0 === "boolean":
	{
		return "Boolean"
	}
	case r0 === "string":
	{
		return "String"
	}
	case r0 === "symbol":
	{
		return "Symbol"
	}
	case r0 === "number":
	{
		return "Number"
	}
	case r0 === "bigint":
	{
		return "BigInt"
	}
	case r0 === "function":
	case r0 === "object":
	{
		ACCU = a0
		if (a0 == null)
		{
			ACCU = "Null"
		}
		else
		{
			ACCU = "Object"
		}
		return ACCU
	}
	default:
	{}
	return undefined
}
function func_unknown_1146834()
{
	throw Scope[779][4]["errors"]["exception"]({"header": "TypeError", "message": "Illegal constructor"})
}
function func_unknown_1146663(a0, a1, a2)
{
	r0 = a0["length"]
	r1 = a1
	r2 = a2
	if (r0 < a1)
	{
		r6 = String(r1)
		r6 = (r6 + " argument")
		ACCU = r1 === 1
		if (!r1 === 1)
		{
			ACCU = "s"
		}
		else
		{
			ACCU = ""
		}
		r6 = (r6 + String(ACCU))
		r6 = (r6 + " required, but")
		ACCU = r0
		if (r0)
		{
			ACCU = " only"
		}
		else
		{
			ACCU = ""
		}
		r6 = (r6 + String(ACCU))
		r6 = (r6 + "")
		r6 = (r6 + String(r0))
		{"message": <uninitialized_value, "header": <uninitialized_value}["message"] = (r6 + " found.")
		{"message": <uninitialized_value, "header": <uninitialized_value}["header"] = r2
		throw Scope[779][4]["errors"]["exception"]({"message": <uninitialized_value, "header": <uninitialized_value})
	}
	return undefined
}
