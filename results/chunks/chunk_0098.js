function func_unknown_1289273(a0, a1, a2)
{
	if (!a0 === 101)
	{
		return undefined
	}
	r0 = new Scope[651][7](r0)
	r1 = 0
	while (true)
	{
		if (!r1 < a1["length"]) break
		r2 = r0[<undefined]
		r5 = a1[r1]
		r4 = Scope[651][60](r5)
		r6 = a1[(r1 + 1)]
		r5 = r6["toString"]
		r7 = "latin1"
		r5 = r5(r7)
		r3 = r0
		ACCU = r2(r4, r5, true)
		r1 = (r1 + 2)
	}
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, "socket": <uninitialized_value}[<invalid-map:74617473] = a0
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, "socket": <uninitialized_value}["statusText"] = Scope[651][66][a0]
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, "socket": <uninitialized_value}["headersList"] = r0
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, "socket": <uninitialized_value}["socket"] = a2
	ACCU = Scope[663][3]({<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, "socket": <uninitialized_value})
	return true
}
function func_unknown_1289126(a0)
{
	if (this["abort"])
	{
		r3 = "terminated"
		r4 = this["abort"]
		ACCU = Scope[652][2]["controller"]["off"](r3, r4)
	}
	r0 = this[<undefined]
	if (!this[<undefined] == null)
	{
		r1 = r0["destroy"]
		ACCU = r1(a0)
	}
	ACCU = Scope[652][2]["controller"]["terminate"](a0)
	ACCU = Scope[663][2](a0)
	return undefined
}
function func_unknown_1288940()
{
	if (this["abort"])
	{
		r2 = "terminated"
		r3 = this["abort"]
		ACCU = Scope[652][2]["controller"]["off"](r2, r3)
	}
	if (Scope[652][2]["controller"]["onAborted"])
	{
		r2 = "terminated"
		ACCU = Scope[652][2]["controller"]["off"](r2, Scope[652][2]["controller"]["onAborted"])
	}
	Scope[652][2]["controller"]["ended"] = true
	r1 = this[<undefined]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(null)
	return undefined
}
function func_unknown_1288824(a0)
{
	if (Scope[652][2]["controller"]["dump"])
	{
		return undefined
	}
	r0 = a0
	Scope[653][4]["encodedBodySize"] = (Scope[653][4]["encodedBodySize"] + a0["byteLength"])
	r2 = this[<undefined]
	r1 = r2[<invalid-map:68737570]
	return r1(a0)
}
function func_unknown_1287747(a0, a1, a2, a3)
{
	r10 = Scope[663]
	Scope[664][2] = this
	if (a0 < 200)
	{
		return undefined
	}
	r0 = []
	r1 = ""
	r2 = new Scope[651][7](r0)
	r9 = 0
	while (true)
	{
		if (!r9 < a1["length"]) break
		r11 = r2[<undefined]
		r14 = a1[r9]
		r13 = Scope[651][60](r14)
		r15 = a1[(r9 + 1)]
		r14 = r15["toString"]
		r16 = "latin1"
		r14 = r14(r16)
		r12 = r2
		ACCU = r11(r13, r14, true)
		r9 = (r9 + 2)
	}
	r11 = r2["get"]
	r13 = "content-encoding"
	r3 = r11(r13, true)
	if (r11(r13, true))
	{
		r13 = r3[<invalid-map:6f4c6f74]
		r13 = r13()
		r12 = r13[<invalid-map:696c7073]
		r14 = ","
		r12 = r12(r14)
		r11 = r12[<invalid-map:70616d]
		r0 = r11(func_unknown_1287973)
	}
	r11 = r2["get"]
	r13 = <undefined
	r1 = r11(r13, true)
	{"read": <uninitialized_value}["read"] = a2
	ACCU = Scope[651][54]
	Scope[664][2][<undefined] = new Scope[651][54]({"read": <uninitialized_value})
	r4 = []
	ACCU = r1
	if (r1)
	{
		ACCU = Scope[653][2]["redirect"] === "follow"
		if (Scope[653][2]["redirect"] === "follow")
		{
			ACCU = Scope[651][49]["has"](a0)
		}
	}
	r5 = ACCU
	r11 = r0["length"]
	if (!r11 === 0)
	{
		if (!Scope[653][2]["method"] === "HEAD")
		{
			if (!Scope[653][2]["method"] === "CONNECT")
			{
				if (!Scope[651][50][<invalid-map:6c636e69](a0))
				{
					if (!r5)
					{
						r7 = (r0["length"] - 1)
						while (true)
						{
							if (!r7 >= 0) break
							r8 = r0[r7]
							if (r8 === "x-gzip")
								|| (r8 === "gzip")
							{
								r11 = r4[<invalid-map:68737570]
								{"flush": <uninitialized_value, "finishFlush": <uninitialized_value}["flush"] = Scope[651][10]["constants"]["Z_SYNC_FLUSH"]
								{"flush": <uninitialized_value, "finishFlush": <uninitialized_value}["finishFlush"] = Scope[651][10]["constants"]["Z_SYNC_FLUSH"]
								r13 = Scope[651][10]["createGunzip"]({"flush": <uninitialized_value, "finishFlush": <uninitialized_value})
								ACCU = r11(r13)
								continue
							}
							if (r8 === "deflate")
							{
								r11 = r4[<invalid-map:68737570]
								{"flush": <uninitialized_value, "finishFlush": <uninitialized_value}["flush"] = Scope[651][10]["constants"]["Z_SYNC_FLUSH"]
								{"flush": <uninitialized_value, "finishFlush": <uninitialized_value}["finishFlush"] = Scope[651][10]["constants"]["Z_SYNC_FLUSH"]
								r13 = Scope[651][42]({"flush": <uninitialized_value, "finishFlush": <uninitialized_value})
								ACCU = r11(r13)
								continue
							}
							if (r8 === "br")
							{
								r11 = r4[<invalid-map:68737570]
								{"flush": <uninitialized_value, "finishFlush": <uninitialized_value}["flush"] = Scope[651][10]["constants"]["BROTLI_OPERATION_FLUSH"]
								{"flush": <uninitialized_value, "finishFlush": <uninitialized_value}["finishFlush"] = Scope[651][10]["constants"]["BROTLI_OPERATION_FLUSH"]
								r13 = Scope[651][10]["createBrotliDecompress"]({"flush": <uninitialized_value, "finishFlush": <uninitialized_value})
								ACCU = r11(r13)
								continue
							}
							r4["length"] = 0
							break
							r7--
							r7 = r7
						}
					}
				}
			}
		}
	}
	r6 = Scope[664][2]["onError"]["bind"](Scope[664][2])
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, <undefined: <uninitialized_value}[<invalid-map:74617473] = a0
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, <undefined: <uninitialized_value}["statusText"] = a3
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, <undefined: <uninitialized_value}["headersList"] = r2
	ACCU = r4["length"]
	if (r4["length"])
	{
		r15 = undefined
		[0][0] = Scope[664][2][<undefined]
		r17 = 1
		r19 = GetIterator(r4)
		r18 = r19["next"]
		while (true)
		{
			r20 = r18()
			if (r20["done"]) break
			r16[r17] = r20["value"]
			r17++
			r17 = r17
		}
		[0][r17] = func_unknown_1288744
		r14 = reflect_apply(Scope[651][55], r15, [0])
		r13 = r14["on"]
		r15 = "error"
		ACCU = r13(r15, r6)
	}
	else
	{
		r15 = "error"
		ACCU = Scope[664][2][<undefined]["on"](r15, r6)
	}
	{<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = ACCU
	ACCU = Scope[663][3]({<invalid-map:74617473: <uninitialized_value, "statusText": <uninitialized_value, "headersList": <uninitialized_value, <undefined: <uninitialized_value})
	return true
}
function func_unknown_1288744(a0)
{
	if (a0)
	{
		ACCU = Scope[664][2]["onError"](a0)
	}
	return undefined
}
function func_unknown_1287973(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_1287666()
{
	Scope[653][4]["finalNetworkResponseStartTime"] = Scope[651][26](Scope[652][2]["crossOriginIsolatedCapability"])
	return undefined
}
function func_unknown_1287311(a0)
{
	r3 = undefined
	Scope[653][4]["finalConnectionTimingInfo"] = Scope[651][39](r3, Scope[653][4]["postRedirectStartTime"], Scope[652][2]["crossOriginIsolatedCapability"])
	if (Scope[652][2]["controller"]["connection"]["destroyed"])
	{
		r3 = "The operation was aborted."
		r4 = "AbortError"
		ACCU = <undefined
		r2 = new <undefined(r3, r4)
		ACCU = a0(r2)
	}
	else
	{
		r3 = "terminated"
		ACCU = Scope[652][2]["controller"]["on"](r3, a0)
		Scope[652][2]["controller"]["connection"]["abort"] = a0
		this["abort"] = a0
		ACCU = a0
	}
	Scope[653][4]["finalNetworkRequestStartTime"] = Scope[651][26](Scope[652][2]["crossOriginIsolatedCapability"])
	return undefined
}
function func_unknown_1286713(a0)
{
	if (Scope[651][31](Scope[652][2]))
	{
		Scope[653][3]["aborted"] = true
		if (Scope[651][59](Scope[653][7]))
		{
			ACCU = Scope[652][2]["controller"]["controller"]["error"](Scope[652][2]["controller"]["serializedAbortReason"])
		}
	}
	else
	{
		if (Scope[651][59](Scope[653][7]))
		{
			r3 = "terminated"
			ACCU = Scope[651][32](a0)
			if (Scope[651][32](a0))
			{
				ACCU = a0
			}
			else
			{
				ACCU = undefined
			}
			{"cause": <uninitialized_value}["cause"] = ACCU
			ACCU = TypeError
			r2 = new TypeError(r3, {"cause": <uninitialized_value})
			ACCU = Scope[652][2]["controller"]["controller"]["error"](r2)
		}
	}
	ACCU = Scope[652][2]["controller"]["connection"]["destroy"]()
	return undefined
}
async function func_unknown_1282368(a0, a1, a2)
{
	r12 = <closure>
	r13 = this
	r3 = ACCU
	r12 = <context>
	try
	{
		r0 = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = false
		}
		else
		{
			ACCU = a1
		}
		r1 = ACCU
		ACCU = a2
		if (a2 == undefined)
		{
			ACCU = false
		}
		else
		{
			ACCU = a2
		}
		r2 = ACCU
		r4 = r0["request"]
		r5 = null
		r6 = null
		r7 = null
		r13 = r4[<undefined]
		if (r13 === "no-window")
		r13 = r4["redirect"]
			&& (r13 === "error")
		{
			r5 = r0
			r6 = r4
			ACCU = r6
		}
		else
		{
			r6 = Scope[651][9](r4)
			r5 = { ...r0 }
			r5["request"] = r6
			ACCU = r6
		}
		r13 = r4["credentials"]
		ACCU = r13 === "include"
		if (!r13 === "include")
		{
			r13 = r4["credentials"]
			ACCU = r13 === "same-origin"
			if (r13 === "same-origin")
			{
				r13 = r4["responseTainting"]
				ACCU = r13 === "basic"
			}
		}
		r8 = ACCU
		ACCU = r6[<undefined]
		if (r6[<undefined])
		{
			r13 = r6[<undefined]
			ACCU = r13["length"]
		}
		else
		{
			ACCU = null
		}
		r9 = ACCU
		r10 = null
		if (r6[<undefined] == null)
		{
			r15 = r6["method"]
			if (["POST", "PUT"][<invalid-map:6c636e69](r15))
			{
				r10 = "0"
			}
		}
		if (!(r9 == null))
		{
			r14 = String(r9)
			r10 = Scope[651][35](r14)
		}
		if (!(r10 == null))
		{
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "content-length"
			r16 = r10
			ACCU = r13(r15, r16, true)
		}
		if (!(r9 == null))
		{
			ACCU = r6["keepalive"]
		}
		r13 = r6[<undefined]
		if (r13 instanceof <undefined)
		{
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "referer"
			r17 = r6[<undefined]
			r17 = r17[<invalid-map:66657268]
			r16 = Scope[651][35](r17)
			ACCU = r13(r15, r16, true)
		}
		ACCU = Scope[651][16](r6)
		ACCU = Scope[651][22](r6)
		r14 = r6["headersList"]
		r13 = r14[<undefined]
		r15 = "user-agent"
		if (!r13(r15, true))
		{
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "user-agent"
			ACCU = r13(r15, Scope[651][68])
		}
		r13 = r6["cache"]
		if (r13 === "default")
		{
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "if-modified-since"
			ACCU = r13(r15, true)
			if (!r13(r15, true))
			{
				r14 = r6["headersList"]
				r13 = r14[<undefined]
				r15 = "if-none-match"
				ACCU = r13(r15, true)
				if (!r13(r15, true))
				{
					r14 = r6["headersList"]
					r13 = r14[<undefined]
					r15 = "if-unmodified-since"
					if (!r13(r15, true))
					{
						r14 = r6["headersList"]
						r13 = r14[<undefined]
						r15 = "if-match"
						if (!r13(r15, true))
						{
							r14 = r6["headersList"]
							r13 = r14[<undefined]
							r15 = "if-range"
							ACCU = r13(r15, true)
						}
					}
				}
			}
			if (ACCU)
			{
				r14 = "no-store"
				r6["cache"] = "no-store"
				ACCU = r14
			}
		}
		r13 = r6["cache"]
		if (r13 === "no-cache")
		{
			if (!(r6["preventNoCacheCacheControlHeaderModification"]))
			{
				r14 = r6["headersList"]
				r13 = r14[<undefined]
				r15 = "cache-control"
				if (!(r13(r15, true)))
				{
					r14 = r6["headersList"]
					r13 = r14[<undefined]
					r15 = "cache-control"
					r16 = "max-age=0"
					ACCU = r13(r15, r16, true)
				}
			}
		}
		r13 = r6["cache"]
		ACCU = r13 === "no-store"
		if (!r13 === "no-store")
		{
			r13 = r6["cache"]
			ACCU = r13 === "reload"
		}
		if (ACCU)
		{
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "pragma"
			if (!r13(r15, true))
			{
				r14 = r6["headersList"]
				r13 = r14[<undefined]
				r15 = "pragma"
				r16 = "no-cache"
				ACCU = r13(r15, r16, true)
			}
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "cache-control"
			if (!r13(r15, true))
			{
				r14 = r6["headersList"]
				r13 = r14[<undefined]
				r15 = "cache-control"
				r16 = "no-cache"
				ACCU = r13(r15, r16, true)
			}
		}
		r14 = r6["headersList"]
		r13 = r14[<undefined]
		r15 = "range"
		if (r13(r15, true))
		{
			r14 = r6["headersList"]
			r13 = r14[<undefined]
			r15 = "accept-encoding"
			r16 = "identity"
			ACCU = r13(r15, r16, true)
		}
		r14 = r6["headersList"]
		r13 = r14[<undefined]
		r15 = "accept-encoding"
		if (!r13(r15, true))
		{
			r14 = Scope[651][18](r6)
			if (Scope[651][38](r14))
			{
				r14 = r6["headersList"]
				r13 = r14[<undefined]
				r15 = "accept-encoding"
				r16 = "br, gzip, deflate"
				ACCU = r13(r15, r16, true)
			}
			else
			{
				r14 = r6["headersList"]
				r13 = r14[<undefined]
				r15 = "accept-encoding"
				r16 = "gzip, deflate"
				ACCU = r13(r15, r16, true)
			}
		}
		r14 = r6["headersList"]
		r13 = r14[<invalid-map:656c6564]
		r15 = "host"
		ACCU = r13(r15, true)
		r6["cache"] = "no-store"
		r13 = r6["cache"]
		if (!(r13 === "no-store"))
		{
			ACCU = r6["cache"]
		}
		if (null == null)
		{
			r13 = r6["cache"]
			if (r13 === "only-if-cached")
			{
				r14 = "only if cached"
				r14 = Scope[651][2](r14)
				r13 = r3
				return r14
			}
			r14 = r5
			r15 = r8
			r16 = r2
			r14 = Scope[651][83](r14, r15, r16)
			r13 = r3
			r13 = await r14
			r14 = _GeneratorGetResumeMode(r3)
			if (!r14 === 0)
			{
				throw r13
			}
			r11 = r13
			r15 = r6["method"]
			if (!(Scope[651][51]["has"](r15)))
			{
				r13 = r11[<invalid-map:74617473]
				if (r13 >= 200)
				{
					r13 = r11[<invalid-map:74617473]
					ACCU = r13 <= 399
				}
			}
			if (null == null)
			{
				r7 = r11
				ACCU = r7
			}
		}
		r7["urlList"] = Array.from(r6["urlList"])
		r14 = r6["headersList"]
		r13 = r14[<undefined]
		r15 = "range"
		if (r13(r15, true))
		{
			r7["rangeRequested"] = true
			ACCU = true
		}
		r7["requestIncludesCredentials"] = r8
		r13 = r7[<invalid-map:74617473]
		if (r13 === 407)
		{
			r13 = r4[<undefined]
			ACCU = r13 === "no-window"
			if (r13 === "no-window")
			{
				ACCU = Scope[651][2]()
			}
			else
			{
				ACCU = Scope[651][30](r0)
				if (Scope[651][30](r0))
				{
					ACCU = Scope[651][3](r0)
				}
				else
				{
					r14 = "proxy authentication required"
					ACCU = Scope[651][2](r14)
				}
			}
			r14 = ACCU
			r13 = r3
			return r14
		}
		r13 = r7[<invalid-map:74617473]
		if (r13 === 421)
		{
			if (!r2)
			{
				if (r4[<undefined] == null)
				r13 = r4[<undefined]
					|| (!r13["source"] == null)
				{
					if (Scope[651][30](r0))
					{
						r14 = Scope[651][3](r0)
						r13 = r3
						return r14
					}
					r14 = r0["controller"]
					r14 = r14["connection"]
					r13 = r14["destroy"]
					ACCU = r13()
					r14 = r0
					r15 = r1
					r14 = Scope[651][82](r14, r15, true)
					r13 = r3
					r13 = await r14
					r14 = _GeneratorGetResumeMode(r3)
					if (!r14 === 0)
					{
						throw r13
					}
					r7 = r13
					ACCU = r7
				}
			}
		}
		r13 = r3
		r14 = r7
		return r14
	}
	catch {}
	r14 = ACCU
	r13 = r3
	return r14
}
function func_unknown_1281053(a0, a1)
{
	r0 = a0["request"]
	ACCU = a1["internalResponse"]
	if (a1["internalResponse"])
	{
		ACCU = a1["internalResponse"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = undefined
	r2 = undefined
	r7 = <context>
	try
	{
		r10 = Scope[651][18](r0)
		r10 = r10["hash"]
		r2 = Scope[651][17](r1, r10)
		ACCU = Scope[651][17](r1, r10) == null
		if (Scope[651][17](r1, r10) == null)
		{
			return a1
		}
	}
	catch
	{
		r8 = ACCU
		ACCU = null
		r8 = Scope[651]
		r11 = Scope[651][2](Scope[665][2])
		return Promise["resolve"](r11)
	}
	if (!Scope[651][37](r2))
	{
		r10 = "URL scheme must be a HTTP(S) scheme"
		r9 = Scope[651][2](r10)
		return Promise["resolve"](r9)
	}
	r7 = r0["redirectCount"]
	if (r7 === 20)
	{
		r10 = "redirect count exceeded"
		r9 = Scope[651][2](r10)
		return Promise["resolve"](r9)
	}
	r0["redirectCount"] = (r0["redirectCount"] + 1)
	r7 = r0["mode"]
	if (r7 === "cors")
	{
		if (r2["username"])
			|| (r2["password"])
		{
			if (!Scope[651][29](r0, r2))
			{
				r10 = "cross origin not allowed for request mode \"cors\""
				r9 = Scope[651][2](r10)
				return Promise["resolve"](r9)
			}
		}
	}
	r7 = r0["responseTainting"]
	if (r7 === "cors")
	{
		if (r2["username"])
			|| (r2["password"])
		{
			r10 = "URL cannot contain credentials for request mode \"cors\""
			r9 = Scope[651][2](r10)
			return Promise["resolve"](r9)
		}
	}
	r7 = r1[<invalid-map:74617473]
	if (!r7 === 303)
	{
		if (!r0[<undefined] == null)
		{
			r7 = r0[<undefined]
			if (r7["source"] == null)
			{
				r9 = Scope[651][2]()
				return Promise["resolve"](r9)
			}
		}
	}
	r9 = r1[<invalid-map:74617473]
	if ([301, 302][<invalid-map:6c636e69](r9))
	r7 = r0["method"]
		&& (r7 === "POST")
	r7 = r1[<invalid-map:74617473]
		|| (r7 === 303)
	r8 = Scope[651][67]
	r7 = Scope[651][67][<invalid-map:6c636e69]
	r9 = r0["method"]
		&& (!Scope[651][67][<invalid-map:6c636e69](r9))
	{
		r0["method"] = "GET"
		r0[<undefined] = null
		r8 = GetIterator(Scope[651][52])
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
				r3 = r14
				r6 = r3
				r15 = r0["headersList"]
				r14 = r15[<invalid-map:656c6564]
				ACCU = r14(r3)
			}
			ACCU = -1
			r11 = -1
			r10 = -1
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
	}
	r8 = Scope[651][18](r0)
	if (!Scope[651][29](r8, r2))
	{
		r8 = r0["headersList"]
		r7 = r8[<invalid-map:656c6564]
		r9 = "authorization"
		ACCU = r7(r9, true)
		r8 = r0["headersList"]
		r7 = r8[<invalid-map:656c6564]
		r9 = "proxy-authorization"
		ACCU = r7(r9, true)
		r8 = r0["headersList"]
		r7 = r8[<invalid-map:656c6564]
		r9 = <undefined
		ACCU = r7(r9, true)
		r8 = r0["headersList"]
		r7 = r8[<invalid-map:656c6564]
		r9 = "host"
		ACCU = r7(r9, true)
	}
	if (!(r0[<undefined] == null))
	{
		r8 = r0[<undefined]
		r8 = !(r8["source"] == null)
		ACCU = Scope[651][46](r8)
		r9 = r0[<undefined]
		r9 = r9["source"]
		r8 = Scope[651][47](r9)
		ACCU = r8[0]
		r8 = r8[0]
		r0[<undefined] = ACCU
		ACCU = r8
	}
	r4 = a0["timingInfo"]
	r10 = a0["crossOriginIsolatedCapability"]
	r9 = Scope[651][26](r10)
	r4["postRedirectStartTime"] = Scope[651][26](r10)
	r4["redirectEndTime"] = r9
	r7 = r4["redirectStartTime"]
	if (r7 === 0)
	{
		r8 = r4["startTime"]
		r4["redirectStartTime"] = r4["startTime"]
		ACCU = r8
	}
	r8 = r0["urlList"]
	r7 = r8[<invalid-map:68737570]
	ACCU = r7(r2)
	ACCU = Scope[651][19](r0, r1)
	return Scope[651][76](a0, true)
}
async function func_unknown_1280399(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = a0["request"]
		r2 = null
		r3 = null
		r4 = a0["timingInfo"]
		ACCU = r1["serviceWorkers"]
		if (null == null)
		{
			r6 = r1["redirect"]
			if (r6 === "follow")
			{
				r7 = "none"
				r1["serviceWorkers"] = "none"
				ACCU = r7
			}
			r7 = Scope[651][82](a0)
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
			r2 = r6
			r3 = r2
			r6 = r1["responseTainting"]
			if (r6 === "cors")
			{
				r6 = Scope[651][23](r1, r2)
				if (r6 === "failure")
				{
					r7 = "cors failure"
					r7 = Scope[651][2](r7)
					r6 = r0
					return r7
				}
			}
			r6 = Scope[651][15](r1, r2)
			if (r6 === "failure")
			{
				r1["timingAllowFailed"] = true
				ACCU = true
			}
		}
		r6 = r1["responseTainting"]
		if (r6 === "opaque")
		r6 = r2["type"]
			|| (r6 === "opaque")
		r7 = r1[<undefined]
		r8 = r1["client"]
		r9 = r1["destination"]
		r10 = r3
		r6 = Scope[651][24](r7, r8, r9, r10)
		ACCU = r6 === "blocked"
			&& (r6 === "blocked")
		{
			r7 = "blocked"
			ACCU = Scope[651][2](r7)
		}
		else
		{
			r6 = Scope[651][49]["has"]
			r8 = r3[<invalid-map:74617473]
			if (Scope[651][49]["has"](r8))
			{
				r6 = r1["redirect"]
				if (!(r6 === "manual"))
				{
					r7 = a0["controller"]
					r7 = r7["connection"]
					r6 = r7["destroy"]
					r8 = undefined
					ACCU = r6(r8, false)
				}
				r6 = r1["redirect"]
				if (r6 === "error")
				{
					r6 = Scope[651][2]
					r7 = "unexpected redirect"
					r2 = Scope[651][2](r7)
				}
				else
				{
					r6 = r1["redirect"]
					if (r6 === "manual")
					{
						r2 = r3
						ACCU = r2
					}
					else
					{
						r6 = r1["redirect"]
						if (r6 === "follow")
						{
							r7 = Scope[651][81](a0, r2)
							r6 = r0
							r6 = await r7
							r7 = _GeneratorGetResumeMode(r0)
							if (!r7 === 0)
							{
								throw r6
							}
							r2 = r6
							ACCU = r2
						}
						else
						{
							ACCU = Scope[651][46](false)
						}
					}
				}
			}
			r2["timingInfo"] = r4
			ACCU = r2
		}
		r7 = ACCU
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_1279428(a0, a1)
{
	r1 = Scope[651]
	Scope[666][3] = a0
	Scope[666][2] = a1
	Scope[666][4] = null
	Scope[666][5] = null
	Scope[666][4] = Scope[666][3]["timingInfo"]
	Scope[666][5] = func_unknown_1279463
	if (!(Scope[666][3]["processResponse"] == null))
	{
		ACCU = <undefined(func_unknown_1280228)
	}
	ACCU = Scope[666][2]["type"] === "error"
	if (Scope[666][2]["type"] === "error")
	{
		ACCU = Scope[666][2]
	}
	else
	{
		ACCU = Scope[666][2]["internalResponse"]
		if (!Scope[666][2]["internalResponse"] == undefined)
		{
			ACCU = Scope[666][2]
		}
	}
	r0 = ACCU
	if (r0[<undefined] == null)
	{
		ACCU = Scope[666][5]()
	}
	else
	{
		r3 = r0[<undefined]
		r3 = r3["stream"]
		ACCU = Scope[651][56](r3, func_unknown_1280370)
	}
	return undefined
}
function func_unknown_1280370()
{
	ACCU = Scope[666][5]()
	return undefined
}
function func_unknown_1280228()
{
	ACCU = Scope[666][3]["processResponse"](Scope[666][2])
	Scope[666][3]["processResponse"] = null
	return undefined
}
function func_unknown_1279463()
{
	r0 = Scope[666]
	Scope[667][2] = null
	Scope[667][3] = null
	Scope[667][2] = Date[<invalid-map:776f6e]()
	if (Scope[666][3]["request"]["destination"] === <undefined)
	{
		Scope[666][3]["controller"]["fullTimingInfo"] = Scope[666][4]
		ACCU = Scope[666][4]
	}
	Scope[666][3]["controller"]["reportTimingSteps"] = func_unknown_1279587
	Scope[667][3] = func_unknown_1279989
	ACCU = <undefined(func_unknown_1280177)
	return undefined
}
function func_unknown_1280177()
{
	return Scope[667][3]()
}
function func_unknown_1279989()
{
	Scope[666][3]["request"]["done"] = true
	if (!(Scope[666][3]["processResponseEndOfBody"] == null))
	{
		ACCU = <undefined(func_unknown_1280061)
	}
	if (!(Scope[666][3]["request"]["initiatorType"] == null))
	{
		ACCU = Scope[666][3]["controller"]["reportTimingSteps"]()
	}
	return undefined
}
function func_unknown_1280061()
{
	return Scope[666][3]["processResponseEndOfBody"](Scope[666][2])
}
function func_unknown_1279587()
{
	if (!Scope[666][3]["request"]["url"]["protocol"] === "https:")
	{
		return undefined
	}
	Scope[666][4]["endTime"] = Scope[667][2]
	r0 = Scope[666][2]["cacheState"]
	if (!Scope[666][2]["timingAllowPassed"])
	{
		Scope[666][4] = Scope[651][21](Scope[666][4])
		r0 = ""
	}
	r2 = 0
	if (!Scope[666][3]["request"]["mode"] === <undefined)
		|| (!Scope[666][2]["hasCrossOriginRedirects"])
	{
		r2 = Scope[666][2][<invalid-map:74617473]
		r3 = Scope[651][43](Scope[666][2]["headersList"])
		if (!(r3 === "failure"))
		{
			r5 = Scope[651][63](r3)
			Scope[666][2]["bodyInfo"][<undefined] = Scope[651][63](r3)
			ACCU = r5
		}
	}
	if (!(Scope[666][3]["request"]["initiatorType"] == null))
	{
		r9 = r0
		r11 = r2
		ACCU = Scope[651][73](Scope[666][4], Scope[666][3]["request"]["url"][<invalid-map:66657268], Scope[666][3]["request"]["initiatorType"], globalThis, r9, Scope[666][2]["bodyInfo"], r11)
	}
	return undefined
}
function func_unknown_1279317(a0, a1)
{
	r0 = Scope[651]
	Scope[668][3] = a0
	Scope[668][2] = a1
	Scope[668][3]["request"]["done"] = true
	if (!(Scope[668][3]["processResponseDone"] == null))
	{
		ACCU = <undefined(func_unknown_1279386)
	}
	return undefined
}
function func_unknown_1279386()
{
	return Scope[668][3]["processResponseDone"](Scope[668][2])
}
function func_unknown_1277555(a0)
{
	if (Scope[651][30](a0))
	{
		r20 = a0["request"]
		r20 = r20["redirectCount"]
		if (r20 === 0)
		{
			r22 = Scope[651][3](a0)
			return Promise["resolve"](r22)
		}
	}
	r0 = a0["request"]
	r20 = Scope[651][18](r0)
	r1 = r20["protocol"]
	r20 = r1
	CASE_1 = r20 === "blob:"
	CASE_2 = r20 === "data:"
	CASE_3 = r20 === "file:"
	CASE_4 = r20 === "http:"
	CASE_5 = r20 === "https:"
	switch ()
	case r1 === "about:":
	{
		r23 = "about scheme is not supported"
		r22 = Scope[651][2](r23)
		return Promise["resolve"](r22)
	}
	case CASE_1:
	{
		if (!Scope[651][69])
		{
			Scope[651][69] = Scope[1][45]["resolveObjectURL"]
		}
		r5 = Scope[651][18](r0)
		r20 = r5[<invalid-map:72616573]
		r20 = r20["length"]
		if (!r20 === 0)
		{
			r23 = "NetworkError when attempting to fetch resource."
			r22 = Scope[651][2](r23)
			return Promise["resolve"](r22)
		}
		r21 = r5["toString"]
		r21 = r21()
		r6 = Scope[651][69](r21)
		r20 = r0["method"]
		if (!r20 === "GET")
			|| (!Scope[651][28](r6))
		{
			r23 = "invalid method"
			r22 = Scope[651][2](r23)
			return Promise["resolve"](r22)
		}
		r7 = Scope[651][5]()
		r8 = r6["size"]
		r21 = String(r8)
		r9 = Scope[651][35](r21)
		r10 = r6["type"]
		r21 = r0["headersList"]
		r20 = r21[<undefined]
		r22 = "range"
		if (r20(r22, true))
		{
			r7["rangeRequested"] = true
			r21 = r0["headersList"]
			r20 = r21["get"]
			r22 = "range"
			r12 = r20(r22, true)
			r13 = Scope[651][40](r12, true)
			if (r13 === "failure")
			{
				r23 = "failed to fetch the data URL"
				r22 = Scope[651][2](r23)
				return Promise["resolve"](r22)
			}
			r14 = r13["rangeStartValue"]
			r15 = r13["rangeEndValue"]
			if (r14 == null)
			{
				r14 = (r8 - r15)
				r15 = ((r14 + r15) - 1)
			}
			else
			{
				if (r14 >= r8)
				{
					r23 = "Range start is greater than the blob's size."
					r22 = Scope[651][2](r23)
					return Promise["resolve"](r22)
				}
				ACCU = r15 === null
				if (!r15 === null)
				{
					ACCU = r15 >= r8
				}
				if (ACCU)
				{
					r15 = (r8 - 1)
				}
			}
			r20 = r6[<invalid-map:63696c73]
			r21 = r6
			r22 = r14
			r23 = r15
			r24 = r10
			r16 = r20(r22, r23, r24)
			r17 = Scope[651][48](r16)
			r7[<undefined] = r17[0]
			r21 = String(r16["size"])
			r18 = Scope[651][35](r21)
			r21 = r14
			r22 = r15
			r23 = r8
			r19 = Scope[651][41](r21, r22, r23)
			r7[<invalid-map:74617473] = 206
			r7["statusText"] = "Partial Content"
			r21 = r7["headersList"]
			r20 = r21["set"]
			r22 = "content-length"
			r23 = r18
			ACCU = r20(r22, r23, true)
			r21 = r7["headersList"]
			r20 = r21["set"]
			r22 = "content-type"
			r23 = r10
			ACCU = r20(r22, r23, true)
			r21 = r7["headersList"]
			r20 = r21["set"]
			r22 = "content-range"
			r23 = r19
			ACCU = r20(r22, r23, true)
		}
		else
		{
			r11 = Scope[651][48](r6)
			r7["statusText"] = "OK"
			r7[<undefined] = r11[0]
			r21 = r7["headersList"]
			r20 = r21["set"]
			r22 = "content-length"
			r23 = r9
			ACCU = r20(r22, r23, true)
			r21 = r7["headersList"]
			r20 = r21["set"]
			r22 = "content-type"
			r23 = r10
			ACCU = r20(r22, r23, true)
		}
		return Promise["resolve"](r7)
	}
	case CASE_2:
	{
		r2 = Scope[651][18](r0)
		r3 = Scope[651][61](r2)
		if (r3 === "failure")
		{
			r23 = "failed to fetch the data URL"
			r22 = Scope[651][2](r23)
			return Promise["resolve"](r22)
		}
		r21 = r3["mimeType"]
		r4 = Scope[651][62](r21)
		{"name": "Content-Type", "value": <uninitialized_value}["value"] = r4
		["content-type", 0][1] = {"name": "Content-Type", "value": <uninitialized_value}
		[0][0] = ["content-type", 0]
		{"statusText": "OK", "headersList": <uninitialized_value, <undefined: <uninitialized_value}["headersList"] = [0]
		r25 = r3[<undefined]
		r24 = Scope[651][47](r25)
		{"statusText": "OK", "headersList": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r24[0]
		r22 = Scope[651][5]({"statusText": "OK", "headersList": <uninitialized_value, <undefined: <uninitialized_value})
		return Promise["resolve"](r22)
	}
	case CASE_3:
	{
		r23 = "not implemented... yet..."
		r22 = Scope[651][2](r23)
		return Promise["resolve"](r22)
	}
	case CASE_4:
	case CASE_5:
	{
		r21 = Scope[651][80](a0)
		r20 = r21[<invalid-map:63746163]
		return r20(func_unknown_1279242)
	}
	default:
	{}
	r23 = "unknown scheme"
	r22 = Scope[651][2](r23)
	return Promise["resolve"](r22)
}
