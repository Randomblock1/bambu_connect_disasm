function func_unknown_1230170()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[26][5]
	ACCU = Scope[26][2]["runInAsyncScope"](Scope[26][4], null, Scope[26][3], {"opaque": <uninitialized_value})
	return undefined
}
function func_unknown_1229938(a0)
{
	r0 = this["res"]
	ACCU = Scope[1][2271](this)
	if (r0)
	{
		this["trailers"] = Scope[1][2268]["parseHeaders"](a0)
		r1 = r0["end"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_1229883(a0)
{
	ACCU = this["res"]
	r0 = this["res"]
	if (this["res"])
	{
		r1 = r0[<undefined]
		ACCU = r1(a0)
	}
	else
	{
		ACCU = true
	}
	return ACCU
}
function func_unknown_1228855(a0, a1, a2, a3)
{
	r9 = Scope[1]
	Scope[27][2] = this
	ACCU = Scope[27][2]["responseHeaders"] === "raw"
	if (Scope[27][2]["responseHeaders"] === "raw")
	{
		ACCU = Scope[1][2268]["parseRawHeaders"](a1)
	}
	else
	{
		ACCU = Scope[1][2268]["parseHeaders"](a1)
	}
	r6 = ACCU
	if (a0 < 200)
	{
		if (Scope[27][2]["onInfo"])
		{
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value}["statusCode"] = a0
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value}["headers"] = r6
			ACCU = Scope[27][2]["onInfo"]({"statusCode": <uninitialized_value, "headers": <uninitialized_value})
		}
		return undefined
	}
	Scope[27][2]["factory"] = null
	r7 = undefined
	if (Scope[27][2]["throwOnError"])
		&& (a0 >= 400)
	{
		ACCU = Scope[27][2]["responseHeaders"] === "raw"
		if (Scope[27][2]["responseHeaders"] === "raw")
		{
			ACCU = Scope[1][2268]["parseHeaders"](a1)
		}
		else
		{
			ACCU = r6
		}
		r10 = ACCU
		r8 = r10["content-type"]
		r7 = new Scope[1][2265](r0)
		Scope[27][2]["callback"] = null
		{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["callback"] = Scope[27][2]["callback"]
		{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}[<undefined] = r7
		{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}[<undefined] = r8
		{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["statusCode"] = a0
		{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["statusMessage"] = a3
		{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["headers"] = r6
		ACCU = Scope[27][2]["runInAsyncScope"](Scope[1][2269], null, {"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value})
	}
	else
	{
		if (Scope[27][2]["factory"] == null)
		{
			return undefined
		}
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["statusCode"] = a0
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["headers"] = r6
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["opaque"] = Scope[27][2]["opaque"]
		{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = Scope[27][2][<invalid-map:746e6f63]
		r7 = Scope[27][2]["runInAsyncScope"](Scope[27][2]["factory"], null, {"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value})
		if (!Scope[27][2]["runInAsyncScope"](Scope[27][2]["factory"], null, {"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}))
			|| (!typeof(r7[<undefined]) == "function")
			|| (!typeof(r7["end"]) == "function")
			|| (!typeof(r7["on"]) == "function")
		{
			r11 = "expected Writable"
			ACCU = Scope[1][2267]
			throw new Scope[1][2267](r11)
		}
		r11 = r7
		ACCU = Scope[1][2264](r11, {"readable": <false}, func_unknown_1229545)
	}
	r10 = r7["on"]
	r12 = "drain"
	ACCU = r10(r12, a2)
	Scope[27][2]["res"] = r7
	ACCU = r7["writableNeedDrain"]
	if (!r7["writableNeedDrain"] == undefined)
	{
		ACCU = r7["writableNeedDrain"]
	}
	else
	{
		r0 = r7["_writableState"]
		ACCU = r7["_writableState"] == null
		if (r7["_writableState"] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["needDrain"]
		}
	}
	r10 = ACCU
	return !(r10 === true)
}
function func_unknown_1229545(a0)
{
	Scope[27][2]["res"] = null
	ACCU = a0
	if (!a0)
	{
		ACCU = !(Scope[27][2]["res"]["readable"])
	}
	if (ACCU)
	{
		ACCU = Scope[1][2268]["destroy"](Scope[27][2]["res"], a0)
	}
	Scope[27][2]["callback"] = null
	ACCU = a0
	if (!a0)
	{
		ACCU = null
	}
	r9 = ACCU
	{"opaque": <uninitialized_value, "trailers": <uninitialized_value}["opaque"] = Scope[27][2]["opaque"]
	{"opaque": <uninitialized_value, "trailers": <uninitialized_value}["trailers"] = Scope[27][2]["trailers"]
	ACCU = Scope[27][2]["runInAsyncScope"](Scope[27][2]["callback"], null, r9, {"opaque": <uninitialized_value, "trailers": <uninitialized_value})
	if (a0)
	{
		ACCU = Scope[27][2]["abort"]()
	}
	return undefined
}
function func_unknown_1228755(a0, a1)
{
	if (this[<invalid-map:73616572])
	{
		r1 = this[<invalid-map:73616572]
		ACCU = a0(r1)
		return undefined
	}
	r1 = this["callback"]
	ACCU = Scope[1][2263](r1)
	this["abort"] = a0
	this[<invalid-map:746e6f63] = a1
	return undefined
}
function func_unknown_1227878(a0, a1, a2)
{
	r9 = Scope[1]
	Scope[28][2] = this
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r12 = "invalid opts"
		ACCU = Scope[1][2266]
		throw new Scope[1][2266](r12)
	}
	r2 = a0["signal"]
	r3 = a0["method"]
	r4 = a0["opaque"]
	r5 = a0[<undefined]
	r6 = a0["onInfo"]
	r7 = a0["responseHeaders"]
	ACCU = a0["throwOnError"]
	r8 = a0["throwOnError"]
	r11 = <context>
	try
	{
		ACCU = typeof(a2) == "function"
		if (!typeof(a2) == "function")
		{
			r13 = "invalid callback"
			ACCU = Scope[1][2266]
			throw new Scope[1][2266](r13)
			if (!typeof(a1) == "function")
			{
				r13 = "invalid factory"
				ACCU = Scope[1][2266]
				throw new Scope[1][2266](r13)
				if (r2)
				{
					if (!typeof(r2["on"]) == "function")
					{
						if (!typeof(r2[<undefined]) == "function")
						{
							r13 = "signal must be an EventEmitter or EventTarget"
							ACCU = Scope[1][2266]
							throw new Scope[1][2266](r13)
							if (r3 === "CONNECT")
							{
								r13 = "invalid method"
								ACCU = Scope[1][2266]
								throw new Scope[1][2266](r13)
								if (r6)
								{
									if (!typeof(r6) == "function")
									{
										r13 = "invalid onInfo callback"
										ACCU = Scope[1][2266]
										throw new Scope[1][2266](r13)
										r14 = "UNDICI_STREAM"
										//FindNonDefaultConstructorOrConstruct
										r12 = <closure>
										r15 = r0
										r13 = r17
										if (!r16)
										{
											ACCU = r15
											r13 = new r13(r14)
											ACCU = Scope[28][2]
											Scope[28][2] = r13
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
		r12 = ACCU
		ACCU = null
		r12 = Scope[28]
		if (Scope[1][2268]["isStream"](r5))
		{
			r15 = r5["on"]
			r17 = "error"
			r15 = r15(r17, Scope[1][2268]["nop"])
			ACCU = Scope[1][2268]["destroy"](r15, Scope[29][2])
		}
		throw Scope[29][2]
	}
	ACCU = r7
	if (!r7)
	{
		ACCU = null
	}
	Scope[28][2]["responseHeaders"] = ACCU
	ACCU = r4
	if (!r4)
	{
		ACCU = null
	}
	Scope[28][2]["opaque"] = ACCU
	Scope[28][2]["factory"] = a1
	Scope[28][2]["callback"] = a2
	Scope[28][2]["res"] = null
	Scope[28][2]["abort"] = null
	Scope[28][2][<invalid-map:746e6f63] = null
	Scope[28][2]["trailers"] = null
	Scope[28][2][<undefined] = r5
	ACCU = r6
	if (!r6)
	{
		ACCU = null
	}
	Scope[28][2]["onInfo"] = ACCU
	ACCU = r8
	if (!r8)
	{
		ACCU = false
	}
	Scope[28][2]["throwOnError"] = ACCU
	if (Scope[1][2268]["isStream"](r5))
	{
		r11 = r5["on"]
		r13 = "error"
		ACCU = r11(r13, func_unknown_1228712)
	}
	ACCU = Scope[1][2270](Scope[28][2], r2)
	return Scope[28][2]
}
function func_unknown_1228712(a0)
{
	ACCU = Scope[28][2]["onError"](a0)
	return undefined
}
function func_unknown_1226416(a0)
{
	r1 = Scope[1]
	Scope[30][2] = this
	Scope[30][3] = a0
	Scope[30][4] = null
	Scope[30][5] = null
	Scope[30][6] = null
	Scope[30][4] = Scope[30][2]["res"]
	Scope[30][5] = Scope[30][2]["callback"]
	Scope[30][6] = Scope[30][2]["opaque"]
	if (Scope[30][5])
	{
		Scope[30][2]["callback"] = null
		ACCU = <undefined(func_unknown_1226503)
	}
	if (Scope[30][4])
	{
		Scope[30][2]["res"] = null
		ACCU = <undefined(func_unknown_1226586)
	}
	if (Scope[30][2][<undefined])
	{
		Scope[30][2][<undefined] = null
		ACCU = Scope[1][2253]["destroy"](Scope[30][2][<undefined], Scope[30][3])
	}
	if (Scope[30][2]["removeAbortListener"])
	{
		if (!Scope[30][4] == null)
		{
			r4 = <undefined
			ACCU = Scope[30][4]["off"](r4, Scope[30][2]["removeAbortListener"])
		}
		ACCU = Scope[30][2]["removeAbortListener"]()
		Scope[30][2]["removeAbortListener"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1226586()
{
	ACCU = Scope[1][2253]["destroy"](Scope[30][4], Scope[30][3])
	return undefined
}
function func_unknown_1226503()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[30][6]
	ACCU = Scope[30][2]["runInAsyncScope"](Scope[30][5], null, Scope[30][3], {"opaque": <uninitialized_value})
	return undefined
}
function func_unknown_1226352(a0)
{
	r3 = this["trailers"]
	ACCU = Scope[1][2253]["parseHeaders"](a0, r3)
	r1 = this["res"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(null)
	return undefined
}
function func_unknown_1226314(a0)
{
	r1 = this["res"]
	r0 = r1[<invalid-map:68737570]
	return r0(a0)
}
function func_unknown_1225554(a0, a1, a2, a3)
{
	r0 = this["callback"]
	r1 = this["opaque"]
	r2 = this["abort"]
	r3 = this[<invalid-map:746e6f63]
	r4 = this["responseHeaders"]
	r5 = this["highWaterMark"]
	ACCU = r4 === "raw"
	if (r4 === "raw")
	{
		ACCU = Scope[1][2253]["parseRawHeaders"](a1)
	}
	else
	{
		ACCU = Scope[1][2253]["parseHeaders"](a1)
	}
	r6 = ACCU
	if (a0 < 200)
	{
		if (this["onInfo"])
		{
			r11 = this["onInfo"]
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value}["statusCode"] = a0
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value}["headers"] = r6
			ACCU = r11({"statusCode": <uninitialized_value, "headers": <uninitialized_value})
		}
		return undefined
	}
	ACCU = r4 === "raw"
	if (r4 === "raw")
	{
		ACCU = Scope[1][2253]["parseHeaders"](a1)
	}
	else
	{
		ACCU = r6
	}
	r7 = ACCU
	r8 = r7["content-type"]
	r9 = r7["content-length"]
	{"resume": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "contentLength": <uninitialized_value, "highWaterMark": <uninitialized_value}["resume"] = a2
	{"resume": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "contentLength": <uninitialized_value, "highWaterMark": <uninitialized_value}["abort"] = r2
	{"resume": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "contentLength": <uninitialized_value, "highWaterMark": <uninitialized_value}[<undefined] = r8
	r13 = this["method"]
	if (!r13 === "HEAD")
	ACCU = r9
		&& (r9)
	{
		ACCU = Number(r9)
	}
	else
	{
		ACCU = null
	}
	{"resume": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "contentLength": <uninitialized_value, "highWaterMark": <uninitialized_value}["contentLength"] = ACCU
	{"resume": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "contentLength": <uninitialized_value, "highWaterMark": <uninitialized_value}["highWaterMark"] = r5
	ACCU = Scope[1][2250]
	r10 = new Scope[1][2250]({"resume": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "contentLength": <uninitialized_value, "highWaterMark": <uninitialized_value})
	if (this["removeAbortListener"])
	{
		r11 = r10["on"]
		r13 = <undefined
		r14 = this["removeAbortListener"]
		ACCU = r11(r13, r14)
	}
	this["callback"] = null
	this["res"] = r10
	if (!(r0 === null))
	{
		if (this["throwOnError"])
			&& (a0 >= 400)
		{
			r11 = this["runInAsyncScope"]
			{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["callback"] = r0
			{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}[<undefined] = r10
			{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}[<undefined] = r8
			{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["statusCode"] = a0
			{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["statusMessage"] = a3
			{"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value}["headers"] = r6
			r12 = this
			ACCU = r11(Scope[1][2254], null, {"callback": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "statusCode": <uninitialized_value, "statusMessage": <uninitialized_value, "headers": <uninitialized_value})
		}
		else
		{
			r11 = this["runInAsyncScope"]
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["statusCode"] = a0
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["headers"] = r6
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["trailers"] = this["trailers"]
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["opaque"] = r1
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<undefined] = r10
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = r3
			r12 = this
			r13 = r0
			ACCU = r11(r13, null, null, {"statusCode": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value})
		}
	}
	return undefined
}
function func_unknown_1225454(a0, a1)
{
	if (this[<invalid-map:73616572])
	{
		r1 = this[<invalid-map:73616572]
		ACCU = a0(r1)
		return undefined
	}
	r1 = this["callback"]
	ACCU = Scope[1][2249](r1)
	this["abort"] = a0
	this[<invalid-map:746e6f63] = a1
	return undefined
}
function func_unknown_1224079(a0, a1)
{
	r10 = Scope[1]
	Scope[31][2] = this
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r13 = "invalid opts"
		ACCU = Scope[1][2251]
		throw new Scope[1][2251](r13)
	}
	r2 = a0["signal"]
	r3 = a0["method"]
	r4 = a0["opaque"]
	r5 = a0[<undefined]
	r6 = a0["onInfo"]
	r7 = a0["responseHeaders"]
	r8 = a0["throwOnError"]
	ACCU = a0["highWaterMark"]
	r9 = a0["highWaterMark"]
	r12 = <context>
	try
	{
		ACCU = typeof(a1) == "function"
		if (!typeof(a1) == "function")
		{
			r14 = "invalid callback"
			ACCU = Scope[1][2251]
			throw new Scope[1][2251](r14)
			if (r9)
			{
				if (!typeof(r9) == "number")
					|| (r9 < 0)
				{
					r14 = "invalid highWaterMark"
					ACCU = Scope[1][2251]
					throw new Scope[1][2251](r14)
					if (r2)
					{
						if (!typeof(r2["on"]) == "function")
						{
							if (!typeof(r2[<undefined]) == "function")
							{
								r14 = "signal must be an EventEmitter or EventTarget"
								ACCU = Scope[1][2251]
								throw new Scope[1][2251](r14)
								if (r3 === "CONNECT")
								{
									r14 = "invalid method"
									ACCU = Scope[1][2251]
									throw new Scope[1][2251](r14)
									if (r6)
									{
										if (!typeof(r6) == "function")
										{
											r14 = "invalid onInfo callback"
											ACCU = Scope[1][2251]
											throw new Scope[1][2251](r14)
											r15 = "UNDICI_REQUEST"
											//FindNonDefaultConstructorOrConstruct
											r13 = <closure>
											r16 = r0
											r14 = r18
											if (!r17)
											{
												ACCU = r16
												r14 = new r14(r15)
												ACCU = Scope[31][2]
												Scope[31][2] = r14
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
		r13 = ACCU
		ACCU = null
		r13 = Scope[31]
		if (Scope[1][2253]["isStream"](r5))
		{
			r16 = r5["on"]
			r18 = "error"
			r16 = r16(r18, Scope[1][2253]["nop"])
			ACCU = Scope[1][2253]["destroy"](r16, Scope[32][2])
		}
		throw Scope[32][2]
	}
	Scope[31][2]["method"] = r3
	ACCU = r7
	if (!r7)
	{
		ACCU = null
	}
	Scope[31][2]["responseHeaders"] = ACCU
	ACCU = r4
	if (!r4)
	{
		ACCU = null
	}
	Scope[31][2]["opaque"] = ACCU
	Scope[31][2]["callback"] = a1
	Scope[31][2]["res"] = null
	Scope[31][2]["abort"] = null
	Scope[31][2][<undefined] = r5
	Scope[31][2]["trailers"] = {}
	Scope[31][2][<invalid-map:746e6f63] = null
	ACCU = r6
	if (!r6)
	{
		ACCU = null
	}
	Scope[31][2]["onInfo"] = ACCU
	Scope[31][2]["throwOnError"] = r8
	Scope[31][2]["highWaterMark"] = r9
	Scope[31][2]["signal"] = r2
	Scope[31][2][<invalid-map:73616572] = null
	Scope[31][2]["removeAbortListener"] = null
	if (Scope[1][2253]["isStream"](r5))
	{
		r12 = r5["on"]
		r14 = "error"
		ACCU = r12(r14, func_unknown_1225017)
	}
	if (Scope[31][2]["signal"])
	{
		if (Scope[31][2]["signal"]["aborted"])
		{
			ACCU = Scope[31][2]["signal"][<invalid-map:73616572]
			if (!Scope[31][2]["signal"][<invalid-map:73616572] == undefined)
			{
				ACCU = new Scope[1][2252](r0)
			}
			r13 = ACCU
			Scope[31][2][<invalid-map:73616572] = ACCU
			ACCU = r13
		}
		else
		{
			r13 = Scope[1][2253]["addAbortListener"](Scope[31][2]["signal"], func_unknown_1225169)
			Scope[31][2]["removeAbortListener"] = Scope[1][2253]["addAbortListener"](Scope[31][2]["signal"], func_unknown_1225169)
			ACCU = r13
		}
	}
	return Scope[31][2]
}
function func_unknown_1225169()
{
	ACCU = Scope[31][2]["signal"][<invalid-map:73616572]
	if (!Scope[31][2]["signal"][<invalid-map:73616572] == undefined)
	{
		ACCU = new Scope[1][2252](r0)
	}
	Scope[31][2][<invalid-map:73616572] = ACCU
	if (Scope[31][2]["res"])
	{
		ACCU = Scope[1][2253]["destroy"](Scope[31][2]["res"], Scope[31][2][<invalid-map:73616572])
	}
	else
	{
		if (Scope[31][2]["abort"])
		{
			ACCU = Scope[31][2]["abort"](Scope[31][2][<invalid-map:73616572])
		}
	}
	if (Scope[31][2]["removeAbortListener"])
	{
		if (!Scope[31][2]["res"] == null)
		{
			r3 = <undefined
			ACCU = Scope[31][2]["res"]["off"](r3, Scope[31][2]["removeAbortListener"])
		}
		ACCU = Scope[31][2]["removeAbortListener"]()
		Scope[31][2]["removeAbortListener"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1225017(a0)
{
	ACCU = Scope[31][2]["onError"](a0)
	return undefined
}
function func_unknown_1223730(a0)
{
	r0 = a0["length"]
	ACCU = r0 > 4
	if (r0 > 4)
	{
		r0 = a0[4]
		ACCU = r0 === "/"
		if (r0 === "/")
		{
			r0 = a0[0]
			if (r0 === "t")
			{
				r0 = a0[1]
				if (r0 === "e")
				{
					r0 = a0[2]
					if (r0 === "x")
					{
						r0 = a0[3]
						ACCU = r0 === "t"
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_1223514(a0)
{
	r0 = a0["length"]
	ACCU = r0 > 15
	if (r0 > 15)
	{
		r0 = a0[11]
		ACCU = r0 === "/"
		if (r0 === "/")
		{
			r0 = a0[0]
			if (r0 === "a")
			{
				r0 = a0[1]
				if (r0 === "p")
				{
					r0 = a0[2]
					if (r0 === "p")
					{
						r0 = a0[3]
						if (r0 === "l")
						{
							r0 = a0[4]
							if (r0 === "i")
							{
								r0 = a0[5]
								if (r0 === "c")
								{
									r0 = a0[6]
									if (r0 === "a")
									{
										r0 = a0[7]
										if (r0 === "t")
										{
											r0 = a0[8]
											if (r0 === "i")
											{
												r0 = a0[9]
												if (r0 === "o")
												{
													r0 = a0[10]
													if (r0 === "n")
													{
														r0 = a0[12]
														if (r0 === "j")
														{
															r0 = a0[13]
															if (r0 === "s")
															{
																r0 = a0[14]
																if (r0 === "o")
																{
																	r0 = a0[15]
																	ACCU = r0 === "n"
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
	return ACCU
}
function func_unknown_1220525(a0)
{
	r1 = Scope[15]
	Scope[33][2] = this
	r2 = <closure>
	r3 = this
	r0 = this
	Scope[33][3] = null
	ACCU = null
	Scope[33][4] = null
	r2 = <context>
	try
	{
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["limit"]
		}
		r5 = ACCU
		ACCU = Number[<invalid-map:69467369](r5)
		if (Number[<invalid-map:69467369](r5))
		{
			ACCU = a0["limit"]
		}
		else
		{
			ACCU = 131072
		}
		Scope[33][3] = ACCU
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["signal"]
		}
		Scope[33][4] = ACCU
		if (!Scope[33][4] == null)
		{
			if (!typeof(Scope[33][4]) == "object")
			r3 = "aborted"
				|| (!r3 in Scope[33][4])
			{
				r4 = "signal must be an AbortSignal"
				ACCU = Scope[1][2223]
				throw new Scope[1][2223](r4)
			}
		}
		if (!Scope[33][4] == null)
		{
			ACCU = Scope[33][4]["throwIfAborted"]()
		}
		r3 = Scope[33][2]["_readableState"]
		ACCU = Scope[33][2]["_readableState"]["closeEmitted"]
		if (Scope[33][2]["_readableState"]["closeEmitted"])
		{
			ACCU = null
		}
		else
		{
			ACCU = Promise
			r4 = new Promise(func_unknown_1220811)
			r3 = r0
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		r4 = ACCU
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1220811(a0, a1)
{
	Scope[34][3] = a0
	Scope[34][2] = a1
	Scope[34][4] = null
	if (Scope[33][2][Scope[1][2232]] > Scope[33][3])
	{
		r3 = new Scope[1][2224](Scope[33])
		ACCU = Scope[33][2]["destroy"](r3)
	}
	Scope[34][4] = func_unknown_1220860
	if (!Scope[33][4] == null)
	{
		r3 = "abort"
		ACCU = Scope[33][4][<undefined](r3, Scope[34][4])
	}
	r6 = <undefined
	r4 = Scope[33][2]["on"](r6, func_unknown_1220960)
	r3 = r4["on"]
	r5 = "error"
	r3 = r3(r5, Scope[1][2233])
	r2 = r3["on"]
	r4 = "data"
	r2 = r2(r4, func_unknown_1221088)
	r1 = r2["resume"]
	ACCU = r1()
	return undefined
}
function func_unknown_1221088(a0)
{
	Scope[33][3] = (Scope[33][3] - a0["length"])
	if (Scope[33][3] <= 0)
	{
		r0 = this["destroy"]
		ACCU = r0()
	}
	return undefined
}
function func_unknown_1220960()
{
	if (!Scope[33][4] == null)
	{
		r2 = "abort"
		ACCU = Scope[33][4][<undefined](r2, Scope[34][4])
	}
	if (!Scope[33][4] == null)
		&& (Scope[33][4]["aborted"])
	{
		ACCU = Scope[33][4][<invalid-map:73616572]
		if (!Scope[33][4][<invalid-map:73616572] == undefined)
		{
			ACCU = new Scope[1][2224](Scope[34][2])
		}
		r1 = ACCU
		ACCU = Scope[34][2](r1)
	}
	else
	{
		ACCU = Scope[34][3](null)
	}
	return undefined
}
function func_unknown_1220860()
{
	ACCU = Scope[33][4][<invalid-map:73616572]
	if (!Scope[33][4][<invalid-map:73616572] == undefined)
	{
		ACCU = new Scope[1][2224](Scope[33][2]["destroy"])
	}
	r2 = ACCU
	ACCU = Scope[33][2]["destroy"](r2)
	return undefined
}
function func_unknown_1220412()
{
	if (!this[Scope[1][2229]])
	{
		this[Scope[1][2229]] = Scope[1][2226](this)
		if (this[Scope[1][2227]])
		{
			r1 = this[Scope[1][2229]]
			r0 = r1["getReader"]
			ACCU = r0()
			r1 = this[Scope[1][2229]]
			r1 = r1["locked"]
			ACCU = Scope[1][2220](r1)
		}
	}
	return this[Scope[1][2229]]
}
function func_unknown_1220373()
{
	return Scope[1][2225]["isDisturbed"](this)
}
function func_unknown_1220344()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		throw new Scope[1][2222](r0)
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1220297()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = "arrayBuffer"
		r3 = Scope[1][2236](this, r4)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1220253()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = "bytes"
		r3 = Scope[1][2236](this, r4)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1220216()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = "blob"
		r3 = Scope[1][2236](this, r4)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1220180()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = "json"
		r3 = Scope[1][2236](this, r4)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1220144()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = "text"
		r3 = Scope[1][2236](this, r4)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1220047(a0)
{
	if (this[Scope[1][2227]])
	ACCU = a0
		&& (!a0 == null)
	{
		r1 = this[Scope[1][2227]]
		ACCU = Scope[1][2241](r1, a0)
		ACCU = this[Scope[1][2228]]
		if (this[Scope[1][2228]])
		{
			r1 = this
			r2 = a0
			ACCU = Scope[15][2][<invalid-map:68737570](r1, r2)
		}
		else
		{
			ACCU = true
		}
	}
	else
	{
		r1 = this
		r2 = a0
		ACCU = Scope[15][2][<invalid-map:68737570](r1, r2)
	}
	return ACCU
}
function func_unknown_1220010(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r3 = this["off"]
	r4 = this
	r5 = a0
	r6 = r2
	return r3.call(r4, r5, ...r6)
}
function func_unknown_1219849(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r5 = this
	r6 = a0
	r7 = r2
	r3 = Scope[15][2]["off"].call(r5, r6, ...r7)
	ACCU = a0 === "data"
	if (!a0 === "data")
	{
		ACCU = r0 === "readable"
	}
	if (ACCU)
	{
		r6 = this["listenerCount"]
		r8 = "data"
		r6 = r6(r8)
		ACCU = r6 > 0
		r4 = this
		if (!r6 > 0)
		{
			r6 = this["listenerCount"]
			r8 = "readable"
			r6 = r6(r8)
			ACCU = r6 > 0
		}
		r6 = ACCU
		r4[Scope[1][2228]] = ACCU
		ACCU = r6
	}
	return r3
}
function func_unknown_1219814(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r3 = this["on"]
	r4 = this
	r5 = a0
	r6 = r2
	return r3.call(r4, r5, ...r6)
}
function func_unknown_1219727(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	ACCU = a0 === "data"
	if (!a0 === "data")
	{
		ACCU = r0 === "readable"
	}
	if (ACCU)
	{
		this[Scope[1][2228]] = true
		ACCU = true
	}
	r4 = this
	r5 = r0
	r6 = r1
	return Scope[15][2]["on"].call(r4, r5, ...r6)
}
function func_unknown_1219680(a0, a1)
{
	r0 = Scope[15]
	Scope[35][3] = a0
	Scope[35][2] = a1
	if (this[Scope[1][2228]])
	{
		ACCU = Scope[35][2](Scope[35][3])
	}
	else
	{
		ACCU = setImmediate(func_unknown_1219713)
	}
	return undefined
}
function func_unknown_1219713()
{
	ACCU = Scope[35][2](Scope[35][3])
	return undefined
}
function func_unknown_1219583(a0)
{
	if (!(a0))
	{
		r0 = this["_readableState"]
		if (!(r0["endEmitted"]))
		{
			a0 = new Scope[1][2221](Scope[1][2221])
		}
	}
	if (a0)
	{
		r0 = this[Scope[1][2230]]
		ACCU = r0()
	}
	r1 = this
	r2 = a0
	return Scope[15][2]["destroy"](r1, r2)
}
function func_unknown_1219343(a0)
{
	r2 = a0["resume"]
	r3 = a0["abort"]
	ACCU = a0[<undefined]
	r8 = a0
	if (a0[<undefined] == undefined)
	{
		ACCU = ""
	}
	r4 = ACCU
	r5 = r8["contentLength"]
	ACCU = r8["highWaterMark"]
	if (r8["highWaterMark"] == undefined)
	{
		ACCU = 65536
	}
	r6 = ACCU
	{"autoDestroy": <true, "read": <uninitialized_value, "highWaterMark": <uninitialized_value}["read"] = r2
	{"autoDestroy": <true, "read": <uninitialized_value, "highWaterMark": <uninitialized_value}["highWaterMark"] = r6
	//FindNonDefaultConstructorOrConstruct
	r8 = <closure>
	r11 = r0
	r9 = r13
	if (!r12)
	{
		ACCU = r11
		r9 = new r9({"autoDestroy": <true, "read": <uninitialized_value, "highWaterMark": <uninitialized_value})
	}
	ACCU = this
	this = r9
	r8 = this["_readableState"]
	r8["dataEmitted"] = false
	this[Scope[1][2230]] = r3
	this[Scope[1][2227]] = null
	this[Scope[1][2229]] = null
	this[Scope[1][2231]] = r4
	this[Scope[1][2232]] = r5
	this[Scope[1][2228]] = false
	return this
}
function func_unknown_1219303()
{
	return undefined
}
function func_unknown_1218866(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = []
		r7 = this[Scope[1][2205]]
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
				r2 = r13
				r4 = r2
				r13 = r1[<invalid-map:68737570]
				r15 = r2["destroy"]
				r15 = r15(a0)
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
		r7 = this[Scope[1][2205]]
		r6 = r7[<invalid-map:61656c63]
		ACCU = r6()
		r7 = Promise[<invalid-map:6c6c61](r1)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r7 = undefined
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_1218753()
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = []
		r7 = this[Scope[1][2205]]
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
				r2 = r13
				r4 = r2
				r13 = r1[<invalid-map:68737570]
				r15 = r2[<undefined]
				r15 = r15()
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
		r7 = this[Scope[1][2205]]
		r6 = r7[<invalid-map:61656c63]
		ACCU = r6()
		r7 = Promise[<invalid-map:6c6c61](r1)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r7 = undefined
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
