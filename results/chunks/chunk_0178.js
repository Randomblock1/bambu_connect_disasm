function func_unknown_110804(a0, a1)
{
	r2 = Scope[1441]
	Scope[1442][2] = a0
	if (!Scope[1442][2]["readableObjectMode"] == null)
	ACCU = Scope[1442][2]["readableObjectMode"]
		&& (!Scope[1442][2]["readableObjectMode"] == undefined)
	{
		ACCU = Scope[1442][2]["readableObjectMode"]
	}
	else
	{
		ACCU = Scope[1442][2]["objectMode"]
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
	{"objectMode": <uninitialized_value}[r6] = func_unknown_110947
	ACCU = Scope[1441][44]
	r4 = new Scope[1441][44]({"objectMode": <uninitialized_value})
	r3 = r4["wrap"]
	return r3(Scope[1442][2])
}
function func_unknown_110947(a0, a1)
{
	ACCU = Scope[1441][17]["destroyer"](Scope[1442][2], a0)
	ACCU = a1(a0)
	return undefined
}
function func_unknown_110728(a0, a1)
{
	r1 = Scope[1441][68]()
	r0 = r1["newReadableStreamFromStreamReadable"]
	return r0(a0, a1)
}
function func_unknown_110651(a0, a1)
{
	r1 = Scope[1441][68]()
	r0 = r1["newStreamReadableFromReadableStream"]
	return r0(a0, a1)
}
function func_unknown_110549(a0, a1)
{
	r2 = a0
	r3 = a1
	return Scope[1441][30](Scope[1441][44], r2, r3)
}
function func_unknown_109730(a0)
{
	//ToBoolean
	this[Scope[1441][28]] = a0
	return undefined
}
function func_unknown_109703()
{
	r0 = this[Scope[1441][28]]
	return !(r0 === false)
}
function func_unknown_109647()
{
	r0 = this["pipes"]
	return r0["length"]
}
function func_unknown_109533()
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
function func_unknown_109425(a0)
{
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		r0["destroyed"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_109358()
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
function func_unknown_109253()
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
function func_unknown_109162()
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
function func_unknown_109055()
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
function func_unknown_108939()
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
function func_unknown_108848()
{
	r0 = this["_readableState"]
	return r0["length"]
}
function func_unknown_108741(a0)
{
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		r0["flowing"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_108690()
{
	r0 = this["_readableState"]
	return r0["flowing"]
}
function func_unknown_108572()
{
	ACCU = this["_readableState"]
	if (this["_readableState"])
	{
		r0 = this["_readableState"]
		ACCU = r0["buffer"]
	}
	return ACCU
}
function func_unknown_108469()
{
	r0 = this["_readableState"]
	return r0["highWaterMark"]
}
function func_unknown_108261()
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
function func_unknown_108159()
{
	r0 = this["_readableState"]
	return r0["dataEmitted"]
}
function func_unknown_108039(a0)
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
function func_unknown_107931()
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
function func_unknown_107255(a0)
{
	if (!(a0 === undefined))
	{
		r2 = "options"
		ACCU = Scope[1441][27](a0, r2)
	}
	return Scope[1441][61](this, a0)
}
function func_unknown_107205()
{
	return Scope[1441][61](this)
}
function func_unknown_106785(a0)
{
	r3 = Scope[1441]
	Scope[1443][2] = this
	Scope[1443][3] = a0
	Scope[1443][4] = null
	Scope[1443][4] = false
	r6 = "data"
	ACCU = Scope[1443][3]["on"](r6, func_unknown_106810)
	r6 = "end"
	ACCU = Scope[1443][3]["on"](r6, func_unknown_106868)
	r6 = "error"
	ACCU = Scope[1443][3]["on"](r6, func_unknown_106904)
	r6 = <undefined
	ACCU = Scope[1443][3]["on"](r6, func_unknown_106933)
	r6 = "destroy"
	ACCU = Scope[1443][3]["on"](r6, func_unknown_106970)
	Scope[1443][2]["_read"] = func_unknown_107003
	r0 = Scope[1441][7](Scope[1443][3])
	r1 = 1
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		if (!Scope[1443][2][r2] === undefined) continue
		if (!typeof(Scope[1443][3][r2]) == "function") continue
		r6 = Scope[1443][3][r2]["bind"](Scope[1443][3])
		Scope[1443][2][r2] = Scope[1443][3][r2]["bind"](Scope[1443][3])
		ACCU = r6
		r1++
		r1 = r1
	}
	return Scope[1443][2]
}
function func_unknown_107003()
{
	if (Scope[1443][4])
	{
		if (Scope[1443][3]["resume"])
		{
			Scope[1443][4] = false
			ACCU = Scope[1443][3]["resume"]()
		}
	}
	return undefined
}
function func_unknown_106970()
{
	ACCU = Scope[1443][2]["destroy"]()
	return undefined
}
function func_unknown_106933()
{
	ACCU = Scope[1443][2]["destroy"]()
	return undefined
}
function func_unknown_106904(a0)
{
	ACCU = Scope[1441][32](Scope[1443][2], a0)
	return undefined
}
function func_unknown_106868()
{
	ACCU = Scope[1443][2][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_106810(a0)
{
	if (!(Scope[1443][2][<invalid-map:68737570](a0)))
	{
		if (Scope[1443][3]["pause"])
		{
			ACCU = Scope[1443][4]
			Scope[1443][4] = true
			ACCU = Scope[1443][3]["pause"]()
		}
	}
	return undefined
}
function func_unknown_106471()
{
	r1 = "call pause flowing=%j"
	r2 = this["_readableState"]
	r2 = r2["flowing"]
	ACCU = Scope[1441][15](r1, r2)
	r0 = this["_readableState"]
	r0 = r0["flowing"]
	if (!(r0 === false))
	{
		r1 = "pause"
		ACCU = Scope[1441][15](r1)
		r0 = this["_readableState"]
		r0["flowing"] = false
		r0 = this["emit"]
		r2 = "pause"
		ACCU = r0(r2)
	}
	r0 = this["_readableState"]
	r0[Scope[1441][28]] = true
	return this
}
function func_unknown_106110()
{
	r0 = this["_readableState"]
	if (!r0["flowing"])
	{
		r2 = "resume"
		ACCU = Scope[1441][15](r2)
		r0["flowing"] = !(r0["readableListening"])
		ACCU = Scope[1441][58](this, r0)
	}
	r0[Scope[1441][28]] = false
	return this
}
function func_unknown_105696(a0)
{
	r1 = unmapped(a0)
	r0 = Scope[1441][10]["prototype"]["removeAllListeners"]["apply"](this, r1)
	ACCU = a0 === "readable"
	if (!a0 === "readable")
	{
		ACCU = a0 === undefined
	}
	if (ACCU)
	{
		ACCU = Scope[1441][2]["nextTick"](Scope[1441][56], this)
	}
	return r0
}
function func_unknown_105507(a0, a1)
{
	r3 = this
	r4 = a0
	r5 = a1
	r0 = Scope[1441][10]["prototype"]["removeListener"][<invalid-map:6c6c6163](r3, r4, r5)
	if (a0 === "readable")
	{
		ACCU = Scope[1441][2]["nextTick"](Scope[1441][56], this)
	}
	return r0
}
function func_unknown_105044(a0, a1)
{
	r4 = this
	r5 = a0
	r6 = a1
	r0 = Scope[1441][10]["prototype"]["on"][<invalid-map:6c6c6163](r4, r5, r6)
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
					ACCU = Scope[1441][15](r3, r4, r5)
					if (r1["length"])
					{
						ACCU = Scope[1441][51](this)
					}
					else
					{
						if (!r1["reading"])
						{
							ACCU = Scope[1441][2]["nextTick"](Scope[1441][57], this)
						}
					}
				}
			}
		}
	}
	return r0
}
function func_unknown_104675(a0)
{
	r0 = this["_readableState"]
	r5 = r0["pipes"]
	r5 = r5["length"]
	if (r5 === 0)
	{
		return this
	}
	if (!a0)
	{
		r3 = r0["pipes"]
		r0["pipes"] = []
		r5 = this["pause"]
		ACCU = r5()
		r4 = 0
		while (true)
		{
			if (!r4 < r3["length"]) break
			r6 = r3[r4]
			r5 = r6["emit"]
			r7 = "unpipe"
			r8 = this
			ACCU = r5(r7, r8, {"hasUnpiped": <false})
			r4++
			r4 = r4
		}
		return this
	}
	r6 = r0["pipes"]
	r2 = Scope[1441][3](r6, a0)
	ACCU = r2 === -1
	if (r2 === -1)
	{
		ACCU = this
	}
	else
	{
		r6 = r0["pipes"]
		r5 = r6[<invalid-map:696c7073]
		ACCU = r5(r2, 1)
		r5 = r0["pipes"]
		r5 = r5["length"]
		if (r5 === 0)
		{
			r5 = this["pause"]
			ACCU = r5()
		}
		r5 = a0["emit"]
		r7 = "unpipe"
		r6 = a0
		r8 = this
		ACCU = r5(r7, r8, {"hasUnpiped": <false})
		ACCU = this
	}
	return ACCU
}
function func_unknown_102584(a0, a1)
{
	r1 = Scope[1441]
	Scope[1444][2] = a0
	Scope[1444][3] = null
	Scope[1444][4] = null
	Scope[1444][5] = func_unknown_102957
	Scope[1444][6] = func_unknown_103047
	Scope[1444][7] = null
	Scope[1444][8] = null
	Scope[1444][9] = func_unknown_103093
	Scope[1444][10] = func_unknown_103441
	Scope[1444][11] = func_unknown_103765
	Scope[1444][12] = func_unknown_103847
	Scope[1444][13] = func_unknown_104055
	Scope[1444][14] = func_unknown_104123
	Scope[1444][15] = func_unknown_104205
	Scope[1444][3] = this
	Scope[1444][4] = this["_readableState"]
	if (Scope[1444][4]["pipes"]["length"] === 1)
	{
		if (!Scope[1444][4]["multiAwaitDrain"])
		{
			Scope[1444][4]["multiAwaitDrain"] = true
			ACCU = Scope[1444][4]["awaitDrainWriters"]
			if (Scope[1444][4]["awaitDrainWriters"])
			{
				[0][0] = Scope[1444][4]["awaitDrainWriters"]
				ACCU = [0]
			}
			else
			{
				ACCU = []
			}
			r4 = ACCU
			ACCU = Scope[1441][9]
			r3 = new Scope[1441][9](r4)
			Scope[1444][4]["awaitDrainWriters"] = new Scope[1441][9](r4)
			ACCU = r3
		}
	}
	ACCU = Scope[1444][4]["pipes"][<invalid-map:68737570](Scope[1444][2])
	r3 = "pipe count=%d opts=%j"
	r5 = a1
	ACCU = Scope[1441][15](r3, Scope[1444][4]["pipes"]["length"], r5)
	if (!a1)
	r2 = a1["end"]
		|| (!r2 === false)
		&& (!Scope[1444][2] === Scope[1441][2]["stdout"])
	ACCU = Scope[1444][2] === Scope[1441][2]["stderr"]
		&& (!Scope[1444][2] === Scope[1441][2]["stderr"])
	{
		ACCU = Scope[1444][6]
	}
	else
	{
		ACCU = Scope[1444][15]
	}
	r0 = ACCU
	if (Scope[1444][4]["endEmitted"])
	{
		ACCU = Scope[1441][2]["nextTick"](r0)
	}
	else
	{
		r4 = "end"
		ACCU = Scope[1444][3]["once"](r4, r0)
	}
	r4 = "unpipe"
	ACCU = Scope[1444][2]["on"](r4, Scope[1444][5])
	Scope[1444][7] = undefined
	Scope[1444][8] = false
	r4 = "data"
	ACCU = Scope[1444][3]["on"](r4, Scope[1444][11])
	r4 = "error"
	ACCU = Scope[1441][11](Scope[1444][2], r4, Scope[1444][12])
	r4 = <undefined
	ACCU = Scope[1444][2]["once"](r4, Scope[1444][13])
	r4 = "finish"
	ACCU = Scope[1444][2]["once"](r4, Scope[1444][14])
	r4 = "pipe"
	ACCU = Scope[1444][2]["emit"](r4, Scope[1444][3])
	if (Scope[1444][2]["writableNeedDrain"] === true)
	{
		ACCU = Scope[1444][10]()
	}
	else
	{
		if (!Scope[1444][4]["flowing"])
		{
			r3 = "pipe resume"
			ACCU = Scope[1441][15](r3)
			ACCU = Scope[1444][3]["resume"]()
		}
	}
	return Scope[1444][2]
}
function func_unknown_104205()
{
	r1 = "unpipe"
	ACCU = Scope[1441][15](r1)
	ACCU = Scope[1444][3]["unpipe"](Scope[1444][2])
	return undefined
}
function func_unknown_104123()
{
	r1 = "onfinish"
	ACCU = Scope[1441][15](r1)
	r2 = <undefined
	ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][13])
	ACCU = Scope[1444][15]()
	return undefined
}
function func_unknown_104055()
{
	r2 = "finish"
	ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][14])
	ACCU = Scope[1444][15]()
	return undefined
}
function func_unknown_103847(a0)
{
	r2 = <undefined
	ACCU = Scope[1441][15](r2, a0)
	ACCU = Scope[1444][15]()
	r3 = "error"
	ACCU = Scope[1444][2]["removeListener"](r3, Scope[1444][12])
	r3 = "error"
	r1 = Scope[1444][2]["listenerCount"](r3)
	if (r1 === 0)
	{
		ACCU = Scope[1444][2]["_writableState"]
		if (!Scope[1444][2]["_writableState"])
		{
			ACCU = Scope[1444][2]["_readableState"]
		}
		r0 = ACCU
		if (ACCU)
			&& (!r0["errorEmitted"])
		{
			ACCU = Scope[1441][32](Scope[1444][2], a0)
		}
		else
		{
			r3 = "error"
			ACCU = Scope[1444][2]["emit"](r3, a0)
		}
	}
	return undefined
}
function func_unknown_103765(a0)
{
	r2 = "ondata"
	ACCU = Scope[1441][15](r2)
	r0 = Scope[1444][2][<undefined](a0)
	r2 = "dest.write"
	ACCU = Scope[1441][15](r2, r0)
	if (r0 === false)
	{
		ACCU = Scope[1444][10]()
	}
	return undefined
}
function func_unknown_103441()
{
	if (!Scope[1444][8])
	{
		if (Scope[1444][4]["pipes"]["length"] === 1)
			&& (Scope[1444][4]["pipes"][0] === Scope[1444][2])
		{
			r1 = "false write response, pause"
			ACCU = Scope[1441][15](r1, 0)
			Scope[1444][4]["awaitDrainWriters"] = Scope[1444][2]
			Scope[1444][4]["multiAwaitDrain"] = false
			ACCU = false
		}
		else
		{
			if (Scope[1444][4]["pipes"]["length"] > 1)
			{
				if (Scope[1444][4]["pipes"][<invalid-map:6c636e69](Scope[1444][2]))
				{
					r1 = "false write response, pause"
					ACCU = Scope[1441][15](r1, Scope[1444][4]["awaitDrainWriters"]["size"])
					ACCU = Scope[1444][4]["awaitDrainWriters"]["add"](Scope[1444][2])
				}
			}
		}
		ACCU = Scope[1444][3]["pause"]()
	}
	if (!Scope[1444][7])
	{
		Scope[1444][7] = Scope[1441][55](Scope[1444][3], Scope[1444][2])
		r2 = "drain"
		ACCU = Scope[1444][2]["on"](r2, Scope[1444][7])
	}
	return undefined
}
function func_unknown_103093()
{
	r1 = "cleanup"
	ACCU = Scope[1441][15](r1)
	r2 = <undefined
	ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][13])
	r2 = "finish"
	ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][14])
	if (Scope[1444][7])
	{
		r2 = "drain"
		ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][7])
	}
	r2 = "error"
	ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][12])
	r2 = "unpipe"
	ACCU = Scope[1444][2]["removeListener"](r2, Scope[1444][5])
	r2 = "end"
	ACCU = Scope[1444][3]["removeListener"](r2, Scope[1444][6])
	r2 = "end"
	ACCU = Scope[1444][3]["removeListener"](r2, Scope[1444][15])
	r2 = "data"
	ACCU = Scope[1444][3]["removeListener"](r2, Scope[1444][11])
	ACCU = Scope[1444][8]
	Scope[1444][8] = true
	if (Scope[1444][7])
	{
		if (Scope[1444][4]["awaitDrainWriters"])
		{
			ACCU = !(Scope[1444][2]["_writableState"])
			if (!!(Scope[1444][2]["_writableState"]))
			{
				ACCU = Scope[1444][2]["_writableState"]["needDrain"]
			}
			if (ACCU)
			{
				ACCU = Scope[1444][7]()
			}
		}
	}
	return undefined
}
function func_unknown_103047()
{
	r1 = "onend"
	ACCU = Scope[1441][15](r1)
	ACCU = Scope[1444][2]["end"]()
	return undefined
}
function func_unknown_102957(a0, a1)
{
	r1 = "onunpipe"
	ACCU = Scope[1441][15](r1)
	if (a0 === Scope[1444][3])
	{
		if (a1)
		{
			r0 = a1["hasUnpiped"]
			if (r0 === false)
			{
				a1["hasUnpiped"] = true
				ACCU = Scope[1444][9]()
			}
		}
	}
	return undefined
}
function func_unknown_102530(a0)
{
	r1 = "_read()"
	ACCU = Scope[1441][22]
	throw new Scope[1441][22](r1)
}
function func_unknown_100429(a0)
{
	r5 = "read"
	ACCU = Scope[1441][15](r5, a0)
	if (a0 == undefined)
	{
		a0 = NaN
	}
	else
	{
		if (!Scope[1441][4](a0))
		{
			a0 = Scope[1441][6](a0, 10)
		}
	}
	r0 = this["_readableState"]
	r1 = a0
	if (r1 > r0["highWaterMark"])
	{
		r5 = Scope[1441][48](a0)
		r0["highWaterMark"] = Scope[1441][48](a0)
		ACCU = r5
	}
	if (!(a0 === 0))
	{
		r5 = r0["state"]
		r6 = (r5 & ~(Scope[1441][39]))
		r0["state"] = (r5 & ~(Scope[1441][39]))
		ACCU = r6
	}
	if (a0 === 0)
	{
		if (r0["needReadable"])
		{
			r4 = r0["highWaterMark"]
			ACCU = r4 === 0
			if (!r4 === 0)
			{
				r4 = r0["length"]
				ACCU = r4 >= r0["highWaterMark"]
			}
			else
			{
				r4 = r0["length"]
				ACCU = r4 > 0
			}
			if (ACCU)
				|| (r0["ended"])
			{
				r5 = "read: emitReadable"
				r6 = r0["length"]
				r7 = r0["ended"]
				ACCU = Scope[1441][15](r5, r6, r7)
				r4 = r0["length"]
				if (r4 === 0)
					&& (r0["ended"])
				{
					ACCU = Scope[1441][64](this)
				}
				else
				{
					ACCU = Scope[1441][51](this)
				}
				return null
			}
		}
	}
	a0 = Scope[1441][49](a0, r0)
	if (a0 === 0)
	{
		if (r0["ended"])
		{
			r4 = r0["length"]
			if (r4 === 0)
			{
				ACCU = Scope[1441][64](this)
			}
			return null
		}
	}
	r4 = r0["state"]
	r4 = (r4 & Scope[1441][38])
	r2 = !(r4 === 0)
	r5 = "need readable"
	ACCU = Scope[1441][15](r5, r2)
	r4 = r0["length"]
	ACCU = r4 === 0
	if (!r4 === 0)
	{
		r4 = r0["length"]
		r4 = (r4 - a0)
		ACCU = r4 < r0["highWaterMark"]
	}
	if (ACCU)
	{
		r5 = "length less than watermark"
		ACCU = Scope[1441][15](r5, true)
	}
	if (r0["ended"])
		|| (r0["reading"])
		|| (r0["destroyed"])
		|| (r0["errored"])
		|| (!r0["constructed"])
	{
		r5 = "reading, ended or constructing"
		ACCU = Scope[1441][15](r5, false)
	}
	else
	{
		if (r2)
		{
			r5 = "do read"
			ACCU = Scope[1441][15](r5)
			r5 = r0["state"]
			r0["state"] = (r5 | (Scope[1441][35] | Scope[1441][37]))
			r4 = r0["length"]
			ACCU = r4 === 0
			if (r4 === 0)
			{
				r5 = r0["state"]
				r6 = (r5 | Scope[1441][38])
				r0["state"] = (r5 | Scope[1441][38])
				ACCU = r6
			}
			r4 = <context>
			try
			{
				r5 = this["_read"]
				r7 = r0["highWaterMark"]
				ACCU = r5(r7)
			}
			catch
			{
				r5 = ACCU
				ACCU = null
				r5 = Scope[1441]
				ACCU = Scope[1441][32](this, Scope[1445][2])
				ACCU = Scope[1441]
			}
			r5 = r0["state"]
			r0["state"] = (r5 & ~(Scope[1441][37]))
			if (!r0["reading"])
			{
				a0 = Scope[1441][49](r1, r0)
			}
		}
	}
	r3 = undefined
	if (a0 > 0)
	{
		r3 = Scope[1441][63](a0, r0)
	}
	else
	{
		r3 = null
	}
	if (r3 == null)
	{
		r5 = r0["length"]
		r0["needReadable"] = r5 <= r0["highWaterMark"]
		a0 = 0
	}
	else
	{
		r5 = r0["length"]
		r0["length"] = (r5 - a0)
		if (r0["multiAwaitDrain"])
		{
			r5 = r0["awaitDrainWriters"]
			r4 = r5[<invalid-map:61656c63]
			ACCU = r4()
		}
		else
		{
			r0["awaitDrainWriters"] = null
			ACCU = null
		}
	}
	r4 = r0["length"]
	if (r4 === 0)
	{
		if (!r0["ended"])
		{
			r0["needReadable"] = true
			ACCU = true
		}
		if (!(r1 === a0))
		{
			if (r0["ended"])
			{
				ACCU = Scope[1441][64](this)
			}
		}
	}
	if (!(r3 === null))
	{
		if (!(r0["errorEmitted"]))
		{
			if (!(r0["closeEmitted"]))
			{
				r0["dataEmitted"] = true
				r4 = this["emit"]
				r6 = "data"
				ACCU = r4(r6, r3)
			}
		}
	}
	return r3
}
function func_unknown_99833(a0)
{
	ACCU = Scope[1441][29]
	r0 = new Scope[1441][29](r0)
	r6 = this["_readableState"]
	r6["decoder"] = r0
	r6 = this["_readableState"]
	r7 = this["_readableState"]
	r7 = r7["decoder"]
	r6["encoding"] = r7["encoding"]
	r6 = this["_readableState"]
	r1 = r6["buffer"]
	r2 = ""
	r7 = GetIterator(r1)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r3 = r13
			r5 = r3
			r14 = r0[<undefined]
			ACCU = (r2 + r14(r3))
			r13 = r2
			r2 = (r2 + r14(r3))
		}
		ACCU = -1
		r10 = -1
		r9 = -1
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r13 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r14 = r7["return"]
				ACCU = r14()
			}
			catch {}
		}
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	r6 = r1[<invalid-map:61656c63]
	ACCU = r6()
	if (!(r2 === ""))
	{
		r6 = r1[<invalid-map:68737570]
		ACCU = r6(r2)
	}
	r6 = this["_readableState"]
	r6["length"] = r2["length"]
	return this
}
function func_unknown_99735()
{
	r0 = this["_readableState"]
	r1 = r0[Scope[1441][28]]
	ACCU = r1 === true
	if (!r1 === true)
	{
		r1 = r0["flowing"]
		ACCU = r1 === false
	}
	return ACCU
}
function func_unknown_98561(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	return Scope[1441][45](r1, r2, r3, true)
}
function func_unknown_98502(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	return Scope[1441][45](r1, r2, r3, false)
}
function func_unknown_98344()
{
	Scope[1446][2] = this
	Scope[1446][3] = null
	Scope[1446][3] = undefined
	if (!Scope[1446][2]["destroyed"])
	{
		ACCU = Scope[1446][2]["readableEnded"]
		if (Scope[1446][2]["readableEnded"])
		{
			ACCU = null
		}
		else
		{
			ACCU = new Scope[1441][26](Scope[1441])
		}
		Scope[1446][3] = ACCU
		ACCU = Scope[1446][2]["destroy"](Scope[1446][3])
	}
	ACCU = Scope[1441][8]
	return new Scope[1441][8](func_unknown_98432)
}
function func_unknown_98432(a0, a1)
{
	r0 = Scope[1446]
	Scope[1447][3] = a0
	Scope[1447][2] = a1
	return Scope[1441][14](Scope[1446][2], func_unknown_98447)
}
function func_unknown_98447(a0)
{
	if (a0)
	ACCU = a0 === Scope[1446][3]
		&& (!a0 === Scope[1446][3])
	{
		ACCU = Scope[1447][2](a0)
	}
	else
	{
		ACCU = Scope[1447][3](null)
	}
	return ACCU
}
function func_unknown_98299(a0)
{
	r0 = this["destroy"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_98240(a0, a1)
{
	ACCU = a1(a0)
	return undefined
}
function func_unknown_96509()
{
	return undefined
}
function func_unknown_96131(a0)
{
	ACCU = Scope[1441][15]
	Scope[1441][15] = a0
	return undefined
}
function func_unknown_110591()
{
	if (Scope[1441][67] === undefined)
	{
		Scope[1441][67] = {}
	}
	return Scope[1441][67]
}
function func_unknown_110477(a0)
{
	if (a0["writable"])
	{
		if (!(a0["writableEnded"]))
		{
			if (!(a0["destroyed"]))
			{
				r0 = a0["end"]
				ACCU = r0()
			}
		}
	}
	return undefined
}
function func_unknown_110156(a0, a1)
{
	r2 = "endReadableNT"
	r3 = a0["endEmitted"]
	r4 = a0["length"]
	ACCU = Scope[1441][15](r2, r3, r4)
	if (!a0["errored"])
	{
		if (!a0["closeEmitted"])
		{
			if (!a0["endEmitted"])
			{
				r1 = a0["length"]
				if (r1 === 0)
				{
					a0["endEmitted"] = true
					r1 = a1["emit"]
					r3 = "end"
					ACCU = r1(r3)
					if (a1["writable"])
					r1 = a1["allowHalfOpen"]
						&& (r1 === false)
					{
						ACCU = Scope[1441][2]["nextTick"](Scope[1441][66], a1)
					}
					else
					{
						if (a0["autoDestroy"])
						{
							r0 = a1["_writableState"]
							ACCU = !(a1["_writableState"])
							if (!!(a1["_writableState"]))
							{
								ACCU = r0["autoDestroy"]
								if (r0["autoDestroy"])
								{
									if (!r0["finished"])
									{
										r1 = r0["writable"]
										ACCU = r1 === false
									}
								}
							}
							if (ACCU)
							{
								r1 = a1["destroy"]
								ACCU = r1()
							}
						}
					}
				}
			}
		}
	}
	return undefined
}
