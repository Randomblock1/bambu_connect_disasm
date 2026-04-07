	if (Scope[1297][9](a0))
	{
		return a0
	}
	if (Scope[1297][7](a0))
	{
		{"readable": <uninitialized_value}["readable"] = a0
		return Scope[1297][27]({"readable": <uninitialized_value})
	}
	if (Scope[1297][8](a0))
	{
		{"writable": <uninitialized_value}["writable"] = a0
		return Scope[1297][27]({"writable": <uninitialized_value})
	}
	if (Scope[1297][6](a0))
	{
		return Scope[1297][27]({"writable": <false, "readable": <false})
	}
	if (Scope[1297][10](a0))
	{
		{"readable": <uninitialized_value}["readable"] = Scope[1297][17]["fromWeb"](a0)
		return Scope[1297][27]({"readable": <uninitialized_value})
	}
	if (Scope[1297][11](a0))
	{
		{"writable": <uninitialized_value}["writable"] = Scope[1297][18]["fromWeb"](a0)
		return Scope[1297][27]({"writable": <uninitialized_value})
	}
	if (typeof(a0) == "function")
	{
		r8 = Scope[1297]
		Scope[1298][2] = null
		r9 = Scope[1297][26](a0)
		r4 = r9["value"]
		r5 = r9[<undefined]
		Scope[1298][2] = r9["final"]
		r6 = r9["destroy"]
		if (Scope[1297][5](r4))
		{
			{"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = r5
			{"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["final"] = Scope[1298][2]
			{"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = r6
			r11 = r4
			return Scope[1297][20](Scope[1297][25], r11, {"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value})
		}
		ACCU = r4 == null
		if (r4 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r4["then"]
		}
		r7 = ACCU
		if (typeof(ACCU) == "function")
		{
			r9 = Scope[1298]
			Scope[1299][2] = null
			Scope[1299][3] = null
			Scope[1299][2] = undefined
			r11 = r7
			r12 = r4
			Scope[1299][3] = Scope[1297][24](r11, r12, func_unknown_253013, func_unknown_253059)
			{"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = r5
			{"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["final"] = func_unknown_253127
			{"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = r6
			ACCU = Scope[1297][25]
			Scope[1299][2] = new Scope[1297][25]({"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value})
			return new Scope[1297][25]({"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value})
		}
		r10 = "Iterable, AsyncIterable or AsyncFunction"
		ACCU = Scope[1297][15]
		r11 = a1
		r12 = r4
		throw new Scope[1297][15](r10, r11, r12)
	}
	if (Scope[1297][22](a0))
	{
		r9 = a0["arrayBuffer"]
		r9 = r9()
		return <closure>(r9)
	}
	if (Scope[1297][5](a0))
	{
		r10 = a0
		return Scope[1297][20](Scope[1297][25], r10, {"objectMode": <true, "writable": <false})
	}
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["readable"]
	}
	r9 = ACCU
	if (Scope[1297][10](r9))
	{
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["writable"]
		}
		r9 = ACCU
		if (Scope[1297][11](r9))
		{
			return Scope[1297][25]["fromWeb"](a0)
		}
	}
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["writable"]
	}
	if (typeof(ACCU) == "object")
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["readable"]
	}
		|| (typeof(ACCU) == "object")
	{
		if (!a0 == null)
		ACCU = a0["readable"]
			&& (a0["readable"])
		{
			ACCU = a0 == null
			if (a0 == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = a0["readable"]
			}
			r9 = ACCU
			ACCU = Scope[1297][7](r9)
			if (Scope[1297][7](r9))
			{
				if (a0 == null)
				{
					ACCU = undefined
				}
				else
				{
					ACCU = a0["readable"]
				}
			}
			else
			{
				r9 = a0["readable"]
				ACCU = <closure>(r9)
			}
		}
		else
		{
			ACCU = undefined
		}
		r2 = ACCU
		if (!a0 == null)
		ACCU = a0["writable"]
			&& (a0["writable"])
		{
			ACCU = a0 == null
			if (a0 == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = a0["writable"]
			}
			r9 = ACCU
			ACCU = Scope[1297][8](r9)
			if (Scope[1297][8](r9))
			{
				if (a0 == null)
				{
					ACCU = undefined
				}
				else
				{
					ACCU = a0["writable"]
				}
			}
			else
			{
				r9 = a0["writable"]
				ACCU = <closure>(r9)
			}
		}
		else
		{
			ACCU = undefined
		}
		r3 = ACCU
		{"readable": <uninitialized_value, "writable": <uninitialized_value}["readable"] = r2
		{"readable": <uninitialized_value, "writable": <uninitialized_value}["writable"] = r3
		return Scope[1297][27]({"readable": <uninitialized_value, "writable": <uninitialized_value})
	}
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["then"]
	}
	r0 = ACCU
	if (typeof(ACCU) == "function")
	{
		r8 = Scope[1297]
		Scope[1300][2] = null
		Scope[1300][2] = undefined
		r10 = r0
		r11 = a0
		ACCU = Scope[1297][24](r10, r11, func_unknown_253844, func_unknown_253881)
		{"objectMode": <true, "writable": <false, "read": <uninitialized_value}["read"] = func_unknown_253933
		ACCU = Scope[1297][25]
		Scope[1300][2] = new Scope[1297][25]({"objectMode": <true, "writable": <false, "read": <uninitialized_value})
		return new Scope[1297][25]({"objectMode": <true, "writable": <false, "read": <uninitialized_value})
	}
	ACCU = Scope[1297][14]
	r9 = a1
	r11 = a0
	throw new Scope[1297][14](r9, [<undefined, <undefined, <undefined, "Stream", "Iterable", "AsyncIterable", "Function", "{ readable, writable } pair", "Promise"], r11)
}
function func_unknown_253933()
{
	return undefined
}
function func_unknown_253881(a0)
{
	ACCU = Scope[1297][16](Scope[1300][2], a0)
	return undefined
}
function func_unknown_253844(a0)
{
	if (!(a0 == null))
	{
		ACCU = Scope[1300][2][<invalid-map:68737570](a0)
	}
	ACCU = Scope[1300][2][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_253127(a0)
{
	r0 = Scope[1299]
	Scope[1301][2] = a0
	ACCU = Scope[1298][2](func_unknown_253133)
	return undefined
}
function func_unknown_253133()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = <context>
		try
		{
			r3 = r0
			r3 = await Scope[1299][3]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				ACCU = Scope[1297][2]["nextTick"](Scope[1301][2], null)
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1301]
			ACCU = Scope[1297][2]["nextTick"](Scope[1301][2], Scope[1302][2])
			ACCU = Scope[1301]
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
function func_unknown_253059(a0)
{
	ACCU = Scope[1297][16](Scope[1299][2], a0)
	return undefined
}
function func_unknown_253013(a0)
{
	if (!a0 == null)
	{
		r1 = "nully"
		r2 = <undefined
		ACCU = Scope[1297][15]
		r3 = a0
		throw new Scope[1297][15](r1, r2, r3)
	}
	return undefined
}
function func_unknown_252273(a0)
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
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["readable"]
	}
	r3 = ACCU
	if (r3 === false)
	{
		r3 = this["_readableState"]
		r3["readable"] = false
		r3 = this["_readableState"]
		r3["ended"] = true
		r3 = this["_readableState"]
		r3["endEmitted"] = true
		ACCU = true
	}
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["writable"]
	}
	r3 = ACCU
	if (r3 === false)
	{
		r3 = this["_writableState"]
		r3["writable"] = false
		r3 = this["_writableState"]
		r3["ending"] = true
		r3 = this["_writableState"]
		r3["ended"] = true
		r3 = this["_writableState"]
		r3["finished"] = true
		ACCU = true
	}
	return this
}
function func_unknown_252150(a0)
{
	return false
}
function func_unknown_252115(a0)
{
	return a0 instanceof Scope[1297][21]
}
function func_unknown_254519(a0)
{
	r0 = Scope[1297]
	Scope[1303][2] = null
	Scope[1303][3] = null
	Scope[1303][4] = null
	Scope[1303][5] = null
	Scope[1303][6] = null
	Scope[1303][7] = null
	Scope[1303][8] = null
	Scope[1303][9] = null
	Scope[1303][10] = null
	Scope[1303][11] = func_unknown_254663
	if (a0["readable"])
	r1 = a0["readable"]
	ACCU = typeof(r1["read"]) == "function"
		&& (!typeof(r1["read"]) == "function")
	{
		r3 = a0["readable"]
		ACCU = Scope[1297][17]["wrap"](r3)
	}
	else
	{
		ACCU = a0["readable"]
	}
	Scope[1303][2] = ACCU
	Scope[1303][3] = a0["writable"]
	//ToBoolean
	Scope[1303][4] = Scope[1297][3](Scope[1303][2])
	//ToBoolean
	Scope[1303][5] = Scope[1297][4](Scope[1303][3])
	Scope[1303][6] = undefined
	Scope[1303][7] = undefined
	Scope[1303][8] = undefined
	Scope[1303][9] = undefined
	Scope[1303][10] = undefined
	ACCU = !(Scope[1303][2] == null)
	if (!(Scope[1303][2] == null))
	{
		ACCU = Scope[1303][2]["readableObjectMode"]
	}
	//ToBoolean
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["readableObjectMode"] = ACCU
	ACCU = !(Scope[1303][3] == null)
	if (!(Scope[1303][3] == null))
	{
		ACCU = Scope[1303][3]["writableObjectMode"]
	}
	//ToBoolean
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["writableObjectMode"] = ACCU
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["readable"] = Scope[1303][4]
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["writable"] = Scope[1303][5]
	ACCU = Scope[1297][25]
	Scope[1303][10] = new Scope[1297][25]({"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value})
	if (Scope[1303][5])
	{
		ACCU = Scope[1297][12](Scope[1303][3], func_unknown_254861)
		Scope[1303][10]["_write"] = func_unknown_254904
		Scope[1303][10]["_final"] = func_unknown_254951
		r3 = "drain"
		ACCU = Scope[1303][3]["on"](r3, func_unknown_254989)
		r3 = "finish"
		ACCU = Scope[1303][3]["on"](r3, func_unknown_255044)
	}
	if (Scope[1303][4])
	{
		ACCU = Scope[1297][12](Scope[1303][2], func_unknown_255086)
		r3 = "readable"
		ACCU = Scope[1303][2]["on"](r3, func_unknown_255136)
		r3 = "end"
		ACCU = Scope[1303][2]["on"](r3, func_unknown_255188)
		Scope[1303][10]["_read"] = func_unknown_255222
		ACCU = func_unknown_255222
	}
	Scope[1303][10]["_destroy"] = func_unknown_255323
	return Scope[1303][10]
}
function func_unknown_255323(a0, a1)
{
	if (!(a0))
	{
		if (!(Scope[1303][9] === null))
		{
			a0 = new Scope[1297][13](Scope[1297][13])
		}
	}
	ACCU = Scope[1303][8]
	Scope[1303][8] = null
	ACCU = Scope[1303][6]
	Scope[1303][6] = null
	ACCU = Scope[1303][7]
	Scope[1303][7] = null
	if (Scope[1303][9] == null)
	{
		ACCU = a1(a0)
	}
	else
	{
		Scope[1303][9] = a1
		ACCU = Scope[1297][16](Scope[1303][3], a0)
		ACCU = Scope[1297][16](Scope[1303][2], a0)
	}
	return undefined
}
function func_unknown_255222()
{
	while (true)
	{
		r0 = Scope[1303][2]["read"]()
		if (Scope[1303][2]["read"]() == null)
		{
			ACCU = Scope[1303][8]
			Scope[1303][8] = Scope[1303][10]["_read"]
			return undefined
		}
		if (Scope[1303][10][<invalid-map:68737570](r0)) continue
		return undefined
	}
}
function func_unknown_255188()
{
	ACCU = Scope[1303][10][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_255136()
{
	if (Scope[1303][8])
	{
		Scope[1303][8] = null
		ACCU = Scope[1303][8]()
	}
	return undefined
}
function func_unknown_255086(a0)
{
	ACCU = Scope[1303][4]
	Scope[1303][4] = false
	if (a0)
	{
		ACCU = Scope[1297][16](Scope[1303][2], a0)
	}
	ACCU = Scope[1303][11](a0)
	return undefined
}
function func_unknown_255044()
{
	if (Scope[1303][7])
	{
		Scope[1303][7] = null
		ACCU = Scope[1303][7]()
	}
	return undefined
}
function func_unknown_254989()
{
	if (Scope[1303][6])
	{
		Scope[1303][6] = null
		ACCU = Scope[1303][6]()
	}
	return undefined
}
function func_unknown_254951(a0)
{
	ACCU = Scope[1303][3]["end"]()
	ACCU = Scope[1303][7]
	Scope[1303][7] = a0
	return undefined
}
function func_unknown_254904(a0, a1, a2)
{
	if (Scope[1303][3][<undefined](a0, a1))
	{
		ACCU = a2()
	}
	else
	{
		ACCU = Scope[1303][6]
		Scope[1303][6] = a2
	}
	return undefined
}
function func_unknown_254861(a0)
{
	ACCU = Scope[1303][5]
	Scope[1303][5] = false
	if (a0)
	{
		ACCU = Scope[1297][16](Scope[1303][2], a0)
	}
	ACCU = Scope[1303][11](a0)
	return undefined
}
function func_unknown_254663(a0)
{
	Scope[1303][9] = null
	if (Scope[1303][9])
	{
		ACCU = Scope[1303][9](a0)
	}
	else
	{
		if (a0)
		{
			ACCU = Scope[1303][10]["destroy"](a0)
		}
	}
	return undefined
}
function func_unknown_254098(a0)
{
	Scope[1304][2] = null
	Scope[1304][3] = null
	Scope[1304][4] = null
	Scope[1304][5] = null
	r1 = Scope[1297][19]()
	Scope[1304][2] = r1["promise"]
	Scope[1304][3] = r1["resolve"]
	Scope[1304][4] = new Scope[1297][23](Scope[1297])
	Scope[1304][5] = Scope[1304][4]["signal"]
	r3 = func_unknown_254186()
	{"signal": <uninitialized_value}["signal"] = Scope[1304][5]
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["value"] = a0(r3, {"signal": <uninitialized_value})
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = func_unknown_254382
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["final"] = func_unknown_254439
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = func_unknown_254486
	return {"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}
}
function func_unknown_254486(a0, a1)
{
	ACCU = Scope[1304][4]["abort"]()
	ACCU = a1(a0)
	return undefined
}
function func_unknown_254439(a0)
{
	Scope[1304][3] = null
	{"done": <true, "cb": <uninitialized_value}["cb"] = a0
	ACCU = Scope[1304][3]({"done": <true, "cb": <uninitialized_value})
	return undefined
}
function func_unknown_254382(a0, a1, a2)
{
	Scope[1304][3] = null
	{"chunk": <uninitialized_value, "done": <false, "cb": <uninitialized_value}["chunk"] = a0
	{"chunk": <uninitialized_value, "done": <false, "cb": <uninitialized_value}["cb"] = a2
	ACCU = Scope[1304][3]({"chunk": <uninitialized_value, "done": <false, "cb": <uninitialized_value})
	return undefined
}
async function* func_unknown_254186()
{
	r5 = <closure>
	r6 = this
	r0 = _CreateJSGeneratorObject(<closure>, r6)
	ACCU = null
	r7 = null
	r8 = <context>
	try
	{
		r9 = <context>
		try
		{
			r10 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r10
			}
			case (2):
			{
				throw r10
			}
			case (1):
			{
				r5 = 1
				r6 = r10
				break
			}
			case (0):
			{
				ACCU = r10
				while (true)
				{
					Scope[1304][2] = null
					r10 = r0
					r10 = _AsyncGeneratorAwait(r10, Scope[1304][2])
					r11 = _GeneratorGetResumeMode(r0)
					if (!r11 === 0)
					{
						throw r10
						r2 = r10["chunk"]
						r3 = r10["done"]
						r4 = r10["cb"]
						ACCU = Scope[1297][2]["nextTick"](r4)
						if (r3)
						{
							r6 = undefined
							r5 = 1
							break
							r10 = Scope[1304][5]
							ACCU = Scope[1304][5]["aborted"]
							if (Scope[1304][5]["aborted"])
							{
								r11 = undefined
								{"cause": <uninitialized_value}["cause"] = Scope[1304][5][<invalid-map:73616572]
								ACCU = Scope[1297][13]
								throw new Scope[1297][13](r11, {"cause": <uninitialized_value})
								r10 = Scope[1297][19]()
								Scope[1304][2] = r10["promise"]
								r11 = r10["resolve"]
								ACCU = Scope[1304][3]
								Scope[1304][3] = r11
								r10 = r0
								r11 = r2
								r10 = _AsyncGeneratorYieldWithAwait(r10, r11)
								switch (_GeneratorGetResumeMode(r0))
								default:
								{
									throw r10
								}
								case (2):
								{
									throw r10
								}
								case (1):
								{
									r5 = 1
									r6 = r10
									break
								}
								case (0):
								{}
								ACCU = r10
							}
							catch {}
							r10 = ACCU
							ACCU = null
							r10 = Scope[1304]
							r11 = r0
							ACCU = _AsyncGeneratorReject(r11, Scope[1305][2])
							r6 = Scope[1304]
							r5 = 2
						}
					}
				}
			}
		}
	}
	catch
	{
		r6 = ACCU
		r5 = 0
		r7 = null
	}
	ACCU = _GeneratorClose(r0)
	switch (r5)
	default:
	{
		ACCU = r7
		throw r6
	}
	case (1):
	{
		r9 = r0
		r10 = r6
		return _AsyncGeneratorResolve(r9, r10, true)
	}
	case (2):
	{}
	return r6
}
function func_unknown_241947()
{
	r6 = Scope[1]
	Scope[1306][2] = null
	Scope[1306][3] = null
	Scope[1306][4] = null
	Scope[1306][5] = null
	Scope[1306][6] = null
	Scope[1306][7] = null
	Scope[1306][8] = null
	Scope[1306][9] = null
	Scope[1306][10] = null
	Scope[1306][11] = null
	Scope[1306][12] = null
	Scope[1306][13] = null
	Scope[1306][14] = null
	Scope[1306][15] = null
	Scope[1306][16] = null
	Scope[1306][17] = null
	Scope[1306][18] = null
	Scope[1306][19] = null
	Scope[1306][20] = null
	Scope[1306][21] = null
	Scope[1306][22] = null
	Scope[1306][23] = func_unknown_242655
	Scope[1306][24] = null
	Scope[1306][25] = func_unknown_242694
	Scope[1306][26] = func_unknown_243534
	Scope[1306][27] = func_unknown_243795
	Scope[1306][28] = func_unknown_244460
	Scope[1306][29] = func_unknown_245463
	Scope[1306][30] = func_unknown_245889
	Scope[1306][31] = func_unknown_246067
	Scope[1306][32] = func_unknown_246120
	Scope[1306][33] = func_unknown_246676
	Scope[1306][34] = func_unknown_246766
	Scope[1306][35] = func_unknown_246928
	Scope[1306][36] = func_unknown_247282
	Scope[1306][37] = func_unknown_248520
	Scope[1306][38] = func_unknown_248688
	Scope[1306][39] = func_unknown_249008
	Scope[1306][40] = func_unknown_249166
	Scope[1306][41] = func_unknown_249322
	Scope[1306][42] = null
	Scope[1306][43] = null
	Scope[1306][44] = func_unknown_251480
	if (Scope[1][398])
	{
		return Scope[1][397]
	}
	Scope[1][398] = 1
	Scope[1306][2] = Scope[1][226]()
	r7 = Scope[1][350]()
	Scope[1306][3] = r7["ArrayPrototypeSlice"]
	Scope[1306][4] = r7["Error"]
	Scope[1306][5] = r7["FunctionPrototypeSymbolHasInstance"]
	r0 = r7["ObjectDefineProperty"]
	r1 = r7["ObjectDefineProperties"]
	r2 = r7["ObjectSetPrototypeOf"]
	Scope[1306][6] = r7["StringPrototypeToLowerCase"]
	r3 = r7["Symbol"]
	r4 = r7["SymbolHasInstance"]
	Scope[1][397] = Scope[1306][27]
	Scope[1306][27]["WritableState"] = Scope[1306][25]
	r7 = Scope[1][375]()
	Scope[1306][7] = r7["Stream"]
	Scope[1306][8] = Scope[1][26]["Buffer"]
	Scope[1306][9] = Scope[1][372]()
	r7 = Scope[1][378]()
	Scope[1306][10] = r7["addAbortSignal"]
	r7 = Scope[1][384]()
	Scope[1306][11] = r7["getHighWaterMark"]
	Scope[1306][12] = r7["getDefaultHighWaterMark"]
	r7 = Scope[1][357]()
	r7 = r7["codes"]
	Scope[1306][13] = r7["ERR_INVALID_ARG_TYPE"]
	Scope[1306][14] = r7["ERR_METHOD_NOT_IMPLEMENTED"]
	Scope[1306][15] = r7["ERR_MULTIPLE_CALLBACK"]
	Scope[1306][16] = r7["ERR_STREAM_CANNOT_PIPE"]
	Scope[1306][17] = r7["ERR_STREAM_DESTROYED"]
	Scope[1306][18] = r7["ERR_STREAM_ALREADY_FINISHED"]
	Scope[1306][19] = r7["ERR_STREAM_NULL_VALUES"]
	Scope[1306][20] = r7["ERR_STREAM_WRITE_AFTER_END"]
	Scope[1306][21] = r7["ERR_UNKNOWN_ENCODING"]
	Scope[1306][22] = Scope[1306][9]["errorOrDestroy"]
	ACCU = r2(Scope[1306][27]["prototype"], Scope[1306][7]["prototype"])
	ACCU = r2(Scope[1306][27], Scope[1306][7])
	r8 = "kOnFinished"
	Scope[1306][24] = r3(r8)
	Scope[1306][25]["prototype"]["getBuffer"] = func_unknown_243629
	r9 = "bufferedRequestCount"
	{"get": <uninitialized_value}["get"] = func_unknown_243732
	ACCU = r0(Scope[1306][25]["prototype"], r9, {"get": <uninitialized_value})
	{"value": <uninitialized_value}["value"] = func_unknown_244335
	r9 = r4
	ACCU = r0(Scope[1306][27], r9, {"value": <uninitialized_value})
	Scope[1306][27]["prototype"]["pipe"] = func_unknown_244432
	Scope[1306][27]["prototype"][<undefined] = func_unknown_245099
	Scope[1306][27]["prototype"]["cork"] = func_unknown_245159
	Scope[1306][27]["prototype"]["uncork"] = func_unknown_245219
	Scope[1306][27]["prototype"]["setDefaultEncoding"] = func_unknown_245334
	Scope[1306][27]["prototype"]["_write"] = func_unknown_247936
	Scope[1306][27]["prototype"]["_writev"] = null
	Scope[1306][27]["prototype"]["end"] = func_unknown_248078
	{"get": <uninitialized_value}["get"] = func_unknown_249590
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}[<undefined] = {"get": <uninitialized_value}
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_249681
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_249748
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["destroyed"] = {"get": <uninitialized_value, "set": <uninitialized_value}
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_249837
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_249946
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writable"] = {"get": <uninitialized_value, "set": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250044
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableFinished"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250146
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableObjectMode"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250246
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableBuffer"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250344
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableEnded"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250443
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableNeedDrain"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250566
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableHighWaterMark"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250667
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableCorked"] = {"get": <uninitialized_value}
	{"get": <uninitialized_value}["get"] = func_unknown_250762
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableLength"] = {"get": <uninitialized_value}
	{"enumerable": <false, "get": <uninitialized_value}["get"] = func_unknown_250863
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["errored"] = {"enumerable": <false, "get": <uninitialized_value}
	{"enumerable": <false, "get": <uninitialized_value}["get"] = func_unknown_250986
	{<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value}["writableAborted"] = {"enumerable": <false, "get": <uninitialized_value}
	ACCU = r1(Scope[1306][27]["prototype"], {<undefined: <uninitialized_value, "destroyed": <uninitialized_value, "writable": <uninitialized_value, "writableFinished": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableCorked": <uninitialized_value, "writableLength": <uninitialized_value, "errored": <uninitialized_value, "writableAborted": <uninitialized_value})
	Scope[1306][42] = Scope[1306][9]["destroy"]
	Scope[1306][27]["prototype"]["destroy"] = func_unknown_251176
	Scope[1306][27]["prototype"]["_undestroy"] = Scope[1306][9]["undestroy"]
	Scope[1306][27]["prototype"]["_destroy"] = func_unknown_251383
	Scope[1306][27]["prototype"][Scope[1][21]["EventEmitter"]["captureRejectionSymbol"]] = func_unknown_251441
	Scope[1306][43] = undefined
	Scope[1306][27]["fromWeb"] = func_unknown_251539
	Scope[1306][27]["toWeb"] = func_unknown_251615
	return Scope[1][397]
}
function func_unknown_251615(a0)
{
	r1 = Scope[1306][44]()
	r0 = r1["newWritableStreamFromStreamWritable"]
	return r0(a0)
}
function func_unknown_251539(a0, a1)
{
	r1 = Scope[1306][44]()
	r0 = r1["newStreamWritableFromWritableStream"]
	return r0(a0, a1)
}
function func_unknown_251441(a0)
{
	r0 = this["destroy"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_251383(a0, a1)
{
	ACCU = a1(a0)
	return undefined
}
function func_unknown_251176(a0, a1)
{
	r0 = this["_writableState"]
	if (!(r0["destroyed"]))
	{
		r1 = r0["bufferedIndex"]
		r2 = r0["buffered"]
		ACCU = r1 < r2["length"]
		if (!r1 < r2["length"])
		{
			r1 = r0[Scope[1306][24]]
			ACCU = r1["length"]
		}
		if (ACCU)
		{
			ACCU = Scope[1306][2]["nextTick"](Scope[1306][35], r0)
		}
	}
	r3 = this
	r4 = a0
	r5 = a1
	ACCU = Scope[1306][42][<invalid-map:6c6c6163](r3, r4, r5)
	return this
}
function func_unknown_250986()
{
	r0 = this["_writableState"]
	r0 = r0["writable"]
	ACCU = !(r0 === false)
	if (!(r0 === false))
	{
		r0 = this["_writableState"]
		ACCU = r0["destroyed"]
		if (!r0["destroyed"])
		{
			r0 = this["_writableState"]
			ACCU = r0["errored"]
		}
		if (ACCU)
		{
			r0 = this["_writableState"]
			ACCU = !(r0["finished"])
		}
	}
	//ToBoolean
	return ACCU
}
