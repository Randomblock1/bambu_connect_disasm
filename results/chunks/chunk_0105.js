function func_unknown_1247264(a0, a1, a2)
{
	a2 = Scope[686][13](a2)
	if (Scope[686][5](a1))
	{
		if (!Scope[686][6](a2))
		{
			{"prefix": "Headers.append", "value": <uninitialized_value, "type": "header value"}["value"] = a2
			throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": "Headers.append", "value": <uninitialized_value, "type": "header value"})
		}
	}
	else
	{
		{"prefix": "Headers.append", "value": <uninitialized_value, "type": "header name"}["value"] = a1
		throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": "Headers.append", "value": <uninitialized_value, "type": "header name"})
	}
	r0 = Scope[686][19](a0)
	if (r0 === "immutable")
	{
		r1 = "immutable"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	r1 = Scope[686][20](a0)
	r0 = r1[<undefined]
	r2 = a1
	r3 = a2
	return r0(r2, r3, false)
}
function func_unknown_1246758(a0, a1)
{
	if (Array[<invalid-map:72417369](a1))
	{
		r2 = 0
		while (true)
		{
			if (!r2 < a1["length"]) break
			r3 = a1[r2]
			r4 = r3["length"]
			if (!r4 === 2)
			{
				r7 = "expected name/value pair to be length 2, found"
				r7 = (r7 + String(r3["length"]))
				{"header": "Headers constructor", "message": <uninitialized_value}["message"] = (r7 + ".")
				throw Scope[686][7]["errors"]["exception"]({"header": "Headers constructor", "message": <uninitialized_value})
			}
			r6 = r3[0]
			r7 = r3[1]
			r5 = a0
			ACCU = Scope[686][15](r5, r6, r7)
			r2++
			r2 = r2
		}
	}
	else
	{
		if (typeof(a1) == "object")
			&& (!a1 == null)
		{
			r0 = Object["keys"](a1)
			r1 = 0
			while (true)
			{
				if (!r1 < r0["length"]) break
				r6 = r0[r1]
				r7 = a1[r0[r1]]
				r5 = a0
				ACCU = Scope[686][15](r5, r6, r7)
				r1++
				r1 = r1
			}
		}
		else
		{
			throw Scope[686][7]["errors"]["conversionFailed"]({"prefix": "Headers constructor", "argument": "Argument 1", "types": ["sequence<sequence<ByteString", "record<ByteString, ByteString"]})
		}
	}
	return undefined
}
function func_unknown_1246609(a0)
{
	r0 = 0
	r1 = a0["length"]
	while (true)
	{
		if (!r1 > r0) break
		r3 = a0[<invalid-map:72616863]
		r5 = (r1 - 1)
		r3 = r3(r5)
		if (!Scope[686][12](r3)) break
		r1--
		r1 = r1
	}
	while (true)
	{
		if (!r1 > r0) break
		r3 = a0[<invalid-map:72616863]
		r3 = r3(r0)
		if (!Scope[686][12](r3)) break
		r0++
		r0 = r0
	}
	if (r0 === 0)
	ACCU = r1 === a0["length"]
		&& (r1 === a0["length"])
	{
		ACCU = a0
	}
	else
	{
		r2 = a0[<invalid-map:73627573]
		ACCU = r2(r0, r1)
	}
	return ACCU
}
function func_unknown_1246558(a0)
{
	ACCU = a0 === 10
	if (!a0 === 10)
	{
		ACCU = a0 === 13
		if (!a0 === 13)
		{
			if (!a0 === 9)
			{
				ACCU = a0 === 32
			}
		}
	}
	return ACCU
}
function func_unknown_1246224()
{
	return globalThis[Scope[1][2363]]
}
function func_unknown_1246030(a0)
{
	if (!a0)
		|| (!typeof(a0["dispatch"]) == "function")
	{
		r1 = "Argument agent must implement Agent"
		ACCU = Scope[1][2364]
		throw new Scope[1][2364](r1)
	}
	{"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <false}["value"] = a0
	ACCU = Object["defineProperty"](globalThis, Scope[1][2363], {"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <false})
	return undefined
}
function func_unknown_1241654(a0)
{
	if (a0)
	{
		r3 = "agent"
		r0 = a0["agent"]
		r2 = a0
		r1 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r2, r3)
		return _CopyDataPropertiesWithExcludedPropertiesOnStack(r2, r3)
	}
	return undefined
}
function func_unknown_1241554(a0, a1)
{
	r0 = Scope[1]
	Scope[689][2] = null
	ACCU = <undefined
	Scope[689][2] = new <undefined(<undefined)
	ACCU = a0 === true
	if (a0 === true)
	{
		ACCU = true
	}
	else
	{
		ACCU = Array[<invalid-map:72417369](a0)
		if (Array[<invalid-map:72417369](a0))
		{
			r1 = a0[<invalid-map:656d6f73]
			ACCU = r1(func_unknown_1241624)
		}
		//ToBoolean
	}
	return ACCU
}
function func_unknown_1241624(a0)
{
	return Scope[1][2312](a0, Scope[689][2]["host"])
}
function func_unknown_1241084()
{
	r0 = Scope[1]
	Scope[690][2] = null
	Scope[690][3] = null
	Scope[690][4] = null
	Scope[690][2] = this[Scope[1][2305]]
	Scope[690][3] = this[Scope[1][2307]]
	Scope[690][4] = this[Scope[1][2306]]
	return func_unknown_1241144
}
function func_unknown_1241144(a0, a1)
{
	ACCU = Scope[690][2]["isMockActive"]
	if (Scope[690][2]["isMockActive"])
	{
		r1 = <context>
		try
		{
			r4 = this
			r5 = a0
			r6 = a1
			ACCU = Scope[1][2325][<invalid-map:6c6c6163](r4, r5, r6)
		}
		catch
		{
			r2 = ACCU
			ACCU = null
			r2 = Scope[690]
			if (Scope[691][2] instanceof Scope[1][2303])
			{
				r0 = Scope[690][2][Scope[1][2308]]()
				if (r0 === false)
				{
					r4 = String(Scope[691][2]["message"])
					r4 = (r4 + ": subsequent request to origin")
					r4 = (r4 + String(Scope[690][3]))
					r4 = (r4 + " was not allowed (net.connect disabled)")
					ACCU = Scope[1][2303]
					throw new Scope[1][2303](r4)
				}
				if (Scope[1][2326](r0, Scope[690][3]))
				{
					r5 = this
					r6 = a0
					r7 = a1
					ACCU = Scope[690][4][<invalid-map:6c6c6163](r5, r6, r7)
				}
				else
				{
					r4 = String(Scope[691][2]["message"])
					r4 = (r4 + ": subsequent request to origin")
					r4 = (r4 + String(Scope[690][3]))
					r4 = (r4 + " was not allowed (net.connect is not enabled for this origin)")
					ACCU = Scope[1][2303]
					throw new Scope[1][2303](r4)
				}
			}
			else
			{
				throw Scope[691][2]
			}
			ACCU = Scope[690]
		}
	}
	else
	{
		r5 = this
		r6 = a0
		r7 = a1
		ACCU = Scope[690][4][<invalid-map:6c6c6163](r5, r6, r7)
	}
	return undefined
}
function func_unknown_1240287(a0, a1)
{
	r6 = Scope[1]
	Scope[692][2] = this
	Scope[692][4] = a0
	Scope[692][3] = a1
	Scope[692][5] = null
	Scope[692][6] = null
	Scope[692][7] = null
	Scope[692][8] = null
	Scope[692][9] = null
	Scope[692][10] = func_unknown_1240673
	Scope[692][11] = func_unknown_1241059
	Scope[692][5] = Scope[1][2322](Scope[692][4])
	r0 = Scope[1][2320](Scope[692][2][Scope[1][2304]], Scope[692][5])
	r0["timesInvoked"]++
	r0["timesInvoked"] = r0["timesInvoked"]
	r7 = r0["data"]
	if (r7["callback"])
	{
		r9 = r0["data"]
		r8 = { ...r9 }
		r12 = r0["data"]
		r11 = r12["callback"]
		r10 = r11(Scope[692][4])
		r9 = r8
		ACCU = _CopyDataProperties(r9, r10)
		r0["data"] = r9
		ACCU = r9
	}
	r8 = r0["data"]
	Scope[692][6] = r8["statusCode"]
	Scope[692][7] = r8["data"]
	Scope[692][8] = r8["headers"]
	Scope[692][9] = r8["trailers"]
	r1 = r8["error"]
	r2 = r0["delay"]
	r3 = r0["persist"]
	r4 = r0["timesInvoked"]
	r5 = r0["times"]
	ACCU = !(r3)
	r7 = r0
	if (!(r3))
	{
		ACCU = r4 >= r5
	}
	r7["consumed"] = ACCU
	r0["pending"] = r4 < r5
	if (!r1 == null)
	{
		ACCU = Scope[1][2321](Scope[692][2][Scope[1][2304]], Scope[692][5])
		ACCU = Scope[692][3]["onError"](r1)
		return true
	}
	if (typeof(r2) == "number")
		&& (r2 > 0)
	{
		ACCU = <undefined(func_unknown_1240630, r2)
	}
	else
	{
		ACCU = Scope[692][10](Scope[692][2][Scope[1][2304]])
	}
	return true
}
function func_unknown_1240630()
{
	ACCU = Scope[692][10](Scope[692][2][Scope[1][2304]])
	return undefined
}
function func_unknown_1241059()
{
	return undefined
}
function func_unknown_1240673(a0, a1)
{
	r10 = Scope[692]
	Scope[693][2] = null
	Scope[693][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[692][7]
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	ACCU = Array[<invalid-map:72417369](Scope[692][4]["headers"])
	if (Array[<invalid-map:72417369](Scope[692][4]["headers"]))
	{
		ACCU = Scope[1][2315](Scope[692][4]["headers"])
	}
	else
	{
		ACCU = Scope[692][4]["headers"]
	}
	r5 = ACCU
	ACCU = typeof(r0) == "function"
	if (typeof(r0) == "function")
	{
		r12 = { ...Scope[692][4] }
		r12["headers"] = r5
		ACCU = r0(r12)
	}
	else
	{
		ACCU = r0
	}
	r6 = ACCU
	if (Scope[1][2311](r6))
	{
		r11 = r6["then"]
		ACCU = r11(func_unknown_1240813)
		return undefined
	}
	r7 = Scope[1][2319](r6)
	r8 = Scope[1][2323](Scope[692][8])
	r9 = Scope[1][2323](Scope[692][9])
	if (!Scope[692][3]["onConnect"] == null)
	{
		r12 = Scope[692][3]["onConnect"]
		ACCU = Scope[692][3]["onConnect"][<invalid-map:6c6c6163](Scope[692][3], func_unknown_1240893, null)
	}
	if (!Scope[692][3]["onHeaders"] == null)
	{
		r17 = Scope[1][2324](Scope[692][6])
		r12 = Scope[692][3]["onHeaders"]
		r15 = r8
		ACCU = Scope[692][3]["onHeaders"][<invalid-map:6c6c6163](Scope[692][3], Scope[692][6], r15, Scope[692][11], r17)
	}
	if (!Scope[692][3]["onData"] == null)
	{
		r14 = Buffer["from"](r7)
		ACCU = Scope[692][3]["onData"][<invalid-map:6c6c6163](Scope[692][3], r14)
	}
	if (!Scope[692][3]["onComplete"] == null)
	{
		ACCU = Scope[692][3]["onComplete"][<invalid-map:6c6c6163](Scope[692][3], r9)
	}
	ACCU = Scope[1][2321](Scope[693][2], Scope[692][5])
	return undefined
}
function func_unknown_1240893(a0)
{
	return Scope[692][3]["onError"](a0)
}
function func_unknown_1240813(a0)
{
	return Scope[692][10](Scope[693][2], a0)
}
async function func_unknown_1240187(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = []
		ACCU = a0[Symbol.asyncIterator]
		r8 = a0
		if (!a0[Symbol.asyncIterator] == undefined)
		{
			r9 = a0[Symbol.asyncIterator]
			ACCU = r9()
		}
		r7 = ACCU
		r6 = r7["next"]
		r8 = false
		ACCU = null
		r11 = null
		r12 = <context>
		try
		{
			while (true)
			{
				r8 = true
				r15 = r6()
				r14 = r0
				r14 = await r15
				r15 = _GeneratorGetResumeMode(r0)
				if (!r15 === 0)
				{
					throw r14
					ACCU = r14
					r13 = r14
					if (r13["done"]) break
					r13 = r13["value"]
					r8 = false
					r2 = r13
					r4 = r2
					r13 = r1[<invalid-map:68737570]
					ACCU = r13(r2)
				}
				ACCU = -1
				r10 = -1
				r9 = -1
			}
		}
		catch
		{
			r10 = ACCU
			r9 = 0
			r11 = null
		}
		if (!r8)
		{
			r13 = <context>
			try
			{
				if (!r7["return"] == undefined)
				{
					r14 = r7["return"]
					r16 = r14()
					r15 = r0
					r15 = await r16
					r16 = _GeneratorGetResumeMode(r0)
					if (!r16 === 0)
					{
						throw r15
					}
					ACCU = r15
				}
				catch {}
			}
		}
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
		r7 = Buffer[<invalid-map:636e6f63](r1)
		r6 = r7["toString"]
		r8 = "utf8"
		r7 = r6(r8)
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_1240140(a0)
{
	ACCU = Scope[1][2310][a0]
	if (!Scope[1][2310][a0])
	{
		ACCU = "unknown"
	}
	return ACCU
}
function func_unknown_1239903(a0)
{
	r0 = Object["keys"](a0)
	r1 = []
	r2 = 0
	while (true)
	{
		if (!r2 < r0["length"]) break
		r3 = r0[r2]
		r4 = a0[r3]
		r9 = String(r3)
		r5 = Buffer["from"](r9)
		if (Array[<invalid-map:72417369](r4))
		{
			r6 = 0
			while (true)
			{
				if (!r6 < r4["length"]) break
				r7 = r1[<invalid-map:68737570]
				r12 = String(r4[r6])
				r10 = Buffer["from"](r12)
				ACCU = r7(r5, r10)
				r6++
				r6 = r6
			}
			continue
		}
		r7 = r1[<invalid-map:68737570]
		r12 = String(r4)
		r10 = Buffer["from"](r12)
		ACCU = r7(r5, r10)
		r2++
		r2 = r2
	}
	return r1
}
function func_unknown_1239789(a0)
{
	r0 = a0["path"]
	r1 = a0["method"]
	r2 = a0[<undefined]
	r3 = a0["headers"]
	r4 = a0["query"]
	{"path": <uninitialized_value, "method": <uninitialized_value, <undefined: <uninitialized_value, "headers": <uninitialized_value, "query": <uninitialized_value}["path"] = r0
	{"path": <uninitialized_value, "method": <uninitialized_value, <undefined: <uninitialized_value, "headers": <uninitialized_value, "query": <uninitialized_value}["method"] = r1
	{"path": <uninitialized_value, "method": <uninitialized_value, <undefined: <uninitialized_value, "headers": <uninitialized_value, "query": <uninitialized_value}[<undefined] = r2
	{"path": <uninitialized_value, "method": <uninitialized_value, <undefined: <uninitialized_value, "headers": <uninitialized_value, "query": <uninitialized_value}["headers"] = r3
	{"path": <uninitialized_value, "method": <uninitialized_value, <undefined: <uninitialized_value, "headers": <uninitialized_value, "query": <uninitialized_value}["query"] = r4
	return {"path": <uninitialized_value, "method": <uninitialized_value, <undefined: <uninitialized_value, "headers": <uninitialized_value, "query": <uninitialized_value}
}
function func_unknown_1239703(a0, a1)
{
	r1 = Scope[1]
	Scope[694][2] = a1
	r2 = a0[<invalid-map:646e6966]
	r0 = r2(func_unknown_1239729)
	if (!(r0 === -1))
	{
		r2 = a0[<invalid-map:696c7073]
		ACCU = r2(r0, 1)
	}
	return undefined
}
function func_unknown_1239729(a0)
{
	ACCU = a0["consumed"]
	if (a0["consumed"])
	{
		ACCU = Scope[1][2318](a0, Scope[694][2])
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_1239518(a0, a1, a2)
{
	if (typeof(a2) == "function")
	{
		{"callback": <uninitialized_value}["callback"] = a2
		ACCU = {"callback": <uninitialized_value}
	}
	else
	{
	}
	r1 = { ...a2 }
	r3 = { ...{"timesInvoked": 0, "times": 1, "persist": <false, "consumed": <false} }
	r4 = r3
	r5 = a1
	ACCU = _CopyDataProperties(r4, r5)
	r4 = "pending"
	r3[r4] = true
	r4 = "data"
	r7 = r1
	ACCU = _CopyDataProperties({"error": null}, r7)
	r3[r4] = {"error": null}
	r2 = r3
	r3 = a0[<invalid-map:68737570]
	ACCU = r3(r2)
	return r2
}
function func_unknown_1238794(a0, a1)
{
	r3 = Scope[1]
	Scope[695][2] = a1
	Scope[695][3] = null
	ACCU = Scope[695][2]["query"]
	if (Scope[695][2]["query"])
	{
		ACCU = Scope[1][2309](Scope[695][2]["path"], Scope[695][2]["query"])
	}
	else
	{
		ACCU = Scope[695][2]["path"]
	}
	r0 = ACCU
	ACCU = typeof(ACCU) == "string"
	if (typeof(ACCU) == "string")
	{
		ACCU = Scope[1][2317](r0)
	}
	else
	{
		ACCU = r0
	}
	Scope[695][3] = ACCU
	r5 = a0[<invalid-map:746c6966]
	r5 = r5(func_unknown_1238887)
	r4 = r5[<invalid-map:746c6966]
	r1 = r4(func_unknown_1238914)
	r4 = r1["length"]
	if (r4 === 0)
	{
		r5 = "Mock dispatch not matched for path '"
		r5 = (r5 + String(Scope[695][3]))
		r5 = (r5 + "'")
		ACCU = Scope[1][2303]
		throw new Scope[1][2303](r5)
	}
	r4 = r1[<invalid-map:746c6966]
	r1 = r4(func_unknown_1239027)
	r4 = r1["length"]
	if (r4 === 0)
	{
		r5 = "Mock dispatch not matched for method '"
		r5 = (r5 + String(Scope[695][2]["method"]))
		r5 = (r5 + "' on path '")
		r5 = (r5 + String(Scope[695][3]))
		r5 = (r5 + "'")
		ACCU = Scope[1][2303]
		throw new Scope[1][2303](r5)
	}
	r4 = r1[<invalid-map:746c6966]
	r1 = r4(func_unknown_1239166)
	r4 = r1["length"]
	if (r4 === 0)
	{
		r5 = "Mock dispatch not matched for body '"
		r5 = (r5 + String(Scope[695][2][<undefined]))
		r5 = (r5 + "' on path '")
		r5 = (r5 + String(Scope[695][3]))
		r5 = (r5 + "'")
		ACCU = Scope[1][2303]
		throw new Scope[1][2303](r5)
	}
	r4 = r1[<invalid-map:746c6966]
	r1 = r4(func_unknown_1239313)
	r4 = r1["length"]
	if (r4 === 0)
	{
		ACCU = typeof(Scope[695][2]["headers"]) == "object"
		if (typeof(Scope[695][2]["headers"]) == "object")
		{
			ACCU = <invalid-map:4e4f534a[<invalid-map:69727473](Scope[695][2]["headers"])
		}
		else
		{
			ACCU = Scope[695][2]["headers"]
		}
		r2 = ACCU
		r5 = "Mock dispatch not matched for headers '"
		r5 = (r5 + String(r2))
		r5 = (r5 + "' on path '")
		r5 = (r5 + String(Scope[695][3]))
		r5 = (r5 + "'")
		ACCU = Scope[1][2303]
		throw new Scope[1][2303](r5)
	}
	return r1[0]
}
function func_unknown_1239313(a0)
{
	return Scope[1][2316](a0, Scope[695][2]["headers"])
}
function func_unknown_1239166(a0)
{
	r0 = a0[<undefined]
	r1 = typeof(a0[<undefined])
	ACCU = r1 < "u"
	if (r1 < "u")
	{
		ACCU = Scope[1][2312](r0, Scope[695][2][<undefined])
	}
	else
	{
		ACCU = true
	}
	return ACCU
}
function func_unknown_1239027(a0)
{
	r0 = a0["method"]
	return Scope[1][2312](r0, Scope[695][2]["method"])
}
function func_unknown_1238914(a0)
{
	r0 = a0["path"]
	r2 = Scope[1][2317](r0)
	return Scope[1][2312](r2, Scope[695][3])
}
function func_unknown_1238887(a0)
{
	r0 = a0["consumed"]
	return !(a0["consumed"])
}
function func_unknown_1238650(a0)
{
	if (Buffer["isBuffer"](a0))
		|| (a0 instanceof Uint8Array)
	ACCU = a0 instanceof ArrayBuffer
		|| (a0 instanceof ArrayBuffer)
	{
		ACCU = a0
	}
	else
	{
		ACCU = typeof(a0) == "object"
		if (typeof(a0) == "object")
		{
			ACCU = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
		}
		else
		{
			r0 = a0["toString"]
			ACCU = r0()
		}
	}
	return ACCU
}
function func_unknown_1238498(a0, a1)
{
	r0 = a0
	r1 = a1["path"]
	r2 = a1["method"]
	r3 = a1[<undefined]
	r4 = a1["headers"]
	r10 = a0["path"]
	r5 = Scope[1][2312](r10, r1)
	r10 = a0["method"]
	r6 = Scope[1][2312](r10, r2)
	r9 = typeof(a0[<undefined])
	ACCU = r9 < "u"
	if (r9 < "u")
	{
		r10 = r0[<undefined]
		ACCU = Scope[1][2312](r10, r3)
	}
	else
	{
		ACCU = true
	}
	r7 = ACCU
	r8 = Scope[1][2316](r0, r4)
	ACCU = r5
	if (r5)
	{
		ACCU = r6
		if (r6)
		{
			if (r7)
			{
				ACCU = r8
			}
		}
	}
	return ACCU
}
function func_unknown_1238322(a0)
{
	if (!typeof(a0) == "string")
	{
		return a0
	}
	r2 = a0[<invalid-map:696c7073]
	r4 = "?"
	r0 = r2(r4)
	r2 = r0["length"]
	if (!r2 === 2)
	{
		return a0
	}
	r3 = r0[<invalid-map:706f70]
	r3 = r3()
	ACCU = <undefined
	r1 = new <undefined(r3)
	r2 = r1[<invalid-map:74726f73]
	ACCU = r2()
	r3 = Array.from(r0)
	r4 = r3["length"]
	r5 = r1["toString"]
	r3[r4] = r5()
	r2 = r3[<invalid-map:6e696f6a]
	r4 = "?"
	return r2(r4)
}
function func_unknown_1238034(a0, a1)
{
	if (typeof(a0["headers"]) == "function")
	{
		if (Array[<invalid-map:72417369](a1))
		{
			a1 = Scope[1][2315](a1)
		}
		r6 = a0["headers"]
		r7 = a0
		if (a1)
		{
			ACCU = Scope[1][2313](a1)
		}
		else
		{
		}
		r8 = {}
		return r6(r8)
	}
	if (typeof(a0["headers"]) == "undefined")
	{
		return true
	}
	if (!typeof(a1) == "object")
		|| (!typeof(a0["headers"]) == "object")
	{
		return false
	}
	r8 = a0["headers"]
	r8 = Object[<invalid-map:72746e65](r8)
	r7 = GetIterator(r8)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r0 = r13
			r15 = GetIterator(r0)
			r14 = r15["next"]
			r16 = false
			ACCU = null
			r19 = null
			r20 = <context>
			try
			{
				if (!false)
				r16 = true
				r21 = r14()
				ACCU = r21["done"]
					&& (!r21["done"])
				{
					r21 = r21["value"]
					r16 = false
					ACCU = r21
				}
				else
				{
					r3 = undefined
					if (!r16)
					r16 = true
					r21 = r14()
						&& (!r21["done"])
					{
						r21 = r21["value"]
						r16 = false
						ACCU = r21
					}
					else
					{
						r4 = undefined
						r18 = -1
						r17 = -1
					}
				}
			}
			catch
			{
				r18 = ACCU
				r17 = 0
				r19 = null
			}
			ACCU = r16
			if (!r16)
			{
				r22 = <context>
				try
				{
					if (!r15["return"] == undefined)
					{
						r23 = r15["return"]
						ACCU = r23()
					}
					catch {}
					if (r17 === 0)
					{
						ACCU = r19
						r9 = 0
						r11 = null
						r10 = r18
						break
						r5 = Scope[1][2314](a1, r3)
						if (Scope[1][2312](r4, r5)) continue
						r10 = false
						r9 = 1
						break
					}
					r10 = -1
					r9 = -1
				}
			}
		}
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r13 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r14 = r7["return"]
				ACCU = r14()
			}
			catch {}
		}
	}
	switch (r9)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r11
		throw r10
	}
	case (1):
	{
		return r10
	}
	return true
}
function func_unknown_1237917(a0)
{
	r3 = a0[<invalid-map:63696c73]
	r0 = r3()
	r1 = []
	r2 = 0
	while (true)
	{
		if (!r2 < r0["length"]) break
		r3 = r1[<invalid-map:68737570]
		[0, 0][0] = r0[r2]
		[0, 0][1] = r0[(r2 + 1)]
		ACCU = r3([0, 0])
		r2 = (r2 + 2)
	}
	return Object[<invalid-map:6d6f7266](r1)
}
function func_unknown_1237703(a0, a1)
{
	if (Array[<invalid-map:72417369](a0))
	{
		r0 = 0
		while (true)
		{
			if (!r0 < a0["length"]) break
			r2 = a0[r0]
			r1 = r2[<invalid-map:6f4c6f74]
			r1 = r1()
			r2 = a1[<invalid-map:6f4c6f74]
			if (!r1 === r2()) continue
			return a0[(r0 + 1)]
			r0 = (r0 + 2)
		}
		return undefined
	}
	ACCU = typeof(a0["get"]) == "function"
	if (typeof(a0["get"]) == "function")
	{
		r1 = a0["get"]
		ACCU = r1(a1)
	}
	else
	{
		r1 = Scope[1][2313](a0)
		r2 = a1[<invalid-map:6f4c6f74]
		ACCU = r1[r2()]
	}
	return ACCU
}
function func_unknown_1237603(a0)
{
	r3 = Object[<invalid-map:72746e65](a0)
	r2 = r3[<invalid-map:70616d]
	r2 = r2(func_unknown_1237655)
	return Object[<invalid-map:6d6f7266](r2)
}
function func_unknown_1237655(a0)
{
	r4 = GetIterator(a0)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r8 = null
	r2 = a0
	r9 = <context>
	try
	{
		if (!false)
		r5 = true
		r10 = r3()
		ACCU = r10["done"]
			&& (!r10["done"])
		{
			r10 = r10["value"]
			r5 = false
			ACCU = r10
		}
		else
		{
			r0 = undefined
			if (!r5)
			r5 = true
			r10 = r3()
				&& (!r10["done"])
			{
				r10 = r10["value"]
				r5 = false
				ACCU = r10
			}
			else
			{
				r1 = undefined
				r7 = -1
				r6 = -1
			}
		}
	}
	catch
	{
		r7 = ACCU
		r6 = 0
		r8 = null
	}
	if (!r5)
	{
		r11 = <context>
		try
		{
			if (!r4["return"] == undefined)
			{
				r12 = r4["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r6 === 0)
	{
		ACCU = r8
		throw r7
	}
	r4 = r0[<invalid-map:6f4c6f74]
	[0, 0][0] = r4()
	[0, 0][1] = r1
	return [0, 0]
}
function func_unknown_1237490(a0, a1)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = a0 === a1
	}
	else
	{
		ACCU = a0 instanceof RegExp
		if (a0 instanceof RegExp)
		{
			r0 = a0[<invalid-map:74736574]
			ACCU = r0(a1)
		}
		else
		{
			if (typeof(a0) == "function")
			{
				r0 = a0(a1)
				ACCU = r0 === true
			}
			else
			{
				ACCU = false
			}
		}
	}
	return ACCU
}
function func_unknown_1235982(a0, a1)
{
	r1 = Scope[1]
	Scope[696][2] = this
	Scope[696][4] = a0
	Scope[696][3] = a1
	ACCU = Scope[696][3]
	if (Scope[696][3] == undefined)
	{
		ACCU = Promise
		ACCU = new Promise(func_unknown_1236021)
		return new Promise(func_unknown_1236021)
	}
	r2 = <context>
	try
	{
		ACCU = Scope[1][2301]
		r0 = new Scope[1][2301](Scope[696][4], Scope[696][3])
		r5 = { ...Scope[696][4] }
		r5["method"] = "CONNECT"
		ACCU = Scope[696][2]["dispatch"](r5, r0)
	}
	catch
	{
		r3 = ACCU
		ACCU = null
		r3 = Scope[696]
		r4 = Scope[697]
		Scope[698][2] = null
		if (!typeof(Scope[696][3]) == "function")
		{
			throw Scope[697][2]
		}
		ACCU = Scope[696][4] == null
		if (Scope[696][4] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[696][4]["opaque"]
		}
		Scope[698][2] = ACCU
		ACCU = <undefined(func_unknown_1236220)
		ACCU = Scope[697]
		ACCU = Scope[696]
	}
	return undefined
}
function func_unknown_1236220()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[698][2]
	return Scope[696][3](Scope[697][2], {"opaque": <uninitialized_value})
}
function func_unknown_1236021(a0, a1)
{
	r0 = Scope[696]
	Scope[699][3] = a0
	Scope[699][2] = a1
	ACCU = Scope[1][2302][<invalid-map:6c6c6163](Scope[696][2], Scope[696][4], func_unknown_1236044)
	return undefined
}
function func_unknown_1236044(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[699][2](a0)
	}
	else
	{
		ACCU = Scope[699][3](a1)
	}
	return ACCU
}
function func_unknown_1234544(a0, a1)
{
	r1 = Scope[1]
	Scope[700][2] = this
	Scope[700][4] = a0
	Scope[700][3] = a1
	ACCU = Scope[700][3]
	if (Scope[700][3] == undefined)
	{
		ACCU = Promise
		ACCU = new Promise(func_unknown_1234583)
		return new Promise(func_unknown_1234583)
	}
	r2 = <context>
	try
	{
		ACCU = Scope[1][2293]
		r0 = new Scope[1][2293](Scope[700][4], Scope[700][3])
		r5 = { ...Scope[700][4] }
		ACCU = Scope[700][4]["method"]
		if (!Scope[700][4]["method"])
		{
			r5["method"] = "GET"
			if (!Scope[700][4]["protocol"])
			{
				r5["upgrade"] = "Websocket"
				ACCU = Scope[700][2]["dispatch"](r5, r0)
			}
		}
	}
	catch
	{
		r3 = ACCU
		ACCU = null
		r3 = Scope[700]
		r4 = Scope[701]
		Scope[702][2] = null
		if (!typeof(Scope[700][3]) == "function")
		{
			throw Scope[701][2]
		}
		ACCU = Scope[700][4] == null
		if (Scope[700][4] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[700][4]["opaque"]
		}
		Scope[702][2] = ACCU
		ACCU = <undefined(func_unknown_1234820)
		ACCU = Scope[701]
		ACCU = Scope[700]
	}
	return undefined
}
function func_unknown_1234820()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[702][2]
	return Scope[700][3](Scope[701][2], {"opaque": <uninitialized_value})
}
function func_unknown_1234583(a0, a1)
{
	r0 = Scope[700]
	Scope[703][3] = a0
	Scope[703][2] = a1
	ACCU = Scope[1][2294][<invalid-map:6c6c6163](Scope[700][2], Scope[700][4], func_unknown_1234606)
	return undefined
}
function func_unknown_1234606(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[703][2](a0)
	}
	else
	{
		ACCU = Scope[703][3](a1)
	}
	return ACCU
}
function func_unknown_1233282(a0, a1)
{
	r1 = <context>
	try
	{
		ACCU = Scope[1][2286]
		r3 = a0
		r4 = a1
		r0 = new Scope[1][2286](r3, r4)
		r2 = this["dispatch"]
		r4 = { ...a0 }
		r4[<undefined] = r0["req"]
		ACCU = r2(r4, r0)
		return r0["ret"]
	}
	catch {}
	r2 = ACCU
	ACCU = null
	r2 = Scope[1]
	r4 = new Scope[1][2275](r0)
	r3 = r4["destroy"]
	return r3(Scope[704][2])
}
function func_unknown_1230268(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[705][2] = this
	Scope[705][5] = a0
	Scope[705][4] = a1
	Scope[705][3] = a2
	ACCU = Scope[705][3]
	if (Scope[705][3] == undefined)
	{
		ACCU = Promise
		ACCU = new Promise(func_unknown_1230309)
		return new Promise(func_unknown_1230309)
	}
	r1 = <context>
	try
	{
		ACCU = Scope[1][2272]
		r5 = new Scope[1][2272](Scope[705][5], Scope[705][4], Scope[705][3])
		ACCU = Scope[705][2]["dispatch"](Scope[705][5], r5)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[705]
		r3 = Scope[706]
		Scope[707][2] = null
		if (!typeof(Scope[705][3]) == "function")
		{
			throw Scope[706][2]
		}
		ACCU = Scope[705][5] == null
		if (Scope[705][5] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[705][5]["opaque"]
		}
		Scope[707][2] = ACCU
		ACCU = <undefined(func_unknown_1230480)
		ACCU = Scope[706]
		ACCU = Scope[705]
	}
	return undefined
}
function func_unknown_1230480()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[707][2]
	return Scope[705][3](Scope[706][2], {"opaque": <uninitialized_value})
}
function func_unknown_1230309(a0, a1)
{
	r0 = Scope[705]
	Scope[708][3] = a0
	Scope[708][2] = a1
	ACCU = Scope[1][2273][<invalid-map:6c6c6163](Scope[705][2], Scope[705][5], Scope[705][4], func_unknown_1230334)
	return undefined
}
function func_unknown_1230334(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[708][2](a0)
	}
	else
	{
		ACCU = Scope[708][3](a1)
	}
	return ACCU
}
function func_unknown_1227459(a0)
{
	if (a0[Scope[1][2260]])
	{
		r0 = <undefined
		if (r0 in a0[Scope[1][2260]])
		{
			r1 = a0[Scope[1][2260]]
			r0 = r1[<undefined]
			r2 = "abort"
			r3 = a0[Scope[1][2259]]
			ACCU = r0(r2, r3)
		}
		else
		{
			r1 = a0[Scope[1][2260]]
			r0 = r1["removeListener"]
			r2 = "abort"
			r3 = a0[Scope[1][2259]]
			ACCU = r0(r2, r3)
		}
		a0[Scope[1][2260]] = null
		a0[Scope[1][2259]] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1227327(a0, a1)
{
	r0 = Scope[1]
	Scope[709][2] = a0
	Scope[709][2][<invalid-map:73616572] = null
	Scope[709][2][Scope[1][2260]] = null
	Scope[709][2][Scope[1][2259]] = null
	if (a1)
	{
		if (a1["aborted"])
		{
			ACCU = Scope[1][2261](Scope[709][2])
			return undefined
		}
		Scope[709][2][Scope[1][2260]] = a1
		Scope[709][2][Scope[1][2259]] = func_unknown_1227418
		ACCU = Scope[1][2257](Scope[709][2][Scope[1][2260]], Scope[709][2][Scope[1][2259]])
	}
	return undefined
}
function func_unknown_1227418()
{
	ACCU = Scope[1][2261](Scope[709][2])
	return undefined
}
function func_unknown_1227196(a0)
{
	if (a0["abort"])
	{
		r2 = a0["abort"]
		r0 = a0[Scope[1][2260]]
		ACCU = a0[Scope[1][2260]] == null
		r3 = a0
		if (a0[Scope[1][2260]] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0[<invalid-map:73616572]
		}
		r4 = ACCU
		ACCU = r2(r4)
	}
	else
	{
		r1 = a0[Scope[1][2260]]
		ACCU = a0[Scope[1][2260]] == null
		r2 = a0
		if (a0[Scope[1][2260]] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r1[<invalid-map:73616572]
		}
		if (!ACCU == undefined)
		{
			ACCU = new Scope[1][2258](r0)
		}
		r3 = ACCU
		r2[<invalid-map:73616572] = ACCU
		ACCU = r3
	}
	ACCU = Scope[1][2262](a0)
	return undefined
}
function func_unknown_1226792(a0, a1)
{
	r0 = Scope[1]
	Scope[710][2] = this
	Scope[710][4] = a0
	Scope[710][3] = a1
	ACCU = Scope[710][3]
	if (Scope[710][3] == undefined)
	{
		ACCU = Promise
		ACCU = new Promise(func_unknown_1226831)
		return new Promise(func_unknown_1226831)
	}
	r1 = <context>
	try
	{
		ACCU = Scope[1][2255]
		r5 = new Scope[1][2255](Scope[710][4], Scope[710][3])
		ACCU = Scope[710][2]["dispatch"](Scope[710][4], r5)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[710]
		r3 = Scope[711]
		Scope[712][2] = null
		if (!typeof(Scope[710][3]) == "function")
		{
			throw Scope[711][2]
		}
		ACCU = Scope[710][4] == null
		if (Scope[710][4] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[710][4]["opaque"]
		}
		Scope[712][2] = ACCU
		ACCU = <undefined(func_unknown_1226997)
		ACCU = Scope[711]
		ACCU = Scope[710]
	}
	return undefined
}
function func_unknown_1226997()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[712][2]
	return Scope[710][3](Scope[711][2], {"opaque": <uninitialized_value})
}
function func_unknown_1226831(a0, a1)
{
	r0 = Scope[710]
	Scope[713][3] = a0
	Scope[713][2] = a1
	ACCU = Scope[1][2256][<invalid-map:6c6c6163](Scope[710][2], Scope[710][4], func_unknown_1226854)
	return undefined
}
function func_unknown_1226854(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[713][2](a0)
	}
	else
	{
		ACCU = Scope[713][3](a1)
	}
	return ACCU
}
async function func_unknown_1223015(a0)
{
	r10 = Scope[1]
	r11 = <closure>
	r12 = this
	Scope[714][2] = null
	Scope[714][3] = null
	ACCU = null
	Scope[714][4] = null
	r11 = <context>
	try
	{
		Scope[714][2] = a0["callback"]
		r0 = a0[<undefined]
		r1 = a0[<undefined]
		Scope[714][3] = a0["statusCode"]
		r2 = a0["statusMessage"]
		Scope[714][4] = a0["headers"]
		r12 = Scope[714]
		Scope[715][2] = null
		Scope[715][3] = null
		ACCU = Scope[1][2243](r0)
		r5 = []
		r6 = 0
		r13 = <context>
		try
		{
			r16 = r0
			if (!r0[Symbol.asyncIterator] == undefined)
			{
				r17 = r0[Symbol.asyncIterator]
				r15 = r17()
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
						r23 = r14()
						r22 = r3
						r22 = await r23
						r23 = _GeneratorGetResumeMode(r3)
						ACCU = r23 === 0
						if (!r23 === 0)
						{
							throw r22
							ACCU = r22
							r21 = r22
							if (r21["done"]) break
							r21 = r21["value"]
							r16 = false
							r4 = r21
							r9 = r4
							r21 = r5[<invalid-map:68737570]
							ACCU = r21(r4)
							r21 = r6
							r6 = (r6 + r4["length"])
							if (!r6 > Scope[None][2246]) continue
							r5 = []
							r6 = 0
							break
							r18 = -1
							r17 = -1
						}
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
								r24 = r22()
								r23 = Scope[1]
								r23 = await r24
								r24 = _GeneratorGetResumeMode(Scope[1])
								if (!r24 === 0)
								{
									throw r23
									ACCU = r23
								}
								catch {}
								if (r17 === 0)
								{
									ACCU = r19
									throw r18
								}
							}
						}
					}
				}
			}
		}
		catch
		{
			ACCU = null
			r5 = []
			r6 = 0
		}
		r13 = "Response status code"
		r13 = (r13 + String(Scope[714][3]))
		ACCU = r2
		if (r2)
		{
			r14 = ":"
			ACCU = (r14 + String(r2))
		}
		else
		{
			ACCU = ""
		}
		Scope[715][2] = (r13 + String(ACCU))
		if (Scope[714][3] === 204)
			|| (!r1)
			|| (!r6)
		{
			ACCU = <undefined(func_unknown_1223287)
			r14 = undefined
			r13 = Scope[1]
			return r14
		}
		r13 = Error
		Error["stackTraceLimit"] = 0
		Scope[715][3] = undefined
		ACCU = null
		r15 = null
		r16 = <context>
		try
		{
			try
			{
				ACCU = Scope[1][2247](r1)
				if (Scope[1][2247](r1))
				{
					r20 = Scope[1][2245](r5, r6)
					Scope[715][3] = <invalid-map:4e4f534a[<invalid-map:73726170](r20)
				}
				else
				{
					if (Scope[1][2248](r1))
					{
						Scope[715][3] = Scope[1][2245](r5, r6)
					}
				}
			}
			catch
			{
				ACCU = null
				ACCU = <context>
			}
			ACCU = -1
			r14 = -1
			r13 = -1
		}
		catch
		{
			r14 = ACCU
			r13 = 0
			r15 = null
		}
		Error["stackTraceLimit"] = Error["stackTraceLimit"]
		if (r13 === 0)
		{
			ACCU = r15
			throw r14
		}
		ACCU = <undefined(func_unknown_1223481)
		ACCU = Scope[714]
		r13 = undefined
		r12 = Scope[1]
		ACCU = r13
		return r13
	}
	catch {}
	r13 = ACCU
	r12 = Scope[1]
	return r13
}
