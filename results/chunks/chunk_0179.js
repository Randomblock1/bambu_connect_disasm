function func_unknown_110040(a0)
{
	r0 = a0["_readableState"]
	r2 = "endReadable"
	r3 = r0["endEmitted"]
	ACCU = Scope[1441][15](r2, r3)
	if (!r0["endEmitted"])
	{
		r0["ended"] = true
		r4 = r0
		r5 = a0
		ACCU = Scope[1441][2]["nextTick"](Scope[1441][65], r4, r5)
	}
	return undefined
}
function func_unknown_109777(a0, a1)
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
async function* func_unknown_107436(a0, a1)
{
	r4 = Scope[1441]
	Scope[1448][2] = a0
	r5 = <closure>
	r6 = this
	r0 = _CreateJSGeneratorObject(<closure>, r6)
	Scope[1448][3] = null
	r1 = func_unknown_107461
	Scope[1448][4] = null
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
				Scope[1448][3] = Scope[1441][31]
				r12 = "readable"
				ACCU = Scope[1448][2]["on"](r12, func_unknown_107461)
				Scope[1448][4] = undefined
				r11 = Scope[1448][2]
				r2 = Scope[1441][14](Scope[1448][2], {"writable": <false}, func_unknown_107546)
				r12 = null
				r13 = <context>
				try
				{
					r14 = <context>
					try
					{
						while (true)
						{
							if (Scope[1448][2]["destroyed"])
							{
								ACCU = null
							}
							else
							{
								r15 = Scope[1448][2]["read"]
								r3 = Scope[1448][2]["read"]()
								if (!Scope[1448][2]["read"]() == null)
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
									ACCU = Scope[1448][4]
									if (Scope[1448][4])
									{
										throw Scope[1448][4]
										ACCU = Scope[1448][4]
										if (Scope[1448][4] == null)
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
										r15 = Scope[1448]
										Scope[1448][4] = Scope[None][20](Scope[1448][4], Scope[1449][2])
										ACCU = Scope[1448][4]
										throw Scope[1448][4]
									}
									catch {}
									r11 = ACCU
									if (Scope[1448][4])
									if (a1 == null)
									{
										ACCU = undefined
									}
									else
									{
										r14 = a1["destroyOnReturn"]
											|| (!r14 === false)
											&& (Scope[1448][4] == undefined)
											|| (Scope[1448][2]["_readableState"]["autoDestroy"])
										{
											ACCU = Scope[None][17]["destroyer"](Scope[1448][2], null)
										}
										else
										{
											r16 = "readable"
											ACCU = Scope[1448][2]["off"](r16, r1)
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
			r10 = Scope[1448]
			r11 = r0
			ACCU = _AsyncGeneratorReject(r11, Scope[1450][2])
			r6 = Scope[1448]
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
function func_unknown_107546(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1441][20](Scope[1448][4], a0)
	}
	else
	{
		ACCU = null
	}
	r0 = ACCU
	ACCU = Scope[1448][4]
	Scope[1448][4] = r0
	ACCU = Scope[1448][3]()
	Scope[1448][3] = Scope[1441][31]
	return undefined
}
function func_unknown_107461(a0)
{
	if (this === Scope[1448][2])
	{
		ACCU = Scope[1448][3]()
		Scope[1448][3] = Scope[1441][31]
	}
	else
	{
		ACCU = Scope[1448][3]
		Scope[1448][3] = a0
	}
	return undefined
}
function func_unknown_107316(a0, a1)
{
	if (!(typeof(a0["read"]) == "function"))
	{
		a0 = Scope[1441][44]["wrap"](a0, {"objectMode": <true})
	}
	r0 = Scope[1441][62](a0, a1)
	r0["stream"] = a0
	return r0
}
function func_unknown_106676(a0)
{
	r0 = a0["_readableState"]
	r2 = "flow"
	r3 = r0["flowing"]
	ACCU = Scope[1441][15](r2, r3)
	while (true)
	{
		if (!r0["flowing"]) break
		r1 = a0["read"]
		if (r1() == null) break
	}
	return undefined
}
function func_unknown_106318(a0, a1)
{
	r1 = "resume"
	r2 = a1["reading"]
	ACCU = Scope[1441][15](r1, r2)
	if (!a1["reading"])
	{
		r0 = a0["read"]
		ACCU = r0(0)
	}
	a1["resumeScheduled"] = false
	r0 = a0["emit"]
	r2 = "resume"
	ACCU = r0(r2)
	ACCU = Scope[1441][60](a0)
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
function func_unknown_106240(a0, a1)
{
	if (!a1["resumeScheduled"])
	{
		a1["resumeScheduled"] = true
		r3 = a0
		r4 = a1
		ACCU = Scope[1441][2]["nextTick"](Scope[1441][59], r3, r4)
	}
	return undefined
}
function func_unknown_106038(a0)
{
	r1 = "readable nexttick read 0"
	ACCU = Scope[1441][15](r1)
	r0 = a0["read"]
	ACCU = r0(0)
	return undefined
}
function func_unknown_105831(a0)
{
	r0 = a0["_readableState"]
	r2 = a0["listenerCount"]
	r4 = "readable"
	r2 = r2(r4)
	r0["readableListening"] = r2 > 0
	if (r0["resumeScheduled"])
	r1 = r0[Scope[1441][28]]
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
function func_unknown_104344(a0, a1)
{
	r0 = Scope[1441]
	Scope[1451][3] = a0
	Scope[1451][2] = a1
	return func_unknown_104365
}
function func_unknown_104365()
{
	if (Scope[1451][3]["_readableState"]["awaitDrainWriters"] === Scope[1451][2])
	{
		r2 = "pipeOnDrain"
		ACCU = Scope[1441][15](r2, 1)
		Scope[1451][3]["_readableState"]["awaitDrainWriters"] = null
		ACCU = null
	}
	else
	{
		if (Scope[1451][3]["_readableState"]["multiAwaitDrain"])
		{
			r2 = "pipeOnDrain"
			ACCU = Scope[1441][15](r2, Scope[1451][3]["_readableState"]["awaitDrainWriters"]["size"])
			ACCU = Scope[1451][3]["_readableState"]["awaitDrainWriters"][<invalid-map:656c6564](Scope[1451][2])
		}
	}
	ACCU = !(Scope[1451][3]["_readableState"]["awaitDrainWriters"])
	if (!!(Scope[1451][3]["_readableState"]["awaitDrainWriters"]))
	{
		ACCU = Scope[1451][3]["_readableState"]["awaitDrainWriters"]["size"] === 0
	}
	if (ACCU)
	{
		r3 = "data"
		if (Scope[1451][3]["listenerCount"](r3))
		{
			ACCU = Scope[1451][3]["resume"]()
		}
	}
	return undefined
}
function func_unknown_102322(a0, a1)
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
		ACCU = Scope[1441][15](r2)
		r1 = a0["read"]
		ACCU = r1(0)
		if (!r0 === a1["length"]) continue
		break
	}
	a1["readingMore"] = false
	return undefined
}
function func_unknown_102236(a0, a1)
{
	if (!(a1["readingMore"]))
	{
		if (a1["constructed"])
		{
			a1["readingMore"] = true
			r3 = a0
			r4 = a1
			ACCU = Scope[1441][2]["nextTick"](Scope[1441][54], r3, r4)
		}
	}
	return undefined
}
function func_unknown_101990(a0)
{
	r0 = a0["_readableState"]
	r2 = "emitReadable_"
	r3 = r0["destroyed"]
	r4 = r0["length"]
	r5 = r0["ended"]
	ACCU = Scope[1441][15](r2, r3, r4, r5)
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
	ACCU = Scope[1441][60](a0)
	return undefined
}
function func_unknown_101794(a0)
{
	r0 = a0["_readableState"]
	r2 = "emitReadable"
	r3 = r0["needReadable"]
	r4 = r0["emittedReadable"]
	ACCU = Scope[1441][15](r2, r3, r4)
	r0["needReadable"] = false
	if (!r0["emittedReadable"])
	{
		r2 = "emitReadable"
		r3 = r0["flowing"]
		ACCU = Scope[1441][15](r2, r3)
		r0["emittedReadable"] = true
		ACCU = Scope[1441][2]["nextTick"](Scope[1441][52], a0)
	}
	return undefined
}
function func_unknown_101567(a0, a1)
{
	r2 = "onEofChunk"
	ACCU = Scope[1441][15](r2)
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
			ACCU = Scope[1441][51](a0)
		}
		else
		{
			a1["needReadable"] = false
			a1["emittedReadable"] = true
			ACCU = Scope[1441][52](a0)
		}
	}
	return undefined
}
function func_unknown_100257(a0, a1)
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
		ACCU = (r0 & Scope[1441][33])
		if ((r0 & Scope[1441][33]))
		{
			ACCU = 1
		}
		else
		{
			if (Scope[1441][5](a0))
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
function func_unknown_100139(a0)
{
	if (a0 > Scope[1441][47])
	{
		r1 = "size"
		r2 = "<= 1GiB"
		ACCU = Scope[1441][23]
		r3 = a0
		throw new Scope[1441][23](r1, r2, r3)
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
function func_unknown_99430(a0, a1, a2, a3)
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
		if ((r0 & Scope[1441][42]))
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
		if ((r0 & Scope[1441][38]))
		{
			ACCU = Scope[1441][51](a0)
		}
	}
	ACCU = Scope[1441][53](a0, a1)
	return undefined
}
function func_unknown_98602(a0, a1, a2, a3)
{
	r3 = "readableAddChunk"
	ACCU = Scope[1441][15](r3, a1)
	r0 = a0["_readableState"]
	r1 = undefined
	r2 = r0["state"]
	if (!(r2 & Scope[1441][33]))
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
					r3 = Scope[1441][12]["from"](a1, a2)
					r2 = r3["toString"]
					r4 = r0["encoding"]
					a1 = r2(r4)
				}
				else
				{
					a1 = Scope[1441][12]["from"](a1, a2)
					a2 = ""
				}
			}
		}
		else
		{
			if (a1 instanceof Scope[1441][12])
			{
				a2 = ""
			}
			else
			{
				if (Scope[1441][10]["_isUint8Array"](a1))
				{
					a1 = Scope[1441][10]["_uint8ArrayToBuffer"](a1)
					a2 = ""
				}
				else
				{
					if (!(a1 == null))
					{
						r3 = "chunk"
						ACCU = Scope[1441][21]
						r5 = a1
						r1 = new Scope[1441][21](r3, ["string", "Buffer", "Uint8Array"], r5)
					}
				}
			}
		}
	}
	if (r1)
	{
		ACCU = Scope[1441][32](a0, r1)
	}
	else
	{
		if (a1 == null)
		{
			r3 = r0["state"]
			r0["state"] = (r3 & ~(Scope[1441][35]))
			ACCU = Scope[1441][50](a0, r0)
		}
		else
		{
			r2 = r0["state"]
			if ((r2 & Scope[1441][33]))
				|| (a1)
			r2 = a1["length"]
				&& (r2 > 0)
			{
				if (a3)
				{
					r2 = r0["state"]
					if ((r2 & Scope[1441][34]))
					{
						r4 = new Scope[1441][25](r0)
						ACCU = Scope[1441][32](a0, r4)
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
						ACCU = Scope[1441][46](r3, r4, r5, true)
					}
				}
				else
				{
					if (r0["ended"])
					{
						r4 = new Scope[1441][24](r0)
						ACCU = Scope[1441][32](a0, r4)
					}
					else
					{
						if (r0["destroyed"])
							|| (r0["errored"])
						{
							return false
						}
						r3 = r0["state"]
						r0["state"] = (r3 & ~(Scope[1441][35]))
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
								ACCU = Scope[1441][46](r3, r4, r5, false)
							}
							else
							{
								ACCU = Scope[1441][53](a0, r0)
							}
						}
						else
						{
							r3 = a0
							r4 = r0
							r5 = a1
							ACCU = Scope[1441][46](r3, r4, r5, false)
						}
					}
				}
			}
			else
			{
				if (!a3)
				{
					r3 = r0["state"]
					r0["state"] = (r3 & ~(Scope[1441][35]))
					ACCU = Scope[1441][53](a0, r0)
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
function func_unknown_97728(a0)
{
	r1 = Scope[1441]
	Scope[1452][2] = this
	if (!Scope[1452][2] instanceof Scope[1441][44])
	{
		ACCU = Scope[1441][44]
		return new Scope[1441][44](r0)
	}
	r0 = Scope[1452][2] instanceof Scope[1][261]()
	ACCU = Scope[1441][43]
	r4 = a0
	r6 = r0
	Scope[1452][2]["_readableState"] = new Scope[1441][43](r4, Scope[1452][2], r6)
	if (a0)
	{
		if (typeof(a0["read"]) == "function")
		{
			r3 = a0["read"]
			Scope[1452][2]["_read"] = a0["read"]
			ACCU = r3
		}
		if (typeof(a0["destroy"]) == "function")
		{
			r3 = a0["destroy"]
			Scope[1452][2]["_destroy"] = a0["destroy"]
			ACCU = r3
		}
		if (typeof(a0["construct"]) == "function")
		{
			r3 = a0["construct"]
			Scope[1452][2]["_construct"] = a0["construct"]
			ACCU = r3
		}
		if (a0["signal"])
		{
			if (!(r0))
			{
				r3 = a0["signal"]
				ACCU = Scope[1441][13](r3, Scope[1452][2])
			}
		}
	}
	ACCU = Scope[1441][10][<invalid-map:6c6c6163](Scope[1452][2], a0)
	ACCU = Scope[1441][17]["construct"](Scope[1452][2], func_unknown_98073)
	return undefined
}
function func_unknown_98073()
{
	if (Scope[1452][2]["_readableState"]["needReadable"])
	{
		ACCU = Scope[1441][53](Scope[1452][2], Scope[1452][2]["_readableState"])
	}
	return undefined
}
function func_unknown_97138(a0, a1, a2)
{
	if (!(typeof(a2) == "boolean"))
	{
		a2 = a1 instanceof Scope[1][261]()
	}
	this["state"] = (((Scope[1441][40] | Scope[1441][41]) | Scope[1441][36]) | Scope[1441][37])
	if (a0)
	{
		if (a0["objectMode"])
		{
			r1 = this["state"]
			r2 = (r1 | Scope[1441][33])
			this["state"] = (r1 | Scope[1441][33])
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
				r2 = (r1 | Scope[1441][33])
				this["state"] = (r1 | Scope[1441][33])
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
		ACCU = Scope[1441][18](r2, r3, r4, r5)
	}
	else
	{
		ACCU = Scope[1441][19](false)
	}
	r0["highWaterMark"] = ACCU
	this["buffer"] = new Scope[1441][16](r0)
	this["length"] = 0
	this["pipes"] = []
	this["flowing"] = null
	this[Scope[1441][28]] = null
	if (a0)
	{
		r0 = a0["emitClose"]
		if (r0 === false)
		{
			r1 = this["state"]
			r2 = (r1 & ~(Scope[1441][40]))
			this["state"] = (r1 & ~(Scope[1441][40]))
			ACCU = r2
		}
	}
	if (a0)
	{
		r0 = a0["autoDestroy"]
		if (r0 === false)
		{
			r1 = this["state"]
			r2 = (r1 & ~(Scope[1441][41]))
			this["state"] = (r1 & ~(Scope[1441][41]))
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
			ACCU = Scope[1441][29]
			this["decoder"] = new Scope[1441][29](r2)
			r1 = a0["encoding"]
			this["encoding"] = a0["encoding"]
			ACCU = r1
		}
	}
	return undefined
}
function func_unknown_96671(a0)
{
	r0 = Scope[1441]
	Scope[1453][2] = a0
	{"enumerable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_96699
	{"enumerable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_96731
	return {"enumerable": <false, "get": <uninitialized_value, "set": <uninitialized_value}
}
function func_unknown_96731(a0)
{
	if (a0)
	{
		r1 = this["state"]
		r2 = (r1 | Scope[1453][2])
		this["state"] = (r1 | Scope[1453][2])
		ACCU = r2
	}
	else
	{
		r1 = this["state"]
		r2 = (r1 & ~(Scope[1453][2]))
		this["state"] = (r1 & ~(Scope[1453][2]))
		ACCU = r2
	}
	return undefined
}
function func_unknown_96699()
{
	r0 = this["state"]
	r0 = (r0 & Scope[1453][2])
	return !(r0 === 0)
}
function func_unknown_94645()
{
	r1 = Scope[1]
	Scope[1454][2] = null
	Scope[1454][3] = null
	Scope[1454][4] = null
	Scope[1454][5] = null
	Scope[1454][6] = null
	Scope[1454][7] = null
	Scope[1454][8] = null
	if (Scope[1][248])
	{
		return Scope[1][247]
	}
	Scope[1][248] = 1
	Scope[1454][2] = Scope[1][226]()
	r2 = Scope[1][181]()
	Scope[1454][3] = r2["PromisePrototypeThen"]
	Scope[1454][4] = r2["SymbolAsyncIterator"]
	Scope[1454][5] = r2["SymbolIterator"]
	Scope[1454][6] = Scope[1][26]["Buffer"]
	r2 = Scope[1][219]()
	r2 = r2["codes"]
	Scope[1454][7] = r2["ERR_INVALID_ARG_TYPE"]
	Scope[1454][8] = r2["ERR_STREAM_NULL_VALUES"]
	Scope[1][247] = func_unknown_94836
	return Scope[1][247]
}
function func_unknown_94836(a0, a1, a2)
{
	r0 = Scope[1454]
	Scope[1455][2] = a1
	Scope[1455][3] = null
	Scope[1455][4] = null
	Scope[1455][5] = null
	Scope[1455][6] = null
	Scope[1455][7] = func_unknown_95252
	Scope[1455][8] = func_unknown_95458
	Scope[1455][3] = undefined
	if (typeof(Scope[1455][2]) == "string")
		|| (Scope[1455][2] instanceof Scope[1454][6])
	{
		r4 = a2
		ACCU = _CopyDataProperties({"objectMode": <true}, r4)
		r3 = "read"
		{"objectMode": <true}[r3] = func_unknown_94925
		ACCU = a0
		return new a0({"objectMode": <true})
	}
	Scope[1455][4] = undefined
	if (Scope[1455][2])
		&& (Scope[1455][2][Scope[1454][4]])
	{
		Scope[1455][4] = true
		Scope[1455][3] = Scope[1455][2][Scope[1454][4]]()
	}
	else
	{
		if (Scope[1455][2])
			&& (Scope[1455][2][Scope[1454][5]])
		{
			Scope[1455][4] = false
			Scope[1455][3] = Scope[1455][2][Scope[1454][5]]()
		}
		else
		{
			r2 = "iterable"
			ACCU = Scope[1454][7]
			throw new Scope[1454][7](r2, ["Iterable"], Scope[1455][2])
		}
	}
	r4 = a2
	ACCU = _CopyDataProperties({"objectMode": <true, "highWaterMark": 1}, r4)
	ACCU = a0
	Scope[1455][5] = new a0({"objectMode": <true, "highWaterMark": 1})
	Scope[1455][6] = false
	Scope[1455][5]["_read"] = func_unknown_95142
	Scope[1455][5]["_destroy"] = func_unknown_95179
	return Scope[1455][5]
}
function func_unknown_95179(a0, a1)
{
	r0 = Scope[1455]
	Scope[1456][3] = a0
	Scope[1456][2] = a1
	r2 = Scope[1455][7](Scope[1456][3])
	ACCU = Scope[1454][3](r2, func_unknown_95192, func_unknown_95212)
	return undefined
}
function func_unknown_95212(a0)
{
	ACCU = a0
	if (!a0)
	{
		ACCU = Scope[1456][3]
	}
	r3 = ACCU
	return Scope[1454][2]["nextTick"](Scope[1456][2], r3)
}
function func_unknown_95192()
{
	return Scope[1454][2]["nextTick"](Scope[1456][2], Scope[1456][3])
}
function func_unknown_95142()
{
	if (!Scope[1455][6])
	{
		Scope[1455][6] = true
		ACCU = Scope[1455][8]()
	}
	return undefined
}
function func_unknown_94925()
{
	r0 = this[<invalid-map:68737570]
	ACCU = r0(Scope[1455][2])
	r0 = this[<invalid-map:68737570]
	ACCU = r0(null)
	return undefined
}
async function func_unknown_95458()
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		while (true)
		{
			r5 = <context>
			try
			{
				ACCU = Scope[1455][4]
				if (Scope[1455][4])
				{
					r7 = Scope[1455][3]["next"]()
					r6 = r0
					r6 = await r7
					r7 = _GeneratorGetResumeMode(r0)
					if (!r7 === 0)
					{
						throw r6
					}
					ACCU = r6
				}
				else
				{
					ACCU = Scope[1455][3]["next"]()
				}
				r6 = ACCU
				r1 = r6["value"]
				r2 = r6["done"]
				if (r6["done"])
				{
					ACCU = Scope[1455][5][<invalid-map:68737570](null)
				}
				else
				{
					if (r1)
					ACCU = typeof(r1["then"]) == "function"
						&& (typeof(r1["then"]) == "function")
					{
						r6 = r0
						r7 = r1
						r6 = await r7
						r7 = _GeneratorGetResumeMode(r0)
						if (!r7 === 0)
						{
							throw r6
						}
						ACCU = r6
					}
					else
					{
						ACCU = r1
					}
					r3 = ACCU
					if (ACCU == null)
					{
						ACCU = Scope[1455][6]
						Scope[1455][6] = false
						throw new Scope[1454][8](r0)
					}
					if (Scope[1455][5][<invalid-map:68737570](r3))
					{
						continue
					}
					ACCU = Scope[1455][6]
					Scope[1455][6] = false
				}
				continue
			}
			catch {}
			r6 = ACCU
			ACCU = null
			r6 = Scope[1455]
			ACCU = Scope[1455][5]["destroy"](Scope[1457][2])
			ACCU = Scope[1455]
			break
		}
		r6 = undefined
		r5 = r0
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
async function func_unknown_95252(a0)
{
	r6 = <closure>
	r7 = this
	r0 = ACCU
	r6 = <context>
	try
	{
		r1 = !(a0 == null)
		r7 = Scope[1455][3]
		r2 = typeof(Scope[1455][3]["throw"]) == "function"
		if (r1)
		{
			if (r2)
			{
				r8 = Scope[1455][3]["throw"](a0)
				r7 = r0
				r7 = await r8
				r8 = _GeneratorGetResumeMode(r0)
				if (!r8 === 0)
				{
					throw r7
				}
				r4 = r7["value"]
				r5 = r7["done"]
				r7 = r0
				r8 = r4
				r7 = await r8
				r8 = _GeneratorGetResumeMode(r0)
				if (!r8 === 0)
				{
					throw r7
				}
				if (r5)
				{
					r8 = undefined
					r7 = r0
					return r8
				}
			}
		}
		r7 = Scope[1455][3]
		if (typeof(Scope[1455][3]["return"]) == "function")
		{
			r8 = Scope[1455][3]["return"]()
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r3 = r7["value"]
			r7 = r0
			r8 = r3
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			ACCU = r7
		}
		r8 = undefined
		r7 = r0
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r0
	return r8
}
function func_unknown_94083()
{
	r2 = Scope[1]
	Scope[1458][2] = null
	Scope[1458][3] = null
	Scope[1458][4] = null
	Scope[1458][5] = null
	Scope[1458][6] = null
	Scope[1458][7] = null
	Scope[1458][8] = func_unknown_94240
	Scope[1458][9] = func_unknown_94315
	if (Scope[1][245])
	{
		return Scope[1][244]
	}
	Scope[1][245] = 1
	r3 = Scope[1][181]()
	Scope[1458][2] = r3["MathFloor"]
	Scope[1458][3] = r3["NumberIsInteger"]
	r3 = Scope[1][222]()
	Scope[1458][4] = r3["validateInteger"]
	r3 = Scope[1][219]()
	r3 = r3["codes"]
	Scope[1458][5] = r3["ERR_INVALID_ARG_VALUE"]
	Scope[1458][6] = 16384
	Scope[1458][7] = 16
	{"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}["getHighWaterMark"] = func_unknown_94383
	{"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}["getDefaultHighWaterMark"] = Scope[1458][9]
	{"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}["setDefaultHighWaterMark"] = func_unknown_94342
	Scope[1][244] = {"getHighWaterMark": <uninitialized_value, "getDefaultHighWaterMark": <uninitialized_value, "setDefaultHighWaterMark": <uninitialized_value}
	return Scope[1][244]
}
function func_unknown_94383(a0, a1, a2, a3)
{
	r3 = a1
	r4 = a3
	r5 = a2
	r0 = Scope[1458][8](r3, r4, r5)
	if (!Scope[1458][8](r3, r4, r5) == null)
	{
		if (!Scope[1458][3](r0))
			|| (r0 < 0)
		{
			ACCU = a3
			if (a3)
			{
				r2 = "options."
				ACCU = (r2 + String(a2))
			}
			else
			{
				ACCU = "options.highWaterMark"
			}
			r1 = ACCU
			ACCU = Scope[1458][5]
			r3 = r1
			r4 = r0
			throw new Scope[1458][5](r3, r4)
		}
		return Scope[1458][2](r0)
	}
	r3 = a0["objectMode"]
	return Scope[1458][9](r3)
}
function func_unknown_94342(a0, a1)
{
	r2 = "value"
	r1 = a1
	ACCU = Scope[1458][4](r1, r2, 0)
	if (a0)
	{
		ACCU = Scope[1458][7]
		Scope[1458][7] = a1
	}
	else
	{
		ACCU = Scope[1458][6]
		Scope[1458][6] = a1
	}
	return undefined
}
function func_unknown_94315(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1458][7]
	}
	else
	{
		ACCU = Scope[1458][6]
	}
	return ACCU
}
function func_unknown_94240(a0, a1, a2)
{
	ACCU = a0["highWaterMark"] == null
	if (!a0["highWaterMark"] == null)
	{
		ACCU = a0["highWaterMark"]
	}
	else
	{
		ACCU = a1
		if (a1)
		{
			ACCU = a0[a2]
		}
		else
		{
			ACCU = null
		}
	}
	return ACCU
}
function func_unknown_92225()
{
	r1 = Scope[1]
	Scope[1459][2] = null
	Scope[1459][3] = null
	Scope[1459][4] = null
	Scope[1459][5] = null
	Scope[1459][6] = null
	if (Scope[1][242])
	{
		return Scope[1][241]
	}
	Scope[1][242] = 1
	r2 = Scope[1][181]()
	Scope[1459][2] = r2["StringPrototypeSlice"]
	r0 = r2["SymbolIterator"]
	Scope[1459][3] = r2["TypedArrayPrototypeSet"]
	Scope[1459][4] = r2["Uint8Array"]
	Scope[1459][5] = Scope[1][26]["Buffer"]
	r2 = Scope[1][215]()
	Scope[1459][6] = r2["inspect"]
	r3 = <ClassBoilerplate
	r14 = ToName(r0)
	r21 = "nodejs.util.inspect.custom"
	r18 = ToName(Symbol[<invalid-map:726f66](r21))
	ACCU = DefineClass(r3, func_unknown_92397, null, func_unknown_92448, func_unknown_92555, func_unknown_92653, func_unknown_92799, func_unknown_92845, func_unknown_92956, func_unknown_93110, func_unknown_93288, r14, func_unknown_93317, func_unknown_93374, func_unknown_93639, r18, func_unknown_94004)
	Scope[1][241] = func_unknown_92397
	return Scope[1][241]
}
function func_unknown_94004(a0, a1)
{
	r2 = { ...a1 }
	r2["depth"] = 0
	r2["customInspect"] = false
	return Scope[1459][6](this, r2)
}
function func_unknown_93639(a0)
{
	r0 = Scope[1459][5]["allocUnsafe"](a0)
	r1 = a0
	r2 = this[<undefined]
	r3 = 0
	while (true)
	{
		r4 = r2["data"]
		if (a0 > r4["length"])
		{
			r8 = (r1 - a0)
			r6 = r0
			r7 = r4
			ACCU = Scope[1459][3](r6, r7, r8)
			r5 = a0
			a0 = (a0 - r4["length"])
		}
		else
		{
			if (a0 === r4["length"])
			{
				r8 = (r1 - a0)
				r6 = r0
				r7 = r4
				ACCU = Scope[1459][3](r6, r7, r8)
				r3++
				r3 = r3
				if (r2["next"])
				{
					r6 = r2["next"]
					this[<undefined] = r2["next"]
					ACCU = r6
				}
				else
				{
					this["tail"] = null
					this[<undefined] = null
					ACCU = null
				}
			}
			else
			{
				r8 = r4["buffer"]
				r9 = r4["byteOffset"]
				ACCU = Scope[1459][4]
				r10 = a0
				r7 = new Scope[1459][4](r8, r9, r10)
				r8 = (r1 - a0)
				r6 = r0
				ACCU = Scope[1459][3](r6, r7, r8)
				this[<undefined] = r2
				r6 = r4[<invalid-map:63696c73]
				ACCU = r6(a0)
				r6 = r6(a0)
				r2["data"] = ACCU
				ACCU = r6
			}
			break
		}
		r3++
		r3 = r3
		ACCU = r2["next"]
		r2 = r2["next"]
		if (ACCU == null) break
	}
	r6 = this["length"]
	this["length"] = (r6 - r3)
	return r0
}
function func_unknown_93374(a0)
{
	r0 = ""
	r1 = this[<undefined]
	r2 = 0
	while (true)
	{
		r3 = r1["data"]
		if (a0 > r3["length"])
		{
			r4 = r0
			r0 = (r0 + r3)
			r4 = a0
			a0 = (a0 - r3["length"])
		}
		else
		{
			if (a0 === r3["length"])
			{
				r4 = r0
				r0 = (r0 + r3)
				r2++
				r2 = r2
				if (r1["next"])
				{
					r5 = r1["next"]
					this[<undefined] = r1["next"]
					ACCU = r5
				}
				else
				{
					this["tail"] = null
					this[<undefined] = null
					ACCU = null
				}
			}
			else
			{
				r6 = r3
				r8 = a0
				r4 = r0
				r0 = (r0 + Scope[1459][2](r6, 0, r8))
				this[<undefined] = r1
				r5 = Scope[1459][2](r3, a0)
				r1["data"] = Scope[1459][2](r3, a0)
				ACCU = r5
			}
			break
		}
		r2++
		r2 = r2
		ACCU = r1["next"]
		r1 = r1["next"]
		if (ACCU == null) break
	}
	r5 = this["length"]
	this["length"] = (r5 - r2)
	return r0
}
function func_unknown_93317()
{
	r3 = this
	r0 = _CreateJSGeneratorObject(<closure>, r3)
	r2 = _CreateJSGeneratorObject(<closure>, r3)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r2
	}
	case (1):
	{
		return r2
	}
	case (0):
	{}
	r1 = this[<undefined]
	while (true)
	{
		if (!r1) break
		r2 = r1["data"]
		r2 = _CreateIterResultObject(r2, false)
		switch (_GeneratorGetResumeMode(r0))
		default:
		{
			throw r2
		}
		case (1):
		{
			return r2
		}
		case (0):
		{}
		r1 = r1["next"]
	}
	return undefined
}
function func_unknown_93288()
{
	r0 = this[<undefined]
	return r0["data"]
}
function func_unknown_93110(a0, a1)
{
	r2 = this[<undefined]
	r0 = r2["data"]
	if (a0 < r0["length"])
	{
		r2 = r0[<invalid-map:63696c73]
		r1 = r2(0, a0)
		r2 = this[<undefined]
		r3 = r0[<invalid-map:63696c73]
		r2["data"] = r3(a0)
		return r1
	}
	ACCU = a0 === r0["length"]
	if (a0 === r0["length"])
	{
		r2 = this[<invalid-map:66696873]
		ACCU = r2()
	}
	else
	{
		ACCU = a1
		if (a1)
		{
			r2 = this["_getString"]
			ACCU = r2(a0)
		}
		else
		{
			r2 = this["_getBuffer"]
			ACCU = r2(a0)
		}
	}
	return ACCU
}
function func_unknown_92956(a0)
{
	r3 = this["length"]
	if (r3 === 0)
	{
		return Scope[1459][5]["alloc"](0)
	}
	r5 = (a0 >>> 0)
	r0 = Scope[1459][5]["allocUnsafe"](r5)
	r1 = this[<undefined]
	r2 = 0
	while (true)
	{
		if (!r1) break
		r5 = r1["data"]
		r4 = r0
		r6 = r2
		ACCU = Scope[1459][3](r4, r5, r6)
		r4 = r1["data"]
		r3 = r2
		r2 = (r2 + r4["length"])
		r1 = r1["next"]
	}
	return r0
}
