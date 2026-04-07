function func_unknown_262016(a0)
{
	ACCU = Scope[1284][2]["destroy"](a0)
	ACCU = Scope[1278][2]["nextTick"](Scope[1281][10], a0)
	return undefined
}
function func_unknown_261954(a0)
{
	ACCU = Scope[1281][7]
	Scope[1281][7] = a0
	if (!(a0 == null))
	{
		ACCU = Scope[1284][2][<undefined](a0)
	}
	if (Scope[1282][3])
	{
		ACCU = Scope[1284][2]["end"]()
	}
	ACCU = Scope[1278][2]["nextTick"](Scope[1281][10])
	return undefined
}
function func_unknown_261400()
{
	r2 = "error"
	ACCU = Scope[1282][2]["removeListener"](r2, Scope[1283][2])
	return undefined
}
function func_unknown_261202(a0)
{
	if (a0)
	{
		r0 = a0["name"]
		if (!(r0 === "AbortError"))
		{
			r0 = a0["code"]
			if (!(r0 === "ERR_STREAM_PREMATURE_CLOSE"))
			{
				ACCU = Scope[1281][10](a0)
			}
		}
	}
	return undefined
}
function func_unknown_260828(a0, a1)
{
	if (a0)
	{
		ACCU = !(Scope[1281][6])
		if (!!(Scope[1281][6]))
		{
			ACCU = Scope[1281][6]["code"] === "ERR_STREAM_PREMATURE_CLOSE"
		}
		if (ACCU)
		{
			Scope[1281][6] = a0
		}
	}
	if (Scope[1281][6])
		|| (a1)
	{
		while (true)
		{
			if (!Scope[1281][8]["length"]) break
			r1 = Scope[1281][8][<invalid-map:66696873]()
			ACCU = r1(Scope[1281][6])
		}
		if (!Scope[1281][5] === null)
		{
			if (!Scope[1281][5] === undefined)
			{
				ACCU = Scope[1281][5][Scope[1278][6]]()
			}
		}
		ACCU = Scope[1281][3]["abort"]()
		if (a1)
		{
			if (!Scope[1281][6])
			{
				ACCU = Scope[1281][4][<invalid-map:45726f66](func_unknown_261014)
			}
			ACCU = Scope[1278][2]["nextTick"](Scope[1281][2], Scope[1281][6], Scope[1281][7])
		}
	}
	return undefined
}
function func_unknown_261014(a0)
{
	return a0()
}
function func_unknown_260797(a0)
{
	Scope[1281][9]--
	Scope[1281][9] = Scope[1281][9]
	ACCU = Scope[1281][11](a0, Scope[1281][9] === 0)
	return undefined
}
function func_unknown_260696()
{
	r1 = new Scope[1278][17](Scope[1281][11])
	ACCU = Scope[1281][11](r1)
	return undefined
}
function func_unknown_260492()
{
	r1 = ...
	r0 = ...
	r5 = Scope[1278][33](r1)
	r4 = Scope[1278][8](r5)
	return Scope[1278][38](r1, r4)
}
async function func_unknown_260267(a0, a1, a2, a3)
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
		if (Scope[1278][24](a1))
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
								ACCU = r18(func_unknown_260385)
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
			ACCU = Scope[1278]
			r11 = Scope[1278]
			r12 = <context>
			try
			{
				r13 = r6["abort"]
				r14 = r13(Scope[1285][2])
				r13 = r4
				r13 = await r14
				r14 = _GeneratorGetResumeMode(r4)
				ACCU = r14 === 0
				if (!r14 === 0)
				{
					throw r13
					ACCU = r2(Scope[1285][2])
				}
			}
			catch
			{
				r13 = ACCU
				ACCU = null
				r13 = Scope[1285]
				ACCU = r2(Scope[1286][2])
				ACCU = Scope[1285]
			}
			ACCU = Scope[1278]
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
function func_unknown_260385()
{
	return undefined
}
async function func_unknown_259900(a0, a1, a2, a3)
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
		r12 = Scope[1278]
		Scope[1287][2] = null
		Scope[1287][3] = null
		Scope[1287][2] = undefined
		Scope[1287][3] = null
		r13 = a1["on"]
		r15 = "drain"
		ACCU = r13(r15, func_unknown_259938)
		r13 = Scope[1278][7]
		r14 = a1
		r8 = Scope[1278][7](r14, {"readable": <false}, func_unknown_259938)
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
					r19 = func_unknown_259985()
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
													r19 = func_unknown_259985()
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
				r18 = Scope[1287]
				r19 = r2
				if (!Scope[1287][2] === Scope[1288][2])
				{
					ACCU = Scope[1278][11](Scope[1287][2], Scope[1288][2])
				}
				else
				{
					ACCU = r19(Scope[1288][2])
					ACCU = Scope[1287]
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
		ACCU = r17(r19, func_unknown_259938)
		if (r13 === 0)
		{
			ACCU = r15
			throw r14
		}
		ACCU = Scope[1278]
		r13 = undefined
		r12 = r4
		return r13
	}
	catch {}
	r13 = ACCU
	r12 = r4
	return r13
}
function func_unknown_259985()
{
	ACCU = Scope[1278][4]
	return new Scope[1278][4](func_unknown_259995)
}
function func_unknown_259995(a0, a1)
{
	r0 = Scope[1287]
	Scope[1289][3] = a0
	Scope[1289][2] = a1
	if (Scope[1287][2])
	{
		ACCU = Scope[1289][2](Scope[1287][2])
	}
	else
	{
		ACCU = Scope[1287][3]
		Scope[1287][3] = func_unknown_260013
	}
	return undefined
}
function func_unknown_260013()
{
	if (Scope[1287][2])
	{
		ACCU = Scope[1289][2](Scope[1287][2])
	}
	else
	{
		ACCU = Scope[1289][3]()
	}
	return undefined
}
function func_unknown_259938(a0)
{
	if (a0)
	{
		ACCU = Scope[1287][2]
		Scope[1287][2] = a0
	}
	if (Scope[1287][3])
	{
		Scope[1287][3] = null
		ACCU = Scope[1287][3]()
	}
	return undefined
}
async function* func_unknown_259839(a0)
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
				if (!Scope[1278][30])
				{
					Scope[1278][30] = Scope[1][396]()
					r10 = Scope[1278][30]["prototype"][Scope[1278][5]][<invalid-map:6c6c6163]
					r11 = Scope[1278][30]["prototype"][Scope[1278][5]][<invalid-map:6c6c6163](a0)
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
			r6 = Scope[1278]
			r7 = r0
			ACCU = _AsyncGeneratorReject(r7, Scope[1290][2])
			r2 = Scope[1278]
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
function func_unknown_259721(a0)
{
	if (Scope[1278][20](a0))
	{
		return a0
	}
	if (Scope[1278][22](a0))
	{
		return Scope[1278][35](a0)
	}
	r1 = "val"
	ACCU = Scope[1278][12]
	r3 = a0
	throw new Scope[1278][12](r1, ["Readable", "Iterable", "AsyncIterable"], r3)
}
function func_unknown_259646(a0)
{
	r1 = a0[(a0["length"] - 1)]
	r2 = "streams[stream.length - 1]"
	ACCU = Scope[1278][18](r1, r2)
	r0 = a0[<invalid-map:706f70]
	return r0()
}
function func_unknown_259469(a0, a1, a2)
{
	r1 = Scope[1278]
	Scope[1291][2] = a0
	Scope[1291][3] = null
	Scope[1291][3] = false
	r4 = <undefined
	ACCU = Scope[1291][2]["on"](r4, func_unknown_259500)
	{"readable": <uninitialized_value, "writable": <uninitialized_value}["readable"] = a1
	{"readable": <uninitialized_value, "writable": <uninitialized_value}["writable"] = a2
	r0 = Scope[1278][7](Scope[1291][2], {"readable": <uninitialized_value, "writable": <uninitialized_value}, func_unknown_259549)
	{"destroy": <uninitialized_value, "cleanup": <uninitialized_value}["destroy"] = func_unknown_259576
	{"destroy": <uninitialized_value, "cleanup": <uninitialized_value}["cleanup"] = r0
	return {"destroy": <uninitialized_value, "cleanup": <uninitialized_value}
}
function func_unknown_259576(a0)
{
	if (!Scope[1291][3])
	{
		Scope[1291][3] = true
		ACCU = a0
		if (!a0)
		{
			r4 = "pipe"
			ACCU = Scope[1278][15]
			ACCU = new Scope[1278][15](r4)
		}
		r3 = ACCU
		ACCU = Scope[1278][9]["destroyer"](Scope[1291][2], r3)
	}
	return undefined
}
function func_unknown_259549(a0)
{
	r0 = !(a0)
	ACCU = Scope[1291][3]
	Scope[1291][3] = r0
	return undefined
}
function func_unknown_259500()
{
	ACCU = Scope[1291][3]
	Scope[1291][3] = true
	return undefined
}
function func_unknown_258634()
{
	r1 = Scope[1]
	Scope[1292][2] = null
	Scope[1292][3] = func_unknown_258755
	if (Scope[1][410])
	{
		return Scope[1][409]
	}
	Scope[1][410] = 1
	r2 = Scope[1][350]()
	r0 = r2["ObjectSetPrototypeOf"]
	Scope[1][409] = Scope[1292][3]
	Scope[1292][2] = Scope[1][408]()
	ACCU = r0(Scope[1292][3]["prototype"], Scope[1292][2]["prototype"])
	ACCU = r0(Scope[1292][3], Scope[1292][2])
	Scope[1292][3]["prototype"]["_transform"] = func_unknown_258852
	return Scope[1][409]
}
function func_unknown_258852(a0, a1, a2)
{
	ACCU = a2(null, a0)
	return undefined
}
function func_unknown_258755(a0)
{
	if (!this instanceof Scope[1292][3])
	{
		ACCU = Scope[1292][3]
		return new Scope[1292][3](Scope[1292][3])
	}
	ACCU = Scope[1292][2][<invalid-map:6c6c6163](this, a0)
	return undefined
}
function func_unknown_257354()
{
	r2 = Scope[1]
	Scope[1293][2] = null
	Scope[1293][3] = null
	Scope[1293][4] = null
	Scope[1293][5] = null
	Scope[1293][6] = func_unknown_257574
	Scope[1293][7] = func_unknown_257986
	Scope[1293][8] = func_unknown_258176
	if (Scope[1][407])
	{
		return Scope[1][406]
	}
	Scope[1][407] = 1
	r3 = Scope[1][350]()
	r0 = r3["ObjectSetPrototypeOf"]
	r1 = r3["Symbol"]
	Scope[1][406] = Scope[1293][6]
	r3 = Scope[1][357]()
	r3 = r3["codes"]
	Scope[1293][2] = r3["ERR_METHOD_NOT_IMPLEMENTED"]
	Scope[1293][3] = Scope[1][405]()
	r3 = Scope[1][384]()
	Scope[1293][4] = r3["getHighWaterMark"]
	ACCU = r0(Scope[1293][6]["prototype"], Scope[1293][3]["prototype"])
	ACCU = r0(Scope[1293][6], Scope[1293][3])
	r4 = "kCallback"
	Scope[1293][5] = r1(r4)
	Scope[1293][6]["prototype"]["_final"] = Scope[1293][7]
	Scope[1293][6]["prototype"]["_transform"] = func_unknown_258268
	Scope[1293][6]["prototype"]["_write"] = func_unknown_258332
	Scope[1293][6]["prototype"]["_read"] = func_unknown_258560
	return Scope[1][406]
}
function func_unknown_258560()
{
	if (this[Scope[1293][5]])
	{
		r0 = this[Scope[1293][5]]
		this[Scope[1293][5]] = null
		ACCU = r0()
	}
	return undefined
}
function func_unknown_258332(a0, a1, a2)
{
	r0 = Scope[1293]
	Scope[1294][2] = this
	Scope[1294][3] = a2
	Scope[1294][4] = null
	Scope[1294][5] = null
	Scope[1294][6] = null
	Scope[1294][4] = Scope[1294][2]["_readableState"]
	Scope[1294][5] = Scope[1294][2]["_writableState"]
	Scope[1294][6] = Scope[1294][4]["length"]
	r3 = a0
	r4 = a1
	ACCU = Scope[1294][2]["_transform"](r3, r4, func_unknown_258421)
	return undefined
}
function func_unknown_258421(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[1294][3](a0)
		return undefined
	}
	if (!(a1 == null))
	{
		ACCU = Scope[1294][2][<invalid-map:68737570](a1)
	}
	if (Scope[1294][5]["ended"])
		|| (Scope[1294][6] === Scope[1294][4]["length"])
		|| (Scope[1294][4]["length"] < Scope[1294][4]["highWaterMark"])
	{
		ACCU = Scope[1294][3]()
	}
	else
	{
		Scope[1294][2][Scope[1293][5]] = Scope[1294][3]
		ACCU = Scope[1294][3]
	}
	return undefined
}
function func_unknown_258268(a0, a1, a2)
{
	r1 = "_transform()"
	ACCU = Scope[1293][2]
	throw new Scope[1293][2](r1)
}
function func_unknown_258176()
{
	r0 = this["_final"]
	if (!(r0 === Scope[1293][7]))
	{
		ACCU = Scope[1293][7][<invalid-map:6c6c6163](this)
	}
	return undefined
}
function func_unknown_257986(a0)
{
	r0 = Scope[1293]
	Scope[1295][2] = this
	Scope[1295][3] = a0
	if (typeof(Scope[1295][2]["_flush"]) == "function")
		&& (!Scope[1295][2]["destroyed"])
	{
		ACCU = Scope[1295][2]["_flush"](func_unknown_258050)
	}
	else
	{
		ACCU = Scope[1295][2][<invalid-map:68737570](null)
		if (Scope[1295][3])
		{
			ACCU = Scope[1295][3]()
		}
	}
	return undefined
}
function func_unknown_258050(a0, a1)
{
	if (a0)
	{
		if (Scope[1295][3])
		{
			ACCU = Scope[1295][3](a0)
		}
		else
		{
			ACCU = Scope[1295][2]["destroy"](a0)
		}
		return undefined
	}
	if (!(a1 == null))
	{
		ACCU = Scope[1295][2][<invalid-map:68737570](a1)
	}
	ACCU = Scope[1295][2][<invalid-map:68737570](null)
	if (Scope[1295][3])
	{
		ACCU = Scope[1295][3]()
	}
	return undefined
}
function func_unknown_257574(a0)
{
	if (!this instanceof Scope[1293][6])
	{
		ACCU = Scope[1293][6]
		return new Scope[1293][6](r0)
	}
	ACCU = a0
	if (a0)
	{
		r4 = "readableHighWaterMark"
		r2 = this
		r3 = a0
		ACCU = Scope[1293][4](r2, r3, r4, true)
	}
	else
	{
		ACCU = null
	}
	r0 = ACCU
	if (r0 === 0)
	{
		r1 = { ...a0 }
		r1["highWaterMark"] = null
		r1["readableHighWaterMark"] = r0
		ACCU = a0["writableHighWaterMark"]
		if (!a0["writableHighWaterMark"])
		{
			ACCU = 0
		}
		r1["writableHighWaterMark"] = ACCU
		a0 = r1
		ACCU = a0
	}
	ACCU = Scope[1293][3][<invalid-map:6c6c6163](this, a0)
	r1 = this["_readableState"]
	r1["sync"] = false
	this[Scope[1293][5]] = null
	if (a0)
	{
		if (typeof(a0["transform"]) == "function")
		{
			r2 = a0["transform"]
			this["_transform"] = a0["transform"]
			ACCU = r2
		}
		if (typeof(a0["flush"]) == "function")
		{
			r2 = a0["flush"]
			this["_flush"] = a0["flush"]
			ACCU = r2
		}
	}
	r1 = this["on"]
	r3 = "prefinish"
	ACCU = r1(r3, Scope[1293][8])
	return undefined
}
function func_unknown_255442()
{
	r7 = Scope[1]
	Scope[1296][2] = null
	Scope[1296][3] = null
	Scope[1296][4] = func_unknown_255755
	Scope[1296][5] = null
	Scope[1296][6] = func_unknown_257085
	Scope[1296][7] = null
	if (Scope[1][404])
	{
		return Scope[1][403]
	}
	Scope[1][404] = 1
	r8 = Scope[1][350]()
	r0 = r8["ObjectDefineProperties"]
	r1 = r8["ObjectGetOwnPropertyDescriptor"]
	r2 = r8["ObjectKeys"]
	r3 = r8["ObjectSetPrototypeOf"]
	Scope[1][403] = Scope[1296][4]
	Scope[1296][2] = Scope[1][396]()
	Scope[1296][3] = Scope[1][399]()
	ACCU = r3(Scope[1296][4]["prototype"], Scope[1296][2]["prototype"])
	ACCU = r3(Scope[1296][4], Scope[1296][2])
	r4 = r2(Scope[1296][3]["prototype"])
	r5 = 0
	while (true)
	{
		if (!r5 < r4["length"]) break
		r6 = r4[r5]
		if (Scope[1296][4]["prototype"][r6]) continue
		Scope[1296][4]["prototype"][r6] = Scope[1296][3]["prototype"][r6]
		ACCU = Scope[1296][3]["prototype"][r6]
		r5++
		r5 = r5
	}
	r16 = "writable"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writable"] = {}
	r16 = "writableHighWaterMark"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableHighWaterMark"] = {}
	r16 = "writableObjectMode"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableObjectMode"] = {}
	r16 = "writableBuffer"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableBuffer"] = {}
	r16 = "writableLength"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableLength"] = {}
	r16 = "writableFinished"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableFinished"] = {}
	r16 = "writableCorked"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableCorked"] = {}
	r16 = "writableEnded"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableEnded"] = {}
	r16 = "writableNeedDrain"
	r13 = r1(Scope[1296][3]["prototype"], r16)
	ACCU = _CopyDataProperties({}, r13)
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["writableNeedDrain"] = {}
	{"get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_256816
	{"get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_256953
	{"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value}["destroyed"] = {"get": <uninitialized_value, "set": <uninitialized_value}
	ACCU = r0(Scope[1296][4]["prototype"], {"writable": <uninitialized_value, "writableHighWaterMark": <uninitialized_value, "writableObjectMode": <uninitialized_value, "writableBuffer": <uninitialized_value, "writableLength": <uninitialized_value, "writableFinished": <uninitialized_value, "writableCorked": <uninitialized_value, "writableEnded": <uninitialized_value, "writableNeedDrain": <uninitialized_value, "destroyed": <uninitialized_value})
	Scope[1296][5] = undefined
	Scope[1296][4]["fromWeb"] = func_unknown_257134
	Scope[1296][4]["toWeb"] = func_unknown_257213
	Scope[1296][7] = undefined
	Scope[1296][4]["from"] = func_unknown_257294
	return Scope[1][403]
}
function func_unknown_257294(a0)
{
	if (!Scope[1296][7])
	{
		Scope[1296][7] = Scope[1][402]()
	}
	r2 = <undefined
	return Scope[1296][7](a0, r2)
}
function func_unknown_257213(a0)
{
	r1 = Scope[1296][6]()
	r0 = r1["newReadableWritablePairFromDuplex"]
	return r0(a0)
}
function func_unknown_257134(a0, a1)
{
	r1 = Scope[1296][6]()
	r0 = r1["newStreamDuplexFromReadableWritablePair"]
	return r0(a0, a1)
}
function func_unknown_256953(a0)
{
	if (this["_readableState"])
	{
		if (this["_writableState"])
		{
			r0 = this["_readableState"]
			r0["destroyed"] = a0
			r0 = this["_writableState"]
			r0["destroyed"] = a0
			ACCU = a0
		}
	}
	return undefined
}
function func_unknown_256816()
{
	if (this["_readableState"] == undefined)
	ACCU = this["_writableState"]
		|| (this["_writableState"] == undefined)
	{
		ACCU = false
	}
	else
	{
		r0 = this["_readableState"]
		ACCU = r0["destroyed"]
		if (r0["destroyed"])
		{
			r0 = this["_writableState"]
			ACCU = r0["destroyed"]
		}
	}
	return ACCU
}
function func_unknown_257085()
{
	if (Scope[1296][5] === undefined)
	{
		Scope[1296][5] = {}
	}
	return Scope[1296][5]
}
function func_unknown_255755(a0)
{
	if (!this instanceof Scope[1296][4])
	{
		ACCU = Scope[1296][4]
		return new Scope[1296][4](Scope[1296][4])
	}
	ACCU = Scope[1296][2][<invalid-map:6c6c6163](this, a0)
	ACCU = Scope[1296][3][<invalid-map:6c6c6163](this, a0)
	if (a0)
	{
		r1 = a0["allowHalfOpen"]
		this["allowHalfOpen"] = !(r1 === false)
		r0 = a0["readable"]
		if (r0 === false)
		{
			r0 = this["_readableState"]
			r0["readable"] = false
			r0 = this["_readableState"]
			r0["ended"] = true
			r0 = this["_readableState"]
			r0["endEmitted"] = true
			ACCU = true
		}
		r0 = a0["writable"]
		if (r0 === false)
		{
			r0 = this["_writableState"]
			r0["writable"] = false
			r0 = this["_writableState"]
			r0["ending"] = true
			r0 = this["_writableState"]
			r0["ended"] = true
			r0 = this["_writableState"]
			r0["finished"] = true
			ACCU = true
		}
	}
	else
	{
		this["allowHalfOpen"] = true
		ACCU = true
	}
	return undefined
}
function func_unknown_251695()
{
	r2 = Scope[1]
	Scope[1297][2] = null
	Scope[1297][3] = null
	Scope[1297][4] = null
	Scope[1297][5] = null
	Scope[1297][6] = null
	Scope[1297][7] = null
	Scope[1297][8] = null
	Scope[1297][9] = null
	Scope[1297][10] = null
	Scope[1297][11] = null
	Scope[1297][12] = null
	Scope[1297][13] = null
	Scope[1297][14] = null
	Scope[1297][15] = null
	Scope[1297][16] = null
	Scope[1297][17] = null
	Scope[1297][18] = null
	Scope[1297][19] = null
	Scope[1297][20] = null
	Scope[1297][21] = null
	Scope[1297][22] = null
	Scope[1297][23] = null
	Scope[1297][24] = null
	Scope[1297][25] = null
	Scope[1297][26] = func_unknown_254098
	Scope[1297][27] = func_unknown_254519
	if (Scope[1][401])
	{
		return Scope[1][400]
	}
	Scope[1][401] = 1
	Scope[1297][2] = Scope[1][226]()
	r3 = Scope[1][367]()
	Scope[1297][3] = r3["isReadable"]
	Scope[1297][4] = r3["isWritable"]
	Scope[1297][5] = r3["isIterable"]
	Scope[1297][6] = r3["isNodeStream"]
	Scope[1297][7] = r3["isReadableNodeStream"]
	Scope[1297][8] = r3["isWritableNodeStream"]
	Scope[1297][9] = r3["isDuplexNodeStream"]
	Scope[1297][10] = r3["isReadableStream"]
	Scope[1297][11] = r3["isWritableStream"]
	Scope[1297][12] = Scope[1][369]()
	r3 = Scope[1][357]()
	Scope[1297][13] = r3["AbortError"]
	r4 = r3["codes"]
	Scope[1297][14] = r4["ERR_INVALID_ARG_TYPE"]
	Scope[1297][15] = r4["ERR_INVALID_RETURN_VALUE"]
	r3 = Scope[1][372]()
	Scope[1297][16] = r3["destroyer"]
	r1 = Scope[1][405]()
	Scope[1297][17] = Scope[1][396]()
	Scope[1297][18] = Scope[1][399]()
	r3 = Scope[1][359]()
	Scope[1297][19] = r3["createDeferredPromise"]
	Scope[1297][20] = Scope[1][393]()
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][26][<undefined]
	}
	Scope[1297][21] = ACCU
	r3 = typeof(Scope[1297][21])
	ACCU = r3 < "u"
	if (r3 < "u")
	{
		ACCU = func_unknown_252115
	}
	else
	{
		ACCU = func_unknown_252150
	}
	Scope[1297][22] = ACCU
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1297][23] = ACCU
	r3 = Scope[1][350]()
	Scope[1297][24] = r3["FunctionPrototypeCall"]
	r4 = <ClassBoilerplate
	r6 = r1
	ACCU = DefineClass(r4, func_unknown_252273, r6)
	Scope[1297][25] = func_unknown_252273
	Scope[1][400] = func_unknown_252590
	return Scope[1][400]
}
function func_unknown_252590(a0, a1)
{
