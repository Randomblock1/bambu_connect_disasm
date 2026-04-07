function func_unknown_134379(a0, a1)
{
	if (!(a0))
	{
		if (!(Scope[1403][5] === null))
		{
			a0 = new Scope[1402][12](Scope[1402][12])
		}
	}
	ACCU = Scope[1403][4]
	Scope[1403][4] = null
	ACCU = Scope[1403][2]
	Scope[1403][2] = null
	ACCU = Scope[1403][3]
	Scope[1403][3] = null
	if (Scope[1403][5] == null)
	{
		ACCU = a1(a0)
	}
	else
	{
		Scope[1403][5] = a1
		if (Scope[1402][5](Scope[1403][8]))
		{
			ACCU = Scope[1402][4](Scope[1403][8], a0)
		}
	}
	return undefined
}
async function func_unknown_134238()
{
	r3 = <closure>
	r4 = this
	r0 = ACCU
	r3 = <context>
	try
	{
		while (true)
		{
			r4 = <context>
			try
			{
				r6 = Scope[1405][2]["read"]()
				r5 = r0
				r5 = await r6
				r6 = _GeneratorGetResumeMode(r0)
				if (!r6 === 0)
				{
					throw r5
				}
				r1 = r5["value"]
				r2 = r5["done"]
				if (!Scope[1403][6][<invalid-map:68737570](r1))
				{
					r6 = undefined
					r5 = r0
					return r6
				}
				if (r2)
				{
					ACCU = Scope[1403][6][<invalid-map:68737570](null)
					r6 = undefined
					r5 = r0
					return r6
				}
				continue
			}
			catch {}
			ACCU = null
			r6 = undefined
			r5 = r0
			return r6
		}
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_134081()
{
	while (true)
	{
		r0 = Scope[1403][8]["read"]()
		if (Scope[1403][8]["read"]() == null)
		{
			ACCU = Scope[1403][4]
			Scope[1403][4] = Scope[1403][6]["_read"]
			return undefined
		}
		if (Scope[1403][6][<invalid-map:68737570](r0)) continue
		return undefined
	}
}
function func_unknown_134047()
{
	ACCU = Scope[1403][6][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_133995()
{
	if (Scope[1403][4])
	{
		Scope[1403][4] = null
		ACCU = Scope[1403][4]()
	}
	return undefined
}
function func_unknown_133922()
{
	if (Scope[1403][3])
	{
		Scope[1403][3] = null
		ACCU = Scope[1403][3]()
	}
	return undefined
}
async function func_unknown_133826(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = <context>
		try
		{
			r3 = r0
			r3 = await Scope[1404][2]["ready"]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				r4 = Scope[1404][2][<undefined]()
				r3 = r4[<invalid-map:63746163]
				ACCU = r3(func_unknown_133864)
				ACCU = Scope[1403][3]
				Scope[1403][3] = a0
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1404]
			ACCU = a0(Scope[1406][2])
			ACCU = Scope[1404]
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_133864()
{
	return undefined
}
async function func_unknown_133732(a0, a1, a2)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = <context>
		try
		{
			r3 = r0
			r3 = await Scope[1404][2]["ready"]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				r4 = Scope[1404][2][<undefined](a0)
				r3 = r4[<invalid-map:63746163]
				ACCU = r3(func_unknown_133775)
				ACCU = a2()
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1404]
			ACCU = a2(Scope[1407][2])
			ACCU = Scope[1404]
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_133775()
{
	return undefined
}
function func_unknown_133622()
{
	if (Scope[1403][2])
	{
		Scope[1403][2] = null
		ACCU = Scope[1403][2]()
	}
	return undefined
}
function func_unknown_133584(a0)
{
	ACCU = Scope[1403][7]["end"]()
	ACCU = Scope[1403][3]
	Scope[1403][3] = a0
	return undefined
}
function func_unknown_133537(a0, a1, a2)
{
	if (Scope[1403][7][<undefined](a0, a1))
	{
		ACCU = a2()
	}
	else
	{
		ACCU = Scope[1403][2]
		Scope[1403][2] = a2
	}
	return undefined
}
function func_unknown_133236(a0)
{
	Scope[1403][5] = null
	if (Scope[1403][5])
	{
		ACCU = Scope[1403][5](a0)
	}
	else
	{
		if (a0)
		{
			ACCU = Scope[1403][6]["destroy"](a0)
		}
		else
		{
			if (!(Scope[1403][10]))
			{
				if (!(Scope[1403][9]))
				{
					ACCU = Scope[1403][6]["destroy"]()
				}
			}
		}
	}
	return undefined
}
function func_unknown_127964()
{
	r1 = Scope[1]
	Scope[1408][2] = null
	Scope[1408][3] = null
	Scope[1408][4] = null
	Scope[1408][5] = null
	Scope[1408][6] = null
	Scope[1408][7] = null
	Scope[1408][8] = null
	Scope[1408][9] = null
	Scope[1408][10] = null
	Scope[1408][11] = null
	Scope[1408][12] = null
	Scope[1408][13] = null
	Scope[1408][14] = null
	Scope[1408][15] = null
	Scope[1408][16] = null
	Scope[1408][17] = null
	Scope[1408][18] = null
	Scope[1408][19] = null
	Scope[1408][20] = null
	Scope[1408][21] = null
	Scope[1408][22] = null
	Scope[1408][23] = null
	Scope[1408][24] = null
	Scope[1408][25] = null
	Scope[1408][26] = null
	Scope[1408][27] = null
	Scope[1408][28] = null
	Scope[1408][29] = null
	Scope[1408][30] = null
	Scope[1408][31] = null
	Scope[1408][32] = func_unknown_128538
	Scope[1408][33] = func_unknown_128715
	Scope[1408][34] = func_unknown_128790
	Scope[1408][35] = func_unknown_128908
	Scope[1408][36] = func_unknown_128969
	Scope[1408][37] = func_unknown_129336
	Scope[1408][38] = func_unknown_129598
	Scope[1408][39] = func_unknown_132024
	if (Scope[1][269])
	{
		return Scope[1][268]
	}
	Scope[1][269] = 1
	Scope[1408][2] = Scope[1][226]()
	r2 = Scope[1][181]()
	Scope[1408][3] = r2["ArrayIsArray"]
	Scope[1408][4] = r2["Promise"]
	Scope[1408][5] = r2["SymbolAsyncIterator"]
	Scope[1408][6] = r2["SymbolDispose"]
	Scope[1408][7] = Scope[1][231]()
	r2 = Scope[1][215]()
	Scope[1408][8] = r2["once"]
	Scope[1408][9] = Scope[1][234]()
	Scope[1408][10] = Scope[1][261]()
	r2 = Scope[1][219]()
	Scope[1408][11] = r2["aggregateTwoErrors"]
	r3 = r2["codes"]
	Scope[1408][12] = r3["ERR_INVALID_ARG_TYPE"]
	Scope[1408][13] = r3["ERR_INVALID_RETURN_VALUE"]
	Scope[1408][14] = r3["ERR_MISSING_ARGS"]
	Scope[1408][15] = r3["ERR_STREAM_DESTROYED"]
	Scope[1408][16] = r3["ERR_STREAM_PREMATURE_CLOSE"]
	Scope[1408][17] = r2["AbortError"]
	r2 = Scope[1][222]()
	Scope[1408][18] = r2["validateFunction"]
	Scope[1408][19] = r2["validateAbortSignal"]
	r2 = Scope[1][229]()
	Scope[1408][20] = r2["isIterable"]
	Scope[1408][21] = r2["isReadable"]
	Scope[1408][22] = r2["isReadableNodeStream"]
	Scope[1408][23] = r2["isNodeStream"]
	Scope[1408][24] = r2["isTransformStream"]
	Scope[1408][25] = r2["isWebStream"]
	Scope[1408][26] = r2["isReadableStream"]
	Scope[1408][27] = r2["isReadableFinished"]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1408][28] = ACCU
	Scope[1408][29] = undefined
	Scope[1408][30] = undefined
	Scope[1408][31] = undefined
	{"pipelineImpl": <uninitialized_value, "pipeline": <uninitialized_value}["pipelineImpl"] = Scope[1408][38]
	{"pipelineImpl": <uninitialized_value, "pipeline": <uninitialized_value}["pipeline"] = func_unknown_129561
	Scope[1][268] = {"pipelineImpl": <uninitialized_value, "pipeline": <uninitialized_value}
	return Scope[1][268]
}
function func_unknown_132024(a0, a1, a2, a3)
{
	r2 = Scope[1408]
	Scope[1409][2] = null
	Scope[1409][3] = null
	Scope[1409][4] = null
	Scope[1409][2] = a0
	Scope[1409][3] = a1
	Scope[1409][4] = a2
	r0 = a3["end"]
	r3 = Scope[1409]
	Scope[1410][2] = null
	Scope[1410][2] = false
	r6 = <undefined
	ACCU = Scope[1409][3]["on"](r6, func_unknown_132066)
	ACCU = Scope[1409][2]["pipe"](Scope[1409][3], {"end": <false})
	if (r0)
	{
		if (Scope[1408][27](Scope[1409][2]))
		{
			ACCU = Scope[1408][2]["nextTick"](func_unknown_132122)
		}
		else
		{
			r6 = "end"
			ACCU = Scope[1409][2]["once"](r6, func_unknown_132122)
		}
	}
	else
	{
		ACCU = Scope[1409][4]()
	}
	ACCU = Scope[1408][7](Scope[1409][2], {"readable": <true, "writable": <false}, func_unknown_132220)
	return Scope[1408][7](Scope[1409][3], {"readable": <false, "writable": <true}, Scope[1409][4])
}
function func_unknown_132220(a0)
{
	if (a0)
	r1 = a0["code"]
		&& (r1 === "ERR_STREAM_PREMATURE_CLOSE")
		&& (Scope[1409][2]["_readableState"])
		&& (Scope[1409][2]["_readableState"]["ended"])
		&& (!Scope[1409][2]["_readableState"]["errored"])
		&& (!Scope[1409][2]["_readableState"]["errorEmitted"])
	{
		r4 = "end"
		r2 = Scope[1409][2]["once"](r4, Scope[1409][4])
		r1 = r2["once"]
		r3 = "error"
		ACCU = r1(r3, Scope[1409][4])
	}
	else
	{
		ACCU = Scope[1409][4](a0)
	}
	return undefined
}
function func_unknown_132122()
{
	ACCU = Scope[1410][2]
	Scope[1410][2] = true
	ACCU = Scope[1409][3]["end"]()
	return undefined
}
function func_unknown_132066()
{
	if (!Scope[1410][2])
	{
		r1 = new Scope[1408][16](Scope[1409][4])
		ACCU = Scope[1409][4](r1)
	}
	return undefined
}
function func_unknown_129598(a0, a1, a2)
{
	r22 = Scope[1408]
	Scope[1411][2] = a1
	Scope[1411][3] = null
	Scope[1411][4] = null
	Scope[1411][5] = null
	Scope[1411][6] = null
	Scope[1411][7] = null
	Scope[1411][8] = null
	Scope[1411][9] = null
	Scope[1411][10] = func_unknown_129866
	Scope[1411][11] = func_unknown_129897
	r23 = a0["length"]
	if (r23 === 1)
	{
		r24 = a0[0]
		if (Scope[1408][3](r24))
		{
			a0 = a0[0]
		}
	}
	r23 = a0["length"]
	if (r23 < 2)
	{
		r24 = "streams"
		ACCU = Scope[1408][14]
		throw new Scope[1408][14](r24)
	}
	Scope[1411][3] = new Scope[1408][28](r0)
	ACCU = a2 == null
	if (a2 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a2["signal"]
	}
	r1 = ACCU
	Scope[1411][4] = []
	r25 = "options.signal"
	ACCU = Scope[1408][19](r1, r25)
	ACCU = Scope[1408][31]
	if (!Scope[1408][31])
	{
		r23 = Scope[1][215]()
		ACCU = r23["addAbortListener"]
	}
	Scope[1408][31] = ACCU
	Scope[1411][5] = undefined
	if (r1)
	{
		Scope[1411][5] = Scope[1408][31](r1, func_unknown_129765)
	}
	Scope[1411][6] = undefined
	Scope[1411][7] = undefined
	Scope[1411][8] = []
	Scope[1411][9] = 0
	r3 = undefined
	r9 = 0
	r6 = 0
	r7 = 1
	while (true)
	{
		r10 = r6
		if (r7 == 1)
		{
			r7 = 0
		}
		else
		{
			r10++
			r10 = r10
		}
		r8 = 1
		if (r10 < a0["length"])
		{
			break
		}
		while (true)
		{
			if (!r8 == 1) continue
			r23 = Scope[1411]
			Scope[1412][2] = null
			Scope[1412][3] = null
			Scope[1412][2] = a0[r10]
			r11 = r10 < (a0["length"] - 1)
			r12 = r10 > 0
			ACCU = r11
			if (!r11)
			{
				ACCU = a2 == null
				if (a2 == null)
				{
					ACCU = undefined
				}
				else
				{
					ACCU = a2["end"]
				}
				r24 = ACCU
				ACCU = !(r24 === false)
			}
			Scope[1412][3] = ACCU
			r13 = r10 === (a0["length"] - 1)
			if (Scope[None][23](Scope[1412][2]))
			{
				r24 = Scope[1412]
				Scope[1413][2] = null
				Scope[1413][2] = func_unknown_130271
				if (Scope[1412][3])
				{
					r27 = r11
					r28 = r12
					r25 = Scope[None][32](Scope[1412][2], r27, r28)
					r20 = r25["destroy"]
					r21 = r25["cleanup"]
					ACCU = Scope[1411][8][<invalid-map:68737570](r20)
					if (Scope[None][21](Scope[1412][2]))
					{
						if (r13)
						{
							ACCU = Scope[1411][4][<invalid-map:68737570](r21)
						}
					}
				}
				r27 = "error"
				ACCU = Scope[1412][2]["on"](r27, Scope[1413][2])
				if (Scope[None][21](Scope[1412][2]))
				{
					if (r13)
					{
						ACCU = Scope[1411][4][<invalid-map:68737570](func_unknown_130469)
					}
				}
				ACCU = Scope[1412]
			}
			if (r10 === 0)
			{
				if (typeof(Scope[1412][2]) == "function")
				{
					{"signal": <uninitialized_value}["signal"] = r0
					r3 = Scope[1412][2]({"signal": <uninitialized_value})
					if (!Scope[None][20](r3))
					{
						r25 = "Iterable, AsyncIterable or Stream"
						r26 = "source"
						ACCU = Scope[None][13]
						r27 = r3
						throw new Scope[None][13](r25, r26, r27)
					}
				}
				else
				{
					if (Scope[None][20](Scope[1412][2]))
						|| (Scope[None][22](Scope[1412][2]))
						|| (Scope[None][24](Scope[1412][2]))
					{
						r3 = Scope[1412][2]
					}
					else
					{
						r3 = Scope[None][10]["from"](Scope[1412][2])
					}
				}
			}
			else
			{
				if (typeof(Scope[1412][2]) == "function")
				{
					if (Scope[None][24](r3))
					{
						r4 = r3
						if (r4 == null)
						ACCU = r4
							|| (r4 == undefined)
						{
							ACCU = undefined
						}
						else
						{
							ACCU = r4["readable"]
						}
						r25 = ACCU
						r3 = Scope[None][34](r25)
					}
					else
					{
						r3 = Scope[None][34](r3)
					}
					{"signal": <uninitialized_value}["signal"] = r0
					r3 = Scope[1412][2](r3, {"signal": <uninitialized_value})
					if (r11)
					{
						if (!Scope[None][20](r3, true))
						{
							r25 = "AsyncIterable"
							r26 = "transform["
							r26 = (r26 + String((r10 - 1)))
							r26 = (r26 + "]")
							ACCU = Scope[None][13]
							r27 = r3
							throw new Scope[None][13](r25, r26, r27)
						}
					}
					else
					{
						r24 = Scope[1412]
						Scope[1414][2] = null
						if (!Scope[None][29])
						{
							Scope[None][29] = Scope[1][267]()
						}
						ACCU = Scope[None][29]
						Scope[1414][2] = new Scope[None][29]({"objectMode": <true})
						r5 = r3
						if (r5 == null)
						ACCU = r5
							|| (r5 == undefined)
						{
							ACCU = undefined
						}
						else
						{
							ACCU = r5["then"]
						}
						r16 = ACCU
						if (typeof(ACCU) == "function")
						{
							Scope[1411][9]++
							Scope[1411][9] = Scope[1411][9]
							r25 = r16[<invalid-map:6c6c6163]
							r26 = r16
							r27 = r3
							ACCU = r25(r27, func_unknown_131023, func_unknown_131085)
						}
						else
						{
							if (Scope[None][20](r3, true))
							{
								Scope[1411][9]++
								Scope[1411][9] = Scope[1411][9]
								{"end": <uninitialized_value}["end"] = Scope[1412][3]
								r26 = r3
								ACCU = Scope[None][36](r26, Scope[1414][2], Scope[1411][10], {"end": <uninitialized_value})
							}
							else
							{
								if (Scope[None][26](r3))
									|| (Scope[None][24](r3))
								{
									ACCU = r3["readable"]
									if (!r3["readable"])
									{
										ACCU = r3
									}
									r19 = ACCU
									Scope[1411][9]++
									Scope[1411][9] = Scope[1411][9]
									{"end": <uninitialized_value}["end"] = Scope[1412][3]
									r26 = r19
									ACCU = Scope[None][36](r26, Scope[1414][2], Scope[1411][10], {"end": <uninitialized_value})
								}
								else
								{
									r26 = "AsyncIterable or Promise"
									r27 = "destination"
									ACCU = Scope[None][13]
									r28 = r3
									throw new Scope[None][13](r26, r27, r28)
								}
							}
						}
						r25 = Scope[None][32](Scope[1414][2], false, true)
						r17 = r25["destroy"]
						r18 = r25["cleanup"]
						ACCU = Scope[1411][8][<invalid-map:68737570](r17)
						if (r13)
						{
							ACCU = Scope[1411][4][<invalid-map:68737570](r18)
						}
						ACCU = Scope[1412]
					}
				}
				else
				{
					if (Scope[None][23](Scope[1412][2]))
					{
						if (Scope[None][22](r3))
						{
							Scope[1411][9] = (Scope[1411][9] + 2)
							{"end": <uninitialized_value}["end"] = Scope[1412][3]
							r25 = r3
							r15 = Scope[None][39](r25, Scope[1412][2], Scope[1411][10], {"end": <uninitialized_value})
							if (Scope[None][21](Scope[1412][2]))
							{
								if (r13)
								{
									ACCU = Scope[1411][4][<invalid-map:68737570](r15)
								}
							}
						}
						else
						{
							if (Scope[None][24](r3))
								|| (Scope[None][26](r3))
							{
								ACCU = r3["readable"]
								if (!r3["readable"])
								{
									ACCU = r3
								}
								r14 = ACCU
								Scope[1411][9]++
								Scope[1411][9] = Scope[1411][9]
								{"end": <uninitialized_value}["end"] = Scope[1412][3]
								r25 = r14
								ACCU = Scope[None][36](r25, Scope[1412][2], Scope[1411][10], {"end": <uninitialized_value})
							}
							else
							{
								if (Scope[None][20](r3))
								{
									Scope[1411][9]++
									Scope[1411][9] = Scope[1411][9]
									{"end": <uninitialized_value}["end"] = Scope[1412][3]
									r25 = r3
									ACCU = Scope[None][36](r25, Scope[1412][2], Scope[1411][10], {"end": <uninitialized_value})
								}
								else
								{
									r25 = "val"
									ACCU = Scope[None][12]
									r27 = r3
									throw new Scope[None][12](r25, ["Readable", "Iterable", "AsyncIterable", <undefined, <undefined], r27)
								}
							}
						}
						r3 = Scope[1412][2]
					}
					else
					{
						if (Scope[None][25](Scope[1412][2]))
						{
							if (Scope[None][22](r3))
							{
								Scope[1411][9]++
								Scope[1411][9] = Scope[1411][9]
								r25 = Scope[None][34](r3)
								{"end": <uninitialized_value}["end"] = Scope[1412][3]
								ACCU = Scope[None][37](r25, Scope[1412][2], Scope[1411][10], {"end": <uninitialized_value})
							}
							else
							{
								if (Scope[None][26](r3))
									|| (Scope[None][20](r3))
								{
									Scope[1411][9]++
									Scope[1411][9] = Scope[1411][9]
									{"end": <uninitialized_value}["end"] = Scope[1412][3]
									r25 = r3
									ACCU = Scope[None][37](r25, Scope[1412][2], Scope[1411][10], {"end": <uninitialized_value})
								}
								else
								{
									if (Scope[None][24](r3))
									{
										Scope[1411][9]++
										Scope[1411][9] = Scope[1411][9]
										r25 = r3["readable"]
										{"end": <uninitialized_value}["end"] = Scope[1412][3]
										ACCU = Scope[None][37](r25, Scope[1412][2], Scope[1411][10], {"end": <uninitialized_value})
									}
									else
									{
										r25 = "val"
										ACCU = Scope[None][12]
										r27 = r3
										throw new Scope[None][12](r25, ["Readable", "Iterable", "AsyncIterable", <undefined, <undefined], r27)
									}
								}
							}
							r3 = Scope[1412][2]
						}
						else
						{
							r3 = Scope[None][10]["from"](Scope[1412][2])
						}
					}
				}
			}
			ACCU = Scope[1411]
			r8 = 0
			r6 = r10
			ACCU = r6
		}
		if (!r8 == 1) continue
		break
	}
	ACCU = !(Scope[1411][3]["signal"] == null)
	if (!(Scope[1411][3]["signal"] == null))
	{
		ACCU = Scope[1411][3]["signal"]["aborted"]
	}
	if (!ACCU)
	{
		ACCU = !(r1 == null)
		if (!(r1 == null))
		{
			ACCU = r1["aborted"]
		}
	}
	if (ACCU)
	{
		ACCU = Scope[1408][2]["nextTick"](func_unknown_129765)
	}
	return r3
}
function func_unknown_131085(a0)
{
	ACCU = Scope[1414][2]["destroy"](a0)
	ACCU = Scope[1408][2]["nextTick"](Scope[1411][10], a0)
	return undefined
}
function func_unknown_131023(a0)
{
	ACCU = Scope[1411][7]
	Scope[1411][7] = a0
	if (!(a0 == null))
	{
		ACCU = Scope[1414][2][<undefined](a0)
	}
	if (Scope[1412][3])
	{
		ACCU = Scope[1414][2]["end"]()
	}
	ACCU = Scope[1408][2]["nextTick"](Scope[1411][10])
	return undefined
}
function func_unknown_130469()
{
	r2 = "error"
	ACCU = Scope[1412][2]["removeListener"](r2, Scope[1413][2])
	return undefined
}
function func_unknown_130271(a0)
{
	if (a0)
	{
		r0 = a0["name"]
		if (!(r0 === "AbortError"))
		{
			r0 = a0["code"]
			if (!(r0 === "ERR_STREAM_PREMATURE_CLOSE"))
			{
				ACCU = Scope[1411][10](a0)
			}
		}
	}
	return undefined
}
function func_unknown_129897(a0, a1)
{
	if (a0)
	{
		ACCU = !(Scope[1411][6])
		if (!!(Scope[1411][6]))
		{
			ACCU = Scope[1411][6]["code"] === "ERR_STREAM_PREMATURE_CLOSE"
		}
		if (ACCU)
		{
			Scope[1411][6] = a0
		}
	}
	if (Scope[1411][6])
		|| (a1)
	{
		while (true)
		{
			if (!Scope[1411][8]["length"]) break
			r1 = Scope[1411][8][<invalid-map:66696873]()
			ACCU = r1(Scope[1411][6])
		}
		if (!Scope[1411][5] === null)
		{
			if (!Scope[1411][5] === undefined)
			{
				ACCU = Scope[1411][5][Scope[1408][6]]()
			}
		}
		ACCU = Scope[1411][3]["abort"]()
		if (a1)
		{
			if (!Scope[1411][6])
			{
				ACCU = Scope[1411][4][<invalid-map:45726f66](func_unknown_130083)
			}
			ACCU = Scope[1408][2]["nextTick"](Scope[1411][2], Scope[1411][6], Scope[1411][7])
		}
	}
	return undefined
}
function func_unknown_130083(a0)
{
	return a0()
}
function func_unknown_129866(a0)
{
	Scope[1411][9]--
	Scope[1411][9] = Scope[1411][9]
	ACCU = Scope[1411][11](a0, Scope[1411][9] === 0)
	return undefined
}
function func_unknown_129765()
{
	r1 = new Scope[1408][17](Scope[1411][11])
	ACCU = Scope[1411][11](r1)
	return undefined
}
function func_unknown_129561()
{
	r1 = ...
	r0 = ...
	r5 = Scope[1408][33](r1)
	r4 = Scope[1408][8](r5)
	return Scope[1408][38](r1, r4)
}
async function func_unknown_129336(a0, a1, a2, a3)
{
	r9 = <closure>
	r10 = this
	r4 = ACCU
	r9 = <context>
	try
	{
		r0 = a0
		r1 = a1
		r2 = a2
		r3 = a3["end"]
		if (Scope[1408][24](a1))
		{
			r1 = r1["writable"]
		}
		r10 = r1["getWriter"]
		ACCU = r10()
		r6 = r10()
		r10 = <context>
		try
		{
			ACCU = r0[Symbol.asyncIterator]
			r13 = r0
			if (!r0[Symbol.asyncIterator] == undefined)
			{
				r14 = r0[Symbol.asyncIterator]
				r12 = r14()
				r11 = r12["next"]
				r13 = false
				ACCU = null
				r16 = null
				r17 = <context>
				try
				{
					while (true)
					{
						r13 = true
						r20 = r11()
						r19 = r4
						r19 = await r20
						r20 = _GeneratorGetResumeMode(r4)
						ACCU = r20 === 0
						if (!r20 === 0)
						{
							throw r19
							ACCU = r19
							r18 = r19
							if (r18["done"]) break
							r18 = r18["value"]
							r13 = false
							r5 = r18
							r8 = r5
							r19 = r6["ready"]
							r18 = r4
							r18 = await r19
							r19 = _GeneratorGetResumeMode(r4)
							if (!r19 === 0)
							{
								throw r18
								r19 = r6[<undefined]
								r19 = r19(r8)
								r18 = r19[<invalid-map:63746163]
								ACCU = r18(func_unknown_129454)
								r15 = -1
								r14 = -1
							}
						}
					}
					catch
					{
						r15 = ACCU
						r14 = 0
						r16 = null
					}
					if (!r13)
					{
						r18 = <context>
						try
						{
							if (!r12["return"] == undefined)
							{
								r19 = r12["return"]
								r21 = r19()
								r20 = r4
								r20 = await r21
								r21 = _GeneratorGetResumeMode(r4)
								if (!r21 === 0)
								{
									throw r20
									ACCU = r20
								}
								catch {}
								if (r14 === 0)
								{
									ACCU = r16
									throw r15
									r12 = r6["ready"]
									r11 = r4
									r11 = await r12
									r12 = _GeneratorGetResumeMode(r4)
									if (!r12 === 0)
									{
										throw r11
										if (r3)
										{
											r11 = r6[<undefined]
											r12 = r11()
											r11 = r4
											r11 = await r12
											r12 = _GeneratorGetResumeMode(r4)
											if (!r12 === 0)
											{
												throw r11
												ACCU = r11
												ACCU = r2()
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
			r11 = ACCU
			ACCU = null
			ACCU = Scope[1408]
			r11 = Scope[1408]
			r12 = <context>
			try
			{
				r13 = r6["abort"]
				r14 = r13(Scope[1415][2])
				r13 = r4
				r13 = await r14
				r14 = _GeneratorGetResumeMode(r4)
				ACCU = r14 === 0
				if (!r14 === 0)
				{
					throw r13
					ACCU = r2(Scope[1415][2])
				}
			}
			catch
			{
				r13 = ACCU
				ACCU = null
				r13 = Scope[1415]
				ACCU = r2(Scope[1416][2])
				ACCU = Scope[1415]
			}
			ACCU = Scope[1408]
		}
		r11 = undefined
		r10 = r4
		return r11
	}
	catch {}
	r11 = ACCU
	r10 = r4
	return r11
}
function func_unknown_129454()
{
	return undefined
}
async function func_unknown_128969(a0, a1, a2, a3)
{
	r11 = <closure>
	r12 = this
	r4 = ACCU
	r11 = <context>
	try
	{
		r0 = a0
		r1 = a1
		r2 = a2
		r3 = a3["end"]
		r12 = Scope[1408]
		Scope[1417][2] = null
		Scope[1417][3] = null
		Scope[1417][2] = undefined
		Scope[1417][3] = null
		r13 = a1["on"]
		r15 = "drain"
		ACCU = r13(r15, func_unknown_129007)
		r13 = Scope[1408][7]
		r14 = a1
		r8 = Scope[1408][7](r14, {"readable": <false}, func_unknown_129007)
		ACCU = null
		r15 = null
		r16 = <context>
		try
		{
			r17 = <context>
			try
			{
				ACCU = r1["writableNeedDrain"]
				if (r1["writableNeedDrain"])
				{
					r19 = func_unknown_129054()
					r18 = r4
					r18 = await r19
					r19 = _GeneratorGetResumeMode(r4)
					if (!r19 === 0)
					{
						throw r18
						ACCU = r18
						r20 = r0
						if (!r0[Symbol.asyncIterator] == undefined)
						{
							r21 = r0[Symbol.asyncIterator]
							r19 = r21()
							r18 = r19["next"]
							r20 = false
							ACCU = null
							r23 = null
							r24 = <context>
							try
							{
								while (true)
								{
									r20 = true
									r27 = r18()
									r26 = r4
									r26 = await r27
									r27 = _GeneratorGetResumeMode(r4)
									ACCU = r27 === 0
									if (!r27 === 0)
									{
										throw r26
										ACCU = r26
										r25 = r26
										if (r25["done"]) break
										r25 = r25["value"]
										r20 = false
										r5 = r25
										r10 = r5
										r25 = r1[<undefined]
										if (r25(r5)) continue
										r26 = r7()
										r25 = r4
										r25 = await r26
										r26 = _GeneratorGetResumeMode(r4)
										if (r26 === 0) continue
										throw r25
										ACCU = r25
										r22 = -1
										r21 = -1
									}
								}
								catch
								{
									r22 = ACCU
									r21 = 0
									r23 = null
								}
								if (!r20)
								{
									r25 = <context>
									try
									{
										if (!r19["return"] == undefined)
										{
											r26 = r19["return"]
											r28 = r26()
											r27 = r4
											r27 = await r28
											r28 = _GeneratorGetResumeMode(r4)
											if (!r28 === 0)
											{
												throw r27
												ACCU = r27
											}
											catch {}
											if (r21 === 0)
											{
												ACCU = r23
												throw r22
												if (r3)
												{
													r18 = r1["end"]
													ACCU = r18()
													r19 = func_unknown_129054()
													r18 = r4
													r18 = await r19
													r19 = _GeneratorGetResumeMode(r4)
													if (!r19 === 0)
													{
														throw r18
														ACCU = r18
														ACCU = r2()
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
				r18 = ACCU
				ACCU = null
				r18 = Scope[1417]
				r19 = r2
				if (!Scope[1417][2] === Scope[1418][2])
				{
					ACCU = Scope[1408][11](Scope[1417][2], Scope[1418][2])
				}
				else
				{
					ACCU = r19(Scope[1418][2])
					ACCU = Scope[1417]
				}
				ACCU = -1
				r14 = -1
				r13 = -1
			}
		}
		catch
		{
			r14 = ACCU
			r13 = 0
			r15 = null
		}
		ACCU = r8()
		r17 = r1["off"]
		r19 = "drain"
		ACCU = r17(r19, func_unknown_129007)
		if (r13 === 0)
		{
			ACCU = r15
			throw r14
		}
		ACCU = Scope[1408]
		r13 = undefined
		r12 = r4
		return r13
	}
	catch {}
	r13 = ACCU
	r12 = r4
	return r13
}
function func_unknown_129054()
{
	ACCU = Scope[1408][4]
	return new Scope[1408][4](func_unknown_129064)
}
function func_unknown_129064(a0, a1)
{
	r0 = Scope[1417]
	Scope[1419][3] = a0
	Scope[1419][2] = a1
	if (Scope[1417][2])
	{
		ACCU = Scope[1419][2](Scope[1417][2])
	}
	else
	{
		ACCU = Scope[1417][3]
		Scope[1417][3] = func_unknown_129082
	}
	return undefined
}
function func_unknown_129082()
{
	if (Scope[1417][2])
	{
		ACCU = Scope[1419][2](Scope[1417][2])
	}
	else
	{
		ACCU = Scope[1419][3]()
	}
	return undefined
}
function func_unknown_129007(a0)
{
	if (a0)
	{
		ACCU = Scope[1417][2]
		Scope[1417][2] = a0
	}
	if (Scope[1417][3])
	{
		Scope[1417][3] = null
		ACCU = Scope[1417][3]()
	}
	return undefined
}
async function* func_unknown_128908(a0)
{
	r1 = <closure>
	r2 = this
	r0 = _CreateJSGeneratorObject(<closure>, r2)
	ACCU = null
	r3 = null
	r4 = <context>
	try
	{
		r5 = <context>
		try
		{
			r6 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r6
			}
			case (2):
			{
				throw r6
			}
			case (1):
			{
				r1 = 1
				r2 = r6
				break
			}
			case (0):
			{
				if (!Scope[1408][30])
				{
					Scope[1408][30] = Scope[1][252]()
					r10 = Scope[1408][30]["prototype"][Scope[1408][5]][<invalid-map:6c6c6163]
					r11 = Scope[1408][30]["prototype"][Scope[1408][5]][<invalid-map:6c6c6163](a0)
					if (!r11[Symbol.asyncIterator] == undefined)
					{
						r12 = r11[Symbol.asyncIterator]
						r8 = r12()
						r10 = r8["next"]
						r9 = undefined
						r7 = 0
						while (true)
						{
							switch (r7)
							default:
							{
								ACCU = r10(r9)
								break
							}
							case (1):
							{
								if (!r8["return"] == undefined)
								{
									r11 = r8["return"]
									ACCU = r11(r9)
									break
									r11 = r0
									r12 = r9
									r11 = _AsyncGeneratorAwait(r11, r12)
									r12 = _GeneratorGetResumeMode(r0)
									if (!r12 === 0)
									{
										throw r11
										r1 = 1
										r2 = r11
										break
									}
									case (2):
									{
										if (!r8["throw"] == undefined)
										{
											r13 = r8["throw"]
											ACCU = r13(r9)
											break
											if (!r8["return"] == undefined)
											{
												r13 = r8["return"]
												r14 = r13()
												r13 = r0
												r13 = _AsyncGeneratorAwait(r13, r14)
												r14 = _GeneratorGetResumeMode(r0)
												if (!r14 === 0)
												{
													throw r13
													ACCU = r13
													r14 = ThrowThrowMethodMissing(r0)
													r13 = r0
													r13 = _AsyncGeneratorAwait(r13, r14)
													r14 = _GeneratorGetResumeMode(r0)
													if (!r14 === 0)
													{
														throw r13
														ACCU = r13
														r6 = r13
														if (r6["done"]) break
														r16 = r6["value"]
														r15 = r0
														r9 = _AsyncGeneratorResolve(r15, r16, false)
														r7 = _GeneratorGetResumeMode(r0)
														r8 = r6["value"]
														if (r7 === 1)
														{
															r1 = 1
															r2 = r8
															break
															r2 = undefined
															r1 = 1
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
			r6 = ACCU
			ACCU = null
			r6 = Scope[1408]
			r7 = r0
			ACCU = _AsyncGeneratorReject(r7, Scope[1420][2])
			r2 = Scope[1408]
			ACCU = 2
			r1 = 2
		}
		catch
		{
			r2 = ACCU
			r1 = 0
			r3 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r1)
	default:
	{
		ACCU = r3
		throw r2
	}
	case (1):
	{
		r5 = r0
		r6 = r2
		return _AsyncGeneratorResolve(r5, r6, true)
	}
	case (2):
	{}
	return r2
}
function func_unknown_128790(a0)
{
	if (Scope[1408][20](a0))
	{
		return a0
	}
	if (Scope[1408][22](a0))
	{
		return Scope[1408][35](a0)
	}
	r1 = "val"
	ACCU = Scope[1408][12]
	r3 = a0
	throw new Scope[1408][12](r1, ["Readable", "Iterable", "AsyncIterable"], r3)
}
function func_unknown_128715(a0)
{
	r1 = a0[(a0["length"] - 1)]
	r2 = "streams[stream.length - 1]"
	ACCU = Scope[1408][18](r1, r2)
	r0 = a0[<invalid-map:706f70]
	return r0()
}
