function func_unknown_996158()
{
	r1 = "not implemented"
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_996113()
{
	r1 = "not implemented"
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_996070()
{
	r1 = "not implemented"
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_996044()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_994677(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	ACCU = Scope[1][1898](r1, r2, r3)
	return this
}
function func_unknown_994503()
{
	if (this["errorHandler"])
	{
		r1 = this[<undefined]
		r0 = r1["off"]
		r2 = "error"
		r3 = this["errorHandler"]
		ACCU = r0(r2, r3)
		this["errorHandler"] = null
		ACCU = null
	}
	if (this["endHandler"])
	{
		r1 = this[<undefined]
		r0 = r1["off"]
		r2 = "end"
		r3 = this["endHandler"]
		ACCU = r0(r2, r3)
		this["endHandler"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_994347(a0)
{
	r0 = this["onFinally"]
	ACCU = r0()
	if (Scope[1][1894]["error"]["hasSubscribers"])
	{
		{"request": <uninitialized_value, "error": <uninitialized_value}["request"] = this
		{"request": <uninitialized_value, "error": <uninitialized_value}["error"] = a0
		ACCU = Scope[1][1894]["error"]["publish"]({"request": <uninitialized_value, "error": <uninitialized_value})
	}
	if (!this["aborted"])
	{
		this["aborted"] = true
		r1 = this[Scope[1][1897]]
		r0 = r1["onError"]
		return r0(a0)
	}
	return undefined
}
function func_unknown_994148(a0)
{
	r0 = this["onFinally"]
	ACCU = r0()
	r1 = !(this["aborted"])
	ACCU = Scope[1][1881](r1)
	this["completed"] = true
	ACCU = Scope[1][1894]["trailers"]["hasSubscribers"]
	if (Scope[1][1894]["trailers"]["hasSubscribers"])
	{
		{"request": <uninitialized_value, "trailers": <uninitialized_value}["request"] = this
		{"request": <uninitialized_value, "trailers": <uninitialized_value}["trailers"] = a0
		ACCU = Scope[1][1894]["trailers"]["publish"]({"request": <uninitialized_value, "trailers": <uninitialized_value})
	}
	r0 = <context>
	try
	{
		r2 = this[Scope[1][1897]]
		r1 = r2["onComplete"]
		ACCU = r1(a0)
		return r1(a0)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1]
	r2 = this["onError"]
	ACCU = r2(Scope[61][2])
	ACCU = Scope[1]
	return undefined
}
function func_unknown_994059(a0, a1, a2)
{
	r1 = !(this["aborted"])
	ACCU = Scope[1][1881](r1)
	r1 = !(this["completed"])
	ACCU = Scope[1][1881](r1)
	r1 = this[Scope[1][1897]]
	r0 = r1["onUpgrade"]
	r2 = a0
	r3 = a1
	r4 = a2
	return r0(r2, r3, r4)
}
function func_unknown_993944(a0)
{
	r1 = !(this["aborted"])
	ACCU = Scope[1][1881](r1)
	r1 = !(this["completed"])
	ACCU = Scope[1][1881](r1)
	r0 = <context>
	try
	{
		r2 = this[Scope[1][1897]]
		r1 = r2["onData"]
		ACCU = r1(a0)
		return r1(a0)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1]
	r2 = this["abort"]
	ACCU = r2(Scope[62][2])
	return false
}
function func_unknown_993718(a0, a1, a2, a3)
{
	r1 = !(this["aborted"])
	ACCU = Scope[1][1881](r1)
	r1 = !(this["completed"])
	ACCU = Scope[1][1881](r1)
	ACCU = Scope[1][1894]["headers"]["hasSubscribers"]
	if (Scope[1][1894]["headers"]["hasSubscribers"])
	{
		{"request": <uninitialized_value, "response": <uninitialized_value}["request"] = this
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "statusText": <uninitialized_value}["statusCode"] = a0
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "statusText": <uninitialized_value}["headers"] = a1
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "statusText": <uninitialized_value}["statusText"] = a3
		{"request": <uninitialized_value, "response": <uninitialized_value}["response"] = {"statusCode": <uninitialized_value, "headers": <uninitialized_value, "statusText": <uninitialized_value}
		ACCU = Scope[1][1894]["headers"]["publish"]({"request": <uninitialized_value, "response": <uninitialized_value})
	}
	r0 = <context>
	try
	{
		r2 = this[Scope[1][1897]]
		r1 = r2["onHeaders"]
		r3 = a0
		r4 = a1
		r5 = a2
		r6 = a3
		ACCU = r1(r3, r4, r5, r6)
		return r1(r3, r4, r5, r6)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1]
	r2 = this["abort"]
	ACCU = r2(Scope[63][2])
	ACCU = Scope[1]
	return undefined
}
function func_unknown_993634()
{
	r0 = this[Scope[1][1897]]
	r1 = r0["onResponseStarted"]
	ACCU = r0["onResponseStarted"] == null
	if (r0["onResponseStarted"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r1[<invalid-map:6c6c6163]
		ACCU = r2(r0)
	}
	return ACCU
}
function func_unknown_993500(a0)
{
	r1 = !(this["aborted"])
	ACCU = Scope[1][1881](r1)
	r1 = !(this["completed"])
	ACCU = Scope[1][1881](r1)
	if (this["error"])
	{
		r1 = this["error"]
		ACCU = a0(r1)
	}
	else
	{
		this["abort"] = a0
		r1 = this[Scope[1][1897]]
		r0 = r1["onConnect"]
		return r0(a0)
	}
	return undefined
}
function func_unknown_993338()
{
	if (Scope[1][1894]["bodySent"]["hasSubscribers"])
	{
		{"request": <uninitialized_value}["request"] = this
		ACCU = Scope[1][1894]["bodySent"]["publish"]({"request": <uninitialized_value})
	}
	r0 = this[Scope[1][1897]]
	ACCU = r0["onRequestSent"]
	if (r0["onRequestSent"])
	{
		r0 = <context>
		try
		{
			r2 = this[Scope[1][1897]]
			r1 = r2["onRequestSent"]
			ACCU = r1()
			return r1()
		}
		catch {}
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		r2 = this["abort"]
		ACCU = r2(Scope[64][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_993240(a0)
{
	r0 = this[Scope[1][1897]]
	ACCU = r0["onBodySent"]
	if (r0["onBodySent"])
	{
		r0 = <context>
		try
		{
			r2 = this[Scope[1][1897]]
			r1 = r2["onBodySent"]
			ACCU = r1(a0)
			return r1(a0)
		}
		catch {}
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		r2 = this["abort"]
		ACCU = r2(Scope[65][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_990637(a0, a1, a2)
{
	r23 = Scope[1]
	Scope[66][2] = this
	r0 = a0
	r1 = a1["path"]
	r2 = a1["method"]
	r3 = a1[<undefined]
	r4 = a1["headers"]
	r5 = a1["query"]
	r6 = a1["idempotent"]
	r7 = a1["blocking"]
	r8 = a1["upgrade"]
	r9 = a1["headersTimeout"]
	r10 = a1["bodyTimeout"]
	r11 = a1["reset"]
	r12 = a1["throwOnError"]
	r13 = a1["expectContinue"]
	r14 = a1["servername"]
	r15 = a2
	if (!typeof(r1) == "string")
	{
		r25 = "path must be a string"
		ACCU = Scope[1][1879]
		throw new Scope[1][1879](r25)
	}
	r24 = r1[0]
	if (!r24 === "/")
	{
		r24 = r1[<invalid-map:72617473]
		r26 = "http://"
		if (!r24(r26))
		{
			r24 = r1[<invalid-map:72617473]
			r26 = "https://"
			if (!r24(r26))
			{
				if (!r2 === "CONNECT")
				{
					r25 = "path must be an absolute URL or start with a slash"
					ACCU = Scope[1][1879]
					throw new Scope[1][1879](r25)
				}
			}
		}
	}
	if (Scope[1][1896][<invalid-map:74736574](r1))
	{
		r25 = "invalid request path"
		ACCU = Scope[1][1879]
		throw new Scope[1][1879](r25)
	}
	if (!typeof(r2) == "string")
	{
		r25 = "method must be a string"
		ACCU = Scope[1][1879]
		throw new Scope[1][1879](r25)
	}
	if (Scope[1][1893][r2] == undefined)
	{
		if (!Scope[1][1882](r2))
		{
			r25 = "invalid request method"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
	}
	if (r8)
	{
		if (!typeof(r8) == "string")
		{
			r25 = "upgrade must be a string"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
	}
	if (!r9 == null)
	{
		if (!Number[<invalid-map:69467369](r9))
			|| (r9 < 0)
		{
			r25 = "invalid headersTimeout"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
	}
	if (!r10 == null)
	{
		if (!Number[<invalid-map:69467369](r10))
			|| (r10 < 0)
		{
			r25 = "invalid bodyTimeout"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
	}
	if (!r11 == null)
	{
		if (!typeof(r11) == "boolean")
		{
			r25 = "invalid reset"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
	}
	if (!r13 == null)
	{
		if (!typeof(r13) == "boolean")
		{
			r25 = "invalid expectContinue"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
	}
	Scope[66][2]["headersTimeout"] = r9
	Scope[66][2]["bodyTimeout"] = r10
	Scope[66][2]["throwOnError"] = r12 === true
	Scope[66][2]["method"] = r2
	Scope[66][2]["abort"] = null
	if (r3 == null)
	{
		Scope[66][2][<undefined] = null
	}
	else
	{
		if (Scope[1][1884](r3))
		{
			Scope[66][2][<undefined] = r3
			ACCU = !(Scope[66][2][<undefined]["_readableState"])
			if (!!(Scope[66][2][<undefined]["_readableState"]))
			{
				ACCU = !(Scope[66][2][<undefined]["_readableState"]["autoDestroy"])
			}
			if (ACCU)
			{
				Scope[66][2]["endHandler"] = func_unknown_991776
				r26 = "end"
				ACCU = Scope[66][2][<undefined]["on"](r26, Scope[66][2]["endHandler"])
			}
			Scope[66][2]["errorHandler"] = func_unknown_991845
			r26 = "error"
			ACCU = Scope[66][2][<undefined]["on"](r26, Scope[66][2]["errorHandler"])
		}
		else
		{
			if (Scope[1][1886](r3))
			{
				ACCU = r3["byteLength"]
				if (r3["byteLength"])
				{
					ACCU = r3
				}
				else
				{
					ACCU = null
				}
				Scope[66][2][<undefined] = ACCU
			}
			else
			{
				if (ArrayBuffer[<invalid-map:69567369](r3))
				{
					r25 = r3["buffer"]
					ACCU = r25["byteLength"]
					if (r25["byteLength"])
					{
						r27 = r3["buffer"]
						r28 = r3["byteOffset"]
						r29 = r3["byteLength"]
						ACCU = Buffer["from"](r27, r28, r29)
					}
					else
					{
						ACCU = null
					}
					Scope[66][2][<undefined] = ACCU
				}
				else
				{
					if (r3 instanceof ArrayBuffer)
					{
						ACCU = r3["byteLength"]
						if (r3["byteLength"])
						{
							ACCU = Buffer["from"](r3)
						}
						else
						{
							ACCU = null
						}
						Scope[66][2][<undefined] = ACCU
					}
					else
					{
						if (typeof(r3) == "string")
						{
							ACCU = r3["length"]
							if (r3["length"])
							{
								ACCU = Buffer["from"](r3)
							}
							else
							{
								ACCU = null
							}
							Scope[66][2][<undefined] = ACCU
						}
						else
						{
							if (Scope[1][1887](r3))
								|| (Scope[1][1888](r3))
								|| (Scope[1][1889](r3))
							{
								Scope[66][2][<undefined] = r3
							}
							else
							{
								r25 = "body must be a string, a Buffer, a Readable stream, an iterable, or an async iterable"
								ACCU = Scope[1][1879]
								throw new Scope[1][1879](r25)
							}
						}
					}
				}
			}
		}
	}
	Scope[66][2]["completed"] = false
	Scope[66][2]["aborted"] = false
	ACCU = r8
	if (!r8)
	{
		ACCU = null
	}
	Scope[66][2]["upgrade"] = ACCU
	ACCU = r5
	if (r5)
	{
		ACCU = Scope[1][1890](r1, r5)
	}
	else
	{
		ACCU = r1
	}
	Scope[66][2]["path"] = ACCU
	Scope[66][2][<undefined] = r0
	ACCU = r6
	if (!r6 == undefined)
	{
		ACCU = r2 === "HEAD"
		if (!r2 === "HEAD")
		{
			ACCU = r2 === "GET"
		}
	}
	Scope[66][2]["idempotent"] = ACCU
	ACCU = r7
	if (!r7 == undefined)
	{
		ACCU = false
	}
	Scope[66][2]["blocking"] = ACCU
	ACCU = r11
	if (!r11 == undefined)
	{
		ACCU = null
	}
	Scope[66][2]["reset"] = ACCU
	Scope[66][2]["host"] = null
	Scope[66][2]["contentLength"] = null
	Scope[66][2][<undefined] = null
	Scope[66][2]["headers"] = []
	ACCU = r13
	if (!r13 == undefined)
	{
		ACCU = false
	}
	Scope[66][2]["expectContinue"] = ACCU
	r24 = Array[<invalid-map:72417369]
	if (Array[<invalid-map:72417369](r4))
	{
		r24 = (r4["length"] % 2)
		if (!r24 === 0)
		{
			r25 = "headers array must be even"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r25)
		}
		r21 = 0
		while (true)
		{
			if (!r21 < r4["length"]) break
			r26 = r4[r21]
			r27 = r4[(r21 + 1)]
			ACCU = Scope[None][1898](Scope[66][2], r26, r27)
			r21 = (r21 + 2)
		}
	}
	else
	{
		if (r4)
			&& (typeof(r4) == "object")
		{
			r25 = Symbol
			if (r4[Symbol[<invalid-map:72657469]])
			{
				r25 = GetIterator(r4)
				r24 = r25["next"]
				r26 = false
				ACCU = null
				r29 = null
				r30 = <context>
				try
				{
					while (true)
					{
						r26 = true
						r31 = r24()
						if (r31["done"]) break
						r31 = r31["value"]
						r26 = false
						r16 = r31
						r20 = r16
						if (!Array[<invalid-map:72417369](r16))
						r31 = r20["length"]
							|| (!r31 === 2)
						{
							r32 = "headers must be in key-value pair format"
							ACCU = Scope[None][1879]
							throw new Scope[None][1879](r32)
							r33 = r20[0]
							r34 = r20[1]
							ACCU = Scope[None][1898](Scope[66][2], r33, r34)
						}
						ACCU = -1
						r28 = -1
						r27 = -1
					}
				}
				catch
				{
					r28 = ACCU
					r27 = 0
					r29 = null
				}
				if (!r26)
				{
					r31 = <context>
					try
					{
						if (!r25["return"] == undefined)
						{
							r32 = r25["return"]
							ACCU = r32()
						}
						catch {}
					}
				}
				if (r27 === 0)
				{
					ACCU = r29
					throw r28
				}
			}
			else
			{
				r17 = Object["keys"](r4)
				r18 = 0
				while (true)
				{
					if (!r18 < r17["length"]) break
					r26 = r17[r18]
					r27 = r4[r17[r18]]
					ACCU = Scope[None][1898](Scope[66][2], r26, r27)
					r18++
					r18 = r18
				}
			}
		}
		else
		{
			if (!r4 == null)
			{
				r25 = "headers must be an object or an array"
				ACCU = Scope[1][1879]
				throw new Scope[1][1879](r25)
			}
		}
	}
	r25 = r15
	r26 = r2
	r27 = r8
	ACCU = Scope[1][1891](r25, r26, r27)
	ACCU = r14
	if (!r14)
	{
		ACCU = Scope[1][1892](Scope[66][2]["host"])
	}
	Scope[66][2]["servername"] = ACCU
	Scope[66][2][Scope[1][1897]] = r15
	if (Scope[1][1894][<invalid-map:61657263]["hasSubscribers"])
	{
		{"request": <uninitialized_value}["request"] = Scope[66][2]
		ACCU = Scope[1][1894][<invalid-map:61657263]["publish"]({"request": <uninitialized_value})
	}
	return undefined
}
function func_unknown_991845(a0)
{
	if (Scope[66][2]["abort"])
	{
		ACCU = Scope[66][2]["abort"](a0)
	}
	else
	{
		Scope[66][2]["error"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_991776()
{
	ACCU = Scope[1][1885](this)
	return undefined
}
function func_unknown_990193(a0)
{
	r1 = "pong received"
	ACCU = Scope[1][1877](r1)
	return undefined
}
function func_unknown_990121(a0)
{
	r1 = "ping received"
	ACCU = Scope[1][1877](r1)
	return undefined
}
function func_unknown_990029(a0)
{
	r1 = "connection errored - %s"
	r2 = a0["message"]
	ACCU = Scope[1][1877](r1, r2)
	return undefined
}
function func_unknown_989884(a0)
{
	r0 = a0["websocket"]
	r1 = a0["code"]
	r2 = a0[<invalid-map:73616572]
	r4 = "closed connection to %s - %s %s"
	r5 = r0["url"]
	r6 = r1
	r7 = r2
	ACCU = Scope[1][1877](r4, r5, r6, r7)
	return undefined
}
function func_unknown_989751(a0)
{
	r3 = a0["address"]
	r0 = r3["address"]
	r1 = r3["port"]
	r3 = "connection opened %s%s"
	ACCU = r1
	r4 = r0
	if (r1)
	{
		r5 = ":"
		ACCU = (r5 + String(r1))
	}
	else
	{
		ACCU = ""
	}
	r5 = ACCU
	ACCU = Scope[1][1877](r3, r4, r5)
	return undefined
}
function func_unknown_989616(a0)
{
	r4 = a0["request"]
	r0 = r4["method"]
	r1 = r4["path"]
	r2 = r4[<undefined]
	r4 = "sending request to %s %s/%s"
	r5 = r0
	r6 = r2
	r7 = r1
	ACCU = Scope[14][2](r4, r5, r6, r7)
	return undefined
}
function func_unknown_989415(a0)
{
	r6 = a0["connectParams"]
	r0 = r6["version"]
	r1 = r6["protocol"]
	r2 = r6["port"]
	r3 = r6["host"]
	r4 = a0["error"]
	r6 = "connection to %s%s using %s%s errored - %s"
	ACCU = r2
	r7 = r3
	if (r2)
	{
		r8 = ":"
		ACCU = (r8 + String(r2))
	}
	else
	{
		ACCU = ""
	}
	r8 = ACCU
	r11 = r4["message"]
	r9 = r1
	r10 = r0
	ACCU = Scope[14][2](r6, r7, r8, r9, r10, r11)
	return undefined
}
function func_unknown_989245(a0)
{
	r5 = a0["connectParams"]
	r0 = r5["version"]
	r1 = r5["protocol"]
	r2 = r5["port"]
	r3 = r5["host"]
	r5 = "connected to %s%s using %s%s"
	ACCU = r2
	r6 = r3
	if (r2)
	{
		r7 = ":"
		ACCU = (r7 + String(r2))
	}
	else
	{
		ACCU = ""
	}
	r7 = ACCU
	r8 = r1
	r9 = r0
	ACCU = Scope[14][2](r5, r6, r7, r8, r9)
	return undefined
}
function func_unknown_989077(a0)
{
	r5 = a0["connectParams"]
	r0 = r5["version"]
	r1 = r5["protocol"]
	r2 = r5["port"]
	r3 = r5["host"]
	r5 = "connecting to %s%s using %s%s"
	ACCU = r2
	r6 = r3
	if (r2)
	{
		r7 = ":"
		ACCU = (r7 + String(r2))
	}
	else
	{
		ACCU = ""
	}
	r7 = ACCU
	r8 = r1
	r9 = r0
	ACCU = Scope[14][2](r5, r6, r7, r8, r9)
	return undefined
}
function func_unknown_988859(a0)
{
	r5 = a0["request"]
	r0 = r5["method"]
	r1 = r5["path"]
	r2 = r5[<undefined]
	r3 = a0["error"]
	r5 = "request to %s %s/%s errored - %s"
	r9 = r3["message"]
	r6 = r0
	r7 = r2
	r8 = r1
	ACCU = Scope[13][2](r5, r6, r7, r8, r9)
	return undefined
}
function func_unknown_988721(a0)
{
	r4 = a0["request"]
	r0 = r4["method"]
	r1 = r4["path"]
	r2 = r4[<undefined]
	r4 = "trailers received from %s %s/%s"
	r5 = r0
	r6 = r2
	r7 = r1
	ACCU = Scope[13][2](r4, r5, r6, r7)
	return undefined
}
function func_unknown_988546(a0)
{
	r5 = a0["request"]
	r0 = r5["method"]
	r1 = r5["path"]
	r2 = r5[<undefined]
	r5 = a0["response"]
	r3 = r5["statusCode"]
	r5 = "received response to %s %s/%s - HTTP %d"
	r6 = r0
	r7 = r2
	r8 = r1
	r9 = r3
	ACCU = Scope[13][2](r5, r6, r7, r8, r9)
	return undefined
}
function func_unknown_988410(a0)
{
	r4 = a0["request"]
	r0 = r4["method"]
	r1 = r4["path"]
	r2 = r4[<undefined]
	r4 = "sending request to %s %s/%s"
	r5 = r0
	r6 = r2
	r7 = r1
	ACCU = Scope[13][2](r4, r5, r6, r7)
	return undefined
}
function func_unknown_988204(a0)
{
	r6 = a0["connectParams"]
	r0 = r6["version"]
	r1 = r6["protocol"]
	r2 = r6["port"]
	r3 = r6["host"]
	r4 = a0["error"]
	r6 = "connection to %s using %s%s errored - %s"
	r7 = String(r3)
	ACCU = r2
	if (r2)
	{
		r8 = ":"
		ACCU = (r8 + String(r2))
	}
	else
	{
		ACCU = ""
	}
	r7 = (r7 + String(ACCU))
	r10 = r4["message"]
	r8 = r1
	r9 = r0
	ACCU = Scope[13][2](r6, r7, r8, r9, r10)
	return undefined
}
function func_unknown_988029(a0)
{
	r5 = a0["connectParams"]
	r0 = r5["version"]
	r1 = r5["protocol"]
	r2 = r5["port"]
	r3 = r5["host"]
	r5 = "connected to %s using %s%s"
	r6 = String(r3)
	ACCU = r2
	if (r2)
	{
		r7 = ":"
		ACCU = (r7 + String(r2))
	}
	else
	{
		ACCU = ""
	}
	r6 = (r6 + String(ACCU))
	r7 = r1
	r8 = r0
	ACCU = Scope[13][2](r5, r6, r7, r8)
	return undefined
}
function func_unknown_987856(a0)
{
	r5 = a0["connectParams"]
	r0 = r5["version"]
	r1 = r5["protocol"]
	r2 = r5["port"]
	r3 = r5["host"]
	r5 = "connecting to %s using %s%s"
	r6 = String(r3)
	ACCU = r2
	if (r2)
	{
		r7 = ":"
		ACCU = (r7 + String(r2))
	}
	else
	{
		ACCU = ""
	}
	r6 = (r6 + String(ACCU))
	r7 = r1
	r8 = r0
	ACCU = Scope[13][2](r5, r6, r7, r8)
	return undefined
}
function func_unknown_977936()
{
	r1 = <closure>
	r2 = this
	r0 = _CreateJSGeneratorObject(<closure>, r2)
	ACCU = null
	r3 = null
	r4 = <context>
	try
	{
		r5 = <context>
		try
		{
			r6 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r6
			}
			case (2):
			{
				throw r6
			}
			case (1):
			{
				r1 = 1
				r2 = r6
				break
			}
			case (0):
			{
				r7 = !(this[Scope[1][1845]])
				r8 = "disturbed"
				ACCU = Scope[1][1843](r7, r8)
				this[Scope[1][1845]] = true
				r11 = this[Scope[1][1847]]
				if (!r11[Symbol.asyncIterator] == undefined)
				{
					r12 = r11[Symbol.asyncIterator]
					r8 = r12()
					r10 = r8["next"]
					r9 = undefined
					r7 = 0
					while (true)
					{
						switch (r7)
						default:
						{
							ACCU = r10(r9)
							break
						}
						case (1):
						{
							if (!r8["return"] == undefined)
							{
								r11 = r8["return"]
								ACCU = r11(r9)
								break
								r11 = r0
								r12 = r9
								r11 = _AsyncGeneratorAwait(r11, r12)
								r12 = _GeneratorGetResumeMode(r0)
								if (!r12 === 0)
								{
									throw r11
									r1 = 1
									r2 = r11
									break
								}
								case (2):
								{
									if (!r8["throw"] == undefined)
									{
										r13 = r8["throw"]
										ACCU = r13(r9)
										break
										if (!r8["return"] == undefined)
										{
											r13 = r8["return"]
											r14 = r13()
											r13 = r0
											r13 = _AsyncGeneratorAwait(r13, r14)
											r14 = _GeneratorGetResumeMode(r0)
											if (!r14 === 0)
											{
												throw r13
												ACCU = r13
												r14 = ThrowThrowMethodMissing(r0)
												r13 = r0
												r13 = _AsyncGeneratorAwait(r13, r14)
												r14 = _GeneratorGetResumeMode(r0)
												if (!r14 === 0)
												{
													throw r13
													ACCU = r13
													r6 = r13
													if (r6["done"]) break
													r16 = r6["value"]
													r15 = r0
													r9 = _AsyncGeneratorResolve(r15, r16, false)
													r7 = _GeneratorGetResumeMode(r0)
													r8 = r6["value"]
													if (r7 === 1)
													{
														r1 = 1
														r2 = r8
														break
														r2 = undefined
														r1 = 1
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
			r6 = ACCU
			ACCU = null
			r6 = Scope[1]
			r7 = r0
			ACCU = _AsyncGeneratorReject(r7, Scope[67][2])
			r2 = Scope[1]
			ACCU = 2
			r1 = 2
		}
		catch
		{
			r2 = ACCU
			r1 = 0
			r3 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r1)
	default:
	{
		ACCU = r3
		throw r2
	}
	case (1):
	{
		r5 = r0
		r6 = r2
		return _AsyncGeneratorResolve(r5, r6, true)
	}
	case (2):
	{}
	return r2
}
function func_unknown_977881(a0)
{
	this[Scope[1][1847]] = a0
	this[Scope[1][1845]] = false
	return undefined
}
function func_unknown_977843(a0)
{
	return Number(a0)
}
function func_unknown_977345(a0)
{
	r0 = this["node"]
	ACCU = this["node"] == null
	if (this["node"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r0[<invalid-map:72616573]
		ACCU = r2(a0)
	}
	r1 = ACCU
	ACCU = ACCU == null
	if (ACCU == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r1["value"]
	}
	if (!ACCU == undefined)
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_977273(a0, a1)
{
	if (this["node"] == null)
	{
		ACCU = Scope[1][1842]
		r2 = a0
		r3 = a1
		r1 = new Scope[1][1842](r2, r3, 0)
		this["node"] = new Scope[1][1842](r2, r3, 0)
		ACCU = r1
	}
	else
	{
		r1 = this["node"]
		r0 = r1["add"]
		ACCU = r0(a0, a1)
	}
	return undefined
}
function func_unknown_977243()
{
	r2 = "node"
	r1 = this
	ACCU = Scope[1][7](r1, r2, null)
	return undefined
}
function func_unknown_977026(a0)
{
	r0 = a0["length"]
	r1 = 0
	r2 = this
	ACCU = r2
	while (true)
	{
		if (r2 == null) break
		if (!r1 < r0) break
		r3 = a0[r1]
		if (r3 <= 90)
		{
			if (r3 >= 65)
			{
				r3 = (r3 | 32)
			}
		}
		while (true)
		{
			if (r2 == null) continue
			if (r3 === r2["code"])
			{
				ACCU = r1
				r1++
				r1 = r1
				if (r0 === ACCU)
				{
					return r2
				}
				r2 = r2["middle"]
				continue
			}
			r4 = r2["code"]
			if (!r4 < r3) continue
			ACCU = r2["left"]
			continue
			r2 = r2["right"]
		}
	}
	return null
}
function func_unknown_976595(a0, a1)
{
	r0 = a0["length"]
	if (r0 === 0)
	{
		r5 = "Unreachable"
		ACCU = TypeError
		throw new TypeError(r5)
	}
	r1 = 0
	r2 = this
	ACCU = r2
	while (true)
	{
		r4 = a0[<invalid-map:72616863]
		r3 = r4(r1)
		if (r3 > 127)
		{
			r5 = "key must be ascii string"
			ACCU = TypeError
			throw new TypeError(r5)
		}
		r4 = r2["code"]
		if (r4 === r3)
		{
			ACCU = r1
			r1++
			r1 = r1
			if (r0 === ACCU)
			{
				r2["value"] = a1
				break
			}
			if (!r2["middle"] == null)
			{
				r2 = r2["middle"]
			}
			else
			{
				ACCU = Scope[12][2]
				r6 = a0
				r7 = a1
				r8 = r1
				r2["middle"] = new Scope[12][2](r6, r7, r8)
				break
			}
			continue
		}
		r4 = r2["code"]
		if (r4 < r3)
		{
			if (!r2["left"] == null)
			{
				r2 = r2["left"]
			}
			else
			{
				ACCU = Scope[12][2]
				r6 = a0
				r7 = a1
				r8 = r1
				r2["left"] = new Scope[12][2](r6, r7, r8)
				break
			}
			continue
		}
		if (!r2["right"] == null)
		{
			r2 = r2["right"]
			continue
		}
		ACCU = Scope[12][2]
		r6 = a0
		r7 = a1
		r8 = r1
		r2["right"] = new Scope[12][2](r6, r7, r8)
		break
	}
	return undefined
}
function func_unknown_976281(a0, a1, a2)
{
	r2 = "value"
	r1 = this
	ACCU = Scope[1][7](r1, r2, null)
	r2 = "left"
	r1 = this
	ACCU = Scope[1][7](r1, r2, null)
	r2 = "middle"
	r1 = this
	ACCU = Scope[1][7](r1, r2, null)
	r2 = "right"
	r1 = this
	ACCU = Scope[1][7](r1, r2, null)
	r2 = "code"
	ACCU = Scope[1][7](this, r2)
	if (a2 == undefined)
		|| (a2 >= a0["length"])
	{
		r1 = "Unreachable"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	r1 = a0[<invalid-map:72616863]
	ACCU = r1(a2)
	r1 = r1(a2)
	this["code"] = ACCU
	if (r1 > 127)
	{
		r1 = "key must be ascii string"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	r0 = a0["length"]
	ACCU = a2
	a2++
	a2 = a2
	if (!r0 === ACCU)
	{
		ACCU = Scope[12][2]
		r2 = a0
		r3 = a1
		r4 = a2
		r1 = new Scope[12][2](r2, r3, r4)
		this["middle"] = new Scope[12][2](r2, r3, r4)
		ACCU = r1
	}
	else
	{
		this["value"] = a1
		ACCU = a1
	}
	return undefined
}
function func_unknown_973611(a0, a1, a2)
{
	{"cause": <uninitialized_value}["cause"] = a0
	r3 = <closure>
	r5 = a1
	if (!a2 == undefined)
	{
	}
	r8 = {}
	ACCU = _CopyDataProperties({"cause": <uninitialized_value}, r8)
	//FindNonDefaultConstructorOrConstruct
	r7 = r0
	r4 = r9
	if (!r8)
	{
		ACCU = r7
		r4 = new r4(r5, {"cause": <uninitialized_value})
	}
	ACCU = this
	this = r4
	this["name"] = "SecureProxyConnectionError"
	ACCU = a1
	r3 = this
	if (!a1)
	{
		ACCU = "Secure Proxy Connection failed"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_PRX_TLS"
	this["cause"] = a0
	return this
}
function func_unknown_973412(a0, a1, a2)
{
	r2 = a0
	r3 = a1
	r4 = a2["headers"]
	r5 = a2["data"]
	//FindNonDefaultConstructorOrConstruct
	r7 = <closure>
	r9 = r2
	r10 = r0
	r8 = r12
	if (!r11)
	{
		ACCU = r10
		r8 = new r8(r9)
	}
	ACCU = this
	this = r8
	this["name"] = "ResponseError"
	ACCU = r2
	r7 = this
	if (!r2)
	{
		ACCU = "Response error"
	}
	r7["message"] = ACCU
	this["code"] = "UND_ERR_RESPONSE"
	this["statusCode"] = r3
	this["data"] = r5
	this["headers"] = r4
	return this
}
function func_unknown_973203(a0, a1, a2)
{
	r2 = a0
	r3 = a1
	r4 = a2["headers"]
	r5 = a2["data"]
	//FindNonDefaultConstructorOrConstruct
	r7 = <closure>
	r9 = r2
	r10 = r0
	r8 = r12
	if (!r11)
	{
		ACCU = r10
		r8 = new r8(r9)
	}
	ACCU = this
	this = r8
	this["name"] = "RequestRetryError"
	ACCU = r2
	r7 = this
	if (!r2)
	{
		ACCU = "Request retry error"
	}
	r7["message"] = ACCU
	this["code"] = "UND_ERR_REQ_RETRY"
	this["statusCode"] = r3
	this["data"] = r5
	this["headers"] = r4
	return this
}
function func_unknown_973021(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "ResponseExceededMaxSizeError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Response content exceeded max size"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_RES_EXCEEDED_MAX_SIZE"
	return this
}
function func_unknown_972881(a0, a1, a2)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "HTTPParserError"
	ACCU = a1
	r3 = this
	if (a1)
	{
		r4 = "HPE_"
		ACCU = (r4 + String(a1))
	}
	else
	{
		ACCU = undefined
	}
	r3["code"] = ACCU
	ACCU = a2
	r3 = this
	if (a2)
	{
		r4 = a2["toString"]
		ACCU = r4()
	}
	else
	{
		ACCU = undefined
	}
	r3["data"] = ACCU
	return this
}
function func_unknown_972690(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "MissingUpstreamError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "No upstream has been added to the BalancedPool"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_BPL_MISSING_UPSTREAM"
	return this
}
function func_unknown_972542(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "NotSupportedError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Not supported error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_NOT_SUPPORTED"
	return this
}
function func_unknown_972398(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "SocketError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Socket error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_SOCKET"
	this["socket"] = a1
	return this
}
function func_unknown_972256(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "ClientClosedError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "The client is closed"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_CLOSED"
	return this
}
function func_unknown_972105(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "ClientDestroyedError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "The client is destroyed"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_DESTROYED"
	return this
}
function func_unknown_971888(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "ResponseContentLengthMismatchError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Response body length does not match content-length header"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH"
	return this
}
function func_unknown_971673(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "RequestContentLengthMismatchError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Request body length does not match content-length header"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH"
	return this
}
function func_unknown_971533(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "InformationalError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Request information"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_INFO"
	return this
}
function func_unknown_971402(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "AbortError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Request aborted"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_ABORTED"
	return this
}
function func_unknown_971289(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "AbortError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "The operation was aborted"
	}
	r3["message"] = ACCU
	return this
}
function func_unknown_971121(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "InvalidReturnValueError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Invalid Return Value Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_INVALID_RETURN_VALUE"
	return this
}
function func_unknown_970969(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "InvalidArgumentError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Invalid Argument Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_INVALID_ARG"
	return this
}
function func_unknown_970736(a0, a1, a2, a3)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "ResponseStatusCodeError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Response Status Code Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_RESPONSE_STATUS_CODE"
	this[<undefined] = a3
	this[<invalid-map:74617473] = a1
	this["statusCode"] = a1
	this["headers"] = a2
	return this
}
