function func_unknown_1208979(a0)
{
	return Scope[1][2157](Scope[46][2], a0)
}
function func_unknown_1208955(a0)
{
	return Scope[1][2160](Scope[46][2], a0)
}
function func_unknown_1205495()
{
	return undefined
}
function func_unknown_1203644(a0)
{
	r0 = this["handler"]
	if (r0["onBodySent"])
	{
		r1 = this["handler"]
		r0 = r1["onBodySent"]
		ACCU = r0(a0)
	}
	return undefined
}
function func_unknown_1203522(a0)
{
	if (this[<undefined])
	{
		this[<undefined] = null
		this["abort"] = null
		r0 = this["dispatch"]
		r2 = this["opts"]
		ACCU = r0(r2, this)
	}
	else
	{
		r1 = this["handler"]
		r0 = r1["onComplete"]
		ACCU = r0(a0)
	}
	return undefined
}
function func_unknown_1203460(a0)
{
	if (!this[<undefined])
	{
		r1 = this["handler"]
		r0 = r1["onData"]
		return r0(a0)
	}
	return undefined
}
function func_unknown_1202608(a0, a1, a2, a3)
{
	r5 = this[<undefined]
	r5 = r5["length"]
	r4 = this
	if (r5 >= this["maxRedirections"])
	r7 = this["opts"]
	r7 = r7[<undefined]
	ACCU = Scope[1][2093]["isDisturbed"](r7)
		|| (Scope[1][2093]["isDisturbed"](r7))
	{
		ACCU = null
	}
	else
	{
		ACCU = Scope[1][2101](a0, a1)
	}
	r4[<undefined] = ACCU
	r4 = this["opts"]
	if (r4["throwOnMaxRedirect"])
	{
		r4 = this[<undefined]
		r4 = r4["length"]
		if (r4 >= this["maxRedirections"])
		{
			if (this["request"])
			{
				r5 = this["request"]
				r4 = r5["abort"]
				r7 = "max redirects"
				ACCU = Error
				r6 = new Error(r7)
				ACCU = r4(r6)
			}
			this["redirectionLimitReached"] = true
			r4 = this["abort"]
			r7 = "max redirects"
			ACCU = Error
			r6 = new Error(r7)
			ACCU = r4(r6)
			return undefined
		}
	}
	r4 = this["opts"]
	if (r4[<undefined])
	{
		r5 = this[<undefined]
		r4 = r5[<invalid-map:68737570]
		r7 = this["opts"]
		r7 = r7["path"]
		r8 = this["opts"]
		r8 = r8[<undefined]
		ACCU = <undefined
		r6 = new <undefined(r7, r8)
		ACCU = r4(r6)
	}
	if (!this[<undefined])
	{
		r5 = this["handler"]
		r4 = r5["onHeaders"]
		r6 = a0
		r7 = a1
		r8 = a2
		r9 = a3
		return r4(r6, r7, r8, r9)
	}
	r7 = this[<undefined]
	r8 = this["opts"]
	ACCU = r8[<undefined]
	if (r8[<undefined])
	{
		r9 = this["opts"]
		r9 = r9["path"]
		r10 = this["opts"]
		r10 = r10[<undefined]
		ACCU = <undefined
		ACCU = new <undefined(r9, r10)
	}
	r8 = ACCU
	ACCU = <undefined
	r6 = new <undefined(r7, r8)
	r4 = Scope[1][2093]["parseURL"](r6)
	r0 = r4[<undefined]
	r1 = r4["pathname"]
	ACCU = r4[<invalid-map:72616573]
	r2 = r4[<invalid-map:72616573]
	if (r4[<invalid-map:72616573])
	{
		r4 = String(r1)
		ACCU = (r4 + String(r2))
	}
	else
	{
		ACCU = r1
	}
	r3 = ACCU
	r4 = this["opts"]
	r6 = this["opts"]
	r6 = r6["headers"]
	r7 = a0 === 303
	r8 = this["opts"]
	r8 = r8[<undefined]
	r8 = !(r8 === r0)
	r4["headers"] = Scope[1][2103](r6, r7, r8)
	r4 = this["opts"]
	r4["path"] = r3
	r4 = this["opts"]
	r4[<undefined] = r0
	r4 = this["opts"]
	r4["maxRedirections"] = 0
	r4 = this["opts"]
	r4["query"] = null
	if (a0 === 303)
	{
		r4 = this["opts"]
		r4 = r4["method"]
		if (!(r4 === "HEAD"))
		{
			r4 = this["opts"]
			r4["method"] = "GET"
			r4 = this["opts"]
			r4[<undefined] = null
			ACCU = null
		}
	}
	return undefined
}
function func_unknown_1202571(a0)
{
	r1 = this["handler"]
	r0 = r1["onError"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_1202526(a0, a1, a2)
{
	r1 = this["handler"]
	r0 = r1["onUpgrade"]
	r2 = a0
	r3 = a1
	r4 = a2
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_1202451(a0)
{
	this["abort"] = a0
	r1 = this["handler"]
	r0 = r1["onConnect"]
	{<undefined: <uninitialized_value}[<undefined] = this[<undefined]
	ACCU = r0(a0, {<undefined: <uninitialized_value})
	return undefined
}
function func_unknown_1201615(a0, a1, a2, a3)
{
	if (!a1 == null)
	{
		if (!Number[<invalid-map:6e497369](a1))
			|| (a1 < 0)
		{
			r1 = "maxRedirections must be a positive number"
			ACCU = Scope[1][2096]
			throw new Scope[1][2096](r1)
		}
	}
	r3 = a2["method"]
	r4 = a2["upgrade"]
	r2 = a3
	ACCU = Scope[1][2093]["validateHandler"](r2, r3, r4)
	this["dispatch"] = a0
	this[<undefined] = null
	this["abort"] = null
	r1 = { ...a2 }
	r1["maxRedirections"] = 0
	this["opts"] = r1
	this["maxRedirections"] = a1
	this["handler"] = a3
	this[<undefined] = []
	this["redirectionLimitReached"] = false
	r2 = this["opts"]
	r2 = r2[<undefined]
	if (Scope[1][2093]["isStream"](r2))
	{
		r2 = this["opts"]
		r2 = r2[<undefined]
		r0 = Scope[1][2093]["bodyLength"](r2)
		if (r0 === 0)
		{
			r1 = this["opts"]
			r1 = r1[<undefined]
			r0 = r1["on"]
			r2 = "data"
			ACCU = r0(r2, func_unknown_1202034)
		}
		r0 = this["opts"]
		r0 = r0[<undefined]
		if (!(typeof(r0["readableDidRead"]) == "boolean"))
		{
			r0 = this["opts"]
			r0 = r0[<undefined]
			r0[Scope[1][2094]] = false
			r2 = this["opts"]
			r2 = r2[<undefined]
			r3 = "data"
			ACCU = Scope[1][2097]["prototype"]["on"][<invalid-map:6c6c6163](r2, r3, func_unknown_1202171)
		}
	}
	else
	{
		r0 = this["opts"]
		if (r0[<undefined])
		r0 = this["opts"]
		r0 = r0[<undefined]
			&& (typeof(r0["pipeTo"]) == "function")
		{
			r0 = this["opts"]
			r2 = this["opts"]
			r2 = r2[<undefined]
			ACCU = Scope[1][2100]
			r1 = new Scope[1][2100](r2)
			r0[<undefined] = new Scope[1][2100](r2)
			ACCU = r1
		}
		else
		{
			r0 = this["opts"]
			if (r0[<undefined])
			{
				r0 = this["opts"]
				if (!(typeof(r0[<undefined]) == "string"))
				{
					r2 = this["opts"]
					r2 = r2[<undefined]
					if (!(ArrayBuffer[<invalid-map:69567369](r2)))
					{
						r2 = this["opts"]
						r2 = r2[<undefined]
						if (Scope[1][2093]["isIterable"](r2))
						{
							r0 = this["opts"]
							r2 = this["opts"]
							r2 = r2[<undefined]
							ACCU = Scope[1][2100]
							r1 = new Scope[1][2100](r2)
							r0[<undefined] = new Scope[1][2100](r2)
							ACCU = r1
						}
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_1202171()
{
	this[Scope[1][2094]] = true
	return undefined
}
function func_unknown_1202034()
{
	ACCU = Scope[1][2095](false)
	return undefined
}
function func_unknown_1201533()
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
				r7 = !(this[Scope[1][2094]])
				r8 = "disturbed"
				ACCU = Scope[1][2095](r7, r8)
				this[Scope[1][2094]] = true
				r11 = this[Scope[1][2099]]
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
			ACCU = _AsyncGeneratorReject(r7, Scope[47][2])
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
function func_unknown_1201478(a0)
{
	this[Scope[1][2099]] = a0
	this[Scope[1][2094]] = false
	return undefined
}
function func_unknown_1194448(a0)
{
	r0 = this["socket"]
	r1 = this["client"]
	r2 = this["abort"]
	r0[Scope[1][1998]] = false
	if (a0)
	{
		r4 = r1[Scope[1][1995]]
		r4 = r4 <= 1
		r5 = "pipeline should only contain this request"
		ACCU = Scope[1][1976](r4, r5)
		ACCU = r2(a0)
	}
	return undefined
}
function func_unknown_1193986()
{
	r0 = this["socket"]
	r1 = this["contentLength"]
	r2 = this["client"]
	r3 = this["bytesWritten"]
	r4 = this["expectsPayload"]
	r5 = this["header"]
	r6 = this["request"]
	r7 = r6["onRequestSent"]
	ACCU = r7()
	r0[Scope[1][1998]] = false
	if (r0[Scope[1][2005]])
	{
		throw r0[Scope[1][2005]]
	}
	if (!r0["destroyed"])
	{
		if (r3 === 0)
		{
			if (r4)
			{
				r7 = r0[<undefined]
				r9 = String(r5)
				r9 = (r9 + "content-length: 0\r\n\r\n")
				r10 = "latin1"
				ACCU = r7(r9, r10)
			}
			else
			{
				r7 = r0[<undefined]
				r9 = String(r5)
				r9 = (r9 + "\r\n")
				r10 = "latin1"
				ACCU = r7(r9, r10)
			}
		}
		else
		{
			if (r1 === null)
			{
				r7 = r0[<undefined]
				r9 = "\r\n0\r\n\r\n"
				r10 = "latin1"
				ACCU = r7(r9, r10)
			}
		}
		if (!r1 == null)
		{
			if (!r3 === r1)
			{
				if (r2[Scope[1][2014]])
				{
					throw new Scope[1][1980](r0)
				}
				r9 = new Scope[1][1980](r0)
				ACCU = process["emitWarning"](r9)
			}
		}
		r7 = r0[Scope[1][1993]]
		if (r7["timeout"])
		{
			r7 = r0[Scope[1][1993]]
			r7 = r7["timeoutType"]
			if (r7 === Scope[1][2034])
			{
				r7 = r0[Scope[1][1993]]
				r7 = r7["timeout"]
				if (r7["refresh"])
				{
					r8 = r0[Scope[1][1993]]
					r8 = r8["timeout"]
					r7 = r8["refresh"]
					ACCU = r7()
				}
			}
		}
		r7 = r2[Scope[1][2019]]
		ACCU = r7()
	}
	return undefined
}
function func_unknown_1193343(a0)
{
	r0 = this["socket"]
	r1 = this["request"]
	r2 = this["contentLength"]
	r3 = this["client"]
	r4 = this["bytesWritten"]
	r5 = this["expectsPayload"]
	r6 = this["header"]
	if (r0[Scope[1][2005]])
	{
		throw r0[Scope[1][2005]]
	}
	if (r0["destroyed"])
	{
		return false
	}
	r7 = Buffer["byteLength"](a0)
	if (!Buffer["byteLength"](a0))
	{
		return true
	}
	if (!r2 == null)
	{
		r9 = (r4 + r7)
		if (r9 > r2)
		{
			if (r3[Scope[1][2014]])
			{
				throw new Scope[1][1980](r0)
			}
			r11 = new Scope[1][1980](r0)
			ACCU = process["emitWarning"](r11)
		}
	}
	r9 = r0["cork"]
	ACCU = r9()
	if (r4 === 0)
	{
		if (!(r5))
		{
			r9 = r1["reset"]
			if (!(r9 === false))
			{
				r0[Scope[1][1991]] = true
				ACCU = true
			}
		}
		if (r2 == null)
		{
			r9 = r0[<undefined]
			r11 = String(r6)
			r11 = (r11 + "transfer-encoding: chunked\r\n")
			r12 = "latin1"
			ACCU = r9(r11, r12)
		}
		else
		{
			r9 = r0[<undefined]
			r11 = String(r6)
			r11 = (r11 + "content-length:")
			r11 = (r11 + String(r2))
			r11 = (r11 + "\r\n\r\n")
			r12 = "latin1"
			ACCU = r9(r11, r12)
		}
	}
	if (r2 === null)
	{
		r9 = r0[<undefined]
		r11 = "\r\n"
		r12 = r7["toString"]
		r11 = (r11 + String(r12(16)))
		r11 = (r11 + "\r\n")
		r12 = "latin1"
		ACCU = r9(r11, r12)
	}
	r10 = this["bytesWritten"]
	this["bytesWritten"] = (r10 + r7)
	r9 = r0[<undefined]
	r8 = r9(a0)
	r9 = r0["uncork"]
	ACCU = r9()
	r9 = r1["onBodySent"]
	ACCU = r9(a0)
	if (!r8)
	{
		r9 = r0[Scope[1][1993]]
		if (r9["timeout"])
		{
			r9 = r0[Scope[1][1993]]
			r9 = r9["timeoutType"]
			if (r9 === Scope[1][2034])
			{
				r9 = r0[Scope[1][1993]]
				r9 = r9["timeout"]
				if (r9["refresh"])
				{
					r10 = r0[Scope[1][1993]]
					r10 = r10["timeout"]
					r9 = r10["refresh"]
					ACCU = r9()
				}
			}
		}
	}
	return r8
}
function func_unknown_1193114(a0)
{
	r0 = a0["abort"]
	r1 = a0["socket"]
	r2 = a0["request"]
	r3 = a0["contentLength"]
	r4 = a0["client"]
	r5 = a0["expectsPayload"]
	r6 = a0["header"]
	this["socket"] = r1
	this["request"] = r2
	this["contentLength"] = r3
	this["client"] = r4
	this["bytesWritten"] = 0
	this["expectsPayload"] = r5
	this["header"] = r6
	this["abort"] = r0
	r1[Scope[1][1998]] = true
	return undefined
}
function func_unknown_1186103()
{
	r8 = Scope[1]
	Scope[48][2] = null
	Scope[48][2] = this["client"]
	r0 = this["socket"]
	r1 = this["statusCode"]
	r2 = this["upgrade"]
	r3 = this["headers"]
	r4 = this["contentLength"]
	r5 = this["bytesRead"]
	r6 = this["shouldKeepAlive"]
	if (r0["destroyed"])
	{
		if (!r1)
			|| (r6)
		{
			return -1
		}
	}
	if (r2)
	{
		return undefined
	}
	r10 = r1 >= 100
	ACCU = Scope[1][1976](r10)
	r10 = this["headers"]
	r10 = (r10["length"] & 1)
	r10 = r10 === 0
	ACCU = Scope[1][1976](r10)
	ACCU = Scope[1][1976](Scope[48][2][Scope[1][1999]][Scope[48][2][Scope[1][2004]]])
	this["statusCode"] = null
	this["statusText"] = ""
	this["bytesRead"] = 0
	this["contentLength"] = ""
	this["keepAlive"] = ""
	this["connection"] = ""
	this["headers"] = []
	this["headersSize"] = 0
	if (!r1 < 200)
	{
		if (!Scope[48][2][Scope[1][1999]][Scope[48][2][Scope[1][2004]]]["method"] === "HEAD")
		{
			if (r4)
			{
				if (!r5 === <invalid-map:73726170(r4, 10))
				{
					r12 = new Scope[1][1981](r0)
					ACCU = Scope[1][1977]["destroy"](r0, r12)
					return -1
				}
			}
		}
		ACCU = Scope[48][2][Scope[1][1999]][Scope[48][2][Scope[1][2004]]]["onComplete"](r3)
		r12 = Number(Scope[48][2][Scope[1][2004]])
		Number(Scope[48][2][Scope[1][2004]])++
		r13 = Number(Scope[48][2][Scope[1][2004]])
		Scope[48][2][Scope[1][2004]] = Number(Scope[48][2][Scope[1][2004]])
		Scope[48][2][Scope[1][1999]][r12] = null
		if (r0[Scope[1][1998]])
		{
			ACCU = Scope[1][1976](Scope[48][2][Scope[1][1995]] === 0)
			r13 = "reset"
			ACCU = Scope[1][1986]
			r12 = new Scope[1][1986](r13)
			ACCU = Scope[1][1977]["destroy"](r0, r12)
			return Scope[1][2021]["ERROR"]["PAUSED"]
		}
		if (r6)
		{
			if (r0[Scope[1][1991]])
			{
				if (Scope[48][2][Scope[1][1995]] === 0)
				{
					r13 = "reset"
					ACCU = Scope[1][1986]
					r12 = new Scope[1][1986](r13)
					ACCU = Scope[1][1977]["destroy"](r0, r12)
					return Scope[1][2021]["ERROR"]["PAUSED"]
				}
			}
			if (Scope[48][2][Scope[1][2006]] == null)
				|| (Scope[48][2][Scope[1][2006]] === 1)
			{
				ACCU = setImmediate(func_unknown_1186797)
			}
			else
			{
				ACCU = Scope[48][2][Scope[1][2019]]()
			}
		}
		else
		{
			r13 = "reset"
			ACCU = Scope[1][1986]
			r12 = new Scope[1][1986](r13)
			ACCU = Scope[1][1977]["destroy"](r0, r12)
			return Scope[1][2021]["ERROR"]["PAUSED"]
		}
	}
	return undefined
}
function func_unknown_1186797()
{
	return Scope[48][2][Scope[1][2019]]()
}
function func_unknown_1185739(a0)
{
	r0 = this["client"]
	r1 = this["socket"]
	r2 = this["statusCode"]
	r3 = this["maxResponseSize"]
	if (r1["destroyed"])
	{
		return -1
	}
	r5 = r0[Scope[1][1999]]
	r4 = r5[r0[Scope[1][2004]]]
	ACCU = Scope[1][1976](r4)
	r6 = this["timeoutType"]
	r6 = r6 === Scope[1][2035]
	ACCU = Scope[1][1976](r6)
	if (this["timeout"])
	{
		r5 = this["timeout"]
		if (r5["refresh"])
		{
			r6 = this["timeout"]
			r5 = r6["refresh"]
			ACCU = r5()
		}
	}
	r6 = r2 >= 200
	ACCU = Scope[1][1976](r6)
	if (r3 > -1)
	{
		r5 = this["bytesRead"]
		r5 = (r5 + a0["length"])
		if (r5 > r3)
		{
			r8 = new Scope[1][1989](r0)
			ACCU = Scope[1][1977]["destroy"](r1, r8)
			return -1
		}
	}
	r6 = this["bytesRead"]
	this["bytesRead"] = (r6 + a0["length"])
	r5 = r4["onData"]
	r5 = r5(a0)
	if (r5 === false)
	{
		return Scope[1][2021]["ERROR"]["PAUSED"]
	}
	return undefined
}
function func_unknown_1184595(a0, a1, a2)
{
	r0 = this["client"]
	r1 = this["socket"]
	r2 = this["headers"]
	r3 = this["statusText"]
	if (r1["destroyed"])
	{
		return -1
	}
	r9 = r0[Scope[1][1999]]
	r4 = r9[r0[Scope[1][2004]]]
	if (!r9[r0[Scope[1][2004]]])
	{
		return -1
	}
	r10 = !(this["upgrade"])
	ACCU = Scope[1][1976](r10)
	r10 = this["statusCode"]
	r10 = r10 < 200
	ACCU = Scope[1][1976](r10)
	if (a0 === 100)
	{
		r13 = "bad response"
		r14 = Scope[1][1977]["getSocketInfo"](r1)
		ACCU = Scope[1][1985]
		r12 = new Scope[1][1985](r13, r14)
		ACCU = Scope[1][1977]["destroy"](r1, r12)
		return -1
	}
	if (a1)
	{
		if (!r4["upgrade"])
		{
			r13 = "bad upgrade"
			r14 = Scope[1][1977]["getSocketInfo"](r1)
			ACCU = Scope[1][1985]
			r12 = new Scope[1][1985](r13, r14)
			ACCU = Scope[1][1977]["destroy"](r1, r12)
			return -1
		}
	}
	r10 = this["timeoutType"]
	r10 = r10 === Scope[1][2034]
	ACCU = Scope[1][1976](r10)
	this["statusCode"] = a0
	ACCU = a2
	r9 = this
	if (!a2)
	{
		r10 = r4["method"]
		ACCU = r10 === "HEAD"
		if (r10 === "HEAD")
		{
			if (!(r1[Scope[1][1991]]))
			{
				r11 = this["connection"]
				r10 = r11[<invalid-map:6f4c6f74]
				r10 = r10()
				ACCU = r10 === "keep-alive"
			}
		}
	}
	r9["shouldKeepAlive"] = ACCU
	r9 = this["statusCode"]
	if (r9 >= 200)
	{
		ACCU = r4["bodyTimeout"] == null
		if (!r4["bodyTimeout"] == null)
		{
			ACCU = r4["bodyTimeout"]
		}
		else
		{
			ACCU = r0[Scope[1][2013]]
		}
		r8 = ACCU
		r9 = this[<undefined]
		ACCU = r9(r8, Scope[1][2035])
	}
	else
	{
		if (this["timeout"])
		{
			r9 = this["timeout"]
			if (r9["refresh"])
			{
				r10 = this["timeout"]
				r9 = r10["refresh"]
				ACCU = r9()
			}
		}
	}
	r9 = r4["method"]
	if (r9 === "CONNECT")
	{
		r10 = r0[Scope[1][1995]]
		r10 = r10 === 1
		ACCU = Scope[1][1976](r10)
		this["upgrade"] = true
		return 2
	}
	if (a1)
	{
		r10 = r0[Scope[1][1995]]
		r10 = r10 === 1
		ACCU = Scope[1][1976](r10)
		this["upgrade"] = true
		return 2
	}
	r10 = this["headers"]
	r10 = (r10["length"] & 1)
	r10 = r10 === 0
	ACCU = Scope[1][1976](r10)
	this["headers"] = []
	this["headersSize"] = 0
	if (this["shouldKeepAlive"])
		&& (r0[Scope[1][2006]])
	{
		ACCU = this["keepAlive"]
		if (this["keepAlive"])
		{
			r11 = this["keepAlive"]
			ACCU = Scope[1][1977]["parseKeepAliveTimeout"](r11)
		}
		else
		{
			ACCU = null
		}
		r6 = ACCU
		if (!ACCU == null)
		{
			r11 = (r6 - r0[Scope[1][2011]])
			r12 = r0[Scope[1][2010]]
			r7 = <invalid-map:6874614d[<invalid-map:6e696d](r11, r12)
			if (r7 <= 0)
			{
				r1[Scope[1][1991]] = true
				ACCU = true
			}
			else
			{
				r0[Scope[1][2008]] = r7
				ACCU = r7
			}
		}
		else
		{
			r0[Scope[1][2008]] = r0[Scope[1][2001]]
		}
	}
	else
	{
		r1[Scope[1][1991]] = true
	}
	r9 = r4["onHeaders"]
	r13 = this["resume"]
	r10 = r4
	r11 = a0
	r12 = r2
	r14 = r3
	r9 = r9(r11, r12, r13, r14)
	r5 = r9 === false
	ACCU = r4["aborted"]
	if (r4["aborted"])
	{
		ACCU = -1
	}
	else
	{
		r9 = r4["method"]
		if (r9 === "HEAD")
		ACCU = a0 < 200
			|| (a0 < 200)
		{
			ACCU = 1
		}
		else
		{
			if (r1[Scope[1][1994]])
			{
				r1[Scope[1][1994]] = false
				r9 = r0[Scope[1][2019]]
				ACCU = r9()
			}
			if (r5)
			{
				ACCU = Scope[1][2021]["ERROR"]["PAUSED"]
			}
			else
			{
				ACCU = 0
			}
		}
	}
	return ACCU
}
function func_unknown_1184056(a0)
{
	r0 = this["upgrade"]
	r1 = this["client"]
	r2 = this["socket"]
	r3 = this["headers"]
	r4 = this["statusCode"]
	ACCU = Scope[1][1976](r0)
	r7 = r1[Scope[1][2007]]
	r7 = r7 === r2
	ACCU = Scope[1][1976](r7)
	r7 = !(r2["destroyed"])
	ACCU = Scope[1][1976](r7)
	r7 = !(this["paused"])
	ACCU = Scope[1][1976](r7)
	r7 = (r3["length"] & 1)
	r7 = r7 === 0
	ACCU = Scope[1][1976](r7)
	r6 = r1[Scope[1][1999]]
	r5 = r6[r1[Scope[1][2004]]]
	ACCU = Scope[1][1976](r5)
	ACCU = r5["upgrade"]
	if (!r5["upgrade"])
	{
		r7 = r5["method"]
		ACCU = r7 === "CONNECT"
	}
	r7 = ACCU
	ACCU = Scope[1][1976](r7)
	this["statusCode"] = null
	this["statusText"] = ""
	this["shouldKeepAlive"] = null
	this["headers"] = []
	this["headersSize"] = 0
	r6 = r2[<invalid-map:68736e75]
	ACCU = r6(a0)
	r7 = r2[Scope[1][1993]]
	r6 = r7["destroy"]
	ACCU = r6()
	r2[Scope[1][1993]] = null
	r2[Scope[1][1992]] = null
	r2[Scope[1][2005]] = null
	ACCU = Scope[1][2025](r2)
	r1[Scope[1][2007]] = null
	r1[Scope[1][2020]] = null
	r6 = r1[Scope[1][1999]]
	r9 = Number(r1[Scope[1][2004]])
	Number(r1[Scope[1][2004]])++
	r10 = Number(r1[Scope[1][2004]])
	r1[Scope[1][2004]] = Number(r1[Scope[1][2004]])
	r6[r9] = null
	r6 = r1["emit"]
	r8 = "disconnect"
	r9 = r1[Scope[1][1990]]
	[0][0] = r1
	r12 = "upgrade"
	ACCU = Scope[1][1986]
	r11 = new Scope[1][1986](r12)
	r7 = r1
	ACCU = r6(r8, r9, [0], r11)
	r6 = <context>
	try
	{
		r7 = r5["onUpgrade"]
		r8 = r5
		r9 = r4
		r10 = r3
		r11 = r2
		ACCU = r7(r9, r10, r11)
	}
	catch
	{
		r7 = ACCU
		ACCU = null
		r7 = Scope[1]
		ACCU = Scope[1][1977]["destroy"](r2, Scope[49][2])
		ACCU = Scope[1]
	}
	r6 = r1[Scope[1][2019]]
	ACCU = r6()
	return undefined
}
function func_unknown_1183952(a0)
{
	r1 = this["headersSize"]
	this["headersSize"] = (r1 + a0)
	r0 = this["headersSize"]
	if (r0 >= this["headersMaxSize"])
	{
		r2 = this["socket"]
		r3 = new Scope[1][1984](Scope[1][1977]["destroy"])
		ACCU = Scope[1][1977]["destroy"](r2, r3)
	}
	return undefined
}
function func_unknown_1183498(a0)
{
	r3 = this["headers"]
	r0 = r3["length"]
	r3 = (r3["length"] & 1)
	if (r3 === 1)
	{
		r4 = this["headers"]
		r3 = r4[<invalid-map:68737570]
		ACCU = r3(a0)
		r0 = (r0 + 1)
	}
	else
	{
		r3 = this["headers"]
		r4 = (r0 - 1)
		r9 = this["headers"]
		[0, 0][0] = r9[(r0 - 1)]
		[0, 0][1] = a0
		r5 = Buffer[<invalid-map:636e6f63]([0, 0])
		r3[r4] = Buffer[<invalid-map:636e6f63]([0, 0])
		ACCU = r5
	}
	r3 = this["headers"]
	r1 = r3[(r0 - 2)]
	r3 = r1["length"]
	if (r3 === 10)
	{
		r2 = Scope[1][1977]["bufferToLowerCasedHeaderName"](r1)
		if (r2 === "keep-alive")
		{
			r4 = this["keepAlive"]
			r5 = a0["toString"]
			ACCU = (r4 + r5())
			r5 = (r4 + r5())
			this["keepAlive"] = ACCU
			ACCU = r5
		}
		else
		{
			if (r2 === "connection")
			{
				r4 = this["connection"]
				r5 = a0["toString"]
				ACCU = (r4 + r5())
				r5 = (r4 + r5())
				this["connection"] = ACCU
				ACCU = r5
			}
		}
	}
	else
	{
		r3 = r1["length"]
		if (r3 === 14)
		{
			r3 = Scope[1][1977]["bufferToLowerCasedHeaderName"](r1)
			if (r3 === "content-length")
			{
				r4 = this["contentLength"]
				r5 = a0["toString"]
				ACCU = (r4 + r5())
				r5 = (r4 + r5())
				this["contentLength"] = ACCU
				ACCU = r5
			}
		}
	}
	r3 = this["trackHeader"]
	r5 = a0["length"]
	ACCU = r3(r5)
	return undefined
}
function func_unknown_1183346(a0)
{
	r1 = this["headers"]
	r0 = r1["length"]
	if ((r1["length"] & 1))
	{
		r1 = this["headers"]
		r2 = (r0 - 1)
		r7 = this["headers"]
		[0, 0][0] = r7[(r0 - 1)]
		[0, 0][1] = a0
		r3 = Buffer[<invalid-map:636e6f63]([0, 0])
		r1[r2] = Buffer[<invalid-map:636e6f63]([0, 0])
		ACCU = r3
	}
	else
	{
		r2 = this["headers"]
		r1 = r2[<invalid-map:68737570]
		ACCU = r1(a0)
	}
	r1 = this["trackHeader"]
	r3 = a0["length"]
	ACCU = r1(r3)
	return undefined
}
function func_unknown_1183218()
{
	r0 = this["socket"]
	r1 = this["client"]
	if (r0["destroyed"])
	{
		return -1
	}
	r3 = r1[Scope[1][1999]]
	r2 = r3[r1[Scope[1][2004]]]
	if (!r3[r1[Scope[1][2004]]])
	{
		return -1
	}
	r3 = r2["onResponseStarted"]
	ACCU = r3()
	return undefined
}
function func_unknown_1183171(a0)
{
	r1 = a0["toString"]
	this["statusText"] = r1()
	return undefined
}
function func_unknown_1182958()
{
	r1 = !(this["ptr"] == null)
	ACCU = Scope[1][1976](r1)
	ACCU = Scope[1][1976](Scope[1][2029] == null)
	r1 = this["llhttp"]
	r0 = r1["llhttp_free"]
	r2 = this["ptr"]
	ACCU = r0(r2)
	this["ptr"] = null
	if (this["timeout"])
	{
		r2 = this["timeout"]
		ACCU = Scope[1][1979][<undefined](r2)
	}
	this["timeout"] = null
	this["timeoutValue"] = null
	this["timeoutType"] = null
	this["paused"] = false
	return undefined
}
function func_unknown_1182164(a0)
{
	r8 = !(this["ptr"] == null)
	ACCU = Scope[1][1976](r8)
	ACCU = Scope[1][1976](Scope[1][2029] == null)
	r8 = !(this["paused"])
	ACCU = Scope[1][1976](r8)
	r0 = this["socket"]
	r1 = this["llhttp"]
	r7 = a0["length"]
	if (r7 > Scope[1][2031])
	{
		if (Scope[1][2032])
		{
			r7 = r1["free"]
			ACCU = r7(Scope[1][2032])
		}
		r9 = (a0["length"] / 4096)
		Scope[1][2031] = (<invalid-map:6874614d["ceil"](r9) * 4096)
		r7 = r1["malloc"]
		Scope[1][2032] = r7(Scope[1][2031])
	}
	r9 = r1["memory"]
	r9 = r9["buffer"]
	ACCU = Uint8Array
	r8 = new Uint8Array(r9, Scope[1][2032], Scope[1][2031])
	r7 = r8["set"]
	ACCU = r7(a0)
	r7 = <context>
	try
	{
		r2 = undefined
		ACCU = null
		r10 = null
		r11 = <context>
		try
		{
			r12 = <context>
			try
			{
				ACCU = Scope[1][2030]
				Scope[1][2030] = a0
				Scope[1][2029] = this
				r13 = r1["llhttp_execute"]
				r15 = this["ptr"]
				r17 = a0["length"]
				r14 = r1
				ACCU = r13(r15, Scope[1][2032], r17)
				r2 = r13(r15, Scope[1][2032], r17)
			}
			catch
			{
				r13 = ACCU
				ACCU = null
				r13 = Scope[1]
				ACCU = Scope[50][2]
				throw Scope[50][2]
			}
			ACCU = -1
			r9 = -1
			r8 = -1
		}
		catch
		{
			r9 = ACCU
			r8 = 0
			r10 = null
		}
		Scope[1][2029] = null
		ACCU = Scope[1][2030]
		Scope[1][2030] = null
		ACCU = r8 === 0
		if (r8 === 0)
		{
			ACCU = r10
			throw r9
			r8 = r1["llhttp_get_error_pos"]
			r10 = this["ptr"]
			r8 = r8(r10)
			r3 = (r8 - Scope[1][2032])
			if (r2 === Scope[1][2021]["ERROR"]["PAUSED_UPGRADE"])
			{
				r8 = this["onUpgrade"]
				r10 = a0[<invalid-map:63696c73]
				r10 = r10(r3)
				ACCU = r8(r10)
			}
			else
			{
				if (r2 === Scope[1][2021]["ERROR"]["PAUSED"])
				{
					this["paused"] = true
					r8 = r0[<invalid-map:68736e75]
					r10 = a0[<invalid-map:63696c73]
					r10 = r10(r3)
					ACCU = r8(r10)
				}
				else
				{
					if (!r2 === Scope[1][2021]["ERROR"]["OK"])
					{
						r8 = r1["llhttp_get_error_reason"]
						r10 = this["ptr"]
						r4 = r8(r10)
						r5 = ""
						if (r4)
						{
							r10 = r1["memory"]
							r10 = r10["buffer"]
							ACCU = Uint8Array
							r11 = r4
							r9 = new Uint8Array(r10, r11)
							r8 = r9[<invalid-map:65646e69]
							r6 = r8(0)
							r8 = "Response does not match the HTTP/1.1 protocol ("
							r12 = r1["memory"]
							r12 = r12["buffer"]
							r13 = r4
							r14 = r6
							r10 = Buffer["from"](r12, r13, r14)
							r9 = r10["toString"]
							r8 = (r8 + r9())
							r5 = (r8 + ")")
							r11 = a0[<invalid-map:63696c73]
							r11 = r11(r3)
							ACCU = Scope[1][1988]
							r9 = r5
							throw new Scope[1][1988](r9, Scope[1][2021]["ERROR"][r2], r11)
						}
					}
				}
			}
		}
	}
	catch
	{
		r8 = ACCU
		ACCU = null
		r8 = Scope[1]
		ACCU = Scope[1][1977]["destroy"](r0, Scope[51][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_1182062()
{
	while (true)
	{
		if (this["paused"]) break
		if (!this["ptr"]) break
		r2 = this["socket"]
		r1 = r2["read"]
		r0 = r1()
		if (r1() != null) continue
		break
		r1 = this["execute"]
		ACCU = r1(r0)
	}
	return undefined
}
function func_unknown_1181790()
{
	r0 = this["socket"]
	if (!r0["destroyed"])
	{
		if (!!(this["paused"]))
		{
			r1 = !(this["ptr"] == null)
			ACCU = Scope[1][1976](r1)
			ACCU = Scope[1][1976](Scope[1][2029] == null)
			r1 = this["llhttp"]
			r0 = r1["llhttp_resume"]
			r2 = this["ptr"]
			ACCU = r0(r2)
			r1 = this["timeoutType"]
			r1 = r1 === Scope[1][2035]
			ACCU = Scope[1][1976](r1)
			if (this["timeout"])
			{
				r0 = this["timeout"]
				if (r0["refresh"])
				{
					r1 = this["timeout"]
					r0 = r1["refresh"]
					ACCU = r0()
				}
			}
			this["paused"] = false
			r0 = this["execute"]
			r3 = this["socket"]
			r2 = r3["read"]
			ACCU = r2()
			r1 = this
			if (!r2())
			{
				ACCU = Scope[1][2022]
			}
			r2 = ACCU
			ACCU = r0(r2)
			r0 = this["readMore"]
			ACCU = r0()
		}
	}
	return undefined
}
function func_unknown_1181430(a0, a1)
{
	if (!a0 === this["timeoutValue"])
	r0 = (a1 & Scope[1][2033])
	r1 = this["timeoutType"]
		|| ((r0 ^ (r1 & Scope[1][2033])))
	{
		if (this["timeout"])
		{
			r2 = this["timeout"]
			ACCU = Scope[1][1979][<undefined](r2)
			this["timeout"] = null
			ACCU = null
		}
		if (a0)
		{
			if ((a1 & Scope[1][2033]))
			{
				ACCU = WeakRef
				r5 = new WeakRef(this)
				r4 = a0
				r1 = Scope[1][1979]["setFastTimeout"](Scope[1][2038], r4, r5)
				this["timeout"] = Scope[1][1979]["setFastTimeout"](Scope[1][2038], r4, r5)
				ACCU = r1
			}
			else
			{
				ACCU = WeakRef
				r4 = new WeakRef(this)
				r3 = a0
				this["timeout"] = <undefined(Scope[1][2038], r3, r4)
				r1 = this["timeout"]
				r0 = r1["unref"]
				ACCU = r0()
			}
		}
		this["timeoutValue"] = a0
		ACCU = a0
	}
	else
	{
		if (this["timeout"])
		{
			r0 = this["timeout"]
			if (r0["refresh"])
			{
				r1 = this["timeout"]
				r0 = r1["refresh"]
				ACCU = r0()
			}
		}
	}
	this["timeoutType"] = a1
	return undefined
}
function func_unknown_1180914(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	r2 = a2[<invalid-map:6f707865]
	r6 = a0[Scope[1][2009]]
	ACCU = Number[<invalid-map:69467369](r6)
	if (Number[<invalid-map:69467369](r6))
	{
		r4 = r0[Scope[1][2009]]
		ACCU = r4 > 0
	}
	r4 = ACCU
	ACCU = Scope[1][1976](r4)
	this["llhttp"] = r2
	r5 = this["llhttp"]
	r4 = r5["llhttp_alloc"]
	this["ptr"] = r4(Scope[1][2021]["TYPE"]["RESPONSE"])
	this["client"] = r0
	this["socket"] = r1
	this["timeout"] = null
	this["timeoutValue"] = null
	this["timeoutType"] = null
	this["statusCode"] = null
	this["statusText"] = ""
	this["upgrade"] = false
	this["headers"] = []
	this["headersSize"] = 0
	this["headersMaxSize"] = r0[Scope[1][2009]]
	this["shouldKeepAlive"] = false
	this["paused"] = false
	r5 = this["resume"]
	r4 = r5["bind"]
	this["resume"] = r4(this)
	this["bytesRead"] = 0
	this["keepAlive"] = ""
	this["contentLength"] = ""
	this["connection"] = ""
	this["maxResponseSize"] = r0[Scope[1][2017]]
	return undefined
}
