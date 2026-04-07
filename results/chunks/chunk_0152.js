function func_unknown_430763(a0, a1, a2)
{
	r0 = undefined
	r1 = undefined
	if (typeof(a0) == "string")
	{
		r0 = Buffer["byteLength"](a0)
		r1 = false
	}
	else
	{
		if (Scope[1207][7](a0))
		{
			r0 = a0["size"]
			r1 = false
		}
		else
		{
			a0 = Scope[1207][10](a0)
			r0 = a0["length"]
			r1 = Scope[1207][10]["readOnly"]
		}
	}
	if (r0 > 125)
	{
		r4 = "The data size must not be greater than 125 bytes"
		ACCU = RangeError
		throw new RangeError(r4)
	}
	r4 = ToName(Scope[1207][11])
	{}[r4] = r0
	r4 = "fin"
	{}[r4] = true
	r4 = "generateMask"
	{}[r4] = this["_generateMask"]
	r4 = "mask"
	{}[r4] = a1
	r4 = "maskBuffer"
	{}[r4] = this["_maskBuffer"]
	r4 = "opcode"
	{}[r4] = 10
	r4 = "readOnly"
	{}[r4] = r1
	r4 = "rsv1"
	{}[r4] = false
	if (Scope[1207][7](a0))
	{
		r3 = this["_state"]
		if (!r3 === Scope[1207][16])
		{
			r3 = this["enqueue"]
			[0, 0, <false, 0, 0][0] = this["getBlobData"]
			[0, 0, <false, 0, 0][1] = a0
			[0, 0, <false, 0, 0][3] = {}
			[0, 0, <false, 0, 0][4] = a2
			ACCU = r3([0, 0, <false, 0, 0])
		}
		else
		{
			r3 = this["getBlobData"]
			r4 = this
			r5 = a0
			r8 = a2
			ACCU = r3(r5, false, {}, r8)
		}
	}
	else
	{
		r3 = this["_state"]
		if (!r3 === Scope[1207][16])
		{
			r3 = this["enqueue"]
			[0, 0, <false, 0, 0][0] = this["dispatch"]
			[0, 0, <false, 0, 0][1] = a0
			[0, 0, <false, 0, 0][3] = {}
			[0, 0, <false, 0, 0][4] = a2
			ACCU = r3([0, 0, <false, 0, 0])
		}
		else
		{
			r3 = this["sendFrame"]
			r5 = Scope[1208][2]["frame"](a0, {})
			ACCU = r3(r5, a2)
		}
	}
	return undefined
}
function func_unknown_430264(a0, a1, a2)
{
	r0 = undefined
	r1 = undefined
	if (typeof(a0) == "string")
	{
		r0 = Buffer["byteLength"](a0)
		r1 = false
	}
	else
	{
		if (Scope[1207][7](a0))
		{
			r0 = a0["size"]
			r1 = false
		}
		else
		{
			a0 = Scope[1207][10](a0)
			r0 = a0["length"]
			r1 = Scope[1207][10]["readOnly"]
		}
	}
	if (r0 > 125)
	{
		r4 = "The data size must not be greater than 125 bytes"
		ACCU = RangeError
		throw new RangeError(r4)
	}
	r4 = ToName(Scope[1207][11])
	{}[r4] = r0
	r4 = "fin"
	{}[r4] = true
	r4 = "generateMask"
	{}[r4] = this["_generateMask"]
	r4 = "mask"
	{}[r4] = a1
	r4 = "maskBuffer"
	{}[r4] = this["_maskBuffer"]
	r4 = "opcode"
	{}[r4] = 9
	r4 = "readOnly"
	{}[r4] = r1
	r4 = "rsv1"
	{}[r4] = false
	if (Scope[1207][7](a0))
	{
		r3 = this["_state"]
		if (!r3 === Scope[1207][16])
		{
			r3 = this["enqueue"]
			[0, 0, <false, 0, 0][0] = this["getBlobData"]
			[0, 0, <false, 0, 0][1] = a0
			[0, 0, <false, 0, 0][3] = {}
			[0, 0, <false, 0, 0][4] = a2
			ACCU = r3([0, 0, <false, 0, 0])
		}
		else
		{
			r3 = this["getBlobData"]
			r4 = this
			r5 = a0
			r8 = a2
			ACCU = r3(r5, false, {}, r8)
		}
	}
	else
	{
		r3 = this["_state"]
		if (!r3 === Scope[1207][16])
		{
			r3 = this["enqueue"]
			[0, 0, <false, 0, 0][0] = this["dispatch"]
			[0, 0, <false, 0, 0][1] = a0
			[0, 0, <false, 0, 0][3] = {}
			[0, 0, <false, 0, 0][4] = a2
			ACCU = r3([0, 0, <false, 0, 0])
		}
		else
		{
			r3 = this["sendFrame"]
			r5 = Scope[1208][2]["frame"](a0, {})
			ACCU = r3(r5, a2)
		}
	}
	return undefined
}
function func_unknown_429633(a0, a1, a2, a3)
{
	r0 = undefined
	if (a0 == undefined)
	{
		r0 = Scope[1207][4]
	}
	else
	{
		if (!typeof(a0) == "number")
			|| (!Scope[1207][8](a0))
		{
			r4 = "First argument must be a valid error code number"
			ACCU = TypeError
			throw new TypeError(r4)
		}
		if (a1 == undefined)
			|| (!a1["length"])
		{
			r0 = Buffer["allocUnsafe"](2)
			r3 = r0["writeUInt16BE"]
			ACCU = r3(a0, 0)
		}
		else
		{
			r2 = Buffer["byteLength"](a1)
			if (r2 > 123)
			{
				r4 = "The message must not be greater than 123 bytes"
				ACCU = RangeError
				throw new RangeError(r4)
			}
			r0 = Buffer["allocUnsafe"]((2 + r2))
			r3 = r0["writeUInt16BE"]
			ACCU = r3(a0, 0)
			if (typeof(a1) == "string")
			{
				r3 = r0[<undefined]
				ACCU = r3(a1, 2)
			}
			else
			{
				r3 = r0["set"]
				ACCU = r3(a1, 2)
			}
		}
	}
	r4 = ToName(Scope[1207][11])
	{}[r4] = r0["length"]
	r4 = "fin"
	{}[r4] = true
	r4 = "generateMask"
	{}[r4] = this["_generateMask"]
	r4 = "mask"
	{}[r4] = a2
	r4 = "maskBuffer"
	{}[r4] = this["_maskBuffer"]
	r4 = "opcode"
	{}[r4] = 8
	r4 = "readOnly"
	{}[r4] = false
	r4 = "rsv1"
	{}[r4] = false
	r3 = this["_state"]
	if (!r3 === Scope[1207][16])
	{
		r3 = this["enqueue"]
		[0, 0, <false, 0, 0][0] = this["dispatch"]
		[0, 0, <false, 0, 0][1] = r0
		[0, 0, <false, 0, 0][3] = {}
		[0, 0, <false, 0, 0][4] = a3
		ACCU = r3([0, 0, <false, 0, 0])
	}
	else
	{
		r3 = this["sendFrame"]
		r5 = Scope[1208][2]["frame"](r0, {})
		ACCU = r3(r5, a3)
	}
	return undefined
}
function func_unknown_428929(a0, a1)
{
	r0 = undefined
	r1 = false
	r2 = 2
	r3 = false
	if (a1["mask"])
	{
		ACCU = a1["maskBuffer"]
		if (!a1["maskBuffer"])
		{
			ACCU = Scope[1207][12]
		}
		r0 = ACCU
		if (a1["generateMask"])
		{
			r7 = a1["generateMask"]
			ACCU = r7(r0)
		}
		else
		{
			if (Scope[1207][15] === Scope[1207][13])
			{
				if (Scope[1207][14] === undefined)
				{
					Scope[1207][14] = Buffer["alloc"](Scope[1207][13])
				}
				ACCU = Scope[1207][2](Scope[1207][14], 0, Scope[1207][13])
				Scope[1207][15] = 0
			}
			r10 = Number(Scope[1207][15])
			Number(Scope[1207][15])++
			Scope[1207][15] = Number(Scope[1207][15])
			r0[0] = Scope[1207][14][r10]
			r10 = Number(Scope[1207][15])
			Number(Scope[1207][15])++
			Scope[1207][15] = Number(Scope[1207][15])
			r0[1] = Scope[1207][14][r10]
			r10 = Number(Scope[1207][15])
			Number(Scope[1207][15])++
			Scope[1207][15] = Number(Scope[1207][15])
			r0[2] = Scope[1207][14][r10]
			r10 = Number(Scope[1207][15])
			Number(Scope[1207][15])++
			Scope[1207][15] = Number(Scope[1207][15])
			r0[3] = Scope[1207][14][r10]
			ACCU = Scope[1207][14][r10]
		}
		r7 = r0[0]
		r7 = (r7 | r0[1])
		r7 = (r7 | r0[2])
		r7 = (r7 | r0[3])
		r3 = r7 === 0
		r2 = 6
	}
	r4 = undefined
	if (typeof(a0) == "string")
	{
		if (!a1["mask"])
			|| (r3)
			&& (!a1[Scope[1207][11]] == undefined)
		{
			r4 = a1[Scope[1207][11]]
		}
		else
		{
			a0 = Buffer["from"](a0)
			r4 = a0["length"]
		}
	}
	else
	{
		r4 = a0["length"]
		ACCU = a1["mask"]
		if (a1["mask"])
		{
			ACCU = a1["readOnly"]
			if (a1["readOnly"])
			{
				ACCU = !(r3)
			}
		}
		r1 = ACCU
	}
	r5 = r4
	if (r5 >= 65536)
	{
		r2 = (r2 + 8)
		r5 = 127
	}
	else
	{
		if (r4 > 125)
		{
			r2 = (r2 + 2)
			r5 = 126
		}
	}
	ACCU = r1
	if (r1)
	{
		ACCU = (r4 + r2)
	}
	else
	{
		ACCU = r2
	}
	r9 = ACCU
	r6 = Buffer["allocUnsafe"](r9)
	ACCU = a1["fin"]
	r7 = r6
	if (a1["fin"])
	{
		ACCU = (a1["opcode"] | 128)
	}
	else
	{
		ACCU = a1["opcode"]
	}
	r7[0] = ACCU
	if (a1["rsv1"])
	{
		r9 = (r6[0] | 64)
		r6[0] = (r6[0] | 64)
		ACCU = r9
	}
	r6[1] = r5
	if (r5 === 126)
	{
		r7 = r6["writeUInt16BE"]
		ACCU = r7(r4, 2)
	}
	else
	{
		if (r5 === 127)
		{
			r6[3] = 0
			r6[2] = 0
			r7 = r6["writeUIntBE"]
			r8 = r6
			r9 = r4
			ACCU = r7(r9, 4, 6)
		}
	}
	ACCU = a1["mask"]
	if (a1["mask"])
	{
		r6[1] = (r6[1] | 128)
		r8 = (r2 - 4)
		r6[r8] = r0[0]
		r8 = (r2 - 3)
		r6[r8] = r0[1]
		r8 = (r2 - 2)
		r6[r8] = r0[2]
		r8 = (r2 - 1)
		r6[r8] = r0[3]
		ACCU = r3
		if (r3)
		{
			[0, 0][0] = r6
			[0, 0][1] = a0
			ACCU = [0, 0]
		}
		else
		{
			if (r1)
			{
				r8 = a0
				r9 = r0
				r10 = r6
				r11 = r2
				r12 = r4
				ACCU = Scope[1207][9](r8, r9, r10, r11, r12)
				[0][0] = r6
				ACCU = [0]
			}
			else
			{
				r8 = a0
				r9 = r0
				r10 = r8
				r12 = r4
				ACCU = Scope[1207][9](r8, r9, r10, 0, r12)
				[0, 0][0] = r6
				[0, 0][1] = a0
				ACCU = [0, 0]
			}
		}
	}
	else
	{
		[0, 0][0] = r6
		[0, 0][1] = a0
		ACCU = [0, 0]
	}
	return ACCU
}
function func_unknown_428690(a0, a1, a2)
{
	r0 = this
	if (!a1)
	{
	}
	r0["_extensions"] = {}
	if (a2)
	{
		this["_generateMask"] = a2
		r1 = Buffer["alloc"](4)
		this["_maskBuffer"] = Buffer["alloc"](4)
		ACCU = r1
	}
	this["_socket"] = a0
	this["_firstFragment"] = true
	this["_compress"] = false
	this["_bufferedBytes"] = 0
	this["_queue"] = []
	this["_state"] = Scope[1207][16]
	this[<undefined] = Scope[1207][6]
	this[Scope[1207][5]] = undefined
	return undefined
}
function func_unknown_433310(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	ACCU = Scope[1207][19](r1, r2, r3)
	r0 = a0[<undefined]
	ACCU = r0(a1)
	return undefined
}
function func_unknown_433166(a0, a1, a2)
{
	if (typeof(a2) == "function")
	{
		ACCU = a2(a1)
	}
	r0 = 0
	while (true)
	{
		r4 = a0["_queue"]
		if (!r0 < r4["length"]) break
		r3 = a0["_queue"]
		r1 = r3[r0]
		r2 = r1[(r1["length"] - 1)]
		if (!typeof(r1[(r1["length"] - 1)]) == "function") continue
		ACCU = r2(a1)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_421108()
{
	r2 = Scope[1]
	Scope[1211][2] = null
	Scope[1211][3] = null
	Scope[1211][4] = null
	Scope[1211][5] = null
	Scope[1211][6] = null
	Scope[1211][7] = null
	Scope[1211][8] = null
	Scope[1211][9] = null
	Scope[1211][10] = null
	Scope[1211][11] = null
	Scope[1211][12] = null
	Scope[1211][13] = null
	Scope[1211][14] = null
	Scope[1211][15] = null
	Scope[1211][16] = null
	Scope[1211][17] = null
	Scope[1211][18] = null
	Scope[1211][19] = null
	if (Scope[1][641])
	{
		return Scope[1][640]
	}
	Scope[1][641] = 1
	Scope[1211][2] = Scope[1][630]()
	r3 = Scope[1][609]()
	Scope[1211][3] = r3["BINARY_TYPES"]
	Scope[1211][4] = r3["EMPTY_BUFFER"]
	Scope[1211][5] = r3["kStatusCode"]
	Scope[1211][6] = r3["kWebSocket"]
	r3 = Scope[1][624]()
	Scope[1211][7] = r3[<invalid-map:636e6f63]
	Scope[1211][8] = r3["toArrayBuffer"]
	Scope[1211][9] = r3["unmask"]
	r3 = Scope[1][639]()
	Scope[1211][10] = r3["isValidStatusCode"]
	Scope[1211][11] = r3["isValidUTF8"]
	Scope[1211][12] = Buffer[Symbol[<invalid-map:63657073]]
	Scope[1211][13] = 0
	Scope[1211][14] = 1
	Scope[1211][15] = 2
	Scope[1211][16] = 3
	Scope[1211][17] = 4
	Scope[1211][18] = 5
	Scope[1211][19] = 6
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_421388, Scope[1][25]["Writable"], func_unknown_421968, func_unknown_422100, func_unknown_422604, func_unknown_422890, func_unknown_424890, func_unknown_425030, func_unknown_425387, func_unknown_425711, func_unknown_425809, func_unknown_426258, func_unknown_426663, func_unknown_427511, func_unknown_428231)
	Scope[1][640] = func_unknown_421388
	return Scope[1][640]
}
function func_unknown_428231(a0, a1, a2, a3, a4)
{
	this["_loop"] = false
	this["_errored"] = true
	ACCU = a2
	r1 = a0
	if (a2)
	{
		r2 = "Invalid WebSocket frame:"
		ACCU = (r2 + String(a1))
	}
	else
	{
		ACCU = a1
	}
	r2 = ACCU
	ACCU = r1
	r0 = new r1(r2)
	r4 = this["createError"]
	ACCU = Error[<invalid-map:74706163](r0, r4)
	r0["code"] = a4
	r0[Scope[1211][5]] = a3
	return r0
}
function func_unknown_427511(a0, a1)
{
	r4 = Scope[1211]
	Scope[1212][2] = this
	Scope[1212][4] = a0
	Scope[1212][3] = a1
	if (Scope[1212][2]["_opcode"] === 8)
	{
		if (Scope[1212][4]["length"] === 0)
		{
			Scope[1212][2]["_loop"] = false
			r7 = "conclude"
			ACCU = Scope[1212][2]["emit"](r7, 1005, Scope[1211][4])
			ACCU = Scope[1212][2]["end"]()
		}
		else
		{
			r0 = Scope[1212][4]["readUInt16BE"](0)
			if (!Scope[1211][10](r0))
			{
				r8 = "invalid status code"
				r8 = (r8 + String(r0))
				r11 = "WS_ERR_INVALID_CLOSE_CODE"
				r3 = Scope[1212][2]["createError"](RangeError, r8, true, 1002, r11)
				ACCU = Scope[1212][3](r3)
				return undefined
			}
			ACCU = Scope[1211][12]
			r1 = new Scope[1211][12](Scope[1212][4]["buffer"], (Scope[1212][4]["byteOffset"] + 2), (Scope[1212][4]["length"] - 2))
			if (!Scope[1212][2]["_skipUTF8Validation"])
			{
				if (!Scope[1211][11](r1))
				{
					r8 = "invalid UTF-8 sequence"
					r11 = "WS_ERR_INVALID_UTF8"
					r2 = Scope[1212][2]["createError"](Error, r8, true, 1007, r11)
					ACCU = Scope[1212][3](r2)
					return undefined
				}
			}
			Scope[1212][2]["_loop"] = false
			r7 = "conclude"
			r8 = r0
			r9 = r1
			ACCU = Scope[1212][2]["emit"](r7, r8, r9)
			ACCU = Scope[1212][2]["end"]()
		}
		Scope[1212][2]["_state"] = Scope[1211][13]
		return undefined
	}
	if (Scope[1212][2]["_allowSynchronousEvents"])
	{
		ACCU = Scope[1212][2]["_opcode"] === 9
		if (Scope[1212][2]["_opcode"] === 9)
		{
			ACCU = "ping"
		}
		else
		{
			ACCU = "pong"
		}
		r7 = ACCU
		ACCU = Scope[1212][2]["emit"](r7, Scope[1212][4])
		Scope[1212][2]["_state"] = Scope[1211][13]
		ACCU = Scope[1211][13]
	}
	else
	{
		Scope[1212][2]["_state"] = Scope[1211][19]
		ACCU = setImmediate(func_unknown_428136)
	}
	return undefined
}
function func_unknown_428136()
{
	ACCU = Scope[1212][2]["_opcode"] === 9
	if (Scope[1212][2]["_opcode"] === 9)
	{
		ACCU = "ping"
	}
	else
	{
		ACCU = "pong"
	}
	r2 = ACCU
	ACCU = Scope[1212][2]["emit"](r2, Scope[1212][4])
	Scope[1212][2]["_state"] = Scope[1211][13]
	ACCU = Scope[1212][2]["startLoop"](Scope[1212][3])
	return undefined
}
function func_unknown_426663(a0)
{
	r3 = Scope[1211]
	Scope[1213][2] = this
	Scope[1213][3] = a0
	if (!Scope[1213][2]["_fin"])
	{
		Scope[1213][2]["_state"] = Scope[1211][13]
		return undefined
	}
	Scope[1213][2]["_totalPayloadLength"] = 0
	Scope[1213][2]["_messageLength"] = 0
	Scope[1213][2]["_fragmented"] = 0
	Scope[1213][2]["_fragments"] = []
	if (Scope[1213][2]["_opcode"] === 2)
	{
		r4 = Scope[1213]
		Scope[1214][2] = null
		Scope[1214][2] = undefined
		if (Scope[1213][2]["_binaryType"] === "nodebuffer")
		{
			Scope[1214][2] = Scope[1211][7](Scope[1213][2]["_fragments"], Scope[1213][2]["_messageLength"])
		}
		else
		{
			if (Scope[1213][2]["_binaryType"] === "arraybuffer")
			{
				r6 = Scope[1211][7](Scope[1213][2]["_fragments"], Scope[1213][2]["_messageLength"])
				Scope[1214][2] = Scope[1211][8](r6)
			}
			else
			{
				if (Scope[1213][2]["_binaryType"] === "blob")
				{
					ACCU = <undefined
					Scope[1214][2] = new <undefined(Scope[1213][2]["_fragments"])
				}
				else
				{
					Scope[1214][2] = Scope[1213][2]["_fragments"]
				}
			}
		}
		if (Scope[1213][2]["_allowSynchronousEvents"])
		{
			r7 = "message"
			ACCU = Scope[1213][2]["emit"](r7, Scope[1214][2], true)
			Scope[1213][2]["_state"] = Scope[1211][13]
			ACCU = Scope[1211][13]
		}
		else
		{
			Scope[1213][2]["_state"] = Scope[1211][19]
			ACCU = setImmediate(func_unknown_427092)
		}
		ACCU = Scope[1213]
	}
	else
	{
		r5 = Scope[1213]
		Scope[1215][2] = null
		Scope[1215][2] = Scope[1211][7](Scope[1213][2]["_fragments"], Scope[1213][2]["_messageLength"])
		if (!Scope[1213][2]["_skipUTF8Validation"])
		{
			if (!Scope[1211][11](Scope[1215][2]))
			{
				r9 = "invalid UTF-8 sequence"
				r12 = "WS_ERR_INVALID_UTF8"
				r2 = Scope[1213][2]["createError"](Error, r9, true, 1007, r12)
				ACCU = Scope[1213][3](r2)
				return undefined
			}
		}
		if (Scope[1213][2]["_state"] === Scope[1211][18])
			|| (Scope[1213][2]["_allowSynchronousEvents"])
		{
			r8 = "message"
			ACCU = Scope[1213][2]["emit"](r8, Scope[1215][2], false)
			Scope[1213][2]["_state"] = Scope[1211][13]
			ACCU = Scope[1211][13]
		}
		else
		{
			Scope[1213][2]["_state"] = Scope[1211][19]
			ACCU = setImmediate(func_unknown_427430)
		}
		ACCU = Scope[1213]
	}
	return undefined
}
function func_unknown_427430()
{
	r2 = "message"
	ACCU = Scope[1213][2]["emit"](r2, Scope[1215][2], false)
	Scope[1213][2]["_state"] = Scope[1211][13]
	ACCU = Scope[1213][2]["startLoop"](Scope[1213][3])
	return undefined
}
function func_unknown_427092()
{
	r2 = "message"
	ACCU = Scope[1213][2]["emit"](r2, Scope[1214][2], true)
	Scope[1213][2]["_state"] = Scope[1211][13]
	ACCU = Scope[1213][2]["startLoop"](Scope[1213][3])
	return undefined
}
function func_unknown_426258(a0, a1)
{
	r0 = Scope[1211]
	Scope[1216][2] = this
	Scope[1216][3] = a1
	r3 = a0
	ACCU = Scope[1216][2]["_extensions"][Scope[1211][2]["extensionName"]]["decompress"](r3, Scope[1216][2]["_fin"], func_unknown_426321)
	return undefined
}
function func_unknown_426321(a0, a1)
{
	if (a0)
	{
		return Scope[1216][3](a0)
	}
	if (a1["length"])
	{
		Scope[1216][2]["_messageLength"] = (Scope[1216][2]["_messageLength"] + a1["length"])
		if (Scope[1216][2]["_messageLength"] > Scope[1216][2]["_maxPayload"])
		{
			if (Scope[1216][2]["_maxPayload"] > 0)
			{
				r4 = "Max payload size exceeded"
				r7 = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
				r0 = Scope[1216][2]["createError"](RangeError, r4, false, 1009, r7)
				ACCU = Scope[1216][3](r0)
				return undefined
			}
		}
		ACCU = Scope[1216][2]["_fragments"][<invalid-map:68737570](a1)
	}
	ACCU = Scope[1216][2]["dataMessage"](Scope[1216][3])
	if (Scope[1216][2]["_state"] === Scope[1211][13])
	{
		ACCU = Scope[1216][2]["startLoop"](Scope[1216][3])
	}
	return undefined
}
function func_unknown_425809(a0)
{
	r0 = Scope[1211][4]
	if (this["_payloadLength"])
	{
		r1 = this["_bufferedBytes"]
		if (r1 < this["_payloadLength"])
		{
			this["_loop"] = false
			return undefined
		}
		r1 = this["consume"]
		r3 = this["_payloadLength"]
		r0 = r1(r3)
		if (this["_masked"])
		{
			r1 = this["_mask"]
			r1 = r1[0]
			r2 = this["_mask"]
			r1 = (r1 | r2[1])
			r2 = this["_mask"]
			r1 = (r1 | r2[2])
			r2 = this["_mask"]
			if ((r1 | r2[3]))
			{
				r3 = this["_mask"]
				ACCU = Scope[1211][9](r0, r3)
			}
		}
	}
	r1 = this["_opcode"]
	if (r1 > 7)
	{
		r1 = this["controlMessage"]
		ACCU = r1(r0, a0)
		return undefined
	}
	if (this["_compressed"])
	{
		this["_state"] = Scope[1211][18]
		r1 = this["decompress"]
		ACCU = r1(r0, a0)
		return undefined
	}
	if (r0["length"])
	{
		this["_messageLength"] = this["_totalPayloadLength"]
		r2 = this["_fragments"]
		r1 = r2[<invalid-map:68737570]
		ACCU = r1(r0)
	}
	r1 = this["dataMessage"]
	ACCU = r1(a0)
	return undefined
}
function func_unknown_425711()
{
	r0 = this["_bufferedBytes"]
	if (r0 < 4)
	{
		this["_loop"] = false
		return undefined
	}
	r1 = this["consume"]
	this["_mask"] = r1(4)
	this["_state"] = Scope[1211][17]
	return undefined
}
function func_unknown_425387(a0)
{
	if (this["_payloadLength"])
	{
		r1 = this["_opcode"]
		if (r1 < 8)
		{
			r2 = this["_totalPayloadLength"]
			this["_totalPayloadLength"] = (r2 + this["_payloadLength"])
			r1 = this["_totalPayloadLength"]
			if (r1 > this["_maxPayload"])
			{
				r1 = this["_maxPayload"]
				if (r1 > 0)
				{
					r1 = this["createError"]
					r4 = "Max payload size exceeded"
					r7 = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
					r2 = this
					r0 = r1(RangeError, r4, false, 1009, r7)
					ACCU = a0(r0)
					return undefined
				}
			}
		}
	}
	if (this["_masked"])
	{
		this["_state"] = Scope[1211][16]
		ACCU = Scope[1211][16]
	}
	else
	{
		this["_state"] = Scope[1211][17]
		ACCU = Scope[1211][17]
	}
	return undefined
}
function func_unknown_425030(a0)
{
	r3 = this["_bufferedBytes"]
	if (r3 < 8)
	{
		this["_loop"] = false
		return undefined
	}
	r3 = this["consume"]
	r0 = r3(8)
	r3 = r0["readUInt32BE"]
	r1 = r3(0)
	if (r1 > (<invalid-map:6874614d[<invalid-map:776f70](2, 21) - 1))
	{
		r3 = this["createError"]
		r6 = "Unsupported WebSocket frame: payload length > 2^53 - 1"
		r9 = "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
		r4 = this
		r2 = r3(RangeError, r6, false, 1009, r9)
		ACCU = a0(r2)
		return undefined
	}
	r4 = (r1 * <invalid-map:6874614d[<invalid-map:776f70](2, 32))
	r5 = r0["readUInt32BE"]
	this["_payloadLength"] = (r4 + r5(4))
	r3 = this["haveLength"]
	ACCU = r3(a0)
	return undefined
}
function func_unknown_424890(a0)
{
	r0 = this["_bufferedBytes"]
	if (r0 < 2)
	{
		this["_loop"] = false
		return undefined
	}
	r2 = this["consume"]
	r2 = r2(2)
	r1 = r2["readUInt16BE"]
	this["_payloadLength"] = r1(0)
	r0 = this["haveLength"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_422890(a0)
{
	r13 = this["_bufferedBytes"]
	if (r13 < 2)
	{
		this["_loop"] = false
		return undefined
	}
	r13 = this["consume"]
	r0 = r13(2)
	if ((r0[0] & 48))
	{
		r13 = this["createError"]
		r16 = "RSV2 and RSV3 must be clear"
		r19 = "WS_ERR_UNEXPECTED_RSV_2_3"
		r14 = this
		r12 = r13(RangeError, r16, true, 1002, r19)
		ACCU = a0(r12)
		return undefined
	}
	r13 = (r0[0] & 64)
	r1 = r13 === 64
	if (r13 === 64)
	{
		r13 = this["_extensions"]
		if (!r13[Scope[1211][2]["extensionName"]])
		{
			r13 = this["createError"]
			r16 = "RSV1 must be clear"
			r19 = "WS_ERR_UNEXPECTED_RSV_1"
			r14 = this
			r11 = r13(RangeError, r16, true, 1002, r19)
			ACCU = a0(r11)
			return undefined
		}
	}
	r14 = (r0[0] & 128)
	this["_fin"] = r14 === 128
	this["_opcode"] = (r0[0] & 15)
	this["_payloadLength"] = (r0[1] & 127)
	r13 = this["_opcode"]
	if (r13 === 0)
	{
		if (r1)
		{
			r13 = this["createError"]
			r16 = "RSV1 must be clear"
			r19 = "WS_ERR_UNEXPECTED_RSV_1"
			r14 = this
			r10 = r13(RangeError, r16, true, 1002, r19)
			ACCU = a0(r10)
			return undefined
		}
		if (!this["_fragmented"])
		{
			r13 = this["createError"]
			r16 = "invalid opcode 0"
			r19 = "WS_ERR_INVALID_OPCODE"
			r14 = this
			r9 = r13(RangeError, r16, true, 1002, r19)
			ACCU = a0(r9)
			return undefined
		}
		this["_opcode"] = this["_fragmented"]
	}
	else
	{
		r13 = this["_opcode"]
		if (r13 === 1)
		r13 = this["_opcode"]
			|| (r13 === 2)
		{
			if (this["_fragmented"])
			{
				r13 = this["createError"]
				r16 = "invalid opcode"
				r16 = (r16 + String(this["_opcode"]))
				r19 = "WS_ERR_INVALID_OPCODE"
				r14 = this
				r8 = r13(RangeError, r16, true, 1002, r19)
				ACCU = a0(r8)
				return undefined
			}
			this["_compressed"] = r1
		}
		else
		{
			r13 = this["_opcode"]
			if (r13 > 7)
			r13 = this["_opcode"]
				&& (r13 < 11)
			{
				if (!this["_fin"])
				{
					r13 = this["createError"]
					r16 = "FIN must be set"
					r19 = "WS_ERR_EXPECTED_FIN"
					r14 = this
					r7 = r13(RangeError, r16, true, 1002, r19)
					ACCU = a0(r7)
					return undefined
				}
				if (r1)
				{
					r13 = this["createError"]
					r16 = "RSV1 must be clear"
					r19 = "WS_ERR_UNEXPECTED_RSV_1"
					r14 = this
					r6 = r13(RangeError, r16, true, 1002, r19)
					ACCU = a0(r6)
					return undefined
				}
				r13 = this["_payloadLength"]
				if (r13 > 125)
				r13 = this["_opcode"]
					|| (r13 === 8)
				r13 = this["_payloadLength"]
					&& (r13 === 1)
				{
					r13 = this["createError"]
					r16 = "invalid payload length"
					r16 = (r16 + String(this["_payloadLength"]))
					r19 = "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
					r14 = this
					r5 = r13(RangeError, r16, true, 1002, r19)
					ACCU = a0(r5)
					return undefined
				}
			}
			else
			{
				r13 = this["createError"]
				r16 = "invalid opcode"
				r16 = (r16 + String(this["_opcode"]))
				r19 = "WS_ERR_INVALID_OPCODE"
				r14 = this
				r4 = r13(RangeError, r16, true, 1002, r19)
				ACCU = a0(r4)
				return undefined
			}
		}
	}
	if (!(this["_fin"]))
	{
		if (!(this["_fragmented"]))
		{
			r14 = this["_opcode"]
			this["_fragmented"] = this["_opcode"]
			ACCU = r14
		}
	}
	r14 = (r0[1] & 128)
	this["_masked"] = r14 === 128
	if (this["_isServer"])
	{
		if (!this["_masked"])
		{
			r13 = this["createError"]
			r16 = "MASK must be set"
			r19 = "WS_ERR_EXPECTED_MASK"
			r14 = this
			r3 = r13(RangeError, r16, true, 1002, r19)
			ACCU = a0(r3)
			return undefined
		}
	}
	else
	{
		if (this["_masked"])
		{
			r13 = this["createError"]
			r16 = "MASK must be clear"
			r19 = "WS_ERR_UNEXPECTED_MASK"
			r14 = this
			r2 = r13(RangeError, r16, true, 1002, r19)
			ACCU = a0(r2)
			return undefined
		}
	}
	r13 = this["_payloadLength"]
	if (r13 === 126)
	{
		this["_state"] = Scope[1211][14]
		ACCU = Scope[1211][14]
	}
	else
	{
		r13 = this["_payloadLength"]
		if (r13 === 127)
		{
			this["_state"] = Scope[1211][15]
			ACCU = Scope[1211][15]
		}
		else
		{
			r13 = this["haveLength"]
			ACCU = r13(a0)
		}
	}
	return undefined
}
function func_unknown_422604(a0)
{
	this["_loop"] = true
	while (true)
	{
		r0 = this["_state"]
		if (!r0 === Scope[1211][13])
		{
			if (!r0 === Scope[1211][14])
			{
				if (!r0 === Scope[1211][15])
				{
					if (!r0 === Scope[1211][16])
					{
						if (!r0 === Scope[1211][17])
						{
							if (!r0 === Scope[1211][18])
							{
								if (!r0 === Scope[1211][19])
								{
									continue
								}
								r0 = this["getInfo"]
								ACCU = r0(a0)
								continue
							}
							r0 = this["getPayloadLength16"]
							ACCU = r0(a0)
							continue
						}
						r0 = this["getPayloadLength64"]
						ACCU = r0(a0)
						continue
					}
					r0 = this["getMask"]
					ACCU = r0()
					continue
				}
				r0 = this["getData"]
				ACCU = r0(a0)
				continue
			}
		}
		this["_loop"] = false
		return undefined
		if (!this["_loop"]) break
	}
	if (!this["_errored"])
	{
		ACCU = a0()
	}
	return undefined
}
function func_unknown_422100(a0)
{
	r5 = this["_bufferedBytes"]
	this["_bufferedBytes"] = (r5 - a0)
	r5 = this["_buffers"]
	r5 = r5[0]
	if (a0 === r5["length"])
	{
		r5 = this["_buffers"]
		r4 = r5[<invalid-map:66696873]
		return r4()
	}
	r5 = this["_buffers"]
	r5 = r5[0]
	if (a0 < r5["length"])
	{
		r4 = this["_buffers"]
		r3 = r4[0]
		r4 = this["_buffers"]
		r7 = r3["buffer"]
		r8 = r3["byteOffset"]
		r8 = (r8 + a0)
		r9 = r3["length"]
		r9 = (r9 - a0)
		ACCU = Scope[1211][12]
		r4[0] = new Scope[1211][12](r7, r8, r9)
		r5 = r3["buffer"]
		r6 = r3["byteOffset"]
		ACCU = Scope[1211][12]
		r7 = a0
		return new Scope[1211][12](r5, r6, r7)
	}
	r0 = Buffer["allocUnsafe"](a0)
	while (true)
	{
		r4 = this["_buffers"]
		r1 = r4[0]
		r4 = r0["length"]
		r2 = (r4 - a0)
		if (a0 >= r1["length"])
		{
			r4 = r0["set"]
			r7 = this["_buffers"]
			r6 = r7[<invalid-map:66696873]
			r6 = r6()
			ACCU = r4(r6, r2)
		}
		else
		{
			r4 = r0["set"]
			r7 = r1["buffer"]
			r8 = r1["byteOffset"]
			ACCU = Uint8Array
			r9 = a0
			r6 = new Uint8Array(r7, r8, r9)
			ACCU = r4(r6, r2)
			r4 = this["_buffers"]
			r7 = r1["buffer"]
			r8 = r1["byteOffset"]
			r8 = (r8 + a0)
			r9 = r1["length"]
			r9 = (r9 - a0)
			ACCU = Scope[1211][12]
			r6 = new Scope[1211][12](r7, r8, r9)
			r4[0] = new Scope[1211][12](r7, r8, r9)
			ACCU = r6
		}
		r4 = a0
		a0 = (a0 - r1["length"])
		if (!a0 > 0) break
	}
	return r0
}
function func_unknown_421968(a0, a1, a2)
{
	r0 = this["_opcode"]
	if (r0 === 8)
	{
		r0 = this["_state"]
		if (r0 == Scope[1211][13])
		{
			return a2()
		}
	}
	r1 = this["_bufferedBytes"]
	this["_bufferedBytes"] = (r1 + a0["length"])
	r1 = this["_buffers"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r0 = this["startLoop"]
	ACCU = r0(a2)
	return undefined
}
function func_unknown_421388(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r2 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = r0
	r5 = r8
	if (!r7)
	{
		ACCU = r6
		r5 = new r5(r0)
	}
	ACCU = this
	this = r5
	ACCU = r2["allowSynchronousEvents"]
	r4 = this
	if (!r2["allowSynchronousEvents"] == undefined)
	{
		ACCU = r2["allowSynchronousEvents"]
	}
	else
	{
		ACCU = true
	}
	r4["_allowSynchronousEvents"] = ACCU
	ACCU = r2["binaryType"]
	r4 = this
	if (!r2["binaryType"])
	{
		ACCU = Scope[1211][3][0]
	}
	r4["_binaryType"] = ACCU
	r4 = this
	if (!r2["extensions"])
	{
	}
	r4["_extensions"] = {}
	//ToBoolean
	this["_isServer"] = r2["isServer"]
	this["_maxPayload"] = (r2["maxPayload"] | 0)
	//ToBoolean
	this["_skipUTF8Validation"] = r2["skipUTF8Validation"]
	this[Scope[1211][6]] = undefined
	this["_bufferedBytes"] = 0
	this["_buffers"] = []
	this["_compressed"] = false
	this["_payloadLength"] = 0
	this["_mask"] = undefined
	this["_fragmented"] = 0
	this["_masked"] = false
	this["_fin"] = false
	this["_opcode"] = 0
	this["_totalPayloadLength"] = 0
	this["_messageLength"] = 0
	this["_fragments"] = []
	this["_errored"] = false
	this["_loop"] = false
	this["_state"] = Scope[1211][13]
	return this
}
function func_unknown_419680()
{
	r3 = Scope[1]
	Scope[1217][2] = null
	Scope[1217][3] = null
	Scope[1217][4] = func_unknown_420102
	if (Scope[1][638])
	{
		return Scope[1][631][<invalid-map:6f707865]
	}
	Scope[1][638] = 1
	Scope[1217][2] = Scope[1][26]["isUtf8"]
	r4 = Scope[1][609]()
	Scope[1217][3] = r4["hasBlob"]
	{"isBlob": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "isValidUTF8": <uninitialized_value, "tokenChars": <uninitialized_value}["isBlob"] = func_unknown_420612
	{"isBlob": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "isValidUTF8": <uninitialized_value, "tokenChars": <uninitialized_value}["isValidStatusCode"] = func_unknown_420018
	{"isBlob": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "isValidUTF8": <uninitialized_value, "tokenChars": <uninitialized_value}["isValidUTF8"] = Scope[1217][4]
	{"isBlob": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "isValidUTF8": <uninitialized_value, "tokenChars": <uninitialized_value}["tokenChars"] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0]
	Scope[1][631][<invalid-map:6f707865] = {"isBlob": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "isValidUTF8": <uninitialized_value, "tokenChars": <uninitialized_value}
	if (Scope[1217][2])
	{
		Scope[1][631][<invalid-map:6f707865]["isValidUTF8"] = func_unknown_420904
	}
	else
	{
		if (!process["env"]["WS_NO_UTF_8_VALIDATE"])
		{
			try
			{
				r5 = Scope[1217]
				Scope[1218][2] = null
				Scope[1218][2] = Scope[1][637]()
				Scope[1][631][<invalid-map:6f707865]["isValidUTF8"] = func_unknown_421028
				ACCU = Scope[1217]
			}
			catch
			{
				ACCU = null
				ACCU = <context>
			}
		}
	}
	return Scope[1][631][<invalid-map:6f707865]
}
function func_unknown_421028(a0)
{
	r0 = a0["length"]
	ACCU = r0 < 32
	if (r0 < 32)
	{
		ACCU = Scope[1217][4](a0)
	}
	else
	{
		ACCU = Scope[1218][2](a0)
	}
	return ACCU
}
function func_unknown_420904(a0)
{
	r0 = a0["length"]
	ACCU = r0 < 24
	if (r0 < 24)
	{
		ACCU = Scope[1217][4](a0)
	}
	else
	{
		ACCU = Scope[1217][2](a0)
	}
	return ACCU
}
