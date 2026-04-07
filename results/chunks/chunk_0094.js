function func_unknown_1312584(a0)
{
	if (a0 < 0)
	{
		r1 = "Invalid cookie max-age"
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_1312365(a0)
{
	if (typeof(a0) == "number")
	{
		ACCU = Date
		a0 = new Date(Date)
	}
	r2 = a0[<invalid-map:55746567]
	r0 = String(Scope[627][6][r2()])
	r0 = (r0 + ",")
	r2 = a0[<invalid-map:55746567]
	r0 = (r0 + String(Scope[627][8][r2()]))
	r0 = (r0 + "")
	r2 = a0[<invalid-map:55746567]
	r0 = (r0 + String(Scope[627][7][r2()]))
	r0 = (r0 + "")
	r1 = a0[<invalid-map:55746567]
	r0 = (r0 + String(r1()))
	r0 = (r0 + "")
	r2 = a0[<invalid-map:55746567]
	r0 = (r0 + String(Scope[627][8][r2()]))
	r0 = (r0 + ":")
	r2 = a0[<invalid-map:55746567]
	r0 = (r0 + String(Scope[627][8][r2()]))
	r0 = (r0 + ":")
	r2 = a0[<invalid-map:55746567]
	r0 = (r0 + String(Scope[627][8][r2()]))
	return (r0 + " GMT")
}
function func_unknown_1312066(a0)
{
	r0 = a0[<invalid-map:72617473]
	r2 = "-"
	if (r0(r2))
	r0 = a0[<invalid-map:73646e65]
	r2 = "."
		|| (r0(r2))
	r0 = a0[<invalid-map:73646e65]
	r2 = "-"
		|| (r0(r2))
	{
		r1 = "Invalid cookie domain"
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_1311935(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (!r1 < 32)
		{
			if (!r1 === 127)
			{
				if (!r1 === 59) continue
			}
		}
		r3 = "Invalid cookie path"
		ACCU = Error
		throw new Error(r3)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_1311691(a0)
{
	r0 = a0["length"]
	r1 = 0
	r3 = a0[0]
	if (r3 === "\"")
	{
		if (r0 === 1)
		r3 = a0[(r0 - 1)]
			|| (!r3 === "\"")
		{
			r4 = "Invalid cookie value"
			ACCU = Error
			throw new Error(r4)
		}
		r0--
		r0 = r0
		0++
		r1 = 0
	}
	while (true)
	{
		if (!r1 < r0) break
		r3 = a0[<invalid-map:72616863]
		r5 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		r2 = r3(r5)
		if (!r2 < 33)
		{
			if (!r2 > 126)
			{
				if (!r2 === 34)
				{
					if (!r2 === 44)
					{
						if (!r2 === 59)
						{
							if (!r2 === 92) continue
						}
					}
				}
			}
		}
		r4 = "Invalid cookie value"
		ACCU = Error
		throw new Error(r4)
	}
	return undefined
}
function func_unknown_1311432(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (!r1 < 33)
		{
			if (!r1 > 126)
			{
				if (!r1 === 34)
				{
					if (!r1 === 40)
					{
						if (!r1 === 41)
						{
							if (!r1 === 60)
							{
								if (!r1 === 62)
								{
									if (!r1 === 64)
									{
										if (!r1 === 44)
										{
											if (!r1 === 59)
											{
												if (!r1 === 58)
												{
													if (!r1 === 92)
													{
														if (!r1 === 47)
														{
															if (!r1 === 91)
															{
																if (!r1 === 93)
																{
																	if (!r1 === 63)
																	{
																		if (!r1 === 61)
																		{
																			if (!r1 === 123)
																			{
																				if (!r1 === 125) continue
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
		r3 = "Invalid cookie name"
		ACCU = Error
		throw new Error(r3)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_1311311(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (!r1 >= 0)
			|| (!r1 <= 8)
		{
			if (!r1 >= 10)
				|| (!r1 <= 31)
			{
				if (!r1 === 127) continue
			}
		}
		return true
		r0++
		r0 = r0
	}
	return false
}
function func_unknown_1311174()
{
	if (!Scope[1][2407])
	{
		Scope[1][2407] = 1
		Scope[1][2406] = {"maxAttributeValueSize": 1024, "maxNameValuePairSize": 4096}
	}
	return Scope[1][2406]
}
function func_unknown_1309687()
{
	r3 = Scope[1]
	Scope[628][3] = null
	Scope[628][4] = null
	Scope[628][5] = null
	if (Scope[1][2405])
	{
		return Scope[1][2404]
	}
	Scope[1][2405] = 1
	r4 = Scope[1][2397]()
	Scope[628][3] = r4["kConstruct"]
	r4 = Scope[1][2403]()
	Scope[628][4] = r4["Cache"]
	r4 = Scope[1][1957]()
	Scope[628][5] = r4["webidl"]
	r4 = Scope[628]
	Scope[629][2] = null
	r6 = <ClassBoilerplate
	ACCU = DefineClass(r6, func_unknown_1309822, null, func_unknown_1309927, func_unknown_1310317, func_unknown_1310482, func_unknown_1310738, func_unknown_1310909)
	Scope[629][2] = func_unknown_1309822
	Scope[628][2] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	r2 = Scope[628]
	r8 = ToName(Symbol[<invalid-map:74536f74])
	{}[r8] = {"value": "CacheStorage", "configurable": <true}
	r8 = <invalid-map:6374616d
	{}[r8] = Scope[1][1876]["kEnumerableProperty"]
	r8 = "has"
	{}[r8] = Scope[1][1876]["kEnumerableProperty"]
	r8 = <undefined
	{}[r8] = Scope[1][1876]["kEnumerableProperty"]
	r8 = <invalid-map:656c6564
	{}[r8] = Scope[1][1876]["kEnumerableProperty"]
	r8 = "keys"
	{}[r8] = Scope[1][1876]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[628]["prototype"], {})
	{"CacheStorage": <uninitialized_value}["CacheStorage"] = Scope[628]
	Scope[1][2404] = {"CacheStorage": <uninitialized_value}
	return Scope[1][2404]
}
function func_unknown_1310909()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		ACCU = Scope[628][5]["brandCheck"](this, Scope[629][2])
		r5 = Scope[1][10](this, Scope[628][2])
		r4 = r5["keys"]
		r3 = Array.from(r4())
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1310738(a0)
{
	ACCU = unmapped(a0)
	r2 = unmapped(a0)
	r3 = <closure>
	r4 = this
	r0 = unmapped(a0)
	r3 = <context>
	try
	{
		ACCU = Scope[628][5]["brandCheck"](this, Scope[629][2])
		r1 = "CacheStorage.delete"
		r6 = r2
		r8 = r1
		ACCU = Scope[628][5]["argumentLengthCheck"](r6, 1, r8)
		r8 = "cacheName"
		r6 = a0
		r7 = r1
		a0 = Scope[628][5]["converters"]["DOMString"](r6, r7, r8)
		r5 = Scope[1][10](this, Scope[628][2])
		r4 = r5[<invalid-map:656c6564]
		r5 = r4(a0)
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1310482(a0)
{
	ACCU = unmapped(a0)
	r3 = unmapped(a0)
	r5 = <closure>
	r6 = this
	r0 = unmapped(a0)
	r5 = <context>
	try
	{
		ACCU = Scope[628][5]["brandCheck"](this, Scope[629][2])
		r1 = "CacheStorage.open"
		r8 = r3
		r10 = r1
		ACCU = Scope[628][5]["argumentLengthCheck"](r8, 1, r10)
		r10 = "cacheName"
		r8 = a0
		r9 = r1
		a0 = Scope[628][5]["converters"]["DOMString"](r8, r9, r10)
		r7 = Scope[1][10](this, Scope[628][2])
		r6 = r7["has"]
		if (r6(a0))
		{
			r7 = Scope[1][10](this, Scope[628][2])
			r6 = r7["get"]
			r4 = r6(a0)
			ACCU = Scope[628][4]
			r8 = r4
			r7 = new Scope[628][4](Scope[628][3], r8)
			r6 = r0
			return r7
		}
		r2 = []
		r7 = Scope[1][10](this, Scope[628][2])
		r6 = r7["set"]
		ACCU = r6(a0, r2)
		ACCU = Scope[628][4]
		r8 = r2
		r7 = new Scope[628][4](Scope[628][3], r8)
		r6 = r0
		ACCU = r7
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_1310317(a0)
{
	ACCU = unmapped(a0)
	r2 = unmapped(a0)
	r3 = <closure>
	r4 = this
	r0 = unmapped(a0)
	r3 = <context>
	try
	{
		ACCU = Scope[628][5]["brandCheck"](this, Scope[629][2])
		r1 = "CacheStorage.has"
		r6 = r2
		r8 = r1
		ACCU = Scope[628][5]["argumentLengthCheck"](r6, 1, r8)
		r8 = "cacheName"
		r6 = a0
		r7 = r1
		a0 = Scope[628][5]["converters"]["DOMString"](r6, r7, r8)
		r5 = Scope[1][10](this, Scope[628][2])
		r4 = r5["has"]
		r5 = r4(a0)
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1309927(a0, a1)
{
	ACCU = unmapped(a0)
	r4 = unmapped(a0)
	r9 = <closure>
	r10 = this
	r2 = unmapped(a0)
	r9 = <context>
	try
	{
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
		ACCU = Scope[628][5]["brandCheck"](this, Scope[629][2])
		r14 = "CacheStorage.match"
		r12 = r4
		ACCU = Scope[628][5]["argumentLengthCheck"](r12, 1, r14)
		r0 = Scope[628][5]["converters"]["RequestInfo"](r0)
		r11 = Scope[628][5]["converters"]
		r10 = Scope[628][5]["converters"]["MultiCacheQueryOptions"]
		r1 = Scope[628][5]["converters"]["MultiCacheQueryOptions"](r1)
		if (!r1["cacheName"] == null)
		{
			r11 = Scope[1][10](this, Scope[628][2])
			r10 = r11["has"]
			r12 = r1["cacheName"]
			if (r10(r12))
			{
				r11 = Scope[1][10](this, Scope[628][2])
				r10 = r11["get"]
				r12 = r1["cacheName"]
				r8 = r10(r12)
				ACCU = Scope[628][4]
				r13 = r8
				r11 = new Scope[628][4](Scope[628][3], r13)
				r10 = r11[<invalid-map:6374616d]
				r11 = r10(r0, r1)
				r10 = r2
				r10 = await r11
				r11 = _GeneratorGetResumeMode(r2)
				if (!r11 === 0)
				{
					throw r10
				}
				r11 = r10
				r10 = r2
				return r11
			}
		}
		else
		{
			r13 = Scope[628][2]
			r11 = Scope[1][10](this, Scope[628][2])
			r10 = r11[<invalid-map:756c6176]
			r12 = r10()
			r11 = GetIterator(r12)
			r10 = r11["next"]
			r12 = false
			ACCU = null
			r15 = null
			r16 = <context>
			try
			{
				while (true)
				{
					r12 = true
					r17 = r10()
					if (r17["done"]) break
					r17 = r17["value"]
					r12 = false
					r3 = r17
					r6 = r3
					ACCU = Scope[628][4]
					r20 = r3
					r18 = new Scope[628][4](Scope[628][3], r20)
					r17 = r18[<invalid-map:6374616d]
					r18 = r17(r0, r1)
					r17 = r2
					r17 = await r18
					r18 = _GeneratorGetResumeMode(r2)
					if (!r18 === 0)
					{
						throw r17
						r7 = r17
						if (r7 == undefined) continue
						r13 = 1
						r14 = r7
						break
					}
					ACCU = -1
					r14 = -1
					r13 = -1
				}
			}
			catch
			{
				r14 = ACCU
				r13 = 0
				r15 = null
			}
			if (!r12)
			{
				r17 = <context>
				try
				{
					if (!r11["return"] == undefined)
					{
						r18 = r11["return"]
						ACCU = r18()
					}
					catch {}
				}
			}
			switch (r13)
			default:
			{
				break
			}
			case (0):
			{
				ACCU = r15
				throw r14
			}
			case (1):
			{
				r17 = r2
				r18 = r14
				return r18
			}
		}
		r11 = undefined
		r10 = r2
		ACCU = r11
		return r11
	}
	catch {}
	r11 = ACCU
	r10 = r2
	return r11
}
function func_unknown_1309822()
{
	r0 = unmapped(a0)
	r4 = new Map(r0)
	r2 = this
	ACCU = Scope[1][11](r2, Scope[628][2], r4)
	r1 = r0[0]
	if (!(r1 === Scope[628][3]))
	{
		ACCU = Scope[628][5]["illegalConstructor"]()
	}
	ACCU = Scope[628][5]["util"]["markAsUncloneable"](this)
	return undefined
}
function func_unknown_1301627()
{
	r5 = Scope[1]
	Scope[630][8] = null
	Scope[630][9] = null
	Scope[630][10] = null
	Scope[630][11] = null
	Scope[630][12] = null
	Scope[630][13] = null
	Scope[630][14] = null
	Scope[630][15] = null
	Scope[630][16] = null
	Scope[630][17] = null
	Scope[630][18] = null
	Scope[630][19] = null
	Scope[630][20] = null
	Scope[630][21] = null
	Scope[630][22] = null
	if (Scope[1][2402])
	{
		return Scope[1][2401]
	}
	Scope[1][2402] = 1
	r6 = Scope[1][2397]()
	Scope[630][8] = r6["kConstruct"]
	r6 = Scope[1][2400]()
	Scope[630][9] = r6["urlEquals"]
	Scope[630][10] = r6["getFieldValues"]
	Scope[630][11] = Scope[1][1876]["isDisturbed"]
	r6 = Scope[1][1957]()
	Scope[630][12] = r6["webidl"]
	r6 = Scope[1][2371]()
	r1 = r6[<undefined]
	Scope[630][13] = r6["cloneResponse"]
	Scope[630][14] = r6["fromInnerResponse"]
	r6 = Scope[1][2377]()
	Scope[630][15] = r6[<undefined]
	Scope[630][16] = r6["fromInnerRequest"]
	r6 = Scope[1][1963]()
	Scope[630][17] = r6["kState"]
	r6 = Scope[1][2380]()
	Scope[630][18] = r6["fetching"]
	r6 = Scope[1][1960]()
	Scope[630][19] = r6["urlIsHttpHttpsScheme"]
	Scope[630][20] = r6["createDeferredPromise"]
	Scope[630][21] = r6["readAllBytes"]
	Scope[630][22] = Scope[1][40]
	r6 = Scope[630]
	Scope[631][2] = null
	r8 = <ClassBoilerplate
	ACCU = DefineClass(r8, func_unknown_1302009, null, func_unknown_1302141, func_unknown_1302401, func_unknown_1302612, func_unknown_1302788, func_unknown_1304286, func_unknown_1305412, func_unknown_1305949)
	Scope[631][2] = func_unknown_1302009
	Scope[630][2] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[630][3] = new WeakSet(Scope[1][1876]["kEnumerableProperty"])
	Scope[630][4] = func_unknown_1306591
	Scope[630][5] = func_unknown_1308055
	Scope[630][6] = func_unknown_1308185
	Scope[630][7] = func_unknown_1308556
	r3 = Scope[630]
	r10 = ToName(Symbol[<invalid-map:74536f74])
	{}[r10] = {"value": "Cache", "configurable": <true}
	r10 = <invalid-map:6374616d
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	r10 = <invalid-map:6374616d
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	r10 = "add"
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	r10 = "addAll"
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	r10 = "put"
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	r10 = <invalid-map:656c6564
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	r10 = "keys"
	{}[r10] = Scope[1][1876]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[630]["prototype"], {})
	{"key": "ignoreSearch", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[630][12]["converters"]["boolean"]
	{"key": "ignoreSearch", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1309188
	[0, 0, 0][0] = {"key": "ignoreSearch", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "ignoreMethod", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[630][12]["converters"]["boolean"]
	{"key": "ignoreMethod", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1309260
	[0, 0, 0][1] = {"key": "ignoreMethod", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "ignoreVary", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[630][12]["converters"]["boolean"]
	{"key": "ignoreVary", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1309330
	[0, 0, 0][2] = {"key": "ignoreVary", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	Scope[630][12]["converters"]["CacheQueryOptions"] = Scope[630][12]["dictionaryConverter"]([0, 0, 0])
	r9 = Array.from([0, 0, 0])
	r10 = r9["length"]
	{"key": "cacheName", "converter": <uninitialized_value}["converter"] = Scope[630][12]["converters"]["DOMString"]
	r9[r10] = {"key": "cacheName", "converter": <uninitialized_value}
	Scope[630][12]["converters"]["MultiCacheQueryOptions"] = Scope[630][12]["dictionaryConverter"](r9)
	Scope[630][12]["converters"][<undefined] = Scope[630][12]["interfaceConverter"](r1)
	Scope[630][12]["converters"]["sequence<RequestInfo"] = Scope[630][12]["sequenceConverter"](Scope[630][12]["converters"]["RequestInfo"])
	{"Cache": <uninitialized_value}["Cache"] = Scope[630]
	Scope[1][2401] = {"Cache": <uninitialized_value}
	return Scope[1][2401]
}
function func_unknown_1309330()
{
	return false
}
function func_unknown_1309260()
{
	return false
}
function func_unknown_1309188()
{
	return false
}
function func_unknown_1308556(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = inf
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r6 = null
	if (!r0 == undefined)
	{
		if (r0 instanceof Scope[630][15])
		{
			r6 = r0[Scope[630][17]]
			r17 = r6["method"]
			if (!r17 === "GET")
			{
				if (!r1["ignoreMethod"])
				{
					return []
				}
			}
		}
		else
		{
			if (typeof(r0) == "string")
			{
				ACCU = Scope[630][15]
				r17 = new Scope[630][15](r0)
				r6 = r17[Scope[630][17]]
			}
		}
	}
	r7 = []
	if (r0 == undefined)
	{
		r19 = Scope[1][10](this, Scope[630][2])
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
				r3 = r24
				r16 = r3
				r24 = r7[<invalid-map:68737570]
				r26 = r3[1]
				ACCU = r24(r26)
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
	}
	else
	{
		r19 = this
		r18 = Scope[1][13](r19, Scope[630][3], Scope[630][5])
		r17 = r18[<invalid-map:6c6c6163]
		r19 = this
		r20 = r6
		r21 = r1
		r12 = r17(r19, r20, r21)
		r18 = GetIterator(r12)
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
				r4 = r24
				r14 = r4
				r24 = r7[<invalid-map:68737570]
				r26 = r4[1]
				ACCU = r24(r26)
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
	}
	r8 = []
	r18 = GetIterator(r7)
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
			r5 = r24
			r10 = r5
			r26 = "immutable"
			r11 = Scope[630][14](r5, r26)
			r24 = r8[<invalid-map:68737570]
			r26 = r11["clone"]
			r26 = r26()
			ACCU = r24(r26)
			r24 = r8["length"]
			ACCU = r24 >= r2
			if (!r24 >= r2) continue
			break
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
	return Object[<invalid-map:65657266](r8)
}
function func_unknown_1308185(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r3 = a3
	r13 = r0["url"]
	ACCU = <undefined
	r5 = new <undefined(r13)
	r13 = r1["url"]
	ACCU = <undefined
	r6 = new <undefined(r13)
	if (!(a3 == null))
	{
		if (r3["ignoreSearch"])
		{
			r6[<invalid-map:72616573] = ""
			r13 = ""
			r5[<invalid-map:72616573] = ""
			ACCU = r13
		}
	}
	r13 = r5
	r14 = r6
	if (!Scope[630][9](r13, r14, true))
	{
		return false
	}
	if (r2 == null)
		|| (!r3 == null)
		&& (r3["ignoreVary"])
	r13 = r2["headersList"]
	r12 = r13[<undefined]
	r14 = "vary"
		|| (!r12(r14))
	{
		return true
	}
	r14 = r2["headersList"]
	r13 = r14["get"]
	r15 = "vary"
	r13 = r13(r15)
	r7 = Scope[630][10](r13)
	r13 = GetIterator(r7)
	r12 = r13["next"]
	r14 = false
	ACCU = null
	r17 = null
	r18 = <context>
	try
	{
		while (true)
		{
			r14 = true
			r19 = r12()
			if (r19["done"]) break
			r19 = r19["value"]
			r14 = false
			r4 = r19
			r9 = r4
			if (r19 === "*")
			{
				r16 = false
				r15 = 1
				break
				r20 = r1["headersList"]
				r19 = r20["get"]
				r10 = r19(r9)
				r20 = r0["headersList"]
				r19 = r20["get"]
				r11 = r19(r9)
				if (r10 === r11) continue
				r16 = false
				r15 = 1
				break
			}
			ACCU = -1
			r16 = -1
			r15 = -1
		}
	}
	catch
	{
		r16 = ACCU
		r15 = 0
		r17 = null
	}
	if (!r14)
	{
		r19 = <context>
		try
		{
			if (!r13["return"] == undefined)
			{
				r20 = r13["return"]
				ACCU = r20()
			}
			catch {}
		}
	}
	switch (r15)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r17
		throw r16
	}
	case (1):
	{
		return r16
	}
	return true
}
function func_unknown_1308055(a0, a1, a2)
{
	r0 = []
	ACCU = a2
	if (!a2 == undefined)
	{
		ACCU = Scope[1][10](this, Scope[630][2])
	}
	r1 = ACCU
	r8 = GetIterator(r1)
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
			r16 = GetIterator(r4)
			r15 = r16["next"]
			r17 = false
			ACCU = null
			r20 = null
			r21 = <context>
			try
			{
				if (!false)
				r17 = true
				r22 = r15()
				ACCU = r22["done"]
					&& (!r22["done"])
				{
					r22 = r22["value"]
					r17 = false
					ACCU = r22
				}
				else
				{
					r5 = undefined
					if (!r17)
					r17 = true
					r22 = r15()
						&& (!r22["done"])
					{
						r22 = r22["value"]
						r17 = false
						ACCU = r22
					}
					else
					{
						r6 = undefined
						r19 = -1
						r18 = -1
					}
				}
			}
			catch
			{
				r19 = ACCU
				r18 = 0
				r20 = null
			}
			ACCU = r17
			if (!r17)
			{
				r23 = <context>
				try
				{
					if (!r16["return"] == undefined)
					{
						r24 = r16["return"]
						ACCU = r24()
					}
					catch {}
					if (r18 === 0)
					{
						ACCU = r20
						r10 = 0
						r12 = null
						r11 = r19
						break
						r16 = this
						r15 = Scope[1][13](r16, Scope[630][3], Scope[630][6])
						r14 = r15[<invalid-map:6c6c6163]
						r16 = this
						r17 = a0
						r18 = r5
						r19 = r6
						r20 = a1
						if (!r14(r16, r17, r18, r19, r20)) continue
						r14 = r0[<invalid-map:68737570]
						ACCU = r14(r4)
					}
					r11 = -1
					r10 = -1
				}
			}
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
	return r0
}
function func_unknown_1306591(a0)
{
	r19 = Scope[630][2]
	r0 = Scope[1][10](this, Scope[630][2])
	r1 = Array.from(Scope[1][10](this, Scope[630][2]))
	r2 = []
	ACCU = []
	r3 = []
	r17 = <context>
	try
	{
		r19 = GetIterator(a0)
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
				r6 = r25
				r8 = r6
				r25 = r25["type"]
				ACCU = r25 === <invalid-map:656c6564
				if (!r25 === <invalid-map:656c6564)
				{
					r25 = r8["type"]
					if (!r25 === "put")
					{
						r26 = Scope[630][12]["errors"]
						throw Scope[630][12]["errors"]["exception"]({"header": "Cache.#batchCacheOperations", "message": "operation type does not match \"delete\" or \"put\""})
						r25 = r8["type"]
						if (r25 === <invalid-map:656c6564)
						{
							if (!r8["response"] == null)
							{
								throw Scope[630][12]["errors"]["exception"]({"header": "Cache.#batchCacheOperations", "message": "delete operation should not have an associated response"})
								r27 = this
								r26 = Scope[1][13](r27, Scope[630][3], Scope[630][5])
								r25 = r26[<invalid-map:6c6c6163]
								r28 = r8["request"]
								r29 = r8["options"]
								r27 = this
								r30 = r2
								r25 = r25(r27, r28, r29, r30)
								if (r25["length"])
								{
									r26 = "???"
									r27 = "InvalidStateError"
									ACCU = <undefined
									throw new <undefined(r26, r27)
									r9 = undefined
									r25 = r8["type"]
									if (r25 === <invalid-map:656c6564)
									{
										r27 = this
										r26 = Scope[1][13](r27, Scope[630][3], Scope[630][5])
										r25 = r26[<invalid-map:6c6c6163]
										r28 = r8["request"]
										r29 = r8["options"]
										r27 = this
										r9 = r25(r27, r28, r29)
										r25 = r9["length"]
										if (r25 === 0)
										{
											r22 = []
											r21 = 1
											break
											r26 = GetIterator(r9)
											r25 = r26["next"]
											r27 = false
											ACCU = null
											r30 = null
											r31 = <context>
											try
											{
												while (true)
												{
													r27 = true
													r32 = r25()
													if (r32["done"]) break
													r32 = r32["value"]
													r27 = false
													r4 = r32
													r15 = r4
													r32 = r0[<invalid-map:65646e69]
													r16 = r32(r4)
													r33 = !(r16 === -1)
													ACCU = Scope[630][22](r33)
													r32 = r0[<invalid-map:696c7073]
													ACCU = r32(r16, 1)
													ACCU = -1
													r29 = -1
													r28 = -1
												}
												catch
												{
													r29 = ACCU
													r28 = 0
													r30 = null
												}
												if (!r27)
												{
													r32 = <context>
													try
													{
														if (!r26["return"] == undefined)
														{
															r33 = r26["return"]
															ACCU = r33()
														}
														catch {}
														if (r28 === 0)
														{
															ACCU = r30
															r21 = 0
															r23 = null
															r22 = r29
															break
														}
														else
														{
															r25 = r8["type"]
															if (r25 === "put")
															{
																if (r8["response"] == null)
																{
																	throw Scope[630][12]["errors"]["exception"]({"header": "Cache.#batchCacheOperations", "message": "put operation should have an associated response"})
																	r10 = r8["request"]
																	r26 = r10["url"]
																	if (!Scope[630][19](r26))
																	{
																		throw Scope[630][12]["errors"]["exception"]({"header": "Cache.#batchCacheOperations", "message": "expected http or https scheme"})
																		r25 = r10["method"]
																		if (!r25 === "GET")
																		{
																			r26 = Scope[630][12]["errors"]
																			r25 = Scope[630][12]["errors"]["exception"]
																			throw Scope[630][12]["errors"]["exception"]({"header": "Cache.#batchCacheOperations", "message": "not get method"})
																			if (!r8["options"] == null)
																			{
																				throw Scope[630][12]["errors"]["exception"]({"header": "Cache.#batchCacheOperations", "message": "options must not be defined"})
																				r29 = Scope[630][5]
																				r27 = this
																				r26 = Scope[1][13](r27, Scope[630][3], Scope[630][5])
																				r25 = r26[<invalid-map:6c6c6163]
																				r28 = r8["request"]
																				r9 = r25(this, r28)
																				r26 = GetIterator(r9)
																				r25 = r26["next"]
																				r27 = false
																				ACCU = null
																				r30 = null
																				r31 = <context>
																				try
																				{
																					while (true)
																					{
																						r27 = true
																						r32 = r25()
																						if (r32["done"]) break
																						r32 = r32["value"]
																						r27 = false
																						r5 = r32
																						r12 = r5
																						r32 = r0[<invalid-map:65646e69]
																						r13 = r32(r5)
																						r33 = !(r13 === -1)
																						ACCU = Scope[630][22](r33)
																						r32 = r0[<invalid-map:696c7073]
																						ACCU = r32(r13, 1)
																						ACCU = -1
																						r29 = -1
																						r28 = -1
																					}
																					catch
																					{
																						r29 = ACCU
																						r28 = 0
																						r30 = null
																					}
																					if (!r27)
																					{
																						r32 = <context>
																						try
																						{
																							if (!r26["return"] == undefined)
																							{
																								r33 = r26["return"]
																								ACCU = r33()
																							}
																							catch {}
																							if (r28 === 0)
																							{
																								ACCU = r30
																								r21 = 0
																								r23 = null
																								r22 = r29
																								break
																								r25 = r0[<invalid-map:68737570]
																								[0, 0][0] = r8["request"]
																								[0, 0][1] = r8["response"]
																								ACCU = r25([0, 0])
																								r25 = r2[<invalid-map:68737570]
																								[0, 0][0] = r8["request"]
																								[0, 0][1] = r8["response"]
																								ACCU = r25([0, 0])
																								r25 = r3[<invalid-map:68737570]
																								[0, 0][0] = r8["request"]
																								[0, 0][1] = r8["response"]
																								ACCU = r25([0, 0])
																							}
																							r22 = -1
																							r21 = -1
																						}
																					}
																				}
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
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
			}
		}
		switch (r21)
		default:
		{
			break
		}
		case (0):
		{
			ACCU = r23
			throw r22
		}
		case (1):
		{
			return r22
		}
		ACCU = r3
		return r3
	}
	catch {}
	r18 = ACCU
	ACCU = null
	r18 = Scope[630]
	r19 = Scope[1][10](this, Scope[630][2])
	r19["length"] = 0
	r20 = this
	r22 = r1
	ACCU = Scope[1][12](r20, Scope[630][2], r22)
	throw Scope[632][2]
}
function func_unknown_1305949(a0, a1)
{
	r12 = <closure>
	r13 = this
	r2 = ACCU
	r12 = <context>
	try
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
		r13 = Scope[631]
		Scope[633][2] = null
		Scope[633][3] = null
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r5 = "Cache.keys"
		if (!(r0 === undefined))
		{
			r18 = "request"
			r16 = r0
			r17 = r5
			r0 = Scope[630][12]["converters"]["RequestInfo"](r16, r17, r18)
		}
		r15 = Scope[630][12]["converters"]
		r18 = "options"
		r16 = r1
		r17 = r5
		r1 = Scope[630][12]["converters"]["CacheQueryOptions"](r16, r17, r18)
		r6 = null
		if (!r0 == undefined)
		{
			if (r0 instanceof Scope[630][15])
			{
				r6 = r0[Scope[630][17]]
				r14 = r6["method"]
				if (!r14 === "GET")
				{
					if (!r1["ignoreMethod"])
					{
						r15 = []
						r14 = r2
						return r15
					}
				}
			}
			else
			{
				if (typeof(r0) == "string")
				{
					ACCU = Scope[630][15]
					r14 = new Scope[630][15](r0)
					r6 = r14[Scope[630][17]]
				}
			}
		}
		r14 = Scope[630][20]
		Scope[633][2] = Scope[630][20]()
		Scope[633][3] = []
		if (r0 == undefined)
		{
			r16 = Scope[1][10](this, Scope[630][2])
			r15 = GetIterator(r16)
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
					r11 = r3
					r23 = r3[0]
					ACCU = Scope[633][3][<invalid-map:68737570](r23)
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
		}
		else
		{
			r16 = this
			r15 = Scope[1][13](r16, Scope[630][3], Scope[630][5])
			r14 = r15[<invalid-map:6c6c6163]
			r16 = this
			r17 = r6
			r18 = r1
			r7 = r14(r16, r17, r18)
			r15 = GetIterator(r7)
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
					r4 = r21
					r9 = r4
					r23 = r4[0]
					ACCU = Scope[633][3][<invalid-map:68737570](r23)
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
		}
		ACCU = <undefined(func_unknown_1306412)
		r14 = r2
		return Scope[633][2]["promise"]
	}
	catch {}
	r14 = ACCU
	r13 = r2
	return r14
}
