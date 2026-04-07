function func_unknown_326431()
{
	r0 = func_unknown_326449["bind"](this)
	return r0()
}
function func_unknown_326449()
{
	r0 = Scope[490]
	return Scope[1][512](this, func_unknown_326481)
}
function func_unknown_326481(a0)
{
	r0 = a0["label"]
	CASE_1 = r0 === 1
	CASE_2 = r0 === 2
	CASE_3 = r0 === 3
	switch ()
	case r0 === 0:
	{
		r0 = this["M"]
		if (r0 === 0)
		{
			return [2]
		}
		Scope[491][2] = this["H"]
		a0["label"] = 1
	}
	case CASE_1:
	{
		ACCU = Scope[491][2] === this["h"]
		if (Scope[491][2] === this["h"])
		{
			ACCU = [3, 3]
		}
		else
		{
			[4, 0][1] = Scope[491][2]["p"]
			ACCU = [4, 0]
		}
		return ACCU
	}
	case CASE_2:
	{
		r0 = a0["sent"]
		ACCU = r0()
		Scope[491][2] = Scope[491][2]["m"]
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
function func_unknown_326334(a0)
{
	r0 = this["H"]
	r1 = 0
	while (true)
	{
		if (r0 === this["h"]) break
		r3 = r0["p"]
		r4 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		r5 = this
		ACCU = a0(r3, r4, r5)
		r0 = r0["m"]
	}
	return undefined
}
function func_unknown_326143(a0)
{
	r0 = Scope[490]
	Scope[492][2] = this
	r1 = this["M"]
	if (r1 === 0)
	{
		r1 = a0[<invalid-map:45726f66]
		ACCU = r1(func_unknown_326190)
	}
	else
	{
		Scope[492][3] = this["H"]
		r1 = a0[<invalid-map:45726f66]
		ACCU = r1(func_unknown_326246)
	}
	return this["M"]
}
function func_unknown_326246(a0)
{
	while (true)
	{
		if (Scope[492][3] === Scope[492][2]["h"]) break
		if (!Scope[492][3]["p"] <= a0) break
		Scope[492][3] = Scope[492][3]["m"]
	}
	ACCU = Scope[492][2]["F"](a0, Scope[492][3]["L"])
	return undefined
}
function func_unknown_326190(a0)
{
	ACCU = Scope[492][2]["pushBack"](a0)
	return undefined
}
function func_unknown_325989(a0)
{
	r0 = Scope[490]
	r1 = this["M"]
	if (!r1 <= 1)
	{
		Scope[493][2] = []
		r1 = this[<invalid-map:45726f66]
		ACCU = r1(func_unknown_326040)
		ACCU = Scope[493][2][<invalid-map:74726f73](a0)
		Scope[493][3] = this["H"]
		ACCU = Scope[493][2][<invalid-map:45726f66](func_unknown_326097)
	}
	return undefined
}
function func_unknown_326097(a0)
{
	Scope[493][3]["p"] = a0
	Scope[493][3] = Scope[493][3]["m"]
	return undefined
}
function func_unknown_326040(a0)
{
	ACCU = Scope[493][2][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_325812()
{
	r2 = this["M"]
	if (r2 <= 1)
	{
		return this["M"]
	}
	r0 = this["H"]
	while (true)
	{
		if (r0 === this["h"]) break
		r1 = r0
		ACCU = r1
		while (true)
		{
			r2 = r1["m"]
			if (r2 === this["h"]) break
			r2 = r1["p"]
			r3 = r1["m"]
			if (!r2 === r3["p"]) break
			r1 = r1["m"]
			this["M"] = (this["M"] - 1)
		}
		r0["m"] = r1["m"]
		r2 = r0["m"]
		r2["L"] = r0
		r0 = r0["m"]
	}
	return this["M"]
}
function func_unknown_325679()
{
	r4 = this["M"]
	if (!r4 <= 1)
	{
		r0 = this["H"]
		r1 = this["l"]
		r2 = 0
		while (true)
		{
			r4 = (r2 << 1)
			if (!r4 < this["M"]) break
			r3 = r0["p"]
			r0["p"] = r1["p"]
			r1["p"] = r3
			r0 = r0["m"]
			r1 = r1["L"]
			r2 = (r2 + 1)
		}
	}
	return undefined
}
function func_unknown_325552(a0)
{
	r0 = this["H"]
	while (true)
	{
		if (r0 === this["h"]) break
		r1 = r0["p"]
		if (!r1 === a0) continue
		r3 = this["h"]
		ACCU = Scope[1][513]
		r2 = r0
		r4 = this
		return new Scope[1][513](r2, r3, r4)
		r0 = r0["m"]
	}
	r1 = this["end"]
	return r1()
}
function func_unknown_325234(a0, a1, a2)
{
	if (a2 === undefined)
	{
		a2 = 1
	}
	if (a0 < 0)
		|| (a0 > this["M"])
	{
		throw new RangeError(r0)
	}
	if (a2 <= 0)
	{
		return this["M"]
	}
	if (a0 === 0)
	{
		while (true)
		{
			r3 = Number(a2)
			Number(a2)--
			a2 = Number(a2)
			if (!r3) break
			r3 = this["pushFront"]
			ACCU = r3(a1)
		}
	}
	else
	{
		if (a0 === this["M"])
		{
			while (true)
			{
				r3 = Number(a2)
				Number(a2)--
				a2 = Number(a2)
				if (!r3) break
				r3 = this["pushBack"]
				ACCU = r3(a1)
			}
		}
		else
		{
			r0 = this["H"]
			r1 = 1
			while (true)
			{
				if (!r1 < a0) break
				r0 = r0["m"]
				r1++
				r1 = r1
			}
			r2 = r0["m"]
			r4 = this["M"]
			this["M"] = (r4 + a2)
			while (true)
			{
				r3 = Number(a2)
				Number(a2)--
				a2 = Number(a2)
				if (!r3) break
				{"p": <uninitialized_value, "L": <uninitialized_value}["p"] = a1
				{"p": <uninitialized_value, "L": <uninitialized_value}["L"] = r0
				r0["m"] = {"p": <uninitialized_value, "L": <uninitialized_value}
				r3 = r0["m"]
				r3["L"] = r0
				r0 = r0["m"]
			}
			r0["m"] = r2
			r2["L"] = r0
		}
	}
	return this["M"]
}
function func_unknown_325126(a0, a1)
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
	r0["p"] = a1
	return undefined
}
function func_unknown_325031()
{
	r1 = this["M"]
	if (!r1 === 0)
	{
		r1 = this["H"]
		r0 = r1["p"]
		r1 = this["G"]
		r3 = this["H"]
		ACCU = r1(r3)
		return r0
	}
	return undefined
}
function func_unknown_324966(a0)
{
	r0 = this["F"]
	r3 = this["h"]
	ACCU = r0(a0, r3)
	return this["M"]
}
function func_unknown_324877()
{
	r1 = this["M"]
	if (!r1 === 0)
	{
		r1 = this["l"]
		r0 = r1["p"]
		r1 = this["G"]
		r3 = this["l"]
		ACCU = r1(r3)
		return r0
	}
	return undefined
}
function func_unknown_324813(a0)
{
	r0 = this["F"]
	r3 = this["l"]
	ACCU = r0(a0, r3)
	return this["M"]
}
function func_unknown_324722(a0)
{
	r0 = a0["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r1 = a0["next"]
	a0 = r1()
	r1 = this["G"]
	ACCU = r1(r0)
	return a0
}
function func_unknown_324606(a0)
{
	r0 = this["H"]
	while (true)
	{
		if (r0 === this["h"]) break
		r1 = r0["p"]
		if (!r1 === a0) continue
		r1 = this["G"]
		ACCU = r1(r0)
		r0 = r0["m"]
	}
	return this["M"]
}
function func_unknown_324469(a0)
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
function func_unknown_324347(a0)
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
	return r0["p"]
}
function func_unknown_324291()
{
	r0 = this["l"]
	return r0["p"]
}
function func_unknown_324246()
{
	r0 = this["H"]
	return r0["p"]
}
function func_unknown_324180()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][513]
	r3 = this
	return new Scope[1][513](r1, r2, r3, 1)
}
function func_unknown_324115()
{
	r1 = this["l"]
	r2 = this["h"]
	ACCU = Scope[1][513]
	r3 = this
	return new Scope[1][513](r1, r2, r3, 1)
}
function func_unknown_324050()
{
	r1 = this["h"]
	r2 = this["h"]
	ACCU = Scope[1][513]
	r3 = this
	return new Scope[1][513](r1, r2, r3)
}
function func_unknown_323988()
{
	r1 = this["H"]
	r2 = this["h"]
	ACCU = Scope[1][513]
	r3 = this
	return new Scope[1][513](r1, r2, r3)
}
function func_unknown_323910()
{
	this["M"] = 0
	r2 = this["h"]
	r3 = this["h"]
	r4 = this["h"]
	r3["m"] = this["h"]
	r2["L"] = r4
	this["l"] = r4
	this["H"] = r4
	return undefined
}
function func_unknown_323783(a0, a1)
{
	r0 = a1["m"]
	{"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["p"] = a0
	{"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["L"] = a1
	{"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}["m"] = r0
	a1["m"] = {"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
	r0["L"] = {"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
	if (a1 === this["h"])
	{
		this["H"] = {"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
		ACCU = {"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
	}
	if (r0 === this["h"])
	{
		this["l"] = {"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
		ACCU = {"p": <uninitialized_value, "L": <uninitialized_value, "m": <uninitialized_value}
	}
	this["M"] = (this["M"] + 1)
	return undefined
}
function func_unknown_323672(a0)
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
function func_unknown_323509(a0)
{
	r1 = Scope[490]
	if (a0 === undefined)
	{
		a0 = []
	}
	ACCU = Scope[490][2][<invalid-map:6c6c6163](this)
	if (!Scope[490][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["h"] = {}
	r4 = r0["h"]
	r5 = r0["h"]
	r6 = r0["h"]
	r5["m"] = r0["h"]
	r4["L"] = r6
	r0["l"] = r6
	r0["H"] = r6
	Scope[494][2] = r0
	r2 = a0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_323621)
	return r0
}
function func_unknown_323621(a0)
{
	ACCU = Scope[494][2]["pushBack"](a0)
	return undefined
}
function func_unknown_322796(a0)
{
	r0 = Scope[1]
	Scope[495][2] = a0
	Scope[495][3] = func_unknown_322818
	ACCU = Scope[1][511](Scope[495][3], Scope[495][2])
	r4 = "pointer"
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <false, "configurable": <true}["get"] = func_unknown_323255
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <false, "configurable": <true}["set"] = func_unknown_323309
	ACCU = Object["defineProperty"](Scope[495][3]["prototype"], r4, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <false, "configurable": <true})
	Scope[495][3]["prototype"]["copy"] = func_unknown_323404
	return Scope[495][3]
}
function func_unknown_323404()
{
	r1 = this["o"]
	r2 = this["h"]
	r3 = this["container"]
	r4 = this["iteratorType"]
	ACCU = Scope[495][3]
	return new Scope[495][3](r1, r2, r3, r4)
}
function func_unknown_323309(a0)
{
	r0 = this["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r0 = this["o"]
	r0["p"] = a0
	return undefined
}
function func_unknown_323255()
{
	r0 = this["o"]
	if (r0 === this["h"])
	{
		ACCU = Scope[1][503]()
	}
	r0 = this["o"]
	return r0["p"]
}
function func_unknown_322818(a0, a1, a2, a3)
{
	ACCU = Scope[495][2][<invalid-map:6c6c6163](this, a3)
	if (!Scope[495][2][<invalid-map:6c6c6163](this, a3))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["o"] = a0
	r0["h"] = a1
	r0["container"] = a2
	r1 = r0["iteratorType"]
	if (r1 === 0)
	{
		r0["pre"] = func_unknown_322922
		r0["next"] = func_unknown_322993
		ACCU = func_unknown_322993
	}
	else
	{
		r0["pre"] = func_unknown_323063
		r0["next"] = func_unknown_323134
		ACCU = func_unknown_323134
	}
	return r0
}
function func_unknown_323134()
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
function func_unknown_323063()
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
function func_unknown_322993()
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
function func_unknown_322922()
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
function func_unknown_321729(a0, a1)
{
	r2 = Scope[1]
	Scope[496][3] = a0
	Scope[496][2] = a1
	Scope[496][8] = func_unknown_322002
	{"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}["sent"] = func_unknown_321763
	Scope[496][4] = {"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["next"] = func_unknown_321952(0)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["throw"] = func_unknown_321952(1)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["return"] = func_unknown_321952(2)
	if (typeof(Symbol) == "function")
	{
		{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}[Symbol[<invalid-map:72657469]] = func_unknown_321923
		ACCU = func_unknown_321923
	}
	return {"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}
}
function func_unknown_321923()
{
	return this
}
function func_unknown_321763()
{
	if ((Scope[496][7][0] & 1))
	{
		throw Scope[496][7][1]
	}
	return Scope[496][7][1]
}
function func_unknown_322002(a0)
{
	if (Scope[496][5])
	{
		r1 = "Generator is already executing."
		ACCU = TypeError
		throw new TypeError(r1)
	}
	while (true)
	{
		if (!Scope[496][4]) break
		ACCU = null
		r2 = null
		r3 = <context>
		try
		{
			r4 = <context>
			try
			{
				Scope[496][5] = 1
				if (Scope[496][6])
				ACCU = (a0[0] & 2)
				if ((a0[0] & 2))
				{
					ACCU = Scope[496][6]["return"]
				}
				else
				{
					if (a0[0])
					{
						if (!Scope[496][6]["throw"])
						{
							Scope[496][7] = Scope[496][6]["return"]
							if (Scope[496][6]["return"])
							{
								ACCU = Scope[496][7][<invalid-map:6c6c6163](Scope[496][6])
								ACCU = 0
							}
							else
							{
								Scope[496][7] = Scope[496][6]["next"]
									&& (Scope[496][6]["next"])
								r8 = a0[1]
								Scope[496][7] = Scope[496][7][<invalid-map:6c6c6163](Scope[496][6], r8)
								r5 = Scope[496][7][<invalid-map:6c6c6163](Scope[496][6], r8)
									&& (!r5["done"])
								{
									r1 = Scope[496][7]
									r0 = 1
								}
								else
								{
									Scope[496][6] = 0
									if (Scope[496][7])
									{
										[0, 0][0] = (a0[0] & 2)
										[0, 0][1] = Scope[496][7]["value"]
										a0 = [0, 0]
										ACCU = [0, 0]
										switch ()
										case [0, 0][0] === 0:
										case [0, 0][0] === 1:
										{
											Scope[496][7] = [0, 0]
											break
										}
										case [0, 0][0] === 4:
										{
											Scope[496][4]["label"]++
											Scope[496][4]["label"] = Scope[496][4]["label"]
											{"value": <uninitialized_value, "done": <false}["value"] = [0, 0][1]
											r1 = {"value": <uninitialized_value, "done": <false}
											r0 = 1
											break
										}
										case [0, 0][0] === 5:
										{
											Scope[496][4]["label"]++
											Scope[496][4]["label"] = Scope[496][4]["label"]
											Scope[496][6] = [0, 0][1]
											a0 = [0]
											r1 = 2
											r0 = 2
											break
										}
										case [0, 0][0] === 7:
										{
											a0 = Scope[496][4]["ops"][<invalid-map:706f70]()
											ACCU = Scope[496][4]["trys"][<invalid-map:706f70]()
											r1 = 3
											r0 = 3
											break
										}
										default:
										{
											Scope[496][7] = Scope[496][4]["trys"]
											if (Scope[496][7]["length"] > 0)
											{
												Scope[496][7] = Scope[496][7][(Scope[496][7]["length"] - 1)]
												if (!Scope[496][7][(Scope[496][7]["length"] - 1)])
												{
													r5 = a0[0]
													if (r5 === 6)
													r5 = a0[0]
														|| (r5 === 2)
													{
														Scope[496][4] = 0
														r1 = 4
														r0 = 4
														break
														r5 = a0[0]
														if (r5 === 3)
															&& (!Scope[496][7])
														r5 = a0[1]
															|| (r5 > Scope[496][7][0])
														r5 = a0[1]
															&& (r5 < Scope[496][7][3])
														{
															Scope[496][4]["label"] = a0[1]
														}
														else
														{
															r5 = a0[0]
															if (r5 === 6)
																&& (Scope[496][4]["label"] < Scope[496][7][1])
															{
																Scope[496][4]["label"] = Scope[496][7][1]
																Scope[496][7] = a0
															}
															else
															{
																if (Scope[496][7])
																	&& (Scope[496][4]["label"] < Scope[496][7][2])
																{
																	Scope[496][4]["label"] = Scope[496][7][2]
																	ACCU = Scope[496][4]["ops"][<invalid-map:68737570](a0)
																}
																else
																{
																	if (Scope[496][7][2])
																	{
																		ACCU = Scope[496][4]["ops"][<invalid-map:706f70]()
																		ACCU = Scope[496][4]["trys"][<invalid-map:706f70]()
																		r1 = 5
																		r0 = 5
																		break
																		a0 = Scope[496][2][<invalid-map:6c6c6163](Scope[496][3], Scope[496][4])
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
				r5 = Scope[496]
				[6, 0][1] = Scope[497][2]
				a0 = [6, 0]
				Scope[496][6] = 0
				ACCU = Scope[496]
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
		Scope[496][7] = 0
		Scope[496][5] = 0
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
function func_unknown_321952(a0)
{
	r0 = Scope[496]
	Scope[498][2] = a0
	return func_unknown_321971
}
function func_unknown_321971(a0)
{
	[0, 0][0] = Scope[498][2]
	[0, 0][1] = a0
	return Scope[496][8]([0, 0])
}
function func_unknown_321254()
{
	r0 = Scope[1]
	Scope[499][2] = func_unknown_321271
	return func_unknown_321479
}
function func_unknown_321479(a0, a1)
{
	r1 = Scope[499]
	Scope[500][2] = a0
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
	ACCU = Scope[499][2](Scope[500][2], a1)
	ACCU = a1
	if (a1 == null)
	{
		ACCU = Object[<invalid-map:61657263](a1)
	}
	else
	{
		func_unknown_321622["prototype"] = a1["prototype"]
		ACCU = func_unknown_321622
		ACCU = new func_unknown_321622(func_unknown_321622)
	}
	Scope[500][2]["prototype"] = ACCU
	return undefined
}
function func_unknown_321622()
{
	this["constructor"] = Scope[500][2]
	return undefined
}
function func_unknown_321271(a0, a1)
{
	ACCU = Object["setPrototypeOf"]
	if (!Object["setPrototypeOf"])
	{
		r2 = []
		ACCU = InternalSetPrototype({}, r2)
		ACCU = {} instanceof Array
		if ({} instanceof Array)
		{
			ACCU = func_unknown_321349
		}
		if (!ACCU)
		{
			ACCU = func_unknown_321379
		}
	}
	Scope[499][2] = ACCU
	return Scope[499][2](a0, a1)
}
function func_unknown_321379(a0, a1)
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
function func_unknown_321349(a0, a1)
{
	a0["__proto__"] = a1
	return undefined
}
function func_unknown_319123(a0)
{
	r1 = Scope[1]
	Scope[501][2] = a0
	ACCU = Scope[1][505](func_unknown_319145, Scope[501][2])
	func_unknown_319145["prototype"][<invalid-map:61656c63] = func_unknown_319371
	func_unknown_319145["prototype"]["begin"] = func_unknown_319426
	func_unknown_319145["prototype"]["end"] = func_unknown_319476
	func_unknown_319145["prototype"]["rBegin"] = func_unknown_319534
	func_unknown_319145["prototype"]["rEnd"] = func_unknown_319594
	func_unknown_319145["prototype"]["front"] = func_unknown_319649
	func_unknown_319145["prototype"]["back"] = func_unknown_319695
	func_unknown_319145["prototype"]["getElementByPos"] = func_unknown_319759
	func_unknown_319145["prototype"]["eraseElementByPos"] = func_unknown_319859
	func_unknown_319145["prototype"]["eraseElementByValue"] = func_unknown_319987
	func_unknown_319145["prototype"]["eraseElementByIterator"] = func_unknown_320140
	func_unknown_319145["prototype"]["pushBack"] = func_unknown_320230
	func_unknown_319145["prototype"]["popBack"] = func_unknown_320302
	func_unknown_319145["prototype"]["setElementByPos"] = func_unknown_320386
	func_unknown_319145["prototype"]["insert"] = func_unknown_320472
	func_unknown_319145["prototype"][<invalid-map:646e6966] = func_unknown_320656
	func_unknown_319145["prototype"][<invalid-map:65766572] = func_unknown_320771
	func_unknown_319145["prototype"]["unique"] = func_unknown_320819
	func_unknown_319145["prototype"][<invalid-map:74726f73] = func_unknown_320963
	func_unknown_319145["prototype"][<invalid-map:45726f66] = func_unknown_321011
	func_unknown_319145["prototype"][Symbol[<invalid-map:72657469]] = func_unknown_321098
	return func_unknown_319145
}
function func_unknown_321098()
{
	r0 = func_unknown_321116["bind"](this)
	return r0()
}
function func_unknown_321116()
{
	return Scope[1][506](this, func_unknown_321142)
}
function func_unknown_321142(a0)
{
	r0 = a0["label"]
	CASE_1 = r0 === 1
	switch ()
	case r0 === 0:
	{
		r3 = this["J"]
		[5, 0][1] = Scope[1][509](r3)
		return [5, 0]
	}
	case CASE_1:
	{
		r0 = a0["sent"]
		ACCU = r0()
		return [2]
	}
	default:
	{}
	return undefined
}
function func_unknown_321011(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < this["M"]) break
		r2 = this["J"]
		r2 = r2[r0]
		r3 = r0
		r4 = this
		ACCU = a0(r2, r3, r4)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_320963(a0)
{
	r1 = this["J"]
	r0 = r1[<invalid-map:74726f73]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_320819()
{
	r0 = 1
	r1 = 1
	while (true)
	{
		if (!r1 < this["M"]) break
		r2 = this["J"]
		r2 = r2[r1]
		r3 = this["J"]
		if (!!(r2 === r3[(r1 - 1)])) continue
		r2 = this["J"]
		r3 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		r4 = this["J"]
		ACCU = r4[r1]
		r4 = r4[r1]
		r2[r3] = ACCU
		ACCU = r4
		r1++
		r1 = r1
	}
	r3 = this["J"]
	r3["length"] = r0
	this["M"] = r0
	return this["M"]
}
function func_unknown_320771()
{
	r1 = this["J"]
	r0 = r1[<invalid-map:65766572]
	ACCU = r0()
	return undefined
}
function func_unknown_320656(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < this["M"]) break
		r1 = this["J"]
		r1 = r1[r0]
		if (!r1 === a0) continue
		ACCU = Scope[1][510]
		r2 = r0
		r3 = this
		return new Scope[1][510](r2, r3)
		r0++
		r0 = r0
	}
	r1 = this["end"]
	return r1()
}
function func_unknown_320472(a0, a1, a2)
{
	if (a2 === undefined)
	{
		a2 = 1
	}
	if (a0 < 0)
		|| (a0 > this["M"])
	{
		throw new RangeError(r0)
	}
	r0 = this["J"]
	r2 = r0[<invalid-map:696c7073]
	r1 = r2["apply"]
	[0, 0][0] = a0
	ACCU = Array
	r8 = new Array(r2)
	r7 = r8[<invalid-map:6c6c6966]
	r7 = r7(a1)
	r6 = Scope[1][507](r7)
	r4 = Scope[1][508]([0, 0], r6, false)
	ACCU = r1(r0, r4)
	r2 = this["M"]
	this["M"] = (r2 + a2)
	return this["M"]
}
function func_unknown_320386(a0, a1)
{
	if (a0 < 0)
		|| (a0 > (this["M"] - 1))
	{
		throw new RangeError(RangeError)
	}
	r0 = this["J"]
	r0[a0] = a1
	return undefined
}
function func_unknown_320302()
{
	r0 = this["M"]
	if (!r0 === 0)
	{
		this["M"] = (this["M"] - 1)
		r1 = this["J"]
		r0 = r1[<invalid-map:706f70]
		return r0()
	}
	return undefined
}
function func_unknown_320230(a0)
{
	r1 = this["J"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	this["M"] = (this["M"] + 1)
	return this["M"]
}
function func_unknown_320140(a0)
{
	r0 = a0["o"]
	r1 = a0["next"]
	a0 = r1()
	r1 = this["eraseElementByPos"]
	ACCU = r1(r0)
	return a0
}
function func_unknown_319987(a0)
{
	r0 = 0
	r1 = 0
	while (true)
	{
		if (!r1 < this["M"]) break
		r2 = this["J"]
		r2 = r2[r1]
		if (!!(r2 === a0)) continue
		r2 = this["J"]
		r3 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		r4 = this["J"]
		ACCU = r4[r1]
		r4 = r4[r1]
		r2[r3] = ACCU
		ACCU = r4
		r1++
		r1 = r1
	}
	r3 = this["J"]
	r3["length"] = r0
	this["M"] = r0
	return this["M"]
}
function func_unknown_319859(a0)
{
	if (a0 < 0)
		|| (a0 > (this["M"] - 1))
	{
		throw new RangeError(RangeError)
	}
	r1 = this["J"]
	r0 = r1[<invalid-map:696c7073]
	ACCU = r0(a0, 1)
	this["M"] = (this["M"] - 1)
	return this["M"]
}
function func_unknown_319759(a0)
{
	if (a0 < 0)
		|| (a0 > (this["M"] - 1))
	{
		throw new RangeError(RangeError)
	}
	r0 = this["J"]
	return r0[a0]
}
function func_unknown_319695()
{
	r0 = this["J"]
	return r0[(this["M"] - 1)]
}
function func_unknown_319649()
{
	r0 = this["J"]
	return r0[0]
}
function func_unknown_319594()
{
	ACCU = Scope[1][510]
	r2 = this
	return new Scope[1][510](-1, r2, 1)
}
function func_unknown_319534()
{
	r1 = (this["M"] - 1)
	ACCU = Scope[1][510]
	r2 = this
	return new Scope[1][510](r1, r2, 1)
}
function func_unknown_319476()
{
	r1 = this["M"]
	ACCU = Scope[1][510]
	r2 = this
	return new Scope[1][510](r1, r2)
}
function func_unknown_319426()
{
	ACCU = Scope[1][510]
	r2 = this
	return new Scope[1][510](0, r2)
}
function func_unknown_319371()
{
	this["M"] = 0
	r0 = this["J"]
	r0["length"] = 0
	return undefined
}
function func_unknown_319145(a0, a1)
{
	r1 = Scope[501]
	if (a0 === undefined)
	{
		a0 = []
	}
	if (a1 === undefined)
	{
		a1 = true
	}
	ACCU = Scope[501][2][<invalid-map:6c6c6163](this)
	if (!Scope[501][2][<invalid-map:6c6c6163](this))
	{
		ACCU = this
	}
	r0 = ACCU
	if (Array[<invalid-map:72417369](a0))
	{
		ACCU = a1
		r2 = r0
		if (a1)
		{
			r4 = []
			r5 = Scope[1][507](a0)
			ACCU = Scope[1][508](r4, r5, false)
		}
		else
		{
			ACCU = a0
		}
		r2["J"] = ACCU
		r0["M"] = a0["length"]
	}
	else
	{
		r0["J"] = []
		Scope[502][2] = r0
		r2 = a0[<invalid-map:45726f66]
		ACCU = r2(func_unknown_319309)
	}
	return r0
}
function func_unknown_319309(a0)
{
	ACCU = Scope[502][2]["pushBack"](a0)
	return undefined
}
function func_unknown_318933(a0)
{
	r0 = Scope[1]
	Scope[503][2] = a0
	Scope[503][3] = func_unknown_318955
	ACCU = Scope[1][505](Scope[503][3], Scope[503][2])
	Scope[503][3]["prototype"]["copy"] = func_unknown_319047
	return Scope[503][3]
}
function func_unknown_319047()
{
	r1 = this["o"]
	r2 = this["container"]
	r3 = this["iteratorType"]
	ACCU = Scope[503][3]
	return new Scope[503][3](r1, r2, r3)
}
function func_unknown_318955(a0, a1, a2)
{
	r3 = this
	r4 = a0
	r5 = a2
	ACCU = Scope[503][2][<invalid-map:6c6c6163](r3, r4, r5)
	if (!Scope[503][2][<invalid-map:6c6c6163](r3, r4, r5))
	{
		ACCU = this
	}
	r0 = ACCU
	r0["container"] = a1
	return r0
}
function func_unknown_318632(a0)
{
	r2 = Scope[1]
	Scope[504][2] = a0
	ACCU = typeof(Symbol) == "function"
	if (typeof(Symbol) == "function")
	{
		ACCU = Symbol[<invalid-map:72657469]
	}
	r0 = ACCU
	if (ACCU)
	{
		ACCU = Scope[504][2][r0]
	}
	r1 = ACCU
	Scope[504][3] = 0
	if (r1)
	{
		r3 = r1[<invalid-map:6c6c6163]
		return r3(Scope[504][2])
	}
	if (Scope[504][2])
	{
		if (typeof(Scope[504][2]["length"]) == "number")
		{
			{"next": <uninitialized_value}["next"] = func_unknown_318773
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
function func_unknown_318773()
{
	if (Scope[504][2])
	{
		if (Scope[504][3] >= Scope[504][2]["length"])
		{
			Scope[504][2] = undefined
		}
	}
	ACCU = Scope[504][2]
	if (Scope[504][2])
	{
		r2 = Number(Scope[504][3])
		Number(Scope[504][3])++
		Scope[504][3] = Number(Scope[504][3])
		ACCU = Scope[504][2][r2]
	}
	{"value": <uninitialized_value, "done": <uninitialized_value}["value"] = ACCU
	{"value": <uninitialized_value, "done": <uninitialized_value}["done"] = !(Scope[504][2])
	return {"value": <uninitialized_value, "done": <uninitialized_value}
}
function func_unknown_318433(a0, a1, a2)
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
function func_unknown_318150(a0, a1)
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
				{"error": <uninitialized_value}["error"] = Scope[505][2]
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
function func_unknown_317083(a0, a1)
{
	r2 = Scope[1]
	Scope[506][3] = a0
	Scope[506][2] = a1
	Scope[506][8] = func_unknown_317356
	{"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}["sent"] = func_unknown_317117
	Scope[506][4] = {"label": 0, "sent": <uninitialized_value, "trys": [], "ops": []}
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["next"] = func_unknown_317306(0)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["throw"] = func_unknown_317306(1)
	{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}["return"] = func_unknown_317306(2)
	if (typeof(Symbol) == "function")
	{
		{"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}[Symbol[<invalid-map:72657469]] = func_unknown_317277
		ACCU = func_unknown_317277
	}
	return {"next": <uninitialized_value, "throw": <uninitialized_value, "return": <uninitialized_value}
}
function func_unknown_317277()
{
	return this
}
function func_unknown_317117()
{
	if ((Scope[506][7][0] & 1))
	{
		throw Scope[506][7][1]
	}
	return Scope[506][7][1]
}
