function func_unknown_1165519()
{
	r0 = this["baseUrl"]
	ACCU = this["baseUrl"] == null
	if (this["baseUrl"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0[<undefined]
	}
	return ACCU
}
function func_unknown_1165495()
{
	return Scope[768][7]()
}
function func_unknown_1165450()
{
	r2 = "policyContainer"
	r3 = Scope[768][25]()
	r1 = this
	ACCU = Scope[1][7](r1, r2, r3)
	return undefined
}
function func_unknown_1164396(a0)
{
	if (this["_inflateStream"])
	{
		r1 = this["_inflateStream"]
		r0 = r1["end"]
		ACCU = r0()
		this["_inflateStream"] = null
		ACCU = null
	}
	ACCU = a0()
	return undefined
}
function func_unknown_1164041(a0, a1, a2)
{
	r0 = Scope[768]
	Scope[770][2] = this
	if (!Scope[770][2]["_inflateStream"])
	{
		r1 = a0["length"]
		if (r1 === 0)
		{
			ACCU = a2()
			return undefined
		}
		r2 = (a0[0] & 15)
		ACCU = r2 === 8
		if (r2 === 8)
		{
			r4 = Scope[1][10](Scope[770][2], Scope[768][2])
			ACCU = Scope[768][3]["createInflate"](r4)
		}
		else
		{
			r4 = Scope[1][10](Scope[770][2], Scope[768][2])
			ACCU = Scope[768][3]["createInflateRaw"](r4)
		}
		Scope[770][2]["_inflateStream"] = ACCU
		r3 = "data"
		r4 = Scope[770][2][<invalid-map:68737570]["bind"](Scope[770][2])
		ACCU = Scope[770][2]["_inflateStream"]["on"](r3, r4)
		r3 = "end"
		ACCU = Scope[770][2]["_inflateStream"]["on"](r3, func_unknown_1164281)
		r3 = "error"
		ACCU = Scope[770][2]["_inflateStream"]["on"](r3, func_unknown_1164333)
	}
	r3 = a0
	r4 = a1
	r5 = a2
	ACCU = Scope[770][2]["_inflateStream"][<undefined](r3, r4, r5)
	return undefined
}
function func_unknown_1164333(a0)
{
	return Scope[770][2]["destroy"](a0)
}
function func_unknown_1164281()
{
	return Scope[770][2][<invalid-map:68737570](null)
}
function func_unknown_1163991(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = r0
	r4 = r7
	if (!r6)
	{
		ACCU = r5
		r4 = new r4(r0)
	}
	ACCU = this
	this = r4
	ACCU = Scope[1][11](this, Scope[768][2])
	r4 = this
	r6 = a0
	ACCU = Scope[1][12](r4, Scope[768][2], r6)
	return this
}
function func_unknown_1154251(a0)
{
	return Scope[769][2][<invalid-map:6c636e69](a0)
}
function func_unknown_1165334(a0)
{
	r0 = a0["length"]
	ACCU = r0 === 0
	if (r0 === 0)
	{
		ACCU = ""
	}
	else
	{
		r0 = a0[0]
		if (r0 === 239)
		{
			r0 = a0[1]
			if (r0 === 187)
			{
				r0 = a0[2]
				if (r0 === 191)
				{
					r0 = a0[<invalid-map:61627573]
					a0 = r0(3)
				}
			}
		}
		ACCU = Scope[768][44]["decode"](a0)
	}
	return ACCU
}
function func_unknown_1165242(a0, a1)
{
	r1 = a1["get"]
	ACCU = r1(a0, true)
	r0 = r1(a0, true)
	if (r1(a0, true) == null)
	{
		ACCU = null
	}
	else
	{
		ACCU = Scope[768][42](r0)
	}
	return ACCU
}
function func_unknown_1164905(a0)
{
	r0 = a0
	r1 = {"position": 0}
	r2 = []
	r3 = ""
	while (true)
	{
		r4 = r1["position"]
		if (!r4 < r0["length"]) break
		r7 = r0
		r8 = r1
		r4 = r3
		r3 = (r3 + Scope[768][8](func_unknown_1164987, r7, r8))
		r4 = r1["position"]
		if (r4 < r0["length"])
		{
			r4 = r0[<invalid-map:72616863]
			r6 = r1["position"]
			r4 = r4(r6)
			if (r4 === 34)
			{
				r4 = r3
				r3 = (r3 + Scope[768][9](r0, r1))
				r4 = r1["position"]
				if (r4 < r0["length"])
				{
					continue
				}
			}
			else
			{
				r5 = r0[<invalid-map:72616863]
				r7 = r1["position"]
				r5 = r5(r7)
				r5 = r5 === 44
				ACCU = Scope[768][14](r5)
				r1["position"]++
				r1["position"] = r1["position"]
			}
		}
		r5 = r3
		r3 = Scope[768][10](r5, true, true, func_unknown_1165184)
		r4 = r2[<invalid-map:68737570]
		ACCU = r4(r3)
		r3 = ""
	}
	return r2
}
function func_unknown_1165184(a0)
{
	ACCU = a0 === 9
	if (!a0 === 9)
	{
		ACCU = a0 === 32
	}
	return ACCU
}
function func_unknown_1164987(a0)
{
	ACCU = !(a0 === "\"")
	if (!(a0 === "\""))
	{
		ACCU = !(a0 === ",")
	}
	return ACCU
}
function func_unknown_1164539(a0)
{
	r0 = null
	r1 = null
	r2 = null
	r9 = "content-type"
	r3 = Scope[768][43](r9, a0)
	if (Scope[768][43](r9, a0) == null)
	{
		return "failure"
	}
	r9 = GetIterator(r3)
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
			r4 = r15
			r6 = r4
			r7 = Scope[768][11](r4)
			if (r7 === "failure") continue
			r15 = r7["essence"]
			if (r15 === "*/*") continue
			r2 = r7
			r15 = r2["essence"]
			ACCU = r15 === r1
			if (!r15 === r1)
			{
				r0 = null
				r16 = r2["parameters"]
				r15 = r16["has"]
				r17 = <undefined
				if (r15(r17))
				{
					r16 = r2["parameters"]
					r15 = r16["get"]
					r17 = <undefined
					r0 = r15(r17)
					r1 = r2["essence"]
					continue
					r16 = r2["parameters"]
					r15 = r16["has"]
					r17 = <undefined
					if (!!(r15(r17))) continue
					if (!!(r0 === null)) continue
					r16 = r2["parameters"]
					r15 = r16["set"]
					r17 = <undefined
					ACCU = r15(r17, r0)
				}
				r12 = -1
				r11 = -1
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
	ACCU = r2
	if (!r2 == undefined)
	{
		ACCU = "failure"
	}
	return ACCU
}
function func_unknown_1164507(a0)
{
	ACCU = Scope[768][41]
	return new Scope[768][41](Scope[768][41])
}
function func_unknown_1163871(a0, a1, a2)
{
	r0 = "bytes"
	r3 = String(a0)
	r1 = r0
	r0 = (r0 + Scope[768][37](r3))
	r1 = r0
	r0 = (r0 + "-")
	r3 = String(a1)
	r1 = r0
	r0 = (r0 + Scope[768][37](r3))
	r1 = r0
	r0 = (r0 + "/")
	r3 = String(a2)
	ACCU = (r0 + Scope[768][37](r3))
	r1 = r0
	r0 = (r0 + Scope[768][37](r3))
	return ACCU
}
function func_unknown_1163212(a0, a1)
{
	r0 = a0
	r6 = r0[<invalid-map:72617473]
	r8 = "bytes"
	if (!r6(r8))
	{
		return "failure"
	}
	if (a1)
	{
		r8 = r0
		ACCU = Scope[768][8](func_unknown_1163301, r8, {"position": 5})
	}
	r6 = r0[<invalid-map:72616863]
	r6 = r6({"position": 5}["position"])
	if (!r6 === 61)
	{
		return "failure"
	}
	{"position": 5}["position"]++
	{"position": 5}["position"] = {"position": 5}["position"]
	if (a1)
	{
		r8 = r0
		ACCU = Scope[768][8](func_unknown_1163395, r8, {"position": 5})
	}
	r8 = r0
	r2 = Scope[768][8](func_unknown_1163435, r8, {"position": 5})
	ACCU = r2["length"]
	if (r2["length"])
	{
		ACCU = Number(r2)
	}
	else
	{
		ACCU = null
	}
	r3 = ACCU
	if (a1)
	{
		r8 = r0
		ACCU = Scope[768][8](func_unknown_1163532, r8, {"position": 5})
	}
	r6 = r0[<invalid-map:72616863]
	r6 = r6({"position": 5}["position"])
	if (!r6 === 45)
	{
		return "failure"
	}
	{"position": 5}["position"]++
	{"position": 5}["position"] = {"position": 5}["position"]
	if (a1)
	{
		r8 = r0
		ACCU = Scope[768][8](func_unknown_1163626, r8, {"position": 5})
	}
	r8 = r0
	r4 = Scope[768][8](func_unknown_1163666, r8, {"position": 5})
	ACCU = r4["length"]
	if (r4["length"])
	{
		ACCU = Number(r4)
	}
	else
	{
		ACCU = null
	}
	r5 = ACCU
	if ({"position": 5}["position"] < r0["length"])
		|| (r5 == null)
		&& (r3 == null)
	ACCU = r3 > r5
		|| (r3 > r5)
	{
		ACCU = "failure"
	}
	else
	{
		{"rangeStartValue": <uninitialized_value, "rangeEndValue": <uninitialized_value}["rangeStartValue"] = r3
		{"rangeStartValue": <uninitialized_value, "rangeEndValue": <uninitialized_value}["rangeEndValue"] = r5
		ACCU = {"rangeStartValue": <uninitialized_value, "rangeEndValue": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_1163666(a0)
{
	r1 = a0[<invalid-map:72616863]
	r0 = r1(0)
	ACCU = r0 >= 48
	if (r0 >= 48)
	{
		ACCU = r0 <= 57
	}
	return ACCU
}
function func_unknown_1163626(a0)
{
	ACCU = a0 === "\x09"
	if (!a0 === "\x09")
	{
		ACCU = a0 === ""
	}
	return ACCU
}
function func_unknown_1163532(a0)
{
	ACCU = a0 === "\x09"
	if (!a0 === "\x09")
	{
		ACCU = a0 === ""
	}
	return ACCU
}
function func_unknown_1163435(a0)
{
	r1 = a0[<invalid-map:72616863]
	r0 = r1(0)
	ACCU = r0 >= 48
	if (r0 >= 48)
	{
		ACCU = r0 <= 57
	}
	return ACCU
}
function func_unknown_1163395(a0)
{
	ACCU = a0 === "\x09"
	if (!a0 === "\x09")
	{
		ACCU = a0 === ""
	}
	return ACCU
}
function func_unknown_1163301(a0)
{
	ACCU = a0 === "\x09"
	if (!a0 === "\x09")
	{
		ACCU = a0 === ""
	}
	return ACCU
}
function func_unknown_1163127(a0)
{
	r2 = "protocol"
	r2 = r2 in a0
	ACCU = Scope[768][14](r2)
	r0 = a0["protocol"]
	ACCU = r0 === "http:"
	if (!r0 === "http:")
	{
		ACCU = r0 === "https:"
	}
	return ACCU
}
function func_unknown_1162991(a0)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		r0 = a0[5]
		ACCU = r0 === ":"
		if (r0 === ":")
		{
			r0 = a0[0]
			if (r0 === "h")
			{
				r0 = a0[1]
				if (r0 === "t")
				{
					r0 = a0[2]
					if (r0 === "t")
					{
						r0 = a0[3]
						if (r0 === "p")
						{
							r0 = a0[4]
							ACCU = r0 === "s"
						}
					}
				}
			}
		}
	}
	if (!ACCU)
	{
		r0 = a0["protocol"]
		ACCU = r0 === "https:"
	}
	return ACCU
}
function func_unknown_1162893(a0)
{
	r2 = "protocol"
	r2 = r2 in a0
	ACCU = Scope[768][14](r2)
	r0 = a0["protocol"]
	ACCU = r0 === "about:"
	if (!r0 === "about:")
	{
		ACCU = r0 === "blob:"
		if (!r0 === "blob:")
		{
			ACCU = r0 === "data:"
		}
	}
	return ACCU
}
async function func_unknown_1162691(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = []
		r2 = 0
		while (true)
		{
			r6 = a0["read"]
			r7 = r6()
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
			r3 = r6["done"]
			r4 = r6["value"]
			if (r3)
			{
				r7 = Buffer[<invalid-map:636e6f63](r1, r2)
				r6 = r0
				return r7
			}
			if (!Scope[768][15](r4))
			{
				r7 = "Received non-Uint8Array chunk"
				ACCU = TypeError
				throw new TypeError(r7)
			}
			r6 = r1[<invalid-map:68737570]
			ACCU = r6(r4)
			r6 = r2
			r2 = (r2 + r4["length"])
		}
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_1162646(a0)
{
	r1 = !(Scope[768][36][<invalid-map:74736574](a0))
	ACCU = Scope[768][14](r1)
	return a0
}
function func_unknown_1162415(a0)
{
	r1 = <context>
	try
	{
		r2 = a0[<undefined]
		ACCU = r2()
		r0 = a0["byobRequest"]
		if (!a0["byobRequest"] == null)
		{
			r2 = r0["respond"]
			ACCU = r2(0)
		}
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[768]
		r5 = "Controller is already closed"
		if (!Scope[771][2]["message"][<invalid-map:6c636e69](r5))
		{
			r5 = "ReadableStream is already closed"
			if (!Scope[771][2]["message"][<invalid-map:6c636e69](r5))
			{
				throw Scope[771][2]
			}
		}
		ACCU = Scope[768]
	}
	return undefined
}
function func_unknown_1162297(a0)
{
	ACCU = a0 instanceof <undefined
	if (!a0 instanceof <undefined)
	{
		ACCU = a0[Symbol[<invalid-map:74536f74]] === <undefined
		if (a0[Symbol[<invalid-map:74536f74]] === <undefined)
		{
			ACCU = typeof(a0["tee"]) == "function"
		}
	}
	return ACCU
}
async function func_unknown_1162164(a0, a1, a2)
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r1 = a1
		r2 = a2
		ACCU = undefined
		r3 = undefined
		r5 = <context>
		try
		{
			r7 = a0["stream"]
			r6 = r7["getReader"]
			ACCU = r6()
			r3 = r6()
		}
		catch
		{
			r6 = ACCU
			ACCU = null
			r6 = Scope[768]
			ACCU = r2(Scope[772][2])
			r8 = undefined
			r7 = r0
			ACCU = r8
			return r8
		}
		r5 = <context>
		try
		{
			r8 = Scope[768][38](r3)
			r7 = r0
			r6 = r1
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			ACCU = r8 === 0
			if (!r8 === 0)
			{
				throw r7
				ACCU = r6(r7)
			}
		}
		catch
		{
			r6 = ACCU
			ACCU = null
			r6 = Scope[768]
			ACCU = r2(Scope[773][2])
			ACCU = Scope[768]
		}
		r6 = undefined
		r5 = r0
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_1161271(a0, a1, a2, a3, a4)
{
	r4 = Scope[768]
	Scope[774][2] = null
	Scope[774][3] = null
	Scope[774][2] = a0
	Scope[774][3] = a1
	r0 = a2
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a3
	}
	r1 = ACCU
	ACCU = a4
	if (a4 == undefined)
	{
		ACCU = 1
	}
	else
	{
		ACCU = a4
	}
	r2 = ACCU
	r5 = Scope[774]
	Scope[775][2] = null
	r8 = r0
	r9 = r1
	r10 = r2
	Scope[775][2] = Scope[768][35](Scope[774][2], r8, r9, r10)
	{"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}["value"] = func_unknown_1161378
	{"keys": <uninitialized_value, <invalid-map:756c6176: <uninitialized_value, <invalid-map:72746e65: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value}["keys"] = {"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}
	{"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}["value"] = func_unknown_1161490
	{"keys": <uninitialized_value, <invalid-map:756c6176: <uninitialized_value, <invalid-map:72746e65: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value}[<invalid-map:756c6176] = {"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}
	{"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}["value"] = func_unknown_1161605
	{"keys": <uninitialized_value, <invalid-map:756c6176: <uninitialized_value, <invalid-map:72746e65: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value}[<invalid-map:72746e65] = {"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}
	{"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}["value"] = func_unknown_1161724
	{"keys": <uninitialized_value, <invalid-map:756c6176: <uninitialized_value, <invalid-map:72746e65: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value}[<invalid-map:45726f66] = {"writable": <true, "enumerable": <true, "configurable": <true, "value": <uninitialized_value}
	r9 = { ...{"keys": <uninitialized_value, <invalid-map:756c6176: <uninitialized_value, <invalid-map:72746e65: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value} }
	r10 = ToName(Symbol[<invalid-map:72657469])
	{"writable": <true, "enumerable": <false, "configurable": <true, "value": <uninitialized_value}["value"] = {"keys": <uninitialized_value, <invalid-map:756c6176: <uninitialized_value, <invalid-map:72746e65: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value}[<invalid-map:72746e65]["value"]
	r9[r10] = {"writable": <true, "enumerable": <false, "configurable": <true, "value": <uninitialized_value}
	return Object[<invalid-map:69666564](Scope[774][3]["prototype"], r9)
}
function func_unknown_1161724(a0, a1)
{
	r3 = unmapped(a0)
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = globalThis
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = Scope[768][16]["brandCheck"](this, Scope[774][3])
	r11 = 1
	r12 = String(Scope[774][2])
	r12 = (r12 + ".forEach")
	r10 = r3
	ACCU = Scope[768][16]["argumentLengthCheck"](r10, 1, r12)
	if (!typeof(r0) == "function")
	{
		r9 = "Failed to execute 'forEach' on '"
		r9 = (r9 + String(Scope[774][2]))
		r9 = (r9 + "': parameter 1 is not of type 'Function'.")
		ACCU = TypeError
		throw new TypeError(r9)
	}
	r10 = "key+value"
	r10 = Scope[775][2](this, r10)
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
			r2 = r15
			r16 = 0
			r6 = r15[0]
			r16 = 1
			r7 = r15[1]
			r15 = r0[<invalid-map:6c6c6163]
			r16 = r0
			r17 = r1
			r18 = r7
			r19 = r6
			r20 = this
			ACCU = r15(r17, r18, r19, r20)
		}
		ACCU = -1
		r12 = -1
		r11 = -1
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
	return undefined
}
function func_unknown_1161605()
{
	ACCU = Scope[768][16]["brandCheck"](this, Scope[774][3])
	r2 = "key+value"
	return Scope[775][2](this, r2)
}
function func_unknown_1161490()
{
	ACCU = Scope[768][16]["brandCheck"](this, Scope[774][3])
	r2 = "value"
	return Scope[775][2](this, r2)
}
function func_unknown_1161378()
{
	ACCU = Scope[768][16]["brandCheck"](this, Scope[774][3])
	r2 = "key"
	return Scope[775][2](this, r2)
}
function func_unknown_1160363(a0, a1, a2, a3)
{
	Scope[776][2] = null
	Scope[776][3] = null
	Scope[776][4] = null
	Scope[776][5] = null
	Scope[776][2] = a0
	Scope[776][3] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a2
	}
	Scope[776][4] = ACCU
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = 1
	}
	else
	{
		ACCU = a3
	}
	Scope[776][5] = ACCU
	r1 = Scope[776]
	Scope[777][5] = null
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_1160411, null, func_unknown_1160503)
	Scope[777][5] = func_unknown_1160411
	Scope[777][2] = new WeakMap(Scope[768])
	Scope[777][3] = new WeakMap(Scope[768])
	Scope[777][4] = new WeakMap(Scope[768])
	delete Scope[777][5]["prototype"]["constructor"]
	ACCU = Object["setPrototypeOf"](Scope[777][5]["prototype"], Scope[768][34])
	r6 = ToName(Symbol[<invalid-map:74536f74])
	r8 = String(Scope[776][2])
	{"writable": <false, "enumerable": <false, "configurable": <true, "value": <uninitialized_value}["value"] = (r8 + " Iterator")
	{}[r6] = {"writable": <false, "enumerable": <false, "configurable": <true, "value": <uninitialized_value}
	r6 = "next"
	{}[r6] = {"writable": <true, "enumerable": <true, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](Scope[777][5]["prototype"], {})
	return func_unknown_1161230
}
function func_unknown_1161230(a0, a1)
{
	ACCU = Scope[777][5]
	r1 = a0
	r2 = a1
	return new Scope[777][5](r1, r2)
}
function func_unknown_1160503()
{
	if (!typeof(this) == "object")
		|| (this == null)
		|| (!Scope[1][9](Scope[777][2], this))
	{
		r7 = "'next' called on an object that does not implement interface"
		r7 = (r7 + String(Scope[776][2]))
		r7 = (r7 + " Iterator.")
		ACCU = TypeError
		throw new TypeError(r7)
	}
	r0 = Scope[1][10](this, Scope[777][4])
	r6 = Scope[1][10](this, Scope[777][2])
	r1 = r6[Scope[776][3]]
	r2 = r1["length"]
	if (r0 >= r2)
	{
		{"value": <uninitialized_value, "done": <true}["value"] = undefined
		return {"value": <uninitialized_value, "done": <true}
	}
	r6 = r1[r0]
	if (!r1[r0] == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r6)
	}
	r7 = ToName(Scope[776][4])
	r3 = r6[ToName(Scope[776][4])]
	r7 = ToName(Scope[776][5])
	r4 = r6[ToName(Scope[776][5])]
	r9 = (r0 + 1)
	r7 = this
	ACCU = Scope[1][12](r7, Scope[777][4], r9)
	r5 = undefined
	r6 = Scope[1][10](this, Scope[777][3])
	switch ()
	case r6 === "key":
	{
		r5 = r3
		ACCU = r5
		break
	}
	case r6 === "value":
	{
		r5 = r4
		ACCU = r5
		break
	}
	case r6 === "key+value":
	{
		[0, 0][0] = r3
		[0, 0][1] = r4
		r5 = [0, 0]
		ACCU = [0, 0]
	}
	default:
	{}
	{"value": <uninitialized_value, "done": <false}["value"] = r5
	return {"value": <uninitialized_value, "done": <false}
}
function func_unknown_1160411(a0, a1)
{
	ACCU = Scope[1][11](this, Scope[777][2])
	ACCU = Scope[1][11](this, Scope[777][3])
	ACCU = Scope[1][11](this, Scope[777][4])
	r1 = this
	r3 = a0
	ACCU = Scope[1][12](r1, Scope[777][2], r3)
	r1 = this
	r3 = a1
	ACCU = Scope[1][12](r1, Scope[777][3], r3)
	r1 = this
	ACCU = Scope[1][12](r1, Scope[777][4], 0)
	return undefined
}
function func_unknown_1160146(a0)
{
	r0 = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	if (<invalid-map:4e4f534a[<invalid-map:69727473](a0) == undefined)
	{
		r2 = "Value is not JSON serializable"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r2 = typeof(r0) == "string"
	ACCU = Scope[768][14](r2)
	return r0
}
function func_unknown_1160102(a0)
{
	r1 = a0[<invalid-map:6f4c6f74]
	ACCU = Scope[768][13][r1()]
	if (!Scope[768][13][r1()] == undefined)
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_1160014(a0)
{
	r0 = a0["controller"]
	r0 = r0["state"]
	ACCU = r0 === "aborted"
	if (!r0 === "aborted")
	{
		r0 = a0["controller"]
		r0 = r0["state"]
		ACCU = r0 === "terminated"
	}
	return ACCU
}
function func_unknown_1159962(a0)
{
	r0 = a0["controller"]
	r0 = r0["state"]
	return r0 === "aborted"
}
function func_unknown_1159873()
{
	r0 = Scope[768]
	Scope[778][2] = null
	Scope[778][3] = null
	Scope[778][2] = undefined
	Scope[778][3] = undefined
	ACCU = Promise
	{"promise": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value}["promise"] = new Promise(func_unknown_1159911)
	{"promise": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value}["resolve"] = Scope[778][2]
	{"promise": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value}["reject"] = Scope[778][3]
	return {"promise": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value}
}
function func_unknown_1159911(a0, a1)
{
	ACCU = Scope[778][2]
	Scope[778][2] = a0
	ACCU = Scope[778][3]
	Scope[778][3] = a1
	return undefined
}
function func_unknown_1159743(a0, a1)
{
	r0 = a0[<undefined]
	ACCU = r0 === a1[<undefined]
	if (r0 === a1[<undefined])
	{
		r0 = a0[<undefined]
		ACCU = r0 === "null"
	}
	if (!ACCU)
	{
		r0 = a0["protocol"]
		ACCU = r0 === a1["protocol"]
		if (r0 === a1["protocol"])
		{
			r0 = a0["hostname"]
			if (r0 === a1["hostname"])
			{
				r0 = a0["port"]
				ACCU = r0 === a1["port"]
			}
		}
	}
	return ACCU
}
function func_unknown_1159727(a0)
{
	return undefined
}
function func_unknown_1159550(a0, a1)
{
	r1 = a0["length"]
	if (!r1 === a1["length"])
	{
		return false
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r1 = a0[r0]
		if (r1 === a1[r0]) continue
		r1 = a0[r0]
		if (!r1 === "+")
		r1 = a1[r0]
			|| (!r1 === "-")
		r1 = a0[r0]
			&& (r1 === "/")
		r1 = a1[r0]
			&& (r1 === "_")
		{
			continue
		}
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1159422(a0, a1)
{
	r2 = a0["length"]
	if (r2 === 1)
	{
		return a0
	}
	r0 = 0
	r1 = 0
	while (true)
	{
		if (!r1 < a0["length"]) break
		r2 = a0[r1]
		r2 = r2["algo"]
		if (!r2 === a1) continue
		r3 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		r4 = a0[r1]
		a0[r3] = a0[r1]
		ACCU = r4
		r1++
		r1 = r1
	}
	a0["length"] = r0
	return a0
}
function func_unknown_1159219(a0)
{
	r3 = a0[0]
	r0 = r3["algo"]
	r3 = r0[3]
	if (r3 === "5")
	{
		return r0
	}
	r1 = 1
	while (true)
	{
		if (!r1 < a0["length"]) break
		r2 = a0[r1]
		r3 = r2["algo"]
		r3 = r3[3]
		if (r3 === "5")
		{
			r0 = "sha512"
			break
		}
		r3 = r0[3]
		if (r3 === "3")
		{
			continue
		}
		r3 = r2["algo"]
		r3 = r3[3]
		if (!r3 === "3") continue
		r0 = "sha384"
		r1++
		r1 = r1
	}
	return r0
}
function func_unknown_1158959(a0)
{
	r0 = []
	r1 = true
	r7 = a0[<invalid-map:696c7073]
	r9 = ""
	r9 = r7(r9)
	r8 = GetIterator(r9)
	r7 = r8["next"]
	r9 = false
	ACCU = null
	r12 = null
	r13 = <context>
	try
	{
		while (true)
		{
			r9 = true
			r14 = r7()
			if (r14["done"]) break
			r14 = r14["value"]
			r9 = false
			r2 = r14
			r4 = r2
			r1 = false
			r5 = Scope[768][28]["exec"](r2)
			if (!Scope[768][28]["exec"](r2) == null)
				&& (!r5["groups"] == undefined)
			r14 = r5["groups"]
				&& (r14["algo"] == undefined)
			{
				continue
				r15 = r5["groups"]
				r15 = r15["algo"]
				r14 = r15[<invalid-map:6f4c6f74]
				r6 = r14()
				if (!Scope[768][17][<invalid-map:6c636e69](r6)) continue
				r14 = r0[<invalid-map:68737570]
				r16 = r5["groups"]
				ACCU = r14(r16)
			}
			ACCU = -1
			r11 = -1
			r10 = -1
		}
	}
	catch
	{
		r11 = ACCU
		r10 = 0
		r12 = null
	}
	if (!r9)
	{
		r14 = <context>
		try
		{
			if (!r8["return"] == undefined)
			{
				r15 = r8["return"]
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r10 === 0)
	{
		ACCU = r12
		throw r11
	}
	ACCU = r1 === true
	if (r1 === true)
	{
		ACCU = "no metadata"
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_1158512(a0, a1)
{
	if (Scope[768][18] == undefined)
	{
		return true
	}
	r0 = Scope[768][29](a1)
	if (r0 === "no metadata")
	r9 = r0["length"]
		|| (r9 === 0)
	{
		return true
	}
	r1 = Scope[768][30](r0)
	r2 = Scope[768][31](r0, r1)
	r10 = GetIterator(r2)
	r9 = r10["next"]
	r11 = false
	ACCU = null
	r14 = null
	r15 = <context>
	try
	{
		while (true)
		{
			r11 = true
			r16 = r9()
			if (r16["done"]) break
			r16 = r16["value"]
			r11 = false
			r3 = r16
			r5 = r3
			r6 = r16["algo"]
			r7 = r3["hash"]
			r18 = Scope[768][18]["createHash"](r6)
			r17 = r18["update"]
			r17 = r17(a0)
			r16 = r17["digest"]
			r18 = "base64"
			r8 = r16(r18)
			r16 = r8[(r8["length"] - 1)]
			ACCU = r16 === "="
			if (r16 === "=")
			{
				r16 = r8[(r8["length"] - 2)]
				if (r16 === "=")
				{
					r16 = r8[<invalid-map:63696c73]
					r8 = r16(0, -2)
				}
				else
				{
					r16 = r8[<invalid-map:63696c73]
					r8 = r16(0, -1)
					if (!Scope[768][32](r8, r7)) continue
					r13 = true
					r12 = 1
					break
				}
				r13 = -1
				r12 = -1
			}
		}
	}
	catch
	{
		r13 = ACCU
		r12 = 0
		r14 = null
	}
	if (!r11)
	{
		r16 = <context>
		try
		{
			if (!r10["return"] == undefined)
			{
				r17 = r10["return"]
				ACCU = r17()
			}
			catch {}
		}
	}
	switch (r12)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r14
		throw r13
	}
	case (1):
	{
		return r13
	}
	return false
}
function func_unknown_1158052(a0)
{
	if (!a0 instanceof <undefined)
	{
		return false
	}
	r1 = a0[<invalid-map:66657268]
	if (r1 === "about:blank")
	r1 = a0[<invalid-map:66657268]
		|| (r1 === "about:srcdoc")
	r1 = a0["protocol"]
		|| (r1 === "data:")
	r1 = a0["protocol"]
		|| (r1 === "file:")
	{
		return true
	}
	r2 = a0[<undefined]
	return func_unknown_1158221(r2)
}
function func_unknown_1158221(a0)
{
	if (a0 == null)
		|| (a0 === "null")
	{
		return false
	}
	ACCU = <undefined
	r0 = new <undefined(r0)
	r1 = r0["protocol"]
	ACCU = r1 === "https:"
	if (!r1 === "https:")
	{
		r1 = r0["protocol"]
		ACCU = r1 === "wss:"
		if (!r1 === "wss:")
		{
			r2 = /^127(?:\.[0-9]+){0,2}\.[0-9]+$|^\[(?:0*:)*?:?0*1\]$/
			r1 = r2[<invalid-map:74736574]
			r3 = r0["hostname"]
			if (!r1(r3))
			{
				r1 = r0["hostname"]
				if (!r1 === "localhost")
				{
					r2 = r0["hostname"]
					r1 = r2[<invalid-map:6c636e69]
					r3 = "localhost."
					if (!r1(r3))
					{
						r2 = r0["hostname"]
						r1 = r2[<invalid-map:73646e65]
						r3 = ".localhost"
						ACCU = r1(r3)
					}
				}
			}
		}
	}
	//ToBoolean
	return ACCU
}
function func_unknown_1157842(a0, a1)
{
	r1 = a0 instanceof <undefined
	ACCU = Scope[768][14](r1)
	ACCU = <undefined
	a0 = new <undefined(<undefined)
	r0 = a0["protocol"]
	if (r0 === "file:")
	r0 = a0["protocol"]
		|| (r0 === "about:")
	r0 = a0["protocol"]
	ACCU = r0 === "blank:"
		|| (r0 === "blank:")
	{
		ACCU = "no-referrer"
	}
	else
	{
		a0["username"] = ""
		a0["password"] = ""
		a0["hash"] = ""
		if (a1)
		{
			a0["pathname"] = ""
			r1 = ""
			a0[<invalid-map:72616573] = ""
			ACCU = r1
		}
		ACCU = a0
	}
	return ACCU
}
function func_unknown_1157188(a0)
{
	r0 = a0["referrerPolicy"]
	ACCU = Scope[768][14](r0)
	r1 = null
	r8 = a0[<undefined]
	if (r8 === "client")
	{
		r7 = Scope[768][7]()
		if (!Scope[768][7]())
		r8 = r7[<undefined]
			|| (r8 === "null")
		{
			return "no-referrer"
		}
		ACCU = <undefined
		r1 = new <undefined(r7)
	}
	else
	{
		r8 = a0[<undefined]
		if (r8 instanceof <undefined)
		{
			r1 = a0[<undefined]
		}
	}
	r2 = Scope[768][26](r1)
	r3 = Scope[768][26](r1, true)
	r8 = r2["toString"]
	r8 = r8()
	r8 = r8["length"]
	if (r8 > 4096)
	{
		r2 = r3
		ACCU = r2
	}
	r4 = Scope[768][33](a0, r2)
	ACCU = Scope[768][27](r2)
	if (Scope[768][27](r2))
	{
		r9 = a0["url"]
		ACCU = !(Scope[768][27](r9))
	}
	r5 = ACCU
	r8 = r0
	CASE_1 = r8 === "unsafe-url"
	CASE_2 = r8 === "same-origin"
	CASE_3 = r8 === "origin-when-cross-origin"
	CASE_4 = r8 === "strict-origin-when-cross-origin"
	CASE_5 = r8 === "strict-origin"
	CASE_6 = r8 === "no-referrer-when-downgrade"
	switch ()
	case r0 === <undefined:
	{
		ACCU = r3
		if (!r3 == undefined)
		{
			ACCU = Scope[768][26](r1, true)
		}
		return ACCU
	}
	case CASE_1:
	{
		return r2
	}
	case CASE_2:
	{
		ACCU = r4
		if (r4)
		{
			ACCU = r3
		}
		else
		{
			ACCU = "no-referrer"
		}
		return ACCU
	}
	case CASE_3:
	{
		ACCU = r4
		if (r4)
		{
			ACCU = r2
		}
		else
		{
			ACCU = r3
		}
		return ACCU
	}
	case CASE_4:
	{
		r6 = Scope[768][22](a0)
		ACCU = Scope[768][33](r2, r6)
		if (Scope[768][33](r2, r6))
		{
			ACCU = r2
		}
		else
		{
			if (Scope[768][27](r2))
			ACCU = Scope[768][27](r6)
				&& (!Scope[768][27](r6))
			{
				ACCU = "no-referrer"
			}
			else
			{
				ACCU = r3
			}
		}
		return ACCU
	}
	case CASE_5:
	case CASE_6:
	default:
	{}
	ACCU = r5
	if (r5)
	{
		ACCU = "no-referrer"
	}
	else
	{
		ACCU = r3
	}
	return ACCU
}
function func_unknown_1157133(a0)
{
	{"referrerPolicy": <uninitialized_value}["referrerPolicy"] = a0["referrerPolicy"]
	return {"referrerPolicy": <uninitialized_value}
}
function func_unknown_1157063()
{
	return {"referrerPolicy": "strict-origin-when-cross-origin"}
}
function func_unknown_1156771(a0)
{
	ACCU = a0["startTime"]
	if (!a0["startTime"] == undefined)
	{
		ACCU = 0
	}
	{"startTime": <uninitialized_value, "redirectStartTime": 0, "redirectEndTime": 0, "postRedirectStartTime": <uninitialized_value, "finalServiceWorkerStartTime": 0, "finalNetworkResponseStartTime": 0, "finalNetworkRequestStartTime": 0, "endTime": 0, "encodedBodySize": 0, "decodedBodySize": 0, "finalConnectionTimingInfo": null}["startTime"] = ACCU
	ACCU = a0["startTime"]
	if (!a0["startTime"] == undefined)
	{
		ACCU = 0
	}
	{"startTime": <uninitialized_value, "redirectStartTime": 0, "redirectEndTime": 0, "postRedirectStartTime": <uninitialized_value, "finalServiceWorkerStartTime": 0, "finalNetworkResponseStartTime": 0, "finalNetworkRequestStartTime": 0, "endTime": 0, "encodedBodySize": 0, "decodedBodySize": 0, "finalConnectionTimingInfo": null}["postRedirectStartTime"] = ACCU
	return {"startTime": <uninitialized_value, "redirectStartTime": 0, "redirectEndTime": 0, "postRedirectStartTime": <uninitialized_value, "finalServiceWorkerStartTime": 0, "finalNetworkResponseStartTime": 0, "finalNetworkRequestStartTime": 0, "endTime": 0, "encodedBodySize": 0, "decodedBodySize": 0, "finalConnectionTimingInfo": null}
}
function func_unknown_1156739(a0)
{
	r1 = Scope[768][12][<invalid-map:776f6e]()
	return Scope[768][24](r1)
}
function func_unknown_1156207(a0, a1, a2)
{
	if (a0 == null)
		|| (!a0["startTime"])
	r0 = a0["startTime"]
	ACCU = r0 < a1
		|| (r0 < a1)
	{
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["domainLookupStartTime"] = a1
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["domainLookupEndTime"] = a1
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["connectionStartTime"] = a1
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["connectionEndTime"] = a1
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["secureConnectionStartTime"] = a1
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["ALPNNegotiatedProtocol"]
		}
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["ALPNNegotiatedProtocol"] = ACCU
		ACCU = {"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}
	}
	else
	{
		r2 = a0["domainLookupStartTime"]
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["domainLookupStartTime"] = Scope[768][24](r2)
		r2 = a0["domainLookupEndTime"]
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["domainLookupEndTime"] = Scope[768][24](r2)
		r2 = a0["connectionStartTime"]
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["connectionStartTime"] = Scope[768][24](r2)
		r2 = a0["connectionEndTime"]
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["connectionEndTime"] = Scope[768][24](r2)
		r2 = a0["secureConnectionStartTime"]
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["secureConnectionStartTime"] = Scope[768][24](r2)
		{"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}["ALPNNegotiatedProtocol"] = a0["ALPNNegotiatedProtocol"]
		ACCU = {"domainLookupStartTime": <uninitialized_value, "domainLookupEndTime": <uninitialized_value, "connectionStartTime": <uninitialized_value, "connectionEndTime": <uninitialized_value, "secureConnectionStartTime": <uninitialized_value, "ALPNNegotiatedProtocol": <uninitialized_value}
	}
	return ACCU
}
