function func_unknown_92845(a0)
{
	r2 = this["length"]
	if (r2 === 0)
	{
		return ""
	}
	r0 = this[<undefined]
	r2 = ""
	r1 = (r2 + r0["data"])
	while (true)
	{
		ACCU = r0["next"]
		r0 = r0["next"]
		if (ACCU == null) break
		r2 = r1
		r1 = (r1 + (a0 + r0["data"]))
	}
	return r1
}
function func_unknown_92799()
{
	this["tail"] = null
	this[<undefined] = null
	this["length"] = 0
	return undefined
}
function func_unknown_92653()
{
	r1 = this["length"]
	if (r1 === 0)
	{
		return undefined
	}
	r1 = this[<undefined]
	r0 = r1["data"]
	r1 = this["length"]
	if (r1 === 1)
	{
		this["tail"] = null
		this[<undefined] = null
		ACCU = null
	}
	else
	{
		r2 = this[<undefined]
		ACCU = r2["next"]
		r2 = r2["next"]
		this[<undefined] = ACCU
		ACCU = r2
	}
	this["length"]--
	this["length"] = this["length"]
	return r0
}
function func_unknown_92555(a0)
{
	{"data": <uninitialized_value, "next": <uninitialized_value}["data"] = a0
	{"data": <uninitialized_value, "next": <uninitialized_value}["next"] = this[<undefined]
	r1 = this["length"]
	if (r1 === 0)
	{
		this["tail"] = {"data": <uninitialized_value, "next": <uninitialized_value}
		ACCU = {"data": <uninitialized_value, "next": <uninitialized_value}
	}
	this[<undefined] = {"data": <uninitialized_value, "next": <uninitialized_value}
	this["length"]++
	this["length"] = this["length"]
	return undefined
}
function func_unknown_92448(a0)
{
	{"data": <uninitialized_value, "next": null}["data"] = a0
	r1 = this["length"]
	if (r1 > 0)
	{
		r1 = this["tail"]
		r1["next"] = {"data": <uninitialized_value, "next": null}
		ACCU = {"data": <uninitialized_value, "next": null}
	}
	else
	{
		this[<undefined] = {"data": <uninitialized_value, "next": null}
		ACCU = {"data": <uninitialized_value, "next": null}
	}
	this["tail"] = {"data": <uninitialized_value, "next": null}
	this["length"]++
	this["length"] = this["length"]
	return undefined
}
function func_unknown_92397()
{
	this[<undefined] = null
	this["tail"] = null
	this["length"] = 0
	return undefined
}
function func_unknown_91436()
{
	if (!Scope[1][239])
	{
		Scope[1][239] = 1
		ACCU = func_unknown_91464(Scope[1][238])
	}
	return Scope[1][238][<invalid-map:6f707865]
}
function func_unknown_91464(a0)
{
	r1 = Scope[1]
	Scope[1460][2] = a0
	Scope[1460][3] = null
	Scope[1460][4] = null
	Scope[1460][5] = null
	Scope[1460][6] = null
	Scope[1460][7] = null
	Scope[1460][8] = null
	Scope[1460][9] = null
	Scope[1460][10] = null
	Scope[1460][11] = null
	r2 = Scope[1][181]()
	Scope[1460][3] = r2["SymbolDispose"]
	r2 = Scope[1][219]()
	Scope[1460][4] = r2["AbortError"]
	r0 = r2["codes"]
	r2 = Scope[1][229]()
	Scope[1460][5] = r2["isNodeStream"]
	Scope[1460][6] = r2["isWebStream"]
	Scope[1460][7] = r2["kControllerErrorFunction"]
	Scope[1460][8] = Scope[1][231]()
	Scope[1460][9] = r0["ERR_INVALID_ARG_TYPE"]
	Scope[1460][10] = undefined
	Scope[1460][11] = func_unknown_91635
	Scope[1460][2][<invalid-map:6f707865]["addAbortSignal"] = func_unknown_91748
	Scope[1460][2][<invalid-map:6f707865]["addAbortSignalNoValidate"] = func_unknown_91944
	return undefined
}
function func_unknown_91944(a0, a1)
{
	r2 = Scope[1460]
	Scope[1461][3] = a0
	Scope[1461][2] = a1
	if (!typeof(Scope[1461][3]) == "object")
	r3 = "aborted"
		|| (!r3 in Scope[1461][3])
	{
		return Scope[1461][2]
	}
	ACCU = Scope[1460][5](Scope[1461][2])
	if (Scope[1460][5](Scope[1461][2]))
	{
		ACCU = func_unknown_92012
	}
	else
	{
		ACCU = func_unknown_92060
	}
	r0 = ACCU
	if (Scope[1461][3]["aborted"])
	{
		ACCU = r0()
	}
	else
	{
		ACCU = Scope[1460][10]
		if (!Scope[1460][10])
		{
			r3 = Scope[1][215]()
			ACCU = r3["addAbortListener"]
		}
		Scope[1460][10] = ACCU
		r1 = Scope[1460][10](Scope[1461][3], r0)
		r5 = r1[Scope[1460][3]]
		ACCU = Scope[1460][8](Scope[1461][2], r5)
	}
	return Scope[1461][2]
}
function func_unknown_92060()
{
	r3 = undefined
	{"cause": <uninitialized_value}["cause"] = Scope[1461][3][<invalid-map:73616572]
	ACCU = Scope[1460][4]
	r2 = new Scope[1460][4](r3, {"cause": <uninitialized_value})
	ACCU = Scope[1461][2][Scope[1460][7]](r2)
	return undefined
}
function func_unknown_92012()
{
	r3 = undefined
	{"cause": <uninitialized_value}["cause"] = Scope[1461][3][<invalid-map:73616572]
	ACCU = Scope[1460][4]
	r2 = new Scope[1460][4](r3, {"cause": <uninitialized_value})
	ACCU = Scope[1461][2]["destroy"](r2)
	return undefined
}
function func_unknown_91748(a0, a1)
{
	r2 = "signal"
	ACCU = Scope[1460][11](a0, r2)
	if (!Scope[1460][5](a1))
	{
		if (!Scope[1460][6](a1))
		{
			r1 = "stream"
			ACCU = Scope[1460][9]
			r3 = a1
			throw new Scope[1460][9](r1, [<undefined, <undefined, "Stream"], r3)
		}
	}
	return Scope[1460][2][<invalid-map:6f707865]["addAbortSignalNoValidate"](a0, a1)
}
function func_unknown_91635(a0, a1)
{
	if (!typeof(a0) == "object")
	r0 = "aborted"
		|| (!r0 in a0)
	{
		r2 = <undefined
		ACCU = Scope[1460][9]
		r1 = a1
		r3 = a0
		throw new Scope[1460][9](r1, r2, r3)
	}
	return undefined
}
function func_unknown_90221()
{
	r2 = Scope[1]
	Scope[1462][2] = null
	Scope[1462][3] = null
	Scope[1462][4] = func_unknown_91176
	if (Scope[1][236])
	{
		return Scope[1][235]
	}
	Scope[1][236] = 1
	r3 = Scope[1][181]()
	Scope[1462][2] = r3["ArrayIsArray"]
	r0 = r3["ObjectSetPrototypeOf"]
	Scope[1462][3] = Scope[1][21]["EventEmitter"]
	ACCU = r0(func_unknown_90325["prototype"], Scope[1462][3]["prototype"])
	ACCU = r0(func_unknown_90325, Scope[1462][3])
	func_unknown_90325["prototype"]["pipe"] = func_unknown_90403
	{"Stream": <uninitialized_value, "prependListener": <uninitialized_value}["Stream"] = func_unknown_90325
	{"Stream": <uninitialized_value, "prependListener": <uninitialized_value}["prependListener"] = Scope[1462][4]
	Scope[1][235] = {"Stream": <uninitialized_value, "prependListener": <uninitialized_value}
	return Scope[1][235]
}
function func_unknown_90403(a0, a1)
{
	r0 = Scope[1462]
	Scope[1463][2] = a0
	Scope[1463][3] = null
	Scope[1463][4] = func_unknown_90432
	Scope[1463][5] = func_unknown_90509
	Scope[1463][6] = null
	Scope[1463][7] = func_unknown_90643
	Scope[1463][8] = func_unknown_90674
	Scope[1463][9] = func_unknown_90739
	Scope[1463][10] = func_unknown_90843
	Scope[1463][3] = this
	r3 = "data"
	ACCU = Scope[1463][3]["on"](r3, Scope[1463][4])
	r3 = "drain"
	ACCU = Scope[1463][2]["on"](r3, Scope[1463][5])
	if (!(Scope[1463][2]["_isStdio"]))
	{
		ACCU = !(a1)
		if (!!(a1))
		{
			r1 = a1["end"]
			ACCU = !(r1 === false)
		}
		if (ACCU)
		{
			r3 = "end"
			ACCU = Scope[1463][3]["on"](r3, Scope[1463][7])
			r3 = <undefined
			ACCU = Scope[1463][3]["on"](r3, Scope[1463][8])
		}
	}
	Scope[1463][6] = false
	r3 = "error"
	ACCU = Scope[1462][4](Scope[1463][3], r3, Scope[1463][9])
	r3 = "error"
	ACCU = Scope[1462][4](Scope[1463][2], r3, Scope[1463][9])
	r3 = "end"
	ACCU = Scope[1463][3]["on"](r3, Scope[1463][10])
	r3 = <undefined
	ACCU = Scope[1463][3]["on"](r3, Scope[1463][10])
	r3 = <undefined
	ACCU = Scope[1463][2]["on"](r3, Scope[1463][10])
	r3 = "pipe"
	ACCU = Scope[1463][2]["emit"](r3, Scope[1463][3])
	return Scope[1463][2]
}
function func_unknown_90843()
{
	r2 = "data"
	ACCU = Scope[1463][3]["removeListener"](r2, Scope[1463][4])
	r2 = "drain"
	ACCU = Scope[1463][2]["removeListener"](r2, Scope[1463][5])
	r2 = "end"
	ACCU = Scope[1463][3]["removeListener"](r2, Scope[1463][7])
	r2 = <undefined
	ACCU = Scope[1463][3]["removeListener"](r2, Scope[1463][8])
	r2 = "error"
	ACCU = Scope[1463][3]["removeListener"](r2, Scope[1463][9])
	r2 = "error"
	ACCU = Scope[1463][2]["removeListener"](r2, Scope[1463][9])
	r2 = "end"
	ACCU = Scope[1463][3]["removeListener"](r2, Scope[1463][10])
	r2 = <undefined
	ACCU = Scope[1463][3]["removeListener"](r2, Scope[1463][10])
	r2 = <undefined
	ACCU = Scope[1463][2]["removeListener"](r2, Scope[1463][10])
	return undefined
}
function func_unknown_90739(a0)
{
	ACCU = Scope[1463][10]()
	r3 = "error"
	r0 = Scope[1462][3]["listenerCount"](this, r3)
	if (r0 === 0)
	{
		r0 = this["emit"]
		r2 = "error"
		ACCU = r0(r2, a0)
	}
	return undefined
}
function func_unknown_90674()
{
	if (!Scope[1463][6])
	{
		Scope[1463][6] = true
		if (typeof(Scope[1463][2]["destroy"]) == "function")
		{
			ACCU = Scope[1463][2]["destroy"]()
		}
	}
	return undefined
}
function func_unknown_90643()
{
	if (!Scope[1463][6])
	{
		Scope[1463][6] = true
		ACCU = Scope[1463][2]["end"]()
	}
	return undefined
}
function func_unknown_90509()
{
	if (Scope[1463][3]["readable"])
	{
		if (Scope[1463][3]["resume"])
		{
			ACCU = Scope[1463][3]["resume"]()
		}
	}
	return undefined
}
function func_unknown_90432(a0)
{
	if (Scope[1463][2]["writable"])
	{
		r0 = Scope[1463][2][<undefined](a0)
		if (r0 === false)
		{
			if (Scope[1463][3]["pause"])
			{
				ACCU = Scope[1463][3]["pause"]()
			}
		}
	}
	return undefined
}
function func_unknown_91176(a0, a1, a2)
{
	if (typeof(a0["prependListener"]) == "function")
	{
		r0 = a0["prependListener"]
		return r0(a1, a2)
	}
	if (!a0["_events"])
	r0 = a0["_events"]
		|| (!r0[a1])
	{
		r0 = a0["on"]
		ACCU = r0(a1, a2)
	}
	else
	{
		r1 = a0["_events"]
		r1 = r1[a1]
		if (Scope[1462][2](r1))
		{
			r1 = a0["_events"]
			r1 = r1[a1]
			r0 = r1[<invalid-map:68736e75]
			ACCU = r0(a2)
		}
		else
		{
			r0 = a0["_events"]
			[0, 0][0] = a2
			r4 = a0["_events"]
			[0, 0][1] = r4[a1]
			r0[a1] = [0, 0]
			ACCU = [0, 0]
		}
	}
	return undefined
}
function func_unknown_90325(a0)
{
	ACCU = Scope[1462][3][<invalid-map:6c6c6163](this, a0)
	return undefined
}
function func_unknown_87269()
{
	r5 = Scope[1]
	Scope[1464][2] = null
	Scope[1464][3] = null
	Scope[1464][4] = null
	Scope[1464][5] = null
	Scope[1464][6] = null
	Scope[1464][7] = null
	Scope[1464][8] = null
	Scope[1464][9] = null
	Scope[1464][10] = null
	Scope[1464][11] = null
	Scope[1464][12] = func_unknown_87506
	Scope[1464][13] = func_unknown_87876
	Scope[1464][14] = func_unknown_88125
	Scope[1464][15] = func_unknown_88153
	Scope[1464][16] = func_unknown_88319
	Scope[1464][17] = func_unknown_88934
	Scope[1464][18] = func_unknown_89411
	Scope[1464][19] = func_unknown_89692
	Scope[1464][20] = func_unknown_89716
	Scope[1464][21] = func_unknown_89793
	Scope[1464][22] = func_unknown_89823
	if (Scope[1][233])
	{
		return Scope[1][232]
	}
	Scope[1][233] = 1
	Scope[1464][2] = Scope[1][226]()
	r6 = Scope[1][219]()
	Scope[1464][3] = r6["aggregateTwoErrors"]
	r7 = r6["codes"]
	Scope[1464][4] = r7["ERR_MULTIPLE_CALLBACK"]
	Scope[1464][5] = r6["AbortError"]
	r6 = Scope[1][181]()
	r0 = r6["Symbol"]
	r6 = Scope[1][229]()
	Scope[1464][6] = r6["kIsDestroyed"]
	Scope[1464][7] = r6["isDestroyed"]
	Scope[1464][8] = r6["isFinished"]
	Scope[1464][9] = r6["isServerRequest"]
	r7 = "kDestroy"
	Scope[1464][10] = r0(r7)
	r7 = "kConstruct"
	Scope[1464][11] = r0(r7)
	{"construct": <uninitialized_value, "destroyer": <uninitialized_value, "destroy": <uninitialized_value, "undestroy": <uninitialized_value, "errorOrDestroy": <uninitialized_value}["construct"] = func_unknown_89212
	{"construct": <uninitialized_value, "destroyer": <uninitialized_value, "destroy": <uninitialized_value, "undestroy": <uninitialized_value, "errorOrDestroy": <uninitialized_value}["destroyer"] = func_unknown_89873
	{"construct": <uninitialized_value, "destroyer": <uninitialized_value, "destroy": <uninitialized_value, "undestroy": <uninitialized_value, "errorOrDestroy": <uninitialized_value}["destroy"] = func_unknown_87595
	{"construct": <uninitialized_value, "destroyer": <uninitialized_value, "destroy": <uninitialized_value, "undestroy": <uninitialized_value, "errorOrDestroy": <uninitialized_value}["undestroy"] = func_unknown_88495
	{"construct": <uninitialized_value, "destroyer": <uninitialized_value, "destroy": <uninitialized_value, "undestroy": <uninitialized_value, "errorOrDestroy": <uninitialized_value}["errorOrDestroy"] = Scope[1464][17]
	Scope[1][232] = {"construct": <uninitialized_value, "destroyer": <uninitialized_value, "destroy": <uninitialized_value, "undestroy": <uninitialized_value, "errorOrDestroy": <uninitialized_value}
	return Scope[1][232]
}
function func_unknown_89873(a0, a1)
{
	if (!!(a0))
	{
		if (!Scope[1464][7](a0))
		{
			if (!(a1))
			{
				if (!(Scope[1464][8](a0)))
				{
					a1 = new Scope[1464][5](Scope[1464][5])
				}
			}
			if (Scope[1464][9](a0))
			{
				a0["socket"] = null
				r0 = a0["destroy"]
				ACCU = r0(a1)
			}
			else
			{
				if (Scope[1464][20](a0))
				{
					r0 = a0["abort"]
					ACCU = r0()
				}
				else
				{
					r1 = a0["req"]
					if (Scope[1464][20](r1))
					{
						r1 = a0["req"]
						r0 = r1["abort"]
						ACCU = r0()
					}
					else
					{
						if (typeof(a0["destroy"]) == "function")
						{
							r0 = a0["destroy"]
							ACCU = r0(a1)
						}
						else
						{
							if (typeof(a0[<undefined]) == "function")
							{
								r0 = a0[<undefined]
								ACCU = r0()
							}
							else
							{
								if (a1)
								{
									r3 = a0
									r4 = a1
									ACCU = Scope[1464][2]["nextTick"](Scope[1464][22], r3, r4)
								}
								else
								{
									ACCU = Scope[1464][2]["nextTick"](Scope[1464][21], a0)
								}
							}
						}
					}
				}
			}
			if (!a0["destroyed"])
			{
				a0[Scope[1464][6]] = true
				ACCU = true
			}
		}
	}
	return undefined
}
function func_unknown_89823(a0, a1)
{
	r0 = a0["emit"]
	r2 = "error"
	ACCU = r0(r2, a1)
	ACCU = Scope[1464][2]["nextTick"](Scope[1464][21], a0)
	return undefined
}
function func_unknown_89793(a0)
{
	r0 = a0["emit"]
	r2 = <undefined
	ACCU = r0(r2)
	return undefined
}
function func_unknown_89716(a0)
{
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["setHeader"]
	}
	if (ACCU)
	{
		ACCU = typeof(a0["abort"]) == "function"
	}
	return ACCU
}
function func_unknown_89692(a0)
{
	r0 = a0["emit"]
	ACCU = r0(Scope[1464][11])
	return undefined
}
function func_unknown_89411(a0)
{
	r0 = Scope[1464]
	Scope[1465][2] = a0
	Scope[1465][3] = null
	Scope[1465][4] = func_unknown_89434
	ACCU = false
	Scope[1465][3] = false
	r1 = <context>
	try
	{
		ACCU = Scope[1465][2]["_construct"](func_unknown_89634)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1465]
		ACCU = Scope[1464][2]["nextTick"](Scope[1465][4], Scope[1466][2])
		ACCU = Scope[1465]
	}
	return undefined
}
function func_unknown_89634(a0)
{
	ACCU = Scope[1464][2]["nextTick"](Scope[1465][4], a0)
	return undefined
}
function func_unknown_89434(a0)
{
	if (Scope[1465][3])
	{
		ACCU = a0
		if (!a0 == undefined)
		{
			ACCU = new Scope[1464][4](r0)
		}
		r5 = ACCU
		ACCU = Scope[1464][17](Scope[1465][2], r5)
		return undefined
	}
	Scope[1465][3] = true
	ACCU = Scope[1465][2]["_writableState"]
	if (!Scope[1465][2]["_writableState"])
	{
		ACCU = Scope[1465][2]["_readableState"]
	}
	r2 = ACCU
	if (Scope[1465][2]["_readableState"])
	{
		Scope[1465][2]["_readableState"]["constructed"] = true
		ACCU = true
	}
	if (Scope[1465][2]["_writableState"])
	{
		Scope[1465][2]["_writableState"]["constructed"] = true
		ACCU = true
	}
	if (r2["destroyed"])
	{
		ACCU = Scope[1465][2]["emit"](Scope[1464][10], a0)
	}
	else
	{
		if (a0)
		{
			r5 = a0
			ACCU = Scope[1464][17](Scope[1465][2], r5, true)
		}
		else
		{
			ACCU = Scope[1464][2]["nextTick"](Scope[1464][19], Scope[1465][2])
		}
	}
	return undefined
}
function func_unknown_89212(a0, a1)
{
	if (!typeof(a0["_construct"]) == "function")
	{
		return undefined
	}
	r0 = a0["_readableState"]
	r1 = a0["_writableState"]
	if (r0)
	{
		r0["constructed"] = false
		ACCU = false
	}
	if (r1)
	{
		r1["constructed"] = false
		ACCU = false
	}
	r2 = a0["once"]
	ACCU = r2(Scope[1464][11], a1)
	r2 = a0["listenerCount"]
	r2 = r2(Scope[1464][11])
	if (!(r2 > 1))
	{
		ACCU = Scope[1464][2]["nextTick"](Scope[1464][18], a0)
	}
	return undefined
}
function func_unknown_88934(a0, a1, a2)
{
	r0 = a0["_readableState"]
	r1 = a0["_writableState"]
	if (!a0["_writableState"] == null)
		&& (r1["destroyed"])
		|| (!r0 == null)
		&& (r0["destroyed"])
	{
		return this
	}
	if (!r0 == null)
		&& (r0["autoDestroy"])
		|| (!r1 == null)
		&& (r1["autoDestroy"])
	{
		r2 = a0["destroy"]
		ACCU = r2(a1)
	}
	else
	{
		if (a1)
		{
			ACCU = a1["stack"]
			if (r1)
			{
				if (!(r1["errored"]))
				{
					r1["errored"] = a1
					ACCU = a1
				}
			}
			if (r0)
			{
				if (!(r0["errored"]))
				{
					r0["errored"] = a1
					ACCU = a1
				}
			}
			if (a2)
			{
				r5 = a0
				r6 = a1
				ACCU = Scope[1464][2]["nextTick"](Scope[1464][16], r5, r6)
			}
			else
			{
				ACCU = Scope[1464][16](a0, a1)
			}
		}
	}
	return undefined
}
function func_unknown_88495()
{
	r0 = this["_readableState"]
	r1 = this["_writableState"]
	if (r0)
	{
		r0["constructed"] = true
		r0[<undefined] = false
		r0["closeEmitted"] = false
		r0["destroyed"] = false
		r0["errored"] = null
		r0["errorEmitted"] = false
		r0["reading"] = false
		r3 = r0["readable"]
		r0["ended"] = r3 === false
		r3 = r0["readable"]
		ACCU = r3 === false
		r3 = r3 === false
		r0["endEmitted"] = ACCU
		ACCU = r3
	}
	if (r1)
	{
		r1["constructed"] = true
		r1["destroyed"] = false
		r1[<undefined] = false
		r1["closeEmitted"] = false
		r1["errored"] = null
		r1["errorEmitted"] = false
		r1["finalCalled"] = false
		r1["prefinished"] = false
		r3 = r1["writable"]
		r1["ended"] = r3 === false
		r3 = r1["writable"]
		r1["ending"] = r3 === false
		r3 = r1["writable"]
		ACCU = r3 === false
		r3 = r3 === false
		r1["finished"] = ACCU
		ACCU = r3
	}
	return undefined
}
function func_unknown_88319(a0, a1)
{
	r0 = a0["_readableState"]
	r1 = a0["_writableState"]
	ACCU = !(a0["_writableState"] == null)
	if (!(a0["_writableState"] == null))
	{
		ACCU = r1["errorEmitted"]
	}
	if (!ACCU)
	{
		ACCU = !(r0 == null)
		if (!(r0 == null))
		{
			ACCU = r0["errorEmitted"]
		}
		if (!ACCU)
		{
			if (r1)
			{
				r1["errorEmitted"] = true
				ACCU = true
			}
			if (r0)
			{
				r0["errorEmitted"] = true
				ACCU = true
			}
			r2 = a0["emit"]
			r4 = "error"
			ACCU = r2(r4, a1)
		}
	}
	return undefined
}
function func_unknown_88153(a0)
{
	r0 = a0["_readableState"]
	r1 = a0["_writableState"]
	if (a0["_writableState"])
	{
		r1["closeEmitted"] = true
		ACCU = true
	}
	if (r0)
	{
		r0["closeEmitted"] = true
		ACCU = true
	}
	ACCU = !(r1 == null)
	if (!(r1 == null))
	{
		ACCU = r1["emitClose"]
	}
	if (!ACCU)
	{
		ACCU = !(r0 == null)
		if (!(r0 == null))
		{
			ACCU = r0["emitClose"]
		}
	}
	if (ACCU)
	{
		r2 = a0["emit"]
		r4 = <undefined
		ACCU = r2(r4)
	}
	return undefined
}
function func_unknown_88125(a0, a1)
{
	ACCU = Scope[1464][16](a0, a1)
	ACCU = Scope[1464][15](a0)
	return undefined
}
function func_unknown_87876(a0, a1, a2)
{
	r1 = Scope[1464]
	Scope[1467][3] = a0
	Scope[1467][2] = a2
	Scope[1467][4] = null
	ACCU = false
	Scope[1467][4] = false
	r2 = <context>
	try
	{
		ACCU = a1
		if (!a1)
		{
			ACCU = Scope[1467][3]["_destroy"](null, func_unknown_87903)
		}
	}
	catch
	{
		r3 = ACCU
		ACCU = null
		r3 = Scope[1467]
		ACCU = func_unknown_87903(Scope[1468][2])
		ACCU = Scope[1467]
	}
	return undefined
}
function func_unknown_87903(a0)
{
	if (Scope[1467][4])
	{
		return undefined
	}
	Scope[1467][4] = true
	r3 = a0
	ACCU = Scope[1464][12](r3, Scope[1467][3]["_writableState"], Scope[1467][3]["_readableState"])
	if (Scope[1467][3]["_writableState"])
	{
		Scope[1467][3]["_writableState"][<undefined] = true
		ACCU = true
	}
	if (Scope[1467][3]["_readableState"])
	{
		Scope[1467][3]["_readableState"][<undefined] = true
		ACCU = true
	}
	if (typeof(Scope[1467][2]) == "function")
	{
		ACCU = Scope[1467][2](a0)
	}
	if (a0)
	{
		r6 = a0
		ACCU = Scope[1464][2]["nextTick"](Scope[1464][14], Scope[1467][3], r6)
	}
	else
	{
		ACCU = Scope[1464][2]["nextTick"](Scope[1464][15], Scope[1467][3])
	}
	return undefined
}
function func_unknown_87595(a0, a1)
{
	r3 = Scope[1464]
	Scope[1469][3] = a0
	Scope[1469][2] = a1
	r0 = this["_readableState"]
	ACCU = this["_writableState"]
	r1 = this["_writableState"]
	if (!this["_writableState"])
	{
		ACCU = r0
	}
	r2 = ACCU
	if (!r1 == null)
		&& (r1["destroyed"])
		|| (!r0 == null)
	ACCU = r0["destroyed"]
		&& (r0["destroyed"])
	{
		if (typeof(Scope[1469][2]) == "function")
		{
			ACCU = Scope[1469][2]()
		}
		ACCU = this
	}
	else
	{
		r6 = r1
		r7 = r0
		ACCU = Scope[1464][12](Scope[1469][3], r6, r7)
		if (r1)
		{
			r1["destroyed"] = true
			ACCU = true
		}
		if (r0)
		{
			r0["destroyed"] = true
			ACCU = true
		}
		if (r2["constructed"])
		{
			r5 = this
			ACCU = Scope[1464][13](r5, Scope[1469][3], Scope[1469][2])
		}
		else
		{
			r4 = this["once"]
			ACCU = r4(Scope[1464][10], func_unknown_87837)
		}
		ACCU = this
	}
	return ACCU
}
function func_unknown_87837(a0)
{
	r2 = Scope[1464][3](a0, Scope[1469][3])
	r1 = this
	ACCU = Scope[1464][13](r1, r2, Scope[1469][2])
	return undefined
}
function func_unknown_87506(a0, a1, a2)
{
	if (a0)
	{
		ACCU = a0["stack"]
		if (a1)
		{
			if (!(a1["errored"]))
			{
				a1["errored"] = a0
				ACCU = a0
			}
		}
		if (a2)
		{
			if (!(a2["errored"]))
			{
				a2["errored"] = a0
				ACCU = a0
			}
		}
	}
	return undefined
}
function func_unknown_84088()
{
	r2 = Scope[1]
	Scope[1470][2] = null
	Scope[1470][3] = null
	Scope[1470][4] = null
	Scope[1470][5] = null
	Scope[1470][6] = null
	Scope[1470][7] = null
	Scope[1470][8] = null
	Scope[1470][9] = null
	Scope[1470][10] = null
	Scope[1470][11] = null
	Scope[1470][12] = null
	Scope[1470][13] = null
	Scope[1470][14] = null
	Scope[1470][15] = null
	Scope[1470][16] = null
	Scope[1470][17] = null
	Scope[1470][18] = null
	Scope[1470][19] = null
	Scope[1470][20] = null
	Scope[1470][21] = null
	Scope[1470][22] = null
	Scope[1470][23] = null
	Scope[1470][24] = null
	Scope[1470][25] = null
	Scope[1470][26] = null
	Scope[1470][27] = null
	Scope[1470][28] = null
	Scope[1470][29] = null
	Scope[1470][30] = func_unknown_84661
	Scope[1470][31] = null
	Scope[1470][32] = func_unknown_84737
	Scope[1470][33] = func_unknown_86711
	if (Scope[1][230])
	{
		return Scope[1][223][<invalid-map:6f707865]
	}
	Scope[1][230] = 1
	Scope[1470][2] = Scope[1][226]()
	r3 = Scope[1][219]()
	Scope[1470][3] = r3["AbortError"]
	r0 = r3["codes"]
	Scope[1470][4] = r0["ERR_INVALID_ARG_TYPE"]
	Scope[1470][5] = r0["ERR_STREAM_PREMATURE_CLOSE"]
	r3 = Scope[1][215]()
	Scope[1470][6] = r3["kEmptyObject"]
	Scope[1470][7] = r3["once"]
	r3 = Scope[1][222]()
	Scope[1470][8] = r3["validateAbortSignal"]
	Scope[1470][9] = r3["validateFunction"]
	Scope[1470][10] = r3["validateObject"]
	Scope[1470][11] = r3["validateBoolean"]
	r3 = Scope[1][181]()
	Scope[1470][12] = r3["Promise"]
	Scope[1470][13] = r3["PromisePrototypeThen"]
	Scope[1470][14] = r3["SymbolDispose"]
	r3 = Scope[1][229]()
	Scope[1470][15] = r3["isClosed"]
	Scope[1470][16] = r3["isReadable"]
	Scope[1470][17] = r3["isReadableNodeStream"]
	Scope[1470][18] = r3["isReadableStream"]
	Scope[1470][19] = r3["isReadableFinished"]
	Scope[1470][20] = r3["isReadableErrored"]
	Scope[1470][21] = r3["isWritable"]
	Scope[1470][22] = r3["isWritableNodeStream"]
	Scope[1470][23] = r3["isWritableStream"]
	Scope[1470][24] = r3["isWritableFinished"]
	Scope[1470][25] = r3["isWritableErrored"]
	Scope[1470][26] = r3["isNodeStream"]
	Scope[1470][27] = r3["willEmitClose"]
	Scope[1470][28] = r3["kIsClosedPromise"]
	Scope[1470][29] = undefined
	Scope[1470][31] = func_unknown_84720
	Scope[1][223][<invalid-map:6f707865] = Scope[1470][32]
	Scope[1][223][<invalid-map:6f707865]["finished"] = func_unknown_87023
	return Scope[1][223][<invalid-map:6f707865]
}
function func_unknown_84720()
{
	return undefined
}
function func_unknown_87023(a0, a1)
{
	r1 = Scope[1470]
	Scope[1471][3] = a0
	Scope[1471][2] = a1
	Scope[1471][4] = null
	Scope[1471][4] = false
	if (Scope[1471][2] === null)
	{
		Scope[1471][2] = Scope[1470][6]
	}
	if (!(Scope[1471][2] === null))
	{
		if (!(Scope[1471][2] === undefined))
		{
			if (Scope[1471][2]["cleanup"])
			{
				r4 = "cleanup"
				ACCU = Scope[1470][11](Scope[1471][2]["cleanup"], r4)
				Scope[1471][4] = Scope[1471][2]["cleanup"]
			}
		}
	}
	ACCU = Scope[1470][12]
	return new Scope[1470][12](func_unknown_87147)
}
function func_unknown_87147(a0, a1)
{
	r0 = Scope[1471]
	Scope[1472][3] = a0
	Scope[1472][2] = a1
	Scope[1472][4] = null
	Scope[1472][4] = Scope[1470][32](Scope[1471][3], Scope[1471][2], func_unknown_87169)
	return undefined
}
function func_unknown_87169(a0)
{
	if (Scope[1471][4])
	{
		ACCU = Scope[1472][4]()
	}
	if (a0)
	{
		ACCU = Scope[1472][2](a0)
	}
	else
	{
		ACCU = Scope[1472][3]()
	}
	return undefined
}
function func_unknown_86711(a0, a1, a2)
{
	r2 = Scope[1470]
	Scope[1473][4] = a0
	Scope[1473][3] = a1
	Scope[1473][2] = a2
	Scope[1473][5] = null
	Scope[1473][5] = false
	r0 = Scope[1470][31]
	if (Scope[1473][3]["signal"])
	{
		if (Scope[1473][3]["signal"]["aborted"])
		{
			ACCU = Scope[1470][2]["nextTick"](func_unknown_86749)
		}
		else
		{
			r3 = Scope[1473]
			Scope[1474][2] = null
			Scope[1474][3] = null
			ACCU = Scope[1470][29]
			if (!Scope[1470][29])
			{
				r4 = Scope[1][215]()
				ACCU = r4["addAbortListener"]
			}
			Scope[1470][29] = ACCU
			Scope[1474][2] = Scope[1470][29](Scope[1473][3]["signal"], func_unknown_86749)
			Scope[1474][3] = Scope[1473][2]
			Scope[1473][2] = Scope[1470][7](func_unknown_86901)
			ACCU = Scope[1473]
		}
	}
	ACCU = Scope[1470][13](Scope[1473][4][Scope[1470][28]]["promise"], func_unknown_86942, func_unknown_86942)
	return Scope[1470][31]
}
function func_unknown_86942()
{
	r1 = Scope[1473]
	r0 = ...
	Scope[1475][2] = null
	Scope[1475][2] = r0
	if (!Scope[1473][5])
	{
		ACCU = Scope[1470][2]["nextTick"](func_unknown_86965)
	}
	return undefined
}
function func_unknown_86965()
{
	return Scope[1473][2]["apply"](Scope[1473][4], Scope[1475][2])
}
function func_unknown_86901()
{
	r1 = ...
	r0 = ...
	ACCU = Scope[1474][2][Scope[1470][14]]()
	ACCU = Scope[1474][3]["apply"](Scope[1473][4], r1)
	return undefined
}
function func_unknown_86749()
{
	ACCU = Scope[1473][5]
	Scope[1473][5] = true
	r4 = undefined
	{"cause": <uninitialized_value}["cause"] = Scope[1473][3]["signal"][<invalid-map:73616572]
	ACCU = Scope[1470][3]
	r3 = new Scope[1470][3](r4, {"cause": <uninitialized_value})
	ACCU = Scope[1473][2][<invalid-map:6c6c6163](Scope[1473][4], r3)
	return undefined
}
function func_unknown_84737(a0, a1, a2)
{
	r7 = Scope[1470]
	Scope[1476][4] = a0
	Scope[1476][3] = a1
	Scope[1476][2] = a2
	r5 = unmapped(a0)
	Scope[1476][5] = null
	Scope[1476][6] = null
	Scope[1476][7] = null
	Scope[1476][8] = null
	Scope[1476][9] = null
	Scope[1476][10] = null
	Scope[1476][11] = null
	Scope[1476][12] = null
	Scope[1476][13] = null
	Scope[1476][14] = null
	Scope[1476][15] = null
	Scope[1476][16] = null
	Scope[1476][17] = null
	r8 = r5["length"]
	if (r8 === 2)
	{
		Scope[1476][2] = Scope[1476][3]
		Scope[1476][3] = Scope[1470][6]
	}
	else
	{
		if (Scope[1476][3] == null)
		{
			Scope[1476][3] = Scope[1470][6]
		}
		else
		{
			r10 = "options"
			ACCU = Scope[1470][10](Scope[1476][3], r10)
		}
	}
	r10 = "callback"
	ACCU = Scope[1470][9](Scope[1476][2], r10)
	r10 = "options.signal"
	ACCU = Scope[1470][8](Scope[1476][3]["signal"], r10)
	Scope[1476][2] = Scope[1470][7](Scope[1476][2])
	if (Scope[1470][18](Scope[1476][4]))
		|| (Scope[1470][23](Scope[1476][4]))
	{
		return Scope[1470][33](Scope[1476][4], Scope[1476][3], Scope[1476][2])
	}
	if (!Scope[1470][26](Scope[1476][4]))
	{
		r9 = "stream"
		ACCU = Scope[1470][4]
		throw new Scope[1470][4](r9, [<undefined, <undefined, "Stream"], Scope[1476][4])
	}
	if (!Scope[1476][3]["readable"] == null)
	ACCU = Scope[1476][3]["readable"]
		&& (!Scope[1476][3]["readable"] == undefined)
	{
		ACCU = Scope[1476][3]["readable"]
	}
	else
	{
		ACCU = Scope[1470][17](Scope[1476][4])
	}
	Scope[1476][5] = ACCU
	if (!Scope[1476][3]["writable"] == null)
	ACCU = Scope[1476][3]["writable"]
		&& (!Scope[1476][3]["writable"] == undefined)
	{
		ACCU = Scope[1476][3]["writable"]
	}
	else
	{
		ACCU = Scope[1470][22](Scope[1476][4])
	}
	Scope[1476][6] = ACCU
	Scope[1476][7] = func_unknown_85104
	ACCU = Scope[1470][27](Scope[1476][4])
	if (Scope[1470][27](Scope[1476][4]))
	{
		r8 = Scope[1470][17](Scope[1476][4])
		ACCU = r8 === Scope[1476][5]
		if (r8 === Scope[1476][5])
		{
			r8 = Scope[1470][22](Scope[1476][4])
			ACCU = r8 === Scope[1476][6]
		}
	}
	Scope[1476][8] = ACCU
	Scope[1476][9] = Scope[1470][24](Scope[1476][4], false)
	Scope[1476][10] = func_unknown_85175
	Scope[1476][11] = Scope[1470][19](Scope[1476][4], false)
	Scope[1476][12] = func_unknown_85274
	Scope[1476][13] = func_unknown_85351
	Scope[1476][14] = Scope[1470][15](Scope[1476][4])
	Scope[1476][15] = func_unknown_85387
	Scope[1476][16] = func_unknown_85657
	if (Scope[1470][30](Scope[1476][4]))
	{
		r10 = "complete"
		ACCU = Scope[1476][4]["on"](r10, Scope[1476][10])
		if (!Scope[1476][8])
		{
			r10 = "abort"
			ACCU = Scope[1476][4]["on"](r10, Scope[1476][15])
		}
		if (Scope[1476][4]["req"])
		{
			ACCU = Scope[1476][16]()
		}
		else
		{
			r10 = "request"
			ACCU = Scope[1476][4]["on"](r10, Scope[1476][16])
		}
	}
	else
	{
		if (Scope[1476][6])
		{
			if (!(Scope[1476][4]["_writableState"]))
			{
				r10 = "end"
				ACCU = Scope[1476][4]["on"](r10, Scope[1476][7])
				r10 = <undefined
				ACCU = Scope[1476][4]["on"](r10, Scope[1476][7])
			}
		}
	}
	if (!(Scope[1476][8]))
	{
		if (typeof(Scope[1476][4]["aborted"]) == "boolean")
		{
			r10 = "aborted"
			ACCU = Scope[1476][4]["on"](r10, Scope[1476][15])
		}
	}
	r10 = "end"
	ACCU = Scope[1476][4]["on"](r10, Scope[1476][12])
	r10 = "finish"
	ACCU = Scope[1476][4]["on"](r10, Scope[1476][10])
	if (!(Scope[1476][3]["error"] === false))
	{
		r10 = "error"
		ACCU = Scope[1476][4]["on"](r10, Scope[1476][13])
	}
	r10 = <undefined
	ACCU = Scope[1476][4]["on"](r10, Scope[1476][15])
	if (Scope[1476][14])
	{
		ACCU = Scope[1470][2]["nextTick"](Scope[1476][15])
	}
	else
	{
		if (!Scope[1476][4]["_writableState"] == null)
			&& (Scope[1476][4]["_writableState"]["errorEmitted"])
			|| (!Scope[1476][4]["_readableState"] == null)
			&& (Scope[1476][4]["_readableState"]["errorEmitted"])
		{
			if (!Scope[1476][8])
			{
				ACCU = Scope[1470][2]["nextTick"](func_unknown_85569)
			}
		}
		else
		{
			ACCU = !(Scope[1476][5])
			if (!(Scope[1476][5]))
			{
				ACCU = !(Scope[1476][8])
				if (!!(Scope[1476][8]))
				{
					ACCU = Scope[1470][16](Scope[1476][4])
				}
				if (ACCU)
				{
					if (!Scope[1476][9])
					{
						r8 = Scope[1470][21](Scope[1476][4])
						ACCU = r8 === false
					}
				}
			}
			if (!ACCU)
			{
				ACCU = !(Scope[1476][6])
				if (!(Scope[1476][6]))
				{
					ACCU = !(Scope[1476][8])
					if (!!(Scope[1476][8]))
					{
						ACCU = Scope[1470][21](Scope[1476][4])
					}
					if (ACCU)
					{
						if (!Scope[1476][11])
						{
							r8 = Scope[1470][16](Scope[1476][4])
							ACCU = r8 === false
						}
					}
				}
				if (!ACCU)
				{
					if (Scope[1476][4]["_readableState"])
					{
						if (Scope[1476][4]["req"])
						{
							ACCU = Scope[1476][4]["aborted"]
						}
					}
				}
			}
			if (ACCU)
			{
				ACCU = Scope[1470][2]["nextTick"](func_unknown_85569)
			}
		}
	}
	Scope[1476][17] = func_unknown_86125
	if (Scope[1476][3]["signal"])
	{
		if (!Scope[1476][14])
		{
			if (Scope[1476][3]["signal"]["aborted"])
			{
				ACCU = Scope[1470][2]["nextTick"](func_unknown_86486)
			}
			else
			{
				r8 = Scope[1476]
				Scope[1477][2] = null
				Scope[1477][3] = null
				ACCU = Scope[1470][29]
				if (!Scope[1470][29])
				{
					r9 = Scope[1][215]()
					ACCU = r9["addAbortListener"]
				}
				Scope[1470][29] = ACCU
				Scope[1477][2] = Scope[1470][29](Scope[1476][3]["signal"], func_unknown_86486)
				Scope[1477][3] = Scope[1476][2]
				Scope[1476][2] = Scope[1470][7](func_unknown_86655)
				ACCU = Scope[1476]
			}
		}
	}
	return Scope[1476][17]
}
function func_unknown_86655()
{
	r1 = ...
	r0 = ...
	ACCU = Scope[1477][2][Scope[1470][14]]()
	ACCU = Scope[1477][3]["apply"](Scope[1476][4], r1)
	return undefined
}
