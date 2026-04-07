function func_unknown_235606(a0)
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
	r2 = Scope[1311][3](r6, a0)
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
function func_unknown_233515(a0, a1)
{
	r1 = Scope[1311]
	Scope[1314][2] = a0
	Scope[1314][3] = null
	Scope[1314][4] = null
	Scope[1314][5] = func_unknown_233888
	Scope[1314][6] = func_unknown_233978
	Scope[1314][7] = null
	Scope[1314][8] = null
	Scope[1314][9] = func_unknown_234024
	Scope[1314][10] = func_unknown_234372
	Scope[1314][11] = func_unknown_234696
	Scope[1314][12] = func_unknown_234778
	Scope[1314][13] = func_unknown_234986
	Scope[1314][14] = func_unknown_235054
	Scope[1314][15] = func_unknown_235136
	Scope[1314][3] = this
	Scope[1314][4] = this["_readableState"]
	if (Scope[1314][4]["pipes"]["length"] === 1)
	{
		if (!Scope[1314][4]["multiAwaitDrain"])
		{
			Scope[1314][4]["multiAwaitDrain"] = true
			ACCU = Scope[1314][4]["awaitDrainWriters"]
			if (Scope[1314][4]["awaitDrainWriters"])
			{
				[0][0] = Scope[1314][4]["awaitDrainWriters"]
				ACCU = [0]
			}
			else
			{
				ACCU = []
			}
			r4 = ACCU
			ACCU = Scope[1311][9]
			r3 = new Scope[1311][9](r4)
			Scope[1314][4]["awaitDrainWriters"] = new Scope[1311][9](r4)
			ACCU = r3
		}
	}
	ACCU = Scope[1314][4]["pipes"][<invalid-map:68737570](Scope[1314][2])
	r3 = "pipe count=%d opts=%j"
	r5 = a1
	ACCU = Scope[1311][15](r3, Scope[1314][4]["pipes"]["length"], r5)
	if (!a1)
	r2 = a1["end"]
		|| (!r2 === false)
		&& (!Scope[1314][2] === Scope[1311][2]["stdout"])
	ACCU = Scope[1314][2] === Scope[1311][2]["stderr"]
		&& (!Scope[1314][2] === Scope[1311][2]["stderr"])
	{
		ACCU = Scope[1314][6]
	}
	else
	{
		ACCU = Scope[1314][15]
	}
	r0 = ACCU
	if (Scope[1314][4]["endEmitted"])
	{
		ACCU = Scope[1311][2]["nextTick"](r0)
	}
	else
	{
		r4 = "end"
		ACCU = Scope[1314][3]["once"](r4, r0)
	}
	r4 = "unpipe"
	ACCU = Scope[1314][2]["on"](r4, Scope[1314][5])
	Scope[1314][7] = undefined
	Scope[1314][8] = false
	r4 = "data"
	ACCU = Scope[1314][3]["on"](r4, Scope[1314][11])
	r4 = "error"
	ACCU = Scope[1311][11](Scope[1314][2], r4, Scope[1314][12])
	r4 = <undefined
	ACCU = Scope[1314][2]["once"](r4, Scope[1314][13])
	r4 = "finish"
	ACCU = Scope[1314][2]["once"](r4, Scope[1314][14])
	r4 = "pipe"
	ACCU = Scope[1314][2]["emit"](r4, Scope[1314][3])
	if (Scope[1314][2]["writableNeedDrain"] === true)
	{
		ACCU = Scope[1314][10]()
	}
	else
	{
		if (!Scope[1314][4]["flowing"])
		{
			r3 = "pipe resume"
			ACCU = Scope[1311][15](r3)
			ACCU = Scope[1314][3]["resume"]()
		}
	}
	return Scope[1314][2]
}
function func_unknown_235136()
{
	r1 = "unpipe"
	ACCU = Scope[1311][15](r1)
	ACCU = Scope[1314][3]["unpipe"](Scope[1314][2])
	return undefined
}
function func_unknown_235054()
{
	r1 = "onfinish"
	ACCU = Scope[1311][15](r1)
	r2 = <undefined
	ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][13])
	ACCU = Scope[1314][15]()
	return undefined
}
function func_unknown_234986()
{
	r2 = "finish"
	ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][14])
	ACCU = Scope[1314][15]()
	return undefined
}
function func_unknown_234778(a0)
{
	r2 = <undefined
	ACCU = Scope[1311][15](r2, a0)
	ACCU = Scope[1314][15]()
	r3 = "error"
	ACCU = Scope[1314][2]["removeListener"](r3, Scope[1314][12])
	r3 = "error"
	r1 = Scope[1314][2]["listenerCount"](r3)
	if (r1 === 0)
	{
		ACCU = Scope[1314][2]["_writableState"]
		if (!Scope[1314][2]["_writableState"])
		{
			ACCU = Scope[1314][2]["_readableState"]
		}
		r0 = ACCU
		if (ACCU)
			&& (!r0["errorEmitted"])
		{
			ACCU = Scope[1311][32](Scope[1314][2], a0)
		}
		else
		{
			r3 = "error"
			ACCU = Scope[1314][2]["emit"](r3, a0)
		}
	}
	return undefined
}
function func_unknown_234696(a0)
{
	r2 = "ondata"
	ACCU = Scope[1311][15](r2)
	r0 = Scope[1314][2][<undefined](a0)
	r2 = "dest.write"
	ACCU = Scope[1311][15](r2, r0)
	if (r0 === false)
	{
		ACCU = Scope[1314][10]()
	}
	return undefined
}
function func_unknown_234372()
{
	if (!Scope[1314][8])
	{
		if (Scope[1314][4]["pipes"]["length"] === 1)
			&& (Scope[1314][4]["pipes"][0] === Scope[1314][2])
		{
			r1 = "false write response, pause"
			ACCU = Scope[1311][15](r1, 0)
			Scope[1314][4]["awaitDrainWriters"] = Scope[1314][2]
			Scope[1314][4]["multiAwaitDrain"] = false
			ACCU = false
		}
		else
		{
			if (Scope[1314][4]["pipes"]["length"] > 1)
			{
				if (Scope[1314][4]["pipes"][<invalid-map:6c636e69](Scope[1314][2]))
				{
					r1 = "false write response, pause"
					ACCU = Scope[1311][15](r1, Scope[1314][4]["awaitDrainWriters"]["size"])
					ACCU = Scope[1314][4]["awaitDrainWriters"]["add"](Scope[1314][2])
				}
			}
		}
		ACCU = Scope[1314][3]["pause"]()
	}
	if (!Scope[1314][7])
	{
		Scope[1314][7] = Scope[1311][55](Scope[1314][3], Scope[1314][2])
		r2 = "drain"
		ACCU = Scope[1314][2]["on"](r2, Scope[1314][7])
	}
	return undefined
}
function func_unknown_234024()
{
	r1 = "cleanup"
	ACCU = Scope[1311][15](r1)
	r2 = <undefined
	ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][13])
	r2 = "finish"
	ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][14])
	if (Scope[1314][7])
	{
		r2 = "drain"
		ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][7])
	}
	r2 = "error"
	ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][12])
	r2 = "unpipe"
	ACCU = Scope[1314][2]["removeListener"](r2, Scope[1314][5])
	r2 = "end"
	ACCU = Scope[1314][3]["removeListener"](r2, Scope[1314][6])
	r2 = "end"
	ACCU = Scope[1314][3]["removeListener"](r2, Scope[1314][15])
	r2 = "data"
	ACCU = Scope[1314][3]["removeListener"](r2, Scope[1314][11])
	ACCU = Scope[1314][8]
	Scope[1314][8] = true
	if (Scope[1314][7])
	{
		if (Scope[1314][4]["awaitDrainWriters"])
		{
			ACCU = !(Scope[1314][2]["_writableState"])
			if (!!(Scope[1314][2]["_writableState"]))
			{
				ACCU = Scope[1314][2]["_writableState"]["needDrain"]
			}
			if (ACCU)
			{
				ACCU = Scope[1314][7]()
			}
		}
	}
	return undefined
}
function func_unknown_233978()
{
	r1 = "onend"
	ACCU = Scope[1311][15](r1)
	ACCU = Scope[1314][2]["end"]()
	return undefined
}
function func_unknown_233888(a0, a1)
{
	r1 = "onunpipe"
	ACCU = Scope[1311][15](r1)
	if (a0 === Scope[1314][3])
	{
		if (a1)
		{
			r0 = a1["hasUnpiped"]
			if (r0 === false)
			{
				a1["hasUnpiped"] = true
				ACCU = Scope[1314][9]()
			}
		}
	}
	return undefined
}
function func_unknown_233461(a0)
{
	r1 = "_read()"
	ACCU = Scope[1311][22]
	throw new Scope[1311][22](r1)
}
function func_unknown_231360(a0)
{
	r5 = "read"
	ACCU = Scope[1311][15](r5, a0)
	if (a0 == undefined)
	{
		a0 = NaN
	}
	else
	{
		if (!Scope[1311][4](a0))
		{
			a0 = Scope[1311][6](a0, 10)
		}
	}
	r0 = this["_readableState"]
	r1 = a0
	if (r1 > r0["highWaterMark"])
	{
		r5 = Scope[1311][48](a0)
		r0["highWaterMark"] = Scope[1311][48](a0)
		ACCU = r5
	}
	if (!(a0 === 0))
	{
		r5 = r0["state"]
		r6 = (r5 & ~(Scope[1311][39]))
		r0["state"] = (r5 & ~(Scope[1311][39]))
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
				ACCU = Scope[1311][15](r5, r6, r7)
				r4 = r0["length"]
				if (r4 === 0)
					&& (r0["ended"])
				{
					ACCU = Scope[1311][64](this)
				}
				else
				{
					ACCU = Scope[1311][51](this)
				}
				return null
			}
		}
	}
	a0 = Scope[1311][49](a0, r0)
	if (a0 === 0)
	{
		if (r0["ended"])
		{
			r4 = r0["length"]
			if (r4 === 0)
			{
				ACCU = Scope[1311][64](this)
			}
			return null
		}
	}
	r4 = r0["state"]
	r4 = (r4 & Scope[1311][38])
	r2 = !(r4 === 0)
	r5 = "need readable"
	ACCU = Scope[1311][15](r5, r2)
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
		ACCU = Scope[1311][15](r5, true)
	}
	if (r0["ended"])
		|| (r0["reading"])
		|| (r0["destroyed"])
		|| (r0["errored"])
		|| (!r0["constructed"])
	{
		r5 = "reading, ended or constructing"
		ACCU = Scope[1311][15](r5, false)
	}
	else
	{
		if (r2)
		{
			r5 = "do read"
			ACCU = Scope[1311][15](r5)
			r5 = r0["state"]
			r0["state"] = (r5 | (Scope[1311][35] | Scope[1311][37]))
			r4 = r0["length"]
			ACCU = r4 === 0
			if (r4 === 0)
			{
				r5 = r0["state"]
				r6 = (r5 | Scope[1311][38])
				r0["state"] = (r5 | Scope[1311][38])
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
				r5 = Scope[1311]
				ACCU = Scope[1311][32](this, Scope[1315][2])
				ACCU = Scope[1311]
			}
			r5 = r0["state"]
			r0["state"] = (r5 & ~(Scope[1311][37]))
			if (!r0["reading"])
			{
				a0 = Scope[1311][49](r1, r0)
			}
		}
	}
	r3 = undefined
	if (a0 > 0)
	{
		r3 = Scope[1311][63](a0, r0)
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
				ACCU = Scope[1311][64](this)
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
function func_unknown_230764(a0)
{
	ACCU = Scope[1311][29]
	r0 = new Scope[1311][29](r0)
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
function func_unknown_230666()
{
	r0 = this["_readableState"]
	r1 = r0[Scope[1311][28]]
	ACCU = r1 === true
	if (!r1 === true)
	{
		r1 = r0["flowing"]
		ACCU = r1 === false
	}
	return ACCU
}
function func_unknown_229492(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	return Scope[1311][45](r1, r2, r3, true)
}
function func_unknown_229433(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	return Scope[1311][45](r1, r2, r3, false)
}
function func_unknown_229275()
{
	Scope[1316][2] = this
	Scope[1316][3] = null
	Scope[1316][3] = undefined
	if (!Scope[1316][2]["destroyed"])
	{
		ACCU = Scope[1316][2]["readableEnded"]
		if (Scope[1316][2]["readableEnded"])
		{
			ACCU = null
		}
		else
		{
			ACCU = new Scope[1311][26](Scope[1311])
		}
		Scope[1316][3] = ACCU
		ACCU = Scope[1316][2]["destroy"](Scope[1316][3])
	}
	ACCU = Scope[1311][8]
	return new Scope[1311][8](func_unknown_229363)
}
function func_unknown_229363(a0, a1)
{
	r0 = Scope[1316]
	Scope[1317][3] = a0
	Scope[1317][2] = a1
	return Scope[1311][14](Scope[1316][2], func_unknown_229378)
}
function func_unknown_229378(a0)
{
	if (a0)
	ACCU = a0 === Scope[1316][3]
		&& (!a0 === Scope[1316][3])
	{
		ACCU = Scope[1317][2](a0)
	}
	else
	{
		ACCU = Scope[1317][3](null)
	}
	return ACCU
}
function func_unknown_229230(a0)
{
	r0 = this["destroy"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_229171(a0, a1)
{
	ACCU = a1(a0)
	return undefined
}
function func_unknown_227440()
{
	return undefined
}
function func_unknown_227060(a0)
{
	ACCU = Scope[1311][15]
	Scope[1311][15] = a0
	return undefined
}
function func_unknown_241522()
{
	if (Scope[1311][67] === undefined)
	{
		Scope[1311][67] = {}
	}
	return Scope[1311][67]
}
function func_unknown_241408(a0)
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
function func_unknown_241087(a0, a1)
{
	r2 = "endReadableNT"
	r3 = a0["endEmitted"]
	r4 = a0["length"]
	ACCU = Scope[1311][15](r2, r3, r4)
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
						ACCU = Scope[1311][2]["nextTick"](Scope[1311][66], a1)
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
function func_unknown_240971(a0)
{
	r0 = a0["_readableState"]
	r2 = "endReadable"
	r3 = r0["endEmitted"]
	ACCU = Scope[1311][15](r2, r3)
	if (!r0["endEmitted"])
	{
		r0["ended"] = true
		r4 = r0
		r5 = a0
		ACCU = Scope[1311][2]["nextTick"](Scope[1311][65], r4, r5)
	}
	return undefined
}
function func_unknown_240708(a0, a1)
{
	r1 = a1["length"]
	if (r1 === 0)
	{
		return null
	}
	r0 = undefined
	if (a1["objectMode"])
	{
		r2 = a1["buffer"]
		r1 = r2[<invalid-map:66696873]
		r0 = r1()
	}
	else
	{
		if (!a0)
			|| (a0 >= a1["length"])
		{
			if (a1["decoder"])
			{
				r2 = a1["buffer"]
				r1 = r2[<invalid-map:6e696f6a]
				r3 = ""
				r0 = r1(r3)
			}
			else
			{
				r1 = a1["buffer"]
				r1 = r1["length"]
				if (r1 === 1)
				{
					r2 = a1["buffer"]
					r1 = r2["first"]
					r0 = r1()
				}
				else
				{
					r2 = a1["buffer"]
					r1 = r2[<invalid-map:636e6f63]
					r3 = a1["length"]
					r0 = r1(r3)
				}
			}
			r2 = a1["buffer"]
			r1 = r2[<invalid-map:61656c63]
			ACCU = r1()
		}
		else
		{
			r2 = a1["buffer"]
			r1 = r2["consume"]
			r4 = a1["decoder"]
			r0 = r1(a0, r4)
		}
	}
	return r0
}
async function* func_unknown_238367(a0, a1)
{
	r4 = Scope[1311]
	Scope[1318][2] = a0
	r5 = <closure>
	r6 = this
	r0 = _CreateJSGeneratorObject(<closure>, r6)
	Scope[1318][3] = null
	r1 = func_unknown_238392
	Scope[1318][4] = null
	ACCU = null
	r7 = null
	r8 = <context>
	try
	{
		r9 = <context>
		try
		{
			r10 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r10
			}
			case (2):
			{
				throw r10
			}
			case (1):
			{
				r5 = 1
				r6 = r10
				break
			}
			case (0):
			{
				Scope[1318][3] = Scope[1311][31]
				r12 = "readable"
				ACCU = Scope[1318][2]["on"](r12, func_unknown_238392)
				Scope[1318][4] = undefined
				r11 = Scope[1318][2]
				r2 = Scope[1311][14](Scope[1318][2], {"writable": <false}, func_unknown_238477)
				r12 = null
				r13 = <context>
				try
				{
					r14 = <context>
					try
					{
						while (true)
						{
							if (Scope[1318][2]["destroyed"])
							{
								ACCU = null
							}
							else
							{
								r15 = Scope[1318][2]["read"]
								r3 = Scope[1318][2]["read"]()
								if (!Scope[1318][2]["read"]() == null)
								{
									r15 = r0
									r16 = r3
									r15 = _AsyncGeneratorYieldWithAwait(r15, r16)
									switch (_GeneratorGetResumeMode(r0))
									default:
									{
										throw r15
									}
									case (2):
									{
										throw r15
									}
									case (1):
									{
										r10 = 1
										r11 = r15
										break
									}
									case (0):
									{}
									ACCU = r15
									continue
									ACCU = Scope[1318][4]
									if (Scope[1318][4])
									{
										throw Scope[1318][4]
										ACCU = Scope[1318][4]
										if (Scope[1318][4] == null)
										{
											r11 = undefined
											r10 = 1
											break
											ACCU = Scope[None][8]
											r16 = new Scope[None][8](r1)
											r15 = r0
											r15 = _AsyncGeneratorAwait(r15, r16)
											r16 = _GeneratorGetResumeMode(r0)
											if (r16 === 0) continue
											throw r15
											ACCU = r15
										}
										catch {}
										r15 = ACCU
										ACCU = null
										r15 = Scope[1318]
										Scope[1318][4] = Scope[None][20](Scope[1318][4], Scope[1319][2])
										ACCU = Scope[1318][4]
										throw Scope[1318][4]
									}
									catch {}
									r11 = ACCU
									if (Scope[1318][4])
									if (a1 == null)
									{
										ACCU = undefined
									}
									else
									{
										r14 = a1["destroyOnReturn"]
											|| (!r14 === false)
											&& (Scope[1318][4] == undefined)
											|| (Scope[1318][2]["_readableState"]["autoDestroy"])
										{
											ACCU = Scope[None][17]["destroyer"](Scope[1318][2], null)
										}
										else
										{
											r16 = "readable"
											ACCU = Scope[1318][2]["off"](r16, r1)
											ACCU = r2()
											if (0 === 0)
											{
												ACCU = null
												throw r11
												r5 = 1
												r6 = r11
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
			r10 = ACCU
			ACCU = null
			r10 = Scope[1318]
			r11 = r0
			ACCU = _AsyncGeneratorReject(r11, Scope[1320][2])
			r6 = Scope[1318]
			ACCU = 2
			r5 = 2
		}
		catch
		{
			r6 = ACCU
			r5 = 0
			r7 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r5)
	default:
	{
		ACCU = r7
		throw r6
	}
	case (1):
	{
		r9 = r0
		r10 = r6
		return _AsyncGeneratorResolve(r9, r10, true)
	}
	case (2):
	{}
	return r6
}
function func_unknown_238477(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1311][20](Scope[1318][4], a0)
	}
	else
	{
		ACCU = null
	}
	r0 = ACCU
	ACCU = Scope[1318][4]
	Scope[1318][4] = r0
	ACCU = Scope[1318][3]()
	Scope[1318][3] = Scope[1311][31]
	return undefined
}
function func_unknown_238392(a0)
{
	if (this === Scope[1318][2])
	{
		ACCU = Scope[1318][3]()
		Scope[1318][3] = Scope[1311][31]
	}
	else
	{
		ACCU = Scope[1318][3]
		Scope[1318][3] = a0
	}
	return undefined
}
function func_unknown_238247(a0, a1)
{
	if (!(typeof(a0["read"]) == "function"))
	{
		a0 = Scope[1311][44]["wrap"](a0, {"objectMode": <true})
	}
	r0 = Scope[1311][62](a0, a1)
	r0["stream"] = a0
	return r0
}
function func_unknown_237607(a0)
{
	r0 = a0["_readableState"]
	r2 = "flow"
	r3 = r0["flowing"]
	ACCU = Scope[1311][15](r2, r3)
	while (true)
	{
		if (!r0["flowing"]) break
		r1 = a0["read"]
		if (r1() == null) break
	}
	return undefined
}
function func_unknown_237249(a0, a1)
{
	r1 = "resume"
	r2 = a1["reading"]
	ACCU = Scope[1311][15](r1, r2)
	if (!a1["reading"])
	{
		r0 = a0["read"]
		ACCU = r0(0)
	}
	a1["resumeScheduled"] = false
	r0 = a0["emit"]
	r2 = "resume"
	ACCU = r0(r2)
	ACCU = Scope[1311][60](a0)
	if (a1["flowing"])
	{
		if (!(a1["reading"]))
		{
			r0 = a0["read"]
			ACCU = r0(0)
		}
	}
	return undefined
}
function func_unknown_237171(a0, a1)
{
	if (!a1["resumeScheduled"])
	{
		a1["resumeScheduled"] = true
		r3 = a0
		r4 = a1
		ACCU = Scope[1311][2]["nextTick"](Scope[1311][59], r3, r4)
	}
	return undefined
}
function func_unknown_236969(a0)
{
	r1 = "readable nexttick read 0"
	ACCU = Scope[1311][15](r1)
	r0 = a0["read"]
	ACCU = r0(0)
	return undefined
}
function func_unknown_236762(a0)
{
	r0 = a0["_readableState"]
	r2 = a0["listenerCount"]
	r4 = "readable"
	r2 = r2(r4)
	r0["readableListening"] = r2 > 0
	if (r0["resumeScheduled"])
	r1 = r0[Scope[1311][28]]
		&& (r1 === false)
	{
		r0["flowing"] = true
		ACCU = true
	}
	else
	{
		r1 = a0["listenerCount"]
		r3 = "data"
		r1 = r1(r3)
		if (r1 > 0)
		{
			r1 = a0["resume"]
			ACCU = r1()
		}
		else
		{
			if (!r0["readableListening"])
			{
				r0["flowing"] = null
				ACCU = null
			}
		}
	}
	return undefined
}
function func_unknown_235275(a0, a1)
{
	r0 = Scope[1311]
	Scope[1321][3] = a0
	Scope[1321][2] = a1
	return func_unknown_235296
}
function func_unknown_235296()
{
	if (Scope[1321][3]["_readableState"]["awaitDrainWriters"] === Scope[1321][2])
	{
		r2 = "pipeOnDrain"
		ACCU = Scope[1311][15](r2, 1)
		Scope[1321][3]["_readableState"]["awaitDrainWriters"] = null
		ACCU = null
	}
	else
	{
		if (Scope[1321][3]["_readableState"]["multiAwaitDrain"])
		{
			r2 = "pipeOnDrain"
			ACCU = Scope[1311][15](r2, Scope[1321][3]["_readableState"]["awaitDrainWriters"]["size"])
			ACCU = Scope[1321][3]["_readableState"]["awaitDrainWriters"][<invalid-map:656c6564](Scope[1321][2])
		}
	}
	ACCU = !(Scope[1321][3]["_readableState"]["awaitDrainWriters"])
	if (!!(Scope[1321][3]["_readableState"]["awaitDrainWriters"]))
	{
		ACCU = Scope[1321][3]["_readableState"]["awaitDrainWriters"]["size"] === 0
	}
	if (ACCU)
	{
		r3 = "data"
		if (Scope[1321][3]["listenerCount"](r3))
		{
			ACCU = Scope[1321][3]["resume"]()
		}
	}
	return undefined
}
function func_unknown_233253(a0, a1)
{
	while (true)
	{
		if (a1["reading"]) break
		if (a1["ended"]) break
		r1 = a1["length"]
		if (!r1 < a1["highWaterMark"])
		{
			if (!a1["flowing"]) break
			r1 = a1["length"]
			if (!r1 === 0) break
		}
		r0 = a1["length"]
		r2 = "maybeReadMore read 0"
		ACCU = Scope[1311][15](r2)
		r1 = a0["read"]
		ACCU = r1(0)
		if (!r0 === a1["length"]) continue
		break
	}
	a1["readingMore"] = false
	return undefined
}
function func_unknown_233167(a0, a1)
{
	if (!(a1["readingMore"]))
	{
		if (a1["constructed"])
		{
			a1["readingMore"] = true
			r3 = a0
			r4 = a1
			ACCU = Scope[1311][2]["nextTick"](Scope[1311][54], r3, r4)
		}
	}
	return undefined
}
function func_unknown_232921(a0)
{
	r0 = a0["_readableState"]
	r2 = "emitReadable_"
	r3 = r0["destroyed"]
	r4 = r0["length"]
	r5 = r0["ended"]
	ACCU = Scope[1311][15](r2, r3, r4, r5)
	if (!(r0["destroyed"]))
	{
		if (!(r0["errored"]))
		{
			ACCU = r0["length"]
			if (!r0["length"])
			{
				ACCU = r0["ended"]
			}
			if (ACCU)
			{
				r1 = a0["emit"]
				r3 = "readable"
				ACCU = r1(r3)
				r0["emittedReadable"] = false
				ACCU = false
			}
		}
	}
	ACCU = !(r0["flowing"])
	r1 = r0
	if (!(r0["flowing"]))
	{
		ACCU = !(r0["ended"])
		if (!(r0["ended"]))
		{
			r2 = r0["length"]
			ACCU = r2 <= r0["highWaterMark"]
		}
	}
	r1["needReadable"] = ACCU
	ACCU = Scope[1311][60](a0)
	return undefined
}
function func_unknown_232725(a0)
{
	r0 = a0["_readableState"]
	r2 = "emitReadable"
	r3 = r0["needReadable"]
	r4 = r0["emittedReadable"]
	ACCU = Scope[1311][15](r2, r3, r4)
	r0["needReadable"] = false
	if (!r0["emittedReadable"])
	{
		r2 = "emitReadable"
		r3 = r0["flowing"]
		ACCU = Scope[1311][15](r2, r3)
		r0["emittedReadable"] = true
		ACCU = Scope[1311][2]["nextTick"](Scope[1311][52], a0)
	}
	return undefined
}
function func_unknown_232498(a0, a1)
{
	r2 = "onEofChunk"
	ACCU = Scope[1311][15](r2)
	if (!a1["ended"])
	{
		if (a1["decoder"])
		{
			r2 = a1["decoder"]
			r1 = r2["end"]
			r0 = r1()
			if (r1())
			{
				if (r0["length"])
				{
					r2 = a1["buffer"]
					r1 = r2[<invalid-map:68737570]
					ACCU = r1(r0)
					r2 = a1["length"]
					ACCU = a1["objectMode"]
					r1 = a1
					if (a1["objectMode"])
					{
						ACCU = 1
					}
					else
					{
						ACCU = r0["length"]
					}
					r3 = (r2 + ACCU)
					r1["length"] = (r2 + ACCU)
					ACCU = r3
				}
			}
		}
		a1["ended"] = true
		if (a1["sync"])
		{
			ACCU = Scope[1311][51](a0)
		}
		else
		{
			a1["needReadable"] = false
			a1["emittedReadable"] = true
			ACCU = Scope[1311][52](a0)
		}
	}
	return undefined
}
function func_unknown_231188(a0, a1)
{
	if (a0 <= 0)
	r0 = a1["length"]
		|| (r0 === 0)
	ACCU = a1["ended"]
		&& (a1["ended"])
	{
		ACCU = 0
	}
	else
	{
		r0 = a1["state"]
		ACCU = (r0 & Scope[1311][33])
		if ((r0 & Scope[1311][33]))
		{
			ACCU = 1
		}
		else
		{
			if (Scope[1311][5](a0))
			{
				if (a1["flowing"])
					&& (a1["length"])
				{
					r1 = a1["buffer"]
					r0 = r1["first"]
					r0 = r0()
					ACCU = r0["length"]
				}
				else
				{
					ACCU = a1["length"]
				}
			}
			else
			{
				if (a0 <= a1["length"])
				{
					ACCU = a0
				}
				else
				{
					if (a1["ended"])
					{
						ACCU = a1["length"]
					}
					else
					{
						ACCU = 0
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_231070(a0)
{
	if (a0 > Scope[1311][47])
	{
		r1 = "size"
		r2 = "<= 1GiB"
		ACCU = Scope[1311][23]
		r3 = a0
		throw new Scope[1311][23](r1, r2, r3)
	}
	ACCU = a0
	a0--
	a0 = a0
	ACCU = (a0 | (ACCU >>> 1))
	r0 = a0
	a0 = (a0 | (ACCU >>> 1))
	ACCU = (a0 | (ACCU >>> 2))
	r0 = a0
	a0 = (a0 | (ACCU >>> 2))
	ACCU = (a0 | (ACCU >>> 4))
	r0 = a0
	a0 = (a0 | (ACCU >>> 4))
	ACCU = (a0 | (ACCU >>> 8))
	r0 = a0
	a0 = (a0 | (ACCU >>> 8))
	ACCU = (a0 | (ACCU >>> 16))
	r0 = a0
	a0 = (a0 | (ACCU >>> 16))
	ACCU++
	a0 = ACCU
	return ACCU
}
function func_unknown_230361(a0, a1, a2, a3)
{
	if (a1["flowing"])
	r0 = a1["length"]
		&& (r0 === 0)
		&& (!a1["sync"])
	r0 = a0["listenerCount"]
	r2 = "data"
	r0 = r0(r2)
		&& (r0 > 0)
	{
		r0 = a1["state"]
		if ((r0 & Scope[1311][42]))
		{
			r1 = a1["awaitDrainWriters"]
			r0 = r1[<invalid-map:61656c63]
			ACCU = r0()
		}
		else
		{
			a1["awaitDrainWriters"] = null
			ACCU = null
		}
		a1["dataEmitted"] = true
		r0 = a0["emit"]
		r2 = "data"
		ACCU = r0(r2, a2)
	}
	else
	{
		r1 = a1["length"]
		ACCU = a1["objectMode"]
		r0 = a1
		if (a1["objectMode"])
		{
			ACCU = 1
		}
		else
		{
			ACCU = a2["length"]
		}
		r0["length"] = (r1 + ACCU)
		if (a3)
		{
			r1 = a1["buffer"]
			r0 = r1[<invalid-map:68736e75]
			ACCU = r0(a2)
		}
		else
		{
			r1 = a1["buffer"]
			r0 = r1[<invalid-map:68737570]
			ACCU = r0(a2)
		}
		r0 = a1["state"]
		if ((r0 & Scope[1311][38]))
		{
			ACCU = Scope[1311][51](a0)
		}
	}
	ACCU = Scope[1311][53](a0, a1)
	return undefined
}
function func_unknown_229533(a0, a1, a2, a3)
{
	r3 = "readableAddChunk"
	ACCU = Scope[1311][15](r3, a1)
	r0 = a0["_readableState"]
	r1 = undefined
	r2 = r0["state"]
	if (!(r2 & Scope[1311][33]))
	{
		if (typeof(a1) == "string")
		{
			ACCU = a2
			if (!a2)
			{
				ACCU = r0["defaultEncoding"]
			}
			a2 = ACCU
			r2 = r0["encoding"]
			if (!(r2 === a2))
			{
				if (a3)
					&& (r0["encoding"])
				{
					r3 = Scope[1311][12]["from"](a1, a2)
					r2 = r3["toString"]
					r4 = r0["encoding"]
					a1 = r2(r4)
				}
				else
				{
					a1 = Scope[1311][12]["from"](a1, a2)
					a2 = ""
				}
			}
		}
		else
		{
			if (a1 instanceof Scope[1311][12])
			{
				a2 = ""
			}
			else
			{
				if (Scope[1311][10]["_isUint8Array"](a1))
				{
					a1 = Scope[1311][10]["_uint8ArrayToBuffer"](a1)
					a2 = ""
				}
				else
				{
					if (!(a1 == null))
					{
						r3 = "chunk"
						ACCU = Scope[1311][21]
						r5 = a1
						r1 = new Scope[1311][21](r3, ["string", "Buffer", "Uint8Array"], r5)
					}
				}
			}
		}
	}
	if (r1)
	{
		ACCU = Scope[1311][32](a0, r1)
	}
	else
	{
		if (a1 == null)
		{
			r3 = r0["state"]
			r0["state"] = (r3 & ~(Scope[1311][35]))
			ACCU = Scope[1311][50](a0, r0)
		}
		else
		{
			r2 = r0["state"]
			if ((r2 & Scope[1311][33]))
				|| (a1)
			r2 = a1["length"]
				&& (r2 > 0)
			{
				if (a3)
				{
					r2 = r0["state"]
					if ((r2 & Scope[1311][34]))
					{
						r4 = new Scope[1311][25](r0)
						ACCU = Scope[1311][32](a0, r4)
					}
					else
					{
						if (r0["destroyed"])
							|| (r0["errored"])
						{
							return false
						}
						r3 = a0
						r4 = r0
						r5 = a1
						ACCU = Scope[1311][46](r3, r4, r5, true)
					}
				}
				else
				{
					if (r0["ended"])
					{
						r4 = new Scope[1311][24](r0)
						ACCU = Scope[1311][32](a0, r4)
					}
					else
					{
						if (r0["destroyed"])
							|| (r0["errored"])
						{
							return false
						}
						r3 = r0["state"]
						r0["state"] = (r3 & ~(Scope[1311][35]))
						if (r0["decoder"])
							&& (!a2)
						{
							r3 = r0["decoder"]
							r2 = r3[<undefined]
							a1 = r2(a1)
							if (r0["objectMode"])
							r2 = a1["length"]
								|| (!r2 === 0)
							{
								r3 = a0
								r4 = r0
								r5 = a1
								ACCU = Scope[1311][46](r3, r4, r5, false)
							}
							else
							{
								ACCU = Scope[1311][53](a0, r0)
							}
						}
						else
						{
							r3 = a0
							r4 = r0
							r5 = a1
							ACCU = Scope[1311][46](r3, r4, r5, false)
						}
					}
				}
			}
			else
			{
				if (!a3)
				{
					r3 = r0["state"]
					r0["state"] = (r3 & ~(Scope[1311][35]))
					ACCU = Scope[1311][53](a0, r0)
				}
			}
		}
	}
	ACCU = !(r0["ended"])
	if (!(r0["ended"]))
	{
		r2 = r0["length"]
		ACCU = r2 < r0["highWaterMark"]
		if (!r2 < r0["highWaterMark"])
		{
			r2 = r0["length"]
			ACCU = r2 === 0
		}
	}
	return ACCU
}
function func_unknown_228659(a0)
{
	r1 = Scope[1311]
	Scope[1322][2] = this
	if (!Scope[1322][2] instanceof Scope[1311][44])
	{
		ACCU = Scope[1311][44]
		return new Scope[1311][44](r0)
	}
	r0 = Scope[1322][2] instanceof Scope[1][405]()
	ACCU = Scope[1311][43]
	r4 = a0
	r6 = r0
	Scope[1322][2]["_readableState"] = new Scope[1311][43](r4, Scope[1322][2], r6)
	if (a0)
	{
		if (typeof(a0["read"]) == "function")
		{
			r3 = a0["read"]
			Scope[1322][2]["_read"] = a0["read"]
			ACCU = r3
		}
		if (typeof(a0["destroy"]) == "function")
		{
			r3 = a0["destroy"]
			Scope[1322][2]["_destroy"] = a0["destroy"]
			ACCU = r3
		}
		if (typeof(a0["construct"]) == "function")
		{
			r3 = a0["construct"]
			Scope[1322][2]["_construct"] = a0["construct"]
			ACCU = r3
		}
		if (a0["signal"])
		{
			if (!(r0))
			{
				r3 = a0["signal"]
				ACCU = Scope[1311][13](r3, Scope[1322][2])
			}
		}
	}
	ACCU = Scope[1311][10][<invalid-map:6c6c6163](Scope[1322][2], a0)
	ACCU = Scope[1311][17]["construct"](Scope[1322][2], func_unknown_229004)
	return undefined
}
function func_unknown_229004()
{
	if (Scope[1322][2]["_readableState"]["needReadable"])
	{
		ACCU = Scope[1311][53](Scope[1322][2], Scope[1322][2]["_readableState"])
	}
	return undefined
}
function func_unknown_228069(a0, a1, a2)
{
	if (!(typeof(a2) == "boolean"))
	{
		a2 = a1 instanceof Scope[1][405]()
	}
	this["state"] = (((Scope[1311][40] | Scope[1311][41]) | Scope[1311][36]) | Scope[1311][37])
	if (a0)
	{
		if (a0["objectMode"])
		{
			r1 = this["state"]
			r2 = (r1 | Scope[1311][33])
			this["state"] = (r1 | Scope[1311][33])
			ACCU = r2
		}
	}
	if (a2)
	{
		if (a0)
		{
			if (a0["readableObjectMode"])
			{
				r1 = this["state"]
				r2 = (r1 | Scope[1311][33])
				this["state"] = (r1 | Scope[1311][33])
				ACCU = r2
			}
		}
	}
	ACCU = a0
	r0 = this
	if (a0)
	{
		r4 = "readableHighWaterMark"
		r2 = this
		r3 = a0
		r5 = a2
		ACCU = Scope[1311][18](r2, r3, r4, r5)
	}
	else
	{
		ACCU = Scope[1311][19](false)
	}
	r0["highWaterMark"] = ACCU
	this["buffer"] = new Scope[1311][16](r0)
	this["length"] = 0
	this["pipes"] = []
	this["flowing"] = null
	this[Scope[1311][28]] = null
	if (a0)
	{
		r0 = a0["emitClose"]
		if (r0 === false)
		{
			r1 = this["state"]
			r2 = (r1 & ~(Scope[1311][40]))
			this["state"] = (r1 & ~(Scope[1311][40]))
			ACCU = r2
		}
	}
	if (a0)
	{
		r0 = a0["autoDestroy"]
		if (r0 === false)
		{
			r1 = this["state"]
			r2 = (r1 & ~(Scope[1311][41]))
			this["state"] = (r1 & ~(Scope[1311][41]))
			ACCU = r2
		}
	}
	this["errored"] = null
	ACCU = a0
	r0 = this
	if (a0)
	{
		ACCU = a0["defaultEncoding"]
	}
	if (!ACCU)
	{
		ACCU = "utf8"
	}
	r0["defaultEncoding"] = ACCU
	this["awaitDrainWriters"] = null
	this["decoder"] = null
	this["encoding"] = null
	if (a0)
	{
		if (a0["encoding"])
		{
			r2 = a0["encoding"]
			ACCU = Scope[1311][29]
			this["decoder"] = new Scope[1311][29](r2)
			r1 = a0["encoding"]
			this["encoding"] = a0["encoding"]
			ACCU = r1
		}
	}
	return undefined
}
