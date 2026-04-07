function func_unknown_128538(a0, a1, a2)
{
	r1 = Scope[1408]
	Scope[1421][2] = a0
	Scope[1421][3] = null
	Scope[1421][3] = false
	r4 = <undefined
	ACCU = Scope[1421][2]["on"](r4, func_unknown_128569)
	{"readable": <uninitialized_value, "writable": <uninitialized_value}["readable"] = a1
	{"readable": <uninitialized_value, "writable": <uninitialized_value}["writable"] = a2
	r0 = Scope[1408][7](Scope[1421][2], {"readable": <uninitialized_value, "writable": <uninitialized_value}, func_unknown_128618)
	{"destroy": <uninitialized_value, "cleanup": <uninitialized_value}["destroy"] = func_unknown_128645
	{"destroy": <uninitialized_value, "cleanup": <uninitialized_value}["cleanup"] = r0
	return {"destroy": <uninitialized_value, "cleanup": <uninitialized_value}
}
function func_unknown_128645(a0)
{
	if (!Scope[1421][3])
	{
		Scope[1421][3] = true
		ACCU = a0
		if (!a0)
		{
			r4 = "pipe"
			ACCU = Scope[1408][15]
			ACCU = new Scope[1408][15](r4)
		}
		r3 = ACCU
		ACCU = Scope[1408][9]["destroyer"](Scope[1421][2], r3)
	}
	return undefined
}
function func_unknown_128618(a0)
{
	r0 = !(a0)
	ACCU = Scope[1421][3]
	Scope[1421][3] = r0
	return undefined
}
function func_unknown_128569()
{
	ACCU = Scope[1421][3]
	Scope[1421][3] = true
	return undefined
}
function func_unknown_127703()
{
	r1 = Scope[1]
	Scope[1422][2] = null
	Scope[1422][3] = func_unknown_127824
	if (Scope[1][266])
	{
		return Scope[1][265]
	}
	Scope[1][266] = 1
	r2 = Scope[1][181]()
	r0 = r2["ObjectSetPrototypeOf"]
	Scope[1][265] = Scope[1422][3]
	Scope[1422][2] = Scope[1][264]()
	ACCU = r0(Scope[1422][3]["prototype"], Scope[1422][2]["prototype"])
	ACCU = r0(Scope[1422][3], Scope[1422][2])
	Scope[1422][3]["prototype"]["_transform"] = func_unknown_127921
	return Scope[1][265]
}
function func_unknown_127921(a0, a1, a2)
{
	ACCU = a2(null, a0)
	return undefined
}
function func_unknown_127824(a0)
{
	if (!this instanceof Scope[1422][3])
	{
		ACCU = Scope[1422][3]
		return new Scope[1422][3](Scope[1422][3])
	}
	ACCU = Scope[1422][2][<invalid-map:6c6c6163](this, a0)
	return undefined
}
function func_unknown_126423()
{
	r2 = Scope[1]
	Scope[1423][2] = null
	Scope[1423][3] = null
	Scope[1423][4] = null
	Scope[1423][5] = null
	Scope[1423][6] = func_unknown_126643
	Scope[1423][7] = func_unknown_127055
	Scope[1423][8] = func_unknown_127245
	if (Scope[1][263])
	{
		return Scope[1][262]
	}
	Scope[1][263] = 1
	r3 = Scope[1][181]()
	r0 = r3["ObjectSetPrototypeOf"]
	r1 = r3["Symbol"]
	Scope[1][262] = Scope[1423][6]
	r3 = Scope[1][219]()
	r3 = r3["codes"]
	Scope[1423][2] = r3["ERR_METHOD_NOT_IMPLEMENTED"]
	Scope[1423][3] = Scope[1][261]()
	r3 = Scope[1][246]()
	Scope[1423][4] = r3["getHighWaterMark"]
	ACCU = r0(Scope[1423][6]["prototype"], Scope[1423][3]["prototype"])
	ACCU = r0(Scope[1423][6], Scope[1423][3])
	r4 = "kCallback"
	Scope[1423][5] = r1(r4)
	Scope[1423][6]["prototype"]["_final"] = Scope[1423][7]
	Scope[1423][6]["prototype"]["_transform"] = func_unknown_127337
	Scope[1423][6]["prototype"]["_write"] = func_unknown_127401
	Scope[1423][6]["prototype"]["_read"] = func_unknown_127629
	return Scope[1][262]
}
function func_unknown_127629()
{
	if (this[Scope[1423][5]])
	{
		r0 = this[Scope[1423][5]]
		this[Scope[1423][5]] = null
		ACCU = r0()
	}
	return undefined
}
function func_unknown_127401(a0, a1, a2)
{
	r0 = Scope[1423]
	Scope[1424][2] = this
	Scope[1424][3] = a2
	Scope[1424][4] = null
	Scope[1424][5] = null
	Scope[1424][6] = null
	Scope[1424][4] = Scope[1424][2]["_readableState"]
	Scope[1424][5] = Scope[1424][2]["_writableState"]
	Scope[1424][6] = Scope[1424][4]["length"]
	r3 = a0
	r4 = a1
	ACCU = Scope[1424][2]["_transform"](r3, r4, func_unknown_127490)
	return undefined
}
function func_unknown_127490(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[1424][3](a0)
		return undefined
	}
	if (!(a1 == null))
	{
		ACCU = Scope[1424][2][<invalid-map:68737570](a1)
	}
	if (Scope[1424][5]["ended"])
		|| (Scope[1424][6] === Scope[1424][4]["length"])
		|| (Scope[1424][4]["length"] < Scope[1424][4]["highWaterMark"])
	{
		ACCU = Scope[1424][3]()
	}
	else
	{
		Scope[1424][2][Scope[1423][5]] = Scope[1424][3]
		ACCU = Scope[1424][3]
	}
	return undefined
}
function func_unknown_127337(a0, a1, a2)
{
	r1 = "_transform()"
	ACCU = Scope[1423][2]
	throw new Scope[1423][2](r1)
}
function func_unknown_127245()
{
	r0 = this["_final"]
	if (!(r0 === Scope[1423][7]))
	{
		ACCU = Scope[1423][7][<invalid-map:6c6c6163](this)
	}
	return undefined
}
function func_unknown_127055(a0)
{
	r0 = Scope[1423]
	Scope[1425][2] = this
	Scope[1425][3] = a0
	if (typeof(Scope[1425][2]["_flush"]) == "function")
		&& (!Scope[1425][2]["destroyed"])
	{
		ACCU = Scope[1425][2]["_flush"](func_unknown_127119)
	}
	else
	{
		ACCU = Scope[1425][2][<invalid-map:68737570](null)
		if (Scope[1425][3])
		{
			ACCU = Scope[1425][3]()
		}
	}
	return undefined
}
function func_unknown_127119(a0, a1)
{
	if (a0)
	{
		if (Scope[1425][3])
		{
			ACCU = Scope[1425][3](a0)
		}
		else
		{
			ACCU = Scope[1425][2]["destroy"](a0)
		}
		return undefined
	}
	if (!(a1 == null))
	{
		ACCU = Scope[1425][2][<invalid-map:68737570](a1)
	}
	ACCU = Scope[1425][2][<invalid-map:68737570](null)
	if (Scope[1425][3])
	{
		ACCU = Scope[1425][3]()
	}
	return undefined
}
function func_unknown_126643(a0)
{
	if (!this instanceof Scope[1423][6])
	{
		ACCU = Scope[1423][6]
		return new Scope[1423][6](r0)
	}
	ACCU = a0
	if (a0)
	{
		r4 = "readableHighWaterMark"
		r2 = this
		r3 = a0
		ACCU = Scope[1423][4](r2, r3, r4, true)
	}
	else
	{
		ACCU = null
	}
	r0 = ACCU
	if (r0 === 0)
	{
		r1 = { ...a0 }
		r1["highWaterMark"] = null
		r1["readableHighWaterMark"] = r0
		ACCU = a0["writableHighWaterMark"]
		if (!a0["writableHighWaterMark"])
		{
			ACCU = 0
		}
		r1["writableHighWaterMark"] = ACCU
		a0 = r1
		ACCU = a0
	}
	ACCU = Scope[1423][3][<invalid-map:6c6c6163](this, a0)
	r1 = this["_readableState"]
	r1["sync"] = false
	this[Scope[1423][5]] = null
	if (a0)
	{
		if (typeof(a0["transform"]) == "function")
		{
			r2 = a0["transform"]
			this["_transform"] = a0["transform"]
			ACCU = r2
		}
		if (typeof(a0["flush"]) == "function")
		{
			r2 = a0["flush"]
			this["_flush"] = a0["flush"]
			ACCU = r2
		}
	}
	r1 = this["on"]
	r3 = "prefinish"
	ACCU = r1(r3, Scope[1423][8])
	return undefined
}
function func_unknown_124511()
{
	r7 = Scope[1]
	Scope[1426][2] = null
	Scope[1426][3] = null
	Scope[1426][4] = func_unknown_124824
	Scope[1426][5] = null
	Scope[1426][6] = func_unknown_126154
	Scope[1426][7] = null
	if (Scope[1][260])
	{
		return Scope[1][259]
	}
	Scope[1][260] = 1
	r8 = Scope[1][181]()
	r0 = r8["ObjectDefineProperties"]
	r1 = r8["ObjectGetOwnPropertyDescriptor"]
	r2 = r8["ObjectKeys"]
	r3 = r8["ObjectSetPrototypeOf"]
	Scope[1][259] = Scope[1426][4]
	Scope[1426][2] = Scope[1][252]()
	Scope[1426][3] = Scope[1][255]()
	ACCU = r3(Scope[1426][4]["prototype"], Scope[1426][2]["prototype"])
	ACCU = r3(Scope[1426][4], Scope[1426][2])
	r4 = r2(Scope[1426][3]["prototype"])
	r5 = 0
	while (true)
	{
		if (!r5 < r4["length"]) break
		r6 = r4[r5]
		if (Scope[1426][4]["prototype"][r6]) continue
		Scope[1426][4]["prototype"][r6] = Scope[1426][3]["prototype"][r6]
		ACCU = Scope[1426][3]["prototype"][r6]
		r5++
		r5 = r5
	}
	r16 = "writable"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writable"] = {}
	r16 = "writableHighWaterMark"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableHighWaterMark"] = {}
	r16 = "writableObjectMode"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableObjectMode"] = {}
	r16 = "writableBuffer"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableBuffer"] = {}
	r16 = "writableLength"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableLength"] = {}
	r16 = "writableFinished"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableFinished"] = {}
	r16 = "writableCorked"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableCorked"] = {}
	r16 = "writableEnded"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableEnded"] = {}
	r16 = "writableNeedDrain"
	r13 = r1(Scope[1426][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableNeedDrain"] = {}
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_125885
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_126022
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["destroyed"] = {"get": <uninitialized_value, "set": <uninitialized_value}
	ACCU = r0(Scope[1426][4]["prototype"], {"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value})
	Scope[1426][5] = undefined
	Scope[1426][4]["fromWeb"] = func_unknown_126203
	Scope[1426][4]["toWeb"] = func_unknown_126282
	Scope[1426][7] = undefined
	Scope[1426][4]["from"] = func_unknown_126363
	return Scope[1][259]
}
function func_unknown_126363(a0)
{
	if (!Scope[1426][7])
	{
		Scope[1426][7] = Scope[1][258]()
	}
	r2 = <undefined
	return Scope[1426][7](a0, r2)
}
function func_unknown_126282(a0)
{
	r1 = Scope[1426][6]()
	r0 = r1["newReadableWritablePairFromDuplex"]
	return r0(a0)
}
function func_unknown_126203(a0, a1)
{
	r1 = Scope[1426][6]()
	r0 = r1["newStreamDuplexFromReadableWritablePair"]
	return r0(a0, a1)
}
function func_unknown_126022(a0)
{
	if (this["_readableState"])
	{
		if (this["_writableState"])
		{
			r0 = this["_readableState"]
			r0["destroyed"] = a0
			r0 = this["_writableState"]
			r0["destroyed"] = a0
			ACCU = a0
		}
	}
	return undefined
}
function func_unknown_125885()
{
	if (this["_readableState"] == undefined)
	ACCU = this["_writableState"]
		|| (this["_writableState"] == undefined)
	{
		ACCU = false
	}
	else
	{
		r0 = this["_readableState"]
		ACCU = r0["destroyed"]
		if (r0["destroyed"])
		{
			r0 = this["_writableState"]
			ACCU = r0["destroyed"]
		}
	}
	return ACCU
}
function func_unknown_126154()
{
	if (Scope[1426][5] === undefined)
	{
		Scope[1426][5] = {}
	}
	return Scope[1426][5]
}
function func_unknown_124824(a0)
{
	if (!this instanceof Scope[1426][4])
	{
		ACCU = Scope[1426][4]
		return new Scope[1426][4](Scope[1426][4])
	}
	ACCU = Scope[1426][2][<invalid-map:6c6c6163](this, a0)
	ACCU = Scope[1426][3][<invalid-map:6c6c6163](this, a0)
	if (a0)
	{
		r1 = a0["allowHalfOpen"]
		this["allowHalfOpen"] = !(r1 === false)
		r0 = a0["readable"]
		if (r0 === false)
		{
			r0 = this["_readableState"]
			r0["readable"] = false
			r0 = this["_readableState"]
			r0["ended"] = true
			r0 = this["_readableState"]
			r0["endEmitted"] = true
			ACCU = true
		}
		r0 = a0["writable"]
		if (r0 === false)
		{
			r0 = this["_writableState"]
			r0["writable"] = false
			r0 = this["_writableState"]
			r0["ending"] = true
			r0 = this["_writableState"]
			r0["ended"] = true
			r0 = this["_writableState"]
			r0["finished"] = true
			ACCU = true
		}
	}
	else
	{
		this["allowHalfOpen"] = true
		ACCU = true
	}
	return undefined
}
function func_unknown_120764()
{
	r2 = Scope[1]
	Scope[1427][2] = null
	Scope[1427][3] = null
	Scope[1427][4] = null
	Scope[1427][5] = null
	Scope[1427][6] = null
	Scope[1427][7] = null
	Scope[1427][8] = null
	Scope[1427][9] = null
	Scope[1427][10] = null
	Scope[1427][11] = null
	Scope[1427][12] = null
	Scope[1427][13] = null
	Scope[1427][14] = null
	Scope[1427][15] = null
	Scope[1427][16] = null
	Scope[1427][17] = null
	Scope[1427][18] = null
	Scope[1427][19] = null
	Scope[1427][20] = null
	Scope[1427][21] = null
	Scope[1427][22] = null
	Scope[1427][23] = null
	Scope[1427][24] = null
	Scope[1427][25] = null
	Scope[1427][26] = func_unknown_123167
	Scope[1427][27] = func_unknown_123588
	if (Scope[1][257])
	{
		return Scope[1][256]
	}
	Scope[1][257] = 1
	Scope[1427][2] = Scope[1][226]()
	r3 = Scope[1][229]()
	Scope[1427][3] = r3["isReadable"]
	Scope[1427][4] = r3["isWritable"]
	Scope[1427][5] = r3["isIterable"]
	Scope[1427][6] = r3["isNodeStream"]
	Scope[1427][7] = r3["isReadableNodeStream"]
	Scope[1427][8] = r3["isWritableNodeStream"]
	Scope[1427][9] = r3["isDuplexNodeStream"]
	Scope[1427][10] = r3["isReadableStream"]
	Scope[1427][11] = r3["isWritableStream"]
	Scope[1427][12] = Scope[1][231]()
	r3 = Scope[1][219]()
	Scope[1427][13] = r3["AbortError"]
	r4 = r3["codes"]
	Scope[1427][14] = r4["ERR_INVALID_ARG_TYPE"]
	Scope[1427][15] = r4["ERR_INVALID_RETURN_VALUE"]
	r3 = Scope[1][234]()
	Scope[1427][16] = r3["destroyer"]
	r1 = Scope[1][261]()
	Scope[1427][17] = Scope[1][252]()
	Scope[1427][18] = Scope[1][255]()
	r3 = Scope[1][215]()
	Scope[1427][19] = r3["createDeferredPromise"]
	Scope[1427][20] = Scope[1][249]()
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][26][<undefined]
	}
	Scope[1427][21] = ACCU
	r3 = typeof(Scope[1427][21])
	ACCU = r3 < "u"
	if (r3 < "u")
	{
		ACCU = func_unknown_121184
	}
	else
	{
		ACCU = func_unknown_121219
	}
	Scope[1427][22] = ACCU
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1427][23] = ACCU
	r3 = Scope[1][181]()
	Scope[1427][24] = r3["FunctionPrototypeCall"]
	r4 = <ClassBoilerplate
	r6 = r1
	ACCU = DefineClass(r4, func_unknown_121342, r6)
	Scope[1427][25] = func_unknown_121342
	Scope[1][256] = func_unknown_121659
	return Scope[1][256]
}
function func_unknown_121659(a0, a1)
{
	if (Scope[1427][9](a0))
	{
		return a0
	}
	if (Scope[1427][7](a0))
	{
		{"readable": <uninitialized_value}["readable"] = a0
		return Scope[1427][27]({"readable": <uninitialized_value})
	}
	if (Scope[1427][8](a0))
	{
		{"writable": <uninitialized_value}["writable"] = a0
		return Scope[1427][27]({"writable": <uninitialized_value})
	}
	if (Scope[1427][6](a0))
	{
		return Scope[1427][27]({"writable": <false, "readable": <false})
	}
	if (Scope[1427][10](a0))
	{
		{"readable": <uninitialized_value}["readable"] = Scope[1427][17]["fromWeb"](a0)
		return Scope[1427][27]({"readable": <uninitialized_value})
	}
	if (Scope[1427][11](a0))
	{
		{"writable": <uninitialized_value}["writable"] = Scope[1427][18]["fromWeb"](a0)
		return Scope[1427][27]({"writable": <uninitialized_value})
	}
	if (typeof(a0) == "function")
	{
		r8 = Scope[1427]
		Scope[1428][2] = null
		r9 = Scope[1427][26](a0)
		r4 = r9["value"]
		r5 = r9[<undefined]
		Scope[1428][2] = r9["final"]
		r6 = r9["destroy"]
		if (Scope[1427][5](r4))
		{
			{"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = r5
			{"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["final"] = Scope[1428][2]
			{"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = r6
			r11 = r4
			return Scope[1427][20](Scope[1427][25], r11, {"objectMode": <true, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value})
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
			r9 = Scope[1428]
			Scope[1429][2] = null
			Scope[1429][3] = null
			Scope[1429][2] = undefined
			r11 = r7
			r12 = r4
			Scope[1429][3] = Scope[1427][24](r11, r12, func_unknown_122082, func_unknown_122128)
			{"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = r5
			{"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["final"] = func_unknown_122196
			{"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = r6
			ACCU = Scope[1427][25]
			Scope[1429][2] = new Scope[1427][25]({"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value})
			return new Scope[1427][25]({"objectMode": <true, "readable": <false, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value})
		}
		r10 = "Iterable, AsyncIterable or AsyncFunction"
		ACCU = Scope[1427][15]
		r11 = a1
		r12 = r4
		throw new Scope[1427][15](r10, r11, r12)
	}
	if (Scope[1427][22](a0))
	{
		r9 = a0["arrayBuffer"]
		r9 = r9()
		return <closure>(r9)
	}
	if (Scope[1427][5](a0))
	{
		r10 = a0
		return Scope[1427][20](Scope[1427][25], r10, {"objectMode": <true, "writable": <false})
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
	if (Scope[1427][10](r9))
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
		if (Scope[1427][11](r9))
		{
			return Scope[1427][25]["fromWeb"](a0)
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
			ACCU = Scope[1427][7](r9)
			if (Scope[1427][7](r9))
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
			ACCU = Scope[1427][8](r9)
			if (Scope[1427][8](r9))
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
		return Scope[1427][27]({"readable": <uninitialized_value, "writable": <uninitialized_value})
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
		r8 = Scope[1427]
		Scope[1430][2] = null
		Scope[1430][2] = undefined
		r10 = r0
		r11 = a0
		ACCU = Scope[1427][24](r10, r11, func_unknown_122913, func_unknown_122950)
		{"objectMode": <true, "writable": <false, "read": <uninitialized_value}["read"] = func_unknown_123002
		ACCU = Scope[1427][25]
		Scope[1430][2] = new Scope[1427][25]({"objectMode": <true, "writable": <false, "read": <uninitialized_value})
		return new Scope[1427][25]({"objectMode": <true, "writable": <false, "read": <uninitialized_value})
	}
	ACCU = Scope[1427][14]
	r9 = a1
	r11 = a0
	throw new Scope[1427][14](r9, [<undefined, <undefined, <undefined, "Stream", "Iterable", "AsyncIterable", "Function", "{ readable, writable } pair", "Promise"], r11)
}
function func_unknown_123002()
{
	return undefined
}
function func_unknown_122950(a0)
{
	ACCU = Scope[1427][16](Scope[1430][2], a0)
	return undefined
}
function func_unknown_122913(a0)
{
	if (!(a0 == null))
	{
		ACCU = Scope[1430][2][<invalid-map:68737570](a0)
	}
	ACCU = Scope[1430][2][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_122196(a0)
{
	r0 = Scope[1429]
	Scope[1431][2] = a0
	ACCU = Scope[1428][2](func_unknown_122202)
	return undefined
}
function func_unknown_122202()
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
			r3 = await Scope[1429][3]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				ACCU = Scope[1427][2]["nextTick"](Scope[1431][2], null)
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1431]
			ACCU = Scope[1427][2]["nextTick"](Scope[1431][2], Scope[1432][2])
			ACCU = Scope[1431]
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
function func_unknown_122128(a0)
{
	ACCU = Scope[1427][16](Scope[1429][2], a0)
	return undefined
}
function func_unknown_122082(a0)
{
	if (!a0 == null)
	{
		r1 = "nully"
		r2 = <undefined
		ACCU = Scope[1427][15]
		r3 = a0
		throw new Scope[1427][15](r1, r2, r3)
	}
	return undefined
}
function func_unknown_121342(a0)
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
function func_unknown_121219(a0)
{
	return false
}
function func_unknown_121184(a0)
{
	return a0 instanceof Scope[1427][21]
}
function func_unknown_123588(a0)
{
	r0 = Scope[1427]
	Scope[1433][2] = null
	Scope[1433][3] = null
	Scope[1433][4] = null
	Scope[1433][5] = null
	Scope[1433][6] = null
	Scope[1433][7] = null
	Scope[1433][8] = null
	Scope[1433][9] = null
	Scope[1433][10] = null
	Scope[1433][11] = func_unknown_123732
	if (a0["readable"])
	r1 = a0["readable"]
	ACCU = typeof(r1["read"]) == "function"
		&& (!typeof(r1["read"]) == "function")
	{
		r3 = a0["readable"]
		ACCU = Scope[1427][17]["wrap"](r3)
	}
	else
	{
		ACCU = a0["readable"]
	}
	Scope[1433][2] = ACCU
	Scope[1433][3] = a0["writable"]
	//ToBoolean
	Scope[1433][4] = Scope[1427][3](Scope[1433][2])
	//ToBoolean
	Scope[1433][5] = Scope[1427][4](Scope[1433][3])
	Scope[1433][6] = undefined
	Scope[1433][7] = undefined
	Scope[1433][8] = undefined
	Scope[1433][9] = undefined
	Scope[1433][10] = undefined
	ACCU = !(Scope[1433][2] == null)
	if (!(Scope[1433][2] == null))
	{
		ACCU = Scope[1433][2]["readableObjectMode"]
	}
	//ToBoolean
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["readableObjectMode"] = ACCU
	ACCU = !(Scope[1433][3] == null)
	if (!(Scope[1433][3] == null))
	{
		ACCU = Scope[1433][3]["writableObjectMode"]
	}
	//ToBoolean
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["writableObjectMode"] = ACCU
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["readable"] = Scope[1433][4]
	{"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value}["writable"] = Scope[1433][5]
	ACCU = Scope[1427][25]
	Scope[1433][10] = new Scope[1427][25]({"readableObjectMode": <uninitialized_value, "writableObjectMode": <uninitialized_value, "readable": <uninitialized_value, "writable": <uninitialized_value})
	if (Scope[1433][5])
	{
		ACCU = Scope[1427][12](Scope[1433][3], func_unknown_123930)
		Scope[1433][10]["_write"] = func_unknown_123973
		Scope[1433][10]["_final"] = func_unknown_124020
		r3 = "drain"
		ACCU = Scope[1433][3]["on"](r3, func_unknown_124058)
		r3 = "finish"
		ACCU = Scope[1433][3]["on"](r3, func_unknown_124113)
	}
	if (Scope[1433][4])
	{
		ACCU = Scope[1427][12](Scope[1433][2], func_unknown_124155)
		r3 = "readable"
		ACCU = Scope[1433][2]["on"](r3, func_unknown_124205)
		r3 = "end"
		ACCU = Scope[1433][2]["on"](r3, func_unknown_124257)
		Scope[1433][10]["_read"] = func_unknown_124291
		ACCU = func_unknown_124291
	}
	Scope[1433][10]["_destroy"] = func_unknown_124392
	return Scope[1433][10]
}
function func_unknown_124392(a0, a1)
{
	if (!(a0))
	{
		if (!(Scope[1433][9] === null))
		{
			a0 = new Scope[1427][13](Scope[1427][13])
		}
	}
	ACCU = Scope[1433][8]
	Scope[1433][8] = null
	ACCU = Scope[1433][6]
	Scope[1433][6] = null
	ACCU = Scope[1433][7]
	Scope[1433][7] = null
	if (Scope[1433][9] == null)
	{
		ACCU = a1(a0)
	}
	else
	{
		Scope[1433][9] = a1
		ACCU = Scope[1427][16](Scope[1433][3], a0)
		ACCU = Scope[1427][16](Scope[1433][2], a0)
	}
	return undefined
}
function func_unknown_124291()
{
	while (true)
	{
		r0 = Scope[1433][2]["read"]()
		if (Scope[1433][2]["read"]() == null)
		{
			ACCU = Scope[1433][8]
			Scope[1433][8] = Scope[1433][10]["_read"]
			return undefined
		}
		if (Scope[1433][10][<invalid-map:68737570](r0)) continue
		return undefined
	}
}
function func_unknown_124257()
{
	ACCU = Scope[1433][10][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_124205()
{
	if (Scope[1433][8])
	{
		Scope[1433][8] = null
		ACCU = Scope[1433][8]()
	}
	return undefined
}
function func_unknown_124155(a0)
{
	ACCU = Scope[1433][4]
	Scope[1433][4] = false
	if (a0)
	{
		ACCU = Scope[1427][16](Scope[1433][2], a0)
	}
	ACCU = Scope[1433][11](a0)
	return undefined
}
function func_unknown_124113()
{
	if (Scope[1433][7])
	{
		Scope[1433][7] = null
		ACCU = Scope[1433][7]()
	}
	return undefined
}
function func_unknown_124058()
{
	if (Scope[1433][6])
	{
		Scope[1433][6] = null
		ACCU = Scope[1433][6]()
	}
	return undefined
}
function func_unknown_124020(a0)
{
	ACCU = Scope[1433][3]["end"]()
	ACCU = Scope[1433][7]
	Scope[1433][7] = a0
	return undefined
}
function func_unknown_123973(a0, a1, a2)
{
	if (Scope[1433][3][<undefined](a0, a1))
	{
		ACCU = a2()
	}
	else
	{
		ACCU = Scope[1433][6]
		Scope[1433][6] = a2
	}
	return undefined
}
function func_unknown_123930(a0)
{
	ACCU = Scope[1433][5]
	Scope[1433][5] = false
	if (a0)
	{
		ACCU = Scope[1427][16](Scope[1433][2], a0)
	}
	ACCU = Scope[1433][11](a0)
	return undefined
}
function func_unknown_123732(a0)
{
	Scope[1433][9] = null
	if (Scope[1433][9])
	{
		ACCU = Scope[1433][9](a0)
	}
	else
	{
		if (a0)
		{
			ACCU = Scope[1433][10]["destroy"](a0)
		}
	}
	return undefined
}
function func_unknown_123167(a0)
{
	Scope[1434][2] = null
	Scope[1434][3] = null
	Scope[1434][4] = null
	Scope[1434][5] = null
	r1 = Scope[1427][19]()
	Scope[1434][2] = r1["promise"]
	Scope[1434][3] = r1["resolve"]
	Scope[1434][4] = new Scope[1427][23](Scope[1427])
	Scope[1434][5] = Scope[1434][4]["signal"]
	r3 = func_unknown_123255()
	{"signal": <uninitialized_value}["signal"] = Scope[1434][5]
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["value"] = a0(r3, {"signal": <uninitialized_value})
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = func_unknown_123451
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["final"] = func_unknown_123508
	{"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = func_unknown_123555
	return {"value": <uninitialized_value, <undefined: <uninitialized_value, "final": <uninitialized_value, "destroy": <uninitialized_value}
}
