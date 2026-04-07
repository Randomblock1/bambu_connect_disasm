function func_unknown_1218379(a0, a1)
{
	r0 = undefined
	if (a0[<undefined])
		&& (typeof(a0[<undefined]) == "string")
	r2 = a0[<undefined]
		|| (r2 instanceof <undefined)
	{
		r3 = a0[<undefined]
		r0 = String(r3)
	}
	else
	{
		r3 = "opts.origin must be a non-empty string or URL."
		ACCU = Scope[1][2204]
		throw new Scope[1][2204](r3)
	}
	r3 = this[Scope[1][2205]]
	r2 = r3["get"]
	r1 = r2(r0)
	if (!r2(r0))
	{
		r6 = this[Scope[1][2217]]
		r8 = a0[<undefined]
		r9 = this[Scope[1][2218]]
		r6 = r6(r8, r9)
		r5 = r6["on"]
		r7 = "drain"
		r8 = this[Scope[1][2216]]
		r5 = r5(r7, r8)
		r4 = r5["on"]
		r6 = "connect"
		r7 = this[Scope[1][2212]]
		r4 = r4(r6, r7)
		r3 = r4["on"]
		r5 = "disconnect"
		r6 = this[Scope[1][2213]]
		r3 = r3(r5, r6)
		r2 = r3["on"]
		r4 = "connectionError"
		r5 = this[Scope[1][2214]]
		r1 = r2(r4, r5)
		r3 = this[Scope[1][2205]]
		r2 = r3["set"]
		ACCU = r2(r0, r1)
	}
	r2 = r1["dispatch"]
	return r2(a0, a1)
}
function func_unknown_1218312()
{
	r0 = 0
	r5 = this[Scope[1][2205]]
	r4 = r5[<invalid-map:756c6176]
	r6 = r4()
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			r3 = r1
			ACCU = (r0 + r1[Scope[1][2206]])
			r11 = r0
			r0 = (r0 + r1[Scope[1][2206]])
		}
		ACCU = -1
		r8 = -1
		r7 = -1
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return r0
}
function func_unknown_1217432(a0)
{
	r7 = Scope[1]
	Scope[36][2] = this
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r9 = ACCU
	r10 = "factory"
	ACCU = r9["factory"]
	if (r9["factory"] == undefined)
	{
		ACCU = Scope[1][2219]
	}
	r2 = ACCU
	r11 = "maxRedirections"
	ACCU = r9["maxRedirections"]
	if (r9["maxRedirections"] == undefined)
	{
		ACCU = 0
	}
	r3 = ACCU
	r12 = "connect"
	r4 = r9["connect"]
	r5 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r9, r10, r11, r12)
	//FindNonDefaultConstructorOrConstruct
	r9 = <closure>
	r11 = r0
	r10 = r13
	if (!r12)
	{
		ACCU = r11
		r10 = new r10(r0)
	}
	ACCU = Scope[36][2]
	Scope[36][2] = r10
	if (!typeof(r2) == "function")
	{
		r10 = "factory must be a function."
		ACCU = Scope[1][2204]
		throw new Scope[1][2204](r10)
	}
	if (!r4 == null)
	{
		if (!typeof(r4) == "function")
		{
			if (!typeof(r4) == "object")
			{
				r10 = "connect must be a function or an object"
				ACCU = Scope[1][2204]
				throw new Scope[1][2204](r10)
			}
		}
	}
	if (!Number[<invalid-map:6e497369](r3))
		|| (r3 < 0)
	{
		r10 = "maxRedirections must be a positive number"
		ACCU = Scope[1][2204]
		throw new Scope[1][2204](r10)
	}
	if (r4)
	{
		if (!(typeof(r4) == "function"))
		{
			r4 = { ...r4 }
		}
	}
	r6 = r5["interceptors"]
	if (!r5["interceptors"] == null)
		&& (r6["Agent"])
	r13 = r5["interceptors"]
	r13 = r13["Agent"]
	ACCU = Array[<invalid-map:72417369](r13)
		&& (Array[<invalid-map:72417369](r13))
	{
		r11 = r5["interceptors"]
		ACCU = r11["Agent"]
	}
	else
	{
		{"maxRedirections": <uninitialized_value}["maxRedirections"] = r3
		[0][0] = Scope[1][2211]({"maxRedirections": <uninitialized_value})
		ACCU = [0]
	}
	Scope[36][2][Scope[1][2207]] = ACCU
	r12 = Scope[1][2210]["deepClone"](r5)
	r11 = { ...r12 }
	r11["connect"] = r4
	Scope[36][2][Scope[1][2218]] = r11
	ACCU = r5["interceptors"]
	if (r5["interceptors"])
	{
		r11 = r5["interceptors"]
		ACCU = { ...r11 }
	}
	else
	{
		ACCU = undefined
	}
	Scope[36][2][Scope[1][2218]]["interceptors"] = ACCU
	Scope[36][2][Scope[1][2215]] = r3
	Scope[36][2][Scope[1][2217]] = r2
	Scope[36][2][Scope[1][2205]] = new Map(r0)
	Scope[36][2][Scope[1][2216]] = func_unknown_1218085
	Scope[36][2][Scope[1][2212]] = func_unknown_1218136
	Scope[36][2][Scope[1][2213]] = func_unknown_1218189
	Scope[36][2][Scope[1][2214]] = func_unknown_1218249
	return Scope[36][2]
}
function func_unknown_1218249(a0, a1, a2)
{
	r2 = "connectionError"
	[0][0] = Scope[36][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	r5 = a2
	ACCU = Scope[36][2]["emit"](r2, r3, [0], r5)
	return undefined
}
function func_unknown_1218189(a0, a1, a2)
{
	r2 = "disconnect"
	[0][0] = Scope[36][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	r5 = a2
	ACCU = Scope[36][2]["emit"](r2, r3, [0], r5)
	return undefined
}
function func_unknown_1218136(a0, a1)
{
	r2 = "connect"
	[0][0] = Scope[36][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	ACCU = Scope[36][2]["emit"](r2, r3, [0])
	return undefined
}
function func_unknown_1218085(a0, a1)
{
	r2 = "drain"
	[0][0] = Scope[36][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	ACCU = Scope[36][2]["emit"](r2, r3, [0])
	return undefined
}
function func_unknown_1216837()
{
	r6 = this[Scope[1][2191]]
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r0 = r11
			r3 = r0
			if (r11[Scope[1][2192]]) continue
			ACCU = 1
			r7 = 1
			r8 = r3
			break
		}
		ACCU = -1
		r8 = -1
		r7 = -1
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	if (!this[Scope[1][2201]])
	r4 = this[Scope[1][2191]]
	r4 = r4["length"]
		|| (r4 < this[Scope[1][2201]])
	{
		r4 = this[Scope[1][2202]]
		r6 = this[Scope[1][2197]]
		r7 = this[Scope[1][2200]]
		r1 = r4(r6, r7)
		r4 = this[Scope[1][2193]]
		ACCU = r4(r1)
		return r1
	}
	return undefined
}
function func_unknown_1215963(a0, a1)
{
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r16 = ACCU
	r17 = "connections"
	r3 = r16["connections"]
	r18 = "factory"
	ACCU = r16["factory"]
	if (r16["factory"] == undefined)
	{
		ACCU = Scope[1][2203]
	}
	r4 = ACCU
	r19 = "connect"
	r5 = r16["connect"]
	r20 = "connectTimeout"
	r6 = r16["connectTimeout"]
	r21 = "tls"
	r7 = r16["tls"]
	r22 = "maxCachedSessions"
	r8 = r16["maxCachedSessions"]
	r23 = "socketPath"
	r9 = r16["socketPath"]
	r24 = "autoSelectFamily"
	r10 = r16["autoSelectFamily"]
	r25 = "autoSelectFamilyAttemptTimeout"
	r11 = r16["autoSelectFamilyAttemptTimeout"]
	r26 = "allowH2"
	r12 = r16["allowH2"]
	r13 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26)
	//FindNonDefaultConstructorOrConstruct
	r17 = r20
	r16 = <closure>
	r18 = r0
	if (!r19)
	{
		ACCU = r18
		r17 = new r17(r0)
	}
	ACCU = this
	this = r17
	if (!r3 == null)
	{
		if (!Number[<invalid-map:69467369](r3))
			|| (r3 < 0)
		{
			r17 = "invalid connections"
			ACCU = Scope[1][2195]
			throw new Scope[1][2195](r17)
		}
	}
	if (!typeof(r4) == "function")
	{
		r17 = "factory must be a function."
		ACCU = Scope[1][2195]
		throw new Scope[1][2195](r17)
	}
	if (!r5 == null)
	{
		if (!typeof(r5) == "function")
		{
			if (!typeof(r5) == "object")
			{
				r17 = "connect must be a function or an object"
				ACCU = Scope[1][2195]
				throw new Scope[1][2195](r17)
			}
		}
	}
	if (!(typeof(r5) == "function"))
	{
		r17 = { ...r7 }
		r17["maxCachedSessions"] = r8
		r17["allowH2"] = r12
		r17["socketPath"] = r9
		r17["timeout"] = r6
		ACCU = r10
		r18 = r17
		if (r10)
		{
			{"autoSelectFamily": <uninitialized_value, "autoSelectFamilyAttemptTimeout": <uninitialized_value}["autoSelectFamily"] = r10
			{"autoSelectFamily": <uninitialized_value, "autoSelectFamilyAttemptTimeout": <uninitialized_value}["autoSelectFamilyAttemptTimeout"] = r11
			ACCU = {"autoSelectFamily": <uninitialized_value, "autoSelectFamilyAttemptTimeout": <uninitialized_value}
		}
		else
		{
			ACCU = undefined
		}
		r19 = ACCU
		ACCU = _CopyDataProperties(r18, r19)
		r18 = r17
		r19 = r5
		ACCU = _CopyDataProperties(r18, r19)
		r5 = Scope[1][2199](r17)
	}
	r14 = r13["interceptors"]
	r16 = this
	if (!r13["interceptors"] == null)
		&& (r14["Pool"])
	r20 = r13["interceptors"]
	r20 = r20["Pool"]
	ACCU = Array[<invalid-map:72417369](r20)
		&& (Array[<invalid-map:72417369](r20))
	{
		r18 = r13["interceptors"]
		ACCU = r18["Pool"]
	}
	else
	{
		ACCU = []
	}
	r16[Scope[1][2198]] = ACCU
	ACCU = r3
	r16 = this
	if (!r3)
	{
		ACCU = null
	}
	r16[Scope[1][2201]] = ACCU
	this[Scope[1][2197]] = Scope[1][2196]["parseOrigin"](r2)
	r19 = Scope[1][2196]["deepClone"](r13)
	r18 = { ...r19 }
	r18["connect"] = r5
	r18["allowH2"] = r12
	this[Scope[1][2200]] = r18
	r16 = this[Scope[1][2200]]
	ACCU = r13["interceptors"]
	if (r13["interceptors"])
	{
		r18 = r13["interceptors"]
		ACCU = { ...r18 }
	}
	else
	{
		ACCU = undefined
	}
	r16["interceptors"] = ACCU
	this[Scope[1][2202]] = r4
	return this
}
function func_unknown_1215413(a0)
{
	r0 = Scope[1]
	Scope[37][2] = this
	Scope[37][3] = a0
	ACCU = Scope[37][3][<undefined](func_unknown_1215425)
	Scope[37][2][Scope[1][2182]] = Scope[37][2][Scope[1][2181]][<invalid-map:656d6f73](func_unknown_1215512)
	return undefined
}
function func_unknown_1215512(a0)
{
	ACCU = !(a0[Scope[1][2182]])
	if (!(a0[Scope[1][2182]]))
	{
		r0 = a0[<undefined]
		ACCU = !(r0 === true)
		if (!(r0 === true))
		{
			r0 = a0["destroyed"]
			ACCU = !(r0 === true)
		}
	}
	return ACCU
}
function func_unknown_1215425()
{
	r0 = Scope[37][2][Scope[1][2181]][<invalid-map:65646e69](Scope[37][3])
	if (!(r0 === -1))
	{
		ACCU = Scope[37][2][Scope[1][2181]][<invalid-map:696c7073](r0, 1)
	}
	return undefined
}
function func_unknown_1215205(a0)
{
	r0 = Scope[1]
	Scope[38][2] = this
	Scope[38][3] = a0
	r6 = "drain"
	r4 = Scope[38][3]["on"](r6, Scope[38][2][Scope[1][2185]])
	r3 = r4["on"]
	r5 = "connect"
	r3 = r3(r5, Scope[38][2][Scope[1][2186]])
	r2 = r3["on"]
	r4 = "disconnect"
	r2 = r2(r4, Scope[38][2][Scope[1][2187]])
	r1 = r2["on"]
	r3 = "connectionError"
	ACCU = r1(r3, Scope[38][2][Scope[1][2188]])
	ACCU = Scope[38][2][Scope[1][2181]][<invalid-map:68737570](Scope[38][3])
	if (Scope[38][2][Scope[1][2182]])
	{
		ACCU = <undefined(func_unknown_1215361)
	}
	return Scope[38][2]
}
function func_unknown_1215361()
{
	if (Scope[38][2][Scope[1][2182]])
	{
		[0, 0][0] = Scope[38][2]
		[0, 0][1] = Scope[38][3]
		ACCU = Scope[38][2][Scope[1][2185]](Scope[38][3][Scope[1][2179]], [0, 0])
	}
	return undefined
}
function func_unknown_1215049(a0, a1)
{
	r1 = this[Scope[1][2189]]
	r0 = r1()
	if (r1())
	{
		r1 = r0["dispatch"]
		if (!r1(a0, a1))
		{
			r0[Scope[1][2182]] = true
			r3 = this[Scope[1][2189]]
			ACCU = !(r3())
			r3 = !(r3())
			this[Scope[1][2182]] = ACCU
			ACCU = r3
		}
	}
	else
	{
		this[Scope[1][2182]] = true
		r2 = this[Scope[1][2183]]
		r1 = r2[<invalid-map:68737570]
		{"opts": <uninitialized_value, "handler": <uninitialized_value}["opts"] = a0
		{"opts": <uninitialized_value, "handler": <uninitialized_value}["handler"] = a1
		ACCU = r1({"opts": <uninitialized_value, "handler": <uninitialized_value})
		r3 = Number(this[Scope[1][2178]])
		Number(this[Scope[1][2178]])++
		r4 = Number(this[Scope[1][2178]])
		this[Scope[1][2178]] = Number(this[Scope[1][2178]])
		ACCU = r3
	}
	return !(this[Scope[1][2182]])
}
function func_unknown_1214925(a0)
{
	r2 = Scope[1]
	ACCU = a0
	Scope[39][2] = a0
	r3 = <closure>
	r4 = this
	r0 = a0
	r3 = <context>
	try
	{
		while (true)
		{
			r5 = this[Scope[None][2183]]
			r4 = r5[<invalid-map:66696873]
			r1 = r4()
			if (!r4())
			{
				break
			}
			r5 = r1["handler"]
			r4 = r5["onError"]
			ACCU = r4(Scope[39][2])
		}
		r7 = this[Scope[1][2181]]
		r6 = r7[<invalid-map:70616d]
		r6 = r6(func_unknown_1215026)
		r5 = Promise[<invalid-map:6c6c61](r6)
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = undefined
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1215026(a0)
{
	r0 = a0["destroy"]
	return r0(Scope[39][2])
}
function func_unknown_1214812()
{
	r1 = Scope[1]
	ACCU = this
	Scope[40][2] = this
	r2 = <closure>
	r3 = this
	r0 = this
	r2 = <context>
	try
	{
		r3 = Scope[40][2][Scope[1][2183]]["isEmpty"]
		if (Scope[40][2][Scope[1][2183]]["isEmpty"]())
		{
			r5 = Scope[40][2][Scope[1][2181]][<invalid-map:70616d](func_unknown_1214865)
			r4 = Promise[<invalid-map:6c6c61](r5)
			r3 = r0
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		else
		{
			ACCU = Promise
			r4 = new Promise(func_unknown_1214898)
			r3 = r0
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		r4 = undefined
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1214898(a0)
{
	Scope[40][2][Scope[1][2184]] = a0
	return undefined
}
function func_unknown_1214865(a0)
{
	r0 = a0[<undefined]
	return r0()
}
function func_unknown_1214783()
{
	return this[Scope[1][2190]]
}
function func_unknown_1214713()
{
	r0 = this[Scope[1][2178]]
	r6 = this[Scope[1][2181]]
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			if (!r11 == undefined)
			{
				ACCU = ThrowPatternAssignmentNonCoercible(r11)
				r12 = ToName(Scope[1][2175])
				r3 = r11[ToName(Scope[1][2175])]
				r11 = r0
				r0 = (r0 + r3)
			}
			ACCU = -1
			r8 = -1
			r7 = -1
		}
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return r0
}
function func_unknown_1214652()
{
	r0 = 0
	r6 = this[Scope[1][2181]]
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			if (!r11 == undefined)
			{
				ACCU = ThrowPatternAssignmentNonCoercible(r11)
				r12 = ToName(Scope[1][2176])
				r3 = r11[ToName(Scope[1][2176])]
				r11 = r0
				r0 = (r0 + r3)
			}
			ACCU = -1
			r8 = -1
			r7 = -1
		}
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return r0
}
function func_unknown_1214584()
{
	r0 = this[Scope[1][2178]]
	r6 = this[Scope[1][2181]]
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			if (!r11 == undefined)
			{
				ACCU = ThrowPatternAssignmentNonCoercible(r11)
				r12 = ToName(Scope[1][2177])
				r3 = r11[ToName(Scope[1][2177])]
				r11 = r0
				r0 = (r0 + r3)
			}
			ACCU = -1
			r8 = -1
			r7 = -1
		}
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return r0
}
function func_unknown_1214526()
{
	r1 = this[Scope[1][2181]]
	r0 = r1[<invalid-map:746c6966]
	r0 = r0(func_unknown_1214552)
	return r0["length"]
}
function func_unknown_1214552(a0)
{
	ACCU = a0[Scope[1][2174]]
	if (a0[Scope[1][2174]])
	{
		ACCU = !(a0[Scope[1][2182]])
	}
	return ACCU
}
function func_unknown_1214475()
{
	r1 = this[Scope[1][2181]]
	r0 = r1[<invalid-map:746c6966]
	r0 = r0(func_unknown_1214501)
	return r0["length"]
}
function func_unknown_1214501(a0)
{
	return a0[Scope[1][2174]]
}
function func_unknown_1214449()
{
	return this[Scope[1][2182]]
}
function func_unknown_1213928()
{
	r2 = Scope[1]
	Scope[41][2] = null
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = r0
	r5 = r8
	if (!r7)
	{
		ACCU = r6
		r5 = new r5(r0)
	}
	ACCU = this
	this = r5
	this[Scope[1][2183]] = new Scope[1][2173](r0)
	this[Scope[1][2181]] = []
	this[Scope[1][2178]] = 0
	Scope[41][2] = this
	this[Scope[1][2185]] = func_unknown_1214009
	this[Scope[1][2186]] = func_unknown_1214267
	this[Scope[1][2187]] = func_unknown_1214314
	this[Scope[1][2188]] = func_unknown_1214368
	ACCU = Scope[1][2180]
	this[Scope[1][2190]] = new Scope[1][2180](this)
	return this
}
function func_unknown_1214368(a0, a1, a2)
{
	r2 = "connectionError"
	[0][0] = Scope[41][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	r5 = a2
	ACCU = Scope[41][2]["emit"](r2, r3, [0], r5)
	return undefined
}
function func_unknown_1214314(a0, a1, a2)
{
	r2 = "disconnect"
	[0][0] = Scope[41][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	r5 = a2
	ACCU = Scope[41][2]["emit"](r2, r3, [0], r5)
	return undefined
}
function func_unknown_1214267(a0, a1)
{
	r2 = "connect"
	[0][0] = Scope[41][2]
	r5 = 1
	r7 = GetIterator(a1)
	r6 = r7["next"]
	r3 = a0
	while (true)
	{
		r8 = r6()
		if (r8["done"]) break
		r4[r5] = r8["value"]
		r5++
		r5 = r5
	}
	ACCU = Scope[41][2]["emit"](r2, r3, [0])
	return undefined
}
function func_unknown_1214009(a0, a1)
{
	r1 = false
	while (true)
	{
		if (r1) break
		r3 = r0[<invalid-map:66696873]
		r2 = r3()
		if (!r3())
		{
			break
		}
		Scope[41][2][Scope[1][2178]]--
		Scope[41][2][Scope[1][2178]] = Scope[41][2][Scope[1][2178]]
		r3 = this["dispatch"]
		r5 = r2["opts"]
		r6 = r2["handler"]
		r1 = !(r3(r5, r6))
	}
	this[Scope[1][2182]] = r1
	if (!(this[Scope[1][2182]]))
	{
		if (Scope[41][2][Scope[1][2182]])
		{
			Scope[41][2][Scope[1][2182]] = false
			r5 = "drain"
			[0][0] = Scope[41][2]
			r8 = 1
			r10 = GetIterator(a1)
			r9 = r10["next"]
			r6 = a0
			while (true)
			{
				r11 = r9()
				if (r11["done"]) break
				r7[r8] = r11["value"]
				r8++
				r8 = r8
			}
			ACCU = Scope[41][2]["emit"](r5, r6, [0])
		}
	}
	if (Scope[41][2][Scope[1][2184]])
	{
		if (Scope[41][2][Scope[1][2183]]["isEmpty"]())
		{
			r6 = Scope[41][2][Scope[1][2181]][<invalid-map:70616d](func_unknown_1214230)
			r4 = Promise[<invalid-map:6c6c61](r6)
			r3 = r4["then"]
			ACCU = r3(Scope[41][2][Scope[1][2184]])
		}
	}
	return undefined
}
function func_unknown_1214230(a0)
{
	r0 = a0[<undefined]
	return r0()
}
function func_unknown_1213405()
{
	r0 = this[Scope[1][2172]]
	return r0[Scope[1][2171]]
}
function func_unknown_1213373()
{
	r0 = this[Scope[1][2172]]
	return r0[Scope[1][2170]]
}
function func_unknown_1213338()
{
	r0 = this[Scope[1][2172]]
	return r0[Scope[1][2169]]
}
function func_unknown_1213304()
{
	r0 = this[Scope[1][2172]]
	return r0[Scope[1][2168]]
}
function func_unknown_1213269()
{
	r0 = this[Scope[1][2172]]
	return r0[Scope[1][2166]]
}
function func_unknown_1213237()
{
	r0 = this[Scope[1][2172]]
	return r0[Scope[1][2167]]
}
function func_unknown_1213209(a0)
{
	this[Scope[1][2172]] = a0
	return undefined
}
function func_unknown_1212992()
{
	r0 = this["tail"]
	r2 = r0[<invalid-map:66696873]
	r1 = r2()
	r2 = r0["isEmpty"]
	if (r2())
	{
		if (!(r0["next"] === null))
		{
			r3 = r0["next"]
			this["tail"] = r0["next"]
			ACCU = r3
		}
	}
	return r1
}
function func_unknown_1212911(a0)
{
	r1 = this[<undefined]
	r0 = r1["isFull"]
	if (r0())
	{
		r1 = this[<undefined]
		r2 = new Scope[1][2164](r0)
		r1["next"] = new Scope[1][2164](r0)
		this[<undefined] = r2
		ACCU = r2
	}
	r1 = this[<undefined]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_1212877()
{
	r1 = this[<undefined]
	r0 = r1["isEmpty"]
	return r0()
}
function func_unknown_1212840()
{
	r2 = new Scope[1][2164](r0)
	this["tail"] = new Scope[1][2164](r0)
	this[<undefined] = r2
	return undefined
}
function func_unknown_1212695()
{
	r1 = this["list"]
	ACCU = r1[this["bottom"]]
	r0 = r1[this["bottom"]]
	if (r1[this["bottom"]] == undefined)
	{
		ACCU = null
	}
	else
	{
		r1 = this["list"]
		r2 = this["bottom"]
		r1[r2] = undefined
		r2 = (this["bottom"] + 1)
		this["bottom"] = (r2 & Scope[1][2163])
		ACCU = r0
	}
	return ACCU
}
function func_unknown_1212641(a0)
{
	r0 = this["list"]
	r1 = this[<undefined]
	r0[r1] = a0
	r1 = (this[<undefined] + 1)
	this[<undefined] = (r1 & Scope[1][2163])
	return undefined
}
function func_unknown_1212598()
{
	r0 = (this[<undefined] + 1)
	r0 = (r0 & Scope[1][2163])
	return r0 === this["bottom"]
}
function func_unknown_1212559()
{
	r0 = this[<undefined]
	return r0 === this["bottom"]
}
function func_unknown_1212485()
{
	this["bottom"] = 0
	this[<undefined] = 0
	ACCU = Array
	this["list"] = new Array(Scope[1][2162])
	this["next"] = null
	return undefined
}
function func_unknown_1209722(a0)
{
	r1 = Scope[1]
	Scope[42][2] = this
	ACCU = a0
	Scope[42][3] = a0
	r2 = <closure>
	r3 = this
	r0 = a0
	r2 = <context>
	try
	{
		ACCU = Promise
		r4 = new Promise(func_unknown_1209745)
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1209745(a0)
{
	r4 = Scope[42]
	Scope[43][2] = a0
	r0 = Scope[42][2][Scope[1][2123]][<invalid-map:696c7073](Scope[42][2][Scope[1][2128]])
	r2 = 0
	while (true)
	{
		if (!r2 < r0["length"]) break
		r3 = r0[r2]
		r8 = r3
		ACCU = Scope[1][2108]["errorRequest"](Scope[None][2], r8, Scope[None][3])
		r2++
		r2 = r2
	}
	if (Scope[42][2][Scope[1][2147]])
	{
		ACCU = Scope[42][2][Scope[1][2147]]["destroy"](Scope[42][3], func_unknown_1209858)
		Scope[42][2][Scope[1][2147]] = null
		ACCU = null
	}
	else
	{
		ACCU = <undefined(func_unknown_1209858)
	}
	ACCU = Scope[42][2][Scope[1][2149]]()
	return undefined
}
function func_unknown_1209858()
{
	if (Scope[42][2][Scope[1][2153]])
	{
		ACCU = Scope[42][2][Scope[1][2153]]()
		Scope[42][2][Scope[1][2153]] = null
		ACCU = null
	}
	ACCU = Scope[43][2](null)
	return undefined
}
function func_unknown_1209656()
{
	r1 = Scope[1]
	ACCU = this
	Scope[44][2] = this
	r2 = <closure>
	r3 = this
	r0 = this
	r2 = <context>
	try
	{
		ACCU = Promise
		r4 = new Promise(func_unknown_1209678)
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1209678(a0)
{
	if (Scope[44][2][Scope[1][2122]])
	{
		Scope[44][2][Scope[1][2153]] = a0
		ACCU = a0
	}
	else
	{
		ACCU = a0(null)
	}
	return undefined
}
function func_unknown_1209389(a0, a1)
{
	r2 = Scope[1]
	Scope[45][2] = this
	ACCU = a0[<undefined]
	if (!a0[<undefined])
	{
		ACCU = Scope[45][2][Scope[1][2115]][<undefined]
	}
	r0 = ACCU
	ACCU = Scope[1][2110]
	r4 = r0
	r5 = a0
	r6 = a1
	r1 = new Scope[1][2110](r4, r5, r6)
	ACCU = Scope[45][2][Scope[1][2123]][<invalid-map:68737570](r1)
	if (!Scope[45][2][Scope[1][2119]])
	{
		r5 = r1[<undefined]
		if (Scope[1][2108]["bodyLength"](r5) == null)
		r5 = r1[<undefined]
			&& (Scope[1][2108]["isIterable"](r5))
		{
			Scope[45][2][Scope[1][2119]] = 1
			ACCU = <undefined(func_unknown_1209559)
		}
		else
		{
			ACCU = Scope[45][2][Scope[1][2149]](true)
		}
	}
	if (Scope[45][2][Scope[1][2119]])
	{
		if (!(Scope[45][2][Scope[1][2125]] === 2))
		{
			if (Scope[45][2][Scope[1][2118]])
			{
				Scope[45][2][Scope[1][2125]] = 2
				ACCU = 2
			}
		}
	}
	return Scope[45][2][Scope[1][2125]] < 2
}
function func_unknown_1209559()
{
	return Scope[1][2160](Scope[45][2])
}
function func_unknown_1209348(a0)
{
	ACCU = Scope[1][2158](this)
	r0 = this["once"]
	r2 = "connect"
	ACCU = r0(r2, a0)
	return undefined
}
function func_unknown_1209254()
{
	r0 = this[Scope[1][2147]]
	ACCU = !(this[Scope[1][2147]] == null)
	if (!(this[Scope[1][2147]] == null))
	{
		r1 = r0["busy"]
		ACCU = r1(null)
	}
	if (!ACCU)
	{
		r1 = this[Scope[1][2122]]
		ACCU = Scope[1][2155](this)
		if (!Scope[1][2155](this))
		{
			ACCU = 1
		}
		ACCU = r1 >= ACCU
		if (!r1 >= ACCU)
		{
			r1 = this[Scope[1][2121]]
			ACCU = r1 > 0
		}
	}
	//ToBoolean
	return ACCU
}
function func_unknown_1209195()
{
	ACCU = this[Scope[1][2147]]
	//ToBoolean
	if (this[Scope[1][2147]])
	{
		ACCU = !(this[Scope[1][2124]])
		if (!(this[Scope[1][2124]]))
		{
			r0 = this[Scope[1][2147]]
			ACCU = !(r0["destroyed"])
		}
	}
	return ACCU
}
function func_unknown_1209152()
{
	r0 = this[Scope[1][2123]]
	r0 = r0["length"]
	return (r0 - this[Scope[1][2129]])
}
function func_unknown_1209117()
{
	r0 = this[Scope[1][2128]]
	return (r0 - this[Scope[1][2129]])
}
function func_unknown_1209075()
{
	r0 = this[Scope[1][2123]]
	r0 = r0["length"]
	return (r0 - this[Scope[1][2128]])
}
function func_unknown_1209040(a0)
{
	this[Scope[1][2131]] = a0
	r0 = this[Scope[1][2149]]
	ACCU = r0(true)
	return undefined
}
function func_unknown_1209007()
{
	return this[Scope[1][2131]]
}
function func_unknown_1205622(a0, a1)
{
	r30 = Scope[1]
	Scope[46][2] = this
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r32 = ACCU
	r3 = r32["interceptors"]
	r4 = r32["maxHeaderSize"]
	r5 = r32["headersTimeout"]
	r6 = r32["socketTimeout"]
	r7 = r32["requestTimeout"]
	r8 = r32["connectTimeout"]
	r9 = r32["bodyTimeout"]
	r10 = r32["idleTimeout"]
	r11 = r32["keepAlive"]
	r12 = r32["keepAliveTimeout"]
	r13 = r32["maxKeepAliveTimeout"]
	r14 = r32["keepAliveMaxTimeout"]
	r15 = r32["keepAliveTimeoutThreshold"]
	r16 = r32["socketPath"]
	r17 = r32["pipelining"]
	r18 = r32["tls"]
	r19 = r32["strictContentLength"]
	r20 = r32["maxCachedSessions"]
	r21 = r32["maxRedirections"]
	r22 = r32["connect"]
	r23 = r32["maxRequestsPerClient"]
	r24 = r32["localAddress"]
	r25 = r32["maxResponseSize"]
	r26 = r32["autoSelectFamily"]
	r27 = r32["autoSelectFamilyAttemptTimeout"]
	r28 = r32["maxConcurrentStreams"]
	r29 = r32["allowH2"]
	//FindNonDefaultConstructorOrConstruct
	r32 = <closure>
	r34 = r0
	r33 = r36
	if (!r35)
	{
		ACCU = r34
		r33 = new r33(r0)
	}
	ACCU = Scope[46][2]
	Scope[46][2] = r33
	if (!r11 == undefined)
	{
		r33 = "unsupported keepAlive, use pipelining=0 instead"
		ACCU = Scope[1][2111]
		throw new Scope[1][2111](r33)
	}
	if (!r6 == undefined)
	{
		r33 = "unsupported socketTimeout, use headersTimeout & bodyTimeout instead"
		ACCU = Scope[1][2111]
		throw new Scope[1][2111](r33)
	}
	if (!r7 == undefined)
	{
		r33 = "unsupported requestTimeout, use headersTimeout & bodyTimeout instead"
		ACCU = Scope[1][2111]
		throw new Scope[1][2111](r33)
	}
	if (!r10 == undefined)
	{
		r33 = "unsupported idleTimeout, use keepAliveTimeout instead"
		ACCU = Scope[1][2111]
		throw new Scope[1][2111](r33)
	}
	if (!r13 == undefined)
	{
		r33 = "unsupported maxKeepAliveTimeout, use keepAliveMaxTimeout instead"
		ACCU = Scope[1][2111]
		throw new Scope[1][2111](r33)
	}
	if (!r4 == null)
	{
		if (!Number[<invalid-map:69467369](r4))
		{
			r33 = "invalid maxHeaderSize"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r16 == null)
	{
		if (!typeof(r16) == "string")
		{
			r33 = "invalid socketPath"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r8 == null)
	{
		if (!Number[<invalid-map:69467369](r8))
			|| (r8 < 0)
		{
			r33 = "invalid connectTimeout"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r12 == null)
	{
		if (!Number[<invalid-map:69467369](r12))
			|| (r12 <= 0)
		{
			r33 = "invalid keepAliveTimeout"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r14 == null)
	{
		if (!Number[<invalid-map:69467369](r14))
			|| (r14 <= 0)
		{
			r33 = "invalid keepAliveMaxTimeout"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r15 == null)
	{
		if (!Number[<invalid-map:69467369](r15))
		{
			r33 = "invalid keepAliveTimeoutThreshold"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r5 == null)
	{
		if (!Number[<invalid-map:6e497369](r5))
			|| (r5 < 0)
		{
			r33 = "headersTimeout must be a positive integer or zero"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r9 == null)
	{
		if (!Number[<invalid-map:6e497369](r9))
			|| (r9 < 0)
		{
			r33 = "bodyTimeout must be a positive integer or zero"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r22 == null)
	{
		if (!typeof(r22) == "function")
		{
			if (!typeof(r22) == "object")
			{
				r33 = "connect must be a function or an object"
				ACCU = Scope[1][2111]
				throw new Scope[1][2111](r33)
			}
		}
	}
	if (!r21 == null)
	{
		if (!Number[<invalid-map:6e497369](r21))
			|| (r21 < 0)
		{
			r33 = "maxRedirections must be a positive number"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r23 == null)
	{
		if (!Number[<invalid-map:6e497369](r23))
			|| (r23 < 0)
		{
			r33 = "maxRequestsPerClient must be a positive number"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r24 == null)
	{
		if (!typeof(r24) == "string")
		r32 = Scope[1][2106]["isIP"](r24)
			|| (r32 === 0)
		{
			r33 = "localAddress must be valid string IP address"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r25 == null)
	{
		if (!Number[<invalid-map:6e497369](r25))
			|| (r25 < -1)
		{
			r33 = "maxResponseSize must be a positive number"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r27 == null)
	{
		if (!Number[<invalid-map:6e497369](r27))
			|| (r27 < -1)
		{
			r33 = "autoSelectFamilyAttemptTimeout must be a positive number"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r29 == null)
	{
		if (!typeof(r29) == "boolean")
		{
			r33 = "allowH2 must be a valid boolean value"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!r28 == null)
	{
		if (!typeof(r28) == "number")
			|| (r28 < 1)
		{
			r33 = "maxConcurrentStreams must be a positive integer, greater than 0"
			ACCU = Scope[1][2111]
			throw new Scope[1][2111](r33)
		}
	}
	if (!(typeof(r22) == "function"))
	{
		r33 = { ...r18 }
		r33["maxCachedSessions"] = r20
		r33["allowH2"] = r29
		r33["socketPath"] = r16
		r33["timeout"] = r8
		ACCU = r26
		r34 = r33
		if (r26)
		{
			{"autoSelectFamily": <uninitialized_value, "autoSelectFamilyAttemptTimeout": <uninitialized_value}["autoSelectFamily"] = r26
			{"autoSelectFamily": <uninitialized_value, "autoSelectFamilyAttemptTimeout": <uninitialized_value}["autoSelectFamilyAttemptTimeout"] = r27
			ACCU = {"autoSelectFamily": <uninitialized_value, "autoSelectFamilyAttemptTimeout": <uninitialized_value}
		}
		else
		{
			ACCU = undefined
		}
		r35 = ACCU
		ACCU = _CopyDataProperties(r34, r35)
		r34 = r33
		r35 = r22
		ACCU = _CopyDataProperties(r34, r35)
		r22 = Scope[1][2114](r33)
	}
	if (!r3 == null)
		&& (r3["Client"])
	r34 = r3["Client"]
		&& (Array[<invalid-map:72417369](r34))
	{
		Scope[46][2][Scope[1][2143]] = r3["Client"]
		if (!Scope[1][2152])
		{
			Scope[1][2152] = true
			r34 = "Client.Options#interceptor is deprecated. Use Dispatcher#compose instead."
			ACCU = process["emitWarning"](r34, {"code": "UNDICI-CLIENT-INTERCEPTOR-DEPRECATED"})
		}
	}
	else
	{
		{"maxRedirections": <uninitialized_value}["maxRedirections"] = r21
		[0][0] = Scope[1][2156]({"maxRedirections": <uninitialized_value})
		Scope[46][2][Scope[1][2143]] = [0]
		ACCU = [0]
	}
	Scope[46][2][Scope[1][2115]] = Scope[1][2108]["parseOrigin"](r2)
	Scope[46][2][Scope[1][2139]] = r22
	ACCU = r17
	if (!r17 == undefined)
	{
		ACCU = 1
	}
	Scope[46][2][Scope[1][2131]] = ACCU
	ACCU = r4
	if (!r4)
	{
		ACCU = Scope[1][2107]["maxHeaderSize"]
	}
	Scope[46][2][Scope[1][2133]] = ACCU
	ACCU = r12
	if (!r12 == undefined)
	{
		ACCU = 4000
	}
	Scope[46][2][Scope[1][2126]] = ACCU
	ACCU = r14
	if (!r14 == undefined)
	{
		ACCU = 600000
	}
	Scope[46][2][Scope[1][2134]] = ACCU
	ACCU = r15
	if (!r15 == undefined)
	{
		ACCU = 2000
	}
	Scope[46][2][Scope[1][2135]] = ACCU
	Scope[46][2][Scope[1][2132]] = Scope[46][2][Scope[1][2126]]
	Scope[46][2][Scope[1][2116]] = null
	ACCU = r24
	if (!r24 == undefined)
	{
		ACCU = null
	}
	Scope[46][2][Scope[1][2144]] = ACCU
	Scope[46][2][Scope[1][2119]] = 0
	Scope[46][2][Scope[1][2125]] = 0
	r34 = "host:"
	r34 = (r34 + String(Scope[46][2][Scope[1][2115]]["hostname"]))
	ACCU = Scope[46][2][Scope[1][2115]]["port"]
	if (Scope[46][2][Scope[1][2115]]["port"])
	{
		r35 = ":"
		ACCU = (r35 + String(Scope[46][2][Scope[1][2115]]["port"]))
	}
	else
	{
		ACCU = ""
	}
	r34 = (r34 + String(ACCU))
	Scope[46][2][Scope[1][2127]] = (r34 + "\r\n")
	ACCU = r9
	if (!r9 == undefined)
	{
		ACCU = 300000
	}
	Scope[46][2][Scope[1][2137]] = ACCU
	ACCU = r5
	if (!r5 == undefined)
	{
		ACCU = 300000
	}
	Scope[46][2][Scope[1][2136]] = ACCU
	ACCU = r19
	if (!r19 == undefined)
	{
		ACCU = true
	}
	Scope[46][2][Scope[1][2138]] = ACCU
	Scope[46][2][Scope[1][2140]] = r21
	Scope[46][2][Scope[1][2141]] = r23
	Scope[46][2][Scope[1][2153]] = null
	ACCU = r25 > -1
	if (r25 > -1)
	{
		ACCU = r25
	}
	else
	{
		ACCU = -1
	}
	Scope[46][2][Scope[1][2145]] = ACCU
	ACCU = r28
	if (!r28 == undefined)
	{
		ACCU = 100
	}
	Scope[46][2][Scope[1][2148]] = ACCU
	Scope[46][2][Scope[1][2147]] = null
	Scope[46][2][Scope[1][2123]] = []
	Scope[46][2][Scope[1][2129]] = 0
	Scope[46][2][Scope[1][2128]] = 0
	Scope[46][2][Scope[1][2149]] = func_unknown_1208955
	Scope[46][2][Scope[1][2146]] = func_unknown_1208979
	return Scope[46][2]
}
