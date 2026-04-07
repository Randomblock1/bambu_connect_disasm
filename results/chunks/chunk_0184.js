function func_unknown_77607(a0, a1)
{
	if (!typeof(a0) == "function")
		|| (Scope[1479][22](a0))
	{
		r2 = "Function"
		ACCU = Scope[1479][17]
		r1 = a1
		r3 = a0
		throw new Scope[1479][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_77539(a0, a1)
{
	if (!typeof(a0) == "function")
	{
		r2 = "Function"
		ACCU = Scope[1479][17]
		r1 = a1
		r3 = a0
		throw new Scope[1479][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_77427(a0, a1)
{
	if (!a0 == undefined)
	{
		if (a0 == null)
			|| (!typeof(a0) == "object")
		r0 = "aborted"
			|| (!r0 in a0)
		{
			r2 = <undefined
			ACCU = Scope[1479][17]
			r1 = a1
			r3 = a0
			throw new Scope[1479][17](r1, r2, r3)
		}
	}
	return undefined
}
function func_unknown_77026(a0, a1)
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
	if (!Scope[1479][23](r0))
	{
		ACCU = Scope[1479][17]
		r3 = r1
		r5 = r0
		throw new Scope[1479][17](r3, ["Buffer", <invalid-map:ffe2f80a, <invalid-map:61746144], r5)
	}
	return undefined
}
function func_unknown_76452(a0, a1, a2)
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
	if (!Scope[1479][2](r0))
	{
		r6 = "Array"
		ACCU = Scope[1479][17]
		r5 = r1
		r7 = r0
		throw new Scope[1479][17](r5, r6, r7)
	}
	r4 = r0["length"]
	if (r4 < r2)
	{
		r4 = "must be longer than"
		r3 = (r4 + String(r2))
		ACCU = Scope[1479][18]
		r5 = r1
		r6 = r0
		r7 = r3
		throw new Scope[1479][18](r5, r6, r7)
	}
	return undefined
}
function func_unknown_76351(a0, a1)
{
	if (!a0 == null)
	{
		if (!typeof(a0) == "object")
		{
			if (!typeof(a0) == "function")
			{
				r2 = "a dictionary"
				ACCU = Scope[1479][17]
				r1 = a1
				r3 = a0
				throw new Scope[1479][17](r1, r2, r3)
			}
		}
	}
	return undefined
}
function func_unknown_76148(a0, a1, a2)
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
	r3 = Scope[1479][30](r6, r7, false)
	r7 = "allowFunction"
	r6 = r2
	r4 = Scope[1479][30](r6, r7, false)
	r7 = "nullable"
	r6 = r2
	if (!Scope[1479][30](r6, r7, false))
		&& (r0 == null)
		|| (!r3)
		&& (Scope[1479][2](r0))
		|| (!typeof(r0) == "object")
		&& (!r4)
		|| (!typeof(r0) == "function")
	{
		r7 = "Object"
		ACCU = Scope[1479][17]
		r6 = r1
		r8 = r0
		throw new Scope[1479][17](r6, r7, r8)
	}
	return undefined
}
function func_unknown_75885(a0, a1, a2)
{
	if (!Scope[1479][3](a2, a0))
	{
		r1 = "must be one of:"
		r3 = Scope[1479][5](a2, func_unknown_75945)
		r4 = ","
		r0 = (r1 + Scope[1479][4](r3, r4))
		ACCU = Scope[1479][18]
		r2 = a1
		r3 = a0
		r4 = r0
		throw new Scope[1479][18](r2, r3, r4)
	}
	return undefined
}
function func_unknown_75945(a0)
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
		ACCU = Scope[1479][13](a0)
	}
	return ACCU
}
function func_unknown_75375(a0, a1, a2)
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
		ACCU = Scope[1479][17]
		r6 = r1
		r8 = r0
		throw new Scope[1479][17](r6, r7, r8)
	}
	if (!Scope[1479][6](r0))
	{
		r7 = "an integer"
		ACCU = Scope[1479][19]
		r6 = r1
		r8 = r0
		throw new Scope[1479][19](r6, r7, r8)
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
		ACCU = Scope[1479][19]
		r6 = r1
		r8 = r0
		throw new Scope[1479][19](r6, r7, r8)
	}
	return undefined
}
function func_unknown_75187(a0, a1, a2, a3)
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
		ACCU = Scope[1479][17]
		r5 = r1
		r7 = r0
		throw new Scope[1479][17](r5, r6, r7)
	}
	if (!Scope[1479][6](r0))
	{
		r6 = "an integer"
		ACCU = Scope[1479][19]
		r5 = r1
		r7 = r0
		throw new Scope[1479][19](r5, r6, r7)
	}
	if (r0 < r2)
		|| (r0 > r3)
	{
		r6 = ">="
		r6 = (r6 + String(r2))
		r6 = (r6 + " && <=")
		r6 = (r6 + String(r3))
		ACCU = Scope[1479][19]
		r5 = r1
		r7 = r0
		throw new Scope[1479][19](r5, r6, r7)
	}
	return undefined
}
function func_unknown_75018(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = Scope[1479][9]
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = Scope[1479][8]
	}
	else
	{
		ACCU = a3
	}
	r3 = ACCU
	if (!typeof(r0) == "number")
	{
		r6 = "number"
		ACCU = Scope[1479][17]
		r5 = r1
		r7 = r0
		throw new Scope[1479][17](r5, r6, r7)
	}
	if (!Scope[1479][6](r0))
	{
		r6 = "an integer"
		ACCU = Scope[1479][19]
		r5 = r1
		r7 = r0
		throw new Scope[1479][19](r5, r6, r7)
	}
	if (r0 < r2)
		|| (r0 > r3)
	{
		r6 = ">="
		r6 = (r6 + String(r2))
		r6 = (r6 + " && <=")
		r6 = (r6 + String(r3))
		ACCU = Scope[1479][19]
		r5 = r1
		r7 = r0
		throw new Scope[1479][19](r5, r6, r7)
	}
	return undefined
}
function func_unknown_78021(a0)
{
	if (typeof(a0) == "string")
	{
		r6 = "hints"
		ACCU = Scope[1479][34](a0, r6)
		return a0
	}
	if (Scope[1479][2](a0))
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
			ACCU = Scope[1479][34](r3, r6)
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
	ACCU = Scope[1479][18]
	r6 = a0
	throw new Scope[1479][18](r5, r6, r7)
}
function func_unknown_77881(a0, a1)
{
	if (typeof(a0) == "undefined")
		|| (!Scope[1479][12](Scope[1479][33], a0))
	{
		r3 = "must be an array or string of format \"</styles.css>; rel=preload; as=style\""
		ACCU = Scope[1479][18]
		r1 = a1
		r2 = a0
		throw new Scope[1479][18](r1, r2, r3)
	}
	return undefined
}
function func_unknown_77746(a0, a1, a2)
{
	if (!Scope[1479][3](a2, a0))
	{
		r2 = "('"
		r5 = "|"
		r2 = (r2 + String(Scope[1479][4](a2, r5)))
		r2 = (r2 + "')")
		ACCU = Scope[1479][17]
		r1 = a1
		r3 = a0
		throw new Scope[1479][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_77251(a0, a1, a2)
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
	r3 = Scope[1479][15](r0)
	r3 = r3["length"]
		&& (r3 === 0)
	r3 = Number(r0)
		|| (!r3 === (Number(r0) >>> 0))
		|| (r0 > 65535)
		|| (r0 === 0)
		&& (!r2)
	{
		ACCU = Scope[1479][16]
		r4 = r1
		r5 = r0
		r6 = r2
		throw new Scope[1479][16](r4, r5, r6)
	}
	return (r0 | 0)
}
function func_unknown_77118(a0, a1)
{
	r0 = Scope[1479][21](a1)
	r1 = a0["length"]
	if (r0 === "hex")
	{
		r2 = (r1 % 2)
		if (!r2 === 0)
		{
			r3 = "encoding"
			r5 = "is invalid for data of length"
			r5 = (r5 + String(r1))
			ACCU = Scope[1479][18]
			r4 = a1
			throw new Scope[1479][18](r3, r4, r5)
		}
	}
	return undefined
}
function func_unknown_76892(a0, a1)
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
	ACCU = Scope[1479][28](r0, r1)
	if (Scope[1479][24][r0] == undefined)
	{
		ACCU = Scope[1479][24][Scope[1479][14](r0)]
		if (!Scope[1479][24][Scope[1479][14](r0)] == undefined)
		{
			r3 = (r0 + " (signals must use all capital letters)")
			ACCU = Scope[1479][20]
			ACCU = new Scope[1479][20](r3)
		}
		else
		{
			ACCU = Scope[1479][20]
			ACCU = new Scope[1479][20](r0)
		}
		throw ACCU
	}
	return undefined
}
function func_unknown_76747(a0, a1)
{
	ACCU = Scope[1479][31](a0, a1)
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
			ACCU = Scope[1479][17]
			r4 = r2
			r6 = r1
			throw new Scope[1479][17](r4, r5, r6)
		}
		ACCU = Scope[1479][32](r1, r2)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_76667(a0, a1)
{
	ACCU = Scope[1479][31](a0, a1)
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[r0]
		r3 = String(a1)
		r3 = (r3 + "[")
		r3 = (r3 + String(r0))
		r3 = (r3 + "]")
		ACCU = Scope[1479][29](r2, r3)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_76588(a0, a1)
{
	ACCU = Scope[1479][31](a0, a1)
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[r0]
		r3 = String(a1)
		r3 = (r3 + "[")
		r3 = (r3 + String(r0))
		r3 = (r3 + "]")
		ACCU = Scope[1479][28](r2, r3)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_76094(a0, a1, a2)
{
	if (a0 == null)
	ACCU = Scope[1479][11](a0, a1)
		|| (!Scope[1479][11](a0, a1))
	{
		ACCU = a2
	}
	else
	{
		ACCU = a0[a1]
	}
	return ACCU
}
function func_unknown_76026(a0, a1)
{
	if (!typeof(a0) == "boolean")
	{
		r2 = "boolean"
		ACCU = Scope[1479][17]
		r1 = a1
		r3 = a0
		throw new Scope[1479][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_75642(a0, a1, a2, a3)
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
		ACCU = Scope[1479][17]
		r5 = r1
		r7 = r0
		throw new Scope[1479][17](r5, r6, r7)
	}
	if (!r2 == null)
		&& (r0 < r2)
		|| (!r3 == null)
		&& (r0 > r3)
		|| (!r2 == null)
		|| (!r3 == null)
		&& (Scope[1479][7](r0))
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
		ACCU = Scope[1479][19]
		r7 = r0
		throw new Scope[1479][19](r5, r6, r7)
	}
	return undefined
}
function func_unknown_75576(a0, a1)
{
	if (!typeof(a0) == "string")
	{
		r2 = "string"
		ACCU = Scope[1479][17]
		r1 = a1
		r3 = a0
		throw new Scope[1479][17](r1, r2, r3)
	}
	return undefined
}
function func_unknown_74891(a0, a1, a2)
{
	if (typeof(a0) == "undefined")
	{
		a0 = a2
		ACCU = a0
	}
	if (typeof(a0) == "string")
	{
		if (Scope[1479][12](Scope[1479][25], a0) == null)
		{
			ACCU = Scope[1479][18]
			r1 = a1
			r2 = a0
			throw new Scope[1479][18](r1, r2, Scope[1479][26])
		}
		a0 = Scope[1479][10](a0, 8)
	}
	ACCU = Scope[1479][27](a0, a1)
	return a0
}
function func_unknown_74784(a0)
{
	return a0 === (a0 >>> 0)
}
function func_unknown_74753(a0)
{
	return a0 === (a0 | 0)
}
function func_unknown_68887()
{
	r5 = Scope[1]
	Scope[1480][2] = null
	Scope[1480][3] = null
	Scope[1480][4] = null
	Scope[1480][5] = null
	Scope[1480][6] = null
	Scope[1480][7] = null
	Scope[1480][8] = null
	Scope[1480][9] = null
	Scope[1480][10] = func_unknown_69165
	Scope[1480][11] = func_unknown_69225
	Scope[1480][12] = func_unknown_69354
	if (Scope[1][218])
	{
		return Scope[1][217]
	}
	Scope[1][218] = 1
	r6 = Scope[1][215]()
	Scope[1480][2] = r6["format"]
	Scope[1480][3] = r6["inspect"]
	r0 = r6["AggregateError"]
	ACCU = globalThis["AggregateError"]
	if (!globalThis["AggregateError"])
	{
		ACCU = r0
	}
	Scope[1480][4] = ACCU
	r7 = "kIsNodeError"
	Scope[1480][5] = Symbol(r7)
	Scope[1480][6] = ["string", "function", "number", "object", "Function", "Object", "boolean", "bigint", "symbol"]
	Scope[1480][7] = /^([A-Z][a-z0-9]*)+$/
	Scope[1480][8] = "__node_internal_"
	Scope[1480][9] = {}
	r7 = <ClassBoilerplate
	ACCU = DefineClass(r7, func_unknown_70378, Error)
	r7 = "ERR_ASSERTION"
	r8 = "%s"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_INVALID_ARG_TYPE"
	ACCU = func_unknown_69730(r7, func_unknown_70627, TypeError)
	r7 = "ERR_INVALID_ARG_VALUE"
	ACCU = func_unknown_69730(r7, func_unknown_72245, TypeError)
	r7 = "ERR_INVALID_RETURN_VALUE"
	ACCU = func_unknown_69730(r7, func_unknown_72440, TypeError)
	r7 = "ERR_MISSING_ARGS"
	ACCU = func_unknown_69730(r7, func_unknown_72682, TypeError)
	r7 = "ERR_OUT_OF_RANGE"
	ACCU = func_unknown_69730(r7, func_unknown_73067, RangeError)
	r7 = "ERR_MULTIPLE_CALLBACK"
	r8 = "Callback called multiple times"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_METHOD_NOT_IMPLEMENTED"
	r8 = "The %s method is not implemented"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_ALREADY_FINISHED"
	r8 = "Cannot call %s after a stream was finished"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_CANNOT_PIPE"
	r8 = "Cannot pipe, not readable"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_DESTROYED"
	r8 = "Cannot call %s after a stream was destroyed"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_NULL_VALUES"
	r8 = "May not write null values to stream"
	ACCU = func_unknown_69730(r7, r8, TypeError)
	r7 = "ERR_STREAM_PREMATURE_CLOSE"
	r8 = "Premature close"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_PUSH_AFTER_EOF"
	r8 = "stream.push() after EOF"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_UNSHIFT_AFTER_END_EVENT"
	r8 = "stream.unshift() after end event"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_STREAM_WRITE_AFTER_END"
	r8 = "write after end"
	ACCU = func_unknown_69730(r7, r8, Error)
	r7 = "ERR_UNKNOWN_ENCODING"
	r8 = "Unknown encoding: %s"
	ACCU = func_unknown_69730(r7, r8, TypeError)
	{"AbortError": <uninitialized_value, "aggregateTwoErrors": <uninitialized_value, "hideStackFrames": <uninitialized_value, "codes": <uninitialized_value}["AbortError"] = func_unknown_70378
	{"AbortError": <uninitialized_value, "aggregateTwoErrors": <uninitialized_value, "hideStackFrames": <uninitialized_value, "codes": <uninitialized_value}["aggregateTwoErrors"] = func_unknown_70122(func_unknown_70204)
	{"AbortError": <uninitialized_value, "aggregateTwoErrors": <uninitialized_value, "hideStackFrames": <uninitialized_value, "codes": <uninitialized_value}["hideStackFrames"] = func_unknown_70122
	{"AbortError": <uninitialized_value, "aggregateTwoErrors": <uninitialized_value, "hideStackFrames": <uninitialized_value, "codes": <uninitialized_value}["codes"] = Scope[1480][9]
	Scope[1][217] = {"AbortError": <uninitialized_value, "aggregateTwoErrors": <uninitialized_value, "hideStackFrames": <uninitialized_value, "codes": <uninitialized_value}
	return Scope[1][217]
}
function func_unknown_73067(a0, a1, a2)
{
	r3 = "Missing \"range\" argument"
	ACCU = Scope[1480][10](a1, r3)
	r0 = undefined
	if (Number[<invalid-map:6e497369](a2))
	r1 = <invalid-map:6874614d[<invalid-map:736261](a2)
		&& (r1 > 4294967296.0)
	{
		r2 = String(a2)
		r0 = Scope[1480][11](r2)
	}
	else
	{
		if (typeof(a2) == "bigint")
		{
			r0 = String(a2)
			r2 = 2n
			ACCU = a2 > (r2 ** 32n)
			if (!a2 > (r2 ** 32n))
			{
				r2 = 2n
				ACCU = a2 < (-(r2 ** 32n))
			}
			if (ACCU)
			{
				r0 = Scope[1480][11](r0)
			}
			r1 = r0
			r0 = (r0 + "n")
		}
		else
		{
			r0 = Scope[1480][3](a2)
		}
	}
	r1 = "The value of \""
	r1 = (r1 + String(a0))
	r1 = (r1 + "\" is out of range. It must be")
	r1 = (r1 + String(a1))
	r1 = (r1 + ". Received")
	return (r1 + String(r0))
}
function func_unknown_72682()
{
	r1 = ...
	r0 = ...
	r6 = r1["length"]
	r6 = r6 > 0
	r7 = "At least one arg needs to be specified"
	ACCU = Scope[1480][10](r6, r7)
	r2 = undefined
	r3 = r1["length"]
	ACCU = Array[<invalid-map:72417369](r1)
	if (Array[<invalid-map:72417369](r1))
	{
		ACCU = r0
	}
	else
	{
		[0][0] = r0
		ACCU = [0]
	}
	r7 = ACCU
	r6 = r7[<invalid-map:70616d]
	r6 = r6(func_unknown_72807)
	r5 = r6[<invalid-map:6e696f6a]
	r7 = " or"
	r0 = r5(r7)
	r5 = r3
	CASE_1 = r5 === 2
	switch ()
	case r3 === 1:
	{
		r6 = "The"
		r6 = (r6 + String(r0[0]))
		r5 = r2
		r2 = (r2 + (r6 + " argument"))
		break
	}
	case CASE_1:
	{
		r6 = "The"
		r6 = (r6 + String(r0[0]))
		r6 = (r6 + " and")
		r6 = (r6 + String(r0[1]))
		r5 = r2
		r2 = (r2 + (r6 + " arguments"))
		break
	}
	default:
	{
		r5 = r0[<invalid-map:706f70]
		r4 = r5()
		r6 = "The"
		r7 = r0[<invalid-map:6e696f6a]
		r9 = ","
		r6 = (r6 + String(r7(r9)))
		r6 = (r6 + ", and")
		r6 = (r6 + String(r4))
		r5 = r2
		r2 = (r2 + (r6 + " arguments"))
	}
	r5 = String(r2)
	return (r5 + " must be specified")
}
function func_unknown_72807(a0)
{
	r0 = "\""
	r0 = (r0 + String(a0))
	return (r0 + "\"")
}
function func_unknown_72440(a0, a1, a2)
{
	if (!a2 == null)
	r0 = a2["constructor"]
		&& (!a2["constructor"] == null)
		&& (!r0 == undefined)
	ACCU = r0["name"]
		&& (r0["name"])
	{
		r2 = "instance of"
		r3 = a2["constructor"]
		ACCU = (r2 + String(r3["name"]))
	}
	else
	{
		r2 = "type"
		ACCU = (r2 + typeof(a2))
	}
	r1 = ACCU
	r2 = "Expected"
	r2 = (r2 + String(a0))
	r2 = (r2 + " to be returned from the \"")
	r2 = (r2 + String(a1))
	r2 = (r2 + "\" function but got")
	r2 = (r2 + String(r1))
	return (r2 + ".")
}
function func_unknown_72245(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = "is invalid"
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r3 = Scope[1480][3](r1)
	r4 = r3["length"]
	if (r4 > 128)
	{
		r4 = r3[<invalid-map:63696c73]
		r4 = r4(0, 128)
		r3 = (r4 + "...")
	}
	r4 = "The"
	r5 = r0[<invalid-map:6c636e69]
	r7 = "."
	ACCU = r5(r7)
	if (r5(r7))
	{
		ACCU = "property"
	}
	else
	{
		ACCU = "argument"
	}
	r4 = (r4 + String(ACCU))
	r4 = (r4 + " '")
	r4 = (r4 + String(r0))
	r4 = (r4 + "'")
	r4 = (r4 + String(r2))
	r4 = (r4 + ". Received")
	return (r4 + String(r3))
}
function func_unknown_70627(a0, a1, a2)
{
	r15 = typeof(a0) == "string"
	r16 = "'name' must be a string"
	ACCU = Scope[1480][10](r15, r16)
	if (!Array[<invalid-map:72417369](a1))
	{
		[0][0] = a1
		a1 = [0]
		ACCU = [0]
	}
	r0 = "The"
	r14 = a0[<invalid-map:73646e65]
	r16 = " argument"
	if (r14(r16))
	{
		r15 = String(a0)
		r14 = r0
		r0 = (r0 + (r15 + ""))
	}
	else
	{
		r15 = "\""
		r15 = (r15 + String(a0))
		r15 = (r15 + "\"")
		r16 = a0[<invalid-map:6c636e69]
		r18 = "."
		ACCU = r16(r18)
		r14 = r0
		if (r16(r18))
		{
			ACCU = "property"
		}
		else
		{
			ACCU = "argument"
		}
		r15 = (r15 + String(ACCU))
		r0 = (r14 + (r15 + ""))
	}
	r14 = r0
	r0 = (r0 + "must be")
	r1 = []
	r2 = []
	r3 = []
	r15 = GetIterator(a1)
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
			r21 = r14()
			if (r21["done"]) break
			r21 = r21["value"]
			r16 = false
			r5 = r21
			r13 = r5
			r22 = typeof(r5) == "string"
			r23 = "All expected entries have to be of type string"
			ACCU = Scope[1480][10](r22, r23)
			ACCU = Scope[1480][6][<invalid-map:6c636e69](r5)
			if (Scope[1480][6][<invalid-map:6c636e69](r5))
			{
				r21 = r1[<invalid-map:68737570]
				r23 = r13[<invalid-map:6f4c6f74]
				r23 = r23()
				ACCU = r21(r23)
				continue
				if (Scope[1480][7][<invalid-map:74736574](r13))
				{
					r21 = r2[<invalid-map:68737570]
					ACCU = r21(r13)
					continue
					r22 = !(r13 === "object")
					r23 = "The value \"object\" should be written as \"Object\""
					ACCU = Scope[1480][10](r22, r23)
					r21 = r3[<invalid-map:68737570]
					ACCU = r21(r13)
				}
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
				ACCU = r22()
			}
			catch {}
		}
	}
	if (r17 === 0)
	{
		ACCU = r19
		throw r18
	}
	r14 = r2["length"]
	if (r14 > 0)
	{
		r14 = r1[<invalid-map:65646e69]
		r16 = "object"
		r11 = r14(r16)
		if (!(r11 === -1))
		{
			r14 = r1[<invalid-map:696c7073]
			r15 = r1
			r16 = r15
			r17 = r11
			ACCU = r14(r16, r17, 1)
			r14 = r2[<invalid-map:68737570]
			r16 = "Object"
			ACCU = r14(r16)
		}
	}
	r14 = r1["length"]
	if (r14 > 0)
	{
		r14 = r1["length"]
		CASE_1 = r14 === 2
		switch ()
		case r14 === 1:
		{
			r15 = "of type"
			r14 = r0
			r0 = (r0 + (r15 + String(r1[0])))
			break
		}
		case CASE_1:
		{
			r15 = "one of type"
			r15 = (r15 + String(r1[0]))
			r15 = (r15 + " or")
			r14 = r0
			r0 = (r0 + (r15 + String(r1[1])))
			break
		}
		default:
		{
			r14 = r1[<invalid-map:706f70]
			r10 = r14()
			r15 = "one of type"
			r16 = r1[<invalid-map:6e696f6a]
			r18 = ","
			r15 = (r15 + String(r16(r18)))
			r15 = (r15 + ", or")
			r14 = r0
			r0 = (r0 + (r15 + String(r10)))
		}
		r14 = r2["length"]
		ACCU = r14 > 0
		if (!r14 > 0)
		{
			r14 = r3["length"]
			ACCU = r14 > 0
		}
		if (ACCU)
		{
			r14 = r0
			r0 = (r0 + " or")
		}
	}
	r14 = r2["length"]
	if (r14 > 0)
	{
		r14 = r2["length"]
		CASE_1 = r14 === 2
		switch ()
		case r14 === 1:
		{
			r15 = "an instance of"
			r14 = r0
			r0 = (r0 + (r15 + String(r2[0])))
			break
		}
		case CASE_1:
		{
			r15 = "an instance of"
			r15 = (r15 + String(r2[0]))
			r15 = (r15 + " or")
			r14 = r0
			r0 = (r0 + (r15 + String(r2[1])))
			break
		}
		default:
		{
			r14 = r2[<invalid-map:706f70]
			r9 = r14()
			r15 = "an instance of"
			r16 = r2[<invalid-map:6e696f6a]
			r18 = ","
			r15 = (r15 + String(r16(r18)))
			r15 = (r15 + ", or")
			r14 = r0
			r0 = (r0 + (r15 + String(r9)))
		}
		r14 = r3["length"]
		if (r14 > 0)
		{
			r14 = r0
			r0 = (r0 + " or")
		}
	}
	r14 = r3["length"]
	CASE_2 = r14 === 2
	switch ()
	case r14 === 0:
	{
		break
	}
	case r14 === 1:
	{
		r15 = r3[0]
		r14 = r15[<invalid-map:6f4c6f74]
		r14 = r14()
		if (!(r14 === r3[0]))
		{
			r14 = r0
			r0 = (r0 + "an")
		}
		r14 = r0
		r0 = (r0 + String(r3[0]))
		break
	}
	case CASE_2:
	{
		r15 = "one of"
		r15 = (r15 + String(r3[0]))
		r15 = (r15 + " or")
		r14 = r0
		r0 = (r0 + (r15 + String(r3[1])))
		break
	}
	default:
	{
		r14 = r3[<invalid-map:706f70]
		r8 = r14()
		r15 = "one of"
		r16 = r3[<invalid-map:6e696f6a]
		r18 = ","
		r15 = (r15 + String(r16(r18)))
		r15 = (r15 + ", or")
		r14 = r0
		r0 = (r0 + (r15 + String(r8)))
	}
	if (a2 == null)
	{
		r15 = ". Received"
		r14 = r0
		r0 = (r0 + (r15 + String(a2)))
	}
	else
	{
		if (typeof(a2) == "function")
			&& (a2["name"])
		{
			r15 = ". Received function"
			r14 = r0
			r0 = (r0 + (r15 + String(a2["name"])))
		}
		else
		{
			if (typeof(a2) == "object")
			{
				r4 = a2["constructor"]
				if (!a2["constructor"] == null)
					&& (!r4 == undefined)
					&& (r4["name"])
				{
					r15 = ". Received an instance of"
					r16 = a2["constructor"]
					r14 = r0
					r0 = (r0 + (r15 + String(r16["name"])))
				}
				else
				{
					r7 = Scope[1480][3](a2, {"depth": -1})
					r15 = ". Received"
					r14 = r0
					r0 = (r0 + (r15 + String(r7)))
				}
			}
			else
			{
				r6 = Scope[1480][3](a2, {"colors": <false})
				r14 = r6["length"]
				if (r14 > 25)
				{
					r15 = r6[<invalid-map:63696c73]
					r14 = String(r15(0, 25))
					r6 = (r14 + "...")
				}
				r15 = ". Received type"
				r15 = (r15 + typeof(a2))
				r15 = (r15 + " (")
				r15 = (r15 + String(r6))
				r14 = r0
				r0 = (r0 + (r15 + ")"))
			}
		}
	}
	return r0
}
function func_unknown_70378(a0, a1)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = "The operation was aborted"
	}
	else
	{
		ACCU = a0
	}
	r2 = ACCU
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	if (!ACCU == undefined)
	{
		if (!typeof(r3) == "object")
		{
			r6 = "options"
			r7 = "Object"
			ACCU = Scope[1480][9]["ERR_INVALID_ARG_TYPE"]
			r8 = r3
			throw new Scope[1480][9]["ERR_INVALID_ARG_TYPE"](r6, r7, r8)
		}
	}
	//FindNonDefaultConstructorOrConstruct
	r5 = <closure>
	r7 = r2
	r8 = r3
	r9 = r0
	r6 = r11
	if (!r10)
	{
		ACCU = r9
		r6 = new r6(r7, r8)
	}
	ACCU = this
	this = r6
	this["code"] = "ABORT_ERR"
	this["name"] = "AbortError"
	return this
}
function func_unknown_70204(a0, a1)
{
	if (a0)
	{
		if (a1)
		{
			if (!a0 === a1)
			{
				r3 = a1["errors"]
				if (Array[<invalid-map:72417369](r3))
				{
					r2 = a1["errors"]
					r1 = r2[<invalid-map:68737570]
					ACCU = r1(a0)
					return a1
				}
				[0, 0][0] = a1
				[0, 0][1] = a0
				r3 = a1["message"]
				ACCU = Scope[1480][4]
				r0 = new Scope[1480][4]([0, 0], r3)
				r0["code"] = a1["code"]
				return r0
			}
		}
	}
	ACCU = a0
	if (!a0)
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_70122(a0)
{
	r4 = "name"
	{"value": <uninitialized_value}["value"] = (Scope[1480][8] + a0["name"])
	r3 = a0
	ACCU = Object["defineProperty"](r3, r4, {"value": <uninitialized_value})
	return a0
}
function func_unknown_69730(a0, a1, a2)
{
	r1 = Scope[1480]
	Scope[1481][3] = a0
	Scope[1481][2] = a1
	if (!a2)
	{
		a2 = Error
	}
	r3 = <ClassBoilerplate
	r5 = a2
	ACCU = DefineClass(r3, func_unknown_69780, r5, func_unknown_69811)
	{"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <true}["value"] = a2["name"]
	{"name": <uninitialized_value, "toString": <uninitialized_value}["name"] = {"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <true}
	{"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <true}["value"] = func_unknown_69974
	{"name": <uninitialized_value, "toString": <uninitialized_value}["toString"] = {"value": <uninitialized_value, "writable": <true, "enumerable": <false, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](func_unknown_69780["prototype"], {"name": <uninitialized_value, "toString": <uninitialized_value})
	func_unknown_69780["prototype"]["code"] = Scope[1481][3]
	func_unknown_69780["prototype"][Scope[1480][5]] = true
	Scope[1480][9][Scope[1481][3]] = func_unknown_69780
	return undefined
}
function func_unknown_69974()
{
	r0 = String(this["name"])
	r0 = (r0 + " [")
	r0 = (r0 + String(Scope[1481][3]))
	r0 = (r0 + "]:")
	return (r0 + String(this["message"]))
}
function func_unknown_69811()
{
	r0 = String(this["name"])
	r0 = (r0 + " [")
	r0 = (r0 + String(Scope[1481][3]))
	r0 = (r0 + "]:")
	return (r0 + String(this["message"]))
}
function func_unknown_69780()
{
	r3 = ...
	r2 = r3
	r10 = r3
	r7 = Scope[1480][12](Scope[1481][3], Scope[1481][2], r10)
	//FindNonDefaultConstructorOrConstruct
	r5 = <closure>
	r8 = r0
	r6 = r10
	if (!Scope[1481][2])
	{
		ACCU = r8
		r6 = new r6(r7)
	}
	ACCU = this
	this = r6
	return this
}
function func_unknown_69354(a0, a1, a2)
{
	if (typeof(a1) == "function")
	{
		r2 = a1["length"]
		r2 = r2 <= a2["length"]
		r3 = "Code:"
		r3 = (r3 + String(a0))
		r3 = (r3 + "; The provided arguments length (")
		r3 = (r3 + String(a2["length"]))
		r3 = (r3 + ") does not match the required ones (")
		r3 = (r3 + String(a1["length"]))
		r3 = (r3 + ").")
		ACCU = Scope[1480][10](r2, r3)
		r2 = undefined
		r3 = a2
		return a1.call(r2, ...r3)
	}
	r1 = a1[<invalid-map:6374616d]
	r3 = /%[dfijoOs]/g
	ACCU = r1(r3)
	if (!r1(r3))
	{
		ACCU = []
	}
	r1 = ACCU
	r0 = r1["length"]
	r2 = r0 === a2["length"]
	r3 = "Code:"
	r3 = (r3 + String(a0))
	r3 = (r3 + "; The provided arguments length (")
	r3 = (r3 + String(a2["length"]))
	r3 = (r3 + ") does not match the required ones (")
	r3 = (r3 + String(r0))
	r3 = (r3 + ").")
	ACCU = Scope[1480][10](r2, r3)
	r1 = a2["length"]
	ACCU = r1 === 0
	if (r1 === 0)
	{
		ACCU = a1
	}
	else
	{
		r2 = undefined
		r3 = a1
		r4 = a2
		ACCU = Scope[1480][2].call(r2, r3, ...r4)
	}
	return ACCU
}
function func_unknown_69225(a0)
{
	r0 = ""
	r1 = a0["length"]
	r3 = a0[0]
	ACCU = r3 === "-"
	if (r3 === "-")
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r2 = ACCU
	while (true)
	{
		if (!r1 >= (r2 + 4)) break
		r3 = "_"
		r4 = a0[<invalid-map:63696c73]
		r6 = (r1 - 3)
		r3 = (r3 + String(r4(r6, r1)))
		r0 = (r3 + String(r0))
		r1 = (r1 - 3)
	}
	r4 = a0[<invalid-map:63696c73]
	r3 = String(r4(0, r1))
	return (r3 + String(r0))
}
function func_unknown_69165(a0, a1)
{
	if (!a0)
	{
		ACCU = Scope[1480][9]["ERR_INTERNAL_ASSERTION"]
		throw new Scope[1480][9]["ERR_INTERNAL_ASSERTION"](r1)
	}
	return undefined
}
function func_unknown_66293()
{
	if (!Scope[1][214])
	{
		Scope[1][214] = 1
		ACCU = func_unknown_66321(Scope[1][182])
	}
	return Scope[1][182][<invalid-map:6f707865]
}
function func_unknown_66321(a0)
{
	r4 = Scope[1]
	Scope[1482][2] = null
	Scope[1482][3] = null
	Scope[1482][4] = null
	Scope[1482][5] = null
	Scope[1482][6] = null
	Scope[1482][7] = null
	Scope[1482][8] = null
	r5 = Scope[1][181]()
	Scope[1482][2] = r5["kResistStopPropagation"]
	Scope[1482][3] = r5["SymbolDispose"]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	r1 = ACCU
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1482][4] = ACCU
	r5 = Object["getPrototypeOf"](func_unknown_66512)
	Scope[1482][5] = r5["constructor"]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][26][<undefined]
	}
	Scope[1482][6] = ACCU
	r5 = typeof(Scope[1482][6])
	ACCU = r5 < "u"
	if (r5 < "u")
	{
		ACCU = func_unknown_66579
	}
	else
	{
		ACCU = func_unknown_66614
	}
	r2 = ACCU
	Scope[1482][7] = func_unknown_66630
	Scope[1482][8] = func_unknown_66755
	r6 = <ClassBoilerplate
	ACCU = DefineClass(r6, func_unknown_66868, Error)
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["AggregateError"] = func_unknown_66868
	r9 = {}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["kEmptyObject"] = Object[<invalid-map:65657266](r9)
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["once"] = func_unknown_67137
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["createDeferredPromise"] = func_unknown_67230
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["promisify"] = func_unknown_67316
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["debuglog"] = func_unknown_67386
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["format"] = func_unknown_67416
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["inspect"] = func_unknown_67658
	{"isAsyncFunction": <uninitialized_value, "isArrayBufferView": <uninitialized_value}["isAsyncFunction"] = func_unknown_68015
	{"isAsyncFunction": <uninitialized_value, "isArrayBufferView": <uninitialized_value}["isArrayBufferView"] = func_unknown_68059
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["types"] = {"isAsyncFunction": <uninitialized_value, "isArrayBufferView": <uninitialized_value}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["isBlob"] = r2
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["deprecate"] = func_unknown_68112
	ACCU = Scope[1][21]["addAbortListener"]
	r5 = a0
	if (!Scope[1][21]["addAbortListener"])
	{
		ACCU = func_unknown_68174
	}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["addAbortListener"] = ACCU
	ACCU = r1[<invalid-map:796e61]
	if (!r1[<invalid-map:796e61])
	{
		ACCU = func_unknown_68524
	}
	{"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}["AbortSignalAny"] = ACCU
	r5[<invalid-map:6f707865] = {"AggregateError": <uninitialized_value, "kEmptyObject": <uninitialized_value, "once": <uninitialized_value, "createDeferredPromise": <uninitialized_value, "promisify": <uninitialized_value, "debuglog": <uninitialized_value, "format": <uninitialized_value, "inspect": <uninitialized_value, "types": <uninitialized_value, "isBlob": <uninitialized_value, "deprecate": <uninitialized_value, "addAbortListener": <uninitialized_value, "AbortSignalAny": <uninitialized_value}
	r5 = a0[<invalid-map:6f707865]
	r5 = r5["promisify"]
	r8 = "nodejs.util.promisify.custom"
	r5["custom"] = Symbol[<invalid-map:726f66](r8)
	return undefined
}
