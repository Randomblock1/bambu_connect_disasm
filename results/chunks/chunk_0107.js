function func_unknown_1201037()
{
	ACCU = Promise
	return new Promise(func_unknown_1201053)
}
function func_unknown_1201053(a0, a1)
{
	ACCU = Scope[1][2047](Scope[726][3] === null)
	if (Scope[726][2][Scope[1][2062]])
	{
		ACCU = a1(Scope[726][2][Scope[1][2062]])
	}
	else
	{
		Scope[726][3] = a0
	}
	return undefined
}
function func_unknown_1200998()
{
	if (Scope[726][3])
	{
		Scope[726][3] = null
		ACCU = Scope[726][3]()
	}
	return undefined
}
async function func_unknown_1200622(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r4 = a6 === a2["size"]
		r5 = "blob body must have content length"
		ACCU = Scope[1][2047](r4, r5)
		r3 = <context>
		try
		{
			ACCU = a6 == null
			if (!a6 == null)
			{
				if (!a6 === a2["size"])
				{
					throw new Scope[1][2050](r0)
					r6 = a2["arrayBuffer"]
					r7 = r6()
					r6 = r0
					r6 = await r7
					r7 = _GeneratorGetResumeMode(r0)
					if (!r7 === 0)
					{
						throw r6
						r1 = Buffer["from"](r6)
						r4 = a1["cork"]
						ACCU = r4()
						r4 = a1[<undefined]
						ACCU = r4(r1)
						r4 = a1["uncork"]
						ACCU = r4()
						r4 = a1["end"]
						ACCU = r4()
						r4 = a4["onBodySent"]
						ACCU = r4(r1)
						r4 = a4["onRequestSent"]
						ACCU = r4()
						if (!a7)
						{
							a5[Scope[1][2055]] = true
							ACCU = true
							r4 = a3[Scope[1][2068]]
							ACCU = r4()
						}
					}
				}
			}
		}
		catch
		{
			r4 = ACCU
			ACCU = null
			r4 = Scope[1]
			ACCU = a0(Scope[728][2])
			ACCU = Scope[1]
		}
		r4 = undefined
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1200359(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r1 = Scope[1]
	Scope[729][6] = a0
	Scope[729][5] = a1
	Scope[729][4] = a2
	Scope[729][3] = a5
	Scope[729][2] = a6
	Scope[729][7] = null
	ACCU = !(a7 === 0)
	if (!!(a7 === 0))
	{
		ACCU = Scope[729][3][Scope[1][2057]] === 0
	}
	r3 = ACCU
	r4 = "stream body cannot be pipelined"
	ACCU = Scope[1][2047](r3, r4)
	r3 = a4
	r4 = a3
	Scope[729][7] = Scope[1][2048](r3, r4, func_unknown_1200448)
	r5 = "data"
	ACCU = Scope[1][2049]["addListener"](Scope[729][7], r5, func_unknown_1200583)
	return undefined
}
function func_unknown_1200448(a0)
{
	if (a0)
	{
		ACCU = Scope[1][2049]["destroy"](Scope[729][7], a0)
		ACCU = Scope[729][6](a0)
	}
	else
	{
		ACCU = Scope[1][2049]["removeAllListeners"](Scope[729][7])
		ACCU = Scope[729][2]["onRequestSent"]()
		if (!Scope[729][4])
		{
			Scope[729][5][Scope[1][2055]] = true
			ACCU = true
		}
		ACCU = Scope[729][3][Scope[1][2068]]()
	}
	return undefined
}
function func_unknown_1200583(a0)
{
	ACCU = Scope[729][2]["onBodySent"](a0)
	return undefined
}
function func_unknown_1200128(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r0 = <context>
	try
	{
		if (!(a2 == null))
		{
			if (Scope[1][2049]["isBuffer"](a2))
			{
				r2 = a6 === a2["byteLength"]
				r3 = "buffer body must have content length"
				ACCU = Scope[1][2047](r2, r3)
				r1 = a1["cork"]
				ACCU = r1()
				r1 = a1[<undefined]
				ACCU = r1(a2)
				r1 = a1["uncork"]
				ACCU = r1()
				r1 = a1["end"]
				ACCU = r1()
				r1 = a4["onBodySent"]
				ACCU = r1(a2)
				if (!a7)
				{
					a5[Scope[1][2055]] = true
					ACCU = true
					r1 = a4["onRequestSent"]
					ACCU = r1()
					r1 = a3[Scope[1][2068]]
					ACCU = r1()
				}
			}
		}
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		ACCU = a0(Scope[730][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_1197703(a0, a1)
{
	r16 = Scope[1]
	Scope[731][3] = a0
	Scope[731][2] = a1
	Scope[731][4] = null
	Scope[731][5] = null
	Scope[731][6] = null
	Scope[731][7] = null
	Scope[731][8] = null
	Scope[731][9] = null
	Scope[731][4] = Scope[731][3][Scope[1][2067]]
	Scope[731][5] = Scope[731][2][<undefined]
	r6 = Scope[731][2]["headers"]
	if (Scope[731][2]["upgrade"])
	{
		r22 = "Upgrade not supported for H2"
		ACCU = Error
		r21 = new Error(r22)
		ACCU = Scope[1][2049]["errorRequest"](Scope[731][3], Scope[731][2], r21)
		return false
	}
	r7 = {}
	r12 = 0
	while (true)
	{
		if (!r12 < r6["length"]) break
		r13 = r6[(r12 + 0)]
		r14 = r6[(r12 + 1)]
		if (Array[<invalid-map:72417369](r14))
		{
			r15 = 0
			while (true)
			{
				if (!r15 < r14["length"]) break
				if (r7[r13])
				{
					r19 = r7[r13]
					r20 = ","
					ACCU = (r19 + (r20 + String(r14[r15])))
					r20 = (r19 + (r20 + String(r14[r15])))
					r7[r13] = ACCU
					ACCU = r20
					continue
				}
				r19 = r14[r15]
				r7[r13] = r14[r15]
				ACCU = r19
				r15++
				r15 = r15
			}
			continue
		}
		r7[r13] = r14
		r12 = (r12 + 2)
	}
	Scope[731][6] = undefined
	ACCU = Scope[731][2]["host"]
	r17 = r7
	if (!Scope[731][2]["host"])
	{
		r19 = String(Scope[731][3][Scope[1][2054]]["hostname"])
		ACCU = Scope[731][3][Scope[1][2054]]["port"]
		if (Scope[731][3][Scope[1][2054]]["port"])
		{
			r20 = ":"
			ACCU = (r20 + String(Scope[731][3][Scope[1][2054]]["port"]))
		}
		else
		{
			ACCU = ""
		}
		ACCU = (r19 + String(ACCU))
	}
	r17[Scope[1][2074]] = ACCU
	r7[Scope[1][2075]] = Scope[731][2]["method"]
	ACCU = func_unknown_1198122
	Scope[731][7] = func_unknown_1198122
	r17 = <context>
	try
	{
		ACCU = Scope[731][2]["onConnect"](Scope[731][7])
	}
	catch
	{
		r18 = ACCU
		ACCU = null
		r18 = Scope[731]
		ACCU = Scope[1][2049]["errorRequest"](Scope[731][3], Scope[731][2], Scope[732][2])
		ACCU = Scope[731]
	}
	if (Scope[731][2]["aborted"])
	{
		return false
	}
	if (Scope[731][2]["method"] === "CONNECT")
	{
		ACCU = Scope[731][4]["ref"]()
		{"endStream": <false, "signal": <uninitialized_value}["signal"] = Scope[731][2]["signal"]
		Scope[731][6] = Scope[731][4]["request"](r7, {"endStream": <false, "signal": <uninitialized_value})
		if (Scope[731][6]["id"])
			&& (!Scope[731][6]["pending"])
		{
			ACCU = Scope[731][2]["onUpgrade"](null, null, Scope[731][6])
			Scope[731][4][Scope[1][2071]]++
			Scope[731][4][Scope[1][2071]] = Scope[731][4][Scope[1][2071]]
			r20 = Number(Scope[731][3][Scope[1][2061]])
			Number(Scope[731][3][Scope[1][2061]])++
			r21 = Number(Scope[731][3][Scope[1][2061]])
			Scope[731][3][Scope[1][2061]] = Number(Scope[731][3][Scope[1][2061]])
			Scope[731][3][Scope[1][2059]][r20] = null
			ACCU = null
		}
		else
		{
			r19 = "ready"
			ACCU = Scope[731][6]["once"](r19, func_unknown_1198488)
		}
		r19 = <undefined
		ACCU = Scope[731][6]["once"](r19, func_unknown_1198563)
		return true
	}
	r7[Scope[1][2076]] = Scope[731][2]["path"]
	r7[Scope[1][2077]] = "https"
	ACCU = Scope[731][2]["method"] === "PUT"
	if (!Scope[731][2]["method"] === "PUT")
	{
		ACCU = Scope[731][2]["method"] === "POST"
		if (!Scope[731][2]["method"] === "POST")
		{
			ACCU = Scope[731][2]["method"] === "PATCH"
		}
	}
	Scope[731][8] = ACCU
	if (Scope[731][5])
	{
		if (typeof(Scope[731][5]["read"]) == "function")
		{
			ACCU = Scope[731][5]["read"](0)
		}
	}
	Scope[731][9] = Scope[1][2049]["bodyLength"](Scope[731][5])
	if (Scope[731][9] == null)
	{
		Scope[731][9] = Scope[731][2]["contentLength"]
	}
	ACCU = Scope[731][9] === 0
	if (!Scope[731][9] === 0)
	{
		ACCU = !(Scope[731][8])
	}
	if (ACCU)
	{
		Scope[731][9] = null
	}
	if (Scope[1][2087](Scope[731][2]["method"]))
	{
		if (Scope[731][9] > 0)
		{
			if (!Scope[731][2]["contentLength"] == null)
			{
				if (!Scope[731][2]["contentLength"] === Scope[731][9])
				{
					if (Scope[731][3][Scope[1][2064]])
					{
						r21 = new Scope[1][2050](Scope[731][2]["method"])
						ACCU = Scope[1][2049]["errorRequest"](Scope[731][3], Scope[731][2], r21)
						return false
					}
					r19 = new Scope[1][2050](Scope[731][2]["method"])
					ACCU = process["emitWarning"](r19)
				}
			}
		}
	}
	if (!(Scope[731][9] == null))
	{
		r19 = "no body must not have content length"
		ACCU = Scope[1][2047](Scope[731][5], r19)
		r19 = String(Scope[731][9])
		r7[Scope[1][2078]] = String(Scope[731][9])
		ACCU = r19
	}
	ACCU = Scope[731][4]["ref"]()
	ACCU = Scope[731][2]["method"] === "GET"
	if (!Scope[731][2]["method"] === "GET")
	{
		ACCU = Scope[731][2]["method"] === "HEAD"
		if (!Scope[731][2]["method"] === "HEAD")
		{
			ACCU = Scope[731][5] === null
		}
	}
	r10 = ACCU
	if (Scope[731][2]["expectContinue"])
	{
		r7[Scope[1][2079]] = "100-continue"
		{"endStream": <uninitialized_value, "signal": <uninitialized_value}["endStream"] = r10
		{"endStream": <uninitialized_value, "signal": <uninitialized_value}["signal"] = Scope[731][2]["signal"]
		Scope[731][6] = Scope[731][4]["request"](r7, {"endStream": <uninitialized_value, "signal": <uninitialized_value})
		r19 = "continue"
		ACCU = Scope[731][6]["once"](r19, func_unknown_1199846)
	}
	else
	{
		{"endStream": <uninitialized_value, "signal": <uninitialized_value}["endStream"] = r10
		{"endStream": <uninitialized_value, "signal": <uninitialized_value}["signal"] = Scope[731][2]["signal"]
		Scope[731][6] = Scope[731][4]["request"](r7, {"endStream": <uninitialized_value, "signal": <uninitialized_value})
		ACCU = func_unknown_1199846()
	}
	Scope[731][4][Scope[1][2071]]++
	Scope[731][4][Scope[1][2071]] = Scope[731][4][Scope[1][2071]]
	r19 = "response"
	ACCU = Scope[731][6]["once"](r19, func_unknown_1199200)
	r19 = "end"
	ACCU = Scope[731][6]["once"](r19, func_unknown_1199450)
	r19 = <undefined
	ACCU = Scope[731][6]["once"](r19, func_unknown_1199666)
	r19 = "error"
	ACCU = Scope[731][6]["once"](r19, func_unknown_1199726)
	r19 = "frameError"
	ACCU = Scope[731][6]["once"](r19, func_unknown_1199757)
	return true
}
function func_unknown_1199757(a0, a1)
{
	r2 = "HTTP/2: \"frameError\" received - type"
	r2 = (r2 + String(a0))
	r2 = (r2 + ", code")
	r2 = (r2 + String(a1))
	ACCU = Scope[1][2053]
	r1 = new Scope[1][2053](r2)
	ACCU = Scope[731][7](r1)
	return undefined
}
function func_unknown_1199726(a0)
{
	ACCU = Scope[731][7](a0)
	return undefined
}
function func_unknown_1199666()
{
	Scope[731][4][Scope[1][2071]] = (Scope[731][4][Scope[1][2071]] - 1)
	if (Scope[731][4][Scope[1][2071]] === 0)
	{
		ACCU = Scope[731][4]["unref"]()
	}
	return undefined
}
function func_unknown_1199450()
{
	ACCU = Scope[731][6]["state"] == null
	if (Scope[731][6]["state"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[731][6]["state"]["state"]
	}
	ACCU = ACCU == null
	if (!ACCU == null)
	{
		ACCU = Scope[731][6]["state"]["state"] < 6
	}
	if (ACCU)
	{
		r3 = []
		ACCU = Scope[731][2]["onComplete"](r3)
	}
	if (Scope[731][4][Scope[1][2071]] === 0)
	{
		ACCU = Scope[731][4]["unref"]()
	}
	r3 = "HTTP/2: stream half-closed (remote)"
	ACCU = Scope[1][2053]
	r2 = new Scope[1][2053](r3)
	ACCU = Scope[731][7](r2)
	r4 = Number(Scope[731][3][Scope[1][2061]])
	Number(Scope[731][3][Scope[1][2061]])++
	r5 = Number(Scope[731][3][Scope[1][2061]])
	Scope[731][3][Scope[1][2061]] = Number(Scope[731][3][Scope[1][2061]])
	Scope[731][3][Scope[1][2059]][r4] = null
	Scope[731][3][Scope[1][2060]] = Scope[731][3][Scope[1][2061]]
	ACCU = Scope[731][3][Scope[1][2068]]()
	return undefined
}
function func_unknown_1199200(a0)
{
	r3 = a0
	if (!a0 == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r3)
	}
	r4 = ToName(Scope[1][2080])
	r0 = r3[ToName(Scope[1][2080])]
	r1 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r3, r4)
	ACCU = Scope[731][2]["onResponseStarted"]()
	if (Scope[731][2]["aborted"])
	{
		r2 = new Scope[1][2051](r0)
		r7 = r2
		ACCU = Scope[1][2049]["errorRequest"](Scope[731][3], Scope[731][2], r7)
		ACCU = Scope[1][2049]["destroy"](Scope[731][6], r2)
		return undefined
	}
	r5 = Number(r0)
	r6 = Scope[1][2081](r1)
	r7 = Scope[731][6]["resume"]["bind"](Scope[731][6])
	r8 = ""
	r3 = Scope[731][2]["onHeaders"](r5, r6, r7, r8)
	if (r3 === false)
	{
		ACCU = Scope[731][6]["pause"]()
	}
	r5 = "data"
	ACCU = Scope[731][6]["on"](r5, func_unknown_1199401)
	return undefined
}
function func_unknown_1199401(a0)
{
	r0 = Scope[731][2]["onData"](a0)
	if (r0 === false)
	{
		ACCU = Scope[731][6]["pause"]()
	}
	return undefined
}
function func_unknown_1198563()
{
	Scope[731][4][Scope[1][2071]] = (Scope[731][4][Scope[1][2071]] - 1)
	if (Scope[731][4][Scope[1][2071]] === 0)
	{
		ACCU = Scope[731][4]["unref"]()
	}
	return undefined
}
function func_unknown_1198488()
{
	ACCU = Scope[731][2]["onUpgrade"](null, null, Scope[731][6])
	Scope[731][4][Scope[1][2071]]++
	Scope[731][4][Scope[1][2071]] = Scope[731][4][Scope[1][2071]]
	r3 = Number(Scope[731][3][Scope[1][2061]])
	Number(Scope[731][3][Scope[1][2061]])++
	r4 = Number(Scope[731][3][Scope[1][2061]])
	Scope[731][3][Scope[1][2061]] = Number(Scope[731][3][Scope[1][2061]])
	Scope[731][3][Scope[1][2059]][r3] = null
	return undefined
}
function func_unknown_1198122(a0)
{
	if (!Scope[731][2]["aborted"])
	{
		if (!Scope[731][2]["completed"])
		{
			ACCU = a0
			if (!a0)
			{
				ACCU = new Scope[1][2051](Scope[1][2051])
			}
			a0 = ACCU
			r4 = a0
			ACCU = Scope[1][2049]["errorRequest"](Scope[731][3], Scope[731][2], r4)
			if (!(Scope[731][6] == null))
			{
				ACCU = Scope[1][2049]["destroy"](Scope[731][6], a0)
			}
			ACCU = Scope[1][2049]["destroy"](Scope[731][5], a0)
			r3 = Number(Scope[731][3][Scope[1][2061]])
			Number(Scope[731][3][Scope[1][2061]])++
			r4 = Number(Scope[731][3][Scope[1][2061]])
			Scope[731][3][Scope[1][2061]] = Number(Scope[731][3][Scope[1][2061]])
			Scope[731][3][Scope[1][2059]][r3] = null
			ACCU = Scope[731][3][Scope[1][2068]]()
		}
	}
	return undefined
}
function func_unknown_1199846()
{
	if (!Scope[731][5])
		|| (Scope[731][9] === 0)
	{
		ACCU = Scope[1][2089](Scope[731][7], Scope[731][6], null, Scope[731][3], Scope[731][2], Scope[731][3][Scope[1][2063]], Scope[731][9], Scope[731][8])
	}
	else
	{
		if (Scope[1][2049]["isBuffer"](Scope[731][5]))
		{
			ACCU = Scope[1][2089](Scope[731][7], Scope[731][6], Scope[731][5], Scope[731][3], Scope[731][2], Scope[731][3][Scope[1][2063]], Scope[731][9], Scope[731][8])
		}
		else
		{
			if (Scope[1][2049]["isBlobLike"](Scope[731][5]))
			{
				if (typeof(Scope[731][5]["stream"]) == "function")
				{
					r3 = Scope[731][5]["stream"]()
					ACCU = Scope[1][2092](Scope[731][7], Scope[731][6], r3, Scope[731][3], Scope[731][2], Scope[731][3][Scope[1][2063]], Scope[731][9], Scope[731][8])
				}
				else
				{
					ACCU = Scope[1][2091](Scope[731][7], Scope[731][6], Scope[731][5], Scope[731][3], Scope[731][2], Scope[731][3][Scope[1][2063]], Scope[731][9], Scope[731][8])
				}
			}
			else
			{
				if (Scope[1][2049]["isStream"](Scope[731][5]))
				{
					ACCU = Scope[1][2090](Scope[731][7], Scope[731][3][Scope[1][2063]], Scope[731][8], Scope[731][6], Scope[731][5], Scope[731][3], Scope[731][2], Scope[731][9])
				}
				else
				{
					if (Scope[1][2049]["isIterable"](Scope[731][5]))
					{
						ACCU = Scope[1][2092](Scope[731][7], Scope[731][6], Scope[731][5], Scope[731][3], Scope[731][2], Scope[731][3][Scope[1][2063]], Scope[731][9], Scope[731][8])
					}
					else
					{
						ACCU = Scope[1][2047](false)
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_1197615(a0)
{
	ACCU = !(a0 === "GET")
	if (!(a0 === "GET"))
	{
		ACCU = !(a0 === "HEAD")
		if (!(a0 === "HEAD"))
		{
			if (!(a0 === "OPTIONS"))
			{
				if (!(a0 === "TRACE"))
				{
					ACCU = !(a0 === "CONNECT")
				}
			}
		}
	}
	return ACCU
}
function func_unknown_1197261(a0)
{
	ACCU = this[Scope[1][2062]]
	if (!this[Scope[1][2062]])
	{
		r4 = "HTTP/2: \"GOAWAY\" frame received with code"
		r4 = (r4 + String(a0))
		r5 = Scope[1][2049]["getSocketInfo"](this)
		ACCU = Scope[1][2052]
		ACCU = new Scope[1][2052](r4, r5)
	}
	r0 = ACCU
	r1 = this[Scope[1][2056]]
	r1[Scope[1][2063]] = null
	r1[Scope[1][2070]] = null
	if (!(this[Scope[1][2067]] == null))
	{
		r4 = this[Scope[1][2067]]
		r3 = r4["destroy"]
		ACCU = r3(r0)
		this[Scope[1][2067]] = null
		ACCU = null
	}
	r5 = this[Scope[1][2063]]
	ACCU = Scope[1][2049]["destroy"](r5, r0)
	r3 = r1[Scope[1][2059]]
	r2 = r3[r1[Scope[1][2061]]]
	r3 = r1[Scope[1][2059]]
	r6 = Number(r1[Scope[1][2061]])
	Number(r1[Scope[1][2061]])++
	r7 = Number(r1[Scope[1][2061]])
	r1[Scope[1][2061]] = Number(r1[Scope[1][2061]])
	r3[r6] = null
	r5 = r1
	r6 = r2
	r7 = r0
	ACCU = Scope[1][2049]["errorRequest"](r5, r6, r7)
	r1[Scope[1][2060]] = r1[Scope[1][2061]]
	r4 = r1[Scope[1][2057]]
	r4 = r4 === 0
	ACCU = Scope[1][2047](r4)
	r3 = r1["emit"]
	r5 = "disconnect"
	r6 = r1[Scope[1][2054]]
	[0][0] = r1
	r4 = r1
	r8 = r0
	ACCU = r3(r5, r6, [0], r8)
	r3 = r1[Scope[1][2068]]
	ACCU = r3()
	return undefined
}
function func_unknown_1197144()
{
	r2 = "other side closed"
	r5 = this[Scope[1][2063]]
	r3 = Scope[1][2049]["getSocketInfo"](r5)
	ACCU = Scope[1][2052]
	r0 = new Scope[1][2052](r2, r3)
	r1 = this["destroy"]
	ACCU = r1(r0)
	r3 = this[Scope[1][2063]]
	ACCU = Scope[1][2049]["destroy"](r3, r0)
	return undefined
}
function func_unknown_1197011(a0, a1, a2)
{
	if (a2 === 0)
	{
		r2 = "HTTP/2: \"frameError\" received - type"
		r2 = (r2 + String(a0))
		r2 = (r2 + ", code")
		r2 = (r2 + String(a1))
		ACCU = Scope[1][2053]
		r0 = new Scope[1][2053](r2)
		r1 = this[Scope[1][2063]]
		r1[Scope[1][2062]] = r0
		r2 = this[Scope[1][2056]]
		r1 = r2[Scope[1][2065]]
		ACCU = r1(r0)
	}
	return undefined
}
function func_unknown_1196920(a0)
{
	r1 = a0["code"]
	r1 = !(r1 === "ERR_TLS_CERT_ALTNAME_INVALID")
	ACCU = Scope[1][2047](r1)
	r0 = this[Scope[1][2063]]
	r0[Scope[1][2062]] = a0
	r1 = this[Scope[1][2056]]
	r0 = r1[Scope[1][2065]]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_1196783(a0)
{
	r0 = a0[Scope[1][2063]]
	ACCU = a0[Scope[1][2063]] == null
	if (a0[Scope[1][2063]] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["destroyed"]
	}
	r1 = ACCU
	if (r1 === false)
	{
		r1 = a0[Scope[1][2069]]
		if (r1 === 0)
		r1 = a0[Scope[1][2066]]
			&& (r1 === 0)
		{
			r1 = r0["unref"]
			ACCU = r1()
			r2 = a0[Scope[1][2067]]
			r1 = r2["unref"]
			ACCU = r1()
		}
		else
		{
			r1 = r0["ref"]
			ACCU = r1()
			r2 = a0[Scope[1][2067]]
			r1 = r2["ref"]
			ACCU = r1()
		}
	}
	return undefined
}
async function func_unknown_1195452(a0, a1)
{
	r2 = Scope[1]
	Scope[733][3] = a0
	Scope[733][2] = a1
	r3 = <closure>
	r4 = this
	r0 = a1
	ACCU = null
	Scope[733][4] = null
	r3 = <context>
	try
	{
		Scope[733][3][Scope[1][2063]] = Scope[733][2]
		if (!Scope[1][2072])
		{
			Scope[1][2072] = true
			r6 = "H2 support is experimental, expect them to change at any time."
			ACCU = process["emitWarning"](r6, {"code": "UNDICI-H2"})
		}
		{"createConnection": <uninitialized_value, "peerMaxConcurrentStreams": <uninitialized_value}["createConnection"] = func_unknown_1195626
		{"createConnection": <uninitialized_value, "peerMaxConcurrentStreams": <uninitialized_value}["peerMaxConcurrentStreams"] = Scope[733][3][Scope[1][2066]]
		r1 = Scope[1][2073]["connect"](Scope[733][3][Scope[1][2054]], {"createConnection": <uninitialized_value, "peerMaxConcurrentStreams": <uninitialized_value})
		r1[Scope[1][2071]] = 0
		r1[Scope[1][2056]] = Scope[733][3]
		r1[Scope[1][2063]] = Scope[733][2]
		r7 = "error"
		r6 = r1
		ACCU = Scope[1][2049]["addListener"](r6, r7, Scope[1][2083])
		r7 = "frameError"
		r6 = r1
		ACCU = Scope[1][2049]["addListener"](r6, r7, Scope[1][2084])
		r7 = "end"
		r6 = r1
		ACCU = Scope[1][2049]["addListener"](r6, r7, Scope[1][2085])
		r7 = "goaway"
		r6 = r1
		ACCU = Scope[1][2049]["addListener"](r6, r7, Scope[1][2086])
		r7 = <undefined
		r6 = r1
		ACCU = Scope[1][2049]["addListener"](r6, r7, func_unknown_1195846)
		r4 = r1["unref"]
		ACCU = r4()
		Scope[733][3][Scope[1][2067]] = r1
		Scope[733][2][Scope[1][2067]] = r1
		r7 = "error"
		ACCU = Scope[1][2049]["addListener"](Scope[733][2], r7, func_unknown_1196139)
		r7 = "end"
		ACCU = Scope[1][2049]["addListener"](Scope[733][2], r7, func_unknown_1196247)
		r7 = <undefined
		ACCU = Scope[1][2049]["addListener"](Scope[733][2], r7, func_unknown_1196353)
		Scope[733][4] = false
		r6 = <undefined
		ACCU = Scope[733][2]["on"](r6, func_unknown_1196559)
		{"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}[<undefined] = func_unknown_1196612
		{"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}["resume"] = func_unknown_1196645
		{"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}["destroy"] = func_unknown_1196663
		{"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}["busy"] = func_unknown_1196757
		r6 = "destroyed"
		ACCU = DefineAccessorPropertyUnchecked({"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}, r6, func_unknown_1196730, null, 0)
		r4 = r0
		ACCU = {"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}
		return {"version": "h2", "defaultPipelining": inf, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1196730()
{
	return Scope[733][2]["destroyed"]
}
function func_unknown_1196757()
{
	return false
}
function func_unknown_1196663(a0, a1)
{
	if (Scope[733][4])
	{
		ACCU = <undefined(a1)
	}
	else
	{
		r1 = Scope[733][2]["destroy"](a0)
		r0 = r1["on"]
		r2 = <undefined
		ACCU = r0(r2, a1)
	}
	return undefined
}
function func_unknown_1196645()
{
	ACCU = Scope[1][2082](Scope[733][3])
	return undefined
}
function func_unknown_1196612()
{
	r1 = ...
	r0 = ...
	r3 = undefined
	r5 = r1
	return Scope[1][2088].call(r3, Scope[733][3], ...r5)
}
function func_unknown_1196559()
{
	ACCU = Scope[733][4]
	Scope[733][4] = true
	return undefined
}
function func_unknown_1196353()
{
	ACCU = this[Scope[1][2062]]
	if (!this[Scope[1][2062]])
	{
		r2 = <undefined
		r3 = Scope[1][2049]["getSocketInfo"](this)
		ACCU = Scope[1][2052]
		ACCU = new Scope[1][2052](r2, r3)
	}
	r0 = ACCU
	Scope[733][3][Scope[1][2063]] = null
	if (!(this[Scope[1][2067]] == null))
	{
		r2 = this[Scope[1][2067]]
		r1 = r2["destroy"]
		ACCU = r1(r0)
	}
	Scope[733][3][Scope[1][2060]] = Scope[733][3][Scope[1][2061]]
	ACCU = Scope[1][2047](Scope[733][3][Scope[1][2057]] === 0)
	r3 = "disconnect"
	[0][0] = Scope[733][3]
	r6 = r0
	ACCU = Scope[733][3]["emit"](r3, Scope[733][3][Scope[1][2054]], [0], r6)
	ACCU = Scope[733][3][Scope[1][2068]]()
	return undefined
}
function func_unknown_1196247()
{
	r4 = "other side closed"
	r5 = Scope[1][2049]["getSocketInfo"](this)
	ACCU = Scope[1][2052]
	r3 = new Scope[1][2052](r4, r5)
	ACCU = Scope[1][2049]["destroy"](this, r3)
	return undefined
}
function func_unknown_1196139(a0)
{
	r1 = a0["code"]
	r1 = !(r1 === "ERR_TLS_CERT_ALTNAME_INVALID")
	ACCU = Scope[1][2047](r1)
	this[Scope[1][2062]] = a0
	r1 = this[Scope[1][2056]]
	r0 = r1[Scope[1][2065]]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_1195846()
{
	r6 = this
	if (!this == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r6)
	}
	r7 = ToName(Scope[1][2056])
	ACCU = r6[ToName(Scope[1][2056])]
	r0 = r6[ToName(Scope[1][2056])]
	r6 = r6[ToName(Scope[1][2056])]
	if (!ACCU == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r6)
	}
	r7 = ToName(Scope[1][2063])
	r1 = r6[ToName(Scope[1][2063])]
	r6 = this[Scope[1][2063]]
	ACCU = r6[Scope[1][2062]]
	if (!r6[Scope[1][2062]])
	{
		ACCU = this[Scope[1][2062]]
		if (!this[Scope[1][2062]])
		{
			r7 = <undefined
			r8 = Scope[1][2049]["getSocketInfo"](r1)
			ACCU = Scope[1][2052]
			ACCU = new Scope[1][2052](r7, r8)
		}
	}
	r2 = ACCU
	r0[Scope[1][2067]] = null
	if (r0["destroyed"])
	{
		r7 = r0[Scope[1][2058]]
		r7 = r7 === 0
		ACCU = Scope[1][2047](r7)
		r7 = r0[Scope[1][2059]]
		r6 = r7[<invalid-map:696c7073]
		r8 = r0[Scope[1][2061]]
		r3 = r6(r8)
		r4 = 0
		while (true)
		{
			if (!r4 < r3["length"]) break
			r5 = r3[r4]
			r8 = r0
			r9 = r5
			r10 = r2
			ACCU = Scope[1][2049]["errorRequest"](r8, r9, r10)
			r4++
			r4 = r4
		}
	}
	return undefined
}
function func_unknown_1195626()
{
	return Scope[733][2]
}
function func_unknown_1195257(a0)
{
	r0 = []
	r11 = Object[<invalid-map:72746e65](a0)
	r10 = GetIterator(r11)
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
			r2 = r16
			r18 = GetIterator(r2)
			r17 = r18["next"]
			r19 = false
			ACCU = null
			r22 = null
			r23 = <context>
			try
			{
				if (!false)
				r19 = true
				r24 = r17()
				ACCU = r24["done"]
					&& (!r24["done"])
				{
					r24 = r24["value"]
					r19 = false
					ACCU = r24
				}
				else
				{
					r5 = undefined
					if (!r19)
					r19 = true
					r24 = r17()
						&& (!r24["done"])
					{
						r24 = r24["value"]
						r19 = false
						ACCU = r24
					}
					else
					{
						r6 = undefined
						r21 = -1
						r20 = -1
					}
				}
			}
			catch
			{
				r21 = ACCU
				r20 = 0
				r22 = null
			}
			ACCU = r19
			if (!r19)
			{
				r25 = <context>
				try
				{
					if (!r18["return"] == undefined)
					{
						r26 = r18["return"]
						ACCU = r26()
					}
					catch {}
					if (r20 === 0)
					{
						ACCU = r22
						r12 = 0
						r14 = null
						r13 = r21
						break
						r17 = Array
						r16 = Array[<invalid-map:72417369]
						if (Array[<invalid-map:72417369](r6))
						{
							r17 = GetIterator(r6)
							r16 = r17["next"]
							r18 = false
							ACCU = null
							r21 = null
							r22 = <context>
							try
							{
								while (true)
								{
									r18 = true
									r23 = r16()
									if (r23["done"]) break
									r23 = r23["value"]
									r18 = false
									r1 = r23
									r8 = r1
									r23 = r0[<invalid-map:68737570]
									r25 = Buffer["from"](r5)
									r26 = Buffer["from"](r1)
									ACCU = r23(r25, r26)
									ACCU = -1
									r20 = -1
									r19 = -1
								}
								catch
								{
									r20 = ACCU
									r19 = 0
									r21 = null
								}
								if (!r18)
								{
									r23 = <context>
									try
									{
										if (!r17["return"] == undefined)
										{
											r24 = r17["return"]
											ACCU = r24()
										}
										catch {}
										if (r19 === 0)
										{
											ACCU = r21
											r12 = 0
											r14 = null
											r13 = r20
											break
											continue
											r16 = r0[<invalid-map:68737570]
											r18 = Buffer["from"](r5)
											r19 = Buffer["from"](r6)
											ACCU = r16(r18, r19)
										}
										r13 = -1
										r12 = -1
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
	if (r12 === 0)
	{
		ACCU = r14
		throw r13
	}
	return r0
}
async function func_unknown_1192633(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r7 = Scope[1]
	Scope[734][2] = a4
	r8 = <closure>
	r9 = this
	r0 = a4
	Scope[734][3] = null
	ACCU = func_unknown_1192729
	r8 = <context>
	try
	{
		ACCU = !(a5 === 0)
		if (!!(a5 === 0))
		{
			r10 = a2[Scope[1][1995]]
			ACCU = r10 === 0
		}
		r10 = ACCU
		r11 = "iterator body cannot be pipelined"
		ACCU = Scope[1][1976](r10, r11)
		Scope[734][3] = null
		r2 = func_unknown_1192768
		r12 = <undefined
		r10 = Scope[734][2]["on"](r12, func_unknown_1192729)
		r9 = r10["on"]
		r11 = "drain"
		ACCU = r9(r11, func_unknown_1192729)
		r9 = Scope[1][2046]
		r10 = {"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["abort"] = a0
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["socket"] = Scope[734][2]
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["request"] = a3
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["contentLength"] = a5
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["client"] = a2
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["expectsPayload"] = a7
		{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["header"] = a6
		ACCU = Scope[1][2046]
		r3 = new Scope[1][2046]({"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value})
		ACCU = null
		r11 = null
		r12 = <context>
		try
		{
			r13 = <context>
			try
			{
				ACCU = a1[Symbol.asyncIterator]
				r16 = a1
				if (!a1[Symbol.asyncIterator] == undefined)
				{
					r17 = a1[Symbol.asyncIterator]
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
							r22 = r0
							r22 = await r23
							r23 = _GeneratorGetResumeMode(r0)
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
								r6 = r4
								if (Scope[734][2][Scope[None][2005]])
								{
									throw Scope[734][2][Scope[None][2005]]
									r21 = r3[<undefined]
									if (r21(r6)) continue
									r22 = r2()
									r21 = r0
									r21 = await r22
									r22 = _GeneratorGetResumeMode(r0)
									if (r22 === 0) continue
									throw r21
									ACCU = r21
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
						if (!r16)
						{
							r21 = <context>
							try
							{
								if (!r15["return"] == undefined)
								{
									r22 = r15["return"]
									r24 = r22()
									r23 = r0
									r23 = await r24
									r24 = _GeneratorGetResumeMode(r0)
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
										r14 = r3["end"]
										ACCU = r14()
									}
								}
							}
						}
					}
				}
			}
			catch
			{
				r14 = ACCU
				ACCU = null
				r14 = Scope[734]
				r15 = r3["destroy"]
				ACCU = r15(Scope[735][2])
				ACCU = Scope[734]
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
		r16 = <undefined
		r14 = Scope[734][2]["off"](r16, func_unknown_1192729)
		r13 = r14["off"]
		r15 = "drain"
		ACCU = r13(r15, func_unknown_1192729)
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
		r10 = undefined
		r9 = r0
		ACCU = r10
		return r10
	}
	catch {}
	r10 = ACCU
	r9 = r0
	return r10
}
