function func_unknown_241735(a0, a1)
{
	r2 = Scope[1311]
	Scope[1312][2] = a0
	if (!Scope[1312][2]["readableObjectMode"] == null)
	ACCU = Scope[1312][2]["readableObjectMode"]
		&& (!Scope[1312][2]["readableObjectMode"] == undefined)
	{
		ACCU = Scope[1312][2]["readableObjectMode"]
	}
	else
	{
		ACCU = Scope[1312][2]["objectMode"]
	}
	r0 = ACCU
	if (!ACCU == null)
	ACCU = r0
		&& (!r0 == undefined)
	{
		ACCU = r0
	}
	else
	{
		ACCU = true
	}
	{"objectMode": <uninitialized_value}["objectMode"] = ACCU
	r7 = a1
	ACCU = _CopyDataProperties({"objectMode": <uninitialized_value}, r7)
	r6 = "destroy"
	{"objectMode": <uninitialized_value}[r6] = func_unknown_241878
	ACCU = Scope[1311][44]
	r4 = new Scope[1311][44]({"objectMode": <uninitialized_value})
	r3 = r4["wrap"]
	return r3(Scope[1312][2])
}
function func_unknown_241878(a0, a1)
{
	ACCU = Scope[1311][17]["destroyer"](Scope[1312][2], a0)
	ACCU = a1(a0)
	return undefined
}
function func_unknown_241659(a0, a1)
{
	r1 = Scope[1311][68]()
	r0 = r1["newReadableStreamFromStreamReadable"]
	return r0(a0, a1)
}
function func_unknown_241582(a0, a1)
{
	r1 = Scope[1311][68]()
	r0 = r1["newStreamReadableFromReadableStream"]
	return r0(a0, a1)
}
function func_unknown_241480(a0, a1)
{
	r2 = a0
	r3 = a1
	return Scope[1311][30](Scope[1311][44], r2, r3)
}
function func_unknown_240661(a0)
{
	//ToBoolean
	this[Scope[1311][28]] = a0
	return undefined
}
function func_unknown_240634()
{
	r0 = this[Scope[1311][28]]
	return !(r0 === false)
}
function func_unknown_240578()
{
	r0 = this["pipes"]
	return r0["length"]
}
function func_unknown_240464()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["endEmitted"]
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_240356(a0)
{
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		r0["destroyed"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_240289()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["destroyed"]
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_240184()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0[<undefined]
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_240093()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["errored"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_239986()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["encoding"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_239870()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["objectMode"]
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_239779()
{
	r0 = this["_readableState"]
	return r0["length"]
}
function func_unknown_239672(a0)
{
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		r0["flowing"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_239621()
{
	r0 = this["_readableState"]
	return r0["flowing"]
}
function func_unknown_239503()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["buffer"]
	}
	return ACCU
}
function func_unknown_239400()
{
	r0 = this["_readableState"]
	return r0["highWaterMark"]
}
function func_unknown_239192()
{
	r0 = this["_readableState"]
	r0 = r0["readable"]
	ACCU = !(r0 === false)
	if (!(r0 === false))
	{
		r0 = this["_readableState"]
		ACCU = r0["destroyed"]
		if (!r0["destroyed"])
		{
			r0 = this["_readableState"]
			ACCU = r0["errored"]
		}
		if (ACCU)
		{
			r0 = this["_readableState"]
			ACCU = !(r0["endEmitted"])
		}
	}
	//ToBoolean
	return ACCU
}
function func_unknown_239090()
{
	r0 = this["_readableState"]
	return r0["dataEmitted"]
}
function func_unknown_238970(a0)
{
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		//ToBoolean
		r1 = a0
		r0["readable"] = a0
		ACCU = r1
	}
	return undefined
}
function func_unknown_238862()
{
	ACCU = this["_readableState"]
	r0 = this["_readableState"]
	//ToBoolean
	if (this["_readableState"])
	{
		r1 = r0["readable"]
		ACCU = !(r1 === false)
		if (!(r1 === false))
		{
			if (!(r0["destroyed"]))
			{
				if (!(r0["errorEmitted"]))
				{
					ACCU = !(r0["endEmitted"])
				}
			}
		}
	}
	return ACCU
}
function func_unknown_238186(a0)
{
	if (!(a0 === undefined))
	{
		r2 = "options"
		ACCU = Scope[1311][27](a0, r2)
	}
	return Scope[1311][61](this, a0)
}
function func_unknown_238136()
{
	return Scope[1311][61](this)
}
function func_unknown_237716(a0)
{
	r3 = Scope[1311]
	Scope[1313][2] = this
	Scope[1313][3] = a0
	Scope[1313][4] = null
	Scope[1313][4] = false
	r6 = "data"
	ACCU = Scope[1313][3]["on"](r6, func_unknown_237741)
	r6 = "end"
	ACCU = Scope[1313][3]["on"](r6, func_unknown_237799)
	r6 = "error"
	ACCU = Scope[1313][3]["on"](r6, func_unknown_237835)
	r6 = <undefined
	ACCU = Scope[1313][3]["on"](r6, func_unknown_237864)
	r6 = "destroy"
	ACCU = Scope[1313][3]["on"](r6, func_unknown_237901)
	Scope[1313][2]["_read"] = func_unknown_237934
	r0 = Scope[1311][7](Scope[1313][3])
	r1 = 1
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		if (!Scope[1313][2][r2] === undefined) continue
		if (!typeof(Scope[1313][3][r2]) == "function") continue
		r6 = Scope[1313][3][r2]["bind"](Scope[1313][3])
		Scope[1313][2][r2] = Scope[1313][3][r2]["bind"](Scope[1313][3])
		ACCU = r6
		r1++
		r1 = r1
	}
	return Scope[1313][2]
}
function func_unknown_237934()
{
	if (Scope[1313][4])
	{
		if (Scope[1313][3]["resume"])
		{
			Scope[1313][4] = false
			ACCU = Scope[1313][3]["resume"]()
		}
	}
	return undefined
}
function func_unknown_237901()
{
	ACCU = Scope[1313][2]["destroy"]()
	return undefined
}
function func_unknown_237864()
{
	ACCU = Scope[1313][2]["destroy"]()
	return undefined
}
function func_unknown_237835(a0)
{
	ACCU = Scope[1311][32](Scope[1313][2], a0)
	return undefined
}
function func_unknown_237799()
{
	ACCU = Scope[1313][2][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_237741(a0)
{
	if (!(Scope[1313][2][<invalid-map:68737570](a0)))
	{
		if (Scope[1313][3]["pause"])
		{
			ACCU = Scope[1313][4]
			Scope[1313][4] = true
			ACCU = Scope[1313][3]["pause"]()
		}
	}
	return undefined
}
function func_unknown_237402()
{
	r1 = "call pause flowing=%j"
	r2 = this["_readableState"]
	r2 = r2["flowing"]
	ACCU = Scope[1311][15](r1, r2)
	r0 = this["_readableState"]
	r0 = r0["flowing"]
	if (!(r0 === false))
	{
		r1 = "pause"
		ACCU = Scope[1311][15](r1)
		r0 = this["_readableState"]
		r0["flowing"] = false
		r0 = this["emit"]
		r2 = "pause"
		ACCU = r0(r2)
	}
	r0 = this["_readableState"]
	r0[Scope[1311][28]] = true
	return this
}
function func_unknown_237041()
{
	r0 = this["_readableState"]
	if (!r0["flowing"])
	{
		r2 = "resume"
		ACCU = Scope[1311][15](r2)
		r0["flowing"] = !(r0["readableListening"])
		ACCU = Scope[1311][58](this, r0)
	}
	r0[Scope[1311][28]] = false
	return this
}
function func_unknown_236627(a0)
{
	r1 = unmapped(a0)
	r0 = Scope[1311][10]["prototype"]["removeAllListeners"]["apply"](this, r1)
	ACCU = a0 === "readable"
	if (!a0 === "readable")
	{
		ACCU = a0 === undefined
	}
	if (ACCU)
	{
		ACCU = Scope[1311][2]["nextTick"](Scope[1311][56], this)
	}
	return r0
}
function func_unknown_236438(a0, a1)
{
	r3 = this
	r4 = a0
	r5 = a1
	r0 = Scope[1311][10]["prototype"]["removeListener"][<invalid-map:6c6c6163](r3, r4, r5)
	if (a0 === "readable")
	{
		ACCU = Scope[1311][2]["nextTick"](Scope[1311][56], this)
	}
	return r0
}
function func_unknown_235975(a0, a1)
{
	r4 = this
	r5 = a0
	r6 = a1
	r0 = Scope[1311][10]["prototype"]["on"][<invalid-map:6c6c6163](r4, r5, r6)
	r1 = this["_readableState"]
	if (a0 === "data")
	{
		r3 = this["listenerCount"]
		r5 = "readable"
		r3 = r3(r5)
		r1["readableListening"] = r3 > 0
		r2 = r1["flowing"]
		if (!(r2 === false))
		{
			r2 = this["resume"]
			ACCU = r2()
		}
	}
	else
	{
		if (a0 === "readable")
		{
			if (!(r1["endEmitted"]))
			{
				if (!(r1["readableListening"]))
				{
					r1["needReadable"] = true
					r1["readableListening"] = true
					r1["flowing"] = false
					r1["emittedReadable"] = false
					r3 = "on readable"
					r4 = r1["length"]
					r5 = r1["reading"]
					ACCU = Scope[1311][15](r3, r4, r5)
					if (r1["length"])
					{
						ACCU = Scope[1311][51](this)
					}
					else
					{
						if (!r1["reading"])
						{
							ACCU = Scope[1311][2]["nextTick"](Scope[1311][57], this)
						}
					}
				}
			}
		}
	}
	return r0
}
