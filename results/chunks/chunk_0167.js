function func_unknown_204128(a0, a1)
{
	if (!a0 == undefined)
	{
		r2 = "undefined"
		ACCU = Scope[1351][17]
		r1 = a1
		r3 = a0
		throw new Scope[1351][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_204054(a0, a1)
{
	if (!typeof(a0) == "function")
		|| (Scope[1351][22](a0))
	{
		r2 = "Function"
		ACCU = Scope[1351][17]
		r1 = a1
		r3 = a0
		throw new Scope[1351][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_203986(a0, a1)
{
	if (!typeof(a0) == "function")
	{
		r2 = "Function"
		ACCU = Scope[1351][17]
		r1 = a1
		r3 = a0
		throw new Scope[1351][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_203874(a0, a1)
{
	if (!a0 == undefined)
	{
		if (a0 == null)
			|| (!typeof(a0) == "object")
		r0 = "aborted"
			|| (!r0 in a0)
		{
			r2 = <undefined
			ACCU = Scope[1351][17]
			r1 = a1
			r3 = a0
			throw new Scope[1351][17](r1, r2, r3)
		}
	}
	return undefined
}
function func_unknown_203473(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "buffer"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	if (!Scope[1351][23](r0))
	{
		ACCU = Scope[1351][17]
		r3 = r1
		r5 = r0
		throw new Scope[1351][17](r3, ["Buffer", <invalid-map:ffe2f80a, <invalid-map:61746144], r5)
	}
	return undefined
}
function func_unknown_202899(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	if (!Scope[1351][2](r0))
	{
		r6 = "Array"
		ACCU = Scope[1351][17]
		r5 = r1
		r7 = r0
		throw new Scope[1351][17](r5, r6, r7)
	}
	r4 = r0["length"]
	if (r4 < r2)
	{
		r4 = "must be longer than"
		r3 = (r4 + String(r2))
		ACCU = Scope[1351][18]
		r5 = r1
		r6 = r0
		r7 = r3
		throw new Scope[1351][18](r5, r6, r7)
	}
	return undefined
}
function func_unknown_202798(a0, a1)
{
	if (!a0 == null)
	{
		if (!typeof(a0) == "object")
		{
			if (!typeof(a0) == "function")
			{
				r2 = "a dictionary"
				ACCU = Scope[1351][17]
				r1 = a1
				r3 = a0
				throw new Scope[1351][17](r1, r2, r3)
			}
		}
	}
	return undefined
}
function func_unknown_202595(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r7 = "allowArray"
	r6 = r2
	r3 = Scope[1351][30](r6, r7, false)
	r7 = "allowFunction"
	r6 = r2
	r4 = Scope[1351][30](r6, r7, false)
	r7 = "nullable"
	r6 = r2
	if (!Scope[1351][30](r6, r7, false))
		&& (r0 == null)
		|| (!r3)
		&& (Scope[1351][2](r0))
		|| (!typeof(r0) == "object")
		&& (!r4)
		|| (!typeof(r0) == "function")
	{
		r7 = "Object"
		ACCU = Scope[1351][17]
		r6 = r1
		r8 = r0
		throw new Scope[1351][17](r6, r7, r8)
	}
	return undefined
}
function func_unknown_202332(a0, a1, a2)
{
	if (!Scope[1351][3](a2, a0))
	{
		r1 = "must be one of:"
		r3 = Scope[1351][5](a2, func_unknown_202392)
		r4 = ","
		r0 = (r1 + Scope[1351][4](r3, r4))
		ACCU = Scope[1351][18]
		r2 = a1
		r3 = a0
		r4 = r0
		throw new Scope[1351][18](r2, r3, r4)
	}
	return undefined
}
function func_unknown_202392(a0)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		r0 = "'"
		r0 = (r0 + String(a0))
		ACCU = (r0 + "'")
	}
	else
	{
		ACCU = Scope[1351][13](a0)
	}
	return ACCU
}
function func_unknown_201822(a0, a1, a2)
{
	r0 = a0
	r1 = a1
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
	if (!typeof(r0) == "number")
	{
		r7 = "number"
		ACCU = Scope[1351][17]
		r6 = r1
		r8 = r0
		throw new Scope[1351][17](r6, r7, r8)
	}
	if (!Scope[1351][6](r0))
	{
		r7 = "an integer"
		ACCU = Scope[1351][19]
		r6 = r1
		r8 = r0
		throw new Scope[1351][19](r6, r7, r8)
	}
	ACCU = r2
	if (r2)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r3 = ACCU
	r4 = 4294967295.0
	if (r0 < r3)
		|| (r0 > r4)
	{
		r7 = ">="
		r7 = (r7 + String(r3))
		r7 = (r7 + " && <=")
		r7 = (r7 + String(r4))
		ACCU = Scope[1351][19]
		r6 = r1
		r8 = r0
		throw new Scope[1351][19](r6, r7, r8)
	}
	return undefined
}
function func_unknown_201634(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = -2147483648.0
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = 2147483647.0
	}
	else
	{
		ACCU = a3
	}
	r3 = ACCU
	if (!typeof(r0) == "number")
	{
		r6 = "number"
		ACCU = Scope[1351][17]
		r5 = r1
		r7 = r0
		throw new Scope[1351][17](r5, r6, r7)
	}
	if (!Scope[1351][6](r0))
	{
		r6 = "an integer"
		ACCU = Scope[1351][19]
		r5 = r1
		r7 = r0
		throw new Scope[1351][19](r5, r6, r7)
	}
	if (r0 < r2)
		|| (r0 > r3)
	{
		r6 = ">="
		r6 = (r6 + String(r2))
		r6 = (r6 + " && <=")
		r6 = (r6 + String(r3))
		ACCU = Scope[1351][19]
		r5 = r1
		r7 = r0
		throw new Scope[1351][19](r5, r6, r7)
	}
	return undefined
}
function func_unknown_201465(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = Scope[1351][9]
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = Scope[1351][8]
	}
	else
	{
		ACCU = a3
	}
	r3 = ACCU
	if (!typeof(r0) == "number")
	{
		r6 = "number"
		ACCU = Scope[1351][17]
		r5 = r1
		r7 = r0
		throw new Scope[1351][17](r5, r6, r7)
	}
	if (!Scope[1351][6](r0))
	{
		r6 = "an integer"
		ACCU = Scope[1351][19]
		r5 = r1
		r7 = r0
		throw new Scope[1351][19](r5, r6, r7)
	}
	if (r0 < r2)
		|| (r0 > r3)
	{
		r6 = ">="
		r6 = (r6 + String(r2))
		r6 = (r6 + " && <=")
		r6 = (r6 + String(r3))
		ACCU = Scope[1351][19]
		r5 = r1
		r7 = r0
		throw new Scope[1351][19](r5, r6, r7)
	}
	return undefined
}
function func_unknown_204468(a0)
{
	if (typeof(a0) == "string")
	{
		r6 = "hints"
		ACCU = Scope[1351][34](a0, r6)
		return a0
	}
	if (Scope[1351][2](a0))
	{
		r0 = a0["length"]
		r1 = ""
		if (r0 === 0)
		{
			return r1
		}
		r2 = 0
		while (true)
		{
			if (!r2 < r0) break
			r3 = a0[r2]
			r6 = "hints"
			ACCU = Scope[1351][34](r3, r6)
			r4 = r1
			r1 = (r1 + r3)
			if (!!(r2 === (r0 - 1))) continue
			r4 = r1
			r1 = (r1 + ",")
			r2++
			r2 = r2
		}
		return r1
	}
	r5 = "hints"
	r7 = "must be an array or string of format \"</styles.css>; rel=preload; as=style\""
	ACCU = Scope[1351][18]
	r6 = a0
	throw new Scope[1351][18](r5, r6, r7)
}
function func_unknown_204328(a0, a1)
{
	if (typeof(a0) == "undefined")
		|| (!Scope[1351][12](Scope[1351][33], a0))
	{
		r3 = "must be an array or string of format \"</styles.css>; rel=preload; as=style\""
		ACCU = Scope[1351][18]
		r1 = a1
		r2 = a0
		throw new Scope[1351][18](r1, r2, r3)
	}
	return undefined
}
function func_unknown_204193(a0, a1, a2)
{
	if (!Scope[1351][3](a2, a0))
	{
		r2 = "('"
		r5 = "|"
		r2 = (r2 + String(Scope[1351][4](a2, r5)))
		r2 = (r2 + "')")
		ACCU = Scope[1351][17]
		r1 = a1
		r3 = a0
		throw new Scope[1351][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_203698(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "Port"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	if (!typeof(r0) == "number")
		&& (!typeof(r0) == "string")
		|| (typeof(r0) == "string")
	r3 = Scope[1351][15](r0)
	r3 = r3["length"]
		&& (r3 === 0)
	r3 = Number(r0)
		|| (!r3 === (Number(r0) >>> 0))
		|| (r0 > 65535)
		|| (r0 === 0)
		&& (!r2)
	{
		ACCU = Scope[1351][16]
		r4 = r1
		r5 = r0
		r6 = r2
		throw new Scope[1351][16](r4, r5, r6)
	}
	return (r0 | 0)
}
function func_unknown_203565(a0, a1)
{
	r0 = Scope[1351][21](a1)
	r1 = a0["length"]
	if (r0 === "hex")
	{
		r2 = (r1 % 2)
		if (!r2 === 0)
		{
			r3 = "encoding"
			r5 = "is invalid for data of length"
			r5 = (r5 + String(r1))
			ACCU = Scope[1351][18]
			r4 = a1
			throw new Scope[1351][18](r3, r4, r5)
		}
	}
	return undefined
}
function func_unknown_203339(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "signal"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = Scope[1351][28](r0, r1)
	if (Scope[1351][24][r0] == undefined)
	{
		ACCU = Scope[1351][24][Scope[1351][14](r0)]
		if (!Scope[1351][24][Scope[1351][14](r0)] == undefined)
		{
			r3 = (r0 + " (signals must use all capital letters)")
			ACCU = Scope[1351][20]
			ACCU = new Scope[1351][20](r3)
		}
		else
		{
			ACCU = Scope[1351][20]
			ACCU = new Scope[1351][20](r0)
		}
		throw ACCU
	}
	return undefined
}
function func_unknown_203194(a0, a1)
{
	ACCU = Scope[1351][31](a0, a1)
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r1 = a0[r0]
		r3 = String(a1)
		r3 = (r3 + "[")
		r3 = (r3 + String(r0))
		r2 = (r3 + "]")
		if (r1 == null)
		{
			r5 = <undefined
			ACCU = Scope[1351][17]
			r4 = r2
			r6 = r1
			throw new Scope[1351][17](r4, r5, r6)
		}
		ACCU = Scope[1351][32](r1, r2)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_203114(a0, a1)
{
	ACCU = Scope[1351][31](a0, a1)
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[r0]
		r3 = String(a1)
		r3 = (r3 + "[")
		r3 = (r3 + String(r0))
		r3 = (r3 + "]")
		ACCU = Scope[1351][29](r2, r3)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_203035(a0, a1)
{
	ACCU = Scope[1351][31](a0, a1)
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[r0]
		r3 = String(a1)
		r3 = (r3 + "[")
		r3 = (r3 + String(r0))
		r3 = (r3 + "]")
		ACCU = Scope[1351][28](r2, r3)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_202541(a0, a1, a2)
{
	if (a0 == null)
	ACCU = Scope[1351][11](a0, a1)
		|| (!Scope[1351][11](a0, a1))
	{
		ACCU = a2
	}
	else
	{
		ACCU = a0[a1]
	}
	return ACCU
}
function func_unknown_202473(a0, a1)
{
	if (!typeof(a0) == "boolean")
	{
		r2 = "boolean"
		ACCU = Scope[1351][17]
		r1 = a1
		r3 = a0
		throw new Scope[1351][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_202089(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r3 = a3
	if (!typeof(r0) == "number")
	{
		r6 = "number"
		ACCU = Scope[1351][17]
		r5 = r1
		r7 = r0
		throw new Scope[1351][17](r5, r6, r7)
	}
	if (!r2 == null)
		&& (r0 < r2)
		|| (!r3 == null)
		&& (r0 > r3)
		|| (!r2 == null)
		|| (!r3 == null)
		&& (Scope[1351][7](r0))
	{
		ACCU = r2 == null
		r5 = r1
		if (!r2 == null)
		{
			r7 = ">="
			ACCU = (r7 + String(r2))
		}
		else
		{
			ACCU = ""
		}
		r6 = String(ACCU)
		if (!r2 == null)
		ACCU = r3 == null
			&& (!r3 == null)
		{
			ACCU = " &&"
		}
		else
		{
			ACCU = ""
		}
		r6 = (r6 + String(ACCU))
		ACCU = r3 == null
		if (!r3 == null)
		{
			r7 = "<="
			ACCU = (r7 + String(r3))
		}
		else
		{
			ACCU = ""
		}
		r6 = (r6 + String(ACCU))
		ACCU = Scope[1351][19]
		r7 = r0
		throw new Scope[1351][19](r5, r6, r7)
	}
	return undefined
}
function func_unknown_202023(a0, a1)
{
	if (!typeof(a0) == "string")
	{
		r2 = "string"
		ACCU = Scope[1351][17]
		r1 = a1
		r3 = a0
		throw new Scope[1351][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_201338(a0, a1, a2)
{
	if (typeof(a0) == "undefined")
	{
		a0 = a2
		ACCU = a0
	}
	if (typeof(a0) == "string")
	{
		if (Scope[1351][12](Scope[1351][25], a0) == null)
		{
			ACCU = Scope[1351][18]
			r1 = a1
			r2 = a0
			throw new Scope[1351][18](r1, r2, Scope[1351][26])
		}
		a0 = Scope[1351][10](a0, 8)
	}
	ACCU = Scope[1351][27](a0, a1)
	return a0
}
function func_unknown_201231(a0)
{
	return a0 === (a0 >>> 0)
}
function func_unknown_201200(a0)
{
	return a0 === (a0 | 0)
}
function func_unknown_198820()
{
	if (!Scope[1][358])
	{
		Scope[1][358] = 1
		ACCU = func_unknown_198848(Scope[1][351])
	}
	return Scope[1][351][<invalid-map:6f707865]
}
function func_unknown_198848(a0)
{
	r6 = Scope[1]
	Scope[1352][2] = null
	Scope[1352][3] = null
	Scope[1352][4] = null
	Scope[1352][5] = null
	Scope[1352][6] = null
	Scope[1352][7] = null
	Scope[1352][8] = null
	Scope[1352][9] = null
	r7 = Scope[1][354]()
	r1 = r7["format"]
	r2 = r7["inspect"]
	r7 = Scope[1][357]()
	r8 = r7["codes"]
	Scope[1352][2] = r8["ERR_INVALID_ARG_TYPE"]
	r7 = Scope[1][350]()
	Scope[1352][3] = r7["kResistStopPropagation"]
	r3 = r7["AggregateError"]
	Scope[1352][4] = r7["SymbolDispose"]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	r4 = ACCU
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1352][5] = ACCU
	r7 = Object["getPrototypeOf"](func_unknown_199120)
	Scope[1352][6] = r7["constructor"]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][26][<undefined]
	}
	Scope[1352][7] = ACCU
	r7 = typeof(Scope[1352][7])
	ACCU = r7 < "u"
	if (r7 < "u")
	{
		ACCU = func_unknown_199187
	}
	else
	{
		ACCU = func_unknown_199222
	}
	r5 = ACCU
	Scope[1352][8] = func_unknown_199238
	Scope[1352][9] = func_unknown_199344
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["AggregateError"] = r3
	r11 = {}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["kEmptyObject"] = Object[<invalid-map:65657266](r11)
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["once"] = func_unknown_199468
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["createDeferredPromise"] = func_unknown_199561
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["promisify"] = func_unknown_199647
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["debuglog"] = func_unknown_199717
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["format"] = r1
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["inspect"] = r2
	{"isAsyncFunction": <uninitialized_value, "isArrayBufferView": <uninitialized_value}["isAsyncFunction"] = func_unknown_199782
	{"isAsyncFunction": <uninitialized_value, "isArrayBufferView": <uninitialized_value}["isArrayBufferView"] = func_unknown_199826
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["types"] = {"isAsyncFunction": <uninitialized_value, "isArrayBufferView": <uninitialized_value}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["isBlob"] = r5
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["deprecate"] = func_unknown_199879
	ACCU = Scope[1][21]["addAbortListener"]
	r7 = a0
	if (!Scope[1][21]["addAbortListener"])
	{
		ACCU = func_unknown_199941
	}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["addAbortListener"] = ACCU
	ACCU = r4[<invalid-map:796e61]
	if (!r4[<invalid-map:796e61])
	{
		ACCU = func_unknown_200272
	}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["AbortSignalAny"] = ACCU
	r7[<invalid-map:6f707865] = {"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}
	r7 = a0[<invalid-map:6f707865]
	r7 = r7["promisify"]
	r10 = "nodejs.util.promisify.custom"
	r7["custom"] = Symbol[<invalid-map:726f66](r10)
	return undefined
}
