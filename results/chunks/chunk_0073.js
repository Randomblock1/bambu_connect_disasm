function func_unknown_367033()
{
	r1 = this["ss"]
	r0 = r1["size"]
	r0 = r0()
	ACCU = r0 === 0
	if (r0 === 0)
	{
		ACCU = null
	}
	else
	{
		r1 = this["ss"]
		r0 = r1["front"]
		r0 = r0()
		ACCU = r0["low"]
	}
	return ACCU
}
function func_unknown_366769(a0)
{
	r0 = this["low"]
	if (r0 < a0["low"])
	r0 = this["high"]
	ACCU = r0 < a0["low"]
		&& (r0 < a0["low"])
	{
		ACCU = -1
	}
	else
	{
		r0 = a0["low"]
		if (r0 < this["low"])
		r0 = a0["high"]
		ACCU = r0 < this["low"]
			&& (r0 < this["low"])
		{
			ACCU = 1
		}
		else
		{
			ACCU = 0
		}
	}
	return ACCU
}
function func_unknown_366691(a0)
{
	r0 = this["low"]
	ACCU = r0 === a0["low"]
	if (r0 === a0["low"])
	{
		r0 = this["high"]
		ACCU = r0 === a0["high"]
	}
	return ACCU
}
function func_unknown_358361(a0)
{
	r1 = Scope[1]
	Scope[416][2] = a0
	ACCU = Scope[1][539](func_unknown_358383, Scope[416][2])
	func_unknown_358383["prototype"]["begin"] = func_unknown_358525
	func_unknown_358383["prototype"]["end"] = func_unknown_358587
	func_unknown_358383["prototype"]["rBegin"] = func_unknown_358652
	func_unknown_358383["prototype"]["rEnd"] = func_unknown_358717
	func_unknown_358383["prototype"]["front"] = func_unknown_358783
	func_unknown_358383["prototype"]["back"] = func_unknown_358852
	func_unknown_358383["prototype"]["setElement"] = func_unknown_358927
	func_unknown_358383["prototype"]["getElementByKey"] = func_unknown_358993
	func_unknown_358383["prototype"]["getElementByPos"] = func_unknown_359160
	func_unknown_358383["prototype"][<invalid-map:646e6966] = func_unknown_359274
	func_unknown_358383["prototype"][<invalid-map:45726f66] = func_unknown_359356
	func_unknown_358383["prototype"][Symbol[<invalid-map:72657469]] = func_unknown_359459
	return func_unknown_358383
}
function func_unknown_359459()
{
	r0 = func_unknown_359477["bind"](this)
	return r0()
}
function func_unknown_359477()
{
	r0 = Scope[416]
	return Scope[1][540](this, func_unknown_359509)
}
function func_unknown_359509(a0)
{
	r0 = a0["label"]
	CASE_2 = r0 === 2
	CASE_3 = r0 === 3
	switch ()
	case r0 === 0:
	{
		Scope[417][2] = this["H"]
		a0["label"] = 1
	}
	case r0 === 1:
	{
		ACCU = Scope[417][2] === this["h"]
		if (Scope[417][2] === this["h"])
		{
			ACCU = [3, 3]
		}
		else
		{
			[0, 0][0] = Scope[417][2]["u"]
			[0, 0][1] = Scope[417][2]["p"]
			[4, 0][1] = [0, 0]
			ACCU = [4, 0]
		}
		return ACCU
	}
	case CASE_2:
	{
		r0 = a0["sent"]
		ACCU = r0()
		Scope[417][2] = Scope[417][2]["m"]
		return [3, 1]
	}
	case CASE_3:
	{
		return [2]
	}
	default:
	{}
	return undefined
}
function func_unknown_359356(a0)
{
	r0 = 0
	r1 = this["H"]
	while (true)
	{
		if (r1 === this["h"]) break
		[0, 0][0] = r1["u"]
		[0, 0][1] = r1["p"]
		r4 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		r5 = this
		ACCU = a0([0, 0], r4, r5)
		r1 = r1["m"]
	}
	return undefined
}
function func_unknown_359274(a0, a1)
{
	r1 = this["g"]
	r0 = r1(a0, a1)
	r3 = this["h"]
	ACCU = Scope[1][541]
	r2 = r0
	r4 = this
	return new Scope[1][541](r2, r3, r4)
}
function func_unknown_359160(a0)
{
	if (a0 < 0)
		|| (a0 > (this["M"] - 1))
	{
		throw new RangeError(r0)
	}
	r0 = this["H"]
	while (true)
	{
		r1 = Number(a0)
		Number(a0)--
		a0 = Number(a0)
		if (!r1) break
		r0 = r0["m"]
	}
	[0, 0][0] = r0["u"]
	[0, 0][1] = r0["p"]
	return [0, 0]
}
function func_unknown_358993(a0, a1)
{
	if (a1 === undefined)
	{
		a1 = Scope[1][534](a0)
	}
	if (a1)
	{
		ACCU = a0[this["HASH_TAG"]]
		r0 = a0[this["HASH_TAG"]]
		if (!a0[this["HASH_TAG"]] == undefined)
		{
			r2 = this["_"]
			r2 = r2[r0]
			ACCU = r2["p"]
		}
		else
		{
			ACCU = undefined
		}
		return ACCU
	}
	r2 = this["I"]
	ACCU = r2[a0]
	r1 = r2[a0]
	if (r2[a0])
	{
		ACCU = r1["p"]
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_358927(a0, a1, a2)
{
	r0 = this["v"]
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	return r0(r2, r3, r4)
}
function func_unknown_358852()
{
	r0 = this["M"]
	if (!r0 === 0)
	{
		r2 = this["l"]
		[0, 0][0] = r2["u"]
		r2 = this["l"]
		[0, 0][1] = r2["p"]
		return [0, 0]
	}
	return undefined
}
function func_unknown_358783()
{
	r0 = this["M"]
	if (!r0 === 0)
	{
		r2 = this["H"]
		[0, 0][0] = r2["u"]
		r2 = this["H"]
		[0, 0][1] = r2["p"]
		return [0, 0]
	}
	return undefined
}
function func_unknown_358717()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][541]
	r3 = this
	return new Scope[1][541](r1, r2, r3, 1)
}
function func_unknown_358652()
{
	r1 = this["l"]
	r2 = this["h"]
	ACCU = Scope[1][541]
	r3 = this
	return new Scope[1][541](r1, r2, r3, 1)
}
function func_unknown_358587()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][541]
	r3 = this
	return new Scope[1][541](r1, r2, r3)
}
function func_unknown_358525()
{
	r1 = this["H"]
	r2 = this["h"]
	ACCU = Scope[1][541]
	r3 = this
	return new Scope[1][541](r1, r2, r3)
}
function func_unknown_358383(a0)
{
	r1 = Scope[416]
	if (a0 === undefined)
	{
		a0 = []
	}
	ACCU = Scope[416][2][<invalid-map:6c6c6163](this)
	if (!Scope[416][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	Scope[418][2] = ACCU
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_358460)
	return r0
}
function func_unknown_358460(a0)
{
	r2 = a0[0]
	r3 = a0[1]
	ACCU = Scope[418][2]["setElement"](r2, r3)
	return undefined
}
function func_unknown_357855(a0)
{
	r0 = Scope[1]
	Scope[419][2] = a0
	Scope[419][3] = func_unknown_357877
	ACCU = Scope[1][539](Scope[419][3], Scope[419][2])
	r4 = "pointer"
	{"get": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_358005
	ACCU = Object["defineProperty"](Scope[419][3]["prototype"], r4, {"get": <uninitialized_value, "enumerable": <false, "configurable": <true})
	Scope[419][3]["prototype"]["copy"] = func_unknown_358278
	return Scope[419][3]
}
function func_unknown_358278()
{
	r1 = this["o"]
	r2 = this["h"]
	r3 = this["container"]
	r4 = this["iteratorType"]
	ACCU = Scope[419][3]
	return new Scope[419][3](r1, r2, r3, r4)
}
function func_unknown_358005()
{
	r0 = Scope[419]
	r1 = this["o"]
	if (r1 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	Scope[420][2] = this
	r2 = []
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_358074
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_358141
	ACCU = Proxy
	return new Proxy(r2, {"get": <uninitialized_value, "set": <uninitialized_value})
}
function func_unknown_358141(a0, a1, a2)
{
	if (!a1 === "1")
	{
		r1 = "props must be 1"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	Scope[420][2]["o"]["p"] = a2
	return true
}
function func_unknown_358074(a0, a1)
{
	if (a1 === "0")
	{
		return Scope[420][2]["o"]["u"]
	}
	if (a1 === "1")
	{
		return Scope[420][2]["o"]["p"]
	}
	return undefined
}
function func_unknown_357877(a0, a1, a2, a3)
{
	r3 = this
	r4 = a0
	r5 = a1
	r6 = a3
	ACCU = Scope[419][2][<invalid-map:6c6c6163](r3, r4, r5, r6)
	if (!Scope[419][2][<invalid-map:6c6c6163](r3, r4, r5, r6))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["container"] = a2
	return r0
}
function func_unknown_356788(a0, a1)
{
	r2 = Scope[1]
	Scope[421][3] = a0
	Scope[421][2] = a1
	Scope[421][8] = func_unknown_357061
	{"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}["sent"] = func_unknown_356822
	Scope[421][4] = {"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["next"] = func_unknown_357011(0)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["throw"] = func_unknown_357011(1)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["return"] = func_unknown_357011(2)
	if (typeof(Symbol) == "function")
	{
		{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}[Symbol[<invalid-map:72657469]] = func_unknown_356982
		ACCU = func_unknown_356982
	}
	return {"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}
}
function func_unknown_356982()
{
	return this
}
function func_unknown_356822()
{
	if ((Scope[421][7][0] & 1))
	{
		throw Scope[421][7][1]
	}
	return Scope[421][7][1]
}
function func_unknown_357061(a0)
{
	if (Scope[421][5])
	{
		r1 = "Generator is already executing."
		ACCU = TypeError
		throw new TypeError(r1)
	}
	while (true)
	{
		if (!Scope[421][4]) break
		ACCU = null
		r2 = null
		r3 = <context>
		try
		{
			r4 = <context>
			try
			{
				Scope[421][5] = 1
				if (Scope[421][6])
				ACCU = (a0[0] & 2)
				if ((a0[0] & 2))
				{
					ACCU = Scope[421][6]["return"]
				}
				else
				{
					if (a0[0])
					{
						if (!Scope[421][6]["throw"])
						{
							Scope[421][7] = Scope[421][6]["return"]
							if (Scope[421][6]["return"])
							{
								ACCU = Scope[421][7][<invalid-map:6c6c6163](Scope[421][6])
								ACCU = 0
							}
							else
							{
								Scope[421][7] = Scope[421][6]["next"]
									&& (Scope[421][6]["next"])
								r8 = a0[1]
								Scope[421][7] = Scope[421][7][<invalid-map:6c6c6163](Scope[421][6], r8)
								r5 = Scope[421][7][<invalid-map:6c6c6163](Scope[421][6], r8)
									&& (!r5["done"])
								{
									r1 = Scope[421][7]
									r0 = 1
								}
								else
								{
									Scope[421][6] = 0
									if (Scope[421][7])
									{
										[0, 0][0] = (a0[0] & 2)
										[0, 0][1] = Scope[421][7]["value"]
										a0 = [0, 0]
										ACCU = [0, 0]
										switch ()
										case [0, 0][0] === 0:
										case [0, 0][0] === 1:
										{
											Scope[421][7] = [0, 0]
											break
										}
										case [0, 0][0] === 4:
										{
											Scope[421][4]["label"]++
											Scope[421][4]["label"] = Scope[421][4]["label"]
											{"value": <uninitialized_value, "done": <false}["value"] = [0, 0][1]
											r1 = {"value": <uninitialized_value, "done": <false}
											r0 = 1
											break
										}
										case [0, 0][0] === 5:
										{
											Scope[421][4]["label"]++
											Scope[421][4]["label"] = Scope[421][4]["label"]
											Scope[421][6] = [0, 0][1]
											a0 = [0]
											r1 = 2
											r0 = 2
											break
										}
										case [0, 0][0] === 7:
										{
											a0 = Scope[421][4]["ops"][<invalid-map:706f70]()
											ACCU = Scope[421][4]["trys"][<invalid-map:706f70]()
											r1 = 3
											r0 = 3
											break
										}
										default:
										{
											Scope[421][7] = Scope[421][4]["trys"]
											if (Scope[421][7]["length"] > 0)
											{
												Scope[421][7] = Scope[421][7][(Scope[421][7]["length"] - 1)]
												if (!Scope[421][7][(Scope[421][7]["length"] - 1)])
												{
													r5 = a0[0]
													if (r5 === 6)
													r5 = a0[0]
														|| (r5 === 2)
													{
														Scope[421][4] = 0
														r1 = 4
														r0 = 4
														break
														r5 = a0[0]
														if (r5 === 3)
															&& (!Scope[421][7])
														r5 = a0[1]
															|| (r5 > Scope[421][7][0])
														r5 = a0[1]
															&& (r5 < Scope[421][7][3])
														{
															Scope[421][4]["label"] = a0[1]
														}
														else
														{
															r5 = a0[0]
															if (r5 === 6)
																&& (Scope[421][4]["label"] < Scope[421][7][1])
															{
																Scope[421][4]["label"] = Scope[421][7][1]
																Scope[421][7] = a0
															}
															else
															{
																if (Scope[421][7])
																	&& (Scope[421][4]["label"] < Scope[421][7][2])
																{
																	Scope[421][4]["label"] = Scope[421][7][2]
																	ACCU = Scope[421][4]["ops"][<invalid-map:68737570](a0)
																}
																else
																{
																	if (Scope[421][7][2])
																	{
																		ACCU = Scope[421][4]["ops"][<invalid-map:706f70]()
																		ACCU = Scope[421][4]["trys"][<invalid-map:706f70]()
																		r1 = 5
																		r0 = 5
																		break
																		a0 = Scope[421][2][<invalid-map:6c6c6163](Scope[421][3], Scope[421][4])
																	}
																}
															}
														}
													}
												}
											}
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
				r5 = ACCU
				ACCU = null
				r5 = Scope[421]
				[6, 0][1] = Scope[422][2]
				a0 = [6, 0]
				Scope[421][6] = 0
				ACCU = Scope[421]
			}
			ACCU = -1
			r1 = -1
			r0 = -1
		}
		catch
		{
			r1 = ACCU
			r0 = 0
			r2 = null
		}
		Scope[421][7] = 0
		Scope[421][5] = 0
		switch (r0)
		default:
		{
			continue
		}
		case (0):
		{
			ACCU = r2
			throw r1
		}
		case (1):
		{
			return r1
		}
		case (2):
		{
			continue
		}
		case (3):
		{
			continue
		}
		case (4):
		{
			continue
		}
		case (5):
		{}
		continue
	}
	if ((a0[0] & 5))
	{
		throw a0[1]
	}
	ACCU = a0[0]
	if (a0[0])
	{
		ACCU = a0[1]
	}
	else
	{
		ACCU = undefined
	}
	{"value": <uninitialized_value, "done": <true}["value"] = ACCU
	return {"value": <uninitialized_value, "done": <true}
}
function func_unknown_357011(a0)
{
	r0 = Scope[421]
	Scope[423][2] = a0
	return func_unknown_357030
}
function func_unknown_357030(a0)
{
	[0, 0][0] = Scope[423][2]
	[0, 0][1] = a0
	return Scope[421][8]([0, 0])
}
function func_unknown_356313()
{
	r0 = Scope[1]
	Scope[424][2] = func_unknown_356330
	return func_unknown_356538
}
function func_unknown_356538(a0, a1)
{
	r1 = Scope[424]
	Scope[425][2] = a0
	if (!typeof(a1) == "function")
	{
		if (!a1 == null)
		{
			r3 = "Class extends value"
			r3 = (r3 + String(a1))
			r3 = (r3 + " is not a constructor or null")
			ACCU = TypeError
			throw new TypeError(r3)
		}
	}
	ACCU = Scope[424][2](Scope[425][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_356681["prototype"] = a1["prototype"]
		ACCU = func_unknown_356681
		ACCU = new func_unknown_356681(func_unknown_356681)
	}
	Scope[425][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_356681()
{
	this["constructor"] = Scope[425][2]
	return undefined
}
function func_unknown_356330(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_356408
		}
		if (!ACCU)
		{
			ACCU = func_unknown_356438
		}
	}
	Scope[424][2] = ACCU
	return Scope[424][2](a0, a1)
}
function func_unknown_356438(a0, a1)
{
	if (!a1 == undefined)
	{
		r2 = Generator(ToObject(a1))
		r6 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r2.next().value == undefined) continue
			r1 = r2.next().value
			r0 = r2.next().value
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a1, r1)) continue
			//GetEnumeratedKeyedProperty
			r9 = r0
			a0[r0] = r0
			ACCU = r9
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_356408(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_355230(a0)
{
	r1 = Scope[1]
	Scope[426][2] = a0
	ACCU = Scope[1][536](func_unknown_355252, Scope[426][2])
	func_unknown_355252["prototype"]["begin"] = func_unknown_355382
	func_unknown_355252["prototype"]["end"] = func_unknown_355444
	func_unknown_355252["prototype"]["rBegin"] = func_unknown_355509
	func_unknown_355252["prototype"]["rEnd"] = func_unknown_355574
	func_unknown_355252["prototype"]["front"] = func_unknown_355640
	func_unknown_355252["prototype"]["back"] = func_unknown_355685
	func_unknown_355252["prototype"]["insert"] = func_unknown_355732
	func_unknown_355252["prototype"]["getElementByPos"] = func_unknown_355801
	func_unknown_355252["prototype"][<invalid-map:646e6966] = func_unknown_355910
	func_unknown_355252["prototype"][<invalid-map:45726f66] = func_unknown_355992
	func_unknown_355252["prototype"][Symbol[<invalid-map:72657469]] = func_unknown_356089
	return func_unknown_355252
}
function func_unknown_356089()
{
	r0 = func_unknown_356107["bind"](this)
	return r0()
}
function func_unknown_356107()
{
	r0 = Scope[426]
	return Scope[1][537](this, func_unknown_356139)
}
function func_unknown_356139(a0)
{
	r0 = a0["label"]
	CASE_2 = r0 === 2
	CASE_3 = r0 === 3
	switch ()
	case r0 === 0:
	{
		Scope[427][2] = this["H"]
		a0["label"] = 1
	}
	case r0 === 1:
	{
		ACCU = Scope[427][2] === this["h"]
		if (Scope[427][2] === this["h"])
		{
			ACCU = [3, 3]
		}
		else
		{
			[4, 0][1] = Scope[427][2]["u"]
			ACCU = [4, 0]
		}
		return ACCU
	}
	case CASE_2:
	{
		r0 = a0["sent"]
		ACCU = r0()
		Scope[427][2] = Scope[427][2]["m"]
		return [3, 1]
	}
	case CASE_3:
	{
		return [2]
	}
	default:
	{}
	return undefined
}
function func_unknown_355992(a0)
{
	r0 = 0
	r1 = this["H"]
	while (true)
	{
		if (r1 === this["h"]) break
		r3 = r1["u"]
		r4 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		r5 = this
		ACCU = a0(r3, r4, r5)
		r1 = r1["m"]
	}
	return undefined
}
function func_unknown_355910(a0, a1)
{
	r1 = this["g"]
	r0 = r1(a0, a1)
	r3 = this["h"]
	ACCU = Scope[1][538]
	r2 = r0
	r4 = this
	return new Scope[1][538](r2, r3, r4)
}
function func_unknown_355801(a0)
{
	if (a0 < 0)
		|| (a0 > (this["M"] - 1))
	{
		throw new RangeError(r0)
	}
	r0 = this["H"]
	while (true)
	{
		r1 = Number(a0)
		Number(a0)--
		a0 = Number(a0)
		if (!r1) break
		r0 = r0["m"]
	}
	return r0["u"]
}
function func_unknown_355732(a0, a1)
{
	r0 = this["v"]
	r3 = undefined
	r1 = this
	r2 = a0
	r4 = a1
	return r0(r2, r3, r4)
}
function func_unknown_355685()
{
	r0 = this["l"]
	return r0["u"]
}
function func_unknown_355640()
{
	r0 = this["H"]
	return r0["u"]
}
function func_unknown_355574()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][538]
	r3 = this
	return new Scope[1][538](r1, r2, r3, 1)
}
function func_unknown_355509()
{
	r1 = this["l"]
	r2 = this["h"]
	ACCU = Scope[1][538]
	r3 = this
	return new Scope[1][538](r1, r2, r3, 1)
}
function func_unknown_355444()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][538]
	r3 = this
	return new Scope[1][538](r1, r2, r3)
}
function func_unknown_355382()
{
	r1 = this["H"]
	r2 = this["h"]
	ACCU = Scope[1][538]
	r3 = this
	return new Scope[1][538](r1, r2, r3)
}
function func_unknown_355252(a0)
{
	r1 = Scope[426]
	if (a0 === undefined)
	{
		a0 = []
	}
	ACCU = Scope[426][2][<invalid-map:6c6c6163](this)
	if (!Scope[426][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	Scope[428][2] = ACCU
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_355329)
	return r0
}
function func_unknown_355329(a0)
{
	ACCU = Scope[428][2]["insert"](a0)
	return undefined
}
function func_unknown_354898(a0)
{
	r0 = Scope[1]
	Scope[429][2] = a0
	Scope[429][3] = func_unknown_354920
	ACCU = Scope[1][536](Scope[429][3], Scope[429][2])
	r4 = "pointer"
	{"get": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_355048
	ACCU = Object["defineProperty"](Scope[429][3]["prototype"], r4, {"get": <uninitialized_value, "enumerable": <false, "configurable": <true})
	Scope[429][3]["prototype"]["copy"] = func_unknown_355147
	return Scope[429][3]
}
function func_unknown_355147()
{
	r1 = this["o"]
	r2 = this["h"]
	r3 = this["container"]
	r4 = this["iteratorType"]
	ACCU = Scope[429][3]
	return new Scope[429][3](r1, r2, r3, r4)
}
function func_unknown_355048()
{
	r0 = this["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r0 = this["o"]
	return r0["u"]
}
function func_unknown_354920(a0, a1, a2, a3)
{
	r3 = this
	r4 = a0
	r5 = a1
	r6 = a3
	ACCU = Scope[429][2][<invalid-map:6c6c6163](r3, r4, r5, r6)
	if (!Scope[429][2][<invalid-map:6c6c6163](r3, r4, r5, r6))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["container"] = a2
	return r0
}
function func_unknown_353831(a0, a1)
{
	r2 = Scope[1]
	Scope[430][3] = a0
	Scope[430][2] = a1
	Scope[430][8] = func_unknown_354104
	{"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}["sent"] = func_unknown_353865
	Scope[430][4] = {"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["next"] = func_unknown_354054(0)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["throw"] = func_unknown_354054(1)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["return"] = func_unknown_354054(2)
	if (typeof(Symbol) == "function")
	{
		{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}[Symbol[<invalid-map:72657469]] = func_unknown_354025
		ACCU = func_unknown_354025
	}
	return {"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}
}
function func_unknown_354025()
{
	return this
}
function func_unknown_353865()
{
	if ((Scope[430][7][0] & 1))
	{
		throw Scope[430][7][1]
	}
	return Scope[430][7][1]
}
function func_unknown_354104(a0)
{
	if (Scope[430][5])
	{
		r1 = "Generator is already executing."
		ACCU = TypeError
		throw new TypeError(r1)
	}
	while (true)
	{
		if (!Scope[430][4]) break
		ACCU = null
		r2 = null
		r3 = <context>
		try
		{
			r4 = <context>
			try
			{
				Scope[430][5] = 1
				if (Scope[430][6])
				ACCU = (a0[0] & 2)
				if ((a0[0] & 2))
				{
					ACCU = Scope[430][6]["return"]
				}
				else
				{
					if (a0[0])
					{
						if (!Scope[430][6]["throw"])
						{
							Scope[430][7] = Scope[430][6]["return"]
							if (Scope[430][6]["return"])
							{
								ACCU = Scope[430][7][<invalid-map:6c6c6163](Scope[430][6])
								ACCU = 0
							}
							else
							{
								Scope[430][7] = Scope[430][6]["next"]
									&& (Scope[430][6]["next"])
								r8 = a0[1]
								Scope[430][7] = Scope[430][7][<invalid-map:6c6c6163](Scope[430][6], r8)
								r5 = Scope[430][7][<invalid-map:6c6c6163](Scope[430][6], r8)
									&& (!r5["done"])
								{
									r1 = Scope[430][7]
									r0 = 1
								}
								else
								{
									Scope[430][6] = 0
									if (Scope[430][7])
									{
										[0, 0][0] = (a0[0] & 2)
										[0, 0][1] = Scope[430][7]["value"]
										a0 = [0, 0]
										ACCU = [0, 0]
										switch ()
										case [0, 0][0] === 0:
										case [0, 0][0] === 1:
										{
											Scope[430][7] = [0, 0]
											break
										}
										case [0, 0][0] === 4:
										{
											Scope[430][4]["label"]++
											Scope[430][4]["label"] = Scope[430][4]["label"]
											{"value": <uninitialized_value, "done": <false}["value"] = [0, 0][1]
											r1 = {"value": <uninitialized_value, "done": <false}
											r0 = 1
											break
										}
										case [0, 0][0] === 5:
										{
											Scope[430][4]["label"]++
											Scope[430][4]["label"] = Scope[430][4]["label"]
											Scope[430][6] = [0, 0][1]
											a0 = [0]
											r1 = 2
											r0 = 2
											break
										}
										case [0, 0][0] === 7:
										{
											a0 = Scope[430][4]["ops"][<invalid-map:706f70]()
											ACCU = Scope[430][4]["trys"][<invalid-map:706f70]()
											r1 = 3
											r0 = 3
											break
										}
										default:
										{
											Scope[430][7] = Scope[430][4]["trys"]
											if (Scope[430][7]["length"] > 0)
											{
												Scope[430][7] = Scope[430][7][(Scope[430][7]["length"] - 1)]
												if (!Scope[430][7][(Scope[430][7]["length"] - 1)])
												{
													r5 = a0[0]
													if (r5 === 6)
													r5 = a0[0]
														|| (r5 === 2)
													{
														Scope[430][4] = 0
														r1 = 4
														r0 = 4
														break
														r5 = a0[0]
														if (r5 === 3)
															&& (!Scope[430][7])
														r5 = a0[1]
															|| (r5 > Scope[430][7][0])
														r5 = a0[1]
															&& (r5 < Scope[430][7][3])
														{
															Scope[430][4]["label"] = a0[1]
														}
														else
														{
															r5 = a0[0]
															if (r5 === 6)
																&& (Scope[430][4]["label"] < Scope[430][7][1])
															{
																Scope[430][4]["label"] = Scope[430][7][1]
																Scope[430][7] = a0
															}
															else
															{
																if (Scope[430][7])
																	&& (Scope[430][4]["label"] < Scope[430][7][2])
																{
																	Scope[430][4]["label"] = Scope[430][7][2]
																	ACCU = Scope[430][4]["ops"][<invalid-map:68737570](a0)
																}
																else
																{
																	if (Scope[430][7][2])
																	{
																		ACCU = Scope[430][4]["ops"][<invalid-map:706f70]()
																		ACCU = Scope[430][4]["trys"][<invalid-map:706f70]()
																		r1 = 5
																		r0 = 5
																		break
																		a0 = Scope[430][2][<invalid-map:6c6c6163](Scope[430][3], Scope[430][4])
																	}
																}
															}
														}
													}
												}
											}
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
				r5 = ACCU
				ACCU = null
				r5 = Scope[430]
				[6, 0][1] = Scope[431][2]
				a0 = [6, 0]
				Scope[430][6] = 0
				ACCU = Scope[430]
			}
			ACCU = -1
			r1 = -1
			r0 = -1
		}
		catch
		{
			r1 = ACCU
			r0 = 0
			r2 = null
		}
		Scope[430][7] = 0
		Scope[430][5] = 0
		switch (r0)
		default:
		{
			continue
		}
		case (0):
		{
			ACCU = r2
			throw r1
		}
		case (1):
		{
			return r1
		}
		case (2):
		{
			continue
		}
		case (3):
		{
			continue
		}
		case (4):
		{
			continue
		}
		case (5):
		{}
		continue
	}
	if ((a0[0] & 5))
	{
		throw a0[1]
	}
	ACCU = a0[0]
	if (a0[0])
	{
		ACCU = a0[1]
	}
	else
	{
		ACCU = undefined
	}
	{"value": <uninitialized_value, "done": <true}["value"] = ACCU
	return {"value": <uninitialized_value, "done": <true}
}
function func_unknown_354054(a0)
{
	r0 = Scope[430]
	Scope[432][2] = a0
	return func_unknown_354073
}
function func_unknown_354073(a0)
{
	[0, 0][0] = Scope[432][2]
	[0, 0][1] = a0
	return Scope[430][8]([0, 0])
}
function func_unknown_353356()
{
	r0 = Scope[1]
	Scope[433][2] = func_unknown_353373
	return func_unknown_353581
}
function func_unknown_353581(a0, a1)
{
	r1 = Scope[433]
	Scope[434][2] = a0
	if (!typeof(a1) == "function")
	{
		if (!a1 == null)
		{
			r3 = "Class extends value"
			r3 = (r3 + String(a1))
			r3 = (r3 + " is not a constructor or null")
			ACCU = TypeError
			throw new TypeError(r3)
		}
	}
	ACCU = Scope[433][2](Scope[434][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_353724["prototype"] = a1["prototype"]
		ACCU = func_unknown_353724
		ACCU = new func_unknown_353724(func_unknown_353724)
	}
	Scope[434][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_353724()
{
	this["constructor"] = Scope[434][2]
	return undefined
}
function func_unknown_353373(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_353451
		}
		if (!ACCU)
		{
			ACCU = func_unknown_353481
		}
	}
	Scope[433][2] = ACCU
	return Scope[433][2](a0, a1)
}
function func_unknown_353481(a0, a1)
{
	if (!a1 == undefined)
	{
		r2 = Generator(ToObject(a1))
		r6 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r2.next().value == undefined) continue
			r1 = r2.next().value
			r0 = r2.next().value
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a1, r1)) continue
			//GetEnumeratedKeyedProperty
			r9 = r0
			a0[r0] = r0
			ACCU = r9
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_353451(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_351800(a0)
{
	r1 = Scope[1]
	Scope[435][2] = a0
	ACCU = Scope[1][535](func_unknown_351822, Scope[435][2])
	func_unknown_351822["prototype"]["G"] = func_unknown_351997
	func_unknown_351822["prototype"]["v"] = func_unknown_352108
	func_unknown_351822["prototype"]["g"] = func_unknown_352528
	func_unknown_351822["prototype"][<invalid-map:61656c63] = func_unknown_352677
	func_unknown_351822["prototype"]["eraseElementByKey"] = func_unknown_352885
	func_unknown_351822["prototype"]["eraseElementByIterator"] = func_unknown_353145
	func_unknown_351822["prototype"]["eraseElementByPos"] = func_unknown_353241
	return func_unknown_351822
}
function func_unknown_353241(a0)
{
	if (a0 < 0)
		|| (a0 > (this["M"] - 1))
	{
		throw new RangeError(r0)
	}
	r0 = this["H"]
	while (true)
	{
		r1 = Number(a0)
		Number(a0)--
		a0 = Number(a0)
		if (!r1) break
		r0 = r0["m"]
	}
	r1 = this["G"]
	ACCU = r1(r0)
	return this["M"]
}
function func_unknown_353145(a0)
{
	r0 = a0["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r1 = this["G"]
	ACCU = r1(r0)
	r1 = a0["next"]
	return r1()
}
function func_unknown_352885(a0, a1)
{
	if (a1 === undefined)
	{
		a1 = Scope[1][534](a0)
	}
	if (a1)
	{
		r1 = a0[this["HASH_TAG"]]
		if (a0[this["HASH_TAG"]] == undefined)
		{
			return false
		}
		delete a0[this["HASH_TAG"]]
		r2 = this["_"]
		r0 = r2[r1]
		r2 = this["_"]
		delete r2[r1]
	}
	else
	{
		r2 = this["I"]
		r0 = r2[a0]
		if (r2[a0] == undefined)
		{
			return false
		}
		r2 = this["I"]
		delete r2[a0]
	}
	r2 = this["G"]
	ACCU = r2(r0)
	return true
}
function func_unknown_352677()
{
	r0 = Scope[435]
	Scope[436][2] = this["HASH_TAG"]
	r2 = this["_"]
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_352723)
	this["_"] = []
	this["I"] = {}
	r3 = this["I"]
	ACCU = Object["setPrototypeOf"](r3, null)
	this["M"] = 0
	r3 = this["h"]
	r4 = this["h"]
	r5 = this["h"]
	r4["m"] = this["h"]
	r3["L"] = r5
	this["l"] = r5
	this["H"] = r5
	return undefined
}
function func_unknown_352723(a0)
{
	r0 = a0["u"]
	delete r0[Scope[436][2]]
	return undefined
}
function func_unknown_352528(a0, a1)
{
	if (a1 === undefined)
	{
		a1 = Scope[1][534](a0)
	}
	if (a1)
	{
		ACCU = a0[this["HASH_TAG"]]
		r0 = a0[this["HASH_TAG"]]
		if (a0[this["HASH_TAG"]] == undefined)
		{
			ACCU = this["h"]
		}
		else
		{
			r1 = this["_"]
			ACCU = r1[r0]
		}
		return ACCU
	}
	r1 = this["I"]
	ACCU = r1[a0]
	if (!r1[a0])
	{
		ACCU = this["h"]
	}
	return ACCU
}
function func_unknown_352108(a0, a1, a2)
{
	if (a2 === undefined)
	{
		a2 = Scope[1][534](a0)
	}
	if (a2)
	{
		r1 = a0[this["HASH_TAG"]]
		if (!a0[this["HASH_TAG"]] == undefined)
		{
			r3 = this["_"]
			r3 = r3[r1]
			r3["p"] = a1
			return this["M"]
		}
		r6 = this["HASH_TAG"]
		r8 = this["_"]
		{"value": <uninitialized_value, "configurable": <true}["value"] = r8["length"]
		r5 = a0
		ACCU = Object["defineProperty"](r5, r6, {"value": <uninitialized_value, "configurable": <true})
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["u"] = a0
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["p"] = a1
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["L"] = this["l"]
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["m"] = this["h"]
		r4 = this["_"]
		r3 = r4[<invalid-map:68737570]
		ACCU = r3({"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value})
	}
	else
	{
		r3 = this["I"]
		r2 = r3[a0]
		if (r3[a0])
		{
			r2["p"] = a1
			return this["M"]
		}
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["u"] = a0
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["p"] = a1
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["L"] = this["l"]
		{"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["m"] = this["h"]
		r3 = this["I"]
		r3[a0] = {"u": <uninitialized_value, "p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
	}
	r3 = this["M"]
	if (r3 === 0)
	{
		this["H"] = r0
		r3 = this["h"]
		r3["m"] = r0
		ACCU = r0
	}
	else
	{
		r3 = this["l"]
		r3["m"] = r0
		ACCU = r0
	}
	this["l"] = r0
	r3 = this["h"]
	r3["L"] = r0
	this["M"]++
	r4 = this["M"]
	this["M"] = this["M"]
	return r4
}
