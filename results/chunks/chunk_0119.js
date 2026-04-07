function func_unknown_1003125(a0)
{
	if (typeof(Scope[787][2][a0]) == "number")
	{
		Scope[787][3][a0] = Scope[787][2][a0]
		ACCU = Scope[787][2][a0]
	}
	return undefined
}
function func_unknown_1002682(a0, a1)
{
	if (a0 == null)
	{
		return undefined
	}
	r0 = "Connect Timeout Error"
	r3 = a0["autoSelectFamilyAttemptedAddresses"]
	if (Array[<invalid-map:72417369](r3))
	{
		r2 = " (attempted addresses:"
		r4 = a0["autoSelectFamilyAttemptedAddresses"]
		r3 = r4[<invalid-map:6e696f6a]
		r5 = ","
		r2 = (r2 + String(r3(r5)))
		r1 = r0
		r0 = (r0 + (r2 + ","))
	}
	else
	{
		r2 = " (attempted address:"
		r2 = (r2 + String(a1["hostname"]))
		r2 = (r2 + ":")
		r2 = (r2 + String(a1["port"]))
		r1 = r0
		r0 = (r0 + (r2 + ","))
	}
	r2 = " timeout:"
	r2 = (r2 + String(a1["timeout"]))
	r1 = r0
	r0 = (r0 + (r2 + "ms)"))
	ACCU = Scope[1][1932]
	r4 = new Scope[1][1932](r0)
	ACCU = Scope[1][1930]["destroy"](a0, r4)
	return undefined
}
function func_unknown_1001043(a0)
{
	r3 = Scope[1]
	Scope[788][2] = null
	Scope[788][3] = null
	Scope[788][4] = null
	r5 = "allowH2"
	Scope[788][2] = a0["allowH2"]
	r6 = "maxCachedSessions"
	r0 = a0["maxCachedSessions"]
	r7 = "socketPath"
	r1 = a0["socketPath"]
	r8 = "timeout"
	Scope[788][3] = a0["timeout"]
	r9 = "session"
	Scope[788][4] = a0["session"]
	r4 = a0
	r2 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r4, r5, r6, r7, r8, r9)
	r4 = Scope[788]
	Scope[789][2] = null
	Scope[789][3] = null
	if (!r0 == null)
	{
		if (!Number[<invalid-map:6e497369](r0))
			|| (r0 < 0)
		{
			r6 = "maxCachedSessions must be a positive integer or zero"
			ACCU = Scope[1][1931]
			throw new Scope[1][1931](r6)
		}
	}
	{"path": <uninitialized_value}["path"] = r1
	r7 = r2
	ACCU = _CopyDataProperties({"path": <uninitialized_value}, r7)
	Scope[789][2] = {"path": <uninitialized_value}
	ACCU = r0
	if (!r0 == undefined)
	{
		ACCU = 100
	}
	r6 = ACCU
	ACCU = Scope[1][1936]
	Scope[789][3] = new Scope[1][1936](r6)
	ACCU = Scope[788][3]
	if (!Scope[788][3] == undefined)
	{
		ACCU = 10000
	}
	Scope[788][3] = ACCU
	ACCU = Scope[788][2]
	if (!Scope[788][2] == undefined)
	{
		ACCU = false
	}
	Scope[788][2] = ACCU
	return func_unknown_1001296
}
function func_unknown_1001296(a0, a1)
{
	r10 = Scope[789]
	Scope[790][2] = null
	r0 = a0["hostname"]
	r1 = a0["host"]
	r2 = a0["protocol"]
	r3 = a0["port"]
	r4 = a0["servername"]
	r5 = a0["localAddress"]
	r6 = a0["httpSocket"]
	Scope[790][2] = a1
	r11 = Scope[790]
	Scope[791][2] = null
	r7 = undefined
	if (r2 === "https:")
	{
		r12 = Scope[791]
		Scope[792][2] = null
		if (!Scope[1][1935])
		{
			Scope[1][1935] = Scope[1][47]
		}
		ACCU = r4
		if (!r4)
		{
			ACCU = Scope[789][2]["servername"]
			if (!Scope[789][2]["servername"])
			{
				if (!Scope[1][1930]["getServerName"](r1))
				{
					ACCU = null
				}
			}
		}
		r4 = ACCU
		if (!ACCU)
		{
			ACCU = r0
		}
		Scope[792][2] = ACCU
		ACCU = Scope[1][1929](Scope[792][2])
		ACCU = Scope[788][4]
		if (!Scope[788][4])
		{
			ACCU = Scope[789][3]["get"](Scope[792][2])
			if (!Scope[789][3]["get"](Scope[792][2]))
			{
				ACCU = null
			}
		}
		r9 = ACCU
		ACCU = r3
		if (!r3)
		{
			ACCU = 443
		}
		r3 = ACCU
		ACCU = _CopyDataProperties({"highWaterMark": 16384}, Scope[789][2])
		r16 = "servername"
		{"highWaterMark": 16384}[r16] = r4
		r16 = "session"
		{"highWaterMark": 16384}[r16] = r9
		r16 = "localAddress"
		{"highWaterMark": 16384}[r16] = r5
		r16 = "ALPNProtocols"
		ACCU = Scope[788][2]
		if (Scope[788][2])
		{
			ACCU = ["http/1.1", "h2"]
		}
		else
		{
			ACCU = ["http/1.1"]
		}
		{"highWaterMark": 16384}[r16] = ACCU
		r16 = "socket"
		{"highWaterMark": 16384}[r16] = r6
		r16 = "port"
		{"highWaterMark": 16384}[r16] = r3
		r16 = "host"
		{"highWaterMark": 16384}[r16] = r0
		r7 = Scope[1][1935]["connect"]({"highWaterMark": 16384})
		r13 = r7["on"]
		r15 = "session"
		ACCU = r13(r15, func_unknown_1001685)
		ACCU = Scope[791]
	}
	else
	{
		r14 = !(r6)
		r15 = "httpSocket can only be sent on TLS update"
		ACCU = Scope[1][1929](r14, r15)
		ACCU = r3
		if (!r3)
		{
			ACCU = 80
		}
		r3 = ACCU
		ACCU = _CopyDataProperties({"highWaterMark": 65536}, Scope[789][2])
		r16 = "localAddress"
		{"highWaterMark": 65536}[r16] = r5
		r16 = "port"
		{"highWaterMark": 65536}[r16] = r3
		r16 = "host"
		{"highWaterMark": 65536}[r16] = r0
		r7 = Scope[1][1928]["connect"]({"highWaterMark": 65536})
	}
	if (Scope[789][2]["keepAlive"] == null)
		|| (Scope[789][2]["keepAlive"])
	{
		ACCU = Scope[789][2]["keepAliveInitialDelay"]
		if (Scope[789][2]["keepAliveInitialDelay"] == undefined)
		{
			ACCU = 60000
		}
		else
		{
			ACCU = Scope[789][2]["keepAliveInitialDelay"]
		}
		r8 = ACCU
		r12 = r7["setKeepAlive"]
		ACCU = r12(true, r8)
	}
	ACCU = WeakRef
	r13 = new WeakRef(r7)
	{"timeout": <uninitialized_value, "hostname": <uninitialized_value, "port": <uninitialized_value}["timeout"] = Scope[788][3]
	{"timeout": <uninitialized_value, "hostname": <uninitialized_value, "port": <uninitialized_value}["hostname"] = r0
	{"timeout": <uninitialized_value, "hostname": <uninitialized_value, "port": <uninitialized_value}["port"] = r3
	Scope[791][2] = Scope[1][1937](r13, {"timeout": <uninitialized_value, "hostname": <uninitialized_value, "port": <uninitialized_value})
	r14 = r7["setNoDelay"]
	r14 = r14(true)
	r13 = r14["once"]
	ACCU = r2 === "https:"
	if (r2 === "https:")
	{
		ACCU = "secureConnect"
	}
	else
	{
		ACCU = "connect"
	}
	r15 = ACCU
	r13 = r13(r15, func_unknown_1002098)
	r12 = r13["on"]
	r14 = "error"
	ACCU = r12(r14, func_unknown_1002177)
	return r7
}
function func_unknown_1002177(a0)
{
	ACCU = <undefined(Scope[791][2])
	if (Scope[790][2])
	{
		Scope[790][2] = null
		ACCU = Scope[790][2](a0)
	}
	return undefined
}
function func_unknown_1002098()
{
	ACCU = <undefined(Scope[791][2])
	if (Scope[790][2])
	{
		Scope[790][2] = null
		ACCU = Scope[790][2](null, this)
	}
	return undefined
}
function func_unknown_1001685(a0)
{
	ACCU = Scope[789][3]["set"](Scope[792][2], a0)
	return undefined
}
function func_unknown_1000145()
{
	return undefined
}
function func_unknown_999289()
{
	if (Scope[1][1917])
	{
		ACCU = Scope[1][1917]["refresh"]()
	}
	else
	{
		ACCU = <undefined(Scope[1][1917])
		Scope[1][1917] = <undefined(Scope[1][1924], Scope[1][1916])
		if (Scope[1][1917]["unref"])
		{
			ACCU = Scope[1][1917]["unref"]()
		}
	}
	return undefined
}
function func_unknown_998985()
{
	Scope[1][1914] = (Scope[1][1914] + Scope[1][1916])
	r0 = 0
	r1 = Scope[1][1919]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (Scope[1][1919][r0]["_state"] === Scope[1][1922])
		{
			Scope[1][1919][r0]["_idleStart"] = (Scope[1][1914] - Scope[1][1916])
			Scope[1][1919][r0]["_state"] = Scope[1][1923]
			ACCU = Scope[1][1923]
		}
		else
		{
			if (Scope[1][1919][r0]["_state"] === Scope[1][1923])
			{
				if (Scope[1][1914] >= (Scope[1][1919][r0]["_idleStart"] + Scope[1][1919][r0]["_idleTimeout"]))
				{
					Scope[1][1919][r0]["_state"] = Scope[1][1921]
					Scope[1][1919][r0]["_idleStart"] = -1
					ACCU = Scope[1][1919][r0]["_onTimeout"](Scope[1][1919][r0]["_timerArg"])
				}
			}
		}
		if (Scope[1][1919][r0]["_state"] === Scope[1][1921])
		{
			Scope[1][1919][r0]["_state"] = Scope[1][1920]
			r1--
			r1 = r1
			if (!!(r1 === 0)) continue
			Scope[1][1919][r0] = Scope[1][1919][r1]
			ACCU = Scope[1][1919][r1]
			continue
		}
		r0++
		r0 = r0
	}
	Scope[1][1919]["length"] = r1
	if (!(Scope[1][1919]["length"] === 0))
	{
		ACCU = Scope[1][1925]()
	}
	return undefined
}
function func_unknown_994721(a0, a1, a2)
{
	if (a2)
	{
		if (typeof(a2) == "object")
		{
			if (!Array[<invalid-map:72417369](a2))
			{
				r5 = "invalid"
				r5 = (r5 + String(a1))
				r5 = (r5 + " header")
				ACCU = Scope[1][1879]
				throw new Scope[1][1879](r5)
			}
		}
	}
	if (a2 == undefined)
	{
		return undefined
	}
	r0 = Scope[1][1895][a1]
	if (Scope[1][1895][a1] == undefined)
	{
		r4 = a1[<invalid-map:6f4c6f74]
		r0 = r4()
		if (Scope[1][1895][r0] == undefined)
		{
			if (!Scope[1][1882](r0))
			{
				r5 = "invalid header key"
				ACCU = Scope[1][1879]
				throw new Scope[1][1879](r5)
			}
		}
	}
	if (Array[<invalid-map:72417369](a2))
	{
		r2 = []
		r3 = 0
		while (true)
		{
			if (!r3 < a2["length"]) break
			if (typeof(a2[r3]) == "string")
			{
				r5 = a2[r3]
				if (!Scope[1][1883](r5))
				{
					r5 = "invalid"
					r5 = (r5 + String(a1))
					r5 = (r5 + " header")
					ACCU = Scope[1][1879]
					throw new Scope[1][1879](r5)
				}
				r4 = r2[<invalid-map:68737570]
				r6 = a2[r3]
				ACCU = r4(r6)
				continue
			}
			if (a2[r3] == null)
			{
				r4 = r2[<invalid-map:68737570]
				r6 = ""
				ACCU = r4(r6)
				continue
			}
			if (typeof(a2[r3]) == "object")
			{
				r5 = "invalid"
				r5 = (r5 + String(a1))
				r5 = (r5 + " header")
				ACCU = Scope[1][1879]
				throw new Scope[1][1879](r5)
			}
			r4 = r2[<invalid-map:68737570]
			r6 = String(a2[r3])
			ACCU = r4(r6)
			r3++
			r3 = r3
		}
		a2 = r2
		ACCU = a2
	}
	else
	{
		if (typeof(a2) == "string")
		{
			if (!Scope[1][1883](a2))
			{
				r5 = "invalid"
				r5 = (r5 + String(a1))
				r5 = (r5 + " header")
				ACCU = Scope[1][1879]
				throw new Scope[1][1879](r5)
			}
		}
		else
		{
			if (a2 == null)
			{
				a2 = ""
			}
			else
			{
				a2 = String(a2)
			}
		}
	}
	if (a0["host"] == null)
		&& (r0 === "host")
	{
		if (!typeof(a2) == "string")
		{
			r5 = "invalid host header"
			ACCU = Scope[1][1879]
			throw new Scope[1][1879](r5)
		}
		a0["host"] = a2
	}
	else
	{
		if (a0["contentLength"] == null)
			&& (r0 === "content-length")
		{
			a0["contentLength"] = <invalid-map:73726170(a2, 10)
			r6 = a0["contentLength"]
			if (!Number[<invalid-map:69467369](r6))
			{
				r5 = "invalid content-length header"
				ACCU = Scope[1][1879]
				throw new Scope[1][1879](r5)
			}
		}
		else
		{
			if (a0[<undefined] == null)
				&& (r0 === "content-type")
			{
				a0[<undefined] = a2
				r5 = a0["headers"]
				r4 = r5[<invalid-map:68737570]
				ACCU = r4(a1, a2)
			}
			else
			{
				if (r0 === "transfer-encoding")
					|| (r0 === "keep-alive")
					|| (r0 === "upgrade")
				{
					r5 = "invalid"
					r5 = (r5 + String(r0))
					r5 = (r5 + " header")
					ACCU = Scope[1][1879]
					throw new Scope[1][1879](r5)
				}
				if (r0 === "connection")
				{
					ACCU = typeof(a2) == "string"
					if (typeof(a2) == "string")
					{
						r4 = a2[<invalid-map:6f4c6f74]
						ACCU = r4()
					}
					else
					{
						ACCU = null
					}
					r1 = ACCU
					if (!r1 === <undefined)
					{
						if (!r1 === "keep-alive")
						{
							r5 = "invalid connection header"
							ACCU = Scope[1][1879]
							throw new Scope[1][1879](r5)
						}
					}
					if (r1 === <undefined)
					{
						a0["reset"] = true
						ACCU = true
					}
				}
				else
				{
					if (r0 === "expect")
					{
						r5 = "expect header not supported"
						ACCU = Scope[1][1880]
						throw new Scope[1][1880](r5)
					}
					r5 = a0["headers"]
					r4 = r5[<invalid-map:68737570]
					ACCU = r4(a1, a2)
				}
			}
		}
	}
	return undefined
}
function func_unknown_985743(a0, a1, a2)
{
	r0 = <context>
	try
	{
		r1 = a1["onError"]
		ACCU = r1(a2)
		r2 = a1["aborted"]
		ACCU = Scope[1][1843](r2)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		r2 = a0["emit"]
		r4 = "error"
		ACCU = r2(r4, Scope[793][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_985667(a0)
{
	ACCU = a0[Scope[1][1846]]
	if (!a0[Scope[1][1846]] == undefined)
	{
		ACCU = []
	}
	r7 = ACCU
	r6 = GetIterator(r7)
	r5 = r6["next"]
	r7 = false
	ACCU = null
	r10 = null
	r11 = <context>
	try
	{
		while (true)
		{
			r7 = true
			r12 = r5()
			if (r12["done"]) break
			r12 = r12["value"]
			r7 = false
			r0 = r12
			r14 = GetIterator(r0)
			r13 = r14["next"]
			r15 = false
			ACCU = null
			r18 = null
			r19 = <context>
			try
			{
				if (!false)
				r15 = true
				r20 = r13()
				ACCU = r20["done"]
					&& (!r20["done"])
				{
					r20 = r20["value"]
					r15 = false
					ACCU = r20
				}
				else
				{
					r3 = undefined
					if (!r15)
					r15 = true
					r20 = r13()
						&& (!r20["done"])
					{
						r20 = r20["value"]
						r15 = false
						ACCU = r20
					}
					else
					{
						r4 = undefined
						r17 = -1
						r16 = -1
					}
				}
			}
			catch
			{
				r17 = ACCU
				r16 = 0
				r18 = null
			}
			ACCU = r15
			if (!r15)
			{
				r21 = <context>
				try
				{
					if (!r14["return"] == undefined)
					{
						r22 = r14["return"]
						ACCU = r22()
					}
					catch {}
					if (!r16 === 0) continue
					ACCU = r18
					r8 = 0
					r10 = null
					r9 = r17
					break
					r12 = a0["removeListener"]
					ACCU = r12(r3, r4)
				}
				r9 = -1
				r8 = -1
			}
		}
	}
	catch
	{
		r9 = ACCU
		r8 = 0
		r10 = null
	}
	if (!r7)
	{
		r12 = <context>
		try
		{
			if (!r6["return"] == undefined)
			{
				r13 = r6["return"]
				ACCU = r13()
			}
			catch {}
		}
	}
	if (r8 === 0)
	{
		ACCU = r10
		throw r9
	}
	a0[Scope[1][1846]] = null
	return undefined
}
function func_unknown_985597(a0, a1, a2)
{
	ACCU = a0[Scope[1][1846]]
	if (!a0[Scope[1][1846]] == undefined)
	{
		r3 = []
		a0[Scope[1][1846]] = []
		ACCU = r3
	}
	r1 = ACCU
	r0 = r1[<invalid-map:68737570]
	[0, 0][0] = a1
	[0, 0][1] = a2
	ACCU = r0([0, 0])
	r0 = a0["on"]
	ACCU = r0(a1, a2)
	return a0
}
function func_unknown_985377(a0)
{
	if (a0 == null)
		|| (a0 === "")
	{
		return {"start": 0, "end": null, "size": null}
	}
	ACCU = a0
	if (a0)
	{
		r1 = a0[<invalid-map:6374616d]
		r3 = /^bytes (\d+)-(\d+)\/(\d+)?$/
		ACCU = r1(r3)
	}
	else
	{
		ACCU = null
	}
	r0 = ACCU
	if (ACCU)
	{
		r3 = r0[1]
		{"start": <uninitialized_value, "end": <uninitialized_value, "size": <uninitialized_value}["start"] = <invalid-map:73726170(r3)
		ACCU = r0[2]
		if (r0[2])
		{
			r3 = r0[2]
			ACCU = <invalid-map:73726170(r3)
		}
		else
		{
			ACCU = null
		}
		{"start": <uninitialized_value, "end": <uninitialized_value, "size": <uninitialized_value}["end"] = ACCU
		ACCU = r0[3]
		if (r0[3])
		{
			r3 = r0[3]
			ACCU = <invalid-map:73726170(r3)
		}
		else
		{
			ACCU = null
		}
		{"start": <uninitialized_value, "end": <uninitialized_value, "size": <uninitialized_value}["size"] = ACCU
		ACCU = {"start": <uninitialized_value, "end": <uninitialized_value, "size": <uninitialized_value}
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_985342(a0)
{
	return !(Scope[1][1875][<invalid-map:74736574](a0))
}
function func_unknown_985196(a0)
{
	r1 = a0["length"]
	if (r1 === 0)
	{
		return false
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r2 = r2(r0)
		if (Scope[1][1874](r2)) continue
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_984993(a0)
{
	r0 = a0
	if (a0 === 34)
		|| (r0 === 40)
		|| (r0 === 41)
		|| (r0 === 44)
		|| (r0 === 47)
		|| (r0 === 58)
		|| (r0 === 59)
		|| (r0 === 60)
		|| (r0 === 61)
		|| (r0 === 62)
		|| (r0 === 63)
		|| (r0 === 64)
		|| (r0 === 91)
		|| (r0 === 92)
		|| (r0 === 93)
		|| (r0 === 123)
		|| (!r0 === 125)
	{
		return false
	}
	ACCU = a0 >= 33
	if (a0 >= 33)
	{
		ACCU = a0 <= 126
	}
	return ACCU
}
function func_unknown_984930(a0)
{
	ACCU = Scope[1][1872]
	if (Scope[1][1872])
	{
		r1 = String(a0)
		r0 = r1[<invalid-map:65577369]
		ACCU = r0()
	}
	else
	{
		r0 = Scope[1][1873](a0)
		ACCU = r0 === String(a0)
	}
	return ACCU
}
function func_unknown_984862(a0)
{
	ACCU = Scope[1][1871]
	if (Scope[1][1871])
	{
		r1 = String(a0)
		r0 = r1[<invalid-map:65576f74]
		ACCU = r0()
	}
	else
	{
		ACCU = Scope[1][1852]["toUSVString"](a0)
	}
	return ACCU
}
function func_unknown_984566(a0, a1)
{
	r0 = Scope[1]
	Scope[794][3] = a0
	Scope[794][2] = a1
	r1 = <undefined
	ACCU = r1 in Scope[794][3]
	if (r1 in Scope[794][3])
	{
		r3 = "abort"
		ACCU = Scope[794][3][<undefined](r3, Scope[794][2], {"once": <true})
		ACCU = func_unknown_984642
	}
	else
	{
		r3 = "abort"
		ACCU = Scope[794][3]["addListener"](r3, Scope[794][2])
		ACCU = func_unknown_984706
	}
	return ACCU
}
function func_unknown_984706()
{
	r2 = "abort"
	return Scope[794][3]["removeListener"](r2, Scope[794][2])
}
function func_unknown_984642()
{
	r2 = "abort"
	return Scope[794][3][<undefined](r2, Scope[794][2])
}
function func_unknown_984320(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = typeof(a0) == "object"
		if (typeof(a0) == "object")
		{
			if (typeof(a0[<undefined]) == "function")
			{
				if (typeof(a0[<invalid-map:656c6564]) == "function")
				{
					if (typeof(a0["get"]) == "function")
					{
						if (typeof(a0["getAll"]) == "function")
						{
							if (typeof(a0["has"]) == "function")
							{
								if (typeof(a0["set"]) == "function")
								{
									ACCU = a0[Symbol[<invalid-map:74536f74]] === <undefined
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
function func_unknown_983931(a0)
{
	r0 = Scope[1]
	Scope[795][2] = a0
	Scope[795][3] = null
	Scope[795][3] = undefined
	{"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"}["start"] = func_unknown_983979
	{"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"}["pull"] = func_unknown_984021
	{"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"}["cancel"] = func_unknown_984271
	ACCU = <undefined
	return new <undefined({"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"})
}
function func_unknown_984271(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[795][3]["return"]()
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_984021(a0)
{
	r4 = Scope[795]
	ACCU = a0
	Scope[796][2] = a0
	r5 = <closure>
	r6 = this
	r0 = a0
	r5 = <context>
	try
	{
		r7 = Scope[795][3]["next"]()
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r1 = r6["done"]
		r2 = r6["value"]
		if (r1)
		{
			ACCU = <undefined(func_unknown_984082)
		}
		else
		{
			ACCU = Buffer["isBuffer"](r2)
			if (Buffer["isBuffer"](r2))
			{
				ACCU = r2
			}
			else
			{
				ACCU = Buffer["from"](r2)
			}
			r3 = ACCU
			if (r3["byteLength"])
			{
				ACCU = Uint8Array
				r8 = new Uint8Array(r3)
				ACCU = Scope[796][2]["enqueue"](r8)
			}
		}
		r6 = r0
		ACCU = Scope[796][2]["desiredSize"] > 0
		return Scope[796][2]["desiredSize"] > 0
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_984082()
{
	ACCU = Scope[796][2][<undefined]()
	if (!Scope[796][2]["byobRequest"] == null)
	{
		ACCU = Scope[796][2]["byobRequest"]["respond"](0)
	}
	return undefined
}
function func_unknown_983979()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = Scope[795][2][Symbol[<invalid-map:6e797361]]()
		ACCU = Scope[795][3]
		Scope[795][3] = r2
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_983707(a0)
{
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["localAddress"] = a0["localAddress"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["localPort"] = a0["localPort"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["remoteAddress"] = a0["remoteAddress"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["remotePort"] = a0["remotePort"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["remoteFamily"] = a0["remoteFamily"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["timeout"] = a0["timeout"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["bytesWritten"] = a0["bytesWritten"]
	{"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}["bytesRead"] = a0["bytesRead"]
	return {"localAddress": <uninitialized_value, "localPort": <uninitialized_value, "remoteAddress": <uninitialized_value, "remotePort": <uninitialized_value, "remoteFamily": <uninitialized_value, "timeout": <uninitialized_value, "bytesWritten": <uninitialized_value, "bytesRead": <uninitialized_value}
}
function func_unknown_983661(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1][1849]["isReadable"](a0)
	}
	//ToBoolean
	return ACCU
}
function func_unknown_983616(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1][1849]["isErrored"](a0)
	}
	//ToBoolean
	return ACCU
}
function func_unknown_983560(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1][1849]["isDisturbed"](a0)
		if (!Scope[1][1849]["isDisturbed"](a0))
		{
			ACCU = a0[Scope[1][1845]]
		}
	}
	//ToBoolean
	return ACCU
}
function func_unknown_982903(a0, a1, a2)
{
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r1 = "handler must be an object"
		ACCU = Scope[1][1855]
		throw new Scope[1][1855](r1)
	}
	if (!typeof(a0["onConnect"]) == "function")
	{
		r1 = "invalid onConnect method"
		ACCU = Scope[1][1855]
		throw new Scope[1][1855](r1)
	}
	if (!typeof(a0["onError"]) == "function")
	{
		r1 = "invalid onError method"
		ACCU = Scope[1][1855]
		throw new Scope[1][1855](r1)
	}
	if (!typeof(a0["onBodySent"]) == "function")
	{
		if (!a0["onBodySent"] == undefined)
		{
			r1 = "invalid onBodySent method"
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r1)
		}
	}
	if (a2)
		|| (a1 === "CONNECT")
	{
		if (!typeof(a0["onUpgrade"]) == "function")
		{
			r1 = "invalid onUpgrade method"
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r1)
		}
	}
	else
	{
		if (!typeof(a0["onHeaders"]) == "function")
		{
			r1 = "invalid onHeaders method"
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r1)
		}
		if (!typeof(a0["onData"]) == "function")
		{
			r1 = "invalid onData method"
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r1)
		}
		if (!typeof(a0["onComplete"]) == "function")
		{
			r1 = "invalid onComplete method"
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r1)
		}
	}
	return undefined
}
function func_unknown_982836(a0)
{
	ACCU = a0 instanceof Uint8Array
	if (!a0 instanceof Uint8Array)
	{
		ACCU = Buffer["isBuffer"](a0)
	}
	return ACCU
}
function func_unknown_982370(a0)
{
	r0 = a0["length"]
	ACCU = Array
	r1 = new Array(r0)
	r2 = false
	r3 = -1
	r4 = undefined
	r5 = undefined
	r6 = 0
	r7 = 0
	while (true)
	{
		if (!r7 < a0["length"]) break
		r4 = a0[r7]
		r5 = a0[(r7 + 1)]
		if (!(typeof(r4) == "string"))
		{
			r8 = r4["toString"]
			r4 = r8()
		}
		if (!(typeof(r5) == "string"))
		{
			r8 = r5["toString"]
			r10 = "utf8"
			r5 = r8(r10)
		}
		r6 = r4["length"]
		if (r6 === 14)
		r8 = r4[7]
			&& (r8 === "-")
			&& (r4 === "content-length")
		r8 = r4[<invalid-map:6f4c6f74]
		r8 = r8()
			|| (r8 === "content-length")
		{
			r2 = true
		}
		else
		{
			if (r6 === 19)
			{
				r8 = r4[7]
				if (r8 === "-")
				{
					ACCU = r4 === "content-disposition"
					if (!r4 === "content-disposition")
					{
						r8 = r4[<invalid-map:6f4c6f74]
						r8 = r8()
						ACCU = r8 === "content-disposition"
					}
					if (ACCU)
					{
						r3 = (r7 + 1)
					}
				}
			}
		}
		r1[r7] = r4
		r9 = (r7 + 1)
		r1[r9] = r5
		r7 = (r7 + 2)
	}
	if (r2)
	{
		if (!(r3 === -1))
		{
			r13 = r1[r3]
			r11 = Buffer["from"](r13)
			r10 = r11["toString"]
			r12 = "latin1"
			ACCU = r10(r12)
			r10 = r10(r12)
			r1[r3] = ACCU
			ACCU = r10
		}
	}
	return r1
}
function func_unknown_981946(a0, a1)
{
	if (a1 === undefined)
	{
		a1 = {}
	}
	r3 = 0
	r0 = 0
	r1 = 1
	while (true)
	{
		r4 = r0
		if (r1 == 1)
		{
			r1 = 0
		}
		else
		{
			r4 = (r4 + 2)
		}
		r2 = 1
		if (r4 < a0["length"])
		{
			break
		}
		while (true)
		{
			if (!r2 == 1) continue
			r9 = a0[r4]
			r5 = Scope[1][1869](r9)
			r6 = a1[r5]
			if (a1[r5])
			{
				if (typeof(r6) == "string")
				{
					[0][0] = r6
					a1[r5] = [0]
					ACCU = [0]
				}
				r8 = r6[<invalid-map:68737570]
				r11 = a0[(r4 + 1)]
				r10 = r11["toString"]
				r12 = "utf8"
				r10 = r10(r12)
				ACCU = r8(r10)
				continue
			}
			r7 = a0[(r4 + 1)]
			if (typeof(a0[(r4 + 1)]) == "string")
			{
				a1[r5] = r7
				ACCU = r7
				continue
			}
			ACCU = Array[<invalid-map:72417369](r7)
			r8 = a1
			r9 = r5
			if (Array[<invalid-map:72417369](r7))
			{
				r10 = r7[<invalid-map:70616d]
				ACCU = r10(func_unknown_982174)
			}
			else
			{
				r10 = r7["toString"]
				r12 = "utf8"
				ACCU = r10(r12)
			}
			r10 = ACCU
			r8[r9] = ACCU
			ACCU = r10
			r2 = 0
			r0 = r4
			ACCU = r0
		}
		if (!r2 == 1) continue
		break
	}
	r8 = "content-length"
	if (r8 in a1)
	{
		r8 = "content-disposition"
		if (r8 in a1)
		{
			r12 = a1["content-disposition"]
			r10 = Buffer["from"](r12)
			r9 = r10["toString"]
			r11 = "latin1"
			ACCU = r9(r11)
			r9 = r9(r11)
			a1["content-disposition"] = ACCU
			ACCU = r9
		}
	}
	return a1
}
function func_unknown_982174(a0)
{
	r0 = a0["toString"]
	r2 = "utf8"
	return r0(r2)
}
function func_unknown_981874(a0)
{
	ACCU = Scope[1][1857]["lookup"](a0)
	if (!Scope[1][1857]["lookup"](a0) == undefined)
	{
		r1 = a0["toString"]
		r3 = "latin1"
		r1 = r1(r3)
		r0 = r1[<invalid-map:6f4c6f74]
		ACCU = r0()
	}
	return ACCU
}
function func_unknown_981759(a0)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = Scope[1][1856][a0]
		if (!Scope[1][1856][a0] == undefined)
		{
			r0 = a0[<invalid-map:6f4c6f74]
			ACCU = r0()
		}
	}
	else
	{
		ACCU = Scope[1][1857]["lookup"](a0)
		if (!Scope[1][1857]["lookup"](a0) == undefined)
		{
			r1 = a0["toString"]
			r3 = "latin1"
			r1 = r1(r3)
			r0 = r1[<invalid-map:6f4c6f74]
			ACCU = r0()
		}
	}
	return ACCU
}
function func_unknown_981676(a0)
{
	r2 = a0["toString"]
	r2 = r2()
	r1 = r2[<invalid-map:6374616d]
	ACCU = r1(Scope[1][1868])
	r0 = r1(Scope[1][1868])
	if (r1(Scope[1][1868]))
	{
		r2 = r0[1]
		ACCU = (<invalid-map:73726170(r2, 10) * 1000)
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_981431(a0, a1)
{
	r0 = Scope[1]
	Scope[797][3] = a0
	Scope[797][2] = a1
	if (!Scope[797][3] == null)
	{
		if (!!(Scope[1][1859](Scope[797][3])))
		{
			if (!Scope[1][1867](Scope[797][3]))
			{
				if (typeof(Scope[797][3]["destroy"]) == "function")
				{
					r1 = Object["getPrototypeOf"](Scope[797][3])
					r1 = r1["constructor"]
					if (r1 === Scope[1][1848])
					{
						Scope[797][3]["socket"] = null
						ACCU = null
					}
					ACCU = Scope[797][3]["destroy"](Scope[797][2])
				}
				else
				{
					if (Scope[797][2])
					{
						ACCU = <undefined(func_unknown_981583)
					}
				}
				if (!(Scope[797][3]["destroyed"] === true))
				{
					Scope[797][3][Scope[1][1844]] = true
					ACCU = true
				}
			}
		}
	}
	return undefined
}
function func_unknown_981583()
{
	r2 = "error"
	ACCU = Scope[797][3]["emit"](r2, Scope[797][2])
	return undefined
}
function func_unknown_981336(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = a0["destroyed"]
		if (!a0["destroyed"])
		{
			if (!a0[Scope[1][1844]])
			{
				if (!(Scope[1][1849]["isDestroyed"] == null))
				{
					ACCU = Scope[1][1849]["isDestroyed"][<invalid-map:6c6c6163](Scope[1][1849], a0)
				}
			}
		}
		//ToBoolean
	}
	return ACCU
}
function func_unknown_981096(a0)
{
	if (a0 == null)
	{
		return 0
	}
	if (Scope[1][1859](a0))
	{
		r0 = a0["_readableState"]
		if (a0["_readableState"])
		r1 = r0["objectMode"]
			&& (r1 === false)
		r1 = r0["ended"]
			&& (r1 === true)
		r3 = r0["length"]
		ACCU = Number[<invalid-map:69467369](r3)
			&& (Number[<invalid-map:69467369](r3))
		{
			ACCU = r0["length"]
		}
		else
		{
			ACCU = null
		}
		return ACCU
	}
	if (Scope[1][1860](a0))
	{
		ACCU = a0["size"] == null
		if (!a0["size"] == null)
		{
			ACCU = a0["size"]
		}
		else
		{
			ACCU = null
		}
		return ACCU
	}
	if (Scope[1][1870](a0))
	{
		return a0["byteLength"]
	}
	return null
}
function func_unknown_980981(a0)
{
	ACCU = !(a0 == null)
	if (!(a0 == null))
	{
		ACCU = typeof(a0[Symbol[<invalid-map:72657469]]) == "function"
		if (!typeof(a0[Symbol[<invalid-map:72657469]]) == "function")
		{
			ACCU = typeof(a0[Symbol[<invalid-map:6e797361]]) == "function"
		}
	}
	return ACCU
}
function func_unknown_980907(a0)
{
	ACCU = !(a0 == null)
	if (!(a0 == null))
	{
		ACCU = typeof(a0[Symbol[<invalid-map:6e797361]]) == "function"
	}
	return ACCU
}
function func_unknown_980854(a0)
{
	r2 = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	return <invalid-map:4e4f534a[<invalid-map:73726170](r2)
}
function func_unknown_980758(a0)
{
	if (!a0)
	{
		return null
	}
	r2 = typeof(a0) == "string"
	ACCU = Scope[1][1843](r2)
	r0 = Scope[1][1864](a0)
	ACCU = Scope[1][1850]["isIP"](r0)
	if (Scope[1][1850]["isIP"](r0))
	{
		ACCU = ""
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_980613(a0)
{
	r2 = a0[0]
	if (r2 === "[")
	{
		r2 = a0[<invalid-map:65646e69]
		r4 = "]"
		r1 = r2(r4)
		r3 = !(r1 === -1)
		ACCU = Scope[1][1843](r3)
		r2 = a0[<invalid-map:73627573]
		return r2(1, r1)
	}
	r2 = a0[<invalid-map:65646e69]
	r4 = ":"
	r0 = r2(r4)
	ACCU = r0 === -1
	if (r0 === -1)
	{
		ACCU = a0
	}
	else
	{
		r2 = a0[<invalid-map:73627573]
		ACCU = r2(0, r0)
	}
	return ACCU
}
function func_unknown_980514(a0)
{
	a0 = Scope[1][1863](a0)
	r0 = a0["pathname"]
	if (!r0 === "/")
		|| (a0[<invalid-map:72616573])
		|| (a0["hash"])
	{
		r1 = "invalid url"
		ACCU = Scope[1][1855]
		throw new Scope[1][1855](r1)
	}
	return a0
}
function func_unknown_979030(a0)
{
	if (typeof(a0) == "string")
	{
		ACCU = <undefined
		a0 = new <undefined(r0)
		ACCU = a0[<undefined]
		if (!a0[<undefined])
		{
			ACCU = a0["protocol"]
		}
		r4 = ACCU
		if (!Scope[1][1862](r4))
		{
			r4 = "Invalid URL protocol: the URL must start with `http:` or `https:`."
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r4)
		}
		return a0
	}
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r4 = "Invalid URL: The URL argument must be a non-null object."
		ACCU = Scope[1][1855]
		throw new Scope[1][1855](r4)
	}
	if (!a0 instanceof <undefined)
	{
		if (!a0["port"] == null)
		{
			r3 = a0["port"]
			if (!r3 === "")
			{
				r4 = a0["port"]
				r3 = Scope[1][1861](r4)
				if (r3 === false)
				{
					r4 = "Invalid URL: port must be a valid integer or a string representation of an integer."
					ACCU = Scope[1][1855]
					throw new Scope[1][1855](r4)
				}
			}
		}
		if (!a0["path"] == null)
		{
			if (!typeof(a0["path"]) == "string")
			{
				r4 = "Invalid URL path: the path must be a string or null/undefined."
				ACCU = Scope[1][1855]
				throw new Scope[1][1855](r4)
			}
		}
		if (!a0["pathname"] == null)
		{
			if (!typeof(a0["pathname"]) == "string")
			{
				r4 = "Invalid URL pathname: the pathname must be a string or null/undefined."
				ACCU = Scope[1][1855]
				throw new Scope[1][1855](r4)
			}
		}
		if (!a0["hostname"] == null)
		{
			if (!typeof(a0["hostname"]) == "string")
			{
				r4 = "Invalid URL hostname: the hostname must be a string or null/undefined."
				ACCU = Scope[1][1855]
				throw new Scope[1][1855](r4)
			}
		}
		if (!a0[<undefined] == null)
		{
			if (!typeof(a0[<undefined]) == "string")
			{
				r4 = "Invalid URL origin: the origin must be a string or null/undefined."
				ACCU = Scope[1][1855]
				throw new Scope[1][1855](r4)
			}
		}
		ACCU = a0[<undefined]
		if (!a0[<undefined])
		{
			ACCU = a0["protocol"]
		}
		r4 = ACCU
		if (!Scope[1][1862](r4))
		{
			r4 = "Invalid URL protocol: the URL must start with `http:` or `https:`."
			ACCU = Scope[1][1855]
			throw new Scope[1][1855](r4)
		}
		ACCU = a0["port"] == null
		if (!a0["port"] == null)
		{
			ACCU = a0["port"]
		}
		else
		{
			r3 = a0["protocol"]
			ACCU = r3 === "https:"
			if (r3 === "https:")
			{
				ACCU = 443
			}
			else
			{
				ACCU = 80
			}
		}
		r0 = ACCU
		ACCU = a0[<undefined] == null
		if (!a0[<undefined] == null)
		{
			ACCU = a0[<undefined]
		}
		else
		{
			ACCU = a0["protocol"]
			if (!a0["protocol"])
			{
				ACCU = ""
			}
			r3 = String(ACCU)
			r3 = (r3 + "//")
			ACCU = a0["hostname"]
			if (!a0["hostname"])
			{
				ACCU = ""
			}
			r3 = (r3 + String(ACCU))
			r3 = (r3 + ":")
			ACCU = (r3 + String(r0))
		}
		r1 = ACCU
		ACCU = a0["path"] == null
		if (!a0["path"] == null)
		{
			ACCU = a0["path"]
		}
		else
		{
			ACCU = a0["pathname"]
			if (!a0["pathname"])
			{
				ACCU = ""
			}
			r3 = String(ACCU)
			ACCU = a0[<invalid-map:72616573]
			if (!a0[<invalid-map:72616573])
			{
				ACCU = ""
			}
			ACCU = (r3 + String(ACCU))
		}
		r2 = ACCU
		r3 = r1[(r1["length"] - 1)]
		if (r3 === "/")
		{
			r3 = r1[<invalid-map:63696c73]
			r6 = (r1["length"] - 1)
			r1 = r3(0, r6)
		}
		if (r2)
		{
			r3 = r2[0]
			if (!(r3 === "/"))
			{
				r3 = "/"
				r2 = (r3 + String(r2))
			}
		}
		r4 = String(r1)
		r4 = (r4 + String(r2))
		ACCU = <undefined
		return new <undefined(r4)
	}
	ACCU = a0[<undefined]
	if (!a0[<undefined])
	{
		ACCU = a0["protocol"]
	}
	r4 = ACCU
	if (!Scope[1][1862](r4))
	{
		r4 = "Invalid URL protocol: the URL must start with `http:` or `https:`."
		ACCU = Scope[1][1855]
		throw new Scope[1][1855](r4)
	}
	return a0
}
