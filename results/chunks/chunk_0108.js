function func_unknown_1192768()
{
	ACCU = Promise
	return new Promise(func_unknown_1192784)
}
function func_unknown_1192784(a0, a1)
{
	ACCU = Scope[1][1976](Scope[734][3] === null)
	if (Scope[734][2][Scope[1][2005]])
	{
		ACCU = a1(Scope[734][2][Scope[1][2005]])
	}
	else
	{
		Scope[734][3] = a0
	}
	return undefined
}
function func_unknown_1192729()
{
	if (Scope[734][3])
	{
		Scope[734][3] = null
		ACCU = Scope[734][3]()
	}
	return undefined
}
async function func_unknown_1192295(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r4 = a5 === a1["size"]
		r5 = "blob body must have content length"
		ACCU = Scope[1][1976](r4, r5)
		r3 = <context>
		try
		{
			ACCU = a5 == null
			if (!a5 == null)
			{
				if (!a5 === a1["size"])
				{
					throw new Scope[1][1980](r0)
					r6 = a1["arrayBuffer"]
					r7 = r6()
					r6 = r0
					r6 = await r7
					r7 = _GeneratorGetResumeMode(r0)
					if (!r7 === 0)
					{
						throw r6
						r1 = Buffer["from"](r6)
						r4 = a4["cork"]
						ACCU = r4()
						r4 = a4[<undefined]
						r6 = String(a6)
						r6 = (r6 + "content-length:")
						r6 = (r6 + String(a5))
						r6 = (r6 + "\r\n\r\n")
						r7 = "latin1"
						ACCU = r4(r6, r7)
						r4 = a4[<undefined]
						ACCU = r4(r1)
						r4 = a4["uncork"]
						ACCU = r4()
						r4 = a3["onBodySent"]
						ACCU = r4(r1)
						r4 = a3["onRequestSent"]
						ACCU = r4()
						if (!(a7))
						{
							r4 = a3["reset"]
							if (!(r4 === false))
							{
								a4[Scope[1][1991]] = true
								ACCU = true
								r4 = a2[Scope[1][2019]]
								ACCU = r4()
							}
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
			ACCU = a0(Scope[736][2])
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
function func_unknown_1191871(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r0 = <context>
	try
	{
		if (a1)
		{
			if (Scope[1][1977]["isBuffer"](a1))
			{
				r2 = a5 === a1["byteLength"]
				r3 = "buffer body must have content length"
				ACCU = Scope[1][1976](r2, r3)
				r1 = a4["cork"]
				ACCU = r1()
				r1 = a4[<undefined]
				r3 = String(a6)
				r3 = (r3 + "content-length:")
				r3 = (r3 + String(a5))
				r3 = (r3 + "\r\n\r\n")
				r4 = "latin1"
				ACCU = r1(r3, r4)
				r1 = a4[<undefined]
				ACCU = r1(a1)
				r1 = a4["uncork"]
				ACCU = r1()
				r1 = a3["onBodySent"]
				ACCU = r1(a1)
				if (!(a7))
				{
					r1 = a3["reset"]
					if (!(r1 === false))
					{
						a4[Scope[1][1991]] = true
						ACCU = true
					}
					else
					{
						if (a5 === 0)
						{
							r1 = a4[<undefined]
							r3 = String(a6)
							r3 = (r3 + "content-length: 0\r\n\r\n")
							r4 = "latin1"
							ACCU = r1(r3, r4)
						}
						else
						{
							r2 = a5 === null
							r3 = "no body must not have content length"
							ACCU = Scope[1][1976](r2, r3)
							r1 = a4[<undefined]
							r3 = String(a6)
							r3 = (r3 + "\r\n")
							r4 = "latin1"
							ACCU = r1(r3, r4)
							r1 = a3["onRequestSent"]
							ACCU = r1()
							r1 = a2[Scope[1][2019]]
							ACCU = r1()
						}
					}
				}
			}
		}
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		ACCU = a0(Scope[737][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_1190880(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r0 = Scope[1]
	Scope[738][4] = a1
	Scope[738][3] = a2
	Scope[738][2] = a4
	Scope[738][5] = null
	Scope[738][6] = null
	Scope[738][7] = null
	Scope[738][8] = null
	Scope[738][9] = null
	Scope[738][10] = null
	ACCU = !(a5 === 0)
	if (!!(a5 === 0))
	{
		ACCU = Scope[738][3][Scope[1][1995]] === 0
	}
	r2 = ACCU
	r3 = "stream body cannot be pipelined"
	ACCU = Scope[1][1976](r2, r3)
	Scope[738][5] = false
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["abort"] = a0
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["socket"] = Scope[738][2]
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["request"] = a3
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["contentLength"] = a5
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["client"] = Scope[738][3]
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["expectsPayload"] = a7
	{"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value}["header"] = a6
	ACCU = Scope[1][2046]
	Scope[738][6] = new Scope[1][2046]({"abort": <uninitialized_value, "socket": <uninitialized_value, "request": <uninitialized_value, "contentLength": <uninitialized_value, "client": <uninitialized_value, "expectsPayload": <uninitialized_value, "header": <uninitialized_value})
	Scope[738][7] = func_unknown_1191068
	Scope[738][8] = func_unknown_1191160
	Scope[738][9] = func_unknown_1191198
	Scope[738][10] = func_unknown_1191310
	r6 = "data"
	r4 = Scope[738][4]["on"](r6, Scope[738][7])
	r3 = r4["on"]
	r5 = "end"
	r3 = r3(r5, Scope[738][10])
	r2 = r3["on"]
	r4 = "error"
	r2 = r2(r4, Scope[738][10])
	r1 = r2["on"]
	r3 = <undefined
	ACCU = r1(r3, Scope[738][9])
	if (Scope[738][4]["resume"])
	{
		ACCU = Scope[738][4]["resume"]()
	}
	r4 = "drain"
	r2 = Scope[738][2]["on"](r4, Scope[738][8])
	r1 = r2["on"]
	r3 = "error"
	ACCU = r1(r3, Scope[738][10])
	switch ()
	case Scope[738][4]["errorEmitted"]:
	{
		if (!Scope[738][4]["errored"]) break
	}
	case Scope[738][4]["errorEmitted"]:
	{
		ACCU = setImmediate(func_unknown_1191739)
		break
	}
	default:
	{
		ACCU = Scope[738][4]["endEmitted"]
		if (!Scope[738][4]["endEmitted"] == undefined)
		{
			ACCU = Scope[738][4]["readableEnded"]
		}
		if (!ACCU) break
		ACCU = setImmediate(func_unknown_1191803)
	}
	ACCU = Scope[738][4]["closeEmitted"]
	if (!Scope[738][4]["closeEmitted"] == undefined)
	{
		ACCU = Scope[738][4][<undefined]
	}
	if (ACCU)
	{
		ACCU = setImmediate(Scope[738][9])
	}
	return undefined
}
function func_unknown_1191803()
{
	return Scope[738][10](null)
}
function func_unknown_1191739()
{
	return Scope[738][10](Scope[738][4]["errored"])
}
function func_unknown_1191310(a0)
{
	if (!Scope[738][5])
	{
		Scope[738][5] = true
		ACCU = Scope[738][2]["destroyed"]
		if (!Scope[738][2]["destroyed"])
		{
			ACCU = Scope[738][2][Scope[1][1998]]
			if (Scope[738][2][Scope[1][1998]])
			{
				ACCU = Scope[738][3][Scope[1][1995]] <= 1
			}
		}
		r1 = ACCU
		ACCU = Scope[1][1976](r1)
		r3 = "drain"
		r1 = Scope[738][2]["off"](r3, Scope[738][8])
		r0 = r1["off"]
		r2 = "error"
		ACCU = r0(r2, Scope[738][10])
		r4 = "data"
		r2 = Scope[738][4]["removeListener"](r4, Scope[738][7])
		r1 = r2["removeListener"]
		r3 = "end"
		r1 = r1(r3, Scope[738][10])
		r0 = r1["removeListener"]
		r2 = <undefined
		ACCU = r0(r2, Scope[738][9])
		ACCU = a0
		if (!a0)
		{
			r0 = <context>
			try
			{
				ACCU = Scope[738][6]["end"]()
			}
			catch
			{
				r1 = ACCU
				ACCU = null
				r1 = Scope[738]
				a0 = Scope[739][2]
				ACCU = Scope[738]
			}
		}
		ACCU = Scope[738][6]["destroy"](a0)
		if (a0)
		r0 = a0["code"]
			&& (!r0 === "UND_ERR_INFO")
		r0 = a0["message"]
			|| (!r0 === "reset")
		{
			ACCU = Scope[1][1977]["destroy"](Scope[738][4], a0)
		}
		else
		{
			ACCU = Scope[1][1977]["destroy"](Scope[738][4])
		}
	}
	return undefined
}
function func_unknown_1191198()
{
	ACCU = <undefined(func_unknown_1191219)
	if (!Scope[738][5])
	{
		Scope[740][2] = null
		Scope[740][2] = new Scope[1][1982](Scope[738])
		ACCU = <undefined(func_unknown_1191288)
		ACCU = Scope[738]
	}
	return undefined
}
function func_unknown_1191288()
{
	return Scope[738][10](Scope[740][2])
}
function func_unknown_1191219()
{
	r2 = "error"
	ACCU = Scope[738][4]["removeListener"](r2, Scope[738][10])
	return undefined
}
function func_unknown_1191160()
{
	if (!Scope[738][5])
	{
		if (Scope[738][4]["resume"])
		{
			ACCU = Scope[738][4]["resume"]()
		}
	}
	return undefined
}
function func_unknown_1191068(a0)
{
	ACCU = Scope[738][5]
	if (!Scope[738][5])
	{
		r0 = <context>
		try
		{
			ACCU = !(Scope[738][6][<undefined](a0))
			if (!(Scope[738][6][<undefined](a0)))
			{
				if (this["pause"])
				{
					r1 = this["pause"]
					ACCU = r1()
				}
			}
		}
		catch
		{
			r1 = ACCU
			ACCU = null
			r1 = Scope[738]
			ACCU = Scope[1][1977]["destroy"](this, Scope[741][2])
			ACCU = Scope[738]
		}
	}
	return undefined
}
function func_unknown_1189177(a0, a1)
{
	r18 = Scope[1]
	Scope[742][3] = a0
	Scope[742][2] = a1
	Scope[742][4] = null
	Scope[742][5] = null
	Scope[742][4] = Scope[742][2][<undefined]
	r6 = Scope[742][2]["headers"]
	r7 = Scope[742][2]["contentLength"]
	ACCU = Scope[742][2]["method"] === "PUT"
	if (!Scope[742][2]["method"] === "PUT")
	{
		ACCU = Scope[742][2]["method"] === "POST"
		if (!Scope[742][2]["method"] === "POST")
		{
			if (!Scope[742][2]["method"] === "PATCH")
			{
				if (!Scope[742][2]["method"] === "QUERY")
				{
					if (!Scope[742][2]["method"] === "PROPFIND")
					{
						ACCU = Scope[742][2]["method"] === "PROPPATCH"
					}
				}
			}
		}
	}
	r8 = ACCU
	r20 = Scope[1][1977]
	r21 = Scope[742][4]
	if (Scope[1][1977]["isFormDataLike"](Scope[742][4]))
	{
		if (!Scope[1][2026])
		{
			r19 = Scope[1][1975]()
			Scope[1][2026] = r19["extractBody"]
		}
		r19 = Scope[1][2026](Scope[742][4])
		r21 = GetIterator(r19)
		r20 = r21["next"]
		r22 = false
		ACCU = null
		r25 = null
		r26 = <context>
		try
		{
			if (!false)
			r22 = true
			r27 = r20()
			ACCU = r27["done"]
				&& (!r27["done"])
			{
				r27 = r27["value"]
				r22 = false
				ACCU = r27
			}
			else
			{
				r16 = undefined
				if (!r22)
				r22 = true
				r27 = r20()
					&& (!r27["done"])
				{
					r27 = r27["value"]
					r22 = false
					ACCU = r27
				}
				else
				{
					r17 = undefined
					r24 = -1
					r23 = -1
				}
			}
		}
		catch
		{
			r24 = ACCU
			r23 = 0
			r25 = null
		}
		if (!r22)
		{
			r28 = <context>
			try
			{
				if (!r21["return"] == undefined)
				{
					r29 = r21["return"]
					ACCU = r29()
				}
				catch {}
			}
		}
		if (r23 === 0)
		{
			ACCU = r25
			throw r24
		}
		if (Scope[742][2][<undefined] == null)
		{
			r21 = "content-type"
			ACCU = Scope[742][2]["headers"][<invalid-map:68737570](r21, r17)
		}
		Scope[742][4] = r16["stream"]
		r7 = r16["length"]
	}
	else
	{
		if (Scope[1][1977]["isBlobLike"](Scope[742][4]))
		{
			if (Scope[742][2][<undefined] == null)
			{
				if (Scope[742][4]["type"])
				{
					r21 = "content-type"
					ACCU = Scope[742][2]["headers"][<invalid-map:68737570](r21, Scope[742][4]["type"])
				}
			}
		}
	}
	if (Scope[742][4])
	{
		if (typeof(Scope[742][4]["read"]) == "function")
		{
			ACCU = Scope[742][4]["read"](0)
		}
	}
	ACCU = Scope[1][1977]["bodyLength"](Scope[742][4])
	r9 = Scope[1][1977]["bodyLength"](Scope[742][4])
	if (!Scope[1][1977]["bodyLength"](Scope[742][4]) == undefined)
	{
		ACCU = r7
	}
	r7 = ACCU
	if (ACCU === null)
	{
		r7 = Scope[742][2]["contentLength"]
	}
	if (r7 === 0)
	{
		if (!(r8))
		{
			r7 = null
		}
	}
	if (Scope[1][2040](Scope[742][2]["method"]))
	{
		if (r7 > 0)
		{
			if (!Scope[742][2]["contentLength"] == null)
			{
				if (!Scope[742][2]["contentLength"] === r7)
				{
					if (Scope[742][3][Scope[1][2014]])
					{
						r23 = new Scope[1][1980](Scope[742][2]["method"])
						ACCU = Scope[1][1977]["errorRequest"](Scope[742][3], Scope[742][2], r23)
						return false
					}
					r21 = new Scope[1][1980](Scope[742][2]["method"])
					ACCU = process["emitWarning"](r21)
				}
			}
		}
	}
	Scope[742][5] = Scope[742][3][Scope[1][2007]]
	ACCU = func_unknown_1189865
	r19 = <context>
	try
	{
		ACCU = Scope[742][2]["onConnect"](func_unknown_1189865)
	}
	catch
	{
		r20 = ACCU
		ACCU = null
		r20 = Scope[742]
		ACCU = Scope[1][1977]["errorRequest"](Scope[742][3], Scope[742][2], Scope[743][2])
		ACCU = Scope[742]
	}
	if (Scope[742][2]["aborted"])
	{
		return false
	}
	if (Scope[742][2]["method"] === "HEAD")
	{
		Scope[742][5][Scope[1][1991]] = true
		ACCU = true
	}
	ACCU = Scope[742][2]["upgrade"]
	if (!Scope[742][2]["upgrade"])
	{
		ACCU = Scope[742][2]["method"] === "CONNECT"
	}
	if (ACCU)
	{
		Scope[742][5][Scope[1][1991]] = true
		ACCU = true
	}
	if (!(Scope[742][2]["reset"] == null))
	{
		Scope[742][5][Scope[1][1991]] = Scope[742][2]["reset"]
		ACCU = Scope[742][2]["reset"]
	}
	if (Scope[742][3][Scope[1][2015]])
	{
		r21 = Number(Scope[742][5][Scope[1][2016]])
		Number(Scope[742][5][Scope[1][2016]])++
		r22 = Number(Scope[742][5][Scope[1][2016]])
		Scope[742][5][Scope[1][2016]] = Number(Scope[742][5][Scope[1][2016]])
		if (r21 >= Scope[742][3][Scope[1][2015]])
		{
			Scope[742][5][Scope[1][1991]] = true
			ACCU = true
		}
	}
	if (Scope[742][2]["blocking"])
	{
		Scope[742][5][Scope[1][1994]] = true
		ACCU = true
	}
	r19 = String(Scope[742][2]["method"])
	r19 = (r19 + "")
	r19 = (r19 + String(Scope[742][2]["path"]))
	r11 = (r19 + " HTTP/1.1\r\n")
	if (typeof(Scope[742][2]["host"]) == "string")
	{
		r20 = "host:"
		r20 = (r20 + String(Scope[742][2]["host"]))
		r19 = r11
		r11 = (r11 + (r20 + "\r\n"))
	}
	else
	{
		r19 = r11
		r11 = (r11 + Scope[742][3][Scope[1][2002]])
	}
	if (Scope[742][2]["upgrade"])
	{
		r20 = "connection: upgrade\r\nupgrade:"
		r20 = (r20 + String(Scope[742][2]["upgrade"]))
		r19 = r11
		r11 = (r11 + (r20 + "\r\n"))
	}
	else
	{
		if (Scope[742][3][Scope[1][2006]])
			&& (!Scope[742][5][Scope[1][1991]])
		{
			r19 = r11
			r11 = (r11 + "connection: keep-alive\r\n")
		}
		else
		{
			r19 = r11
			r11 = (r11 + "connection: close\r\n")
		}
	}
	if (Array[<invalid-map:72417369](Scope[742][2]["headers"]))
	{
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
					r20 = String(r13)
					r20 = (r20 + ":")
					r20 = (r20 + String(r14[r15]))
					r19 = r11
					r11 = (r11 + (r20 + "\r\n"))
					r15++
					r15 = r15
				}
				continue
			}
			r20 = String(r13)
			r20 = (r20 + ":")
			r20 = (r20 + String(r14))
			r19 = r11
			r11 = (r11 + (r20 + "\r\n"))
			r12 = (r12 + 2)
		}
	}
	if (Scope[1][1978]["sendHeaders"]["hasSubscribers"])
	{
		{"request": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value}["request"] = Scope[742][2]
		{"request": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value}["headers"] = r11
		{"request": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value}["socket"] = Scope[742][5]
		ACCU = Scope[1][1978]["sendHeaders"]["publish"]({"request": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value})
	}
	if (!Scope[742][4])
		|| (r9 === 0)
	{
		r25 = r7
		r26 = r11
		r27 = r8
		ACCU = Scope[1][2043](func_unknown_1189865, null, Scope[742][3], Scope[742][2], Scope[742][5], r25, r26, r27)
	}
	else
	{
		if (Scope[1][1977]["isBuffer"](Scope[742][4]))
		{
			r25 = r7
			r26 = r11
			r27 = r8
			ACCU = Scope[1][2043](func_unknown_1189865, Scope[742][4], Scope[742][3], Scope[742][2], Scope[742][5], r25, r26, r27)
		}
		else
		{
			if (Scope[1][1977]["isBlobLike"](Scope[742][4]))
			{
				if (typeof(Scope[742][4]["stream"]) == "function")
				{
					r21 = Scope[742][4]["stream"]()
					r25 = r7
					r26 = r11
					r27 = r8
					ACCU = Scope[1][2045](func_unknown_1189865, r21, Scope[742][3], Scope[742][2], Scope[742][5], r25, r26, r27)
				}
				else
				{
					r25 = r7
					r26 = r11
					r27 = r8
					ACCU = Scope[1][2044](func_unknown_1189865, Scope[742][4], Scope[742][3], Scope[742][2], Scope[742][5], r25, r26, r27)
				}
			}
			else
			{
				if (Scope[1][1977]["isStream"](Scope[742][4]))
				{
					r25 = r7
					r26 = r11
					r27 = r8
					ACCU = Scope[1][2042](func_unknown_1189865, Scope[742][4], Scope[742][3], Scope[742][2], Scope[742][5], r25, r26, r27)
				}
				else
				{
					if (Scope[1][1977]["isIterable"](Scope[742][4]))
					{
						r25 = r7
						r26 = r11
						r27 = r8
						ACCU = Scope[1][2045](func_unknown_1189865, Scope[742][4], Scope[742][3], Scope[742][2], Scope[742][5], r25, r26, r27)
					}
					else
					{
						ACCU = Scope[1][1976](false)
					}
				}
			}
		}
	}
	return true
}
function func_unknown_1189865(a0)
{
	if (!Scope[742][2]["aborted"])
	{
		if (!Scope[742][2]["completed"])
		{
			ACCU = a0
			if (!a0)
			{
				ACCU = new Scope[1][1982](Scope[1][1977]["errorRequest"])
			}
			r4 = ACCU
			ACCU = Scope[1][1977]["errorRequest"](Scope[742][3], Scope[742][2], r4)
			ACCU = Scope[1][1977]["destroy"](Scope[742][4])
			r4 = "aborted"
			ACCU = Scope[1][1986]
			r3 = new Scope[1][1986](r4)
			ACCU = Scope[1][1977]["destroy"](Scope[742][5], r3)
		}
	}
	return undefined
}
function func_unknown_1189089(a0)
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
function func_unknown_1188736(a0)
{
	r0 = a0[Scope[1][2007]]
	if (a0[Scope[1][2007]])
	{
		if (!r0["destroyed"])
		{
			r3 = a0[Scope[1][1997]]
			if (r3 === 0)
			{
				if (!(r0[Scope[1][2000]]))
				{
					if (r0["unref"])
					{
						r3 = r0["unref"]
						ACCU = r3()
						r0[Scope[1][2000]] = true
						ACCU = true
					}
				}
			}
			else
			{
				if (r0[Scope[1][2000]])
				{
					if (r0["ref"])
					{
						r3 = r0["ref"]
						ACCU = r3()
						r0[Scope[1][2000]] = false
						ACCU = false
					}
				}
			}
			r3 = a0[Scope[1][1997]]
			if (r3 === 0)
			{
				r3 = r0[Scope[1][1993]]
				r3 = r3["timeoutType"]
				if (!(r3 === Scope[1][2036]))
				{
					r4 = r0[Scope[1][1993]]
					r3 = r4[<undefined]
					r5 = a0[Scope[1][2008]]
					ACCU = r3(r5, Scope[1][2036])
				}
			}
			else
			{
				r3 = a0[Scope[1][1995]]
				if (r3 > 0)
				{
					r3 = r0[Scope[1][1993]]
					r3 = r3["statusCode"]
					if (r3 < 200)
					{
						r3 = r0[Scope[1][1993]]
						r3 = r3["timeoutType"]
						if (!r3 === Scope[1][2034])
						{
							r3 = a0[Scope[1][1999]]
							r1 = r3[a0[Scope[1][2004]]]
							ACCU = r1["headersTimeout"] == null
							if (!r1["headersTimeout"] == null)
							{
								ACCU = r1["headersTimeout"]
							}
							else
							{
								ACCU = a0[Scope[1][2012]]
							}
							r2 = ACCU
							r4 = r0[Scope[1][1993]]
							r3 = r4[<undefined]
							ACCU = r3(r2, Scope[1][2034])
						}
					}
				}
			}
		}
	}
	return undefined
}
async function func_unknown_1187199(a0, a1)
{
	r1 = Scope[1]
	Scope[744][3] = a0
	Scope[744][2] = a1
	r2 = <closure>
	r3 = this
	r0 = a1
	ACCU = null
	Scope[744][4] = null
	r2 = <context>
	try
	{
		r3 = Scope[744][3]
		Scope[744][3][Scope[1][2007]] = Scope[744][2]
		if (!Scope[1][2027])
		{
			r3 = r0
			r3 = await Scope[1][2028]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
			}
			Scope[1][2027] = r3
			Scope[1][2028] = null
		}
		Scope[744][2][Scope[1][2000]] = false
		Scope[744][2][Scope[1][1998]] = false
		Scope[744][2][Scope[1][1991]] = false
		Scope[744][2][Scope[1][1994]] = false
		ACCU = Scope[1][2037]
		Scope[744][2][Scope[1][1993]] = new Scope[1][2037](Scope[744][3], Scope[744][2], Scope[1][2027])
		r5 = "error"
		ACCU = Scope[1][2024](Scope[744][2], r5, func_unknown_1187318)
		r5 = "readable"
		ACCU = Scope[1][2024](Scope[744][2], r5, func_unknown_1187526)
		r5 = "end"
		ACCU = Scope[1][2024](Scope[744][2], r5, func_unknown_1187583)
		r5 = <undefined
		ACCU = Scope[1][2024](Scope[744][2], r5, func_unknown_1187760)
		Scope[744][4] = false
		r5 = <undefined
		ACCU = Scope[744][2]["on"](r5, func_unknown_1188305)
		{"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}[<undefined] = func_unknown_1188356
		{"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}["resume"] = func_unknown_1188389
		{"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}["destroy"] = func_unknown_1188407
		{"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}["busy"] = func_unknown_1188501
		r5 = "destroyed"
		ACCU = DefineAccessorPropertyUnchecked({"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}, r5, func_unknown_1188474, null, 0)
		r3 = r0
		ACCU = {"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}
		return {"version": "h1", "defaultPipelining": 1, <undefined: <uninitialized_value, "resume": <uninitialized_value, "destroy": <uninitialized_value, "destroyed": <uninitialized_value, "busy": <uninitialized_value}
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1188474()
{
	return Scope[744][2]["destroyed"]
}
function func_unknown_1188501(a0)
{
	ACCU = Scope[744][2][Scope[1][1998]]
	if (!Scope[744][2][Scope[1][1998]])
	{
		ACCU = Scope[744][2][Scope[1][1991]]
		if (!Scope[744][2][Scope[1][1991]])
		{
			if (!Scope[744][2][Scope[1][1994]])
			{
				if (a0)
				{
					ACCU = Scope[744][3][Scope[1][1995]] > 0
					if (Scope[744][3][Scope[1][1995]] > 0)
					{
						ACCU = !(a0["idempotent"])
					}
					if (!ACCU)
					{
						ACCU = Scope[744][3][Scope[1][1995]] > 0
						if (Scope[744][3][Scope[1][1995]] > 0)
						{
							ACCU = a0["upgrade"]
							if (!a0["upgrade"])
							{
								r0 = a0["method"]
								ACCU = r0 === "CONNECT"
							}
						}
						if (!ACCU)
						{
							if (Scope[744][3][Scope[1][1995]] > 0)
							{
								r2 = a0[<undefined]
								r0 = Scope[1][1977]["bodyLength"](r2)
								if (!(r0 === 0))
								{
									r2 = a0[<undefined]
									if (!Scope[1][1977]["isStream"](r2))
									{
										r2 = a0[<undefined]
										if (!Scope[1][1977]["isAsyncIterable"](r2))
										{
											r2 = a0[<undefined]
											ACCU = Scope[1][1977]["isFormDataLike"](r2)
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
	//ToBoolean
	return ACCU
}
function func_unknown_1188407(a0, a1)
{
	if (Scope[744][4])
	{
		ACCU = <undefined(a1)
	}
	else
	{
		r1 = Scope[744][2]["destroy"](a0)
		r0 = r1["on"]
		r2 = <undefined
		ACCU = r0(r2, a1)
	}
	return undefined
}
function func_unknown_1188389()
{
	ACCU = Scope[1][2039](Scope[744][3])
	return undefined
}
function func_unknown_1188356()
{
	r1 = ...
	r0 = ...
	r3 = undefined
	r5 = r1
	return Scope[1][2041].call(r3, Scope[744][3], ...r5)
}
function func_unknown_1188305()
{
	ACCU = Scope[744][4]
	Scope[744][4] = true
	return undefined
}
function func_unknown_1187760()
{
	r0 = this[Scope[1][1992]]
	r1 = this[Scope[1][1993]]
	if (this[Scope[1][1993]])
	{
		if (!(this[Scope[1][2005]]))
		{
			if (r1["statusCode"])
			{
				if (!(r1["shouldKeepAlive"]))
				{
					r7 = r1["onMessageComplete"]
					ACCU = r7()
				}
			}
		}
		r8 = this[Scope[1][1993]]
		r7 = r8["destroy"]
		ACCU = r7()
		this[Scope[1][1993]] = null
		ACCU = null
	}
	ACCU = this[Scope[1][2005]]
	if (!this[Scope[1][2005]])
	{
		r8 = <undefined
		r9 = Scope[1][1977]["getSocketInfo"](this)
		ACCU = Scope[1][1985]
		ACCU = new Scope[1][1985](r8, r9)
	}
	r2 = ACCU
	r0[Scope[1][2007]] = null
	r0[Scope[1][2020]] = null
	if (r0["destroyed"])
	{
		r8 = r0[Scope[1][1996]]
		r8 = r8 === 0
		ACCU = Scope[1][1976](r8)
		r8 = r0[Scope[1][1999]]
		r7 = r8[<invalid-map:696c7073]
		r9 = r0[Scope[1][2004]]
		r4 = r7(r9)
		r5 = 0
		while (true)
		{
			if (!r5 < r4["length"]) break
			r6 = r4[r5]
			r9 = r0
			r10 = r6
			r11 = r2
			ACCU = Scope[1][1977]["errorRequest"](r9, r10, r11)
			r5++
			r5 = r5
		}
	}
	else
	{
		r7 = r0[Scope[1][1995]]
		if (r7 > 0)
		{
			r7 = r2["code"]
			if (!r7 === "UND_ERR_INFO")
			{
				r7 = r0[Scope[1][1999]]
				r3 = r7[r0[Scope[1][2004]]]
				r7 = r0[Scope[1][1999]]
				r10 = Number(r0[Scope[1][2004]])
				Number(r0[Scope[1][2004]])++
				r11 = Number(r0[Scope[1][2004]])
				r0[Scope[1][2004]] = Number(r0[Scope[1][2004]])
				r7[r10] = null
				r9 = r0
				r10 = r3
				r11 = r2
				ACCU = Scope[1][1977]["errorRequest"](r9, r10, r11)
			}
		}
	}
	r0[Scope[1][2003]] = r0[Scope[1][2004]]
	r8 = r0[Scope[1][1995]]
	r8 = r8 === 0
	ACCU = Scope[1][1976](r8)
	r7 = r0["emit"]
	r9 = "disconnect"
	r10 = r0[Scope[1][1990]]
	[0][0] = r0
	r8 = r0
	r12 = r2
	ACCU = r7(r9, r10, [0], r12)
	r7 = r0[Scope[1][2019]]
	ACCU = r7()
	return undefined
}
function func_unknown_1187583()
{
	r0 = this[Scope[1][1993]]
	if (r0["statusCode"])
	{
		if (!r0["shouldKeepAlive"])
		{
			r1 = r0["onMessageComplete"]
			ACCU = r1()
			return undefined
		}
	}
	r5 = "other side closed"
	r6 = Scope[1][1977]["getSocketInfo"](this)
	ACCU = Scope[1][1985]
	r4 = new Scope[1][1985](r5, r6)
	ACCU = Scope[1][1977]["destroy"](this, r4)
	return undefined
}
function func_unknown_1187526()
{
	r0 = this[Scope[1][1993]]
	if (this[Scope[1][1993]])
	{
		r1 = r0["readMore"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_1187318(a0)
{
	r2 = a0["code"]
	r2 = !(r2 === "ERR_TLS_CERT_ALTNAME_INVALID")
	ACCU = Scope[1][1976](r2)
	r0 = this[Scope[1][1993]]
	r1 = a0["code"]
	if (r1 === "ECONNRESET")
	{
		if (r0["statusCode"])
		{
			if (!r0["shouldKeepAlive"])
			{
				r1 = r0["onMessageComplete"]
				ACCU = r1()
				return undefined
			}
		}
	}
	this[Scope[1][2005]] = a0
	r2 = this[Scope[1][1992]]
	r1 = r2[Scope[1][2018]]
	ACCU = r1(a0)
	return undefined
}
function func_unknown_1186889(a0)
{
	r4 = a0[<invalid-map:65726564]
	r4 = r4()
	r0 = r4["socket"]
	r1 = r4["timeoutType"]
	r2 = r4["client"]
	r3 = r4["paused"]
	if (r1 === Scope[1][2034])
	{
		ACCU = !(r0[Scope[1][1998]])
		if (!!(r0[Scope[1][1998]]))
		{
			ACCU = r0["writableNeedDrain"]
			if (!r0["writableNeedDrain"])
			{
				r4 = r2[Scope[1][1995]]
				ACCU = r4 > 1
			}
		}
		if (ACCU)
		{
			r5 = !(r3)
			r6 = "cannot be paused while waiting for headers"
			ACCU = Scope[1][1976](r5, r6)
			r7 = new Scope[1][1983](r0)
			ACCU = Scope[1][1977]["destroy"](r0, r7)
		}
	}
	else
	{
		if (r1 === Scope[1][2035])
		{
			if (!r3)
			{
				r7 = new Scope[1][1987](r0)
				ACCU = Scope[1][1977]["destroy"](r0, r7)
			}
		}
		else
		{
			if (r1 === Scope[1][2036])
			{
				r5 = r2[Scope[1][1995]]
				ACCU = r5 === 0
				if (r5 === 0)
				{
					ACCU = r2[Scope[1][2008]]
				}
				r5 = ACCU
				ACCU = Scope[1][1976](r5)
				r8 = "socket idle timeout"
				ACCU = Scope[1][1986]
				r7 = new Scope[1][1986](r8)
				ACCU = Scope[1][1977]["destroy"](r0, r7)
			}
		}
	}
	return undefined
}
