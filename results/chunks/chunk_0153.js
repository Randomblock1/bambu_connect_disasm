function func_unknown_420612(a0)
{
	ACCU = Scope[1217][3]
	if (Scope[1217][3])
	{
		ACCU = typeof(a0) == "object"
		if (typeof(a0) == "object")
		{
			if (typeof(a0["arrayBuffer"]) == "function")
			{
				if (typeof(a0["type"]) == "string")
				{
					if (typeof(a0["stream"]) == "function")
					{
						if (!a0[Symbol[<invalid-map:74536f74]] === <undefined)
						{
							ACCU = a0[Symbol[<invalid-map:74536f74]] === <undefined
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_420102(a0)
{
	r0 = a0["length"]
	r1 = 0
	while (true)
	{
		if (!r1 < r0) break
		if (!(a0[r1] & 128))
		{
			r1++
			r1 = r1
			continue
		}
		r2 = (a0[r1] & 224)
		if (r2 === 192)
		{
			r2 = (r1 + 1)
			if (r2 === r0)
			r2 = (a0[(r1 + 1)] & 192)
				|| (!r2 === 128)
			r2 = (a0[r1] & 254)
				|| (r2 === 192)
			{
				return false
			}
			r1 = (r1 + 2)
			continue
		}
		r2 = (a0[r1] & 240)
		if (r2 === 224)
		{
			r2 = (r1 + 2)
			if (r2 >= r0)
			r2 = (a0[(r1 + 1)] & 192)
				|| (!r2 === 128)
			r2 = (a0[(r1 + 2)] & 192)
				|| (!r2 === 128)
			r2 = a0[r1]
				|| (r2 === 224)
			r2 = (a0[(r1 + 1)] & 224)
				&& (r2 === 128)
			r2 = a0[r1]
				|| (r2 === 237)
			r2 = (a0[(r1 + 1)] & 224)
				&& (r2 === 160)
			{
				return false
			}
			r1 = (r1 + 3)
			continue
		}
		r2 = (a0[r1] & 248)
		if (r2 === 240)
		{
			r2 = (r1 + 3)
			if (r2 >= r0)
			r2 = (a0[(r1 + 1)] & 192)
				|| (!r2 === 128)
			r2 = (a0[(r1 + 2)] & 192)
				|| (!r2 === 128)
			r2 = (a0[(r1 + 3)] & 192)
				|| (!r2 === 128)
			r2 = a0[r1]
				|| (r2 === 240)
			r2 = (a0[(r1 + 1)] & 240)
				&& (r2 === 128)
			r2 = a0[r1]
				|| (r2 === 244)
			r2 = a0[(r1 + 1)]
				&& (r2 > 143)
			r2 = a0[r1]
				|| (r2 > 244)
			{
				return false
			}
			r1 = (r1 + 4)
			continue
		}
		return false
	}
	return true
}
function func_unknown_420018(a0)
{
	ACCU = a0 >= 1000
	if (a0 >= 1000)
	{
		ACCU = a0 <= 1014
		if (a0 <= 1014)
		{
			if (!(a0 === 1004))
			{
				if (!(a0 === 1005))
				{
					ACCU = !(a0 === 1006)
				}
			}
		}
	}
	if (!ACCU)
	{
		ACCU = a0 >= 3000
		if (a0 >= 3000)
		{
			ACCU = a0 <= 4999
		}
	}
	return ACCU
}
function func_unknown_419559()
{
	if (Scope[1][636])
	{
		return Scope[1][632][<invalid-map:6f707865]
	}
	Scope[1][636] = 1
	r0 = <context>
	try
	{
		r2 = Scope[1][617]()
		Scope[1][632][<invalid-map:6f707865] = r2(Scope[1][2])
	}
	catch
	{
		ACCU = null
		Scope[1][632][<invalid-map:6f707865] = Scope[1][635]()
	}
	return Scope[1][632][<invalid-map:6f707865]
}
function func_unknown_418992()
{
	if (Scope[1][634])
	{
		return Scope[1][633]
	}
	Scope[1][634] = 1
	Scope[1][633] = func_unknown_419026
	return Scope[1][633]
}
function func_unknown_419026(a0)
{
	r0 = a0["length"]
	r1 = 0
	while (true)
	{
		if (!r1 < r0) break
		if (!(a0[r1] & 128))
		{
			r1++
			r1 = r1
			continue
		}
		r2 = (a0[r1] & 224)
		if (r2 === 192)
		{
			r2 = (r1 + 1)
			if (r2 === r0)
			r2 = (a0[(r1 + 1)] & 192)
				|| (!r2 === 128)
			r2 = (a0[r1] & 254)
				|| (r2 === 192)
			{
				return false
			}
			r1 = (r1 + 2)
			continue
		}
		r2 = (a0[r1] & 240)
		if (r2 === 224)
		{
			r2 = (r1 + 2)
			if (r2 >= r0)
			r2 = (a0[(r1 + 1)] & 192)
				|| (!r2 === 128)
			r2 = (a0[(r1 + 2)] & 192)
				|| (!r2 === 128)
			r2 = a0[r1]
				|| (r2 === 224)
			r2 = (a0[(r1 + 1)] & 224)
				&& (r2 === 128)
			r2 = a0[r1]
				|| (r2 === 237)
			r2 = (a0[(r1 + 1)] & 224)
				&& (r2 === 160)
			{
				return false
			}
			r1 = (r1 + 3)
			continue
		}
		r2 = (a0[r1] & 248)
		if (r2 === 240)
		{
			r2 = (r1 + 3)
			if (r2 >= r0)
			r2 = (a0[(r1 + 1)] & 192)
				|| (!r2 === 128)
			r2 = (a0[(r1 + 2)] & 192)
				|| (!r2 === 128)
			r2 = (a0[(r1 + 3)] & 192)
				|| (!r2 === 128)
			r2 = a0[r1]
				|| (r2 === 240)
			r2 = (a0[(r1 + 1)] & 240)
				&& (r2 === 128)
			r2 = a0[r1]
				|| (r2 === 244)
			r2 = a0[(r1 + 1)]
				&& (r2 > 143)
			r2 = a0[r1]
				|| (r2 > 244)
			{
				return false
			}
			r1 = (r1 + 4)
			continue
		}
		return false
	}
	return true
}
function func_unknown_413334()
{
	r1 = Scope[1]
	Scope[1219][2] = null
	Scope[1219][3] = null
	Scope[1219][4] = null
	Scope[1219][5] = null
	Scope[1219][6] = null
	Scope[1219][7] = null
	Scope[1219][8] = null
	Scope[1219][9] = null
	Scope[1219][10] = null
	Scope[1219][11] = null
	Scope[1219][12] = null
	Scope[1219][13] = null
	Scope[1219][14] = func_unknown_418527
	Scope[1219][15] = func_unknown_418575
	Scope[1219][16] = func_unknown_418846
	if (Scope[1][629])
	{
		return Scope[1][628]
	}
	Scope[1][629] = 1
	Scope[1219][2] = Scope[1][32]
	Scope[1219][3] = Scope[1][624]()
	Scope[1219][4] = Scope[1][627]()
	r2 = Scope[1][609]()
	Scope[1219][5] = r2["kStatusCode"]
	Scope[1219][6] = Buffer[Symbol[<invalid-map:63657073]]
	Scope[1219][7] = Buffer["from"]([0, 0, 255, 255])
	r3 = "permessage-deflate"
	Scope[1219][8] = Symbol(r3)
	r3 = "total-length"
	Scope[1219][9] = Symbol(r3)
	r3 = "callback"
	Scope[1219][10] = Symbol(r3)
	r3 = "buffers"
	Scope[1219][11] = Symbol(r3)
	r3 = "error"
	Scope[1219][12] = Symbol(r3)
	Scope[1219][13] = undefined
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_413598, null, func_unknown_413924, func_unknown_413959, func_unknown_414394, func_unknown_414523, func_unknown_414763, func_unknown_415560, func_unknown_416123, func_unknown_416893, func_unknown_416963, func_unknown_417034, func_unknown_417846)
	Scope[1][628] = func_unknown_413598
	return Scope[1][628]
}
function func_unknown_417846(a0, a1, a2)
{
	r2 = Scope[1219]
	Scope[1220][2] = this
	Scope[1220][4] = a1
	Scope[1220][3] = a2
	Scope[1220][5] = null
	ACCU = Scope[1220][2]["_isServer"]
	if (Scope[1220][2]["_isServer"])
	{
		ACCU = "server"
	}
	else
	{
		ACCU = "client"
	}
	Scope[1220][5] = ACCU
	if (!Scope[1220][2]["_deflate"])
	{
		r3 = String(Scope[1220][5])
		r0 = (r3 + "_max_window_bits")
		ACCU = typeof(Scope[1220][2]["params"][r0]) == "number"
		if (!typeof(Scope[1220][2]["params"][r0]) == "number")
		{
			ACCU = Scope[1219][2]["Z_DEFAULT_WINDOWBITS"]
		}
		else
		{
			ACCU = Scope[1220][2]["params"][r0]
		}
		r1 = ACCU
		r6 = { ...Scope[1220][2]["_options"]["zlibDeflateOptions"] }
		r6["windowBits"] = r1
		Scope[1220][2]["_deflate"] = Scope[1219][2]["createDeflateRaw"](r6)
		Scope[1220][2]["_deflate"][Scope[1219][9]] = 0
		Scope[1220][2]["_deflate"][Scope[1219][11]] = []
		r5 = "data"
		ACCU = Scope[1220][2]["_deflate"]["on"](r5, Scope[1219][14])
	}
	Scope[1220][2]["_deflate"][Scope[1219][10]] = Scope[1220][3]
	ACCU = Scope[1220][2]["_deflate"][<undefined](a0)
	ACCU = Scope[1220][2]["_deflate"]["flush"](Scope[1219][2]["Z_SYNC_FLUSH"], func_unknown_418245)
	return undefined
}
function func_unknown_418245()
{
	if (!Scope[1220][2]["_deflate"])
	{
		return undefined
	}
	r0 = Scope[1219][3][<invalid-map:636e6f63](Scope[1220][2]["_deflate"][Scope[1219][11]], Scope[1220][2]["_deflate"][Scope[1219][9]])
	if (Scope[1220][4])
	{
		r2 = r0["buffer"]
		r3 = r0["byteOffset"]
		r4 = (r0["length"] - 4)
		ACCU = Scope[1219][6]
		r0 = new Scope[1219][6](r2, r3, r4)
	}
	Scope[1220][2]["_deflate"][Scope[1219][10]] = null
	Scope[1220][2]["_deflate"][Scope[1219][9]] = 0
	Scope[1220][2]["_deflate"][Scope[1219][11]] = []
	if (Scope[1220][4])
	{
		r2 = String(Scope[1220][5])
		if (Scope[1220][2]["params"][(r2 + "_no_context_takeover")])
		{
			ACCU = Scope[1220][2]["_deflate"]["reset"]()
		}
	}
	ACCU = Scope[1220][3](null, r0)
	return undefined
}
function func_unknown_417034(a0, a1, a2)
{
	r2 = Scope[1219]
	Scope[1221][2] = this
	Scope[1221][4] = a1
	Scope[1221][3] = a2
	Scope[1221][5] = null
	ACCU = Scope[1221][2]["_isServer"]
	if (Scope[1221][2]["_isServer"])
	{
		ACCU = "client"
	}
	else
	{
		ACCU = "server"
	}
	Scope[1221][5] = ACCU
	if (!Scope[1221][2]["_inflate"])
	{
		r3 = String(Scope[1221][5])
		r0 = (r3 + "_max_window_bits")
		ACCU = typeof(Scope[1221][2]["params"][r0]) == "number"
		if (!typeof(Scope[1221][2]["params"][r0]) == "number")
		{
			ACCU = Scope[1219][2]["Z_DEFAULT_WINDOWBITS"]
		}
		else
		{
			ACCU = Scope[1221][2]["params"][r0]
		}
		r1 = ACCU
		r6 = { ...Scope[1221][2]["_options"]["zlibInflateOptions"] }
		r6["windowBits"] = r1
		Scope[1221][2]["_inflate"] = Scope[1219][2]["createInflateRaw"](r6)
		Scope[1221][2]["_inflate"][Scope[1219][8]] = Scope[1221][2]
		Scope[1221][2]["_inflate"][Scope[1219][9]] = 0
		Scope[1221][2]["_inflate"][Scope[1219][11]] = []
		r5 = "error"
		ACCU = Scope[1221][2]["_inflate"]["on"](r5, Scope[1219][16])
		r5 = "data"
		ACCU = Scope[1221][2]["_inflate"]["on"](r5, Scope[1219][15])
	}
	Scope[1221][2]["_inflate"][Scope[1219][10]] = Scope[1221][3]
	ACCU = Scope[1221][2]["_inflate"][<undefined](a0)
	if (Scope[1221][4])
	{
		ACCU = Scope[1221][2]["_inflate"][<undefined](Scope[1219][7])
	}
	ACCU = Scope[1221][2]["_inflate"]["flush"](func_unknown_417494)
	return undefined
}
function func_unknown_417494()
{
	if (Scope[1221][2]["_inflate"][Scope[1219][12]])
	{
		ACCU = Scope[1221][2]["_inflate"][<undefined]()
		Scope[1221][2]["_inflate"] = null
		ACCU = Scope[1221][3](Scope[1221][2]["_inflate"][Scope[1219][12]])
		return undefined
	}
	r1 = Scope[1219][3][<invalid-map:636e6f63](Scope[1221][2]["_inflate"][Scope[1219][11]], Scope[1221][2]["_inflate"][Scope[1219][9]])
	if (Scope[1221][2]["_inflate"]["_readableState"]["endEmitted"])
	{
		ACCU = Scope[1221][2]["_inflate"][<undefined]()
		Scope[1221][2]["_inflate"] = null
		ACCU = null
	}
	else
	{
		Scope[1221][2]["_inflate"][Scope[1219][9]] = 0
		Scope[1221][2]["_inflate"][Scope[1219][11]] = []
		if (Scope[1221][4])
		{
			r3 = String(Scope[1221][5])
			if (Scope[1221][2]["params"][(r3 + "_no_context_takeover")])
			{
				ACCU = Scope[1221][2]["_inflate"]["reset"]()
			}
		}
	}
	ACCU = Scope[1221][3](null, r1)
	return undefined
}
function func_unknown_416963(a0, a1, a2)
{
	r0 = Scope[1219]
	Scope[1222][2] = this
	Scope[1222][5] = a0
	Scope[1222][4] = a1
	Scope[1222][3] = a2
	ACCU = Scope[1219][13]["add"](func_unknown_416977)
	return undefined
}
function func_unknown_416977(a0)
{
	r0 = Scope[1222]
	Scope[1223][2] = a0
	ACCU = Scope[1222][2]["_compress"](Scope[1222][5], Scope[1222][4], func_unknown_417000)
	return undefined
}
function func_unknown_417000(a0, a1)
{
	ACCU = Scope[1223][2]()
	ACCU = Scope[1222][3](a0, a1)
	return undefined
}
function func_unknown_416893(a0, a1, a2)
{
	r0 = Scope[1219]
	Scope[1224][2] = this
	Scope[1224][5] = a0
	Scope[1224][4] = a1
	Scope[1224][3] = a2
	ACCU = Scope[1219][13]["add"](func_unknown_416907)
	return undefined
}
function func_unknown_416907(a0)
{
	r0 = Scope[1224]
	Scope[1225][2] = a0
	ACCU = Scope[1224][2]["_decompress"](Scope[1224][5], Scope[1224][4], func_unknown_416932)
	return undefined
}
function func_unknown_416932(a0, a1)
{
	ACCU = Scope[1225][2]()
	ACCU = Scope[1224][3](a0, a1)
	return undefined
}
function func_unknown_416123(a0)
{
	r0 = Scope[1219]
	Scope[1226][2] = this
	r1 = a0[<invalid-map:45726f66]
	ACCU = r1(func_unknown_416144)
	return a0
}
function func_unknown_416144(a0)
{
	r0 = Scope[1226]
	Scope[1227][2] = a0
	r2 = Object["keys"](Scope[1227][2])
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_416171)
	return undefined
}
function func_unknown_416171(a0)
{
	if (Scope[1227][2][a0]["length"] > 1)
	{
		r4 = "Parameter \""
		r4 = (r4 + String(a0))
		r4 = (r4 + "\" must have only a single value")
		ACCU = Error
		throw new Error(r4)
	}
	r0 = Scope[1227][2][a0][0]
	if (a0 === "client_max_window_bits")
	{
		if (!Scope[1227][2][a0][0] === true)
		{
			r2 = Number(Scope[1227][2][a0][0])
			if (!Number[<invalid-map:6e497369](r2))
				|| (r2 < 8)
				|| (r2 > 15)
			{
				r4 = "Invalid value for parameter \""
				r4 = (r4 + String(a0))
				r4 = (r4 + "\":")
				r4 = (r4 + String(Scope[1227][2][a0][0]))
				ACCU = TypeError
				throw new TypeError(r4)
			}
			r0 = r2
			ACCU = r0
		}
		else
		{
			if (!Scope[1226][2]["_isServer"])
			{
				r4 = "Invalid value for parameter \""
				r4 = (r4 + String(a0))
				r4 = (r4 + "\":")
				r4 = (r4 + String(r0))
				ACCU = TypeError
				throw new TypeError(r4)
			}
		}
	}
	else
	{
		if (a0 === "server_max_window_bits")
		{
			r1 = Number(r0)
			if (!Number[<invalid-map:6e497369](r1))
				|| (r1 < 8)
				|| (r1 > 15)
			{
				r4 = "Invalid value for parameter \""
				r4 = (r4 + String(a0))
				r4 = (r4 + "\":")
				r4 = (r4 + String(r0))
				ACCU = TypeError
				throw new TypeError(r4)
			}
			r0 = r1
			ACCU = r0
		}
		else
		{
			if (a0 === "client_no_context_takeover")
				|| (a0 === "server_no_context_takeover")
			{
				if (!r0 === true)
				{
					r4 = "Invalid value for parameter \""
					r4 = (r4 + String(a0))
					r4 = (r4 + "\":")
					r4 = (r4 + String(r0))
					ACCU = TypeError
					throw new TypeError(r4)
				}
			}
			else
			{
				r4 = "Unknown parameter \""
				r4 = (r4 + String(a0))
				r4 = (r4 + "\"")
				ACCU = Error
				throw new Error(r4)
			}
		}
	}
	Scope[1227][2][a0] = r0
	return undefined
}
function func_unknown_415560(a0)
{
	r0 = a0[0]
	r1 = this["_options"]
	r1 = r1["clientNoContextTakeover"]
	if (r1 === false)
	{
		if (r0["client_no_context_takeover"])
		{
			r2 = "Unexpected parameter \"client_no_context_takeover\""
			ACCU = Error
			throw new Error(r2)
		}
	}
	if (!r0["client_max_window_bits"])
	{
		r1 = this["_options"]
		if (typeof(r1["clientMaxWindowBits"]) == "number")
		{
			r2 = this["_options"]
			ACCU = r2["clientMaxWindowBits"]
			r2 = r2["clientMaxWindowBits"]
			r0["client_max_window_bits"] = ACCU
			ACCU = r2
		}
	}
	else
	{
		r1 = this["_options"]
		r1 = r1["clientMaxWindowBits"]
		if (r1 === false)
		r1 = this["_options"]
			|| (typeof(r1["clientMaxWindowBits"]) == "number")
		r1 = r0["client_max_window_bits"]
		r2 = this["_options"]
			&& (r1 > r2["clientMaxWindowBits"])
		{
			r2 = "Unexpected or invalid parameter \"client_max_window_bits\""
			ACCU = Error
			throw new Error(r2)
		}
	}
	return r0
}
function func_unknown_414763(a0)
{
	r1 = Scope[1219]
	Scope[1228][2] = null
	Scope[1228][2] = this["_options"]
	r2 = a0[<invalid-map:646e6966]
	r0 = r2(func_unknown_414798)
	if (!r2(func_unknown_414798))
	{
		r3 = "None of the extension offers can be accepted"
		ACCU = Error
		throw new Error(r3)
	}
	if (Scope[1228][2]["serverNoContextTakeover"])
	{
		r0["server_no_context_takeover"] = true
		ACCU = true
	}
	if (Scope[1228][2]["clientNoContextTakeover"])
	{
		r0["client_no_context_takeover"] = true
		ACCU = true
	}
	if (typeof(Scope[1228][2]["serverMaxWindowBits"]) == "number")
	{
		r0["server_max_window_bits"] = Scope[1228][2]["serverMaxWindowBits"]
		ACCU = Scope[1228][2]["serverMaxWindowBits"]
	}
	if (typeof(Scope[1228][2]["clientMaxWindowBits"]) == "number")
	{
		r0["client_max_window_bits"] = Scope[1228][2]["clientMaxWindowBits"]
		ACCU = Scope[1228][2]["clientMaxWindowBits"]
	}
	else
	{
		r2 = r0["client_max_window_bits"]
		ACCU = r2 === true
		if (!r2 === true)
		{
			ACCU = Scope[1228][2]["clientMaxWindowBits"] === false
		}
		if (ACCU)
		{
			delete r0["client_max_window_bits"]
		}
	}
	return r0
}
function func_unknown_414798(a0)
{
	ACCU = Scope[1228][2]["serverNoContextTakeover"] === false
	if (Scope[1228][2]["serverNoContextTakeover"] === false)
	{
		ACCU = a0["server_no_context_takeover"]
	}
	if (!ACCU)
	{
		ACCU = a0["server_max_window_bits"]
		if (a0["server_max_window_bits"])
		{
			ACCU = Scope[1228][2]["serverMaxWindowBits"] === false
			if (!Scope[1228][2]["serverMaxWindowBits"] === false)
			{
				if (typeof(Scope[1228][2]["serverMaxWindowBits"]) == "number")
				{
					ACCU = Scope[1228][2]["serverMaxWindowBits"] > a0["server_max_window_bits"]
				}
			}
		}
		if (!ACCU)
		{
			if (typeof(Scope[1228][2]["clientMaxWindowBits"]) == "number")
			{
				ACCU = !(a0["client_max_window_bits"])
			}
		}
	}
	return !(ACCU)
}
function func_unknown_414523()
{
	if (this["_inflate"])
	{
		r2 = this["_inflate"]
		r1 = r2[<undefined]
		ACCU = r1()
		this["_inflate"] = null
		ACCU = null
	}
	if (this["_deflate"])
	{
		r1 = this["_deflate"]
		r0 = r1[Scope[1219][10]]
		r2 = this["_deflate"]
		r1 = r2[<undefined]
		ACCU = r1()
		this["_deflate"] = null
		if (r0)
		{
			r3 = "The deflate stream was closed while data was being processed"
			ACCU = Error
			r2 = new Error(r3)
			ACCU = r0(r2)
		}
	}
	return undefined
}
function func_unknown_414394(a0)
{
	r0 = this["normalizeParams"]
	a0 = r0(a0)
	ACCU = this["_isServer"]
	r0 = this
	if (this["_isServer"])
	{
		r1 = this["acceptAsServer"]
		ACCU = r1(a0)
	}
	else
	{
		r1 = this["acceptAsClient"]
		ACCU = r1(a0)
	}
	r0["params"] = ACCU
	return this["params"]
}
function func_unknown_413959()
{
	r0 = {}
	r1 = this["_options"]
	if (r1["serverNoContextTakeover"])
	{
		r0["server_no_context_takeover"] = true
		ACCU = true
	}
	r1 = this["_options"]
	if (r1["clientNoContextTakeover"])
	{
		r0["client_no_context_takeover"] = true
		ACCU = true
	}
	r1 = this["_options"]
	if (r1["serverMaxWindowBits"])
	{
		r2 = this["_options"]
		ACCU = r2["serverMaxWindowBits"]
		r2 = r2["serverMaxWindowBits"]
		r0["server_max_window_bits"] = ACCU
		ACCU = r2
	}
	r1 = this["_options"]
	if (r1["clientMaxWindowBits"])
	{
		r2 = this["_options"]
		ACCU = r2["clientMaxWindowBits"]
		r2 = r2["clientMaxWindowBits"]
		r0["client_max_window_bits"] = ACCU
		ACCU = r2
	}
	else
	{
		r1 = this["_options"]
		if (r1["clientMaxWindowBits"] == null)
		{
			r0["client_max_window_bits"] = true
			ACCU = true
		}
	}
	return r0
}
function func_unknown_413924()
{
	return "permessage-deflate"
}
function func_unknown_413598(a0, a1, a2)
{
	this["_maxPayload"] = (a2 | 0)
	r1 = this
	if (!a0)
	{
	}
	r1["_options"] = {}
	r2 = this["_options"]
	ACCU = r2["threshold"]
	r1 = this
	if (!r2["threshold"] == undefined)
	{
		r2 = this["_options"]
		ACCU = r2["threshold"]
	}
	else
	{
		ACCU = 1024
	}
	r1["_threshold"] = ACCU
	//ToBoolean
	this["_isServer"] = a1
	this["_deflate"] = null
	this["_inflate"] = null
	this["params"] = null
	if (!Scope[1219][13])
	{
		r1 = this["_options"]
		ACCU = r1["concurrencyLimit"]
		if (!r1["concurrencyLimit"] == undefined)
		{
			r1 = this["_options"]
			ACCU = r1["concurrencyLimit"]
		}
		else
		{
			ACCU = 10
		}
		r0 = ACCU
		ACCU = Scope[1219][4]
		Scope[1219][13] = new Scope[1219][4](r0)
	}
	return undefined
}
function func_unknown_418846(a0)
{
	r0 = this[Scope[1219][8]]
	r0["_inflate"] = null
	if (this[Scope[1219][12]])
	{
		r0 = this[Scope[1219][10]]
		r2 = this[Scope[1219][12]]
		ACCU = r0(r2)
		return undefined
	}
	a0[Scope[1219][5]] = 1007
	r0 = this[Scope[1219][10]]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_418575(a0)
{
	r2 = this[Scope[1219][9]]
	this[Scope[1219][9]] = (r2 + a0["length"])
	r0 = this[Scope[1219][8]]
	r0 = r0["_maxPayload"]
	if (r0 < 1)
	r0 = this[Scope[1219][9]]
	r1 = this[Scope[1219][8]]
		|| (r0 <= r1["_maxPayload"])
	{
		r1 = this[Scope[1219][11]]
		r0 = r1[<invalid-map:68737570]
		ACCU = r0(a0)
		return undefined
	}
	r3 = "Max payload size exceeded"
	ACCU = RangeError
	this[Scope[1219][12]] = new RangeError(r3)
	r0 = this[Scope[1219][12]]
	r0["code"] = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
	r0 = this[Scope[1219][12]]
	r0[Scope[1219][5]] = 1009
	r0 = this["removeListener"]
	r2 = "data"
	ACCU = r0(r2, Scope[1219][15])
	r0 = this["reset"]
	ACCU = r0()
	return undefined
}
function func_unknown_418527(a0)
{
	r1 = this[Scope[1219][11]]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r2 = this[Scope[1219][9]]
	this[Scope[1219][9]] = (r2 + a0["length"])
	return undefined
}
function func_unknown_412970()
{
	r1 = Scope[1]
	Scope[1229][2] = null
	Scope[1229][3] = null
	if (Scope[1][626])
	{
		return Scope[1][625]
	}
	Scope[1][626] = 1
	r3 = "kDone"
	Scope[1229][2] = Symbol(r3)
	r3 = "kRun"
	Scope[1229][3] = Symbol(r3)
	r3 = <ClassBoilerplate
	r7 = ToName(Scope[1229][3])
	ACCU = DefineClass(r3, func_unknown_413054, null, func_unknown_413152, r7, func_unknown_413187)
	Scope[1][625] = func_unknown_413054
	return Scope[1][625]
}
function func_unknown_413187()
{
	r1 = this["pending"]
	if (!r1 === this["concurrency"])
	{
		r1 = this["jobs"]
		if (r1["length"])
		{
			r2 = this["jobs"]
			r1 = r2[<invalid-map:66696873]
			r0 = r1()
			this["pending"]++
			this["pending"] = this["pending"]
			r2 = this[Scope[1229][2]]
			ACCU = r0(r2)
		}
	}
	return undefined
}
function func_unknown_413152(a0)
{
	r1 = this["jobs"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r0 = this[Scope[1229][3]]
	ACCU = r0()
	return undefined
}
function func_unknown_413054(a0)
{
	r0 = Scope[1229]
	Scope[1230][2] = this
	Scope[1230][2][Scope[1229][2]] = func_unknown_413066
	ACCU = a0
	if (!a0)
	{
		ACCU = inf
	}
	Scope[1230][2]["concurrency"] = ACCU
	Scope[1230][2]["jobs"] = []
	Scope[1230][2]["pending"] = 0
	return undefined
}
function func_unknown_413066()
{
	Scope[1230][2]["pending"]--
	Scope[1230][2]["pending"] = Scope[1230][2]["pending"]
	ACCU = Scope[1230][2][Scope[1229][3]]()
	return undefined
}
function func_unknown_411932()
{
	r2 = Scope[1]
	Scope[1231][2] = null
	Scope[1231][3] = null
	Scope[1231][4] = func_unknown_412241
	Scope[1231][5] = func_unknown_412302
	Scope[1231][6] = func_unknown_412470
	if (Scope[1][623])
	{
		return Scope[1][606][<invalid-map:6f707865]
	}
	Scope[1][623] = 1
	r3 = Scope[1][609]()
	Scope[1231][2] = r3["EMPTY_BUFFER"]
	Scope[1231][3] = Buffer[Symbol[<invalid-map:63657073]]
	{<invalid-map:636e6f63: <uninitialized_value, "mask": <uninitialized_value, "toArrayBuffer": <uninitialized_value, "toBuffer": <uninitialized_value, "unmask": <uninitialized_value}[<invalid-map:636e6f63] = func_unknown_412026
	{<invalid-map:636e6f63: <uninitialized_value, "mask": <uninitialized_value, "toArrayBuffer": <uninitialized_value, "toBuffer": <uninitialized_value, "unmask": <uninitialized_value}["mask"] = Scope[1231][4]
	{<invalid-map:636e6f63: <uninitialized_value, "mask": <uninitialized_value, "toArrayBuffer": <uninitialized_value, "toBuffer": <uninitialized_value, "unmask": <uninitialized_value}["toArrayBuffer"] = func_unknown_412358
	{<invalid-map:636e6f63: <uninitialized_value, "mask": <uninitialized_value, "toArrayBuffer": <uninitialized_value, "toBuffer": <uninitialized_value, "unmask": <uninitialized_value}["toBuffer"] = Scope[1231][6]
	{<invalid-map:636e6f63: <uninitialized_value, "mask": <uninitialized_value, "toArrayBuffer": <uninitialized_value, "toBuffer": <uninitialized_value, "unmask": <uninitialized_value}["unmask"] = Scope[1231][5]
	Scope[1][606][<invalid-map:6f707865] = {<invalid-map:636e6f63: <uninitialized_value, "mask": <uninitialized_value, "toArrayBuffer": <uninitialized_value, "toBuffer": <uninitialized_value, "unmask": <uninitialized_value}
	if (!process["env"]["WS_NO_BUFFER_UTIL"])
	{
		try
		{
			r4 = Scope[1231]
			Scope[1232][2] = null
			Scope[1232][2] = Scope[1][622]()
			Scope[1][606][<invalid-map:6f707865]["mask"] = func_unknown_412809
			Scope[1][606][<invalid-map:6f707865]["unmask"] = func_unknown_412884
			ACCU = Scope[1231]
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
	}
	return Scope[1][606][<invalid-map:6f707865]
}
function func_unknown_412884(a0, a1)
{
	r0 = a0["length"]
	if (r0 < 32)
	{
		ACCU = Scope[1231][5](a0, a1)
	}
	else
	{
		ACCU = Scope[1232][2]["unmask"](a0, a1)
	}
	return undefined
}
function func_unknown_412809(a0, a1, a2, a3, a4)
{
	if (a4 < 48)
	{
		r1 = a0
		r2 = a1
		r3 = a2
		r4 = a3
		r5 = a4
		ACCU = Scope[1231][4](r1, r2, r3, r4, r5)
	}
	else
	{
		r2 = a0
		r3 = a1
		r4 = a2
		r5 = a3
		r6 = a4
		ACCU = Scope[1232][2]["mask"](r2, r3, r4, r5, r6)
	}
	return undefined
}
function func_unknown_412470(a0)
{
	Scope[1231][6]["readOnly"] = true
	if (Buffer["isBuffer"](a0))
	{
		return a0
	}
	r0 = undefined
	if (a0 instanceof ArrayBuffer)
	{
		ACCU = Scope[1231][3]
		r0 = new Scope[1231][3](r0)
	}
	else
	{
		if (ArrayBuffer[<invalid-map:69567369](a0))
		{
			r2 = a0["buffer"]
			r3 = a0["byteOffset"]
			r4 = a0["byteLength"]
			ACCU = Scope[1231][3]
			r0 = new Scope[1231][3](r2, r3, r4)
		}
		else
		{
			r0 = Buffer["from"](a0)
			Scope[1231][6]["readOnly"] = false
			ACCU = false
		}
	}
	return r0
}
function func_unknown_412358(a0)
{
	r0 = a0["length"]
	r1 = a0["buffer"]
	ACCU = r0 === r1["byteLength"]
	if (r0 === r1["byteLength"])
	{
		ACCU = a0["buffer"]
	}
	else
	{
		r1 = a0["buffer"]
		r0 = r1[<invalid-map:63696c73]
		r2 = a0["byteOffset"]
		r3 = a0["byteOffset"]
		r3 = (r3 + a0["length"])
		ACCU = r0(r2, r3)
	}
	return ACCU
}
function func_unknown_412302(a0, a1)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r3 = a0[r0]
		a0[r0] = (r3 ^ a1[(r0 & 3)])
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_412241(a0, a1, a2, a3, a4)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a4) break
		r2 = (a3 + r0)
		r3 = a0[r0]
		a2[r2] = (r3 ^ a1[(r0 & 3)])
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_412026(a0, a1)
{
	r4 = a0["length"]
	if (r4 === 0)
	{
		return Scope[1231][2]
	}
	r4 = a0["length"]
	if (r4 === 1)
	{
		return a0[0]
	}
	r0 = Buffer["allocUnsafe"](a1)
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
	ACCU = r1 < a1
	if (r1 < a1)
	{
		r5 = r0["buffer"]
		r6 = r0["byteOffset"]
		ACCU = Scope[1231][3]
		r7 = r1
		ACCU = new Scope[1231][3](r5, r6, r7)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_411811()
{
	if (Scope[1][621])
	{
		return Scope[1][610][<invalid-map:6f707865]
	}
	Scope[1][621] = 1
	r0 = <context>
	try
	{
		r2 = Scope[1][617]()
		Scope[1][610][<invalid-map:6f707865] = r2(Scope[1][2])
	}
	catch
	{
		ACCU = null
		Scope[1][610][<invalid-map:6f707865] = Scope[1][620]()
	}
	return Scope[1][610][<invalid-map:6f707865]
}
function func_unknown_411639()
{
	if (!Scope[1][619])
	{
		Scope[1][619] = 1
		{"mask": <uninitialized_value, "unmask": <uninitialized_value}["mask"] = func_unknown_411668
		{"mask": <uninitialized_value, "unmask": <uninitialized_value}["unmask"] = func_unknown_411729
		Scope[1][618] = {"mask": <uninitialized_value, "unmask": <uninitialized_value}
	}
	return Scope[1][618]
}
function func_unknown_411729(a0, a1)
{
	r0 = a0["length"]
	r1 = 0
	while (true)
	{
		if (!r1 < r0) break
		r4 = a0[r1]
		a0[r1] = (r4 ^ a1[(r1 & 3)])
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_411668(a0, a1, a2, a3, a4)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a4) break
		r2 = (a3 + r0)
		r3 = a0[r0]
		a2[r2] = (r3 ^ a1[(r0 & 3)])
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_411424()
{
	if (Scope[1][616])
	{
		return Scope[1][612][<invalid-map:6f707865]
	}
	Scope[1][616] = 1
	ACCU = typeof(__webpack_require__) == "function"
	if (typeof(__webpack_require__) == "function")
	{
		ACCU = __non_webpack_require__
	}
	else
	{
		ACCU = Scope[1][611]
	}
	r0 = ACCU
	if (typeof(r0["addon"]) == "function")
	{
		r3 = r0["addon"]
		r2 = r3["bind"]
		ACCU = r2(r0)
		r2 = r2(r0)
		Scope[1][612][<invalid-map:6f707865] = ACCU
		ACCU = r2
	}
	else
	{
		r2 = Scope[1][615]()
		Scope[1][612][<invalid-map:6f707865] = Scope[1][615]()
		ACCU = r2
	}
	return Scope[1][612][<invalid-map:6f707865]
}
function func_unknown_408239()
{
	r5 = Scope[1]
	Scope[1233][13] = func_unknown_408747
	Scope[1233][14] = func_unknown_409709
	Scope[1233][15] = func_unknown_409767
	Scope[1233][16] = func_unknown_409832
	Scope[1233][17] = func_unknown_409870
	Scope[1233][18] = func_unknown_410025
	Scope[1233][19] = func_unknown_410123
	Scope[1233][20] = func_unknown_410192
	Scope[1233][21] = func_unknown_410623
	Scope[1233][22] = func_unknown_410792
	Scope[1233][23] = func_unknown_410840
	if (Scope[1][614])
	{
		return Scope[1][613]
	}
	Scope[1][614] = 1
	Scope[1233][2] = Scope[1][17]
	Scope[1233][3] = Scope[1][16]
	ACCU = typeof(__webpack_require__) == "function"
	if (typeof(__webpack_require__) == "function")
	{
		ACCU = __non_webpack_require__
	}
	else
	{
		ACCU = Scope[1][611]
	}
	Scope[1233][4] = ACCU
	ACCU = process["config"]
	if (process["config"])
	{
		ACCU = process["config"]["variables"]
	}
	if (!ACCU)
	{
	}
	r1 = {}
	//ToBoolean
	Scope[1233][5] = process["env"]["PREBUILDS_ONLY"]
	Scope[1233][6] = process["versions"]["modules"]
	ACCU = func_unknown_411075()
	if (func_unknown_411075())
	{
		ACCU = "electron"
	}
	else
	{
		ACCU = func_unknown_411014()
		if (func_unknown_411014())
		{
			ACCU = "node-webkit"
		}
		else
		{
			ACCU = "node"
		}
	}
	Scope[1233][7] = ACCU
	ACCU = process["env"]["npm_config_arch"]
	if (!process["env"]["npm_config_arch"])
	{
		ACCU = Scope[1][19]["arch"]()
	}
	Scope[1233][8] = ACCU
	ACCU = process["env"]["npm_config_platform"]
	if (!process["env"]["npm_config_platform"])
	{
		ACCU = Scope[1][19]["platform"]()
	}
	Scope[1233][9] = ACCU
	ACCU = process["env"]["LIBC"]
	if (!process["env"]["LIBC"])
	{
		ACCU = func_unknown_411244(Scope[1233][9])
		if (func_unknown_411244(Scope[1233][9]))
		{
			ACCU = "musl"
		}
		else
		{
			ACCU = "glibc"
		}
	}
	Scope[1233][10] = ACCU
	ACCU = process["env"]["ARM_VERSION"]
	if (!process["env"]["ARM_VERSION"])
	{
		ACCU = Scope[1233][8] === "arm64"
		if (Scope[1233][8] === "arm64")
		{
			ACCU = "8"
		}
		else
		{
			ACCU = r1["arm_version"]
		}
		if (!ACCU)
		{
			ACCU = ""
		}
	}
	Scope[1233][11] = ACCU
	ACCU = process["versions"]["uv"]
	if (!process["versions"]["uv"])
	{
		ACCU = ""
	}
	r7 = ACCU
	r6 = r7[<invalid-map:696c7073]
	r8 = "."
	r6 = r6(r8)
	Scope[1233][12] = r6[0]
	Scope[1][613] = Scope[1233][13]
	Scope[1233][13]["path"] = func_unknown_408799
	Scope[1233][13]["resolve"] = func_unknown_408799
	Scope[1233][13]["parseTags"] = Scope[1233][20]
	Scope[1233][13]["matchTags"] = Scope[1233][21]
	Scope[1233][13]["compareTags"] = Scope[1233][23]
	Scope[1233][13]["parseTuple"] = Scope[1233][17]
	Scope[1233][13]["matchTuple"] = Scope[1233][18]
	Scope[1233][13]["compareTuples"] = Scope[1233][19]
	return Scope[1][613]
}
function func_unknown_408799(a0)
{
	ACCU = a0
	if (!a0)
	{
		ACCU = "."
	}
	r9 = ACCU
	a0 = Scope[1233][3]["resolve"](r9)
	try
	{
		r14 = "package.json"
		r11 = Scope[1233][3][<invalid-map:6e696f6a](a0, r14)
		r10 = Scope[1233][4](r11)
		r10 = r10["name"]
		r9 = r10[<invalid-map:70556f74]
		r9 = r9()
		r8 = r9[<invalid-map:6c706572]
		r10 = /-/g
		r11 = "_"
		r0 = r8(r10, r11)
		if (process["env"][(r0 + "_PREBUILD")])
		{
			a0 = process["env"][(r0 + "_PREBUILD")]
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (!Scope[1233][5])
	{
		r11 = "build/Release"
		r8 = Scope[1233][3][<invalid-map:6e696f6a](a0, r11)
		r1 = Scope[1233][15](r8, Scope[1233][16])
		if (Scope[1233][15](r8, Scope[1233][16]))
		{
			return r1
		}
		r11 = "build/Debug"
		r8 = Scope[1233][3][<invalid-map:6e696f6a](a0, r11)
		r2 = Scope[1233][15](r8, Scope[1233][16])
		if (Scope[1233][15](r8, Scope[1233][16]))
		{
			return r2
		}
	}
	r3 = func_unknown_409503(a0)
	if (func_unknown_409503(a0))
	{
		return r3
	}
	r8 = Scope[1233][3]["dirname"](process["execPath"])
	r4 = func_unknown_409503(r8)
	if (func_unknown_409503(r8))
	{
		return r4
	}
	r11 = "platform="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0] = (r11 + Scope[1233][9])
	r11 = "arch="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][1] = (r11 + Scope[1233][8])
	r11 = "runtime="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][2] = (r11 + Scope[1233][7])
	r11 = "abi="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][3] = (r11 + Scope[1233][6])
	r11 = "uv="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][4] = (r11 + Scope[1233][12])
	ACCU = Scope[1233][11]
	if (Scope[1233][11])
	{
		r11 = "armv="
		ACCU = (r11 + Scope[1233][11])
	}
	else
	{
		ACCU = ""
	}
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][5] = ACCU
	r11 = "libc="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][6] = (r11 + Scope[1233][10])
	r11 = "node="
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][7] = (r11 + process["versions"]["node"])
	ACCU = process["versions"]["electron"]
	if (process["versions"]["electron"])
	{
		r11 = "electron="
		ACCU = (r11 + process["versions"]["electron"])
	}
	else
	{
		ACCU = ""
	}
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][8] = ACCU
	ACCU = typeof(__webpack_require__) == "function"
	if (typeof(__webpack_require__) == "function")
	{
		ACCU = "webpack=true"
	}
	else
	{
		ACCU = ""
	}
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0][9] = ACCU
	r8 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0][<invalid-map:746c6966](Boolean)
	r7 = r8[<invalid-map:6e696f6a]
	r9 = ""
	r5 = r7(r9)
	r8 = "No native build was found for"
	r8 = (r8 + r5)
	r8 = (r8 + "\n    loaded from:")
	r8 = (r8 + a0)
	r8 = (r8 + "\n")
	ACCU = Error
	throw new Error(r8)
}
