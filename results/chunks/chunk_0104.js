function func_unknown_1257016(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r3 = Scope[682][16](r0)
	ACCU = Scope[682][30](r3)
	ACCU = Scope[682][17](r0)
	if (Scope[682][17](r0))
	{
		r6 = "The operation was aborted."
		r7 = "AbortError"
		ACCU = <undefined
		r5 = new <undefined(r6, r7)
		{"cause": <uninitialized_value}["cause"] = r1
		r3 = Object[<invalid-map:69737361](r5, {"cause": <uninitialized_value})
		ACCU = Scope[682][36](r3)
	}
	else
	{
		r6 = "Request was cancelled."
		ACCU = <undefined
		r5 = new <undefined(r6)
		{"cause": <uninitialized_value}["cause"] = r1
		r3 = Object[<invalid-map:69737361](r5, {"cause": <uninitialized_value})
		ACCU = Scope[682][36](r3)
	}
	return ACCU
}
function func_unknown_1256649(a0, a1)
{
	if (a1 === "basic")
	{
		{"type": "basic", "headersList": <uninitialized_value}["headersList"] = a0["headersList"]
		return Scope[682][37](a0, {"type": "basic", "headersList": <uninitialized_value})
	}
	if (a1 === "cors")
	{
		{"type": "cors", "headersList": <uninitialized_value}["headersList"] = a0["headersList"]
		return Scope[682][37](a0, {"type": "cors", "headersList": <uninitialized_value})
	}
	if (a1 === "opaque")
	{
		r5 = []
		{"type": "opaque", "urlList": <uninitialized_value, <invalid-map:74617473: 0, "statusText": "", <undefined: null}["urlList"] = Object[<invalid-map:65657266](r5)
		return Scope[682][37](a0, {"type": "opaque", "urlList": <uninitialized_value, <invalid-map:74617473: 0, "statusText": "", <undefined: null})
	}
	if (a1 === "opaqueredirect")
	{
		return Scope[682][37](a0, {"type": "opaqueredirect", <invalid-map:74617473: 0, "statusText": "", "headersList": [], <undefined: null})
	}
	ACCU = Scope[682][30](false)
	return undefined
}
function func_unknown_1256498(a0, a1)
{
	r0 = Scope[682]
	Scope[685][2] = a1
	{"internalResponse": <uninitialized_value}["internalResponse"] = a0
	ACCU = _CopyDataProperties({"internalResponse": <uninitialized_value}, Scope[685][2])
	Scope[685][2] = {"internalResponse": <uninitialized_value}
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_1256555
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_1256593
	ACCU = Proxy
	r2 = a0
	return new Proxy(r2, {"get": <uninitialized_value, "set": <uninitialized_value})
}
function func_unknown_1256593(a0, a1, a2)
{
	r1 = !(a1 in Scope[685][2])
	ACCU = Scope[682][30](r1)
	a0[a1] = a2
	return true
}
function func_unknown_1256555(a0, a1)
{
	ACCU = a1 in Scope[685][2]
	if (a1 in Scope[685][2])
	{
		ACCU = Scope[685][2][a1]
	}
	else
	{
		ACCU = a0[a1]
	}
	return ACCU
}
function func_unknown_1256446(a0)
{
	r0 = a0["type"]
	ACCU = r0 === "error"
	if (r0 === "error")
	{
		r0 = a0[<invalid-map:74617473]
		ACCU = r0 === 0
	}
	return ACCU
}
function func_unknown_1256318(a0)
{
	r0 = Scope[682][20](a0)
	ACCU = r0
	if (r0)
	{
		ACCU = a0
	}
	else
	{
		ACCU = a0
		if (a0)
		{
			ACCU = String(a0)
		}
		r4 = ACCU
		ACCU = Error
		ACCU = new Error(r4)
	}
	{"type": "error", <invalid-map:74617473: 0, "error": <uninitialized_value, "aborted": <uninitialized_value}["error"] = ACCU
	ACCU = a0
	if (a0)
	{
		r3 = a0["name"]
		ACCU = r3 === "AbortError"
	}
	{"type": "error", <invalid-map:74617473: 0, "error": <uninitialized_value, "aborted": <uninitialized_value}["aborted"] = ACCU
	return Scope[682][35]({"type": "error", <invalid-map:74617473: 0, "error": <uninitialized_value, "aborted": <uninitialized_value})
}
function func_unknown_1256019(a0)
{
	r2 = a0
	ACCU = _CopyDataProperties({"aborted": <false, "rangeRequested": <false, "timingAllowPassed": <false, "requestIncludesCredentials": <false, "type": "default", <invalid-map:74617473: 200, "timingInfo": null, "cacheState": "", "statusText": ""}, r2)
	r1 = "headersList"
	if (!a0 == null)
	ACCU = a0["headersList"]
		&& (a0["headersList"])
	{
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["headersList"]
		}
		r3 = ACCU
		ACCU = Scope[682][3]
		ACCU = new Scope[682][3](r3)
	}
	else
	{
		ACCU = new Scope[682][3]({"aborted": <false, "rangeRequested": <false, "timingAllowPassed": <false, "requestIncludesCredentials": <false, "type": "default", <invalid-map:74617473: 200, "timingInfo": null, "cacheState": "", "statusText": ""})
	}
	{"aborted": <false, "rangeRequested": <false, "timingAllowPassed": <false, "requestIncludesCredentials": <false, "type": "default", <invalid-map:74617473: 200, "timingInfo": null, "cacheState": "", "statusText": ""}[r1] = ACCU
	r1 = "urlList"
	if (!a0 == null)
	ACCU = a0["urlList"]
		&& (a0["urlList"])
	{
		ACCU = Array.from(a0["urlList"])
	}
	else
	{
		ACCU = []
	}
	{"aborted": <false, "rangeRequested": <false, "timingAllowPassed": <false, "requestIncludesCredentials": <false, "type": "default", <invalid-map:74617473: 200, "timingInfo": null, "cacheState": "", "statusText": ""}[r1] = ACCU
	return {"aborted": <false, "rangeRequested": <false, "timingAllowPassed": <false, "requestIncludesCredentials": <false, "type": "default", <invalid-map:74617473: 200, "timingInfo": null, "cacheState": "", "statusText": ""}
}
function func_unknown_1255872(a0)
{
	if (a0["internalResponse"])
	{
		r3 = a0["internalResponse"]
		r2 = Scope[682][34](r3)
		r3 = a0["type"]
		return Scope[682][38](r2, r3)
	}
	r2 = { ...a0 }
	r2[<undefined] = null
	r0 = Scope[682][35](r2)
	if (!(a0[<undefined] == null))
	{
		r4 = a0[<undefined]
		r2 = Scope[682][9](r0, r4)
		r0[<undefined] = Scope[682][9](r0, r4)
		ACCU = r2
	}
	return r0
}
function func_unknown_1246321()
{
	r5 = Scope[1]
	Scope[686][4] = null
	Scope[686][5] = null
	Scope[686][6] = null
	Scope[686][7] = null
	Scope[686][8] = null
	Scope[686][9] = null
	Scope[686][10] = null
	Scope[686][11] = null
	Scope[686][12] = func_unknown_1246558
	Scope[686][13] = func_unknown_1246609
	Scope[686][14] = func_unknown_1246758
	Scope[686][15] = func_unknown_1247264
	Scope[686][16] = func_unknown_1247565
	Scope[686][17] = null
	Scope[686][18] = null
	Scope[686][19] = null
	Scope[686][20] = null
	if (Scope[1][2367])
	{
		return Scope[1][2366]
	}
	Scope[1][2367] = 1
	Scope[686][4] = Scope[1][1841]["kConstruct"]
	r6 = Scope[1][1960]()
	r1 = r6["iteratorMixin"]
	Scope[686][5] = r6["isValidHeaderName"]
	Scope[686][6] = r6["isValidHeaderValue"]
	r6 = Scope[1][1957]()
	Scope[686][7] = r6["webidl"]
	Scope[686][8] = Scope[1][40]
	Scope[686][9] = Scope[1][37]
	r7 = "headers map"
	Scope[686][10] = Symbol(r7)
	r7 = "headers map sorted"
	Scope[686][11] = Symbol(r7)
	r6 = Scope[686]
	Scope[687][2] = null
	r8 = <ClassBoilerplate
	r17 = ToName(Symbol[<invalid-map:72657469])
	ACCU = DefineClass(r8, func_unknown_1247612, null, func_unknown_1247784, func_unknown_1247835, func_unknown_1247891, func_unknown_1248150, func_unknown_1248274, func_unknown_1248375, r17, func_unknown_1248477, func_unknown_1248539, func_unknown_1248643, func_unknown_1248685, func_unknown_1248866)
	Scope[687][2] = func_unknown_1247612
	Scope[686][17] = Scope[686]
	r6 = Scope[686]
	Scope[688][2] = null
	r8 = <ClassBoilerplate
	r17 = ToName(Scope[686][11])
	r19 = ToName(Scope[686][9]["inspect"]["custom"])
	ACCU = DefineClass(r8, func_unknown_1249407, null, func_unknown_1249603, func_unknown_1249809, func_unknown_1250145, func_unknown_1250388, func_unknown_1250636, func_unknown_1251076, r17, func_unknown_1251151, r19, func_unknown_1251468, func_unknown_1251578, func_unknown_1251618, func_unknown_1251655, func_unknown_1251694)
	Scope[688][2] = func_unknown_1249407
	Scope[686][2] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[686][3] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[686][18] = Scope[686]
	Scope[686][19] = Scope[686][18]["getHeadersGuard"]
	Scope[686][20] = Scope[686][18]["getHeadersList"]
	r9 = "getHeadersGuard"
	ACCU = <invalid-map:6c666552["deleteProperty"](Scope[686][18], r9)
	r9 = "setHeadersGuard"
	ACCU = <invalid-map:6c666552["deleteProperty"](Scope[686][18], r9)
	r9 = "getHeadersList"
	ACCU = <invalid-map:6c666552["deleteProperty"](Scope[686][18], r9)
	r9 = "setHeadersList"
	ACCU = <invalid-map:6c666552["deleteProperty"](Scope[686][18], r9)
	r7 = <undefined
	ACCU = r1(r7, Scope[686][18], Scope[686][11], 0, 1)
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}[<invalid-map:656c6564] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}["get"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}["has"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}["set"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}["getSetCookie"] = Scope[1][1876]["kEnumerableProperty"]
	r10 = ToName(Symbol[<invalid-map:74536f74])
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}[r10] = {"value": <undefined, "configurable": <true}
	r10 = ToName(Scope[686][9]["inspect"]["custom"])
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value}[r10] = {"enumerable": <false}
	ACCU = Object[<invalid-map:69666564](Scope[686][18]["prototype"], {<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value, "getSetCookie": <uninitialized_value})
	Scope[686][7]["converters"]["HeadersInit"] = func_unknown_1252242
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}[<invalid-map:6c6c6966] = Scope[686][14]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}["compareHeaderName"] = Scope[686][16]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}[<undefined] = Scope[686][18]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}["HeadersList"] = Scope[686][17]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}["getHeadersGuard"] = Scope[686][19]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}["setHeadersGuard"] = Scope[686][18]["setHeadersGuard"]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}["setHeadersList"] = Scope[686][18]["setHeadersList"]
	{<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}["getHeadersList"] = Scope[686][20]
	Scope[1][2366] = {<invalid-map:6c6c6966: <uninitialized_value, "compareHeaderName": <uninitialized_value, <undefined: <uninitialized_value, "HeadersList": <uninitialized_value, "getHeadersGuard": <uninitialized_value, "setHeadersGuard": <uninitialized_value, "setHeadersList": <uninitialized_value, "getHeadersList": <uninitialized_value}
	return Scope[1][2366]
}
function func_unknown_1252242(a0, a1, a2)
{
	r1 = Scope[686][7]["util"]["Type"](a0)
	if (r1 === "Object")
	{
		r0 = <invalid-map:6c666552["get"](a0, Symbol[<invalid-map:72657469])
		if (!Scope[686][9]["types"]["isProxy"](a0))
		{
			if (r0 === Scope[686][18]["prototype"][<invalid-map:72746e65])
			{
				try
				{
					r2 = Scope[686][20](a0)
					return r2["entriesList"]
				}
				catch {}
				ACCU = null
				ACCU = <context>
			}
		}
		ACCU = typeof(r0) == "function"
		if (typeof(r0) == "function")
		{
			r6 = r0["bind"]
			r6 = r6(a0)
			r3 = a0
			r4 = a1
			r5 = a2
			ACCU = Scope[686][7]["converters"]["sequence<sequence<ByteString"](r3, r4, r5, r6)
		}
		else
		{
			r3 = a0
			r4 = a1
			r5 = a2
			ACCU = Scope[686][7]["converters"]["record<ByteString, ByteString"](r3, r4, r5)
		}
		return ACCU
	}
	throw Scope[686][7]["errors"]["conversionFailed"]({"prefix": "Headers constructor", "argument": "Argument 1", "types": ["sequence<sequence<ByteString", "record<ByteString, ByteString"]})
}
function func_unknown_1251694(a0, a1)
{
	r1 = a0
	r3 = a1
	ACCU = Scope[1][12](r1, Scope[686][3], r3)
	return undefined
}
function func_unknown_1251655(a0)
{
	return Scope[1][10](a0, Scope[686][3])
}
function func_unknown_1251618(a0, a1)
{
	r1 = a0
	r3 = a1
	ACCU = Scope[1][12](r1, Scope[686][2], r3)
	return undefined
}
function func_unknown_1251578(a0)
{
	return Scope[1][10](a0, Scope[686][2])
}
function func_unknown_1251468(a0, a1)
{
	if (!a1["depth"] == undefined)
	{
		a1["depth"] = a0
		ACCU = a0
	}
	r0 = "Headers"
	r4 = Scope[1][10](this, Scope[686][3])
	r4 = r4[<invalid-map:72746e65]
	return (r0 + String(Scope[686][9]["formatWithOptions"](a1, r4)))
}
function func_unknown_1251151()
{
	r7 = Scope[1][10](this, Scope[686][3])
	if (r7[Scope[686][11]])
	{
		r7 = Scope[1][10](this, Scope[686][3])
		return r7[Scope[686][11]]
	}
	r0 = []
	r8 = Scope[1][10](this, Scope[686][3])
	r7 = r8["toSortedArray"]
	r1 = r7()
	r7 = Scope[1][10](this, Scope[686][3])
	r2 = r7["cookies"]
	if (r7["cookies"] == null)
	r7 = r2["length"]
		|| (r7 === 1)
	{
		r7 = Scope[1][10](this, Scope[686][3])
		r7[Scope[686][11]] = r1
		return r1
	}
	r3 = 0
	while (true)
	{
		if (!r3 < r1["length"]) break
		r7 = r1[r3]
		r8 = 0
		r4 = r7[0]
		r8 = 1
		r5 = r7[1]
		if (r4 === "set-cookie")
		{
			r6 = 0
			while (true)
			{
				if (!r6 < r2["length"]) break
				r7 = r0[<invalid-map:68737570]
				[0, 0][0] = r4
				[0, 0][1] = r2[r6]
				ACCU = r7([0, 0])
				r6++
				r6 = r6
			}
			continue
		}
		r7 = r0[<invalid-map:68737570]
		[0, 0][0] = r4
		[0, 0][1] = r5
		ACCU = r7([0, 0])
		r3++
		r3 = r3
	}
	r7 = Scope[1][10](this, Scope[686][3])
	r7[Scope[686][11]] = r0
	return r0
}
function func_unknown_1251076()
{
	ACCU = Scope[686][7]["brandCheck"](this, Scope[688][2])
	r1 = Scope[1][10](this, Scope[686][3])
	ACCU = r1["cookies"]
	r0 = r1["cookies"]
	if (r1["cookies"])
	{
		ACCU = Array.from(r0)
	}
	else
	{
		ACCU = []
	}
	return ACCU
}
function func_unknown_1250636(a0, a1)
{
	r1 = unmapped(a0)
	ACCU = Scope[686][7]["brandCheck"](this, Scope[688][2])
	r6 = "Headers.set"
	r4 = r1
	ACCU = Scope[686][7]["argumentLengthCheck"](r4, 2, r6)
	r0 = "Headers.set"
	r6 = "name"
	r4 = a0
	r5 = r0
	a0 = Scope[686][7]["converters"]["ByteString"](r4, r5, r6)
	r6 = "value"
	r4 = a1
	r5 = r0
	a1 = Scope[686][7]["converters"]["ByteString"](r4, r5, r6)
	a1 = Scope[686][13](a1)
	if (Scope[686][5](a0))
	{
		if (!Scope[686][6](a1))
		{
			{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header value"}["prefix"] = r0
			{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header value"}["value"] = a1
			throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header value"})
		}
	}
	else
	{
		{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"}["prefix"] = r0
		{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"}["value"] = a0
		throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"})
	}
	r2 = Scope[1][10](this, Scope[686][2])
	if (r2 === "immutable")
	{
		r3 = "immutable"
		ACCU = TypeError
		throw new TypeError(r3)
	}
	r3 = Scope[1][10](this, Scope[686][3])
	r2 = r3["set"]
	r4 = a0
	r5 = a1
	ACCU = r2(r4, r5, false)
	return undefined
}
function func_unknown_1250388(a0)
{
	r1 = unmapped(a0)
	ACCU = Scope[686][7]["brandCheck"](this, Scope[688][2])
	r6 = "Headers.has"
	r4 = r1
	ACCU = Scope[686][7]["argumentLengthCheck"](r4, 1, r6)
	r0 = "Headers.has"
	r6 = "name"
	r4 = a0
	r5 = r0
	a0 = Scope[686][7]["converters"]["ByteString"](r4, r5, r6)
	if (!Scope[686][5](a0))
	{
		{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"}["prefix"] = r0
		{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"}["value"] = a0
		throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"})
	}
	r3 = Scope[1][10](this, Scope[686][3])
	r2 = r3[<undefined]
	return r2(a0, false)
}
function func_unknown_1250145(a0)
{
	r1 = unmapped(a0)
	ACCU = Scope[686][7]["brandCheck"](this, Scope[688][2])
	r6 = "Headers.get"
	r4 = r1
	ACCU = Scope[686][7]["argumentLengthCheck"](r4, 1, r6)
	r0 = "Headers.get"
	r6 = "name"
	r4 = a0
	r5 = r0
	a0 = Scope[686][7]["converters"]["ByteString"](r4, r5, r6)
	if (!Scope[686][5](a0))
	{
		{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"}["prefix"] = r0
		{"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"}["value"] = a0
		throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": <uninitialized_value, "value": <uninitialized_value, "type": "header name"})
	}
	r3 = Scope[1][10](this, Scope[686][3])
	r2 = r3["get"]
	return r2(a0, false)
}
function func_unknown_1249809(a0)
{
	r0 = unmapped(a0)
	ACCU = Scope[686][7]["brandCheck"](this, Scope[688][2])
	r5 = "Headers.delete"
	r3 = r0
	ACCU = Scope[686][7]["argumentLengthCheck"](r3, 1, r5)
	r4 = "Headers.delete"
	r5 = "name"
	r3 = a0
	a0 = Scope[686][7]["converters"]["ByteString"](r3, r4, r5)
	if (!Scope[686][5](a0))
	{
		{"prefix": "Headers.delete", "value": <uninitialized_value, "type": "header name"}["value"] = a0
		throw Scope[686][7]["errors"]["invalidArgument"]({"prefix": "Headers.delete", "value": <uninitialized_value, "type": "header name"})
	}
	r1 = Scope[1][10](this, Scope[686][2])
	if (r1 === "immutable")
	{
		r2 = "immutable"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r2 = Scope[1][10](this, Scope[686][3])
	r1 = r2[<undefined]
	if (r1(a0, false))
	{
		r2 = Scope[1][10](this, Scope[686][3])
		r1 = r2[<invalid-map:656c6564]
		ACCU = r1(a0, false)
	}
	return undefined
}
function func_unknown_1249603(a0, a1)
{
	r1 = unmapped(a0)
	ACCU = Scope[686][7]["brandCheck"](this, Scope[688][2])
	r6 = "Headers.append"
	r4 = r1
	ACCU = Scope[686][7]["argumentLengthCheck"](r4, 2, r6)
	r0 = "Headers.append"
	r6 = "name"
	r4 = a0
	r5 = r0
	a0 = Scope[686][7]["converters"]["ByteString"](r4, r5, r6)
	r6 = "value"
	r4 = a1
	r5 = r0
	a1 = Scope[686][7]["converters"]["ByteString"](r4, r5, r6)
	r3 = this
	r4 = a0
	r5 = a1
	return Scope[686][15](r3, r4, r5)
}
function func_unknown_1249407(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = Scope[1][11](this, Scope[686][2])
	ACCU = Scope[1][11](this, Scope[686][3])
	ACCU = Scope[686][7]["util"]["markAsUncloneable"](this)
	if (!(r0 === Scope[686][4]))
	{
		r4 = new Scope[686][17](r0)
		r2 = this
		ACCU = Scope[1][12](r2, Scope[686][3], r4)
		r4 = "none"
		r2 = this
		ACCU = Scope[1][12](r2, Scope[686][2], r4)
		if (!(r0 === undefined))
		{
			r4 = "Headers contructor"
			r5 = "init"
			r3 = r0
			r0 = Scope[686][7]["converters"]["HeadersInit"](r3, r4, r5)
			ACCU = Scope[686][14](this, r0)
		}
	}
	return undefined
}
function func_unknown_1248866()
{
	r17 = this[Scope[686][10]]
	r0 = r17["size"]
	ACCU = Array
	r1 = new Array(r0)
	if (r0 <= 32)
	{
		if (r0 === 0)
		{
			return r1
		}
		r18 = this[Scope[686][10]]
		r8 = r18[Symbol[<invalid-map:72657469]]()
		r17 = r8["next"]
		r17 = r17()
		r9 = r17["value"]
		[0, 0][0] = r9[0]
		r21 = r9[1]
		[0, 0][1] = r21["value"]
		r1[0] = [0, 0]
		r18 = r9[1]
		r18 = !(r18["value"] === null)
		ACCU = Scope[686][8](r18)
		r10 = 1
		r11 = 0
		r12 = 0
		r13 = 0
		r14 = 0
		r15 = undefined
		r16 = undefined
		while (true)
		{
			if (!r10 < r0) break
			r17 = r8["next"]
			r17 = r17()
			r16 = r17["value"]
			[0, 0][0] = r16[0]
			r21 = r16[1]
			[0, 0][1] = r21["value"]
			r1[r10] = [0, 0]
			r18 = !([0, 0][1] === null)
			ACCU = Scope[686][8](r18)
			r13 = 0
			r12 = r10
			ACCU = r12
			while (true)
			{
				if (!r13 < r12) break
				r14 = (r13 + ((r12 - r13) >> 1))
				r17 = r1[r14]
				r17 = r17[0]
				if (r17 <= r15[0])
				{
					r13 = (r14 + 1)
					continue
				}
				r12 = r14
				ACCU = r12
			}
			if (r10 === r14) continue
			r11 = r10
			ACCU = r11
			while (true)
			{
				if (!r11 > r13) break
				ACCU = r11
				r11--
				r18 = r11
				r11 = r11
				r1[r18] = r1[ACCU]
			}
			r1[r13] = [0, 0]
			r10++
			r10 = r10
		}
		r17 = r8["next"]
		r17 = r17()
		if (!r17["done"])
		{
			r18 = "Unreachable"
			ACCU = TypeError
			throw new TypeError(r18)
		}
		return r1
	}
	r3 = 0
	r19 = this[Scope[686][10]]
	r18 = GetIterator(r19)
	r17 = r18["next"]
	r19 = false
	ACCU = null
	r22 = null
	r23 = <context>
	try
	{
		while (true)
		{
			r19 = true
			r24 = r17()
			if (r24["done"]) break
			r24 = r24["value"]
			r19 = false
			r2 = r24
			r25 = 0
			r6 = r24[0]
			r25 = 1
			r26 = r24[1]
			r7 = r26["value"]
			r25 = Number(r3)
			Number(r3)++
			r3 = Number(r3)
			[0, 0][0] = r6
			[0, 0][1] = r7
			r1[r25] = [0, 0]
			r25 = !(r7 === null)
			ACCU = Scope[686][8](r25)
		}
		ACCU = -1
		r21 = -1
		r20 = -1
	}
	catch
	{
		r21 = ACCU
		r20 = 0
		r22 = null
	}
	if (!r19)
	{
		r24 = <context>
		try
		{
			if (!r18["return"] == undefined)
			{
				r25 = r18["return"]
				ACCU = r25()
			}
			catch {}
		}
	}
	if (r20 === 0)
	{
		ACCU = r22
		throw r21
	}
	r17 = r1[<invalid-map:74726f73]
	return r17(Scope[686][16])
}
function func_unknown_1248685()
{
	r0 = []
	r11 = this[Scope[686][10]]
	r11 = r11["size"]
	if (!r11 === 0)
	{
		r13 = this[Scope[686][10]]
		r12 = GetIterator(r13)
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
				r19 = 0
				r6 = r18[0]
				r19 = 1
				r20 = r18[1]
				r7 = r20["name"]
				r8 = r20["value"]
				ACCU = r6 === "set-cookie"
				if (r6 === "set-cookie")
				{
					r20 = this["cookies"]
					r19 = GetIterator(r20)
					r18 = r19["next"]
					r20 = false
					ACCU = null
					r23 = null
					r24 = <context>
					try
					{
						while (true)
						{
							r20 = true
							r25 = r18()
							if (r25["done"]) break
							r25 = r25["value"]
							r20 = false
							r1 = r25
							r10 = r1
							r25 = r0[<invalid-map:68737570]
							[0, 0][0] = r7
							[0, 0][1] = r1
							ACCU = r25([0, 0])
							ACCU = -1
							r22 = -1
							r21 = -1
						}
						catch
						{
							r22 = ACCU
							r21 = 0
							r23 = null
						}
						if (!r20)
						{
							r25 = <context>
							try
							{
								if (!r19["return"] == undefined)
								{
									r26 = r19["return"]
									ACCU = r26()
								}
								catch {}
								if (r21 === 0)
								{
									ACCU = r23
									r14 = 0
									r16 = null
									r15 = r22
									break
									continue
									r18 = r0[<invalid-map:68737570]
									[0, 0][0] = r7
									[0, 0][1] = r8
									ACCU = r18([0, 0])
								}
								r15 = -1
								r14 = -1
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
	}
	return r0
}
function func_unknown_1248643()
{
	r1 = this[Scope[686][10]]
	r0 = r1[<invalid-map:756c6176]
	return r0()
}
function func_unknown_1248539()
{
	r0 = {}
	r6 = this[Scope[686][10]]
	r6 = r6["size"]
	if (!r6 === 0)
	{
		r7 = this[Scope[686][10]]
		r6 = r7[<invalid-map:756c6176]
		r8 = r6()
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
				r1 = r13
				r4 = r13["name"]
				r5 = r13["value"]
				ACCU = r5
				r0[r4] = r5
			}
			ACCU = -1
			r10 = -1
			r9 = -1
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
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
	}
	return r0
}
function func_unknown_1248477()
{
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	r6 = _CreateJSGeneratorObject(<closure>, r7)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r6
	}
	case (1):
	{
		return r6
	}
	case (0):
	{}
	r8 = this[Scope[686][10]]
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
			r1 = r13
			r14 = 0
			r4 = r13[0]
			r14 = 1
			r15 = r13[1]
			r5 = r15["value"]
			[0, 0][0] = r4
			[0, 0][1] = r5
			r13 = _CreateIterResultObject([0, 0], false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r13
			}
			case (1):
			{
				r9 = 1
				r10 = r13
				break
			}
			case (0):
			{}
			ACCU = r13
		}
		ACCU = -1
		r10 = -1
		r9 = -1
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
	return undefined
}
function func_unknown_1248375(a0, a1)
{
	r2 = this[Scope[686][10]]
	r1 = r2["get"]
	ACCU = a1
	if (a1)
	{
		ACCU = a0
	}
	else
	{
		r3 = a0[<invalid-map:6f4c6f74]
		ACCU = r3()
	}
	r3 = ACCU
	r0 = r1(r3)
	ACCU = r1(r3) == null
	if (r1(r3) == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["value"]
	}
	if (!ACCU == undefined)
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_1248274(a0, a1)
{
	this[Scope[686][11]] = null
	if (!a1)
	{
		r0 = a0[<invalid-map:6f4c6f74]
		a0 = r0()
	}
	if (a0 === "set-cookie")
	{
		this["cookies"] = null
		ACCU = null
	}
	r1 = this[Scope[686][10]]
	r0 = r1[<invalid-map:656c6564]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_1248150(a0, a1, a2)
{
	this[Scope[686][11]] = null
	ACCU = a2
	if (a2)
	{
		ACCU = a0
	}
	else
	{
		r1 = a0[<invalid-map:6f4c6f74]
		ACCU = r1()
	}
	r0 = ACCU
	if (r0 === "set-cookie")
	{
		[0][0] = a1
		this["cookies"] = [0]
		ACCU = [0]
	}
	r2 = this[Scope[686][10]]
	r1 = r2["set"]
	{"name": <uninitialized_value, "value": <uninitialized_value}["name"] = a0
	{"name": <uninitialized_value, "value": <uninitialized_value}["value"] = a1
	ACCU = r1(r0, {"name": <uninitialized_value, "value": <uninitialized_value})
	return undefined
}
function func_unknown_1247891(a0, a1, a2)
{
	this[Scope[686][11]] = null
	ACCU = a2
	if (a2)
	{
		ACCU = a0
	}
	else
	{
		r3 = a0[<invalid-map:6f4c6f74]
		ACCU = r3()
	}
	r0 = ACCU
	r4 = this[Scope[686][10]]
	r3 = r4["get"]
	r1 = r3(r0)
	if (r3(r0))
	{
		ACCU = r0 === <undefined
		if (r0 === <undefined)
		{
			ACCU = ";"
		}
		else
		{
			ACCU = ","
		}
		r2 = ACCU
		r4 = this[Scope[686][10]]
		r3 = r4["set"]
		{"name": <uninitialized_value, "value": <uninitialized_value}["name"] = r1["name"]
		r7 = String(r1["value"])
		r7 = (r7 + String(r2))
		{"name": <uninitialized_value, "value": <uninitialized_value}["value"] = (r7 + String(a1))
		ACCU = r3(r0, {"name": <uninitialized_value, "value": <uninitialized_value})
	}
	else
	{
		r4 = this[Scope[686][10]]
		r3 = r4["set"]
		{"name": <uninitialized_value, "value": <uninitialized_value}["name"] = a0
		{"name": <uninitialized_value, "value": <uninitialized_value}["value"] = a1
		ACCU = r3(r0, {"name": <uninitialized_value, "value": <uninitialized_value})
	}
	if (r0 === "set-cookie")
	{
		ACCU = this["cookies"]
		if (!this["cookies"] == undefined)
		{
			r5 = []
			this["cookies"] = []
			ACCU = r5
		}
		r4 = ACCU
		r3 = r4[<invalid-map:68737570]
		ACCU = r3(a1)
	}
	return undefined
}
function func_unknown_1247835()
{
	r1 = this[Scope[686][10]]
	r0 = r1[<invalid-map:61656c63]
	ACCU = r0()
	this[Scope[686][11]] = null
	this["cookies"] = null
	return undefined
}
function func_unknown_1247784(a0, a1)
{
	r1 = this[Scope[686][10]]
	r0 = r1["has"]
	ACCU = a1
	if (a1)
	{
		ACCU = a0
	}
	else
	{
		r2 = a0[<invalid-map:6f4c6f74]
		ACCU = r2()
	}
	r2 = ACCU
	return r0(r2)
}
function func_unknown_1247612(a0)
{
	r0 = Scope[1][7]
	r2 = "cookies"
	r1 = this
	ACCU = Scope[1][7](r1, r2, null)
	if (a0 instanceof Scope[687][2])
	{
		r3 = a0[Scope[686][10]]
		ACCU = Map
		this[Scope[686][10]] = new Map(r3)
		this[Scope[686][11]] = a0[Scope[686][11]]
		ACCU = a0["cookies"]
		r0 = this
		if (a0["cookies"] == null)
		{
			ACCU = null
		}
		else
		{
			ACCU = Array.from(a0["cookies"])
		}
		r1 = ACCU
		r0["cookies"] = ACCU
		ACCU = r1
	}
	else
	{
		ACCU = Map
		this[Scope[686][10]] = new Map(r0)
		this[Scope[686][11]] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1247565(a0, a1)
{
	r0 = a0[0]
	ACCU = r0 < a1[0]
	if (r0 < a1[0])
	{
		ACCU = -1
	}
	else
	{
		ACCU = 1
	}
	return ACCU
}
