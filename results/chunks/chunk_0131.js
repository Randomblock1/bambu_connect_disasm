function func_unknown_816047(a0, a1)
{
	ACCU = Scope[957][2]["WriteStream"]
	r1 = a0
	r2 = a1
	return new Scope[957][2]["WriteStream"](r1, r2)
}
function func_unknown_816002(a0, a1)
{
	ACCU = Scope[957][2]["ReadStream"]
	r1 = a0
	r2 = a1
	return new Scope[957][2]["ReadStream"](r1, r2)
}
function func_unknown_815878()
{
	r0 = Scope[957]
	Scope[960][2] = this
	ACCU = Scope[957][16](Scope[960][2]["path"], Scope[960][2]["flags"], Scope[960][2]["mode"], func_unknown_815924)
	return undefined
}
function func_unknown_815924(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[960][2]["destroy"]()
		r2 = "error"
		ACCU = Scope[960][2]["emit"](r2, a0)
	}
	else
	{
		Scope[960][2]["fd"] = a1
		r2 = <undefined
		ACCU = Scope[960][2]["emit"](r2, a1)
	}
	return undefined
}
function func_unknown_815760(a0, a1)
{
	r0 = unmapped(a0)
	ACCU = this instanceof Scope[957][14]
	if (this instanceof Scope[957][14])
	{
		ACCU = Scope[957][10]["apply"](this, r0)
		ACCU = this
	}
	else
	{
		r3 = Object[<invalid-map:61657263](Scope[957][14]["prototype"])
		ACCU = Scope[957][14]["apply"](r3, r0)
	}
	return ACCU
}
function func_unknown_815614()
{
	r0 = Scope[957]
	Scope[961][2] = this
	ACCU = Scope[957][16](Scope[961][2]["path"], Scope[961][2]["flags"], Scope[961][2]["mode"], func_unknown_815660)
	return undefined
}
function func_unknown_815660(a0, a1)
{
	if (a0)
	{
		if (Scope[961][2]["autoClose"])
		{
			ACCU = Scope[961][2]["destroy"]()
		}
		r2 = "error"
		ACCU = Scope[961][2]["emit"](r2, a0)
	}
	else
	{
		Scope[961][2]["fd"] = a1
		r2 = <undefined
		ACCU = Scope[961][2]["emit"](r2, a1)
		ACCU = Scope[961][2]["read"]()
	}
	return undefined
}
function func_unknown_815496(a0, a1)
{
	r0 = unmapped(a0)
	ACCU = this instanceof Scope[957][13]
	if (this instanceof Scope[957][13])
	{
		ACCU = Scope[957][9]["apply"](this, r0)
		ACCU = this
	}
	else
	{
		r3 = Object[<invalid-map:61657263](Scope[957][13]["prototype"])
		ACCU = Scope[957][13]["apply"](r3, r0)
	}
	return ACCU
}
function func_unknown_814383(a0, a1, a2)
{
	r0 = Scope[957]
	Scope[962][3] = func_unknown_814568
	if (typeof(a1) == "function")
	{
		a2 = a1
		a1 = null
	}
	ACCU = Scope[957][8][<invalid-map:74736574](process["version"])
	if (Scope[957][8][<invalid-map:74736574](process["version"]))
	{
		ACCU = func_unknown_814464
	}
	else
	{
		ACCU = func_unknown_814506
	}
	Scope[962][2] = ACCU
	r2 = a0
	r3 = a1
	r4 = a2
	return Scope[962][2](r2, r3, r4)
}
function func_unknown_814506(a0, a1, a2, a3)
{
	r4 = a0
	r5 = a1
	r6 = a2
	r7 = a3
	r3 = Scope[962][3](r4, r5, r6, r7)
	r1 = a0
	r2 = a1
	return Scope[957][7](r1, r2, r3)
}
function func_unknown_814464(a0, a1, a2, a3)
{
	r3 = a0
	r4 = a1
	r5 = a2
	r6 = a3
	r2 = Scope[962][3](r3, r4, r5, r6)
	return Scope[957][7](a0, r2)
}
function func_unknown_814568(a0, a1, a2, a3)
{
	r0 = Scope[962]
	Scope[963][5] = a0
	Scope[963][4] = a1
	Scope[963][3] = a2
	Scope[963][2] = a3
	return func_unknown_814593
}
function func_unknown_814593(a0, a1)
{
	if (a0)
	r0 = a0["code"]
		&& (r0 === "EMFILE")
	r0 = a0["code"]
		|| (r0 === "ENFILE")
	{
		[0, 0, 0, 0, 0][0] = Scope[962][2]
		[0, 0, 0][0] = Scope[963][5]
		[0, 0, 0][1] = Scope[963][4]
		[0, 0, 0][2] = Scope[963][3]
		[0, 0, 0, 0, 0][1] = [0, 0, 0]
		[0, 0, 0, 0, 0][2] = a0
		ACCU = Scope[963][2]
		if (!Scope[963][2])
		{
			ACCU = Date[<invalid-map:776f6e]()
		}
		[0, 0, 0, 0, 0][3] = ACCU
		[0, 0, 0, 0, 0][4] = Date[<invalid-map:776f6e]()
		ACCU = Scope[1][1406]([0, 0, 0, 0, 0])
	}
	else
	{
		if (a1)
		{
			if (a1[<invalid-map:74726f73])
			{
				r0 = a1[<invalid-map:74726f73]
				ACCU = r0()
			}
		}
		if (typeof(Scope[963][3]) == "function")
		{
			r2 = this
			r3 = a0
			r4 = a1
			ACCU = Scope[963][3][<invalid-map:6c6c6163](r2, r3, r4)
		}
	}
	return undefined
}
function func_unknown_814082(a0, a1, a2, a3)
{
	r0 = Scope[957]
	Scope[964][2] = func_unknown_814152
	if (typeof(a2) == "function")
	{
		a3 = a2
		a2 = 0
	}
	r2 = a0
	r3 = a1
	r4 = a2
	r5 = a3
	return Scope[964][2](r2, r3, r4, r5)
}
function func_unknown_814152(a0, a1, a2, a3, a4)
{
	r0 = Scope[964]
	Scope[965][6] = a0
	Scope[965][5] = a1
	Scope[965][4] = a2
	Scope[965][3] = a3
	Scope[965][2] = a4
	return Scope[957][6](Scope[965][6], Scope[965][5], Scope[965][4], func_unknown_814187)
}
function func_unknown_814187(a0)
{
	r0 = unmapped(a0)
	if (a0)
	r1 = a0["code"]
		&& (r1 === "EMFILE")
	r1 = a0["code"]
		|| (r1 === "ENFILE")
	{
		[0, 0, 0, 0, 0][0] = Scope[964][2]
		[0, 0, 0, 0][0] = Scope[965][6]
		[0, 0, 0, 0][1] = Scope[965][5]
		[0, 0, 0, 0][2] = Scope[965][4]
		[0, 0, 0, 0][3] = Scope[965][3]
		[0, 0, 0, 0, 0][1] = [0, 0, 0, 0]
		[0, 0, 0, 0, 0][2] = a0
		ACCU = Scope[965][2]
		if (!Scope[965][2])
		{
			ACCU = Date[<invalid-map:776f6e]()
		}
		[0, 0, 0, 0, 0][3] = ACCU
		[0, 0, 0, 0, 0][4] = Date[<invalid-map:776f6e]()
		ACCU = Scope[1][1406]([0, 0, 0, 0, 0])
	}
	else
	{
		if (typeof(Scope[965][3]) == "function")
		{
			ACCU = Scope[965][3]["apply"](this, r0)
		}
	}
	return undefined
}
function func_unknown_813789(a0, a1, a2, a3)
{
	r0 = Scope[957]
	Scope[966][2] = func_unknown_813862
	if (typeof(a2) == "function")
	{
		a3 = a2
		a2 = null
	}
	r2 = a0
	r3 = a1
	r4 = a2
	r5 = a3
	return Scope[966][2](r2, r3, r4, r5)
}
function func_unknown_813862(a0, a1, a2, a3, a4)
{
	r0 = Scope[966]
	Scope[967][6] = a0
	Scope[967][5] = a1
	Scope[967][4] = a2
	Scope[967][3] = a3
	Scope[967][2] = a4
	return Scope[957][5](Scope[967][6], Scope[967][5], Scope[967][4], func_unknown_813897)
}
function func_unknown_813897(a0)
{
	r0 = unmapped(a0)
	if (a0)
	r1 = a0["code"]
		&& (r1 === "EMFILE")
	r1 = a0["code"]
		|| (r1 === "ENFILE")
	{
		[0, 0, 0, 0, 0][0] = Scope[966][2]
		[0, 0, 0, 0][0] = Scope[967][6]
		[0, 0, 0, 0][1] = Scope[967][5]
		[0, 0, 0, 0][2] = Scope[967][4]
		[0, 0, 0, 0][3] = Scope[967][3]
		[0, 0, 0, 0, 0][1] = [0, 0, 0, 0]
		[0, 0, 0, 0, 0][2] = a0
		ACCU = Scope[967][2]
		if (!Scope[967][2])
		{
			ACCU = Date[<invalid-map:776f6e]()
		}
		[0, 0, 0, 0, 0][3] = ACCU
		[0, 0, 0, 0, 0][4] = Date[<invalid-map:776f6e]()
		ACCU = Scope[1][1406]([0, 0, 0, 0, 0])
	}
	else
	{
		if (typeof(Scope[967][3]) == "function")
		{
			ACCU = Scope[967][3]["apply"](this, r0)
		}
	}
	return undefined
}
function func_unknown_813492(a0, a1, a2, a3)
{
	r0 = Scope[957]
	Scope[968][2] = func_unknown_813565
	if (typeof(a2) == "function")
	{
		a3 = a2
		a2 = null
	}
	r2 = a0
	r3 = a1
	r4 = a2
	r5 = a3
	return Scope[968][2](r2, r3, r4, r5)
}
function func_unknown_813565(a0, a1, a2, a3, a4)
{
	r0 = Scope[968]
	Scope[969][6] = a0
	Scope[969][5] = a1
	Scope[969][4] = a2
	Scope[969][3] = a3
	Scope[969][2] = a4
	return Scope[957][4](Scope[969][6], Scope[969][5], Scope[969][4], func_unknown_813600)
}
function func_unknown_813600(a0)
{
	r0 = unmapped(a0)
	if (a0)
	r1 = a0["code"]
		&& (r1 === "EMFILE")
	r1 = a0["code"]
		|| (r1 === "ENFILE")
	{
		[0, 0, 0, 0, 0][0] = Scope[968][2]
		[0, 0, 0, 0][0] = Scope[969][6]
		[0, 0, 0, 0][1] = Scope[969][5]
		[0, 0, 0, 0][2] = Scope[969][4]
		[0, 0, 0, 0][3] = Scope[969][3]
		[0, 0, 0, 0, 0][1] = [0, 0, 0, 0]
		[0, 0, 0, 0, 0][2] = a0
		ACCU = Scope[969][2]
		if (!Scope[969][2])
		{
			ACCU = Date[<invalid-map:776f6e]()
		}
		[0, 0, 0, 0, 0][3] = ACCU
		[0, 0, 0, 0, 0][4] = Date[<invalid-map:776f6e]()
		ACCU = Scope[1][1406]([0, 0, 0, 0, 0])
	}
	else
	{
		if (typeof(Scope[969][3]) == "function")
		{
			ACCU = Scope[969][3]["apply"](this, r0)
		}
	}
	return undefined
}
function func_unknown_813212(a0, a1, a2)
{
	r0 = Scope[957]
	Scope[970][2] = func_unknown_813281
	if (typeof(a1) == "function")
	{
		a2 = a1
		a1 = null
	}
	r2 = a0
	r3 = a1
	r4 = a2
	return Scope[970][2](r2, r3, r4)
}
function func_unknown_813281(a0, a1, a2, a3)
{
	r0 = Scope[970]
	Scope[971][5] = a0
	Scope[971][4] = a1
	Scope[971][3] = a2
	Scope[971][2] = a3
	return Scope[957][3](Scope[971][5], Scope[971][4], func_unknown_813312)
}
function func_unknown_813312(a0)
{
	r0 = unmapped(a0)
	if (a0)
	r1 = a0["code"]
		&& (r1 === "EMFILE")
	r1 = a0["code"]
		|| (r1 === "ENFILE")
	{
		[0, 0, 0, 0, 0][0] = Scope[970][2]
		[0, 0, 0][0] = Scope[971][5]
		[0, 0, 0][1] = Scope[971][4]
		[0, 0, 0][2] = Scope[971][3]
		[0, 0, 0, 0, 0][1] = [0, 0, 0]
		[0, 0, 0, 0, 0][2] = a0
		ACCU = Scope[971][2]
		if (!Scope[971][2])
		{
			ACCU = Date[<invalid-map:776f6e]()
		}
		[0, 0, 0, 0, 0][3] = ACCU
		[0, 0, 0, 0, 0][4] = Date[<invalid-map:776f6e]()
		ACCU = Scope[1][1406]([0, 0, 0, 0, 0])
	}
	else
	{
		if (typeof(Scope[971][3]) == "function")
		{
			ACCU = Scope[971][3]["apply"](this, r0)
		}
	}
	return undefined
}
function func_unknown_812255(a0, a1)
{
	r0 = Scope[1]
	Scope[972][2] = a1
	{"get": <uninitialized_value}["get"] = func_unknown_812301
	r3 = a0
	ACCU = Object["defineProperty"](r3, Scope[1][1401], {"get": <uninitialized_value})
	return undefined
}
function func_unknown_812301()
{
	return Scope[972][2]
}
function func_unknown_812240()
{
	return undefined
}
function func_unknown_811752(a0)
{
	r0 = Scope[1]
	Scope[973][2] = a0
	if (Scope[973][2] == null)
		|| (!typeof(Scope[973][2]) == "object")
	{
		return Scope[973][2]
	}
	if (Scope[973][2] instanceof Object)
	{
		r3 = Scope[1][1396](Scope[973][2])
		ACCU = InternalSetPrototype({}, r3)
		Scope[973][3] = {}
	}
	else
	{
		Scope[973][3] = Object[<invalid-map:61657263](null)
	}
	r2 = Object[<invalid-map:4f746567](Scope[973][2])
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_811928)
	return Scope[973][3]
}
function func_unknown_811928(a0)
{
	r4 = Object["getOwnPropertyDescriptor"](Scope[973][2], a0)
	r3 = a0
	ACCU = Object["defineProperty"](Scope[973][3], r3, r4)
	return undefined
}
function func_unknown_810238(a0)
{
	r0 = Scope[1]
	Scope[974][2] = a0
	Scope[974][3] = func_unknown_810287
	Scope[974][4] = func_unknown_811095
	{"ReadStream": <uninitialized_value, "WriteStream": <uninitialized_value}["ReadStream"] = Scope[974][3]
	{"ReadStream": <uninitialized_value, "WriteStream": <uninitialized_value}["WriteStream"] = Scope[974][4]
	return {"ReadStream": <uninitialized_value, "WriteStream": <uninitialized_value}
}
function func_unknown_811095(a0, a1)
{
	if (!this instanceof Scope[974][4])
	{
		ACCU = Scope[974][4]
		r5 = a0
		r6 = a1
		return new Scope[974][4](r5, r6)
	}
	ACCU = Scope[1][1395][<invalid-map:6c6c6163](this)
	this["path"] = a0
	this["fd"] = null
	this["writable"] = true
	this["flags"] = "w"
	this["encoding"] = "binary"
	this["mode"] = 438
	this["bytesWritten"] = 0
	if (!a1)
	{
	}
	a1 = {}
	r0 = Object["keys"](a1)
	r1 = 0
	r2 = r0["length"]
	while (true)
	{
		if (!r1 < r2) break
		r3 = r0[r1]
		this[r3] = a1[r3]
		r1++
		r1 = r1
	}
	if (!this["start"] == undefined)
	{
		if (!typeof(this["start"]) == "number")
		{
			r5 = "start must be a Number"
			throw TypeError(r5)
		}
		r4 = this["start"]
		if (r4 < 0)
		{
			r5 = "start must be >= zero"
			ACCU = Error
			throw new Error(r5)
		}
		this["pos"] = this["start"]
	}
	this["busy"] = false
	this["_queue"] = []
	if (this["fd"] === null)
	{
		this["_open"] = Scope[974][2][<undefined]
		r5 = this["_queue"]
		r4 = r5[<invalid-map:68737570]
		[0, 0, 0, 0, 0][0] = this["_open"]
		[0, 0, 0, 0, 0][1] = this["path"]
		[0, 0, 0, 0, 0][2] = this["flags"]
		[0, 0, 0, 0, 0][3] = this["mode"]
		[0, 0, 0, 0, 0][4] = undefined
		ACCU = r4([0, 0, 0, 0, 0])
		r4 = this["flush"]
		ACCU = r4()
	}
	return undefined
}
function func_unknown_810287(a0, a1)
{
	r4 = Scope[974]
	if (!this instanceof Scope[974][3])
	{
		ACCU = Scope[974][3]
		r6 = a0
		r7 = a1
		return new Scope[974][3](r6, r7)
	}
	ACCU = Scope[1][1395][<invalid-map:6c6c6163](this)
	Scope[975][2] = this
	this["path"] = a0
	this["fd"] = null
	this["readable"] = true
	this["paused"] = false
	this["flags"] = "r"
	this["mode"] = 438
	this["bufferSize"] = 65536
	if (!a1)
	{
	}
	a1 = {}
	r0 = Object["keys"](a1)
	r1 = 0
	r2 = r0["length"]
	while (true)
	{
		if (!r1 < r2) break
		r3 = r0[r1]
		this[r3] = a1[r3]
		r1++
		r1 = r1
	}
	if (this["encoding"])
	{
		r5 = this["setEncoding"]
		r7 = this["encoding"]
		ACCU = r5(r7)
	}
	if (!this["start"] == undefined)
	{
		if (!typeof(this["start"]) == "number")
		{
			r6 = "start must be a Number"
			throw TypeError(r6)
		}
		if (this["end"] == undefined)
		{
			this["end"] = inf
		}
		else
		{
			if (!typeof(this["end"]) == "number")
			{
				r6 = "end must be a Number"
				throw TypeError(r6)
			}
		}
		r5 = this["start"]
		if (r5 > this["end"])
		{
			r6 = "start must be <= end"
			ACCU = Error
			throw new Error(r6)
		}
		this["pos"] = this["start"]
	}
	if (!this["fd"] == null)
	{
		ACCU = process["nextTick"](func_unknown_810930)
		return undefined
	}
	r7 = this["path"]
	r8 = this["flags"]
	r9 = this["mode"]
	ACCU = Scope[974][2][<undefined](r7, r8, r9, func_unknown_810998)
	return undefined
}
function func_unknown_810998(a0, a1)
{
	if (a0)
	{
		r2 = "error"
		ACCU = Scope[975][2]["emit"](r2, a0)
		Scope[975][2]["readable"] = false
		return undefined
	}
	Scope[975][2]["fd"] = a1
	r2 = <undefined
	ACCU = Scope[975][2]["emit"](r2, a1)
	ACCU = Scope[975][2]["_read"]()
	return undefined
}
function func_unknown_810930()
{
	ACCU = Scope[975][2]["_read"]()
	return undefined
}
function func_unknown_806782(a0)
{
	r8 = Scope[1]
	Scope[976][2] = a0
	Scope[976][3] = func_unknown_810070
	r11 = "O_SYMLINK"
	if (Scope[1][1390][<invalid-map:4f736168](r11))
	{
		r11 = /^v0\.6\.[0-2]|^v0\.5\./
		if (process["version"][<invalid-map:6374616d](r11))
		{
			ACCU = func_unknown_808452(Scope[976][2])
		}
	}
	if (!Scope[976][2]["lutimes"])
	{
		ACCU = func_unknown_808806(Scope[976][2])
	}
	Scope[976][2]["chown"] = func_unknown_809488(Scope[976][2]["chown"])
	Scope[976][2]["fchown"] = func_unknown_809488(Scope[976][2]["fchown"])
	Scope[976][2]["lchown"] = func_unknown_809488(Scope[976][2]["lchown"])
	Scope[976][2]["chmod"] = func_unknown_809280(Scope[976][2]["chmod"])
	Scope[976][2]["fchmod"] = func_unknown_809280(Scope[976][2]["fchmod"])
	Scope[976][2]["lchmod"] = func_unknown_809280(Scope[976][2]["lchmod"])
	Scope[976][2]["chownSync"] = func_unknown_809609(Scope[976][2]["chownSync"])
	Scope[976][2]["fchownSync"] = func_unknown_809609(Scope[976][2]["fchownSync"])
	Scope[976][2]["lchownSync"] = func_unknown_809609(Scope[976][2]["lchownSync"])
	Scope[976][2]["chmodSync"] = func_unknown_809397(Scope[976][2]["chmodSync"])
	Scope[976][2]["fchmodSync"] = func_unknown_809397(Scope[976][2]["fchmodSync"])
	Scope[976][2]["lchmodSync"] = func_unknown_809397(Scope[976][2]["lchmodSync"])
	Scope[976][2]["stat"] = func_unknown_809704(Scope[976][2]["stat"])
	Scope[976][2]["fstat"] = func_unknown_809704(Scope[976][2]["fstat"])
	Scope[976][2]["lstat"] = func_unknown_809704(Scope[976][2]["lstat"])
	Scope[976][2]["statSync"] = func_unknown_809925(Scope[976][2]["statSync"])
	Scope[976][2]["fstatSync"] = func_unknown_809925(Scope[976][2]["fstatSync"])
	Scope[976][2]["lstatSync"] = func_unknown_809925(Scope[976][2]["lstatSync"])
	if (Scope[976][2]["chmod"])
	{
		if (!(Scope[976][2]["lchmod"]))
		{
			Scope[976][2]["lchmod"] = func_unknown_807352
			Scope[976][2]["lchmodSync"] = func_unknown_807405
			ACCU = func_unknown_807405
		}
	}
	if (Scope[976][2]["chown"])
	{
		if (!(Scope[976][2]["lchown"]))
		{
			Scope[976][2]["lchown"] = func_unknown_807449
			Scope[976][2]["lchownSync"] = func_unknown_807504
			ACCU = func_unknown_807504
		}
	}
	if (Scope[1][1393] === "win32")
	{
		ACCU = typeof(Scope[976][2]["rename"]) == "function"
		if (!typeof(Scope[976][2]["rename"]) == "function")
		{
			ACCU = Scope[976][2]["rename"]
		}
		else
		{
			ACCU = func_unknown_807579(Scope[976][2]["rename"])
		}
		r10 = ACCU
		Scope[976][2]["rename"] = ACCU
		ACCU = r10
	}
	ACCU = typeof(Scope[976][2]["read"]) == "function"
	if (!typeof(Scope[976][2]["read"]) == "function")
	{
		ACCU = Scope[976][2]["read"]
	}
	else
	{
		ACCU = func_unknown_807960(Scope[976][2]["read"])
	}
	Scope[976][2]["read"] = ACCU
	ACCU = typeof(Scope[976][2]["readSync"]) == "function"
	if (!typeof(Scope[976][2]["readSync"]) == "function")
	{
		ACCU = Scope[976][2]["readSync"]
	}
	else
	{
		ACCU = func_unknown_808293(Scope[976][2]["readSync"])
	}
	Scope[976][2]["readSync"] = ACCU
	return undefined
}
function func_unknown_808293(a0)
{
	r0 = Scope[976]
	Scope[977][2] = a0
	return func_unknown_808312
}
function func_unknown_808312(a0, a1, a2, a3, a4)
{
	ACCU = 0
	r0 = 0
	while (true)
	{
		r1 = <context>
		try
		{
			r5 = a0
			r6 = a1
			r7 = a2
			r8 = a3
			r9 = a4
			ACCU = Scope[977][2][<invalid-map:6c6c6163](Scope[976][2], r5, r6, r7, r8, r9)
			return Scope[977][2][<invalid-map:6c6c6163](Scope[976][2], r5, r6, r7, r8, r9)
		}
		catch {}
		r2 = ACCU
		ACCU = null
		r2 = Scope[977]
		if (Scope[978][2]["code"] === "EAGAIN")
		{
			if (r0 < 10)
			{
				r0++
				r0 = r0
				ACCU = Scope[977]
				continue
			}
		}
		throw Scope[978][2]
	}
}
function func_unknown_807960(a0)
{
	r1 = Scope[976]
	Scope[979][2] = a0
	if (Object["setPrototypeOf"])
	{
		ACCU = Object["setPrototypeOf"](func_unknown_807974, Scope[979][2])
	}
	return func_unknown_807974
}
function func_unknown_807974(a0, a1, a2, a3, a4, a5)
{
	r0 = Scope[979]
	Scope[980][7] = a0
	Scope[980][6] = a1
	Scope[980][5] = a2
	Scope[980][4] = a3
	Scope[980][3] = a4
	Scope[980][2] = a5
	if (Scope[980][2])
	{
		if (typeof(Scope[980][2]) == "function")
		{
			Scope[980][9] = 0
			Scope[980][8] = func_unknown_808040
		}
	}
	return Scope[979][2][<invalid-map:6c6c6163](Scope[976][2], Scope[980][7], Scope[980][6], Scope[980][5], Scope[980][4], Scope[980][3], Scope[980][8])
}
function func_unknown_808040(a0, a1, a2)
{
	r0 = unmapped(a0)
	if (a0)
	{
		r1 = a0["code"]
		if (r1 === "EAGAIN")
		{
			if (Scope[980][9] < 10)
			{
				Scope[980][9]++
				Scope[980][9] = Scope[980][9]
				return Scope[979][2][<invalid-map:6c6c6163](Scope[976][2], Scope[980][7], Scope[980][6], Scope[980][5], Scope[980][4], Scope[980][3], Scope[980][8])
			}
		}
	}
	ACCU = Scope[980][2]["apply"](this, r0)
	return undefined
}
function func_unknown_807579(a0)
{
	r1 = Scope[976]
	Scope[981][2] = a0
	if (Object["setPrototypeOf"])
	{
		ACCU = Object["setPrototypeOf"](func_unknown_807593, Scope[981][2])
	}
	return func_unknown_807593
}
function func_unknown_807593(a0, a1, a2)
{
	r0 = Scope[981]
	Scope[982][4] = a0
	Scope[982][3] = a1
	Scope[982][2] = a2
	Scope[982][5] = Date[<invalid-map:776f6e]()
	Scope[982][6] = 0
	ACCU = Scope[981][2](Scope[982][4], Scope[982][3], func_unknown_807638)
	return undefined
}
function func_unknown_807638(a0)
{
	r0 = Scope[982]
	Scope[983][2] = a0
	Scope[983][3] = <closure>
	if (Scope[983][2])
	{
		if (Scope[983][2]["code"] === "EACCES")
			|| (Scope[983][2]["code"] === "EPERM")
			|| (Scope[983][2]["code"] === "EBUSY")
		{
			r1 = Date[<invalid-map:776f6e]()
			r1 = (r1 - Scope[982][5])
			if (r1 < 60000)
			{
				ACCU = <undefined(func_unknown_807742, Scope[982][6])
				if (Scope[982][6] < 100)
				{
					Scope[982][6] = (Scope[982][6] + 10)
				}
				return undefined
			}
		}
	}
	if (Scope[982][2])
	{
		ACCU = Scope[982][2](Scope[983][2])
	}
	return undefined
}
function func_unknown_807742()
{
	ACCU = Scope[976][2]["stat"](Scope[982][3], func_unknown_807762)
	return undefined
}
function func_unknown_807762(a0, a1)
{
	if (a0)
	r0 = a0["code"]
		&& (r0 === "ENOENT")
	{
		ACCU = Scope[981][2](Scope[982][4], Scope[982][3], Scope[983][3])
	}
	else
	{
		ACCU = Scope[982][2](Scope[983][2])
	}
	return undefined
}
function func_unknown_807504()
{
	return undefined
}
function func_unknown_807449(a0, a1, a2, a3)
{
	if (a3)
	{
		ACCU = process["nextTick"](a3)
	}
	return undefined
}
function func_unknown_807405()
{
	return undefined
}
function func_unknown_807352(a0, a1, a2)
{
	if (a2)
	{
		ACCU = process["nextTick"](a2)
	}
	return undefined
}
function func_unknown_810070(a0)
{
	if (!a0)
	r1 = a0["code"]
		|| (r1 === "ENOSYS")
	{
		return true
	}
	ACCU = !(process["getuid"])
	if (!!(process["getuid"]))
	{
		r1 = process["getuid"]()
		ACCU = !(r1 === 0)
	}
	r0 = ACCU
	if (ACCU)
	{
		r1 = a0["code"]
		ACCU = r1 === "EINVAL"
		if (!r1 === "EINVAL")
		{
			r1 = a0["code"]
			ACCU = r1 === "EPERM"
		}
	}
	//ToBoolean
	return ACCU
}
function func_unknown_809925(a0)
{
	r0 = Scope[976]
	Scope[984][2] = a0
	ACCU = Scope[984][2]
	if (Scope[984][2])
	{
		ACCU = func_unknown_809947
	}
	return ACCU
}
function func_unknown_809947(a0, a1)
{
	ACCU = a1
	if (a1)
	{
		r4 = a0
		r5 = a1
		ACCU = Scope[984][2][<invalid-map:6c6c6163](Scope[976][2], r4, r5)
	}
	else
	{
		ACCU = Scope[984][2][<invalid-map:6c6c6163](Scope[976][2], a0)
	}
	r0 = ACCU
	if (ACCU)
	{
		r1 = r0["uid"]
		if (r1 < 0)
		{
			r2 = r0["uid"]
			r3 = (r2 + 4294967296.0)
			r0["uid"] = (r2 + 4294967296.0)
			ACCU = r3
		}
		r1 = r0["gid"]
		if (r1 < 0)
		{
			r2 = r0["gid"]
			r3 = (r2 + 4294967296.0)
			r0["gid"] = (r2 + 4294967296.0)
			ACCU = r3
		}
	}
	return r0
}
function func_unknown_809704(a0)
{
	r0 = Scope[976]
	Scope[985][2] = a0
	ACCU = Scope[985][2]
	if (Scope[985][2])
	{
		ACCU = func_unknown_809726
	}
	return ACCU
}
function func_unknown_809726(a0, a1, a2)
{
	r1 = Scope[985]
	Scope[986][2] = a2
	if (typeof(a1) == "function")
	{
		Scope[986][2] = a1
		a1 = null
	}
	ACCU = a1
	if (a1)
	{
		r5 = a0
		r6 = a1
		ACCU = Scope[985][2][<invalid-map:6c6c6163](Scope[976][2], r5, r6, func_unknown_809779)
	}
	else
	{
		r5 = a0
		ACCU = Scope[985][2][<invalid-map:6c6c6163](Scope[976][2], r5, func_unknown_809779)
	}
	return ACCU
}
function func_unknown_809779(a0, a1)
{
	r0 = unmapped(a0)
	if (a1)
	{
		r1 = a1["uid"]
		if (r1 < 0)
		{
			r2 = a1["uid"]
			r3 = (r2 + 4294967296.0)
			a1["uid"] = (r2 + 4294967296.0)
			ACCU = r3
		}
		r1 = a1["gid"]
		if (r1 < 0)
		{
			r2 = a1["gid"]
			r3 = (r2 + 4294967296.0)
			a1["gid"] = (r2 + 4294967296.0)
			ACCU = r3
		}
	}
	if (Scope[986][2])
	{
		ACCU = Scope[986][2]["apply"](this, r0)
	}
	return undefined
}
function func_unknown_809609(a0)
{
	r0 = Scope[976]
	Scope[987][2] = a0
	ACCU = Scope[987][2]
	if (Scope[987][2])
	{
		ACCU = func_unknown_809631
	}
	return ACCU
}
function func_unknown_809631(a0, a1, a2)
{
	r0 = <context>
	try
	{
		r4 = a0
		r5 = a1
		r6 = a2
		return Scope[987][2][<invalid-map:6c6c6163](Scope[976][2], r4, r5, r6)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[987]
	if (!Scope[976][3](Scope[988][2]))
	{
		throw Scope[988][2]
	}
	ACCU = Scope[987]
	return undefined
}
function func_unknown_809488(a0)
{
	r0 = Scope[976]
	Scope[989][2] = a0
	ACCU = Scope[989][2]
	if (Scope[989][2])
	{
		ACCU = func_unknown_809510
	}
	return ACCU
}
function func_unknown_809510(a0, a1, a2, a3)
{
	r0 = Scope[989]
	Scope[990][2] = a3
	r4 = a0
	r5 = a1
	r6 = a2
	return Scope[989][2][<invalid-map:6c6c6163](Scope[976][2], r4, r5, r6, func_unknown_809550)
}
function func_unknown_809550(a0)
{
	r0 = unmapped(a0)
	if (Scope[976][3](a0))
	{
		a0 = null
	}
	if (Scope[990][2])
	{
		ACCU = Scope[990][2]["apply"](this, r0)
	}
	return undefined
}
function func_unknown_809397(a0)
{
	r0 = Scope[976]
	Scope[991][2] = a0
	ACCU = Scope[991][2]
	if (Scope[991][2])
	{
		ACCU = func_unknown_809419
	}
	return ACCU
}
function func_unknown_809419(a0, a1)
{
	r0 = <context>
	try
	{
		r4 = a0
		r5 = a1
		return Scope[991][2][<invalid-map:6c6c6163](Scope[976][2], r4, r5)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[991]
	if (!Scope[976][3](Scope[992][2]))
	{
		throw Scope[992][2]
	}
	ACCU = Scope[991]
	return undefined
}
function func_unknown_809280(a0)
{
	r0 = Scope[976]
	Scope[993][2] = a0
	ACCU = Scope[993][2]
	if (Scope[993][2])
	{
		ACCU = func_unknown_809302
	}
	return ACCU
}
function func_unknown_809302(a0, a1, a2)
{
	r0 = Scope[993]
	Scope[994][2] = a2
	r4 = a0
	r5 = a1
	return Scope[993][2][<invalid-map:6c6c6163](Scope[976][2], r4, r5, func_unknown_809338)
}
function func_unknown_809338(a0)
{
	r0 = unmapped(a0)
	if (Scope[976][3](a0))
	{
		a0 = null
	}
	if (Scope[994][2])
	{
		ACCU = Scope[994][2]["apply"](this, r0)
	}
	return undefined
}
function func_unknown_808806(a0)
{
	r0 = Scope[976]
	Scope[995][2] = a0
	r3 = "O_SYMLINK"
	if (Scope[1][1390][<invalid-map:4f736168](r3))
		&& (Scope[995][2]["futimes"])
	{
		Scope[995][2]["lutimes"] = func_unknown_808871
		Scope[995][2]["lutimesSync"] = func_unknown_809028
		ACCU = func_unknown_809028
	}
	else
	{
		if (Scope[995][2]["futimes"])
		{
			Scope[995][2]["lutimes"] = func_unknown_809208
			Scope[995][2]["lutimesSync"] = func_unknown_809264
			ACCU = func_unknown_809264
		}
	}
	return undefined
}
function func_unknown_809264()
{
	return undefined
}
function func_unknown_809208(a0, a1, a2, a3)
{
	if (a3)
	{
		ACCU = process["nextTick"](a3)
	}
	return undefined
}
function func_unknown_809028(a0, a1, a2)
{
	r4 = Scope[995][2]
	r3 = Scope[995][2]["openSync"]
	r0 = Scope[995][2]["openSync"](a0, Scope[1][1390]["O_SYMLINK"])
	r2 = true
	ACCU = null
	r5 = null
	r6 = <context>
	try
	{
		r9 = r0
		r10 = a1
		r11 = a2
		r1 = Scope[995][2]["futimesSync"](r9, r10, r11)
		r2 = false
		ACCU = -1
		r4 = -1
		r3 = -1
	}
	catch
	{
		r4 = ACCU
		r3 = 0
		r5 = null
	}
	if (r2)
	{
		try
		{
			ACCU = Scope[995][2]["closeSync"](r0)
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
	}
	else
	{
		ACCU = Scope[995][2]["closeSync"](r0)
	}
	if (r3 === 0)
	{
		ACCU = r5
		throw r4
	}
	return r1
}
function func_unknown_808871(a0, a1, a2, a3)
{
	r0 = Scope[995]
	Scope[996][4] = a1
	Scope[996][3] = a2
	Scope[996][2] = a3
	r3 = a0
	ACCU = Scope[995][2][<undefined](r3, Scope[1][1390]["O_SYMLINK"], func_unknown_808911)
	return undefined
}
function func_unknown_808911(a0, a1)
{
	r0 = Scope[996]
	Scope[997][2] = a1
	if (a0)
	{
		if (Scope[996][2])
		{
			ACCU = Scope[996][2](a0)
		}
		return undefined
	}
	ACCU = Scope[995][2]["futimes"](Scope[997][2], Scope[996][4], Scope[996][3], func_unknown_808962)
	return undefined
}
function func_unknown_808962(a0)
{
	r0 = Scope[997]
	Scope[998][2] = a0
	ACCU = Scope[995][2][<undefined](Scope[997][2], func_unknown_808984)
	return undefined
}
function func_unknown_808984(a0)
{
	if (Scope[996][2])
	{
		ACCU = Scope[998][2]
		if (!Scope[998][2])
		{
			ACCU = a0
		}
		r1 = ACCU
		ACCU = Scope[996][2](r1)
	}
	return undefined
}
function func_unknown_808452(a0)
{
	r0 = Scope[976]
	Scope[999][2] = a0
	Scope[999][2]["lchmod"] = func_unknown_808473
	Scope[999][2]["lchmodSync"] = func_unknown_808638
	return undefined
}
function func_unknown_808638(a0, a1)
{
	r4 = Scope[999][2]
	r3 = Scope[999][2]["openSync"]
	r5 = a0
	r7 = a1
	r0 = Scope[999][2]["openSync"](r5, (Scope[1][1390]["O_WRONLY"] | Scope[1][1390]["O_SYMLINK"]), r7)
	r1 = true
	ACCU = null
	r5 = null
	r6 = <context>
	try
	{
		r2 = Scope[999][2]["fchmodSync"](r0, a1)
		r1 = false
		ACCU = -1
		r4 = -1
		r3 = -1
	}
	catch
	{
		r4 = ACCU
		r3 = 0
		r5 = null
	}
	if (r1)
	{
		try
		{
			ACCU = Scope[999][2]["closeSync"](r0)
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
	}
	else
	{
		ACCU = Scope[999][2]["closeSync"](r0)
	}
	if (r3 === 0)
	{
		ACCU = r5
		throw r4
	}
	return r2
}
function func_unknown_808473(a0, a1, a2)
{
	r0 = Scope[999]
	Scope[1000][3] = a1
	Scope[1000][2] = a2
	r3 = a0
	ACCU = Scope[999][2][<undefined](r3, (Scope[1][1390]["O_WRONLY"] | Scope[1][1390]["O_SYMLINK"]), Scope[1000][3], func_unknown_808525)
	return undefined
}
function func_unknown_808525(a0, a1)
{
	r0 = Scope[1000]
	Scope[1001][2] = a1
	if (a0)
	{
		if (Scope[1000][2])
		{
			ACCU = Scope[1000][2](a0)
		}
		return undefined
	}
	ACCU = Scope[999][2]["fchmod"](Scope[1001][2], Scope[1000][3], func_unknown_808573)
	return undefined
}
function func_unknown_808573(a0)
{
	r0 = Scope[1001]
	Scope[1002][2] = a0
	ACCU = Scope[999][2][<undefined](Scope[1001][2], func_unknown_808595)
	return undefined
}
function func_unknown_808595(a0)
{
	if (Scope[1000][2])
	{
		ACCU = Scope[1002][2]
		if (!Scope[1002][2])
		{
			ACCU = a0
		}
		r1 = ACCU
		ACCU = Scope[1000][2](r1)
	}
	return undefined
}
function func_unknown_802653(a0)
{
	r1 = Scope[1]
	Scope[1003][2] = null
	Scope[1003][3] = null
	Scope[1003][2] = null
	r5 = {}
	r0 = Scope[1][1383]["parser"](true, r5)
	Scope[1003][3] = []
	r0["onopentag"] = func_unknown_802717
	r0["onclosetag"] = func_unknown_802890
	r0["ontext"] = func_unknown_802913
	r0["oncdata"] = func_unknown_802964
	r0[<undefined] = func_unknown_803024
	r2 = r0[<undefined]
	ACCU = r2(a0)
	return Scope[1003][2]
}
function func_unknown_803024(a0)
{
	throw a0
}
function func_unknown_802964(a0)
{
	Scope[1003][3][(Scope[1003][3]["length"] - 1)]["value"] = a0
	Scope[1003][3][(Scope[1003][3]["length"] - 1)]["isCData"] = true
	return undefined
}
function func_unknown_802913(a0)
{
	if (Scope[1003][3]["length"] > 0)
	{
		Scope[1003][3][(Scope[1003][3]["length"] - 1)]["value"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_802890()
{
	ACCU = Scope[1003][3][<invalid-map:706f70]()
	return undefined
}
function func_unknown_802717(a0)
{
	r3 = a0["name"]
	ACCU = Scope[1][1385]
	r0 = new Scope[1][1385](r3)
	r0["attributes"] = a0["attributes"]
	if (Scope[1003][2] == null)
	{
		Scope[1003][2] = r0
	}
	else
	{
		if (Scope[1003][3][(Scope[1003][3]["length"] - 1)]["elements"] == null)
		{
			r3 = []
			Scope[1003][3][(Scope[1003][3]["length"] - 1)]["elements"] = []
			ACCU = r3
		}
		ACCU = Scope[1003][3][(Scope[1003][3]["length"] - 1)]["elements"][<invalid-map:68737570](r0)
	}
	ACCU = Scope[1003][3][<invalid-map:68737570](r0)
	return undefined
}
function func_unknown_802542(a0, a1, a2)
{
	r0 = a0["name"]
	ACCU = r0 === a1
	if (!r0 === a1)
	{
		ACCU = a2 === true
		if (a2 === true)
		{
			r1 = r0["length"]
			if (r1 === a1["length"])
			{
				r1 = r0[<invalid-map:6f4c6f74]
				r1 = r1()
				r2 = a1[<invalid-map:6f4c6f74]
				ACCU = r1 === r2()
			}
		}
	}
	return ACCU
}
function func_unknown_802509(a0)
{
	return Scope[1][1386][<invalid-map:74736574](a0)
}
function func_unknown_781438(a0)
{
	return (((((((((((((((((((Scope[1][1376][a0[0]] + Scope[1][1376][a0[1]]) + Scope[1][1376][a0[2]]) + Scope[1][1376][a0[3]]) + "-") + Scope[1][1376][a0[4]]) + Scope[1][1376][a0[5]]) + "-") + Scope[1][1376][a0[6]]) + Scope[1][1376][a0[7]]) + "-") + Scope[1][1376][a0[8]]) + Scope[1][1376][a0[9]]) + "-") + Scope[1][1376][a0[10]]) + Scope[1][1376][a0[11]]) + Scope[1][1376][a0[12]]) + Scope[1][1376][a0[13]]) + Scope[1][1376][a0[14]]) + Scope[1][1376][a0[15]])
}
function func_unknown_780901(a0, a1, a2, a3, a4)
{
	r0 = a0
	r1 = a1
	r2 = a2
	r3 = a3
	ACCU = a4
	if (a4 == undefined)
	{
		ACCU = Scope[1][1379]["ASCII"]
	}
	else
	{
		ACCU = a4
	}
	r4 = ACCU
	r5 = Scope[1][1372]["createHash"](r1)
	if (!typeof(r0) == "string")
	{
		if (!Buffer["isBuffer"](r0))
		{
			r10 = "ERR_INVALID_UUID_NAME"
			throw Scope[1][1373]["newError"](Scope[1][1374], r10)
		}
	}
	r8 = r5["update"]
	ACCU = r8(r3)
	r8 = r5["update"]
	ACCU = r8(r0)
	r8 = r5["digest"]
	r6 = r8()
	r7 = undefined
	r8 = r4
	switch ()
	case r4 === Scope[1][1379]["BINARY"]:
	{
		r10 = (r6[6] & 15)
		r6[6] = (r10 | r2)
		r6[8] = ((r6[8] & 63) | 128)
		r7 = r6
		ACCU = r7
		break
	}
	case r8 === Scope[1][1379]["OBJECT"]:
	{
		r10 = (r6[6] & 15)
		r6[6] = (r10 | r2)
		r6[8] = ((r6[8] & 63) | 128)
		ACCU = Scope[1][1377]
		r7 = new Scope[1][1377](r6)
		break
	}
	default:
	{
		r10 = (r6[6] & 15)
		r7 = (((((((((((((((((((Scope[1][1376][r6[0]] + Scope[1][1376][r6[1]]) + Scope[1][1376][r6[2]]) + Scope[1][1376][r6[3]]) + "-") + Scope[1][1376][r6[4]]) + Scope[1][1376][r6[5]]) + "-") + Scope[1][1376][(r10 | r2)]) + Scope[1][1376][r6[7]]) + "-") + Scope[1][1376][((r6[8] & 63) | 128)]) + Scope[1][1376][r6[9]]) + "-") + Scope[1][1376][r6[10]]) + Scope[1][1376][r6[11]]) + Scope[1][1376][r6[12]]) + Scope[1][1376][r6[13]]) + Scope[1][1376][r6[14]]) + Scope[1][1376][r6[15]])
	}
	return r7
}
