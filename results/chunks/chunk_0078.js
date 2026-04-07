function func_unknown_317356(a0)
{
	if (Scope[506][5])
	{
		r1 = "Generator is already executing."
		ACCU = TypeError
		throw new TypeError(r1)
	}
	while (true)
	{
		if (!Scope[506][4]) break
		ACCU = null
		r2 = null
		r3 = <context>
		try
		{
			r4 = <context>
			try
			{
				Scope[506][5] = 1
				if (Scope[506][6])
				ACCU = (a0[0] & 2)
				if ((a0[0] & 2))
				{
					ACCU = Scope[506][6]["return"]
				}
				else
				{
					if (a0[0])
					{
						if (!Scope[506][6]["throw"])
						{
							Scope[506][7] = Scope[506][6]["return"]
							if (Scope[506][6]["return"])
							{
								ACCU = Scope[506][7][<invalid-map:6c6c6163](Scope[506][6])
								ACCU = 0
							}
							else
							{
								Scope[506][7] = Scope[506][6]["next"]
									&& (Scope[506][6]["next"])
								r8 = a0[1]
								Scope[506][7] = Scope[506][7][<invalid-map:6c6c6163](Scope[506][6], r8)
								r5 = Scope[506][7][<invalid-map:6c6c6163](Scope[506][6], r8)
									&& (!r5["done"])
								{
									r1 = Scope[506][7]
									r0 = 1
								}
								else
								{
									Scope[506][6] = 0
									if (Scope[506][7])
									{
										[0, 0][0] = (a0[0] & 2)
										[0, 0][1] = Scope[506][7]["value"]
										a0 = [0, 0]
										ACCU = [0, 0]
										switch ()
										case [0, 0][0] === 0:
										case [0, 0][0] === 1:
										{
											Scope[506][7] = [0, 0]
											break
										}
										case [0, 0][0] === 4:
										{
											Scope[506][4]["label"]++
											Scope[506][4]["label"] = Scope[506][4]["label"]
											{"value": <uninitialized_value, "done": <false}["value"] = [0, 0][1]
											r1 = {"value": <uninitialized_value, "done": <false}
											r0 = 1
											break
										}
										case [0, 0][0] === 5:
										{
											Scope[506][4]["label"]++
											Scope[506][4]["label"] = Scope[506][4]["label"]
											Scope[506][6] = [0, 0][1]
											a0 = [0]
											r1 = 2
											r0 = 2
											break
										}
										case [0, 0][0] === 7:
										{
											a0 = Scope[506][4]["ops"][<invalid-map:706f70]()
											ACCU = Scope[506][4]["trys"][<invalid-map:706f70]()
											r1 = 3
											r0 = 3
											break
										}
										default:
										{
											Scope[506][7] = Scope[506][4]["trys"]
											if (Scope[506][7]["length"] > 0)
											{
												Scope[506][7] = Scope[506][7][(Scope[506][7]["length"] - 1)]
												if (!Scope[506][7][(Scope[506][7]["length"] - 1)])
												{
													r5 = a0[0]
													if (r5 === 6)
													r5 = a0[0]
														|| (r5 === 2)
													{
														Scope[506][4] = 0
														r1 = 4
														r0 = 4
														break
														r5 = a0[0]
														if (r5 === 3)
															&& (!Scope[506][7])
														r5 = a0[1]
															|| (r5 > Scope[506][7][0])
														r5 = a0[1]
															&& (r5 < Scope[506][7][3])
														{
															Scope[506][4]["label"] = a0[1]
														}
														else
														{
															r5 = a0[0]
															if (r5 === 6)
																&& (Scope[506][4]["label"] < Scope[506][7][1])
															{
																Scope[506][4]["label"] = Scope[506][7][1]
																Scope[506][7] = a0
															}
															else
															{
																if (Scope[506][7])
																	&& (Scope[506][4]["label"] < Scope[506][7][2])
																{
																	Scope[506][4]["label"] = Scope[506][7][2]
																	ACCU = Scope[506][4]["ops"][<invalid-map:68737570](a0)
																}
																else
																{
																	if (Scope[506][7][2])
																	{
																		ACCU = Scope[506][4]["ops"][<invalid-map:706f70]()
																		ACCU = Scope[506][4]["trys"][<invalid-map:706f70]()
																		r1 = 5
																		r0 = 5
																		break
																		a0 = Scope[506][2][<invalid-map:6c6c6163](Scope[506][3], Scope[506][4])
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
				r5 = Scope[506]
				[6, 0][1] = Scope[507][2]
				a0 = [6, 0]
				Scope[506][6] = 0
				ACCU = Scope[506]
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
		Scope[506][7] = 0
		Scope[506][5] = 0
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
function func_unknown_317306(a0)
{
	r0 = Scope[506]
	Scope[508][2] = a0
	return func_unknown_317325
}
function func_unknown_317325(a0)
{
	[0, 0][0] = Scope[508][2]
	[0, 0][1] = a0
	return Scope[506][8]([0, 0])
}
function func_unknown_316608()
{
	r0 = Scope[1]
	Scope[509][2] = func_unknown_316625
	return func_unknown_316833
}
function func_unknown_316833(a0, a1)
{
	r1 = Scope[509]
	Scope[510][2] = a0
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
	ACCU = Scope[509][2](Scope[510][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_316976["prototype"] = a1["prototype"]
		ACCU = func_unknown_316976
		ACCU = new func_unknown_316976(func_unknown_316976)
	}
	Scope[510][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_316976()
{
	this["constructor"] = Scope[510][2]
	return undefined
}
function func_unknown_316625(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_316703
		}
		if (!ACCU)
		{
			ACCU = func_unknown_316733
		}
	}
	Scope[509][2] = ACCU
	return Scope[509][2](a0, a1)
}
function func_unknown_316733(a0, a1)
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
function func_unknown_316703(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_316020(a0)
{
	r1 = Scope[1]
	Scope[511][2] = a0
	ACCU = Scope[1][504](func_unknown_316042, Scope[511][2])
	r5 = "pointer"
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_316450
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <false, "configurable": <true}["set"] = func_unknown_316512
	ACCU = Object["defineProperty"](func_unknown_316042["prototype"], r5, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <false, "configurable": <true})
	return func_unknown_316042
}
function func_unknown_316512(a0)
{
	r1 = this["container"]
	r0 = r1["setElementByPos"]
	r2 = this["o"]
	ACCU = r0(r2, a0)
	return undefined
}
function func_unknown_316450()
{
	r1 = this["container"]
	r0 = r1["getElementByPos"]
	r2 = this["o"]
	return r0(r2)
}
function func_unknown_316042(a0, a1)
{
	ACCU = Scope[511][2][<invalid-map:6c6c6163](this, a1)
	if (!Scope[511][2][<invalid-map:6c6c6163](this, a1))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["o"] = a0
	r1 = r0["iteratorType"]
	if (r1 === 0)
	{
		r0["pre"] = func_unknown_316122
		r0["next"] = func_unknown_316180
		ACCU = func_unknown_316180
	}
	else
	{
		r0["pre"] = func_unknown_316259
		r0["next"] = func_unknown_316339
		ACCU = func_unknown_316339
	}
	return r0
}
function func_unknown_316339()
{
	r0 = this["o"]
	if (r0 === -1)
	{
		ACCU = Scope[1][503]()
	}
	this["o"] = (this["o"] - 1)
	return this
}
function func_unknown_316259()
{
	r0 = this["o"]
	r2 = this["container"]
	r1 = r2["size"]
	if (r0 === (r1() - 1))
	{
		ACCU = Scope[1][503]()
	}
	this["o"] = (this["o"] + 1)
	return this
}
function func_unknown_316180()
{
	r0 = this["o"]
	r2 = this["container"]
	r1 = r2["size"]
	if (r0 === r1())
	{
		ACCU = Scope[1][503]()
	}
	this["o"] = (this["o"] + 1)
	return this
}
function func_unknown_316122()
{
	r0 = this["o"]
	if (r0 === 0)
	{
		ACCU = Scope[1][503]()
	}
	this["o"] = (this["o"] - 1)
	return this
}
function func_unknown_315545()
{
	r0 = Scope[1]
	Scope[512][2] = func_unknown_315562
	return func_unknown_315770
}
function func_unknown_315770(a0, a1)
{
	r1 = Scope[512]
	Scope[513][2] = a0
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
	ACCU = Scope[512][2](Scope[513][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_315913["prototype"] = a1["prototype"]
		ACCU = func_unknown_315913
		ACCU = new func_unknown_315913(func_unknown_315913)
	}
	Scope[513][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_315913()
{
	this["constructor"] = Scope[513][2]
	return undefined
}
function func_unknown_315562(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_315640
		}
		if (!ACCU)
		{
			ACCU = func_unknown_315670
		}
	}
	Scope[512][2] = ACCU
	return Scope[512][2](a0, a1)
}
function func_unknown_315670(a0, a1)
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
function func_unknown_315640(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_315382(a0)
{
	r1 = Scope[1]
	Scope[514][2] = a0
	ACCU = Scope[1][502](func_unknown_315404, Scope[514][2])
	return func_unknown_315404
}
function func_unknown_315404()
{
	r0 = unmapped(a0)
	ACCU = !(Scope[514][2] === null)
	if (!(Scope[514][2] === null))
	{
		ACCU = Scope[514][2]["apply"](this, r0)
	}
	if (!ACCU)
	{
		ACCU = this
	}
	return ACCU
}
function func_unknown_314907()
{
	r0 = Scope[1]
	Scope[515][2] = func_unknown_314924
	return func_unknown_315132
}
function func_unknown_315132(a0, a1)
{
	r1 = Scope[515]
	Scope[516][2] = a0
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
	ACCU = Scope[515][2](Scope[516][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_315275["prototype"] = a1["prototype"]
		ACCU = func_unknown_315275
		ACCU = new func_unknown_315275(func_unknown_315275)
	}
	Scope[516][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_315275()
{
	this["constructor"] = Scope[516][2]
	return undefined
}
function func_unknown_314924(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_315002
		}
		if (!ACCU)
		{
			ACCU = func_unknown_315032
		}
	}
	Scope[515][2] = ACCU
	return Scope[515][2](a0, a1)
}
function func_unknown_315032(a0, a1)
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
function func_unknown_315002(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_313468(a0)
{
	r1 = Scope[1]
	Scope[517][2] = a0
	ACCU = Scope[1][499](func_unknown_313490, Scope[517][2])
	func_unknown_313490["prototype"]["ti"] = func_unknown_313825
	func_unknown_313490["prototype"]["ri"] = func_unknown_313960
	func_unknown_313490["prototype"][<invalid-map:61656c63] = func_unknown_314159
	func_unknown_313490["prototype"][<invalid-map:68737570] = func_unknown_314214
	func_unknown_313490["prototype"][<invalid-map:706f70] = func_unknown_314285
	func_unknown_313490["prototype"][<undefined] = func_unknown_314425
	func_unknown_313490["prototype"][<invalid-map:646e6966] = func_unknown_314472
	func_unknown_313490["prototype"]["remove"] = func_unknown_314533
	func_unknown_313490["prototype"]["updateItem"] = func_unknown_314747
	func_unknown_313490["prototype"]["toArray"] = func_unknown_314856
	return func_unknown_313490
}
function func_unknown_314856()
{
	r1 = []
	r3 = this["ii"]
	r2 = Scope[1][500](r3)
	return Scope[1][501](r1, r2, false)
}
function func_unknown_314747(a0)
{
	r2 = this["ii"]
	r1 = r2[<invalid-map:65646e69]
	r0 = r1(a0)
	ACCU = r0 < 0
	if (r0 < 0)
	{
		ACCU = false
	}
	else
	{
		r1 = this["ti"]
		ACCU = r1(r0)
		r1 = this["ri"]
		r4 = (this["M"] >> 1)
		ACCU = r1(r0, r4)
		ACCU = true
	}
	return ACCU
}
function func_unknown_314533(a0)
{
	r2 = this["ii"]
	r1 = r2[<invalid-map:65646e69]
	r0 = r1(a0)
	ACCU = r0 < 0
	if (r0 < 0)
	{
		ACCU = false
	}
	else
	{
		if (r0 === 0)
		{
			r1 = this[<invalid-map:706f70]
			ACCU = r1()
		}
		else
		{
			if (r0 === (this["M"] - 1))
			{
				r2 = this["ii"]
				r1 = r2[<invalid-map:706f70]
				ACCU = r1()
				r2 = (this["M"] - 1)
				this["M"] = (this["M"] - 1)
				ACCU = r2
			}
			else
			{
				r2 = this["ii"]
				r1 = r2[<invalid-map:696c7073]
				r6 = this["ii"]
				r5 = r6[<invalid-map:706f70]
				r5 = r5()
				r3 = r0
				ACCU = r1(r3, 1, r5)
				this["M"] = (this["M"] - 1)
				r1 = this["ti"]
				ACCU = r1(r0)
				r1 = this["ri"]
				r4 = (this["M"] >> 1)
				ACCU = r1(r0, r4)
			}
		}
		ACCU = true
	}
	return ACCU
}
function func_unknown_314472(a0)
{
	r1 = this["ii"]
	r0 = r1[<invalid-map:65646e69]
	r0 = r0(a0)
	return r0 >= 0
}
function func_unknown_314425()
{
	r0 = this["ii"]
	return r0[0]
}
function func_unknown_314285()
{
	r2 = this["M"]
	if (!r2 === 0)
	{
		r2 = this["ii"]
		r0 = r2[0]
		r3 = this["ii"]
		r2 = r3[<invalid-map:706f70]
		r1 = r2()
		this["M"] = (this["M"] - 1)
		if (this["M"])
		{
			r2 = this["ii"]
			r2[0] = r1
			r2 = this["ri"]
			r5 = (this["M"] >> 1)
			ACCU = r2(0, r5)
		}
		return r0
	}
	return undefined
}
function func_unknown_314214(a0)
{
	r1 = this["ii"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r0 = this["ti"]
	r2 = this["M"]
	ACCU = r0(r2)
	this["M"] = (this["M"] + 1)
	return undefined
}
function func_unknown_314159()
{
	this["M"] = 0
	r0 = this["ii"]
	r0["length"] = 0
	return undefined
}
function func_unknown_313960(a0, a1)
{
	r4 = this["ii"]
	r0 = r4[a0]
	while (true)
	{
		if (!a0 < a1) break
		r1 = ((a0 << 1) | 1)
		r2 = (((a0 << 1) | 1) + 1)
		r4 = this["ii"]
		r3 = r4[r1]
		if (r2 < this["M"])
		{
			r4 = this["$"]
			r7 = this["ii"]
			r7 = r7[r2]
			r4 = r4(r3, r7)
			if (r4 > 0)
			{
				r1 = r2
				r4 = this["ii"]
				r3 = r4[r1]
			}
		}
		r4 = this["$"]
		r4 = r4(r3, r0)
		if (r4 >= 0)
		{
			break
		}
		r4 = this["ii"]
		r4[a0] = r3
		a0 = r1
		ACCU = a0
	}
	r4 = this["ii"]
	r4[a0] = r0
	return undefined
}
function func_unknown_313825(a0)
{
	r3 = this["ii"]
	r0 = r3[a0]
	while (true)
	{
		if (!a0 > 0) break
		r1 = ((a0 - 1) >> 1)
		r3 = this["ii"]
		r2 = r3[r1]
		r3 = this["$"]
		r3 = r3(r2, r0)
		if (r3 <= 0)
		{
			break
		}
		r3 = this["ii"]
		r3[a0] = r2
		a0 = r1
		ACCU = a0
	}
	r3 = this["ii"]
	r3[a0] = r0
	return undefined
}
function func_unknown_313490(a0, a1, a2)
{
	r3 = Scope[517]
	if (a0 === undefined)
	{
		a0 = []
	}
	if (a1 === undefined)
	{
		a1 = func_unknown_313540
	}
	if (a2 === undefined)
	{
		a2 = true
	}
	ACCU = Scope[517][2][<invalid-map:6c6c6163](this)
	if (!Scope[517][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["$"] = a1
	if (Array[<invalid-map:72417369](a0))
	{
		ACCU = a2
		r4 = r0
		if (a2)
		{
			r6 = []
			r7 = Scope[1][500](a0)
			ACCU = Scope[1][501](r6, r7, false)
		}
		else
		{
			ACCU = a0
		}
		r4["ii"] = ACCU
	}
	else
	{
		r0["ii"] = []
		Scope[518][2] = r0
		r4 = a0[<invalid-map:45726f66]
		ACCU = r4(func_unknown_313704)
	}
	r5 = r0["ii"]
	r0["M"] = r5["length"]
	r1 = (r0["M"] >> 1)
	r2 = ((r0["M"] - 1) >> 1)
	while (true)
	{
		if (!r2 >= 0) break
		r4 = r0["ri"]
		ACCU = r4(r2, r1)
		r2--
		r2 = r2
	}
	return r0
}
function func_unknown_313704(a0)
{
	ACCU = Scope[518][2]["ii"][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_313540(a0, a1)
{
	ACCU = a0 > a1
	if (a0 > a1)
	{
		ACCU = -1
	}
	else
	{
		ACCU = a0 < a1
		if (a0 < a1)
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
function func_unknown_313269(a0, a1, a2)
{
	r3 = unmapped(a0)
	if (a2)
	r4 = r3["length"]
		|| (r4 === 2)
	{
		r0 = 0
		r1 = a1["length"]
		while (true)
		{
			if (!r0 < r1) break
			ACCU = r2
			if (!r2)
			{
				ACCU = !(r0 in a1)
			}
			if (!ACCU) continue
			if (!r2)
			{
				r6 = a1
				r8 = r0
				r2 = Array["prototype"][<invalid-map:63696c73][<invalid-map:6c6c6163](r6, 0, r8)
			}
			r6 = a1[r0]
			r2[r0] = a1[r0]
			ACCU = r6
			r0++
			r0 = r0
		}
	}
	r4 = a0[<invalid-map:636e6f63]
	ACCU = r2
	r5 = a0
	if (!r2)
	{
		ACCU = Array["prototype"][<invalid-map:63696c73][<invalid-map:6c6c6163](a1)
	}
	r6 = ACCU
	return r4(r6)
}
function func_unknown_312986(a0, a1)
{
	ACCU = typeof(Symbol) == "function"
	if (typeof(Symbol) == "function")
	{
		ACCU = a0[Symbol[<invalid-map:72657469]]
	}
	r0 = ACCU
	if (!ACCU)
	{
		return a0
	}
	r5 = r0[<invalid-map:6c6c6163]
	r1 = r5(a0)
	r3 = []
	ACCU = null
	r7 = null
	r8 = <context>
	try
	{
		r9 = <context>
		try
		{
			while (true)
			{
				ACCU = a1
				if (!a1 == undefined)
				{
					r10 = Number(a1)
					Number(a1)--
					a1 = Number(a1)
					if (!r10 > 0) break
					r10 = r1["next"]
					r2 = r10()
					if (r2["done"]) break
					r10 = r3[<invalid-map:68737570]
					r12 = r2["value"]
					ACCU = r10(r12)
				}
			}
			catch
			{
				r10 = ACCU
				ACCU = null
				r10 = Scope[1]
				{"error": <uninitialized_value}["error"] = Scope[519][2]
				ACCU = Scope[1]
				ACCU = {"error": <uninitialized_value}
			}
			ACCU = -1
			r6 = -1
			r5 = -1
		}
	}
	catch
	{
		r6 = ACCU
		r5 = 0
		r7 = null
	}
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		ACCU = r2
		if (r2)
		{
			if (!(r2["done"]))
			{
				r0 = r1["return"]
				if (r1["return"])
				{
					r13 = r0[<invalid-map:6c6c6163]
					ACCU = r13(r1)
					r10 = -1
					r9 = -1
				}
			}
		}
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (r4)
	{
		throw r4["error"]
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	if (r5 === 0)
	{
		ACCU = r7
		throw r6
	}
	return r3
}
function func_unknown_312511()
{
	r0 = Scope[1]
	Scope[520][2] = func_unknown_312528
	return func_unknown_312736
}
function func_unknown_312736(a0, a1)
{
	r1 = Scope[520]
	Scope[521][2] = a0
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
	ACCU = Scope[520][2](Scope[521][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_312879["prototype"] = a1["prototype"]
		ACCU = func_unknown_312879
		ACCU = new func_unknown_312879(func_unknown_312879)
	}
	Scope[521][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_312879()
{
	this["constructor"] = Scope[521][2]
	return undefined
}
function func_unknown_312528(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_312606
		}
		if (!ACCU)
		{
			ACCU = func_unknown_312636
		}
	}
	Scope[520][2] = ACCU
	return Scope[520][2](a0, a1)
}
function func_unknown_312636(a0, a1)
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
function func_unknown_312606(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_311917(a0)
{
	r1 = Scope[1]
	Scope[522][2] = a0
	ACCU = Scope[1][498](func_unknown_311939, Scope[522][2])
	func_unknown_311939["prototype"][<invalid-map:61656c63] = func_unknown_312085
	func_unknown_311939["prototype"][<invalid-map:68737570] = func_unknown_312141
	func_unknown_311939["prototype"][<invalid-map:706f70] = func_unknown_312363
	func_unknown_311939["prototype"]["front"] = func_unknown_312452
	return func_unknown_311939
}
function func_unknown_312452()
{
	r0 = this["M"]
	if (!r0 === 0)
	{
		r0 = this[<invalid-map:7474]
		return r0[this["A"]]
	}
	return undefined
}
function func_unknown_312363()
{
	r1 = this["M"]
	if (!r1 === 0)
	{
		r1 = this[<invalid-map:7474]
		r3 = Number(this["A"])
		Number(this["A"])++
		r4 = Number(this["A"])
		this["A"] = Number(this["A"])
		r0 = r1[r3]
		this["M"] = (this["M"] - 1)
		return r0
	}
	return undefined
}
function func_unknown_312141(a0)
{
	r3 = this[<invalid-map:7474]
	r0 = r3["length"]
	r3 = this["A"]
	r3 = (r3 / r0)
	if (r3 > 0.5)
	r3 = this["A"]
	r3 = (r3 + this["M"])
		&& (r3 >= r0)
		&& (r0 > 4096)
	{
		r1 = this["M"]
		r2 = 0
		while (true)
		{
			if (!r2 < r1) break
			r3 = this[<invalid-map:7474]
			r5 = this[<invalid-map:7474]
			r6 = this["A"]
			r3[r2] = r5[(r6 + r2)]
			r2++
			r2 = r2
		}
		this["A"] = 0
		r3 = this[<invalid-map:7474]
		r4 = this["M"]
		r3[r4] = a0
	}
	else
	{
		r3 = this[<invalid-map:7474]
		r4 = this["A"]
		r4 = (r4 + this["M"])
		r3[r4] = a0
	}
	this["M"]++
	r4 = this["M"]
	this["M"] = this["M"]
	return r4
}
function func_unknown_312085()
{
	this[<invalid-map:7474] = []
	this["A"] = 0
	this["M"] = 0
	return undefined
}
function func_unknown_311939(a0)
{
	r1 = Scope[522]
	if (a0 === undefined)
	{
		a0 = []
	}
	ACCU = Scope[522][2][<invalid-map:6c6c6163](this)
	if (!Scope[522][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["A"] = 0
	r0[<invalid-map:7474] = []
	Scope[523][2] = r0
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_312034)
	return r0
}
function func_unknown_312034(a0)
{
	ACCU = Scope[523][2][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_311442()
{
	r0 = Scope[1]
	Scope[524][2] = func_unknown_311459
	return func_unknown_311667
}
function func_unknown_311667(a0, a1)
{
	r1 = Scope[524]
	Scope[525][2] = a0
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
	ACCU = Scope[524][2](Scope[525][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_311810["prototype"] = a1["prototype"]
		ACCU = func_unknown_311810
		ACCU = new func_unknown_311810(func_unknown_311810)
	}
	Scope[525][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_311810()
{
	this["constructor"] = Scope[525][2]
	return undefined
}
function func_unknown_311459(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_311537
		}
		if (!ACCU)
		{
			ACCU = func_unknown_311567
		}
	}
	Scope[524][2] = ACCU
	return Scope[524][2](a0, a1)
}
function func_unknown_311567(a0, a1)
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
function func_unknown_311537(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_311042(a0)
{
	r1 = Scope[1]
	Scope[526][2] = a0
	ACCU = Scope[1][497](func_unknown_311064, Scope[526][2])
	func_unknown_311064["prototype"][<invalid-map:61656c63] = func_unknown_311204
	func_unknown_311064["prototype"][<invalid-map:68737570] = func_unknown_311253
	func_unknown_311064["prototype"][<invalid-map:706f70] = func_unknown_311322
	func_unknown_311064["prototype"][<undefined] = func_unknown_311395
	return func_unknown_311064
}
function func_unknown_311395()
{
	r0 = this["nt"]
	return r0[(this["M"] - 1)]
}
function func_unknown_311322()
{
	r0 = this["M"]
	if (!r0 === 0)
	{
		this["M"] = (this["M"] - 1)
		r1 = this["nt"]
		r0 = r1[<invalid-map:706f70]
		return r0()
	}
	return undefined
}
function func_unknown_311253(a0)
{
	r1 = this["nt"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	this["M"] = (this["M"] + 1)
	return this["M"]
}
function func_unknown_311204()
{
	this["M"] = 0
	this["nt"] = []
	return undefined
}
function func_unknown_311064(a0)
{
	r1 = Scope[526]
	if (a0 === undefined)
	{
		a0 = []
	}
	ACCU = Scope[526][2][<invalid-map:6c6c6163](this)
	if (!Scope[526][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["nt"] = []
	Scope[527][2] = r0
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_311153)
	return r0
}
function func_unknown_311153(a0)
{
	ACCU = Scope[527][2][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_310567()
{
	r0 = Scope[1]
	Scope[528][2] = func_unknown_310584
	return func_unknown_310792
}
function func_unknown_310792(a0, a1)
{
	r1 = Scope[528]
	Scope[529][2] = a0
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
	ACCU = Scope[528][2](Scope[529][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_310935["prototype"] = a1["prototype"]
		ACCU = func_unknown_310935
		ACCU = new func_unknown_310935(func_unknown_310935)
	}
	Scope[529][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_310935()
{
	this["constructor"] = Scope[529][2]
	return undefined
}
function func_unknown_310584(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_310662
		}
		if (!ACCU)
		{
			ACCU = func_unknown_310692
		}
	}
	Scope[528][2] = ACCU
	return Scope[528][2](a0, a1)
}
function func_unknown_310692(a0, a1)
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
function func_unknown_310662(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_310470(a0)
{
	r1 = Scope[1]
	Scope[530][2] = a0
	ACCU = Scope[1][496](func_unknown_310492, Scope[530][2])
	return func_unknown_310492
}
function func_unknown_310492()
{
	r0 = unmapped(a0)
	ACCU = !(Scope[530][2] === null)
	if (!(Scope[530][2] === null))
	{
		ACCU = Scope[530][2]["apply"](this, r0)
	}
	if (!ACCU)
	{
		ACCU = this
	}
	return ACCU
}
function func_unknown_310225()
{
	r4 = "length"
	{"get": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_310313
	ACCU = Object["defineProperty"](func_unknown_310238["prototype"], r4, {"get": <uninitialized_value, "enumerable": <false, "configurable": <true})
	func_unknown_310238["prototype"]["size"] = func_unknown_310388
	func_unknown_310238["prototype"]["empty"] = func_unknown_310432
	return func_unknown_310238
}
function func_unknown_310432()
{
	r0 = this["M"]
	return r0 === 0
}
function func_unknown_310388()
{
	return this["M"]
}
function func_unknown_310313()
{
	return this["M"]
}
function func_unknown_310238()
{
	this["M"] = 0
	return undefined
}
function func_unknown_310095()
{
	func_unknown_310108["prototype"]["equals"] = func_unknown_310184
	return func_unknown_310108
}
function func_unknown_310184(a0)
{
	r0 = this["o"]
	return r0 === a0["o"]
}
function func_unknown_310108(a0)
{
	if (a0 === undefined)
	{
		a0 = 0
	}
	this["iteratorType"] = a0
	return undefined
}
function func_unknown_309620()
{
	r0 = Scope[1]
	Scope[531][2] = func_unknown_309637
	return func_unknown_309845
}
function func_unknown_309845(a0, a1)
{
	r1 = Scope[531]
	Scope[532][2] = a0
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
	ACCU = Scope[531][2](Scope[532][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_309988["prototype"] = a1["prototype"]
		ACCU = func_unknown_309988
		ACCU = new func_unknown_309988(func_unknown_309988)
	}
	Scope[532][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_309988()
{
	this["constructor"] = Scope[532][2]
	return undefined
}
function func_unknown_309637(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_309715
		}
		if (!ACCU)
		{
			ACCU = func_unknown_309745
		}
	}
	Scope[531][2] = ACCU
	return Scope[531][2](a0, a1)
}
function func_unknown_309745(a0, a1)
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
function func_unknown_309715(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_308907(a0)
{
	r14 = Scope[1][486]
	r12 = this
	r11 = Scope[1][13](r12, Scope[1][475], Scope[1][486])
	r10 = r11[<invalid-map:6c6c6163]
	r13 = {"allowStale": <true}
	r12 = r10(this, {"allowStale": <true})
	r11 = GetIterator(r12)
	r10 = r11["next"]
	r12 = false
	ACCU = null
	r15 = null
	r16 = <context>
	try
	{
		while (true)
		{
			r12 = true
			r17 = r10()
			if (r17["done"]) break
			r17 = r17["value"]
			r12 = false
			r3 = r17
			r7 = r3
			r17 = Scope[1][10](this, Scope[1][462])
			r8 = r17[r3]
			r19 = this
			r18 = Scope[1][13](r19, Scope[1][475], Scope[1][490])
			r17 = r18[<invalid-map:6c6c6163]
			ACCU = r17(this, r8)
			if (r17(this, r8))
			{
				r18 = r8["__abortController"]
				r17 = r18["abort"]
				r20 = "deleted"
				ACCU = Error
				r19 = new Error(r20)
				ACCU = r17(r19)
				continue
				r17 = Scope[1][10](this, Scope[1][461])
				r9 = r17[r7]
				if (Scope[1][10](this, Scope[1][472]))
				{
					r0 = Scope[1][10](this, Scope[1][454])
					if (!Scope[1][10](this, Scope[1][454]) == null)
					{
						r17 = r0[<invalid-map:6c6c6163]
						r18 = r0
						r19 = this
						r20 = r8
						r21 = r9
						r22 = a0
						ACCU = r17(r19, r20, r21, r22)
						if (!Scope[1][10](this, Scope[1][474])) continue
						r1 = Scope[1][10](this, Scope[1][468])
						if (Scope[1][10](this, Scope[1][468]) == null) continue
						r17 = r1[<invalid-map:68737570]
						[0, 0, 0][0] = r8
						[0, 0, 0][1] = r9
						[0, 0, 0][2] = a0
						ACCU = r17([0, 0, 0])
					}
					r14 = -1
					r13 = -1
				}
			}
		}
	}
	catch
	{
		r14 = ACCU
		r13 = 0
		r15 = null
	}
	if (!r12)
	{
		r17 = <context>
		try
		{
			if (!r11["return"] == undefined)
			{
				r18 = r11["return"]
				ACCU = r18()
			}
			catch {}
		}
	}
	if (r13 === 0)
	{
		ACCU = r15
		throw r14
	}
	r11 = Scope[1][10](this, Scope[1][460])
	r10 = r11[<invalid-map:61656c63]
	ACCU = r10()
	r11 = Scope[1][10](this, Scope[1][462])
	r10 = r11[<invalid-map:6c6c6966]
	r12 = undefined
	ACCU = r10(r12)
	r11 = Scope[1][10](this, Scope[1][461])
	r10 = r11[<invalid-map:6c6c6966]
	r12 = undefined
	ACCU = r10(r12)
	if (Scope[1][10](this, Scope[1][471]))
	{
		if (Scope[1][10](this, Scope[1][470]))
		{
			r11 = Scope[1][10](this, Scope[1][471])
			r10 = r11[<invalid-map:6c6c6966]
			ACCU = r10(0)
			r11 = Scope[1][10](this, Scope[1][470])
			r10 = r11[<invalid-map:6c6c6966]
			ACCU = r10(0)
		}
	}
	if (Scope[1][10](this, Scope[1][469]))
	{
		r11 = Scope[1][10](this, Scope[1][469])
		r10 = r11[<invalid-map:6c6c6966]
		ACCU = r10(0)
	}
	r11 = this
	ACCU = Scope[1][12](r11, Scope[1][465], 0)
	r11 = this
	ACCU = Scope[1][12](r11, Scope[1][466], 0)
	r10 = Scope[1][10](this, Scope[1][467])
	r10["length"] = 0
	r11 = this
	ACCU = Scope[1][12](r11, Scope[1][459], 0)
	r11 = this
	ACCU = Scope[1][12](r11, Scope[1][458], 0)
	if (Scope[1][10](this, Scope[1][474]))
	{
		if (Scope[1][10](this, Scope[1][468]))
		{
			r4 = Scope[1][10](this, Scope[1][468])
			r5 = undefined
			while (true)
			{
				ACCU = r4 == null
				if (r4 == null)
				{
					ACCU = undefined
				}
				else
				{
					r10 = r4[<invalid-map:66696873]
					ACCU = r10()
				}
				r5 = ACCU
				if (!ACCU) break
				r2 = Scope[1][10](this, Scope[1][455])
				if (Scope[1][10](this, Scope[1][455]) == null) continue
				r10 = r2[<invalid-map:6c6c6163]
				r11 = r2
				r12 = this
				r13 = r5
				ACCU = r10.call(r11, r12, ...r13)
			}
		}
	}
	return undefined
}
