function func_unknown_351997(a0)
{
	r0 = a0["L"]
	r1 = a0["m"]
	r0["m"] = r1
	r1["L"] = r0
	if (a0 === this["H"])
	{
		this["H"] = r1
		ACCU = r1
	}
	if (a0 === this["l"])
	{
		this["l"] = r0
		ACCU = r0
	}
	this["M"] = (this["M"] - 1)
	return undefined
}
function func_unknown_351822()
{
	ACCU = Scope[435][2][<invalid-map:6c6c6163](this)
	if (!Scope[435][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["_"] = []
	r0["I"] = {}
	r3 = "@@HASH_TAG"
	r0["HASH_TAG"] = Symbol(r3)
	r3 = r0["I"]
	ACCU = Object["setPrototypeOf"](r3, null)
	r0["h"] = {}
	r1 = r0["h"]
	r2 = r0["h"]
	r5 = r0["h"]
	r0["l"] = r0["h"]
	r0["H"] = r5
	r2["m"] = r5
	r1["L"] = r5
	return r0
}
function func_unknown_351396(a0)
{
	r1 = Scope[1]
	Scope[437][2] = a0
	ACCU = Scope[1][535](func_unknown_351418, Scope[437][2])
	return func_unknown_351418
}
function func_unknown_351418(a0, a1, a2)
{
	ACCU = Scope[437][2][<invalid-map:6c6c6163](this, a2)
	if (!Scope[437][2][<invalid-map:6c6c6163](this, a2))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["o"] = a0
	r0["h"] = a1
	r1 = r0["iteratorType"]
	if (r1 === 0)
	{
		r0["pre"] = func_unknown_351506
		r0["next"] = func_unknown_351577
		ACCU = func_unknown_351577
	}
	else
	{
		r0["pre"] = func_unknown_351647
		r0["next"] = func_unknown_351718
		ACCU = func_unknown_351718
	}
	return r0
}
function func_unknown_351718()
{
	r0 = this["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r1 = this["o"]
	this["o"] = r1["L"]
	return this
}
function func_unknown_351647()
{
	r0 = this["o"]
	r0 = r0["m"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r1 = this["o"]
	this["o"] = r1["m"]
	return this
}
function func_unknown_351577()
{
	r0 = this["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r1 = this["o"]
	this["o"] = r1["m"]
	return this
}
function func_unknown_351506()
{
	r0 = this["o"]
	r0 = r0["L"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r1 = this["o"]
	this["o"] = r1["L"]
	return this
}
function func_unknown_350921()
{
	r0 = Scope[1]
	Scope[438][2] = func_unknown_350938
	return func_unknown_351146
}
function func_unknown_351146(a0, a1)
{
	r1 = Scope[438]
	Scope[439][2] = a0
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
	ACCU = Scope[438][2](Scope[439][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_351289["prototype"] = a1["prototype"]
		ACCU = func_unknown_351289
		ACCU = new func_unknown_351289(func_unknown_351289)
	}
	Scope[439][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_351289()
{
	this["constructor"] = Scope[439][2]
	return undefined
}
function func_unknown_350938(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_351016
		}
		if (!ACCU)
		{
			ACCU = func_unknown_351046
		}
	}
	Scope[438][2] = ACCU
	return Scope[438][2](a0, a1)
}
function func_unknown_351046(a0, a1)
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
function func_unknown_351016(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_349266(a0)
{
	r1 = Scope[1]
	Scope[440][2] = a0
	ACCU = Scope[1][530](func_unknown_349288, Scope[440][2])
	func_unknown_349288["prototype"]["P"] = func_unknown_349434
	func_unknown_349288["prototype"]["begin"] = func_unknown_349667
	func_unknown_349288["prototype"]["end"] = func_unknown_349739
	func_unknown_349288["prototype"]["rBegin"] = func_unknown_349804
	func_unknown_349288["prototype"]["rEnd"] = func_unknown_349879
	func_unknown_349288["prototype"]["front"] = func_unknown_349945
	func_unknown_349288["prototype"]["back"] = func_unknown_350021
	func_unknown_349288["prototype"]["lowerBound"] = func_unknown_350103
	func_unknown_349288["prototype"]["upperBound"] = func_unknown_350191
	func_unknown_349288["prototype"]["reverseLowerBound"] = func_unknown_350286
	func_unknown_349288["prototype"]["reverseUpperBound"] = func_unknown_350381
	func_unknown_349288["prototype"]["setElement"] = func_unknown_350469
	func_unknown_349288["prototype"][<invalid-map:646e6966] = func_unknown_350524
	func_unknown_349288["prototype"]["getElementByKey"] = func_unknown_350617
	func_unknown_349288["prototype"]["union"] = func_unknown_350682
	func_unknown_349288["prototype"][Symbol[<invalid-map:72657469]] = func_unknown_350797
	return func_unknown_349288
}
function func_unknown_350797()
{
	r0 = this["P"]
	r2 = this["W"]
	return r0(r2)
}
function func_unknown_350682(a0)
{
	r0 = Scope[440]
	Scope[441][2] = this
	r1 = a0[<invalid-map:45726f66]
	ACCU = r1(func_unknown_350722)
	return this["M"]
}
function func_unknown_350722(a0)
{
	r2 = a0[0]
	r3 = a0[1]
	ACCU = Scope[441][2]["setElement"](r2, r3)
	return undefined
}
function func_unknown_350617(a0)
{
	r1 = this["g"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	return r0["p"]
}
function func_unknown_350524(a0)
{
	r1 = this["g"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][533]
	r2 = r0
	r4 = this
	return new Scope[1][533](r2, r3, r4)
}
function func_unknown_350469(a0, a1, a2)
{
	r0 = this["v"]
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	return r0(r2, r3, r4)
}
function func_unknown_350381(a0)
{
	r1 = this["Z"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][533]
	r2 = r0
	r4 = this
	return new Scope[1][533](r2, r3, r4)
}
function func_unknown_350286(a0)
{
	r1 = this["Y"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][533]
	r2 = r0
	r4 = this
	return new Scope[1][533](r2, r3, r4)
}
function func_unknown_350191(a0)
{
	r1 = this["X"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][533]
	r2 = r0
	r4 = this
	return new Scope[1][533](r2, r3, r4)
}
function func_unknown_350103(a0)
{
	r1 = this["U"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][533]
	r2 = r0
	r4 = this
	return new Scope[1][533](r2, r3, r4)
}
function func_unknown_350021()
{
	r1 = this["M"]
	if (!r1 === 0)
	{
		r1 = this["h"]
		r0 = r1["N"]
		[0, 0][0] = r0["u"]
		[0, 0][1] = r0["p"]
		return [0, 0]
	}
	return undefined
}
function func_unknown_349945()
{
	r1 = this["M"]
	if (!r1 === 0)
	{
		r1 = this["h"]
		r0 = r1["K"]
		[0, 0][0] = r0["u"]
		[0, 0][1] = r0["p"]
		return [0, 0]
	}
	return undefined
}
function func_unknown_349879()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][533]
	r3 = this
	return new Scope[1][533](r1, r2, r3, 1)
}
function func_unknown_349804()
{
	r1 = this["h"]
	ACCU = r1["N"]
	if (!r1["N"])
	{
		ACCU = this["h"]
	}
	r1 = ACCU
	r2 = this["h"]
	ACCU = Scope[1][533]
	r3 = this
	return new Scope[1][533](r1, r2, r3, 1)
}
function func_unknown_349739()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][533]
	r3 = this
	return new Scope[1][533](r1, r2, r3)
}
function func_unknown_349667()
{
	r1 = this["h"]
	ACCU = r1["K"]
	if (!r1["K"])
	{
		ACCU = this["h"]
	}
	r1 = ACCU
	r2 = this["h"]
	ACCU = Scope[1][533]
	r3 = this
	return new Scope[1][533](r1, r2, r3)
}
function func_unknown_349434(a0)
{
	r0 = Scope[440]
	Scope[442][2] = a0
	return Scope[1][531](this, func_unknown_349461)
}
function func_unknown_349461(a0)
{
	r0 = a0["label"]
	CASE_1 = r0 === 1
	CASE_2 = r0 === 2
	CASE_3 = r0 === 3
	switch ()
	case r0 === 0:
	{
		ACCU = Scope[442][2]
		if (Scope[442][2] == undefined)
		{
			ACCU = [2]
		}
		else
		{
			r3 = this["P"]
			r3 = r3(Scope[442][2]["K"])
			[5, 0][1] = Scope[1][532](r3)
			ACCU = [5, 0]
		}
		return ACCU
	}
	case CASE_1:
	{
		r0 = a0["sent"]
		ACCU = r0()
		[0, 0][0] = Scope[442][2]["u"]
		[0, 0][1] = Scope[442][2]["p"]
		[4, 0][1] = [0, 0]
		return [4, 0]
	}
	case CASE_2:
	{
		r0 = a0["sent"]
		ACCU = r0()
		r3 = this["P"]
		r3 = r3(Scope[442][2]["N"])
		[5, 0][1] = Scope[1][532](r3)
		return [5, 0]
	}
	case CASE_3:
	{
		r0 = a0["sent"]
		ACCU = r0()
		return [2]
	}
	default:
	{}
	return undefined
}
function func_unknown_349288(a0, a1, a2)
{
	r1 = Scope[440]
	if (a0 === undefined)
	{
		a0 = []
	}
	r4 = this
	r5 = a1
	r6 = a2
	ACCU = Scope[440][2][<invalid-map:6c6c6163](r4, r5, r6)
	if (!Scope[440][2][<invalid-map:6c6c6163](r4, r5, r6))
	{
		ACCU = this
	}
	r0 = ACCU
	Scope[443][2] = ACCU
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_349373)
	return r0
}
function func_unknown_349373(a0)
{
	r2 = a0[0]
	r3 = a0[1]
	ACCU = Scope[443][2]["setElement"](r2, r3)
	return undefined
}
function func_unknown_348760(a0)
{
	r0 = Scope[1]
	Scope[444][2] = a0
	Scope[444][3] = func_unknown_348782
	ACCU = Scope[1][530](Scope[444][3], Scope[444][2])
	r4 = "pointer"
	{"get": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_348910
	ACCU = Object["defineProperty"](Scope[444][3]["prototype"], r4, {"get": <uninitialized_value, "enumerable": <false, "configurable": <true})
	Scope[444][3]["prototype"]["copy"] = func_unknown_349183
	return Scope[444][3]
}
function func_unknown_349183()
{
	r1 = this["o"]
	r2 = this["h"]
	r3 = this["container"]
	r4 = this["iteratorType"]
	ACCU = Scope[444][3]
	return new Scope[444][3](r1, r2, r3, r4)
}
function func_unknown_348910()
{
	r0 = Scope[444]
	r1 = this["o"]
	if (r1 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	Scope[445][2] = this
	r2 = []
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_348979
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_349046
	ACCU = Proxy
	return new Proxy(r2, {"get": <uninitialized_value, "set": <uninitialized_value})
}
function func_unknown_349046(a0, a1, a2)
{
	if (!a1 === "1")
	{
		r1 = "props must be 1"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	Scope[445][2]["o"]["p"] = a2
	return true
}
function func_unknown_348979(a0, a1)
{
	if (a1 === "0")
	{
		return Scope[445][2]["o"]["u"]
	}
	if (a1 === "1")
	{
		return Scope[445][2]["o"]["p"]
	}
	return undefined
}
function func_unknown_348782(a0, a1, a2, a3)
{
	r3 = this
	r4 = a0
	r5 = a1
	r6 = a3
	ACCU = Scope[444][2][<invalid-map:6c6c6163](r3, r4, r5, r6)
	if (!Scope[444][2][<invalid-map:6c6c6163](r3, r4, r5, r6))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["container"] = a2
	return r0
}
function func_unknown_348459(a0)
{
	r2 = Scope[1]
	Scope[446][2] = a0
	ACCU = typeof(Symbol) == "function"
	if (typeof(Symbol) == "function")
	{
		ACCU = Symbol[<invalid-map:72657469]
	}
	r0 = ACCU
	if (ACCU)
	{
		ACCU = Scope[446][2][r0]
	}
	r1 = ACCU
	Scope[446][3] = 0
	if (r1)
	{
		r3 = r1[<invalid-map:6c6c6163]
		return r3(Scope[446][2])
	}
	if (Scope[446][2])
	{
		if (typeof(Scope[446][2]["length"]) == "number")
		{
			{"next": <uninitialized_value}["next"] = func_unknown_348600
			return {"next": <uninitialized_value}
		}
	}
	ACCU = r0
	if (r0)
	{
		ACCU = "Object is not iterable."
	}
	else
	{
		ACCU = "Symbol.iterator is not defined."
	}
	r4 = ACCU
	ACCU = TypeError
	throw new TypeError(r4)
}
function func_unknown_348600()
{
	if (Scope[446][2])
	{
		if (Scope[446][3] >= Scope[446][2]["length"])
		{
			Scope[446][2] = undefined
		}
	}
	ACCU = Scope[446][2]
	if (Scope[446][2])
	{
		r2 = Number(Scope[446][3])
		Number(Scope[446][3])++
		Scope[446][3] = Number(Scope[446][3])
		ACCU = Scope[446][2][r2]
	}
	{"value": <uninitialized_value, "done": <uninitialized_value}["value"] = ACCU
	{"value": <uninitialized_value, "done": <uninitialized_value}["done"] = !(Scope[446][2])
	return {"value": <uninitialized_value, "done": <uninitialized_value}
}
function func_unknown_347392(a0, a1)
{
	r2 = Scope[1]
	Scope[447][3] = a0
	Scope[447][2] = a1
	Scope[447][8] = func_unknown_347665
	{"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}["sent"] = func_unknown_347426
	Scope[447][4] = {"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["next"] = func_unknown_347615(0)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["throw"] = func_unknown_347615(1)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["return"] = func_unknown_347615(2)
	if (typeof(Symbol) == "function")
	{
		{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}[Symbol[<invalid-map:72657469]] = func_unknown_347586
		ACCU = func_unknown_347586
	}
	return {"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}
}
function func_unknown_347586()
{
	return this
}
function func_unknown_347426()
{
	if ((Scope[447][7][0] & 1))
	{
		throw Scope[447][7][1]
	}
	return Scope[447][7][1]
}
function func_unknown_347665(a0)
{
	if (Scope[447][5])
	{
		r1 = "Generator is already executing."
		ACCU = TypeError
		throw new TypeError(r1)
	}
	while (true)
	{
		if (!Scope[447][4]) break
		ACCU = null
		r2 = null
		r3 = <context>
		try
		{
			r4 = <context>
			try
			{
				Scope[447][5] = 1
				if (Scope[447][6])
				ACCU = (a0[0] & 2)
				if ((a0[0] & 2))
				{
					ACCU = Scope[447][6]["return"]
				}
				else
				{
					if (a0[0])
					{
						if (!Scope[447][6]["throw"])
						{
							Scope[447][7] = Scope[447][6]["return"]
							if (Scope[447][6]["return"])
							{
								ACCU = Scope[447][7][<invalid-map:6c6c6163](Scope[447][6])
								ACCU = 0
							}
							else
							{
								Scope[447][7] = Scope[447][6]["next"]
									&& (Scope[447][6]["next"])
								r8 = a0[1]
								Scope[447][7] = Scope[447][7][<invalid-map:6c6c6163](Scope[447][6], r8)
								r5 = Scope[447][7][<invalid-map:6c6c6163](Scope[447][6], r8)
									&& (!r5["done"])
								{
									r1 = Scope[447][7]
									r0 = 1
								}
								else
								{
									Scope[447][6] = 0
									if (Scope[447][7])
									{
										[0, 0][0] = (a0[0] & 2)
										[0, 0][1] = Scope[447][7]["value"]
										a0 = [0, 0]
										ACCU = [0, 0]
										switch ()
										case [0, 0][0] === 0:
										case [0, 0][0] === 1:
										{
											Scope[447][7] = [0, 0]
											break
										}
										case [0, 0][0] === 4:
										{
											Scope[447][4]["label"]++
											Scope[447][4]["label"] = Scope[447][4]["label"]
											{"value": <uninitialized_value, "done": <false}["value"] = [0, 0][1]
											r1 = {"value": <uninitialized_value, "done": <false}
											r0 = 1
											break
										}
										case [0, 0][0] === 5:
										{
											Scope[447][4]["label"]++
											Scope[447][4]["label"] = Scope[447][4]["label"]
											Scope[447][6] = [0, 0][1]
											a0 = [0]
											r1 = 2
											r0 = 2
											break
										}
										case [0, 0][0] === 7:
										{
											a0 = Scope[447][4]["ops"][<invalid-map:706f70]()
											ACCU = Scope[447][4]["trys"][<invalid-map:706f70]()
											r1 = 3
											r0 = 3
											break
										}
										default:
										{
											Scope[447][7] = Scope[447][4]["trys"]
											if (Scope[447][7]["length"] > 0)
											{
												Scope[447][7] = Scope[447][7][(Scope[447][7]["length"] - 1)]
												if (!Scope[447][7][(Scope[447][7]["length"] - 1)])
												{
													r5 = a0[0]
													if (r5 === 6)
													r5 = a0[0]
														|| (r5 === 2)
													{
														Scope[447][4] = 0
														r1 = 4
														r0 = 4
														break
														r5 = a0[0]
														if (r5 === 3)
															&& (!Scope[447][7])
														r5 = a0[1]
															|| (r5 > Scope[447][7][0])
														r5 = a0[1]
															&& (r5 < Scope[447][7][3])
														{
															Scope[447][4]["label"] = a0[1]
														}
														else
														{
															r5 = a0[0]
															if (r5 === 6)
																&& (Scope[447][4]["label"] < Scope[447][7][1])
															{
																Scope[447][4]["label"] = Scope[447][7][1]
																Scope[447][7] = a0
															}
															else
															{
																if (Scope[447][7])
																	&& (Scope[447][4]["label"] < Scope[447][7][2])
																{
																	Scope[447][4]["label"] = Scope[447][7][2]
																	ACCU = Scope[447][4]["ops"][<invalid-map:68737570](a0)
																}
																else
																{
																	if (Scope[447][7][2])
																	{
																		ACCU = Scope[447][4]["ops"][<invalid-map:706f70]()
																		ACCU = Scope[447][4]["trys"][<invalid-map:706f70]()
																		r1 = 5
																		r0 = 5
																		break
																		a0 = Scope[447][2][<invalid-map:6c6c6163](Scope[447][3], Scope[447][4])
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
				r5 = Scope[447]
				[6, 0][1] = Scope[448][2]
				a0 = [6, 0]
				Scope[447][6] = 0
				ACCU = Scope[447]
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
		Scope[447][7] = 0
		Scope[447][5] = 0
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
function func_unknown_347615(a0)
{
	r0 = Scope[447]
	Scope[449][2] = a0
	return func_unknown_347634
}
function func_unknown_347634(a0)
{
	[0, 0][0] = Scope[449][2]
	[0, 0][1] = a0
	return Scope[447][8]([0, 0])
}
function func_unknown_346917()
{
	r0 = Scope[1]
	Scope[450][2] = func_unknown_346934
	return func_unknown_347142
}
function func_unknown_347142(a0, a1)
{
	r1 = Scope[450]
	Scope[451][2] = a0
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
	ACCU = Scope[450][2](Scope[451][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_347285["prototype"] = a1["prototype"]
		ACCU = func_unknown_347285
		ACCU = new func_unknown_347285(func_unknown_347285)
	}
	Scope[451][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_347285()
{
	this["constructor"] = Scope[451][2]
	return undefined
}
function func_unknown_346934(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_347012
		}
		if (!ACCU)
		{
			ACCU = func_unknown_347042
		}
	}
	Scope[450][2] = ACCU
	return Scope[450][2](a0, a1)
}
function func_unknown_347042(a0, a1)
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
function func_unknown_347012(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_345474(a0)
{
	r1 = Scope[1]
	Scope[452][2] = a0
	ACCU = Scope[1][526](func_unknown_345496, Scope[452][2])
	func_unknown_345496["prototype"]["P"] = func_unknown_345630
	func_unknown_345496["prototype"]["begin"] = func_unknown_345857
	func_unknown_345496["prototype"]["end"] = func_unknown_345929
	func_unknown_345496["prototype"]["rBegin"] = func_unknown_345994
	func_unknown_345496["prototype"]["rEnd"] = func_unknown_346069
	func_unknown_345496["prototype"]["front"] = func_unknown_346135
	func_unknown_345496["prototype"]["back"] = func_unknown_346198
	func_unknown_345496["prototype"]["insert"] = func_unknown_346263
	func_unknown_345496["prototype"][<invalid-map:646e6966] = func_unknown_346321
	func_unknown_345496["prototype"]["lowerBound"] = func_unknown_346409
	func_unknown_345496["prototype"]["upperBound"] = func_unknown_346497
	func_unknown_345496["prototype"]["reverseLowerBound"] = func_unknown_346592
	func_unknown_345496["prototype"]["reverseUpperBound"] = func_unknown_346687
	func_unknown_345496["prototype"]["union"] = func_unknown_346770
	func_unknown_345496["prototype"][Symbol[<invalid-map:72657469]] = func_unknown_346873
	return func_unknown_345496
}
function func_unknown_346873()
{
	r0 = this["P"]
	r2 = this["W"]
	return r0(r2)
}
function func_unknown_346770(a0)
{
	r0 = Scope[452]
	Scope[453][2] = this
	r1 = a0[<invalid-map:45726f66]
	ACCU = r1(func_unknown_346810)
	return this["M"]
}
function func_unknown_346810(a0)
{
	ACCU = Scope[453][2]["insert"](a0)
	return undefined
}
function func_unknown_346687(a0)
{
	r1 = this["Z"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][529]
	r2 = r0
	r4 = this
	return new Scope[1][529](r2, r3, r4)
}
function func_unknown_346592(a0)
{
	r1 = this["Y"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][529]
	r2 = r0
	r4 = this
	return new Scope[1][529](r2, r3, r4)
}
function func_unknown_346497(a0)
{
	r1 = this["X"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][529]
	r2 = r0
	r4 = this
	return new Scope[1][529](r2, r3, r4)
}
function func_unknown_346409(a0)
{
	r1 = this["U"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][529]
	r2 = r0
	r4 = this
	return new Scope[1][529](r2, r3, r4)
}
function func_unknown_346321(a0)
{
	r1 = this["g"]
	r3 = this["W"]
	r0 = r1(r3, a0)
	r3 = this["h"]
	ACCU = Scope[1][529]
	r2 = r0
	r4 = this
	return new Scope[1][529](r2, r3, r4)
}
function func_unknown_346263(a0, a1)
{
	r0 = this["v"]
	r3 = undefined
	r1 = this
	r2 = a0
	r4 = a1
	return r0(r2, r3, r4)
}
function func_unknown_346198()
{
	r0 = this["h"]
	ACCU = r0["N"]
	if (r0["N"])
	{
		r0 = this["h"]
		r0 = r0["N"]
		ACCU = r0["u"]
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_346135()
{
	r0 = this["h"]
	ACCU = r0["K"]
	if (r0["K"])
	{
		r0 = this["h"]
		r0 = r0["K"]
		ACCU = r0["u"]
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_346069()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][529]
	r3 = this
	return new Scope[1][529](r1, r2, r3, 1)
}
function func_unknown_345994()
{
	r1 = this["h"]
	ACCU = r1["N"]
	if (!r1["N"])
	{
		ACCU = this["h"]
	}
	r1 = ACCU
	r2 = this["h"]
	ACCU = Scope[1][529]
	r3 = this
	return new Scope[1][529](r1, r2, r3, 1)
}
function func_unknown_345929()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][529]
	r3 = this
	return new Scope[1][529](r1, r2, r3)
}
function func_unknown_345857()
{
	r1 = this["h"]
	ACCU = r1["K"]
	if (!r1["K"])
	{
		ACCU = this["h"]
	}
	r1 = ACCU
	r2 = this["h"]
	ACCU = Scope[1][529]
	r3 = this
	return new Scope[1][529](r1, r2, r3)
}
function func_unknown_345630(a0)
{
	r0 = Scope[452]
	Scope[454][2] = a0
	return Scope[1][527](this, func_unknown_345657)
}
function func_unknown_345657(a0)
{
	r0 = a0["label"]
	CASE_1 = r0 === 1
	CASE_2 = r0 === 2
	CASE_3 = r0 === 3
	switch ()
	case r0 === 0:
	{
		ACCU = Scope[454][2]
		if (Scope[454][2] == undefined)
		{
			ACCU = [2]
		}
		else
		{
			r3 = this["P"]
			r3 = r3(Scope[454][2]["K"])
			[5, 0][1] = Scope[1][528](r3)
			ACCU = [5, 0]
		}
		return ACCU
	}
	case CASE_1:
	{
		r0 = a0["sent"]
		ACCU = r0()
		[4, 0][1] = Scope[454][2]["u"]
		return [4, 0]
	}
	case CASE_2:
	{
		r0 = a0["sent"]
		ACCU = r0()
		r3 = this["P"]
		r3 = r3(Scope[454][2]["N"])
		[5, 0][1] = Scope[1][528](r3)
		return [5, 0]
	}
	case CASE_3:
	{
		r0 = a0["sent"]
		ACCU = r0()
		return [2]
	}
	default:
	{}
	return undefined
}
function func_unknown_345496(a0, a1, a2)
{
	r1 = Scope[452]
	if (a0 === undefined)
	{
		a0 = []
	}
	r4 = this
	r5 = a1
	r6 = a2
	ACCU = Scope[452][2][<invalid-map:6c6c6163](r4, r5, r6)
	if (!Scope[452][2][<invalid-map:6c6c6163](r4, r5, r6))
	{
		ACCU = this
	}
	r0 = ACCU
	Scope[455][2] = ACCU
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_345581)
	return r0
}
function func_unknown_345581(a0)
{
	ACCU = Scope[455][2]["insert"](a0)
	return undefined
}
function func_unknown_345142(a0)
{
	r0 = Scope[1]
	Scope[456][2] = a0
	Scope[456][3] = func_unknown_345164
	ACCU = Scope[1][526](Scope[456][3], Scope[456][2])
	r4 = "pointer"
	{"get": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_345292
	ACCU = Object["defineProperty"](Scope[456][3]["prototype"], r4, {"get": <uninitialized_value, "enumerable": <false, "configurable": <true})
	Scope[456][3]["prototype"]["copy"] = func_unknown_345391
	return Scope[456][3]
}
function func_unknown_345391()
{
	r1 = this["o"]
	r2 = this["h"]
	r3 = this["container"]
	r4 = this["iteratorType"]
	ACCU = Scope[456][3]
	return new Scope[456][3](r1, r2, r3, r4)
}
function func_unknown_345292()
{
	r0 = this["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r0 = this["o"]
	return r0["u"]
}
function func_unknown_345164(a0, a1, a2, a3)
{
	r3 = this
	r4 = a0
	r5 = a1
	r6 = a3
	ACCU = Scope[456][2][<invalid-map:6c6c6163](r3, r4, r5, r6)
	if (!Scope[456][2][<invalid-map:6c6c6163](r3, r4, r5, r6))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["container"] = a2
	return r0
}
function func_unknown_344841(a0)
{
	r2 = Scope[1]
	Scope[457][2] = a0
	ACCU = typeof(Symbol) == "function"
	if (typeof(Symbol) == "function")
	{
		ACCU = Symbol[<invalid-map:72657469]
	}
	r0 = ACCU
	if (ACCU)
	{
		ACCU = Scope[457][2][r0]
	}
	r1 = ACCU
	Scope[457][3] = 0
	if (r1)
	{
		r3 = r1[<invalid-map:6c6c6163]
		return r3(Scope[457][2])
	}
	if (Scope[457][2])
	{
		if (typeof(Scope[457][2]["length"]) == "number")
		{
			{"next": <uninitialized_value}["next"] = func_unknown_344982
			return {"next": <uninitialized_value}
		}
	}
	ACCU = r0
	if (r0)
	{
		ACCU = "Object is not iterable."
	}
	else
	{
		ACCU = "Symbol.iterator is not defined."
	}
	r4 = ACCU
	ACCU = TypeError
	throw new TypeError(r4)
}
function func_unknown_344982()
{
	if (Scope[457][2])
	{
		if (Scope[457][3] >= Scope[457][2]["length"])
		{
			Scope[457][2] = undefined
		}
	}
	ACCU = Scope[457][2]
	if (Scope[457][2])
	{
		r2 = Number(Scope[457][3])
		Number(Scope[457][3])++
		Scope[457][3] = Number(Scope[457][3])
		ACCU = Scope[457][2][r2]
	}
	{"value": <uninitialized_value, "done": <uninitialized_value}["value"] = ACCU
	{"value": <uninitialized_value, "done": <uninitialized_value}["done"] = !(Scope[457][2])
	return {"value": <uninitialized_value, "done": <uninitialized_value}
}
function func_unknown_343774(a0, a1)
{
	r2 = Scope[1]
	Scope[458][3] = a0
	Scope[458][2] = a1
	Scope[458][8] = func_unknown_344047
	{"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}["sent"] = func_unknown_343808
	Scope[458][4] = {"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["next"] = func_unknown_343997(0)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["throw"] = func_unknown_343997(1)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["return"] = func_unknown_343997(2)
	if (typeof(Symbol) == "function")
	{
		{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}[Symbol[<invalid-map:72657469]] = func_unknown_343968
		ACCU = func_unknown_343968
	}
	return {"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}
}
function func_unknown_343968()
{
	return this
}
function func_unknown_343808()
{
	if ((Scope[458][7][0] & 1))
	{
		throw Scope[458][7][1]
	}
	return Scope[458][7][1]
}
function func_unknown_344047(a0)
{
	if (Scope[458][5])
	{
		r1 = "Generator is already executing."
		ACCU = TypeError
		throw new TypeError(r1)
	}
	while (true)
	{
		if (!Scope[458][4]) break
		ACCU = null
		r2 = null
		r3 = <context>
		try
		{
			r4 = <context>
			try
			{
				Scope[458][5] = 1
				if (Scope[458][6])
				ACCU = (a0[0] & 2)
				if ((a0[0] & 2))
				{
					ACCU = Scope[458][6]["return"]
				}
				else
				{
					if (a0[0])
					{
						if (!Scope[458][6]["throw"])
						{
							Scope[458][7] = Scope[458][6]["return"]
							if (Scope[458][6]["return"])
							{
								ACCU = Scope[458][7][<invalid-map:6c6c6163](Scope[458][6])
								ACCU = 0
							}
							else
							{
								Scope[458][7] = Scope[458][6]["next"]
									&& (Scope[458][6]["next"])
								r8 = a0[1]
								Scope[458][7] = Scope[458][7][<invalid-map:6c6c6163](Scope[458][6], r8)
								r5 = Scope[458][7][<invalid-map:6c6c6163](Scope[458][6], r8)
									&& (!r5["done"])
								{
									r1 = Scope[458][7]
									r0 = 1
								}
								else
								{
									Scope[458][6] = 0
									if (Scope[458][7])
									{
										[0, 0][0] = (a0[0] & 2)
										[0, 0][1] = Scope[458][7]["value"]
										a0 = [0, 0]
										ACCU = [0, 0]
										switch ()
										case [0, 0][0] === 0:
										case [0, 0][0] === 1:
										{
											Scope[458][7] = [0, 0]
											break
										}
										case [0, 0][0] === 4:
										{
											Scope[458][4]["label"]++
											Scope[458][4]["label"] = Scope[458][4]["label"]
											{"value": <uninitialized_value, "done": <false}["value"] = [0, 0][1]
											r1 = {"value": <uninitialized_value, "done": <false}
											r0 = 1
											break
										}
										case [0, 0][0] === 5:
										{
											Scope[458][4]["label"]++
											Scope[458][4]["label"] = Scope[458][4]["label"]
											Scope[458][6] = [0, 0][1]
											a0 = [0]
											r1 = 2
											r0 = 2
											break
										}
										case [0, 0][0] === 7:
										{
											a0 = Scope[458][4]["ops"][<invalid-map:706f70]()
											ACCU = Scope[458][4]["trys"][<invalid-map:706f70]()
											r1 = 3
											r0 = 3
											break
										}
										default:
										{
											Scope[458][7] = Scope[458][4]["trys"]
											if (Scope[458][7]["length"] > 0)
											{
												Scope[458][7] = Scope[458][7][(Scope[458][7]["length"] - 1)]
												if (!Scope[458][7][(Scope[458][7]["length"] - 1)])
												{
													r5 = a0[0]
													if (r5 === 6)
													r5 = a0[0]
														|| (r5 === 2)
													{
														Scope[458][4] = 0
														r1 = 4
														r0 = 4
														break
														r5 = a0[0]
														if (r5 === 3)
															&& (!Scope[458][7])
														r5 = a0[1]
															|| (r5 > Scope[458][7][0])
														r5 = a0[1]
															&& (r5 < Scope[458][7][3])
														{
															Scope[458][4]["label"] = a0[1]
														}
														else
														{
															r5 = a0[0]
															if (r5 === 6)
																&& (Scope[458][4]["label"] < Scope[458][7][1])
															{
																Scope[458][4]["label"] = Scope[458][7][1]
																Scope[458][7] = a0
															}
															else
															{
																if (Scope[458][7])
																	&& (Scope[458][4]["label"] < Scope[458][7][2])
																{
																	Scope[458][4]["label"] = Scope[458][7][2]
																	ACCU = Scope[458][4]["ops"][<invalid-map:68737570](a0)
																}
																else
																{
																	if (Scope[458][7][2])
																	{
																		ACCU = Scope[458][4]["ops"][<invalid-map:706f70]()
																		ACCU = Scope[458][4]["trys"][<invalid-map:706f70]()
																		r1 = 5
																		r0 = 5
																		break
																		a0 = Scope[458][2][<invalid-map:6c6c6163](Scope[458][3], Scope[458][4])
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
				r5 = Scope[458]
				[6, 0][1] = Scope[459][2]
				a0 = [6, 0]
				Scope[458][6] = 0
				ACCU = Scope[458]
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
		Scope[458][7] = 0
		Scope[458][5] = 0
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
