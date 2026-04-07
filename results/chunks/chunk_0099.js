function func_unknown_1279242(a0)
{
	return Scope[651][2](a0)
}
async function func_unknown_1275961(a0, a1)
{
	r4 = Scope[651]
	r5 = <closure>
	r6 = this
	ACCU = null
	Scope[669][2] = null
	r5 = <context>
	try
	{
		Scope[669][2] = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = false
		}
		else
		{
			ACCU = a1
		}
		r0 = ACCU
		r6 = Scope[669]
		Scope[670][2] = null
		Scope[670][3] = null
		Scope[670][2] = Scope[669][2]["request"]
		Scope[670][3] = null
		if (Scope[670][2]["localURLsOnly"])
		{
			r8 = Scope[651][18](Scope[670][2])
			if (!(Scope[651][36](r8)))
			{
				r8 = "local URLs only"
				Scope[670][3] = Scope[651][2](r8)
			}
		}
		ACCU = Scope[651][20](Scope[670][2])
		r8 = Scope[670][2]
		r7 = Scope[651][14](Scope[670][2])
		if (r7 === "blocked")
		{
			r8 = "bad port"
			Scope[670][3] = Scope[651][2](r8)
		}
		if (Scope[670][2]["referrerPolicy"] === "")
		{
			r8 = Scope[670][2]["policyContainer"]["referrerPolicy"]
			Scope[670][2]["referrerPolicy"] = Scope[670][2]["policyContainer"]["referrerPolicy"]
			ACCU = Scope[670][2]["policyContainer"]["referrerPolicy"]
		}
		r7 = Scope[670][2][<undefined]
		if (!(Scope[670][2][<undefined] === "no-referrer"))
		{
			r7 = Scope[670][2]
			r8 = Scope[651][25](Scope[670][2])
			Scope[670][2][<undefined] = Scope[651][25](Scope[670][2])
			ACCU = r8
		}
		if (Scope[670][3] === null)
		{
			r8 = func_unknown_1276241()
			r7 = Scope[651]
			r7 = await r8
			r8 = _GeneratorGetResumeMode(Scope[651])
			if (!r8 === 0)
			{
				throw r7
			}
			Scope[670][3] = r7
		}
		if (r0)
		{
			r8 = Scope[670][3]
			r7 = Scope[651]
			return Scope[670][3]
		}
		if (!(Scope[670][3][<invalid-map:74617473] === 0))
		{
			if (!(Scope[670][3]["internalResponse"]))
			{
				ACCU = Scope[670][2]["responseTainting"]
				if (Scope[670][2]["responseTainting"] === "basic")
				{
					r8 = Scope[670][3]
					r9 = "basic"
					Scope[670][3] = Scope[651][4](Scope[670][3], r9)
				}
				else
				{
					if (Scope[670][2]["responseTainting"] === "cors")
					{
						r8 = Scope[670][3]
						r9 = "cors"
						Scope[670][3] = Scope[651][4](Scope[670][3], r9)
					}
					else
					{
						if (Scope[670][2]["responseTainting"] === "opaque")
						{
							r8 = Scope[670][3]
							r9 = "opaque"
							Scope[670][3] = Scope[651][4](Scope[670][3], r9)
						}
						else
						{
							r8 = false
							ACCU = Scope[651][46](false)
						}
					}
				}
			}
		}
		ACCU = Scope[670][3][<invalid-map:74617473] === 0
		if (Scope[670][3][<invalid-map:74617473] === 0)
		{
			ACCU = Scope[670][3]
		}
		else
		{
			ACCU = Scope[670][3]["internalResponse"]
		}
		r2 = ACCU
		r7 = r2["urlList"]
		r7 = r7["length"]
		if (r7 === 0)
		{
			r8 = r2["urlList"]
			r7 = r8[<invalid-map:68737570]
			ACCU = r7.call(r8, ...Scope[670][2]["urlList"])
		}
		if (!Scope[670][2]["timingAllowFailed"])
		{
			r8 = true
			Scope[670][3]["timingAllowPassed"] = true
			ACCU = true
		}
		if (Scope[670][3]["type"] === "opaque")
		{
			r7 = r2[<invalid-map:74617473]
			if (r7 === 206)
			{
				if (r2["rangeRequested"])
				{
					r8 = Scope[670][2]["headers"]
					r9 = "range"
					if (!(Scope[670][2]["headers"][<undefined](r9, true)))
					{
						r2 = Scope[651][2]()
						Scope[670][3] = Scope[651][2]()
					}
				}
			}
		}
		if (!(Scope[670][3][<invalid-map:74617473] === 0))
		{
			ACCU = Scope[670][2]["method"] === "HEAD"
			if (!Scope[670][2]["method"] === "HEAD")
			{
				ACCU = Scope[670][2]["method"] === "CONNECT"
				if (!Scope[670][2]["method"] === "CONNECT")
				{
					r8 = Scope[651][50]
					r9 = r2[<invalid-map:74617473]
					ACCU = Scope[651][50][<invalid-map:6c636e69](r9)
				}
			}
			if (ACCU)
			{
				r2[<undefined] = null
				r8 = true
				Scope[669][2]["controller"]["dump"] = true
				ACCU = true
			}
		}
		if (Scope[670][2]["integrity"])
		{
			r7 = Scope[670]
			Scope[671][2] = null
			Scope[671][2] = func_unknown_1277326
			if (Scope[670][2]["responseTainting"] === "opaque")
				|| (Scope[670][3][<undefined] == null)
			{
				ACCU = Scope[671][2](Scope[670][3]["error"])
				r9 = undefined
				r8 = Scope[651]
				return r9
			}
			r9 = Scope[651][33](Scope[670][3][<undefined], func_unknown_1277420, Scope[671][2])
			r8 = Scope[651]
			r8 = await r9
			r9 = _GeneratorGetResumeMode(Scope[651])
			if (!r9 === 0)
			{
				throw r8
			}
			ACCU = Scope[670]
			ACCU = r8
		}
		else
		{
			ACCU = Scope[651][79](Scope[669][2], Scope[670][3])
		}
		ACCU = Scope[669]
		r7 = undefined
		r6 = Scope[651]
		ACCU = r7
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = Scope[651]
	return r7
}
function func_unknown_1277420(a0)
{
	if (!Scope[651][11](a0, Scope[670][2]["integrity"]))
	{
		r1 = "integrity mismatch"
		ACCU = Scope[671][2](r1)
		return undefined
	}
	r1 = Scope[651][47](a0)
	Scope[670][3][<undefined] = r1[0]
	ACCU = Scope[651][79](Scope[669][2], Scope[670][3])
	return undefined
}
function func_unknown_1277326(a0)
{
	r2 = Scope[651][2](a0)
	return Scope[651][79](Scope[669][2], r2)
}
function func_unknown_1276241()
{
	r2 = <closure>
	r3 = this
	r1 = ACCU
	r2 = <context>
	try
	{
		r0 = Scope[651][18](Scope[670][2])
		if (Scope[651][29](r0, Scope[670][2]["url"]))
			&& (Scope[670][2]["responseTainting"] === "basic")
		r3 = r0["protocol"]
			|| (r3 === "data:")
			|| (Scope[670][2]["mode"] === "navigate")
		r3 = Scope[670][2]["mode"]
		ACCU = Scope[670][2]["mode"] === "websocket"
			|| (Scope[670][2]["mode"] === "websocket")
		{
			Scope[670][2]["responseTainting"] = "basic"
			r4 = Scope[651][77](Scope[669][2])
			r3 = r1
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r1)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		else
		{
			ACCU = Scope[670][2]["mode"] === "same-origin"
			if (Scope[670][2]["mode"] === "same-origin")
			{
				r4 = "request mode cannot be \"same-origin\""
				ACCU = Scope[651][2](r4)
			}
			else
			{
				if (Scope[670][2]["mode"] === "no-cors")
				{
					r3 = Scope[670][2]["redirect"]
					if (!Scope[670][2]["redirect"] === "follow")
					{
						r3 = Scope[651][2]
						r4 = "redirect mode cannot be \"follow\" for \"no-cors\" request"
						ACCU = Scope[651][2](r4)
					}
					else
					{
						Scope[670][2]["responseTainting"] = "opaque"
						r4 = Scope[651][77](Scope[669][2])
						r3 = r1
						r3 = await r4
						r4 = _GeneratorGetResumeMode(r1)
						if (!r4 === 0)
						{
							throw r3
						}
						ACCU = r3
					}
				}
				else
				{
					r3 = Scope[651][37]
					r4 = Scope[651][18](Scope[670][2])
					if (Scope[651][37](r4))
					{
						Scope[670][2]["responseTainting"] = "cors"
						r4 = Scope[651][80](Scope[669][2])
						r3 = r1
						r3 = await r4
						r4 = _GeneratorGetResumeMode(r1)
						if (!r4 === 0)
						{
							throw r3
						}
						ACCU = r3
					}
					else
					{
						r4 = "URL scheme must be a HTTP(S) scheme"
						ACCU = Scope[651][2](r4)
					}
				}
			}
		}
		r4 = ACCU
		r3 = r1
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r1
	return r4
}
function func_unknown_1274727(a0)
{
	r0 = a0["request"]
	r1 = a0["processRequestBodyChunkLength"]
	r2 = a0["processRequestEndOfBody"]
	r3 = a0["processResponse"]
	r4 = a0["processResponseEndOfBody"]
	r5 = a0["processResponseConsumeBody"]
	ACCU = a0["useParallelQueue"]
	r15 = a0
	if (a0["useParallelQueue"] == undefined)
	{
		ACCU = false
	}
	r6 = ACCU
	ACCU = r15["dispatcher"]
	if (r15["dispatcher"] == undefined)
	{
		ACCU = Scope[651][64]()
	}
	r7 = ACCU
	r15 = Scope[651]
	Scope[672][2] = null
	ACCU = Scope[651][46](r7)
	r11 = null
	r12 = false
	if (!(r0["client"] == null))
	{
		r16 = r0["client"]
		r11 = r16["globalObject"]
		r16 = r0["client"]
		r12 = r16["crossOriginIsolatedCapability"]
	}
	r13 = Scope[651][26](r12)
	{"startTime": <uninitialized_value}["startTime"] = r13
	r14 = Scope[651][21]({"startTime": <uninitialized_value})
	ACCU = Scope[651][70]
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["controller"] = new Scope[651][70](r7)
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["request"] = r0
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["timingInfo"] = r14
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["processRequestBodyChunkLength"] = r1
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["processRequestEndOfBody"] = r2
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["processResponse"] = r3
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["processResponseConsumeBody"] = r5
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["processResponseEndOfBody"] = r4
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["taskDestination"] = r11
	{"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}["crossOriginIsolatedCapability"] = r12
	Scope[672][2] = {"controller": <uninitialized_value, "request": <uninitialized_value, "timingInfo": <uninitialized_value, "processRequestBodyChunkLength": <uninitialized_value, "processRequestEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseConsumeBody": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "taskDestination": <uninitialized_value, "crossOriginIsolatedCapability": <uninitialized_value}
	ACCU = !(r0[<undefined])
	if (!!(r0[<undefined]))
	{
		r17 = r0[<undefined]
		ACCU = r17["stream"]
	}
	r17 = ACCU
	ACCU = Scope[651][46](r17)
	r16 = r0[<undefined]
	if (r16 === "client")
	{
		r8 = r0["client"]
		ACCU = r0["client"] == null
		r16 = r0
		if (r0["client"] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r8["globalObject"]
		}
		r9 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r9["constructor"]
		}
		r10 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r10["name"]
		}
		r17 = ACCU
		ACCU = r17 === <undefined
		if (r17 === <undefined)
		{
			ACCU = r0["client"]
		}
		else
		{
			ACCU = "no-window"
		}
		r17 = ACCU
		r16[<undefined] = ACCU
		ACCU = r17
	}
	r16 = r0[<undefined]
	if (r16 === "client")
	{
		r17 = r0["client"]
		ACCU = r17[<undefined]
		r17 = r17[<undefined]
		r0[<undefined] = ACCU
		ACCU = r17
	}
	r16 = r0["policyContainer"]
	if (r16 === "client")
	{
		if (!r0["client"] == null)
		{
			r18 = r0["client"]
			r18 = r18["policyContainer"]
			r17 = Scope[651][13](r18)
			r0["policyContainer"] = Scope[651][13](r18)
			ACCU = r17
		}
		else
		{
			r17 = Scope[651][12]()
			r0["policyContainer"] = Scope[651][12]()
			ACCU = r17
		}
	}
	r17 = r0["headersList"]
	r16 = r17[<undefined]
	r18 = "accept"
	if (!r16(r18, true))
	{
		r17 = r0["headersList"]
		r16 = r17[<undefined]
		r18 = "accept"
		r19 = "*/*"
		ACCU = r16(r18, r19, true)
	}
	r17 = r0["headersList"]
	r16 = r17[<undefined]
	r18 = "accept-language"
	if (!r16(r18, true))
	{
		r17 = r0["headersList"]
		r16 = r17[<undefined]
		r18 = "accept-language"
		r19 = "*"
		ACCU = r16(r18, r19, true)
	}
	ACCU = r0["priority"]
	r18 = r0["destination"]
	ACCU = Scope[651][53]["has"](r18)
	r17 = Scope[651][76](Scope[672][2])
	r16 = r17[<invalid-map:63746163]
	ACCU = r16(func_unknown_1275895)
	return Scope[672][2]["controller"]
}
function func_unknown_1275895(a0)
{
	ACCU = Scope[672][2]["controller"]["terminate"](a0)
	return undefined
}
function func_unknown_1274371(a0, a1, a2, a3)
{
	if (a0)
	{
		r3 = a0["reject"]
		ACCU = r3(a3)
	}
	if (!(a1[<undefined] == null))
	{
		r0 = a1[<undefined]
		ACCU = a1[<undefined] == null
		if (a1[<undefined] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["stream"]
		}
		r4 = ACCU
		if (Scope[651][59](r4))
		{
			r5 = a1[<undefined]
			r5 = r5["stream"]
			r4 = r5["cancel"]
			r4 = r4(a3)
			r3 = r4[<invalid-map:63746163]
			ACCU = r3(func_unknown_1274500)
		}
	}
	if (a2 == null)
	{
		return undefined
	}
	r2 = a2[Scope[651][44]]
	if (!(r2[<undefined] == null))
	{
		r1 = r2[<undefined]
		ACCU = r2[<undefined] == null
		if (r2[<undefined] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r1["stream"]
		}
		r4 = ACCU
		if (Scope[651][59](r4))
		{
			r5 = r2[<undefined]
			r5 = r5["stream"]
			r4 = r5["cancel"]
			r4 = r4(a3)
			r3 = r4[<invalid-map:63746163]
			ACCU = r3(func_unknown_1274667)
		}
	}
	return undefined
}
function func_unknown_1274667(a0)
{
	r0 = a0["code"]
	if (!r0 === "ERR_INVALID_STATE")
	{
		throw a0
	}
	return undefined
}
function func_unknown_1274500(a0)
{
	r0 = a0["code"]
	if (!r0 === "ERR_INVALID_STATE")
	{
		throw a0
	}
	return undefined
}
function func_unknown_1274026(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "other"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r6 = r0["type"]
	if (r6 === "error")
		&& (r0["aborted"])
	r2 = r0["urlList"]
		|| (r0["urlList"] == null)
		|| (!r2["length"])
	{
		return undefined
	}
	r6 = r0["urlList"]
	r3 = r6[0]
	r4 = r0["timingInfo"]
	r5 = r0["cacheState"]
	if (Scope[651][37](r3))
	{
		if (!(r4 === null))
		{
			if (!r0["timingAllowPassed"])
			{
				{"startTime": <uninitialized_value}["startTime"] = r4["startTime"]
				r4 = Scope[651][21]({"startTime": <uninitialized_value})
				r5 = ""
			}
			r4["endTime"] = Scope[651][26]()
			r0["timingInfo"] = r4
			r8 = r3[<invalid-map:66657268]
			r7 = r4
			r9 = r1
			r11 = r5
			ACCU = Scope[651][73](r7, r8, r9, globalThis, r11)
		}
	}
	return undefined
}
function func_unknown_1273157(a0, a1)
{
	r2 = unmapped(a0)
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r5 = Scope[651]
	Scope[673][2] = null
	Scope[673][3] = null
	Scope[673][4] = null
	Scope[673][5] = null
	Scope[673][6] = null
	Scope[673][7] = null
	r10 = "globalThis.fetch"
	r8 = r2
	ACCU = Scope[651][65]["argumentLengthCheck"](r8, 1, r10)
	Scope[673][2] = Scope[651][27]()
	ACCU = undefined
	Scope[673][3] = undefined
	r6 = <context>
	try
	{
		ACCU = Scope[651][8]
		r8 = r0
		r9 = r1
		ACCU = new Scope[651][8](r8, r9)
		Scope[673][3] = new Scope[651][8](r8, r9)
	}
	catch
	{
		r7 = ACCU
		ACCU = null
		r7 = Scope[673]
		ACCU = Scope[673][2]["reject"](Scope[674][2])
		return Scope[673][2]["promise"]
	}
	Scope[673][4] = Scope[673][3][Scope[651][44]]
	if (Scope[673][3]["signal"]["aborted"])
	{
		ACCU = Scope[651][74](Scope[673][2], Scope[673][4], null, Scope[673][3]["signal"][<invalid-map:73616572])
		return Scope[673][2]["promise"]
	}
	ACCU = Scope[673][4]["client"]["globalObject"] == null
	if (Scope[673][4]["client"]["globalObject"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[673][4]["client"]["globalObject"]["constructor"]
	}
	r3 = ACCU
	ACCU = ACCU == null
	if (ACCU == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r3["name"]
	}
	r6 = ACCU
	if (r6 === "ServiceWorkerGlobalScope")
	{
		r7 = "none"
		Scope[673][4]["serviceWorkers"] = "none"
		ACCU = r7
	}
	Scope[673][5] = null
	Scope[673][6] = false
	Scope[673][7] = null
	ACCU = Scope[651][57](Scope[673][3]["signal"], func_unknown_1273584)
	{"request": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "dispatcher": <uninitialized_value}["request"] = Scope[673][4]
	{"request": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "dispatcher": <uninitialized_value}["processResponseEndOfBody"] = Scope[651][71]
	{"request": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "dispatcher": <uninitialized_value}["processResponse"] = func_unknown_1273763
	{"request": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "dispatcher": <uninitialized_value}["dispatcher"] = Scope[673][3][Scope[651][45]]
	Scope[673][7] = Scope[651][75]({"request": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value, "processResponse": <uninitialized_value, "dispatcher": <uninitialized_value})
	return Scope[673][2]["promise"]
}
function func_unknown_1273763(a0)
{
	if (!Scope[673][6])
	{
		if (a0["aborted"])
		{
			ACCU = Scope[651][74](Scope[673][2], Scope[673][4], Scope[673][5], Scope[673][7]["serializedAbortReason"])
			return undefined
		}
		r0 = a0["type"]
		if (r0 === "error")
		{
			r3 = "fetch failed"
			{"cause": <uninitialized_value}["cause"] = a0["error"]
			ACCU = TypeError
			r2 = new TypeError(r3, {"cause": <uninitialized_value})
			ACCU = Scope[673][2]["reject"](r2)
			return undefined
		}
		r3 = "immutable"
		r1 = Scope[651][6](a0, r3)
		ACCU = WeakRef
		r0 = new WeakRef(r1)
		ACCU = Scope[673][5]
		Scope[673][5] = r0
		r2 = Scope[673][5][<invalid-map:65726564]()
		ACCU = Scope[673][2]["resolve"](r2)
		Scope[673][2] = null
	}
	return undefined
}
function func_unknown_1273584()
{
	ACCU = Scope[673][6]
	Scope[673][6] = true
	r2 = !(Scope[673][7] == null)
	ACCU = Scope[651][46](r2)
	ACCU = Scope[673][7]["abort"](Scope[673][3]["signal"][<invalid-map:73616572])
	ACCU = Scope[673][5] == null
	if (Scope[673][5] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[673][5][<invalid-map:65726564]()
	}
	r0 = ACCU
	r4 = r0
	ACCU = Scope[651][74](Scope[673][2], Scope[673][4], r4, Scope[673][3]["signal"][<invalid-map:73616572])
	return undefined
}
function func_unknown_1273128(a0)
{
	r2 = <undefined
	ACCU = Scope[651][72](a0, r2)
	return undefined
}
function func_unknown_1259827()
{
	r9 = Scope[1]
	Scope[675][2] = null
	Scope[675][3] = null
	Scope[675][4] = null
	Scope[675][5] = null
	Scope[675][6] = null
	Scope[675][7] = null
	Scope[675][8] = null
	Scope[675][9] = null
	Scope[675][10] = null
	Scope[675][11] = null
	Scope[675][12] = null
	Scope[675][13] = null
	Scope[675][14] = null
	Scope[675][15] = null
	Scope[675][16] = null
	Scope[675][17] = null
	Scope[675][18] = null
	Scope[675][19] = null
	Scope[675][20] = null
	Scope[675][21] = null
	Scope[675][22] = null
	Scope[675][23] = null
	Scope[675][24] = null
	Scope[675][25] = null
	Scope[675][26] = null
	Scope[675][27] = null
	Scope[675][28] = null
	Scope[675][29] = null
	Scope[675][30] = null
	Scope[675][31] = null
	Scope[675][32] = null
	Scope[675][33] = null
	Scope[675][34] = null
	Scope[675][35] = null
	Scope[675][36] = func_unknown_1260688
	Scope[675][37] = null
	Scope[675][38] = null
	Scope[675][39] = func_unknown_1267979
	Scope[675][40] = func_unknown_1269319
	Scope[675][41] = func_unknown_1269406
	if (Scope[1][2376])
	{
		return Scope[1][2375]
	}
	Scope[1][2376] = 1
	r10 = Scope[1][1975]()
	Scope[675][2] = r10["extractBody"]
	r0 = r10["mixinBody"]
	Scope[675][3] = r10["cloneBody"]
	Scope[675][4] = r10["bodyUnusable"]
	r10 = Scope[1][2368]()
	Scope[675][5] = r10[<undefined]
	Scope[675][6] = r10[<invalid-map:6c6c6966]
	Scope[675][7] = r10["HeadersList"]
	Scope[675][8] = r10["setHeadersGuard"]
	Scope[675][9] = r10["getHeadersGuard"]
	Scope[675][10] = r10["setHeadersList"]
	Scope[675][11] = r10["getHeadersList"]
	r10 = Scope[1][2374]()
	r10 = r10()
	r1 = r10["FinalizationRegistry"]
	Scope[675][12] = Scope[1][1876]
	Scope[675][13] = Scope[1][37]
	r10 = Scope[1][1960]()
	Scope[675][14] = r10["isValidHTTPToken"]
	Scope[675][15] = r10["sameOrigin"]
	Scope[675][16] = r10["environmentSettingsObject"]
	r10 = Scope[1][1948]()
	Scope[675][17] = r10["forbiddenMethodsSet"]
	Scope[675][18] = r10["corsSafeListedMethodsSet"]
	r2 = r10["referrerPolicy"]
	r3 = r10["requestRedirect"]
	r4 = r10["requestMode"]
	r5 = r10["requestCredentials"]
	r6 = r10["requestCache"]
	r7 = r10["requestDuplex"]
	Scope[675][19] = Scope[675][12]["normalizedMethodRecordsBase"]
	Scope[675][20] = Scope[675][12]["normalizedMethodRecords"]
	r10 = Scope[1][1963]()
	Scope[675][21] = r10["kHeaders"]
	Scope[675][22] = r10["kSignal"]
	Scope[675][23] = r10["kState"]
	Scope[675][24] = r10["kDispatcher"]
	r10 = Scope[1][1957]()
	Scope[675][25] = r10["webidl"]
	r10 = Scope[1][1954]()
	Scope[675][26] = r10["URLSerializer"]
	Scope[675][27] = Scope[1][1841]["kConstruct"]
	Scope[675][28] = Scope[1][40]
	Scope[675][29] = Scope[1][46]["getMaxListeners"]
	Scope[675][30] = Scope[1][46]["setMaxListeners"]
	Scope[675][31] = Scope[1][46]["getEventListeners"]
	Scope[675][32] = Scope[1][46]["defaultMaxListeners"]
	r11 = "abortController"
	Scope[675][33] = Symbol(r11)
	ACCU = r1
	Scope[675][34] = new r1(func_unknown_1260605)
	Scope[675][35] = new WeakMap(r0)
	Scope[675][37] = false
	r10 = Scope[675]
	Scope[676][2] = null
	r12 = <ClassBoilerplate
	r34 = ToName(Scope[675][13]["inspect"]["custom"])
	ACCU = DefineClass(r12, func_unknown_1261015, null, func_unknown_1265903, func_unknown_1265956, func_unknown_1266013, func_unknown_1266067, func_unknown_1266130, func_unknown_1266286, func_unknown_1266348, func_unknown_1266407, func_unknown_1266446, func_unknown_1266503, func_unknown_1266564, func_unknown_1266626, func_unknown_1266697, func_unknown_1266776, func_unknown_1266843, func_unknown_1266890, func_unknown_1266971, func_unknown_1267063, func_unknown_1267106, r34, func_unknown_1267468)
	Scope[676][2] = func_unknown_1261015
	Scope[675][38] = Scope[675]
	ACCU = r0(Scope[675][38])
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["method"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["url"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["headers"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["redirect"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["clone"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["signal"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["duplex"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["destination"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}[<undefined] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["bodyUsed"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["isHistoryNavigation"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["isReloadNavigation"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["keepalive"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["integrity"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["cache"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["credentials"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["attribute"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["referrerPolicy"] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}[<undefined] = Scope[675][12]["kEnumerableProperty"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}["mode"] = Scope[675][12]["kEnumerableProperty"]
	r14 = ToName(Symbol[<invalid-map:74536f74])
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value}[r14] = {"value": <undefined, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](Scope[675][38]["prototype"], {"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "redirect": <uninitialized_value, "clone": <uninitialized_value, "signal": <uninitialized_value, "duplex": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "bodyUsed": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "keepalive": <uninitialized_value, "integrity": <uninitialized_value, "cache": <uninitialized_value, "credentials": <uninitialized_value, "attribute": <uninitialized_value, "referrerPolicy": <uninitialized_value, <undefined: <uninitialized_value, "mode": <uninitialized_value})
	Scope[675][25]["converters"][<undefined] = Scope[675][25]["interfaceConverter"](Scope[675][38])
	Scope[675][25]["converters"]["RequestInfo"] = func_unknown_1269916
	Scope[675][25]["converters"][<undefined] = Scope[675][25]["interfaceConverter"](<undefined)
	{"key": "method", "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["ByteString"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0] = {"key": "method", "converter": <uninitialized_value}
	{"key": "headers", "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["HeadersInit"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][1] = {"key": "headers", "converter": <uninitialized_value}
	{"key": <undefined, "converter": <uninitialized_value}["converter"] = Scope[675][25]["nullableConverter"](Scope[675][25]["converters"]["BodyInit"])
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][2] = {"key": <undefined, "converter": <uninitialized_value}
	{"key": <undefined, "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["USVString"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][3] = {"key": <undefined, "converter": <uninitialized_value}
	{"key": "referrerPolicy", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	{"key": "referrerPolicy", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["allowedValues"] = r2
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][4] = {"key": "referrerPolicy", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}
	{"key": "mode", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	{"key": "mode", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["allowedValues"] = r4
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][5] = {"key": "mode", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}
	{"key": "credentials", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	{"key": "credentials", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["allowedValues"] = r5
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][6] = {"key": "credentials", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}
	{"key": "cache", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	{"key": "cache", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["allowedValues"] = r6
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][7] = {"key": "cache", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}
	{"key": "redirect", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	{"key": "redirect", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["allowedValues"] = r3
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][8] = {"key": "redirect", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}
	{"key": "integrity", "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][9] = {"key": "integrity", "converter": <uninitialized_value}
	{"key": "keepalive", "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["boolean"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][10] = {"key": "keepalive", "converter": <uninitialized_value}
	{"key": "signal", "converter": <uninitialized_value}["converter"] = Scope[675][25]["nullableConverter"](func_unknown_1270853)
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][11] = {"key": "signal", "converter": <uninitialized_value}
	{"key": <undefined, "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"][<invalid-map:796e61]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][12] = {"key": <undefined, "converter": <uninitialized_value}
	{"key": "duplex", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["converter"] = Scope[675][25]["converters"]["DOMString"]
	{"key": "duplex", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}["allowedValues"] = r7
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][13] = {"key": "duplex", "converter": <uninitialized_value, "allowedValues": <uninitialized_value}
	{"key": "dispatcher", "converter": <uninitialized_value}["converter"] = Scope[675][25]["converters"][<invalid-map:796e61]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][14] = {"key": "dispatcher", "converter": <uninitialized_value}
	Scope[675][25]["converters"]["RequestInit"] = Scope[675][25]["dictionaryConverter"]([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
	{<undefined: <uninitialized_value, "makeRequest": <uninitialized_value, "fromInnerRequest": <uninitialized_value, "cloneRequest": <uninitialized_value}[<undefined] = Scope[675][38]
	{<undefined: <uninitialized_value, "makeRequest": <uninitialized_value, "fromInnerRequest": <uninitialized_value, "cloneRequest": <uninitialized_value}["makeRequest"] = Scope[675][39]
	{<undefined: <uninitialized_value, "makeRequest": <uninitialized_value, "fromInnerRequest": <uninitialized_value, "cloneRequest": <uninitialized_value}["fromInnerRequest"] = Scope[675][41]
	{<undefined: <uninitialized_value, "makeRequest": <uninitialized_value, "fromInnerRequest": <uninitialized_value, "cloneRequest": <uninitialized_value}["cloneRequest"] = Scope[675][40]
	Scope[1][2375] = {<undefined: <uninitialized_value, "makeRequest": <uninitialized_value, "fromInnerRequest": <uninitialized_value, "cloneRequest": <uninitialized_value}
	return Scope[1][2375]
}
