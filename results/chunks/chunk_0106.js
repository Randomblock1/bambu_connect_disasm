function func_unknown_1223481()
{
	ACCU = Scope[1][2244]
	r1 = new Scope[1][2244](Scope[715][2], Scope[714][3], Scope[714][4], Scope[715][3])
	return Scope[714][2](r1)
}
function func_unknown_1223287()
{
	ACCU = Scope[1][2244]
	r1 = new Scope[1][2244](Scope[715][2], Scope[714][3], Scope[714][4])
	return Scope[714][2](r1)
}
function func_unknown_1222753(a0, a1)
{
	if (!(a0[<undefined] === null))
	{
		if (a1)
		{
			r0 = a0["reject"]
			ACCU = r0(a1)
		}
		else
		{
			r0 = a0["resolve"]
			ACCU = r0()
		}
		a0["type"] = null
		a0["stream"] = null
		a0["resolve"] = null
		a0["reject"] = null
		a0["length"] = 0
		a0[<undefined] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1222702(a0, a1)
{
	r1 = a0["length"]
	a0["length"] = (r1 + a1["length"])
	r1 = a0[<undefined]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a1)
	return undefined
}
function func_unknown_1222448(a0)
{
	r0 = a0["type"]
	r1 = a0[<undefined]
	r2 = a0["resolve"]
	r3 = a0["stream"]
	ACCU = a0["length"]
	r4 = a0["length"]
	r5 = <context>
	try
	{
		ACCU = r0 === "text"
		if (r0 === "text")
		{
			r7 = Scope[1][2238](r1, r4)
			ACCU = r2(r7)
		}
		else
		{
			if (r0 === "json")
			{
				r9 = Scope[1][2238](r1, r4)
				r7 = <invalid-map:4e4f534a[<invalid-map:73726170](r9)
				ACCU = r2(r7)
			}
			else
			{
				if (r0 === "arrayBuffer")
				{
					r7 = Scope[1][2239](r1, r4)
					r7 = r7["buffer"]
					ACCU = r2(r7)
				}
				else
				{
					if (r0 === "blob")
					{
						{"type": <uninitialized_value}["type"] = r3[Scope[1][2231]]
						ACCU = <undefined
						r8 = r1
						r7 = new <undefined(r8, {"type": <uninitialized_value})
						ACCU = r2(r7)
					}
					else
					{
						if (r0 === "bytes")
						{
							r7 = Scope[1][2239](r1, r4)
							ACCU = r2(r7)
							ACCU = Scope[1][2242](a0)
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
		r7 = r3["destroy"]
		ACCU = r7(Scope[716][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_1222201(a0, a1)
{
	r4 = a0["length"]
	if (r4 === 0)
		|| (a1 === 0)
	{
		ACCU = Uint8Array
		return new Uint8Array(0)
	}
	r4 = a0["length"]
	if (r4 === 1)
	{
		r5 = a0[0]
		ACCU = Uint8Array
		return new Uint8Array(r5)
	}
	r5 = Buffer["allocUnsafeSlow"](a1)
	r5 = r5["buffer"]
	ACCU = Uint8Array
	r0 = new Uint8Array(r5)
	r1 = 0
	r2 = 0
	while (true)
	{
		if (!r2 < a0["length"]) break
		r3 = a0[r2]
		r4 = r0["set"]
		ACCU = r4(r3, r1)
		r4 = r1
		r1 = (r1 + r3["length"])
		r2++
		r2 = r2
	}
	return r0
}
function func_unknown_1222026(a0, a1)
{
	r3 = a0["length"]
	if (r3 === 0)
		|| (a1 === 0)
	{
		return ""
	}
	r3 = a0["length"]
	ACCU = r3 === 1
	if (r3 === 1)
	{
		ACCU = a0[0]
	}
	else
	{
		ACCU = Buffer[<invalid-map:636e6f63](a0, a1)
	}
	r0 = ACCU
	r1 = r0["length"]
	if (r1 > 2)
	r3 = r0[0]
		&& (r3 === 239)
	r3 = r0[1]
		&& (r3 === 187)
	r3 = r0[2]
	ACCU = r3 === 191
		&& (r3 === 191)
	{
		ACCU = 3
	}
	else
	{
		ACCU = 0
	}
	r2 = ACCU
	r3 = r0["utf8Slice"]
	return r3(r2, r1)
}
function func_unknown_1221704(a0)
{
	if (a0[<undefined] == null)
	{
		return undefined
	}
	r7 = a0["stream"]
	r0 = r7["_readableState"]
	if (r0["bufferIndex"])
	{
		r4 = r0["bufferIndex"]
		r7 = r0["buffer"]
		r5 = r7["length"]
		r6 = r4
		ACCU = r6
		while (true)
		{
			if (!r6 < r5) break
			r9 = r0["buffer"]
			r9 = r9[r6]
			ACCU = Scope[1][2241](a0, r9)
			r6++
			r6 = r6
		}
	}
	else
	{
		r9 = r0["buffer"]
		r8 = GetIterator(r9)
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
				r1 = r14
				r3 = r1
				ACCU = Scope[1][2241](a0, r1)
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
	if (r0["endEmitted"])
	{
		r8 = this[Scope[1][2227]]
		ACCU = Scope[1][2240](r8)
	}
	else
	{
		r8 = a0["stream"]
		r7 = r8["on"]
		r9 = "end"
		ACCU = r7(r9, func_unknown_1221954)
	}
	r8 = a0["stream"]
	r7 = r8["resume"]
	ACCU = r7()
	while (true)
	{
		r8 = a0["stream"]
		r7 = r8["read"]
		if (r7() == null) break
	}
	return undefined
}
function func_unknown_1221954()
{
	r1 = this[Scope[1][2227]]
	ACCU = Scope[1][2240](r1)
	return undefined
}
async function func_unknown_1221260(a0, a1)
{
	r1 = Scope[1]
	Scope[717][3] = a0
	ACCU = a1
	Scope[717][2] = a1
	r2 = <closure>
	r3 = this
	r0 = a1
	r2 = <context>
	try
	{
		r4 = !(Scope[717][3][Scope[1][2227]])
		ACCU = Scope[1][2220](r4)
		ACCU = Promise
		r4 = new Promise(func_unknown_1221296)
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1221296(a0, a1)
{
	r1 = Scope[717]
	Scope[718][3] = a0
	Scope[718][2] = a1
	if (Scope[1][2235](Scope[717][3]))
	{
		if (Scope[717][3]["_readableState"]["destroyed"])
			&& (Scope[717][3]["_readableState"]["closeEmitted"] === false)
		{
			r5 = "error"
			r3 = Scope[717][3]["on"](r5, func_unknown_1221386)
			r2 = r3["on"]
			r4 = <undefined
			ACCU = r2(r4, func_unknown_1221408)
		}
		else
		{
			ACCU = Scope[717][3]["_readableState"]["errored"]
			if (!Scope[717][3]["_readableState"]["errored"] == undefined)
			{
				r4 = "unusable"
				ACCU = TypeError
				ACCU = new TypeError(r4)
			}
			r3 = ACCU
			ACCU = Scope[718][2](r3)
		}
	}
	else
	{
		ACCU = <undefined(func_unknown_1221504)
	}
	return undefined
}
function func_unknown_1221504()
{
	{"type": <uninitialized_value, "stream": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value, "length": 0, <undefined: []}["type"] = Scope[717][2]
	{"type": <uninitialized_value, "stream": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value, "length": 0, <undefined: []}["stream"] = Scope[717][3]
	{"type": <uninitialized_value, "stream": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value, "length": 0, <undefined: []}["resolve"] = Scope[718][3]
	{"type": <uninitialized_value, "stream": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value, "length": 0, <undefined: []}["reject"] = Scope[718][2]
	Scope[717][3][Scope[1][2227]] = {"type": <uninitialized_value, "stream": <uninitialized_value, "resolve": <uninitialized_value, "reject": <uninitialized_value, "length": 0, <undefined: []}
	r3 = "error"
	r1 = Scope[717][3]["on"](r3, func_unknown_1221590)
	r0 = r1["on"]
	r2 = <undefined
	ACCU = r0(r2, func_unknown_1221630)
	ACCU = Scope[1][2237](Scope[717][3][Scope[1][2227]])
	return undefined
}
function func_unknown_1221630()
{
	r0 = this[Scope[1][2227]]
	if (!(r0[<undefined] === null))
	{
		r1 = this[Scope[1][2227]]
		r2 = new Scope[1][2221](Scope[1][2242])
		ACCU = Scope[1][2242](r1, r2)
	}
	return undefined
}
function func_unknown_1221590(a0)
{
	r1 = this[Scope[1][2227]]
	ACCU = Scope[1][2242](r1, a0)
	return undefined
}
function func_unknown_1221408()
{
	r2 = "unusable"
	ACCU = TypeError
	r1 = new TypeError(r2)
	ACCU = Scope[718][2](r1)
	return undefined
}
function func_unknown_1221386(a0)
{
	ACCU = Scope[718][2](a0)
	return undefined
}
function func_unknown_1221206(a0)
{
	ACCU = Scope[1][2225]["isDisturbed"](a0)
	if (!Scope[1][2225]["isDisturbed"](a0))
	{
		ACCU = Scope[1][2234](a0)
	}
	return ACCU
}
function func_unknown_1221151(a0)
{
	ACCU = a0[Scope[1][2229]]
	if (a0[Scope[1][2229]])
	{
		r0 = a0[Scope[1][2229]]
		r0 = r0["locked"]
		ACCU = r0 === true
	}
	if (!ACCU)
	{
		ACCU = a0[Scope[1][2227]]
	}
	return ACCU
}
function func_unknown_1217335(a0, a1)
{
	if (a1)
	r0 = a1["connections"]
	ACCU = r0 === 1
		&& (r0 === 1)
	{
		ACCU = Scope[1][2209]
		r1 = a0
		r2 = a1
		ACCU = new Scope[1][2209](r1, r2)
	}
	else
	{
		ACCU = Scope[1][2208]
		r1 = a0
		r2 = a1
		ACCU = new Scope[1][2208](r1, r2)
	}
	return ACCU
}
function func_unknown_1215900(a0, a1)
{
	ACCU = Scope[1][2194]
	r1 = a0
	r2 = a1
	return new Scope[1][2194](r1, r2)
}
function func_unknown_1211851(a0, a1)
{
	r2 = Scope[1]
	Scope[719][2] = a0
	while (true)
	{
		if (Scope[719][2]["destroyed"])
		{
			ACCU = Scope[None][2105](Scope[719][2][Scope[None][2121]] === 0)
			return undefined
		}
		if (Scope[719][2][Scope[None][2153]])
		{
			if (!Scope[719][2][Scope[None][2122]])
			{
				ACCU = Scope[719][2][Scope[None][2153]]()
				Scope[719][2][Scope[None][2153]] = null
				return undefined
			}
		}
		if (Scope[719][2][Scope[None][2147]])
		{
			ACCU = Scope[719][2][Scope[None][2147]]["resume"]()
		}
		if (Scope[719][2][Scope[None][2118]])
		{
			Scope[719][2][Scope[None][2125]] = 2
		}
		else
		{
			if (Scope[719][2][Scope[None][2125]] === 2)
			{
				if (a1)
				{
					Scope[719][2][Scope[None][2125]] = 1
					ACCU = <undefined(func_unknown_1212036)
				}
				else
				{
					ACCU = Scope[None][2159](Scope[719][2])
				}
				continue
			}
		}
		if (Scope[719][2][Scope[None][2121]] === 0)
		ACCU = Scope[None][2155](Scope[719][2])
		if (!Scope[None][2155](Scope[719][2]))
		{
			ACCU = 1
		}
			|| (Scope[719][2][Scope[None][2120]] >= ACCU)
		{
			return undefined
		}
		if (Scope[719][2][Scope[None][2115]]["protocol"] === "https:")
		{
			if (!Scope[719][2][Scope[None][2116]] === Scope[719][2][Scope[None][2123]][Scope[719][2][Scope[None][2128]]]["servername"])
			{
				if (Scope[719][2][Scope[None][2120]] > 0)
				{
					return undefined
				}
				Scope[719][2][Scope[None][2116]] = Scope[719][2][Scope[None][2123]][Scope[719][2][Scope[None][2128]]]["servername"]
				if (!Scope[719][2][Scope[None][2147]] == null)
				{
					r6 = "servername changed"
					ACCU = Scope[None][2112]
					r5 = new Scope[None][2112](r6)
					ACCU = Scope[719][2][Scope[None][2147]]["destroy"](r5, func_unknown_1212269)
				}
			}
		}
		if (Scope[719][2][Scope[None][2124]])
		{
			return undefined
		}
		if (!Scope[719][2][Scope[None][2147]])
		{
			ACCU = Scope[None][2158](Scope[719][2])
			return undefined
		}
		if (Scope[719][2][Scope[None][2147]]["destroyed"])
			|| (Scope[719][2][Scope[None][2147]]["busy"](Scope[719][2][Scope[None][2123]][Scope[719][2][Scope[None][2128]]]))
		{
			return undefined
		}
		if (!Scope[719][2][Scope[None][2123]][Scope[719][2][Scope[None][2128]]]["aborted"])
		{
			if (Scope[719][2][Scope[None][2147]][<undefined](Scope[719][2][Scope[None][2123]][Scope[719][2][Scope[None][2128]]]))
			{
				r5 = Number(Scope[719][2][Scope[None][2128]])
				Number(Scope[719][2][Scope[None][2128]])++
				r6 = Number(Scope[719][2][Scope[None][2128]])
				Scope[719][2][Scope[None][2128]] = Number(Scope[719][2][Scope[None][2128]])
				ACCU = r5
				continue
			}
		}
		ACCU = Scope[719][2][Scope[None][2123]][<invalid-map:696c7073](Scope[719][2][Scope[None][2128]], 1)
	}
}
function func_unknown_1212269()
{
	Scope[719][2][Scope[1][2147]] = null
	ACCU = Scope[1][2160](Scope[719][2])
	return undefined
}
function func_unknown_1212036()
{
	return Scope[1][2159](Scope[719][2])
}
function func_unknown_1211739(a0, a1)
{
	r0 = a0[Scope[1][2119]]
	if (!(r0 === 2))
	{
		a0[Scope[1][2119]] = 2
		ACCU = Scope[1][2161](a0, a1)
		a0[Scope[1][2119]] = 0
		r0 = a0[Scope[1][2129]]
		if (r0 > 256)
		{
			r1 = a0[Scope[1][2123]]
			r0 = r1[<invalid-map:696c7073]
			r3 = a0[Scope[1][2129]]
			ACCU = r0(0, r3)
			r2 = a0[Scope[1][2128]]
			a0[Scope[1][2128]] = (r2 - a0[Scope[1][2129]])
			a0[Scope[1][2129]] = 0
			ACCU = 0
		}
	}
	return undefined
}
function func_unknown_1211690(a0)
{
	a0[Scope[1][2125]] = 0
	r0 = a0["emit"]
	r2 = "drain"
	r3 = a0[Scope[1][2115]]
	[0][0] = a0
	r1 = a0
	ACCU = r0(r2, r3, [0])
	return undefined
}
async function func_unknown_1210227(a0)
{
	r8 = Scope[1]
	Scope[720][2] = a0
	r9 = <closure>
	r10 = this
	r0 = a0
	Scope[720][3] = null
	Scope[720][4] = null
	Scope[720][5] = null
	ACCU = null
	Scope[720][6] = null
	r9 = <context>
	try
	{
		r11 = !(Scope[720][2][Scope[1][2124]])
		ACCU = Scope[1][2105](r11)
		r11 = !(Scope[720][2][Scope[1][2147]])
		ACCU = Scope[1][2105](r11)
		Scope[720][3] = Scope[720][2][Scope[1][2115]]["host"]
		Scope[720][4] = Scope[720][2][Scope[1][2115]]["hostname"]
		Scope[720][5] = Scope[720][2][Scope[1][2115]]["protocol"]
		Scope[720][6] = Scope[720][2][Scope[1][2115]]["port"]
		if (Scope[720][4][0] === "[")
		{
			r12 = "]"
			r6 = Scope[720][4][<invalid-map:65646e69](r12)
			r11 = !(r6 === -1)
			ACCU = Scope[1][2105](r11)
			r7 = Scope[720][4][<invalid-map:73627573](1, r6)
			r11 = Scope[1][2106]["isIP"](r7)
			ACCU = Scope[1][2105](r11)
			Scope[720][4] = r7
		}
		r11 = Scope[1][2124]
		Scope[720][2][Scope[1][2124]] = true
		ACCU = Scope[1][2109]["beforeConnect"]["hasSubscribers"]
		if (Scope[1][2109]["beforeConnect"]["hasSubscribers"])
		{
			r11 = Scope[1][2109]["beforeConnect"]
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["host"] = Scope[720][3]
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["hostname"] = Scope[720][4]
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["protocol"] = Scope[720][5]
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["port"] = Scope[720][6]
			ACCU = Scope[720][2][Scope[1][2147]] == null
			if (Scope[720][2][Scope[1][2147]] == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = Scope[720][2][Scope[1][2147]]["version"]
			}
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["version"] = ACCU
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["servername"] = Scope[720][2][Scope[1][2116]]
			{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["localAddress"] = Scope[720][2][Scope[1][2144]]
			{"connectParams": <uninitialized_value, "connector": <uninitialized_value}["connectParams"] = {"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}
			{"connectParams": <uninitialized_value, "connector": <uninitialized_value}["connector"] = Scope[720][2][Scope[1][2139]]
			ACCU = Scope[1][2109]["beforeConnect"]["publish"]({"connectParams": <uninitialized_value, "connector": <uninitialized_value})
		}
		r10 = <context>
		try
		{
			ACCU = Promise
			r12 = new Promise(func_unknown_1210648)
			r11 = r0
			r11 = await r12
			r12 = _GeneratorGetResumeMode(r0)
			ACCU = r12 === 0
			if (!r12 === 0)
			{
				throw r11
				r5 = r11
				if (Scope[720][2]["destroyed"])
				{
					r13 = r5["on"]
					r15 = "error"
					r13 = r13(r15, Scope[1][2154])
					r14 = new Scope[1][2113](r0)
					ACCU = Scope[1][2108]["destroy"](r13, r14)
					r12 = undefined
					r11 = r0
					return r12
					ACCU = Scope[1][2105](r5)
					r11 = <context>
					try
					{
						r14 = r5["alpnProtocol"]
						ACCU = r14 === "h2"
						if (r14 === "h2")
						{
							r15 = Scope[1][2151](Scope[720][2], r5)
							r14 = r0
							r14 = await r15
							r15 = _GeneratorGetResumeMode(r0)
							if (!r15 === 0)
							{
								throw r14
								ACCU = r14
							}
							else
							{
								r15 = Scope[1][2150](Scope[720][2], r5)
								r14 = r0
								r14 = await r15
								r15 = _GeneratorGetResumeMode(r0)
								if (!r15 === 0)
								{
									throw r14
									Scope[720][2][Scope[1][2147]] = r14
								}
							}
						}
					}
					catch
					{
						r12 = ACCU
						ACCU = null
						r12 = Scope[720]
						r14 = r5["destroy"]
						r14 = r14()
						r13 = r14["on"]
						r15 = "error"
						ACCU = r13(r15, Scope[1][2154])
						throw Scope[721][2]
					}
					Scope[720][2][Scope[1][2124]] = false
					r5[Scope[1][2142]] = 0
					r5[Scope[1][2141]] = Scope[720][2][Scope[1][2141]]
					r5[Scope[1][2117]] = Scope[720][2]
					r5[Scope[1][2130]] = null
					if (Scope[1][2109]["connected"]["hasSubscribers"])
					{
						{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["host"] = Scope[720][3]
						{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["hostname"] = Scope[720][4]
						{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["protocol"] = Scope[720][5]
						{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["port"] = Scope[720][6]
						if (Scope[720][2][Scope[1][2147]] == null)
						{
							ACCU = undefined
						}
						else
						{
							{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["version"] = Scope[720][2][Scope[1][2147]]["version"]
							{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["servername"] = Scope[720][2][Scope[1][2116]]
							{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["localAddress"] = Scope[720][2][Scope[1][2144]]
							{"connectParams": <uninitialized_value, "connector": <uninitialized_value, "socket": <uninitialized_value}["connectParams"] = {"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}
							{"connectParams": <uninitialized_value, "connector": <uninitialized_value, "socket": <uninitialized_value}["connector"] = Scope[720][2][Scope[1][2139]]
							{"connectParams": <uninitialized_value, "connector": <uninitialized_value, "socket": <uninitialized_value}["socket"] = r5
							ACCU = Scope[1][2109]["connected"]["publish"]({"connectParams": <uninitialized_value, "connector": <uninitialized_value, "socket": <uninitialized_value})
							r13 = "connect"
							[0][0] = Scope[720][2]
							ACCU = Scope[720][2]["emit"](r13, Scope[720][2][Scope[1][2115]], [0])
						}
					}
				}
			}
		}
		catch
		{
			r11 = ACCU
			ACCU = null
			r11 = Scope[720]
			if (Scope[720][2]["destroyed"])
			{
				r13 = undefined
				r12 = r0
				return r13
			}
			Scope[720][2][Scope[1][2124]] = false
			if (Scope[1][2109]["connectError"]["hasSubscribers"])
			{
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["host"] = Scope[720][3]
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["hostname"] = Scope[720][4]
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["protocol"] = Scope[720][5]
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["port"] = Scope[720][6]
				ACCU = Scope[720][2][Scope[1][2147]] == null
				if (Scope[720][2][Scope[1][2147]] == null)
				{
					ACCU = undefined
				}
				else
				{
					ACCU = Scope[720][2][Scope[1][2147]]["version"]
				}
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["version"] = ACCU
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["servername"] = Scope[720][2][Scope[1][2116]]
				{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["localAddress"] = Scope[720][2][Scope[1][2144]]
				{"connectParams": <uninitialized_value, "connector": <uninitialized_value, "error": <uninitialized_value}["connectParams"] = {"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "version": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}
				{"connectParams": <uninitialized_value, "connector": <uninitialized_value, "error": <uninitialized_value}["connector"] = Scope[720][2][Scope[1][2139]]
				{"connectParams": <uninitialized_value, "connector": <uninitialized_value, "error": <uninitialized_value}["error"] = Scope[722][2]
				ACCU = Scope[1][2109]["connectError"]["publish"]({"connectParams": <uninitialized_value, "connector": <uninitialized_value, "error": <uninitialized_value})
			}
			if (Scope[722][2]["code"] === "ERR_TLS_CERT_ALTNAME_INVALID")
			{
				ACCU = Scope[1][2105](Scope[720][2][Scope[1][2120]] === 0)
				while (true)
				{
					if (!Scope[None][2][Scope[None][2121]] > 0) break
					if (!Scope[None][2][Scope[None][2123]][Scope[None][2][Scope[None][2128]]]["servername"] === Scope[None][2][Scope[None][2116]]) break
					r15 = Number(Scope[None][2][Scope[None][2128]])
					Number(Scope[None][2][Scope[None][2128]])++
					r16 = Number(Scope[None][2][Scope[None][2128]])
					Scope[None][2][Scope[None][2128]] = Number(Scope[None][2][Scope[None][2128]])
					ACCU = Scope[None][2108]["errorRequest"](Scope[None][2], Scope[None][2][Scope[None][2123]][r15], Scope[722][2])
				}
			}
			else
			{
				ACCU = Scope[1][2157](Scope[720][2], Scope[722][2])
			}
			r14 = "connectionError"
			[0][0] = Scope[720][2]
			ACCU = Scope[720][2]["emit"](r14, Scope[720][2][Scope[1][2115]], [0], Scope[722][2])
			ACCU = Scope[720]
		}
		ACCU = Scope[720][2][Scope[1][2149]]()
		r11 = undefined
		r10 = r0
		ACCU = r11
		return r11
	}
	catch {}
	r11 = ACCU
	r10 = r0
	return r11
}
function func_unknown_1210648(a0, a1)
{
	r0 = Scope[720]
	Scope[723][3] = a0
	Scope[723][2] = a1
	{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["host"] = Scope[720][3]
	{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["hostname"] = Scope[720][4]
	{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["protocol"] = Scope[720][5]
	{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["port"] = Scope[720][6]
	{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["servername"] = Scope[720][2][Scope[1][2116]]
	{"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}["localAddress"] = Scope[720][2][Scope[1][2144]]
	ACCU = Scope[720][2][Scope[1][2139]]({"host": <uninitialized_value, "hostname": <uninitialized_value, "protocol": <uninitialized_value, "port": <uninitialized_value, "servername": <uninitialized_value, "localAddress": <uninitialized_value}, func_unknown_1210736)
	return undefined
}
function func_unknown_1210736(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[723][2](a0)
	}
	else
	{
		ACCU = Scope[723][3](a1)
	}
	return undefined
}
function func_unknown_1210013(a0, a1)
{
	r3 = a0[Scope[1][2120]]
	if (r3 === 0)
	{
		r3 = a1["code"]
		if (!r3 === "UND_ERR_INFO")
		{
			r3 = a1["code"]
			if (!r3 === "UND_ERR_SOCKET")
			{
				r4 = a0[Scope[1][2128]]
				r4 = r4 === a0[Scope[1][2129]]
				ACCU = Scope[1][2105](r4)
				r4 = a0[Scope[1][2123]]
				r3 = r4[<invalid-map:696c7073]
				r5 = a0[Scope[1][2129]]
				r0 = r3(r5)
				r1 = 0
				while (true)
				{
					if (!r1 < r0["length"]) break
					r2 = r0[r1]
					r5 = a0
					r6 = r2
					r7 = a1
					ACCU = Scope[1][2108]["errorRequest"](r5, r6, r7)
					r1++
					r1 = r1
				}
				r4 = a0[Scope[1][2122]]
				r4 = r4 === 0
				ACCU = Scope[1][2105](r4)
			}
		}
	}
	return undefined
}
function func_unknown_1205513(a0)
{
	ACCU = a0[Scope[1][2131]]
	if (!a0[Scope[1][2131]] == undefined)
	{
		r0 = a0[Scope[1][2147]]
		ACCU = a0[Scope[1][2147]] == null
		if (a0[Scope[1][2147]] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["defaultPipelining"]
		}
		if (!ACCU == undefined)
		{
			ACCU = 1
		}
	}
	return ACCU
}
function func_unknown_1204462(a0)
{
	r0 = Scope[1]
	Scope[724][2] = null
	Scope[724][2] = a0["maxRedirections"]
	return func_unknown_1204491
}
function func_unknown_1204491(a0)
{
	r0 = Scope[724]
	Scope[725][2] = a0
	return func_unknown_1204502
}
function func_unknown_1204502(a0, a1)
{
	ACCU = a0["maxRedirections"]
	r2 = a0
	if (a0["maxRedirections"] == undefined)
	{
		ACCU = Scope[724][2]
	}
	r0 = ACCU
	if (!ACCU)
	{
		return Scope[725][2](a0, a1)
	}
	ACCU = Scope[1][2104]
	r4 = r0
	r5 = a0
	r6 = a1
	r1 = new Scope[1][2104](Scope[725][2], r4, r5, r6)
	r2 = { ...a0 }
	r2["maxRedirections"] = 0
	a0 = r2
	return Scope[725][2](a0, r1)
}
function func_unknown_1204171(a0, a1, a2)
{
	r0 = []
	r6 = Array
	r5 = Array[<invalid-map:72417369]
	if (Array[<invalid-map:72417369](a0))
	{
		r4 = 0
		while (true)
		{
			if (!r4 < a0["length"]) break
			r6 = a0[r4]
			r7 = a1
			r8 = a2
			if (Scope[1][2102](r6, r7, r8)) continue
			r5 = r0[<invalid-map:68737570]
			r7 = a0[r4]
			r8 = a0[(r4 + 1)]
			ACCU = r5(r7, r8)
			r4 = (r4 + 2)
		}
	}
	else
	{
		if (a0)
			&& (typeof(a0) == "object")
		{
			r7 = Object["keys"](a0)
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
					r1 = r12
					r3 = r1
					r13 = r1
					r14 = a1
					r15 = a2
					if (Scope[1][2102](r13, r14, r15)) continue
					r12 = r0[<invalid-map:68737570]
					r15 = a0[r3]
					ACCU = r12(r3, r15)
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
		}
		else
		{
			r6 = a0 == null
			r7 = "headers must be an object or an array"
			ACCU = Scope[1][2095](r6, r7)
		}
	}
	return r0
}
function func_unknown_1203869(a0, a1, a2)
{
	r1 = a0["length"]
	if (r1 === 4)
	{
		r1 = Scope[1][2093]["headerNameToString"](a0)
		return r1 === "host"
	}
	if (a1)
	{
		r2 = Scope[1][2093]["headerNameToString"](a0)
		r1 = r2[<invalid-map:72617473]
		r3 = "content-"
		if (r1(r3))
		{
			return true
		}
	}
	if (a2)
	{
		r1 = a0["length"]
		if (r1 === 13)
		r1 = a0["length"]
			|| (r1 === 6)
		r1 = a0["length"]
			|| (r1 === 19)
		{
			r0 = Scope[1][2093]["headerNameToString"](a0)
			ACCU = r0 === "authorization"
			if (!r0 === "authorization")
			{
				ACCU = r0 === <undefined
				if (!r0 === <undefined)
				{
					ACCU = r0 === "proxy-authorization"
				}
			}
			return ACCU
		}
	}
	return false
}
function func_unknown_1203714(a0, a1)
{
	r1 = Scope[1][2098][<invalid-map:65646e69](a0)
	if (r1 === -1)
	{
		return null
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a1["length"]) break
		r1 = a1[r0]
		r1 = r1["length"]
		if (!r1 === 8) continue
		r3 = a1[r0]
		r1 = Scope[1][2093]["headerNameToString"](r3)
		if (!r1 === <undefined) continue
		return a1[(r0 + 1)]
		r0 = (r0 + 2)
	}
	return undefined
}
async function func_unknown_1200902(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r7 = Scope[1]
	Scope[726][2] = a5
	r8 = <closure>
	r9 = this
	r0 = a5
	Scope[726][3] = null
	ACCU = func_unknown_1200998
	r8 = <context>
	try
	{
		ACCU = !(a6 === 0)
		if (!!(a6 === 0))
		{
			r10 = a3[Scope[1][2057]]
			ACCU = r10 === 0
		}
		r10 = ACCU
		r11 = "iterator body cannot be pipelined"
		ACCU = Scope[1][2047](r10, r11)
		Scope[726][3] = null
		r2 = func_unknown_1201037
		r10 = a1["on"]
		r12 = <undefined
		r10 = r10(r12, func_unknown_1200998)
		r9 = r10["on"]
		r11 = "drain"
		ACCU = r9(r11, func_unknown_1200998)
		ACCU = null
		r11 = null
		r12 = <context>
		try
		{
			r13 = <context>
			try
			{
				ACCU = a2[Symbol.asyncIterator]
				r16 = a2
				if (!a2[Symbol.asyncIterator] == undefined)
				{
					r17 = a2[Symbol.asyncIterator]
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
								r3 = r21
								r5 = r3
								if (Scope[726][2][Scope[None][2062]])
								{
									throw Scope[726][2][Scope[None][2062]]
									r21 = a1[<undefined]
									r6 = r21(r5)
									r21 = a4["onBodySent"]
									ACCU = r21(r5)
									if (r6) continue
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
										r14 = a1["end"]
										ACCU = r14()
										r14 = a4["onRequestSent"]
										ACCU = r14()
										if (!a7)
										{
											Scope[726][2][Scope[1][2055]] = true
											ACCU = true
											r14 = a3[Scope[1][2068]]
											ACCU = r14()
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
				r14 = ACCU
				ACCU = null
				r14 = Scope[726]
				ACCU = a0(Scope[727][2])
				ACCU = Scope[726]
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
		r14 = a1["off"]
		r16 = <undefined
		r14 = r14(r16, func_unknown_1200998)
		r13 = r14["off"]
		r15 = "drain"
		ACCU = r13(r15, func_unknown_1200998)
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
