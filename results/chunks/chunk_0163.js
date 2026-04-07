function func_unknown_227602(a0)
{
	r0 = Scope[1311]
	Scope[1323][2] = a0
	{"enumerable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_227630
	{"enumerable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_227662
	return {"enumerable": <false, "get": <uninitialized_value, "set": <uninitialized_value}
}
function func_unknown_227662(a0)
{
	if (a0)
	{
		r1 = this["state"]
		r2 = (r1 | Scope[1323][2])
		this["state"] = (r1 | Scope[1323][2])
		ACCU = r2
	}
	else
	{
		r1 = this["state"]
		r2 = (r1 & ~(Scope[1323][2]))
		this["state"] = (r1 & ~(Scope[1323][2]))
		ACCU = r2
	}
	return undefined
}
function func_unknown_227630()
{
	r0 = this["state"]
	r0 = (r0 & Scope[1323][2])
	return !(r0 === 0)
}
function func_unknown_225574()
{
	r1 = Scope[1]
	Scope[1324][2] = null
	Scope[1324][3] = null
	Scope[1324][4] = null
	Scope[1324][5] = null
	Scope[1324][6] = null
	Scope[1324][7] = null
	Scope[1324][8] = null
	if (Scope[1][392])
	{
		return Scope[1][391]
	}
	Scope[1][392] = 1
	Scope[1324][2] = Scope[1][226]()
	r2 = Scope[1][350]()
	Scope[1324][3] = r2["PromisePrototypeThen"]
	Scope[1324][4] = r2["SymbolAsyncIterator"]
	Scope[1324][5] = r2["SymbolIterator"]
	Scope[1324][6] = Scope[1][26]["Buffer"]
	r2 = Scope[1][357]()
	r2 = r2["codes"]
	Scope[1324][7] = r2["ERR_INVALID_ARG_TYPE"]
	Scope[1324][8] = r2["ERR_STREAM_NULL_VALUES"]
	Scope[1][391] = func_unknown_225765
	return Scope[1][391]
}
function func_unknown_225765(a0, a1, a2)
{
	r0 = Scope[1324]
	Scope[1325][2] = a1
	Scope[1325][3] = null
	Scope[1325][4] = null
	Scope[1325][5] = null
	Scope[1325][6] = null
	Scope[1325][7] = func_unknown_226181
	Scope[1325][8] = func_unknown_226387
	Scope[1325][3] = undefined
	if (typeof(Scope[1325][2]) == "string")
		|| (Scope[1325][2] instanceof Scope[1324][6])
	{
		r4 = a2
		ACCU = _CopyDataProperties({"objectMode": <true}, r4)
		r3 = "read"
		{"objectMode": <true}[r3] = func_unknown_225854
		ACCU = a0
		return new a0({"objectMode": <true})
	}
	Scope[1325][4] = undefined
	if (Scope[1325][2])
		&& (Scope[1325][2][Scope[1324][4]])
	{
		Scope[1325][4] = true
		Scope[1325][3] = Scope[1325][2][Scope[1324][4]]()
	}
	else
	{
		if (Scope[1325][2])
			&& (Scope[1325][2][Scope[1324][5]])
		{
			Scope[1325][4] = false
			Scope[1325][3] = Scope[1325][2][Scope[1324][5]]()
		}
		else
		{
			r2 = "iterable"
			ACCU = Scope[1324][7]
			throw new Scope[1324][7](r2, ["Iterable"], Scope[1325][2])
		}
	}
	r4 = a2
	ACCU = _CopyDataProperties({"objectMode": <true, "highWaterMark": 1}, r4)
	ACCU = a0
	Scope[1325][5] = new a0({"objectMode": <true, "highWaterMark": 1})
	Scope[1325][6] = false
	Scope[1325][5]["_read"] = func_unknown_226071
	Scope[1325][5]["_destroy"] = func_unknown_226108
	return Scope[1325][5]
}
function func_unknown_226108(a0, a1)
{
	r0 = Scope[1325]
	Scope[1326][3] = a0
	Scope[1326][2] = a1
	r2 = Scope[1325][7](Scope[1326][3])
	ACCU = Scope[1324][3](r2, func_unknown_226121, func_unknown_226141)
	return undefined
}
function func_unknown_226141(a0)
{
	ACCU = a0
	if (!a0)
	{
		ACCU = Scope[1326][3]
	}
	r3 = ACCU
	return Scope[1324][2]["nextTick"](Scope[1326][2], r3)
}
function func_unknown_226121()
{
	return Scope[1324][2]["nextTick"](Scope[1326][2], Scope[1326][3])
}
function func_unknown_226071()
{
	if (!Scope[1325][6])
	{
		Scope[1325][6] = true
		ACCU = Scope[1325][8]()
	}
	return undefined
}
function func_unknown_225854()
{
	r0 = this[<invalid-map:68737570]
	ACCU = r0(Scope[1325][2])
	r0 = this[<invalid-map:68737570]
	ACCU = r0(null)
	return undefined
}
async function func_unknown_226387()
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		while (true)
		{
			r5 = <context>
			try
			{
				ACCU = Scope[1325][4]
				if (Scope[1325][4])
				{
					r7 = Scope[1325][3]["next"]()
					r6 = r0
					r6 = await r7
					r7 = _GeneratorGetResumeMode(r0)
					if (!r7 === 0)
					{
						throw r6
					}
					ACCU = r6
				}
				else
				{
					ACCU = Scope[1325][3]["next"]()
				}
				r6 = ACCU
				r1 = r6["value"]
				r2 = r6["done"]
				if (r6["done"])
				{
					ACCU = Scope[1325][5][<invalid-map:68737570](null)
				}
				else
				{
					if (r1)
					ACCU = typeof(r1["then"]) == "function"
						&& (typeof(r1["then"]) == "function")
					{
						r6 = r0
						r7 = r1
						r6 = await r7
						r7 = _GeneratorGetResumeMode(r0)
						if (!r7 === 0)
						{
							throw r6
						}
						ACCU = r6
					}
					else
					{
						ACCU = r1
					}
					r3 = ACCU
					if (ACCU == null)
					{
						ACCU = Scope[1325][6]
						Scope[1325][6] = false
						throw new Scope[1324][8](r0)
					}
					if (Scope[1325][5][<invalid-map:68737570](r3))
					{
						continue
					}
					ACCU = Scope[1325][6]
					Scope[1325][6] = false
				}
				continue
			}
			catch {}
			r6 = ACCU
			ACCU = null
			r6 = Scope[1325]
			ACCU = Scope[1325][5]["destroy"](Scope[1327][2])
			ACCU = Scope[1325]
			break
		}
		r6 = undefined
		r5 = r0
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
async function func_unknown_226181(a0)
{
	r6 = <closure>
	r7 = this
	r0 = ACCU
	r6 = <context>
	try
	{
		r1 = !(a0 == null)
		r7 = Scope[1325][3]
		r2 = typeof(Scope[1325][3]["throw"]) == "function"
		if (r1)
		{
			if (r2)
			{
				r8 = Scope[1325][3]["throw"](a0)
				r7 = r0
				r7 = await r8
				r8 = _GeneratorGetResumeMode(r0)
				if (!r8 === 0)
				{
					throw r7
				}
				r4 = r7["value"]
				r5 = r7["done"]
				r7 = r0
				r8 = r4
				r7 = await r8
				r8 = _GeneratorGetResumeMode(r0)
				if (!r8 === 0)
				{
					throw r7
				}
				if (r5)
				{
					r8 = undefined
					r7 = r0
					return r8
				}
			}
		}
		r7 = Scope[1325][3]
		if (typeof(Scope[1325][3]["return"]) == "function")
		{
			r8 = Scope[1325][3]["return"]()
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r3 = r7["value"]
			r7 = r0
			r8 = r3
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			ACCU = r7
		}
		r8 = undefined
		r7 = r0
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r0
	return r8
}
function func_unknown_221971()
{
	r3 = Scope[1]
	Scope[1328][4] = func_unknown_222246
	Scope[1328][5] = func_unknown_222539
	Scope[1328][6] = func_unknown_223514
	Scope[1328][7] = func_unknown_223594
	Scope[1328][8] = func_unknown_223827
	Scope[1328][9] = func_unknown_224033
	Scope[1328][10] = func_unknown_224569
	Scope[1328][11] = func_unknown_224928
	Scope[1328][12] = func_unknown_225086
	Scope[1328][13] = func_unknown_225331
	Scope[1328][14] = func_unknown_225456
	Scope[1328][15] = func_unknown_225503
	if (Scope[1][389])
	{
		return Scope[1][385]
	}
	Scope[1][389] = 1
	r4 = Scope[1][388]()
	Scope[1328][2] = r4["Buffer"]
	ACCU = Scope[1328][2]["isEncoding"]
	if (!Scope[1328][2]["isEncoding"])
	{
		ACCU = func_unknown_222037
	}
	Scope[1328][3] = ACCU
	Scope[1][385]["StringDecoder"] = func_unknown_222684
	func_unknown_222684["prototype"][<undefined] = func_unknown_222994
	func_unknown_222684["prototype"]["end"] = func_unknown_224491
	func_unknown_222684["prototype"]["text"] = func_unknown_224305
	func_unknown_222684["prototype"]["fillLast"] = func_unknown_223257
	return Scope[1][385]
}
function func_unknown_223257(a0)
{
	r0 = this["lastNeed"]
	if (r0 <= a0["length"])
	{
		r0 = a0["copy"]
		r2 = this["lastChar"]
		r3 = this["lastTotal"]
		r3 = (r3 - this["lastNeed"])
		r5 = this["lastNeed"]
		r1 = a0
		ACCU = r0(r2, r3, 0, r5)
		r1 = this["lastChar"]
		r0 = r1["toString"]
		r2 = this["encoding"]
		r4 = this["lastTotal"]
		return r0(r2, 0, r4)
	}
	r0 = a0["copy"]
	r2 = this["lastChar"]
	r3 = this["lastTotal"]
	r3 = (r3 - this["lastNeed"])
	r5 = a0["length"]
	r1 = a0
	ACCU = r0(r2, r3, 0, r5)
	r1 = this["lastNeed"]
	this["lastNeed"] = (r1 - a0["length"])
	return undefined
}
function func_unknown_222994(a0)
{
	r2 = a0["length"]
	if (r2 === 0)
	{
		return ""
	}
	if (this["lastNeed"])
	{
		r2 = this["fillLast"]
		r0 = r2(a0)
		if (r2(a0) == undefined)
		{
			return ""
		}
		r1 = this["lastNeed"]
		this["lastNeed"] = 0
	}
	else
	{
		r1 = 0
	}
	ACCU = r1 < a0["length"]
	if (r1 < a0["length"])
	{
		ACCU = r0
		if (r0)
		{
			r3 = this["text"]
			ACCU = (r0 + r3(a0, r1))
		}
		else
		{
			r2 = this["text"]
			ACCU = r2(a0, r1)
		}
	}
	else
	{
		ACCU = r0
		if (!r0)
		{
			ACCU = ""
		}
	}
	return ACCU
}
function func_unknown_222037(a0)
{
	r0 = ""
	ACCU = (r0 + a0)
	a0 = (r0 + a0)
	if (ACCU)
	{
		r0 = a0[<invalid-map:6f4c6f74]
		ACCU = r0()
	}
	r0 = ACCU
	if (r0 === "hex")
		|| (r0 === "utf8")
		|| (r0 === "utf-8")
		|| (r0 === "ascii")
		|| (r0 === "binary")
		|| (r0 === "base64")
		|| (r0 === "ucs2")
		|| (r0 === "ucs-2")
		|| (r0 === "utf16le")
		|| (r0 === "utf-16le")
		|| (!r0 === "raw")
	{
		return true
	}
	return false
}
function func_unknown_225503(a0)
{
	if (a0)
	ACCU = a0["length"]
		&& (a0["length"])
	{
		r0 = this[<undefined]
		ACCU = r0(a0)
	}
	else
	{
		ACCU = ""
	}
	return ACCU
}
function func_unknown_225456(a0)
{
	r0 = a0["toString"]
	r2 = this["encoding"]
	return r0(r2)
}
function func_unknown_225331(a0)
{
	if (a0)
	ACCU = a0["length"]
		&& (a0["length"])
	{
		r1 = this[<undefined]
		ACCU = r1(a0)
	}
	else
	{
		ACCU = ""
	}
	r0 = ACCU
	ACCU = this["lastNeed"]
	if (this["lastNeed"])
	{
		r3 = this["lastChar"]
		r2 = r3["toString"]
		r4 = "base64"
		ACCU = (r0 + r2(r4, 0, (3 - this["lastNeed"])))
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_225086(a0, a1)
{
	r1 = a0["length"]
	r0 = ((r1 - a1) % 3)
	ACCU = r0 === 0
	if (r0 === 0)
	{
		r1 = a0["toString"]
		r3 = "base64"
		ACCU = r1(r3, a1)
	}
	else
	{
		this["lastNeed"] = (3 - r0)
		this["lastTotal"] = 3
		if (r0 === 1)
		{
			r1 = this["lastChar"]
			r3 = a0[(a0["length"] - 1)]
			r1[0] = a0[(a0["length"] - 1)]
			ACCU = r3
		}
		else
		{
			r1 = this["lastChar"]
			r1[0] = a0[(a0["length"] - 2)]
			r1 = this["lastChar"]
			r3 = a0[(a0["length"] - 1)]
			r1[1] = a0[(a0["length"] - 1)]
			ACCU = r3
		}
		r1 = a0["toString"]
		r3 = "base64"
		r5 = a0["length"]
		r5 = (r5 - r0)
		r2 = a0
		r4 = a1
		ACCU = r1(r3, r4, r5)
	}
	return ACCU
}
function func_unknown_224928(a0)
{
	if (a0)
	ACCU = a0["length"]
		&& (a0["length"])
	{
		r2 = this[<undefined]
		ACCU = r2(a0)
	}
	else
	{
		ACCU = ""
	}
	r0 = ACCU
	if (this["lastNeed"])
	{
		r2 = this["lastTotal"]
		r1 = (r2 - this["lastNeed"])
		r4 = this["lastChar"]
		r3 = r4["toString"]
		r5 = "utf16le"
		r7 = r1
		return (r0 + r3(r5, 0, r7))
	}
	return r0
}
function func_unknown_224569(a0, a1)
{
	r2 = a0["length"]
	r2 = ((r2 - a1) % 2)
	if (r2 === 0)
	{
		r2 = a0["toString"]
		r4 = "utf16le"
		r0 = r2(r4, a1)
		if (r2(r4, a1))
		{
			r2 = r0[<invalid-map:72616863]
			r4 = (r0["length"] - 1)
			r1 = r2(r4)
			if (r1 >= 55296)
			{
				if (r1 <= 56319)
				{
					this["lastNeed"] = 2
					this["lastTotal"] = 4
					r2 = this["lastChar"]
					r2[0] = a0[(a0["length"] - 2)]
					r2 = this["lastChar"]
					r2[1] = a0[(a0["length"] - 1)]
					r2 = r0[<invalid-map:63696c73]
					return r2(0, -1)
				}
			}
		}
		return r0
	}
	this["lastNeed"] = 1
	this["lastTotal"] = 2
	r2 = this["lastChar"]
	r2[0] = a0[(a0["length"] - 1)]
	r2 = a0["toString"]
	r4 = "utf16le"
	r6 = (a0["length"] - 1)
	r3 = a0
	r5 = a1
	return r2(r4, r5, r6)
}
function func_unknown_224491(a0)
{
	if (a0)
	ACCU = a0["length"]
		&& (a0["length"])
	{
		r1 = this[<undefined]
		ACCU = r1(a0)
	}
	else
	{
		ACCU = ""
	}
	r0 = ACCU
	ACCU = this["lastNeed"]
	if (this["lastNeed"])
	{
		ACCU = (r0 + "\xfffd")
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_224305(a0, a1)
{
	r3 = this
	r4 = a0
	r5 = a1
	r0 = Scope[1328][7](r3, r4, r5)
	if (!this["lastNeed"])
	{
		r2 = a0["toString"]
		r4 = "utf8"
		return r2(r4, a1)
	}
	this["lastTotal"] = r0
	r2 = a0["length"]
	r1 = (r2 - (r0 - this["lastNeed"]))
	r2 = a0["copy"]
	r4 = this["lastChar"]
	r3 = a0
	r6 = r1
	ACCU = r2(r4, 0, r6)
	r2 = a0["toString"]
	r4 = "utf8"
	r3 = a0
	r5 = a1
	r6 = r1
	return r2(r4, r5, r6)
}
function func_unknown_224033(a0)
{
	r2 = this["lastTotal"]
	r0 = (r2 - this["lastNeed"])
	r1 = Scope[1328][8](this, a0)
	if (!Scope[1328][8](this, a0) == undefined)
	{
		return r1
	}
	r2 = this["lastNeed"]
	if (r2 <= a0["length"])
	{
		r2 = a0["copy"]
		r4 = this["lastChar"]
		r7 = this["lastNeed"]
		r3 = a0
		r5 = r0
		ACCU = r2(r4, r5, 0, r7)
		r3 = this["lastChar"]
		r2 = r3["toString"]
		r4 = this["encoding"]
		r6 = this["lastTotal"]
		return r2(r4, 0, r6)
	}
	r2 = a0["copy"]
	r4 = this["lastChar"]
	r7 = a0["length"]
	r3 = a0
	r5 = r0
	ACCU = r2(r4, r5, 0, r7)
	r3 = this["lastNeed"]
	this["lastNeed"] = (r3 - a0["length"])
	return undefined
}
function func_unknown_223827(a0, a1, a2)
{
	r0 = (a1[0] & 192)
	if (!r0 === 128)
	{
		a0["lastNeed"] = 0
		return "\xfffd"
	}
	r0 = a0["lastNeed"]
	if (r0 > 1)
	{
		r0 = a1["length"]
		if (r0 > 1)
		{
			r0 = (a1[1] & 192)
			if (!r0 === 128)
			{
				a0["lastNeed"] = 1
				return "\xfffd"
			}
			r0 = a0["lastNeed"]
			if (r0 > 2)
			{
				r0 = a1["length"]
				if (r0 > 2)
				{
					r0 = (a1[2] & 192)
					if (!r0 === 128)
					{
						a0["lastNeed"] = 2
						return "\xfffd"
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_223594(a0, a1, a2)
{
	r0 = (a1["length"] - 1)
	if (r0 < a2)
	{
		return 0
	}
	r3 = a1[r0]
	r1 = Scope[1328][6](r3)
	ACCU = r1 >= 0
	if (r1 >= 0)
	{
		if (r1 > 0)
		{
			r3 = (r1 - 1)
			a0["lastNeed"] = (r1 - 1)
			ACCU = r3
		}
		ACCU = r1
	}
	else
	{
		r0--
		r0 = r0
		if (r0 < a2)
		ACCU = r1 === -2
			|| (r1 === -2)
		{
			ACCU = 0
		}
		else
		{
			r3 = a1[r0]
			r1 = Scope[1328][6](r3)
			if (r1 >= 0)
			{
				if (r1 > 0)
				{
					r3 = (r1 - 2)
					a0["lastNeed"] = (r1 - 2)
					ACCU = r3
				}
				ACCU = r1
			}
			else
			{
				r0--
				r0 = r0
				if (r0 < a2)
					|| (r1 === -2)
				{
					ACCU = 0
				}
				else
				{
					r3 = a1[r0]
					r1 = Scope[1328][6](r3)
					if (r1 >= 0)
					{
						if (r1 > 0)
						{
							if (r1 === 2)
							{
								r1 = 0
							}
							else
							{
								r3 = (r1 - 3)
								a0["lastNeed"] = (r1 - 3)
								ACCU = r3
							}
						}
						ACCU = r1
					}
					else
					{
						ACCU = 0
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_223514(a0)
{
	ACCU = a0 <= 127
	if (a0 <= 127)
	{
		ACCU = 0
	}
	else
	{
		r0 = (a0 >> 5)
		ACCU = r0 === 6
		if (r0 === 6)
		{
			ACCU = 2
		}
		else
		{
			r0 = (a0 >> 4)
			if (r0 === 14)
			{
				ACCU = 3
			}
			else
			{
				r0 = (a0 >> 3)
				if (r0 === 30)
				{
					ACCU = 4
				}
				else
				{
					r0 = (a0 >> 6)
					if (r0 === 2)
					{
						ACCU = -1
					}
					else
					{
						ACCU = -2
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_222684(a0)
{
	this["encoding"] = Scope[1328][5](a0)
	r1 = this["encoding"]
	switch ()
	case r1 === "utf16le":
	{
		this["text"] = Scope[1328][10]
		this["end"] = Scope[1328][11]
		r0 = 4
		break
	}
	case r1 === "utf8":
	{
		this["fillLast"] = Scope[1328][9]
		r0 = 4
		break
	}
	case r1 === "base64":
	{
		this["text"] = Scope[1328][12]
		this["end"] = Scope[1328][13]
		r0 = 3
		break
	}
	default:
	{
		this[<undefined] = Scope[1328][14]
		this["end"] = Scope[1328][15]
		return undefined
	}
	this["lastNeed"] = 0
	this["lastTotal"] = 0
	this["lastChar"] = Scope[1328][2]["allocUnsafe"](r0)
	return undefined
}
function func_unknown_222539(a0)
{
	r0 = Scope[1328][4](a0)
	if (!typeof(Scope[1328][4](a0)) == "string")
	{
		if (Scope[1328][2]["isEncoding"] === Scope[1328][3])
			|| (!Scope[1328][3](a0))
		{
			r2 = "Unknown encoding:"
			r2 = (r2 + a0)
			ACCU = Error
			throw new Error(r2)
		}
	}
	ACCU = r0
	if (!r0)
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_222246(a0)
{
	if (!a0)
	{
		return "utf8"
	}
	while (true)
	{
		r1 = a0
		switch ()
		case a0 === "utf8":
		case r1 === "utf-8":
		{
			return "utf8"
		}
		case r1 === "ucs2":
		case r1 === "ucs-2":
		case r1 === "utf16le":
		case r1 === "utf-16le":
		{
			return "utf16le"
		}
		case r1 === "latin1":
		case r1 === "binary":
		{
			return "latin1"
		}
		case r1 === "base64":
		case r1 === "ascii":
		case r1 === "hex":
		{
			return a0
		}
		default:
		{}
		if (r0)
		{
			return undefined
		}
		r2 = ""
		r2 = (r2 + a0)
		r1 = r2[<invalid-map:6f4c6f74]
		a0 = r1()
		r0 = true
	}
}
function func_unknown_221140()
{
	if (!Scope[1][387])
	{
		Scope[1][387] = 1
		ACCU = func_unknown_221168(Scope[1][386], Scope[1][386][<invalid-map:6f707865])
	}
	return Scope[1][386][<invalid-map:6f707865]
}
function func_unknown_221168(a0, a1)
{
	r2 = Scope[1]
	Scope[1329][2] = Scope[1][26]
	Scope[1329][3] = Scope[1329][2]["Buffer"]
	if (Scope[1329][3]["from"])
		&& (Scope[1329][3]["alloc"])
		&& (Scope[1329][3]["allocUnsafe"])
		&& (Scope[1329][3]["allocUnsafeSlow"])
	{
		a0[<invalid-map:6f707865] = Scope[1329][2]
		ACCU = Scope[1329][2]
	}
	else
	{
		ACCU = func_unknown_221204(Scope[1329][2], a1)
		a1["Buffer"] = func_unknown_221327
		ACCU = func_unknown_221327
	}
	func_unknown_221327["prototype"] = Object[<invalid-map:61657263](Scope[1329][3]["prototype"])
	ACCU = func_unknown_221204(Scope[1329][3], func_unknown_221327)
	func_unknown_221327["from"] = func_unknown_221412
	func_unknown_221327["alloc"] = func_unknown_221528
	func_unknown_221327["allocUnsafe"] = func_unknown_221712
	func_unknown_221327["allocUnsafeSlow"] = func_unknown_221826
	return undefined
}
function func_unknown_221826(a0)
{
	if (!typeof(a0) == "number")
	{
		r1 = "Argument must be a number"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	return Scope[1329][2]["SlowBuffer"](a0)
}
function func_unknown_221712(a0)
{
	if (!typeof(a0) == "number")
	{
		r1 = "Argument must be a number"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	return Scope[1329][3](a0)
}
function func_unknown_221528(a0, a1, a2)
{
	if (!typeof(a0) == "number")
	{
		r2 = "Argument must be a number"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r0 = Scope[1329][3](a0)
	if (!a1 == undefined)
	{
		if (typeof(a2) == "string")
		{
			r1 = r0[<invalid-map:6c6c6966]
			ACCU = r1(a1, a2)
		}
		else
		{
			r1 = r0[<invalid-map:6c6c6966]
			ACCU = r1(a1)
		}
	}
	else
	{
		r1 = r0[<invalid-map:6c6c6966]
		ACCU = r1(0)
	}
	return r0
}
function func_unknown_221412(a0, a1, a2)
{
	if (typeof(a0) == "number")
	{
		r1 = "Argument must not be a number"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	r1 = a0
	r2 = a1
	r3 = a2
	return Scope[1329][3](r1, r2, r3)
}
function func_unknown_221327(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	return Scope[1329][3](r1, r2, r3)
}
function func_unknown_221204(a0, a1)
{
	if (!a0 == undefined)
	{
		r2 = Generator(ToObject(a0))
		r6 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r2.next().value == undefined) continue
			r1 = r2.next().value
			r0 = r2.next().value
			//GetEnumeratedKeyedProperty
			a1[r1] = r1
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_220471()
{
	r2 = Scope[1]
	Scope[1330][2] = null
	Scope[1330][3] = null
	Scope[1330][4] = null
	Scope[1330][5] = null
	Scope[1330][6] = null
	Scope[1330][7] = null
	Scope[1330][8] = func_unknown_220628
	Scope[1330][9] = func_unknown_220703
	if (Scope[1][383])
	{
		return Scope[1][382]
	}
	Scope[1][383] = 1
	r3 = Scope[1][350]()
	Scope[1330][2] = r3["MathFloor"]
	Scope[1330][3] = r3["NumberIsInteger"]
	r3 = Scope[1][363]()
	Scope[1330][4] = r3["validateInteger"]
	r3 = Scope[1][357]()
	r3 = r3["codes"]
	Scope[1330][5] = r3["ERR_INVALID_ARG_VALUE"]
	Scope[1330][6] = 16384
	Scope[1330][7] = 16
	{"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}["getHighWaterMark"] = func_unknown_220771
	{"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}["getDefaultHighWaterMark"] = Scope[1330][9]
	{"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}["setDefaultHighWaterMark"] = func_unknown_220730
	Scope[1][382] = {"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}
	return Scope[1][382]
}
function func_unknown_220771(a0, a1, a2, a3)
{
	r3 = a1
	r4 = a3
	r5 = a2
	r0 = Scope[1330][8](r3, r4, r5)
	if (!Scope[1330][8](r3, r4, r5) == null)
	{
		if (!Scope[1330][3](r0))
			|| (r0 < 0)
		{
			ACCU = a3
			if (a3)
			{
				r2 = "options."
				ACCU = (r2 + String(a2))
			}
			else
			{
				ACCU = "options.highWaterMark"
			}
			r1 = ACCU
			ACCU = Scope[1330][5]
			r3 = r1
			r4 = r0
			throw new Scope[1330][5](r3, r4)
		}
		return Scope[1330][2](r0)
	}
	r3 = a0["objectMode"]
	return Scope[1330][9](r3)
}
function func_unknown_220730(a0, a1)
{
	r2 = "value"
	r1 = a1
	ACCU = Scope[1330][4](r1, r2, 0)
	if (a0)
	{
		ACCU = Scope[1330][7]
		Scope[1330][7] = a1
	}
	else
	{
		ACCU = Scope[1330][6]
		Scope[1330][6] = a1
	}
	return undefined
}
function func_unknown_220703(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1330][7]
	}
	else
	{
		ACCU = Scope[1330][6]
	}
	return ACCU
}
function func_unknown_220628(a0, a1, a2)
{
	ACCU = a0["highWaterMark"] == null
	if (!a0["highWaterMark"] == null)
	{
		ACCU = a0["highWaterMark"]
	}
	else
	{
		ACCU = a1
		if (a1)
		{
			ACCU = a0[a2]
		}
		else
		{
			ACCU = null
		}
	}
	return ACCU
}
function func_unknown_218613()
{
	r1 = Scope[1]
	Scope[1331][2] = null
	Scope[1331][3] = null
	Scope[1331][4] = null
	Scope[1331][5] = null
	Scope[1331][6] = null
	if (Scope[1][380])
	{
		return Scope[1][379]
	}
	Scope[1][380] = 1
	r2 = Scope[1][350]()
	Scope[1331][2] = r2["StringPrototypeSlice"]
	r0 = r2["SymbolIterator"]
	Scope[1331][3] = r2["TypedArrayPrototypeSet"]
	Scope[1331][4] = r2["Uint8Array"]
	Scope[1331][5] = Scope[1][26]["Buffer"]
	r2 = Scope[1][359]()
	Scope[1331][6] = r2["inspect"]
	r3 = <ClassBoilerplate
	r14 = ToName(r0)
	r21 = "nodejs.util.inspect.custom"
	r18 = ToName(Symbol[<invalid-map:726f66](r21))
	ACCU = DefineClass(r3, func_unknown_218785, null, func_unknown_218836, func_unknown_218943, func_unknown_219041, func_unknown_219187, func_unknown_219233, func_unknown_219344, func_unknown_219498, func_unknown_219676, r14, func_unknown_219705, func_unknown_219762, func_unknown_220027, r18, func_unknown_220392)
	Scope[1][379] = func_unknown_218785
	return Scope[1][379]
}
function func_unknown_220392(a0, a1)
{
	r2 = { ...a1 }
	r2["depth"] = 0
	r2["customInspect"] = false
	return Scope[1331][6](this, r2)
}
function func_unknown_220027(a0)
{
	r0 = Scope[1331][5]["allocUnsafe"](a0)
	r1 = a0
	r2 = this[<undefined]
	r3 = 0
	while (true)
	{
		r4 = r2["data"]
		if (a0 > r4["length"])
		{
			r8 = (r1 - a0)
			r6 = r0
			r7 = r4
			ACCU = Scope[1331][3](r6, r7, r8)
			r5 = a0
			a0 = (a0 - r4["length"])
		}
		else
		{
			if (a0 === r4["length"])
			{
				r8 = (r1 - a0)
				r6 = r0
				r7 = r4
				ACCU = Scope[1331][3](r6, r7, r8)
				r3++
				r3 = r3
				if (r2["next"])
				{
					r6 = r2["next"]
					this[<undefined] = r2["next"]
					ACCU = r6
				}
				else
				{
					this["tail"] = null
					this[<undefined] = null
					ACCU = null
				}
			}
			else
			{
				r8 = r4["buffer"]
				r9 = r4["byteOffset"]
				ACCU = Scope[1331][4]
				r10 = a0
				r7 = new Scope[1331][4](r8, r9, r10)
				r8 = (r1 - a0)
				r6 = r0
				ACCU = Scope[1331][3](r6, r7, r8)
				this[<undefined] = r2
				r6 = r4[<invalid-map:63696c73]
				ACCU = r6(a0)
				r6 = r6(a0)
				r2["data"] = ACCU
				ACCU = r6
			}
			break
		}
		r3++
		r3 = r3
		ACCU = r2["next"]
		r2 = r2["next"]
		if (ACCU == null) break
	}
	r6 = this["length"]
	this["length"] = (r6 - r3)
	return r0
}
function func_unknown_219762(a0)
{
	r0 = ""
	r1 = this[<undefined]
	r2 = 0
	while (true)
	{
		r3 = r1["data"]
		if (a0 > r3["length"])
		{
			r4 = r0
			r0 = (r0 + r3)
			r4 = a0
			a0 = (a0 - r3["length"])
		}
		else
		{
			if (a0 === r3["length"])
			{
				r4 = r0
				r0 = (r0 + r3)
				r2++
				r2 = r2
				if (r1["next"])
				{
					r5 = r1["next"]
					this[<undefined] = r1["next"]
					ACCU = r5
				}
				else
				{
					this["tail"] = null
					this[<undefined] = null
					ACCU = null
				}
			}
			else
			{
				r6 = r3
				r8 = a0
				r4 = r0
				r0 = (r0 + Scope[1331][2](r6, 0, r8))
				this[<undefined] = r1
				r5 = Scope[1331][2](r3, a0)
				r1["data"] = Scope[1331][2](r3, a0)
				ACCU = r5
			}
			break
		}
		r2++
		r2 = r2
		ACCU = r1["next"]
		r1 = r1["next"]
		if (ACCU == null) break
	}
	r5 = this["length"]
	this["length"] = (r5 - r2)
	return r0
}
function func_unknown_219705()
{
	r3 = this
	r0 = _CreateJSGeneratorObject(<closure>, r3)
	r2 = _CreateJSGeneratorObject(<closure>, r3)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r2
	}
	case (1):
	{
		return r2
	}
	case (0):
	{}
	r1 = this[<undefined]
	while (true)
	{
		if (!r1) break
		r2 = r1["data"]
		r2 = _CreateIterResultObject(r2, false)
		switch (_GeneratorGetResumeMode(r0))
		default:
		{
			throw r2
		}
		case (1):
		{
			return r2
		}
		case (0):
		{}
		r1 = r1["next"]
	}
	return undefined
}
function func_unknown_219676()
{
	r0 = this[<undefined]
	return r0["data"]
}
function func_unknown_219498(a0, a1)
{
	r2 = this[<undefined]
	r0 = r2["data"]
	if (a0 < r0["length"])
	{
		r2 = r0[<invalid-map:63696c73]
		r1 = r2(0, a0)
		r2 = this[<undefined]
		r3 = r0[<invalid-map:63696c73]
		r2["data"] = r3(a0)
		return r1
	}
	ACCU = a0 === r0["length"]
	if (a0 === r0["length"])
	{
		r2 = this[<invalid-map:66696873]
		ACCU = r2()
	}
	else
	{
		ACCU = a1
		if (a1)
		{
			r2 = this["_getString"]
			ACCU = r2(a0)
		}
		else
		{
			r2 = this["_getBuffer"]
			ACCU = r2(a0)
		}
	}
	return ACCU
}
function func_unknown_219344(a0)
{
	r3 = this["length"]
	if (r3 === 0)
	{
		return Scope[1331][5]["alloc"](0)
	}
	r5 = (a0 >>> 0)
	r0 = Scope[1331][5]["allocUnsafe"](r5)
	r1 = this[<undefined]
	r2 = 0
	while (true)
	{
		if (!r1) break
		r5 = r1["data"]
		r4 = r0
		r6 = r2
		ACCU = Scope[1331][3](r4, r5, r6)
		r4 = r1["data"]
		r3 = r2
		r2 = (r2 + r4["length"])
		r1 = r1["next"]
	}
	return r0
}
function func_unknown_219233(a0)
{
	r2 = this["length"]
	if (r2 === 0)
	{
		return ""
	}
	r0 = this[<undefined]
	r2 = ""
	r1 = (r2 + r0["data"])
	while (true)
	{
		ACCU = r0["next"]
		r0 = r0["next"]
		if (ACCU == null) break
		r2 = r1
		r1 = (r1 + (a0 + r0["data"]))
	}
	return r1
}
function func_unknown_219187()
{
	this["tail"] = null
	this[<undefined] = null
	this["length"] = 0
	return undefined
}
function func_unknown_219041()
{
	r1 = this["length"]
	if (r1 === 0)
	{
		return undefined
	}
	r1 = this[<undefined]
	r0 = r1["data"]
	r1 = this["length"]
	if (r1 === 1)
	{
		this["tail"] = null
		this[<undefined] = null
		ACCU = null
	}
	else
	{
		r2 = this[<undefined]
		ACCU = r2["next"]
		r2 = r2["next"]
		this[<undefined] = ACCU
		ACCU = r2
	}
	this["length"]--
	this["length"] = this["length"]
	return r0
}
function func_unknown_218943(a0)
{
	{"data": <uninitialized_value, "next": <uninitialized_value}["data"] = a0
	{"data": <uninitialized_value, "next": <uninitialized_value}["next"] = this[<undefined]
	r1 = this["length"]
	if (r1 === 0)
	{
		this["tail"] = {"data": <uninitialized_value, "next": <uninitialized_value}
		ACCU = {"data": <uninitialized_value, "next": <uninitialized_value}
	}
	this[<undefined] = {"data": <uninitialized_value, "next": <uninitialized_value}
	this["length"]++
	this["length"] = this["length"]
	return undefined
}
function func_unknown_218836(a0)
{
	{"data": <uninitialized_value, "next": null}["data"] = a0
	r1 = this["length"]
	if (r1 > 0)
	{
		r1 = this["tail"]
		r1["next"] = {"data": <uninitialized_value, "next": null}
		ACCU = {"data": <uninitialized_value, "next": null}
	}
	else
	{
		this[<undefined] = {"data": <uninitialized_value, "next": null}
		ACCU = {"data": <uninitialized_value, "next": null}
	}
	this["tail"] = {"data": <uninitialized_value, "next": null}
	this["length"]++
	this["length"] = this["length"]
	return undefined
}
function func_unknown_218785()
{
	this[<undefined] = null
	this["tail"] = null
	this["length"] = 0
	return undefined
}
function func_unknown_217824()
{
	if (!Scope[1][377])
	{
		Scope[1][377] = 1
		ACCU = func_unknown_217852(Scope[1][376])
	}
	return Scope[1][376][<invalid-map:6f707865]
}
function func_unknown_217852(a0)
{
	r1 = Scope[1]
	Scope[1332][2] = a0
	Scope[1332][3] = null
	Scope[1332][4] = null
	Scope[1332][5] = null
	Scope[1332][6] = null
	Scope[1332][7] = null
	Scope[1332][8] = null
	Scope[1332][9] = null
	Scope[1332][10] = null
	Scope[1332][11] = null
	r2 = Scope[1][350]()
	Scope[1332][3] = r2["SymbolDispose"]
	r2 = Scope[1][357]()
	Scope[1332][4] = r2["AbortError"]
	r0 = r2["codes"]
	r2 = Scope[1][367]()
	Scope[1332][5] = r2["isNodeStream"]
	Scope[1332][6] = r2["isWebStream"]
	Scope[1332][7] = r2["kControllerErrorFunction"]
	Scope[1332][8] = Scope[1][369]()
	Scope[1332][9] = r0["ERR_INVALID_ARG_TYPE"]
	Scope[1332][10] = undefined
	Scope[1332][11] = func_unknown_218023
	Scope[1332][2][<invalid-map:6f707865]["addAbortSignal"] = func_unknown_218136
	Scope[1332][2][<invalid-map:6f707865]["addAbortSignalNoValidate"] = func_unknown_218332
	return undefined
}
function func_unknown_218332(a0, a1)
{
	r2 = Scope[1332]
	Scope[1333][3] = a0
	Scope[1333][2] = a1
	if (!typeof(Scope[1333][3]) == "object")
	r3 = "aborted"
		|| (!r3 in Scope[1333][3])
	{
		return Scope[1333][2]
	}
	ACCU = Scope[1332][5](Scope[1333][2])
	if (Scope[1332][5](Scope[1333][2]))
	{
		ACCU = func_unknown_218400
	}
	else
	{
		ACCU = func_unknown_218448
	}
	r0 = ACCU
	if (Scope[1333][3]["aborted"])
	{
		ACCU = r0()
	}
	else
	{
		ACCU = Scope[1332][10]
		if (!Scope[1332][10])
		{
			r3 = Scope[1][359]()
			ACCU = r3["addAbortListener"]
		}
		Scope[1332][10] = ACCU
		r1 = Scope[1332][10](Scope[1333][3], r0)
		r5 = r1[Scope[1332][3]]
		ACCU = Scope[1332][8](Scope[1333][2], r5)
	}
	return Scope[1333][2]
}
function func_unknown_218448()
{
	r3 = undefined
	{"cause": <uninitialized_value}["cause"] = Scope[1333][3][<invalid-map:73616572]
	ACCU = Scope[1332][4]
	r2 = new Scope[1332][4](r3, {"cause": <uninitialized_value})
	ACCU = Scope[1333][2][Scope[1332][7]](r2)
	return undefined
}
function func_unknown_218400()
{
	r3 = undefined
	{"cause": <uninitialized_value}["cause"] = Scope[1333][3][<invalid-map:73616572]
	ACCU = Scope[1332][4]
	r2 = new Scope[1332][4](r3, {"cause": <uninitialized_value})
	ACCU = Scope[1333][2]["destroy"](r2)
	return undefined
}
function func_unknown_218136(a0, a1)
{
	r2 = "signal"
	ACCU = Scope[1332][11](a0, r2)
	if (!Scope[1332][5](a1))
	{
		if (!Scope[1332][6](a1))
		{
			r1 = "stream"
			ACCU = Scope[1332][9]
			r3 = a1
			throw new Scope[1332][9](r1, [<undefined, <undefined, "Stream"], r3)
		}
	}
	return Scope[1332][2][<invalid-map:6f707865]["addAbortSignalNoValidate"](a0, a1)
}
