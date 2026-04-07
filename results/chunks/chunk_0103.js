function func_unknown_1260711()
{
	r0 = Scope[679][2][<invalid-map:65726564]()
	if (!Scope[679][2][<invalid-map:65726564]() == undefined)
	{
		ACCU = Scope[675][34][<invalid-map:65726e75](Scope[679][3])
		r6 = this[<undefined]
		r8 = "abort"
		r9 = Scope[679][3]
		ACCU = r6(r8, Scope[679][3])
		r6 = r0["abort"]
		r8 = this[<invalid-map:73616572]
		ACCU = r6(r8)
		r7 = Scope[675][35]
		r6 = Scope[675][35]["get"]
		r8 = r0["signal"]
		r2 = Scope[675][35]["get"](r8)
		if (!Scope[675][35]["get"](r8) == undefined)
		{
			r6 = r2["size"]
			if (!r6 === 0)
			{
				r7 = GetIterator(r2)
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
						r4 = r1
						r13 = r4[<invalid-map:65726564]
						r5 = r13()
						if (!!(r13() === undefined)) continue
						r13 = r5["abort"]
						r15 = this[<invalid-map:73616572]
						ACCU = r13(r15)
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
				r6 = r2[<invalid-map:61656c63]
				ACCU = r6()
			}
			r8 = r0["signal"]
			ACCU = Scope[675][35][<invalid-map:656c6564](r8)
		}
	}
	return undefined
}
function func_unknown_1259267()
{
	r0 = Scope[1]
	Scope[680][2] = null
	Scope[680][3] = null
	Scope[680][4] = null
	Scope[680][5] = null
	if (Scope[1][2373])
	{
		return Scope[1][2372]
	}
	Scope[1][2373] = 1
	Scope[680][2] = Scope[1][1841]["kConnected"]
	Scope[680][3] = Scope[1][1841]["kSize"]
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_1259341, null, func_unknown_1259363)
	Scope[680][4] = func_unknown_1259341
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_1259448, null, func_unknown_1259477, func_unknown_1259562)
	Scope[680][5] = func_unknown_1259448
	Scope[1][2372] = func_unknown_1259586
	return Scope[1][2372]
}
function func_unknown_1259586()
{
	if (process["env"]["NODE_V8_COVERAGE"])
	r2 = "v18"
	ACCU = process["version"][<invalid-map:72617473](r2)
		&& (process["version"][<invalid-map:72617473](r2))
	{
		r2 = "Using compatibility WeakRef and FinalizationRegistry"
		ACCU = process["_rawDebug"](r2)
		{"WeakRef": <uninitialized_value, "FinalizationRegistry": <uninitialized_value}["WeakRef"] = Scope[680][4]
		{"WeakRef": <uninitialized_value, "FinalizationRegistry": <uninitialized_value}["FinalizationRegistry"] = Scope[680][5]
		ACCU = {"WeakRef": <uninitialized_value, "FinalizationRegistry": <uninitialized_value}
	}
	else
	{
		{"WeakRef": <uninitialized_value, "FinalizationRegistry": <uninitialized_value}["WeakRef"] = WeakRef
		{"WeakRef": <uninitialized_value, "FinalizationRegistry": <uninitialized_value}["FinalizationRegistry"] = FinalizationRegistry
		ACCU = {"WeakRef": <uninitialized_value, "FinalizationRegistry": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_1259562(a0)
{
	return undefined
}
function func_unknown_1259477(a0, a1)
{
	r0 = Scope[680]
	Scope[681][2] = this
	Scope[681][4] = a0
	Scope[681][3] = a1
	if (Scope[681][4]["on"])
	{
		r3 = "disconnect"
		ACCU = Scope[681][4]["on"](r3, func_unknown_1259507)
	}
	return undefined
}
function func_unknown_1259507()
{
	if (Scope[681][4][Scope[680][2]] === 0)
	{
		if (Scope[681][4][Scope[680][3]] === 0)
		{
			ACCU = Scope[681][2]["finalizer"](Scope[681][3])
		}
	}
	return undefined
}
function func_unknown_1259448(a0)
{
	this["finalizer"] = a0
	return undefined
}
function func_unknown_1259363()
{
	r0 = this["value"]
	r0 = r0[Scope[680][2]]
	if (r0 === 0)
	r0 = this["value"]
	r0 = r0[Scope[680][3]]
	ACCU = r0 === 0
		&& (r0 === 0)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = this["value"]
	}
	return ACCU
}
function func_unknown_1259341(a0)
{
	this["value"] = a0
	return undefined
}
function func_unknown_1252859()
{
	r5 = Scope[1]
	Scope[682][2] = null
	Scope[682][3] = null
	Scope[682][4] = null
	Scope[682][5] = null
	Scope[682][6] = null
	Scope[682][7] = null
	Scope[682][8] = null
	Scope[682][9] = null
	Scope[682][10] = null
	Scope[682][11] = null
	Scope[682][12] = null
	Scope[682][13] = null
	Scope[682][14] = null
	Scope[682][15] = null
	Scope[682][16] = null
	Scope[682][17] = null
	Scope[682][18] = null
	Scope[682][19] = null
	Scope[682][20] = null
	Scope[682][21] = null
	Scope[682][22] = null
	Scope[682][23] = null
	Scope[682][24] = null
	Scope[682][25] = null
	Scope[682][26] = null
	Scope[682][27] = null
	Scope[682][28] = null
	Scope[682][29] = null
	Scope[682][30] = null
	Scope[682][31] = null
	Scope[682][32] = null
	Scope[682][33] = null
	Scope[682][34] = func_unknown_1255872
	Scope[682][35] = func_unknown_1256019
	Scope[682][36] = func_unknown_1256318
	Scope[682][37] = func_unknown_1256498
	Scope[682][38] = func_unknown_1256649
	Scope[682][39] = func_unknown_1257217
	Scope[682][40] = func_unknown_1257918
	if (Scope[1][2370])
	{
		return Scope[1][2369]
	}
	Scope[1][2370] = 1
	r6 = Scope[1][2368]()
	Scope[682][2] = r6[<undefined]
	Scope[682][3] = r6["HeadersList"]
	Scope[682][4] = r6[<invalid-map:6c6c6966]
	Scope[682][5] = r6["getHeadersGuard"]
	Scope[682][6] = r6["setHeadersGuard"]
	Scope[682][7] = r6["setHeadersList"]
	r6 = Scope[1][1975]()
	Scope[682][8] = r6["extractBody"]
	Scope[682][9] = r6["cloneBody"]
	r0 = r6["mixinBody"]
	Scope[682][10] = r6["hasFinalizationRegistry"]
	Scope[682][11] = r6["streamRegistry"]
	Scope[682][12] = r6["bodyUnusable"]
	Scope[682][13] = Scope[1][1876]
	Scope[682][14] = Scope[1][37]
	r6 = Scope[1][1960]()
	Scope[682][15] = r6["isValidReasonPhrase"]
	Scope[682][16] = r6["isCancelled"]
	Scope[682][17] = r6["isAborted"]
	Scope[682][18] = r6["isBlobLike"]
	Scope[682][19] = r6["serializeJavascriptValueToJSONString"]
	Scope[682][20] = r6["isErrorLike"]
	Scope[682][21] = r6["isomorphicEncode"]
	Scope[682][22] = r6["environmentSettingsObject"]
	r6 = Scope[1][1948]()
	Scope[682][23] = r6["redirectStatusSet"]
	Scope[682][24] = r6["nullBodyStatus"]
	r6 = Scope[1][1963]()
	Scope[682][25] = r6["kState"]
	Scope[682][26] = r6["kHeaders"]
	r6 = Scope[1][1957]()
	Scope[682][27] = r6["webidl"]
	r6 = Scope[1][1969]()
	r2 = r6[<undefined]
	r6 = Scope[1][1954]()
	Scope[682][28] = r6["URLSerializer"]
	Scope[682][29] = Scope[1][1841]["kConstruct"]
	Scope[682][30] = Scope[1][40]
	Scope[682][31] = Scope[1][37]["types"]
	r7 = "utf-8"
	ACCU = <undefined
	Scope[682][32] = new <undefined(r7)
	r6 = Scope[682]
	Scope[683][2] = null
	r8 = <ClassBoilerplate
	r24 = ToName(Scope[682][14]["inspect"]["custom"])
	ACCU = DefineClass(r8, func_unknown_1254202, null, func_unknown_1253497, func_unknown_1253537, func_unknown_1253764, func_unknown_1254500, func_unknown_1254551, func_unknown_1254662, func_unknown_1254728, func_unknown_1254780, func_unknown_1254866, func_unknown_1254927, func_unknown_1254974, func_unknown_1255055, func_unknown_1255142, r24, func_unknown_1255331)
	Scope[683][2] = func_unknown_1254202
	Scope[682][33] = Scope[682]
	ACCU = r0(Scope[682][33])
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["type"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["url"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}[<invalid-map:74617473] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["ok"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["redirected"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["statusText"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["headers"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["clone"] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}[<undefined] = Scope[682][13]["kEnumerableProperty"]
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}["bodyUsed"] = Scope[682][13]["kEnumerableProperty"]
	r10 = ToName(Symbol[<invalid-map:74536f74])
	{"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value}[r10] = {"value": <undefined, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](Scope[682][33]["prototype"], {"type": <uninitialized_value, "url": <uninitialized_value, <invalid-map:74617473: <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, "clone": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value})
	{"json": <uninitialized_value, "redirect": <uninitialized_value, "error": <uninitialized_value}["json"] = Scope[682][13]["kEnumerableProperty"]
	{"json": <uninitialized_value, "redirect": <uninitialized_value, "error": <uninitialized_value}["redirect"] = Scope[682][13]["kEnumerableProperty"]
	{"json": <uninitialized_value, "redirect": <uninitialized_value, "error": <uninitialized_value}["error"] = Scope[682][13]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[682][33], {"json": <uninitialized_value, "redirect": <uninitialized_value, "error": <uninitialized_value})
	Scope[682][27]["converters"][<undefined] = Scope[682][27]["interfaceConverter"](<undefined)
	Scope[682][27]["converters"][<undefined] = Scope[682][27]["interfaceConverter"](r2)
	Scope[682][27]["converters"][<undefined] = Scope[682][27]["interfaceConverter"](<undefined)
	Scope[682][27]["converters"]["XMLHttpRequestBodyInit"] = func_unknown_1258315
	Scope[682][27]["converters"]["BodyInit"] = func_unknown_1258683
	{"key": <invalid-map:74617473, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[682][27]["converters"]["unsigned short"]
	{"key": <invalid-map:74617473, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1258957
	[0, 0, 0][0] = {"key": <invalid-map:74617473, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "statusText", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[682][27]["converters"]["ByteString"]
	{"key": "statusText", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1259031
	[0, 0, 0][1] = {"key": "statusText", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "headers", "converter": <uninitialized_value}["converter"] = Scope[682][27]["converters"]["HeadersInit"]
	[0, 0, 0][2] = {"key": "headers", "converter": <uninitialized_value}
	Scope[682][27]["converters"]["ResponseInit"] = Scope[682][27]["dictionaryConverter"]([0, 0, 0])
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["isNetworkError"] = func_unknown_1256446
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["makeNetworkError"] = Scope[682][36]
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["makeResponse"] = Scope[682][35]
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["makeAppropriateNetworkError"] = func_unknown_1257016
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["filterResponse"] = Scope[682][38]
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}[<undefined] = Scope[682][33]
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["cloneResponse"] = Scope[682][34]
	{"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}["fromInnerResponse"] = Scope[682][40]
	Scope[1][2369] = {"isNetworkError": <uninitialized_value, "makeNetworkError": <uninitialized_value, "makeResponse": <uninitialized_value, "makeAppropriateNetworkError": <uninitialized_value, "filterResponse": <uninitialized_value, <undefined: <uninitialized_value, "cloneResponse": <uninitialized_value, "fromInnerResponse": <uninitialized_value}
	return Scope[1][2369]
}
function func_unknown_1259031()
{
	return ""
}
function func_unknown_1258957()
{
	return 200
}
function func_unknown_1258683(a0, a1, a2)
{
	ACCU = a0 instanceof <undefined
	if (a0 instanceof <undefined)
	{
		r2 = a0
		r3 = a1
		r4 = a2
		ACCU = Scope[682][27]["converters"][<undefined](r2, r3, r4)
	}
	else
	{
		if (!a0 == null)
		ACCU = a0[Symbol[<invalid-map:6e797361]]
			&& (a0[Symbol[<invalid-map:6e797361]])
		{
			ACCU = a0
		}
		else
		{
			r2 = a0
			r3 = a1
			r4 = a2
			ACCU = Scope[682][27]["converters"]["XMLHttpRequestBodyInit"](r2, r3, r4)
		}
	}
	return ACCU
}
function func_unknown_1258315(a0, a1, a2)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		r2 = a0
		r3 = a1
		r4 = a2
		ACCU = Scope[682][27]["converters"]["USVString"](r2, r3, r4)
	}
	else
	{
		ACCU = Scope[682][18](a0)
		if (Scope[682][18](a0))
		{
			r2 = a0
			r3 = a1
			r4 = a2
			ACCU = Scope[682][27]["converters"][<undefined](r2, r3, r4, {"strict": <false})
		}
		else
		{
			if (ArrayBuffer[<invalid-map:69567369](a0))
				|| (Scope[682][31]["isArrayBuffer"](a0))
			{
				r2 = a0
				r3 = a1
				r4 = a2
				ACCU = Scope[682][27]["converters"]["BufferSource"](r2, r3, r4)
			}
			else
			{
				if (Scope[682][13]["isFormDataLike"](a0))
				{
					r2 = a0
					r3 = a1
					r4 = a2
					ACCU = Scope[682][27]["converters"][<undefined](r2, r3, r4, {"strict": <false})
				}
				else
				{
					if (a0 instanceof <undefined)
					{
						r2 = a0
						r3 = a1
						r4 = a2
						ACCU = Scope[682][27]["converters"][<undefined](r2, r3, r4)
					}
					else
					{
						r2 = a0
						r3 = a1
						r4 = a2
						ACCU = Scope[682][27]["converters"]["DOMString"](r2, r3, r4)
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_1255331(a0, a1)
{
	if (a1["depth"] === null)
	{
		a1["depth"] = 2
		ACCU = 2
	}
	if (!a1["colors"] == undefined)
	{
		a1["colors"] = true
		ACCU = true
	}
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}[<invalid-map:74617473] = this[<invalid-map:74617473]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["statusText"] = this["statusText"]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["headers"] = this["headers"]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}[<undefined] = this[<undefined]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["bodyUsed"] = this["bodyUsed"]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["ok"] = this["ok"]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["redirected"] = this["redirected"]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["type"] = this["type"]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value}["url"] = this["url"]
	r1 = "Response"
	return (r1 + String(Scope[682][14]["formatWithOptions"](a1, {<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "ok": <uninitialized_value, "redirected": <uninitialized_value, "type": <uninitialized_value, "url": <uninitialized_value})))
}
function func_unknown_1255142()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	if (Scope[682][12](this))
	{
		throw Scope[682][27]["errors"]["exception"]({"header": "Response.clone", "message": "Body has already been consumed."})
	}
	r2 = this[Scope[682][25]]
	r0 = Scope[682][34](r2)
	r4 = this[Scope[682][26]]
	r3 = Scope[682][5](r4)
	return Scope[682][40](r0, r3)
}
function func_unknown_1255055()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	ACCU = r0[<undefined]
	//ToBoolean
	if (r0[<undefined])
	{
		r2 = this[Scope[682][25]]
		r2 = r2[<undefined]
		r2 = r2["stream"]
		ACCU = Scope[682][13]["isDisturbed"](r2)
	}
	return ACCU
}
function func_unknown_1254974()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	ACCU = r0[<undefined]
	if (r0[<undefined])
	{
		r0 = this[Scope[682][25]]
		r0 = r0[<undefined]
		ACCU = r0["stream"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_1254927()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	return this[Scope[682][26]]
}
function func_unknown_1254866()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	return r0["statusText"]
}
function func_unknown_1254780()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	r0 = r0[<invalid-map:74617473]
	ACCU = r0 >= 200
	if (r0 >= 200)
	{
		r0 = this[Scope[682][25]]
		r0 = r0[<invalid-map:74617473]
		ACCU = r0 <= 299
	}
	return ACCU
}
function func_unknown_1254728()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	return r0[<invalid-map:74617473]
}
function func_unknown_1254662()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	r0 = r0["urlList"]
	r0 = r0["length"]
	return r0 > 1
}
function func_unknown_1254551()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r2 = this[Scope[682][25]]
	r0 = r2["urlList"]
	ACCU = r0[(r0["length"] - 1)]
	if (!r0[(r0["length"] - 1)] == undefined)
	{
		ACCU = null
	}
	r1 = ACCU
	if (ACCU == null)
	{
		ACCU = ""
	}
	else
	{
		ACCU = Scope[682][28](r1, true)
	}
	return ACCU
}
function func_unknown_1254500()
{
	ACCU = Scope[682][27]["brandCheck"](this, Scope[683][2])
	r0 = this[Scope[682][25]]
	return r0["type"]
}
function func_unknown_1253764(a0, a1)
{
	r2 = unmapped(a0)
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = 302
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r10 = "Response.redirect"
	r8 = r2
	ACCU = Scope[682][27]["argumentLengthCheck"](r8, 1, r10)
	r0 = Scope[682][27]["converters"]["USVString"](r0)
	r1 = Scope[682][27]["converters"]["unsigned short"](r1)
	ACCU = undefined
	r3 = undefined
	r6 = <context>
	try
	{
		ACCU = <undefined
		r8 = r0
		ACCU = new <undefined(r8, Scope[682][22]["settingsObject"]["baseUrl"])
		r3 = new <undefined(r8, Scope[682][22]["settingsObject"]["baseUrl"])
	}
	catch
	{
		r7 = ACCU
		ACCU = null
		r7 = Scope[683]
		r9 = "Failed to parse URL from"
		r9 = (r9 + String(r0))
		{"cause": <uninitialized_value}["cause"] = Scope[684][2]
		ACCU = TypeError
		throw new TypeError(r9, {"cause": <uninitialized_value})
	}
	if (!Scope[682][23]["has"](r1))
	{
		r7 = "Invalid status code"
		r7 = (r7 + String(r1))
		ACCU = RangeError
		throw new RangeError(r7)
	}
	r8 = {}
	r7 = Scope[682][35](r8)
	r8 = "immutable"
	r4 = Scope[682][40](r7, r8)
	r6 = r4[Scope[682][25]]
	r6[<invalid-map:74617473] = r1
	r7 = Scope[682][28](r3)
	r5 = Scope[682][21](r7)
	r7 = r4[Scope[682][25]]
	r7 = r7["headersList"]
	r6 = r7[<undefined]
	r8 = <undefined
	r9 = r5
	ACCU = r6(r8, r9, true)
	return r4
}
function func_unknown_1253537(a0, a1)
{
	r2 = unmapped(a0)
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r10 = "Response.json"
	r8 = r2
	ACCU = Scope[682][27]["argumentLengthCheck"](r8, 1, r10)
	if (!(r1 === null))
	{
		r1 = Scope[682][27]["converters"]["ResponseInit"](r1)
	}
	r8 = Scope[682][19](r0)
	r3 = Scope[682][32]["encode"](r8)
	r4 = Scope[682][8](r3)
	r8 = {}
	r7 = Scope[682][35](r8)
	r8 = "response"
	r5 = Scope[682][40](r7, r8)
	{<undefined: <uninitialized_value, "type": "application/json"}[<undefined] = r4[0]
	r7 = r5
	r8 = r1
	ACCU = Scope[682][39](r7, r8, {<undefined: <uninitialized_value, "type": "application/json"})
	return r5
}
function func_unknown_1253497()
{
	r1 = Scope[682][36]()
	r2 = "immutable"
	return Scope[682][40](r1, r2)
}
function func_unknown_1254202(a0, a1)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = Scope[682][27]["util"]["markAsUncloneable"](this)
	if (r0 === Scope[682][29])
	{
		return undefined
	}
	if (!(r0 === null))
	{
		r0 = Scope[682][27]["converters"]["BodyInit"](r0)
	}
	r1 = Scope[682][27]["converters"]["ResponseInit"](r1)
	r8 = {}
	this[Scope[682][25]] = Scope[682][35](r8)
	ACCU = Scope[682][2]
	this[Scope[682][26]] = new Scope[682][2](Scope[682][29])
	r6 = this[Scope[682][26]]
	r7 = "response"
	ACCU = Scope[682][6](r6, r7)
	r6 = this[Scope[682][26]]
	r7 = this[Scope[682][25]]
	r7 = r7["headersList"]
	ACCU = Scope[682][7](r6, r7)
	r2 = null
	if (!r0 == null)
	{
		r5 = Scope[682][8](r0)
		r7 = GetIterator(r5)
		r6 = r7["next"]
		r8 = false
		ACCU = null
		r11 = null
		r12 = <context>
		try
		{
			if (!false)
			r8 = true
			r13 = r6()
			ACCU = r13["done"]
				&& (!r13["done"])
			{
				r13 = r13["value"]
				r8 = false
				ACCU = r13
			}
			else
			{
				r3 = undefined
				if (!r8)
				r8 = true
				r13 = r6()
					&& (!r13["done"])
				{
					r13 = r13["value"]
					r8 = false
					ACCU = r13
				}
				else
				{
					r4 = undefined
					r10 = -1
					r9 = -1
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
			r14 = <context>
			try
			{
				if (!r7["return"] == undefined)
				{
					r15 = r7["return"]
					ACCU = r15()
				}
				catch {}
			}
		}
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
		{<undefined: <uninitialized_value, "type": <uninitialized_value}[<undefined] = r3
		{<undefined: <uninitialized_value, "type": <uninitialized_value}["type"] = r4
		r2 = {<undefined: <uninitialized_value, "type": <uninitialized_value}
		ACCU = {<undefined: <uninitialized_value, "type": <uninitialized_value}
	}
	r6 = this
	r7 = r1
	r8 = r2
	ACCU = Scope[682][39](r6, r7, r8)
	return undefined
}
function func_unknown_1257918(a0, a1)
{
	ACCU = Scope[682][33]
	r1 = new Scope[682][33](Scope[682][29])
	r1[Scope[682][25]] = a0
	ACCU = Scope[682][2]
	r1[Scope[682][26]] = new Scope[682][2](Scope[682][29])
	r3 = r1[Scope[682][26]]
	r4 = a0["headersList"]
	ACCU = Scope[682][7](r3, r4)
	r3 = r1[Scope[682][26]]
	ACCU = Scope[682][6](r3, a1)
	if (Scope[682][10])
	{
		r0 = a0[<undefined]
		ACCU = !(a0[<undefined] == null)
		if (!(a0[<undefined] == null))
		{
			ACCU = r0["stream"]
		}
		if (ACCU)
		{
			r6 = a0[<undefined]
			r6 = r6["stream"]
			ACCU = WeakRef
			r5 = new WeakRef(r6)
			ACCU = Scope[682][11][<invalid-map:69676572](r1, r5)
		}
	}
	return r1
}
function func_unknown_1257217(a0, a1, a2)
{
	if (!a1[<invalid-map:74617473] == null)
	{
		r0 = a1[<invalid-map:74617473]
		if (r0 < 200)
		r0 = a1[<invalid-map:74617473]
			|| (r0 > 599)
		{
			r1 = "init[\"status\"] must be in the range of 200 to 599, inclusive."
			ACCU = RangeError
			throw new RangeError(r1)
		}
	}
	r0 = "statusText"
	if (r0 in a1)
	{
		if (!a1["statusText"] == null)
		{
			r2 = a1["statusText"]
			r1 = String(r2)
			if (!Scope[682][15](r1))
			{
				r1 = "Invalid statusText"
				ACCU = TypeError
				throw new TypeError(r1)
			}
		}
	}
	r0 = <invalid-map:74617473
	if (r0 in a1)
	{
		if (!(a1[<invalid-map:74617473] == null))
		{
			r0 = a0[Scope[682][25]]
			r1 = a1[<invalid-map:74617473]
			r0[<invalid-map:74617473] = a1[<invalid-map:74617473]
			ACCU = r1
		}
	}
	r0 = "statusText"
	if (r0 in a1)
	{
		if (!(a1["statusText"] == null))
		{
			r0 = a0[Scope[682][25]]
			r1 = a1["statusText"]
			r0["statusText"] = a1["statusText"]
			ACCU = r1
		}
	}
	r0 = "headers"
	if (r0 in a1)
	{
		if (!(a1["headers"] == null))
		{
			r1 = a0[Scope[682][26]]
			r2 = a1["headers"]
			ACCU = Scope[682][4](r1, r2)
		}
	}
	if (a2)
	{
		r2 = a0[<invalid-map:74617473]
		if (Scope[682][24][<invalid-map:6c636e69](r2))
		{
			r3 = "Invalid response status code"
			{"header": "Response constructor", "message": <uninitialized_value}["message"] = (r3 + String(a0[<invalid-map:74617473]))
			throw Scope[682][27]["errors"]["exception"]({"header": "Response constructor", "message": <uninitialized_value})
		}
		r0 = a0[Scope[682][25]]
		r0[<undefined] = a2[<undefined]
		if (!(a2["type"] == null))
		{
			r1 = a0[Scope[682][25]]
			r1 = r1["headersList"]
			r0 = r1[<undefined]
			r2 = "content-type"
			if (!(r0(r2, true)))
			{
				r1 = a0[Scope[682][25]]
				r1 = r1["headersList"]
				r0 = r1[<undefined]
				r2 = "content-type"
				r3 = a2["type"]
				ACCU = r0(r2, r3, true)
			}
		}
	}
	return undefined
}
