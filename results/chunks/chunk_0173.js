async function func_unknown_137571(a0, a1, a2)
{
	r12 = Scope[1384]
	r7 = unmapped(a0)
	r13 = <closure>
	r14 = this
	r0 = unmapped(a0)
	ACCU = null
	Scope[1391][2] = null
	r13 = <context>
	try
	{
		if (!typeof(a0) == "function")
		{
			r15 = "reducer"
			ACCU = Scope[1384][4]
			r17 = a0
			throw new Scope[1384][4](r15, ["Function", <invalid-map:6e797341], r17)
		}
		if (!(a2 == null))
		{
			r16 = "options"
			ACCU = Scope[1384][9](a2, r16)
		}
		ACCU = a2 == null
		if (a2 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a2["signal"]
		}
		if (!(ACCU == null))
		{
			r15 = a2["signal"]
			r16 = "options.signal"
			ACCU = Scope[1384][7](r15, r16)
		}
		r14 = r7["length"]
		r2 = r14 > 1
		if (!a2 == null)
		{
			r1 = a2["signal"]
			if (!a2["signal"] == null)
			{
				if (!r1 == undefined)
				{
					if (r1["aborted"])
					{
						r15 = undefined
						r17 = a2["signal"]
						{"cause": <uninitialized_value}["cause"] = r17[<invalid-map:73616572]
						ACCU = Scope[1384][6]
						r11 = new Scope[1384][6](r15, {"cause": <uninitialized_value})
						r14 = this["once"]
						r16 = "error"
						ACCU = r14(r16, func_unknown_137906)
						r15 = this["destroy"]
						r15 = r15(r11)
						r15 = Scope[1384][12](r15)
						r14 = r0
						r14 = await r15
						r15 = _GeneratorGetResumeMode(r0)
						if (!r15 === 0)
						{
							throw r14
						}
						throw r11
					}
				}
			}
		}
		Scope[1391][2] = new Scope[1384][2](r0)
		r14 = Scope[1391][2]
		r3 = Scope[1391][2]["signal"]
		if (!a2 == null)
		{
			if (a2["signal"])
			{
				r15 = ToName(Scope[1384][10])
				{"once": <true}[r15] = this
				r15 = ToName(Scope[1384][11])
				{"once": <true}[r15] = true
				r15 = a2["signal"]
				r14 = r15[<undefined]
				r16 = "abort"
				ACCU = r14(r16, func_unknown_138059, {"once": <true})
			}
		}
		r4 = false
		ACCU = null
		r16 = null
		r17 = <context>
		try
		{
			ACCU = this[Symbol.asyncIterator]
			r20 = this
			if (!this[Symbol.asyncIterator] == undefined)
			{
				r21 = this[Symbol.asyncIterator]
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
						r26 = r0
						r26 = await r27
						r27 = _GeneratorGetResumeMode(r0)
						ACCU = r27 === 0
						if (!r27 === 0)
						{
							throw r26
							ACCU = r26
							r25 = r26
							if (r25["done"]) break
							r25 = r25["value"]
							r20 = false
							r6 = r25
							r9 = r6
							r4 = true
							if (!a2 == null)
							{
								r5 = a2["signal"]
								if (!a2["signal"] == null)
								{
									if (!r5 == undefined)
									{
										if (r5["aborted"])
										{
											r25 = Scope[None][6]
											throw new Scope[None][6](r0)
											if (r2)
											{
												{"signal": <uninitialized_value}["signal"] = r3
												r26 = a1
												r27 = r9
												r26 = a0(r26, r27, {"signal": <uninitialized_value})
												r25 = r0
												r25 = await r26
												r26 = _GeneratorGetResumeMode(r0)
												if (!r26 === 0)
												{
													throw r25
													a1 = r25
													ACCU = a1
													continue
													a1 = r9
													r2 = true
													r22 = -1
													r21 = -1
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
								r27 = r0
								r27 = await r28
								r28 = _GeneratorGetResumeMode(r0)
								if (!r28 === 0)
								{
									throw r27
									ACCU = r27
								}
								catch {}
								if (r21 === 0)
								{
									ACCU = r23
									r14 = 0
									r16 = null
									r15 = r22
								}
								else
								{
									if (!r4)
									{
										if (!r2)
										{
											throw new Scope[1384][31](r0)
											r15 = -1
											r14 = -1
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
			r15 = ACCU
			r14 = 0
			r16 = null
		}
		ACCU = Scope[1391][2]["abort"]()
		if (r14 === 0)
		{
			ACCU = r16
			throw r15
		}
		r14 = r0
		r15 = a1
		ACCU = r15
		return r15
	}
	catch {}
	r15 = ACCU
	r14 = r0
	return r15
}
function func_unknown_138059()
{
	return Scope[1391][2]["abort"]()
}
function func_unknown_137906()
{
	return undefined
}
function func_unknown_137285(a0, a1)
{
	r1 = Scope[1384]
	Scope[1392][2] = a0
	if (!typeof(Scope[1392][2]) == "function")
	{
		r3 = "fn"
		ACCU = Scope[1384][4]
		throw new Scope[1384][4](r3, ["Function", <invalid-map:6e797341], Scope[1392][2])
	}
	r4 = this
	r6 = a1
	return Scope[1384][28][<invalid-map:6c6c6163](r4, func_unknown_137380, r6)
}
async function func_unknown_137380(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[1392][2](a0, a1)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		ACCU = r2
		if (r2)
		{
			ACCU = a0
		}
		else
		{
			ACCU = Scope[1384][26]
		}
		r3 = ACCU
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
async function func_unknown_137107(a0, a1)
{
	r5 = Scope[1384]
	Scope[1393][2] = a0
	r6 = <closure>
	r7 = this
	r0 = a0
	ACCU = func_unknown_137202
	r6 = <context>
	try
	{
		if (!typeof(Scope[1393][2]) == "function")
		{
			r8 = "fn"
			ACCU = Scope[1384][4]
			throw new Scope[1384][4](r8, ["Function", <invalid-map:6e797341], Scope[1393][2])
		}
		r9 = this
		r10 = func_unknown_137202
		r11 = a1
		r9 = Scope[1384][28][<invalid-map:6c6c6163](r9, func_unknown_137202, r11)
		ACCU = r9[Symbol.asyncIterator]
		if (!r9[Symbol.asyncIterator] == undefined)
		{
			r10 = r9[Symbol.asyncIterator]
			ACCU = r10()
		}
		r8 = ACCU
		r7 = r8["next"]
		r9 = false
		ACCU = null
		r12 = null
		r13 = <context>
		try
		{
			while (true)
			{
				r9 = true
				r16 = r7()
				r15 = r0
				r15 = await r16
				r16 = _GeneratorGetResumeMode(r0)
				if (!r16 === 0)
				{
					throw r15
					ACCU = r15
					r14 = r15
					if (r14["done"]) break
					r14 = r14["value"]
					r9 = false
					r2 = r14
					r4 = r2
					ACCU = r14
				}
				ACCU = -1
				r11 = -1
				r10 = -1
			}
		}
		catch
		{
			r11 = ACCU
			r10 = 0
			r12 = null
		}
		if (!r9)
		{
			r14 = <context>
			try
			{
				if (!r8["return"] == undefined)
				{
					r15 = r8["return"]
					r17 = r15()
					r16 = r0
					r16 = await r17
					r17 = _GeneratorGetResumeMode(r0)
					if (!r17 === 0)
					{
						throw r16
					}
					ACCU = r16
				}
				catch {}
			}
		}
		if (r10 === 0)
		{
			ACCU = r12
			throw r11
		}
		r8 = undefined
		r7 = r0
		ACCU = r8
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r0
	return r8
}
async function func_unknown_137202(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[1393][2](a0, a1)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r2 = r0
		return Scope[1384][26]
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
async function func_unknown_137038(a0, a1)
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r7 = this
		r8 = a0
		r9 = a1
		r7 = Scope[1384][30][<invalid-map:6c6c6163](r7, r8, r9)
		ACCU = r7[Symbol.asyncIterator]
		if (!r7[Symbol.asyncIterator] == undefined)
		{
			r8 = r7[Symbol.asyncIterator]
			ACCU = r8()
		}
		r6 = ACCU
		r5 = r6["next"]
		r7 = false
		ACCU = null
		r10 = null
		r11 = <context>
		try
		{
			r7 = true
			r14 = r5()
			r13 = r0
			r13 = await r14
			r14 = _GeneratorGetResumeMode(r0)
			ACCU = r14 === 0
			if (!r14 === 0)
			{
				throw r13
				ACCU = r13
				r12 = r13
				if (!r12["done"])
				{
					r12 = r12["value"]
					r7 = false
					r1 = r12
					r3 = r1
					r9 = r12
					r8 = 1
				}
				else
				{
					r9 = -1
					r8 = -1
				}
			}
		}
		catch
		{
			r9 = ACCU
			r8 = 0
			r10 = null
		}
		if (!r7)
		{
			r12 = <context>
			try
			{
				if (!r6["return"] == undefined)
				{
					r13 = r6["return"]
					r15 = r13()
					r14 = r0
					r14 = await r15
					r15 = _GeneratorGetResumeMode(r0)
					if (!r15 === 0)
					{
						throw r14
					}
					ACCU = r14
				}
				catch {}
			}
		}
		switch (r8)
		default:
		{
			break
		}
		case (0):
		{
			ACCU = r10
			throw r9
		}
		case (1):
		{
			r12 = r0
			r13 = r9
			return r13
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
async function func_unknown_136880(a0, a1)
{
	r2 = Scope[1384]
	r3 = <closure>
	r4 = this
	ACCU = null
	Scope[1394][2] = null
	r3 = <context>
	try
	{
		Scope[1394][2] = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a1
		}
		r0 = ACCU
		if (!typeof(Scope[1394][2]) == "function")
		{
			r5 = "fn"
			ACCU = Scope[1384][4]
			throw new Scope[1384][4](r5, ["Function", <invalid-map:6e797341], Scope[1394][2])
		}
		r6 = this
		r8 = r0
		r5 = Scope[1384][29][<invalid-map:6c6c6163](r6, func_unknown_136991, r8)
		r4 = Scope[1384]
		r4 = await r5
		r5 = _GeneratorGetResumeMode(Scope[1384])
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = !(r4)
		r4 = Scope[1384]
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = Scope[1384]
	return r5
}
function func_unknown_136991()
{
	ACCU = ...
	r1 = ...
	r3 = <closure>
	r4 = this
	r2 = ...
	r3 = <context>
	try
	{
		r0 = r1
		r5 = undefined
		r6 = r1
		r5 = Scope[1394][2].call(r5, ...r6)
		r4 = r2
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r2)
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = !(r4)
		r4 = r2
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r2
	return r5
}
async function func_unknown_136795(a0, a1)
{
	r6 = <closure>
	r7 = this
	r2 = ACCU
	r6 = <context>
	try
	{
		r0 = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a1
		}
		r1 = ACCU
		r9 = this
		r10 = r0
		r11 = r1
		r9 = Scope[1384][30][<invalid-map:6c6c6163](r9, r10, r11)
		ACCU = r9[Symbol.asyncIterator]
		if (!r9[Symbol.asyncIterator] == undefined)
		{
			r10 = r9[Symbol.asyncIterator]
			ACCU = r10()
		}
		r8 = ACCU
		r7 = r8["next"]
		r9 = false
		ACCU = null
		r12 = null
		r13 = <context>
		try
		{
			r9 = true
			r16 = r7()
			r15 = r2
			r15 = await r16
			r16 = _GeneratorGetResumeMode(r2)
			ACCU = r16 === 0
			if (!r16 === 0)
			{
				throw r15
				ACCU = r15
				r14 = r15
				if (!r14["done"])
				{
					r14 = r14["value"]
					r9 = false
					r3 = r14
					r5 = r3
					r11 = true
					r10 = 1
				}
				else
				{
					r11 = -1
					r10 = -1
				}
			}
		}
		catch
		{
			r11 = ACCU
			r10 = 0
			r12 = null
		}
		if (!r9)
		{
			r14 = <context>
			try
			{
				if (!r8["return"] == undefined)
				{
					r15 = r8["return"]
					r17 = r15()
					r16 = r2
					r16 = await r17
					r17 = _GeneratorGetResumeMode(r2)
					if (!r17 === 0)
					{
						throw r16
					}
					ACCU = r16
				}
				catch {}
			}
		}
		switch (r10)
		default:
		{
			break
		}
		case (0):
		{
			ACCU = r12
			throw r11
		}
		case (1):
		{
			r14 = r2
			r15 = r11
			return r15
		}
		r7 = r2
		return false
	}
	catch {}
	r8 = ACCU
	r7 = r2
	return r8
}
function func_unknown_136490(a0)
{
	r0 = Scope[1384]
	Scope[1395][2] = null
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0
	}
	Scope[1395][2] = ACCU
	if (!(Scope[1395][2] == null))
	{
		r3 = "options"
		ACCU = Scope[1384][9](Scope[1395][2], r3)
	}
	ACCU = Scope[1395][2] == null
	if (Scope[1395][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1395][2]["signal"]
	}
	if (!(ACCU == null))
	{
		r3 = "options.signal"
		ACCU = Scope[1384][7](Scope[1395][2]["signal"], r3)
	}
	return func_unknown_136610[<invalid-map:6c6c6163](this)
}
async function* func_unknown_136610()
{
	r6 = <closure>
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		r10 = <context>
		try
		{
			r11 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (2):
			{
				throw r11
			}
			case (1):
			{
				r6 = 1
				r7 = r11
				break
			}
			case (0):
			{
				r1 = 0
				r13 = this
				if (!this[Symbol.asyncIterator] == undefined)
				{
					r14 = this[Symbol.asyncIterator]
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
							r19 = r0
							r19 = _AsyncGeneratorAwait(r19, r20)
							r20 = _GeneratorGetResumeMode(r0)
							ACCU = r20 === 0
							if (!r20 === 0)
							{
								throw r19
								ACCU = r19
								r18 = r19
								if (r18["done"]) break
								r18 = r18["value"]
								r13 = false
								r3 = r18
								r5 = r3
								if (!Scope[1395][2] == null)
								{
									r18 = Scope[1395][2]
									if (!Scope[1395][2]["signal"] == null)
									{
										if (!Scope[1395][2]["signal"] == undefined)
										{
											if (Scope[1395][2]["signal"]["aborted"])
											{
												{"cause": <uninitialized_value}["cause"] = Scope[1395][2]["signal"][<invalid-map:73616572]
												ACCU = Scope[1384][6]
												throw new Scope[1384][6]({"cause": <uninitialized_value})
												r20 = Number(r1)
												Number(r1)++
												r1 = Number(r1)
												[0, 0][0] = r20
												[0, 0][1] = r5
												r18 = r0
												r18 = _AsyncGeneratorYieldWithAwait(r18, [0, 0])
												switch (_GeneratorGetResumeMode(r0))
												default:
												{
													throw r18
												}
												case (2):
												{
													throw r18
												}
												case (1):
												{
													r14 = 1
													r15 = r18
													break
												}
												case (0):
												{}
												ACCU = r18
												r15 = -1
												r14 = -1
											}
										}
									}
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
									r20 = r0
									r20 = _AsyncGeneratorAwait(r20, r21)
									r21 = _GeneratorGetResumeMode(r0)
									if (!r21 === 0)
									{
										throw r20
										ACCU = r20
									}
									catch {}
									switch (r14)
									default:
									{
										break
									}
									case (0):
									{
										ACCU = r16
										throw r15
									}
									case (1):
									{
										r6 = 1
										r7 = r15
										break
										r7 = undefined
										r6 = 1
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
			r11 = Scope[1395]
			r12 = r0
			ACCU = _AsyncGeneratorReject(r12, Scope[1396][2])
			r7 = Scope[1395]
			ACCU = 2
			r6 = 2
		}
		catch
		{
			r7 = ACCU
			r6 = 0
			r8 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r6)
	default:
	{
		ACCU = r8
		throw r7
	}
	case (1):
	{
		r10 = r0
		r11 = r7
		return _AsyncGeneratorResolve(r10, r11, true)
	}
	case (2):
	{}
	return r7
}
function func_unknown_135324(a0, a1)
{
	r0 = Scope[1384]
	Scope[1397][3] = a0
	Scope[1397][2] = a1
	Scope[1397][4] = null
	Scope[1397][5] = null
	if (!typeof(Scope[1397][3]) == "function")
	{
		r2 = "fn"
		ACCU = Scope[1384][4]
		throw new Scope[1384][4](r2, ["Function", <invalid-map:6e797341], Scope[1397][3])
	}
	if (!(Scope[1397][2] == null))
	{
		r3 = "options"
		ACCU = Scope[1384][9](Scope[1397][2], r3)
	}
	ACCU = Scope[1397][2] == null
	if (Scope[1397][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1397][2]["signal"]
	}
	if (!(ACCU == null))
	{
		r3 = "options.signal"
		ACCU = Scope[1384][7](Scope[1397][2]["signal"], r3)
	}
	Scope[1397][4] = 1
	ACCU = Scope[1397][2] == null
	if (Scope[1397][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1397][2]["concurrency"]
	}
	if (!(ACCU == null))
	{
		Scope[1397][4] = Scope[1384][19](Scope[1397][2]["concurrency"])
	}
	Scope[1397][5] = (Scope[1397][4] - 1)
	ACCU = Scope[1397][2] == null
	if (Scope[1397][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1397][2]["highWaterMark"]
	}
	if (!(ACCU == null))
	{
		Scope[1397][5] = Scope[1384][19](Scope[1397][2]["highWaterMark"])
	}
	r3 = "options.concurrency"
	ACCU = Scope[1384][8](Scope[1397][4], r3, 1)
	r3 = "options.highWaterMark"
	ACCU = Scope[1384][8](Scope[1397][5], r3, 0)
	Scope[1397][5] = (Scope[1397][5] + Scope[1397][4])
	return func_unknown_135720[<invalid-map:6c6c6163](this)
}
async function* func_unknown_135720()
{
	r3 = Scope[1397]
	r4 = <closure>
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
	Scope[1398][2] = null
	Scope[1398][3] = null
	Scope[1398][4] = null
	Scope[1398][5] = null
	Scope[1398][6] = null
	Scope[1398][7] = null
	Scope[1398][8] = null
	Scope[1398][9] = null
	Scope[1398][10] = func_unknown_135845
	Scope[1398][11] = func_unknown_135869
	Scope[1398][12] = func_unknown_135894
	ACCU = null
	r6 = null
	r7 = <context>
	try
	{
		r8 = <context>
		try
		{
			r9 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r9
			}
			case (2):
			{
				throw r9
			}
			case (1):
			{
				r4 = 1
				r5 = r9
				break
			}
			case (0):
			{
				r10 = Scope[1][215]()
				r9 = r10["AbortSignalAny"]
				if (Scope[1397][2] == null)
				{
					ACCU = undefined
				}
				else
				{
					[0][0] = Scope[1397][2]["signal"]
					r11 = [0][<invalid-map:746c6966](Scope[1384][18])
					Scope[1398][2] = r9(r11)
					Scope[1398][3] = this
					Scope[1398][4] = []
					{"signal": <uninitialized_value}["signal"] = Scope[1398][2]
					Scope[1398][5] = {"signal": <uninitialized_value}
					Scope[1398][6] = undefined
					Scope[1398][7] = undefined
					Scope[1398][8] = false
					Scope[1398][9] = 0
					ACCU = func_unknown_135956()
					r11 = null
					r12 = <context>
					try
					{
						while (true)
						{
							r13 = Scope[1398][4]["length"]
							if (Scope[1398][4]["length"] > 0)
							{
								r13 = r0
								r13 = _AsyncGeneratorAwait(r13, Scope[1398][4][0])
								r14 = _GeneratorGetResumeMode(r0)
								if (!r14 === 0)
								{
									throw r13
									r2 = r13
									if (r13 === Scope[1384][27])
									{
										r10 = undefined
										r9 = 1
										break
										if (Scope[1398][2]["aborted"])
										{
											r13 = Scope[1384][6]
											throw new Scope[1384][6](r0)
											ACCU = !(r2 === Scope[1384][26])
											if (!(r2 === Scope[1384][26]))
											{
												r13 = r0
												r14 = r2
												r13 = _AsyncGeneratorYieldWithAwait(r13, r14)
												switch (_GeneratorGetResumeMode(r0))
												default:
												{
													throw r13
												}
												case (2):
												{
													throw r13
												}
												case (1):
												{
													r9 = 1
													r10 = r13
													break
												}
												case (0):
												{}
												ACCU = r13
												ACCU = Scope[1398][4][<invalid-map:66696873]()
												ACCU = Scope[1398][12]()
												continue
												ACCU = Scope[1384][22]
												r14 = new Scope[1384][22](func_unknown_136420)
												r13 = r0
												r13 = _AsyncGeneratorAwait(r13, r14)
												r14 = _GeneratorGetResumeMode(r0)
												if (r14 === 0) continue
												throw r13
												ACCU = r13
											}
											catch {}
											r10 = ACCU
											Scope[1398][8] = true
											if (Scope[1398][7])
											{
												ACCU = Scope[1398][7]()
												Scope[1398][7] = null
												if (0 === 0)
												{
													ACCU = null
													throw r10
													r4 = 1
													r5 = r10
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
			r9 = ACCU
			ACCU = null
			r9 = Scope[1398]
			r10 = r0
			ACCU = _AsyncGeneratorReject(r10, Scope[1399][2])
			r5 = Scope[1398]
			ACCU = 2
			r4 = 2
		}
		catch
		{
			r5 = ACCU
			r4 = 0
			r6 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r4)
	default:
	{
		ACCU = r6
		throw r5
	}
	case (1):
	{
		r8 = r0
		r9 = r5
		return _AsyncGeneratorResolve(r8, r9, true)
	}
	case (2):
	{}
	return r5
}
function func_unknown_136420(a0)
{
	ACCU = Scope[1398][6]
	Scope[1398][6] = a0
	return undefined
}
async function func_unknown_135956()
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		ACCU = null
		r8 = null
		r9 = <context>
		try
		{
			r10 = <context>
			try
			{
				ACCU = Scope[1398][3][Symbol.asyncIterator]
				if (!Scope[1398][3][Symbol.asyncIterator] == undefined)
				{
					r14 = Scope[1398][3][Symbol.asyncIterator]
					r12 = Scope[1398][3][Symbol.asyncIterator]()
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
							r19 = r0
							r19 = await r20
							r20 = _GeneratorGetResumeMode(r0)
							ACCU = r20 === 0
							if (!r20 === 0)
							{
								throw r19
								ACCU = r19
								r18 = r19
								if (r18["done"]) break
								r18 = r18["value"]
								r13 = false
								r1 = r18
								r4 = r1
								if (Scope[1398][8])
								{
									r15 = undefined
									r14 = 1
									break
									if (Scope[1398][2]["aborted"])
									{
										ACCU = new Scope[1384][6](r0)
										throw new Scope[1384][6](r0)
										r18 = <context>
										try
										{
											r4 = Scope[1397][3](r4, Scope[1398][5])
											ACCU = r4 === Scope[1384][26]
											if (r4 === Scope[1384][26])
											{
												continue
												r4 = Scope[1384][24](r4)
											}
										}
										catch
										{
											r19 = ACCU
											ACCU = null
											r19 = Scope[1398]
											r4 = Scope[1384][23](Scope[1400][2])
											ACCU = Scope[1398]
										}
										Scope[1398][9] = (Scope[1398][9] + 1)
										r19 = r4
										ACCU = Scope[1384][25](r19, Scope[1398][11], Scope[1398][10])
										ACCU = Scope[1398][4][<invalid-map:68737570](r4)
										if (Scope[1398][6])
										{
											ACCU = Scope[1398][6]()
											Scope[1398][6] = null
											if (!!(Scope[1398][8])) continue
											if (!Scope[1398][4]["length"] >= Scope[1397][5])
											{
												if (!Scope[1398][9] >= Scope[1397][4]) continue
												ACCU = Scope[1384][22]
												r19 = new Scope[1384][22](func_unknown_136173)
												r18 = r0
												r18 = await r19
												r19 = _GeneratorGetResumeMode(r0)
												if (r19 === 0) continue
												throw r18
												ACCU = r18
												r15 = -1
												r14 = -1
											}
										}
									}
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
									r20 = r0
									r20 = await r21
									r21 = _GeneratorGetResumeMode(r0)
									if (!r21 === 0)
									{
										throw r20
										ACCU = r20
									}
									catch {}
									switch (r14)
									default:
									{
										break
									}
									case (0):
									{
										ACCU = r16
										throw r15
									}
									case (1):
									{
										r6 = 1
										r7 = r15
										ACCU = Scope[1398][4][<invalid-map:68737570](Scope[1384][27])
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
				r11 = Scope[1398]
				r2 = Scope[1384][23](Scope[1401][2])
				r13 = r2
				ACCU = Scope[1384][25](r13, Scope[1398][11], Scope[1398][10])
				ACCU = Scope[1398][4][<invalid-map:68737570](r2)
				ACCU = Scope[1398]
			}
			ACCU = -1
			r7 = -1
			r6 = -1
		}
		catch
		{
			r7 = ACCU
			r6 = 0
			r8 = null
		}
		ACCU = Scope[1398][8]
		Scope[1398][8] = true
		if (Scope[1398][6])
		{
			ACCU = Scope[1398][6]()
			Scope[1398][6] = null
		}
		switch (r6)
		default:
		{
			break
		}
		case (0):
		{
			ACCU = r8
			throw r7
		}
		case (1):
		{
			r10 = r0
			r11 = r7
			return r11
		}
		r7 = undefined
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_136173(a0)
{
	ACCU = Scope[1398][7]
	Scope[1398][7] = a0
	return undefined
}
function func_unknown_135894()
{
	if (Scope[1398][7])
	{
		if (!(Scope[1398][8]))
		{
			if (Scope[1398][9] < Scope[1397][4])
			{
				if (Scope[1398][4]["length"] < Scope[1397][5])
				{
					ACCU = Scope[1398][7]()
					Scope[1398][7] = null
				}
			}
		}
	}
	return undefined
}
function func_unknown_135869()
{
	Scope[1398][9] = (Scope[1398][9] - 1)
	ACCU = Scope[1398][12]()
	return undefined
}
function func_unknown_135845()
{
	ACCU = Scope[1398][8]
	Scope[1398][8] = true
	ACCU = Scope[1398][11]()
	return undefined
}
function func_unknown_135104(a0, a1)
{
	if (!(a1 == null))
	{
		r3 = "options"
		ACCU = Scope[1384][9](a1, r3)
	}
	ACCU = a1 == null
	if (a1 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1["signal"]
	}
	if (!(ACCU == null))
	{
		r2 = a1["signal"]
		r3 = "options.signal"
		ACCU = Scope[1384][7](r2, r3)
	}
	if (Scope[1384][16](a0))
	{
		if (!Scope[1384][15](a0))
		{
			r2 = "stream"
			r4 = "must be writable"
			ACCU = Scope[1384][3]
			r3 = a0
			throw new Scope[1384][3](r2, r3, r4)
		}
	}
	r0 = Scope[1384][13](this, a0)
	if (!(a1 == null))
	{
		if (a1["signal"])
		{
			r2 = a1["signal"]
			ACCU = Scope[1384][14](r2, r0)
		}
	}
	return r0
}
function func_unknown_132465()
{
	r0 = Scope[1]
	Scope[1402][2] = null
	Scope[1402][3] = null
	Scope[1402][4] = null
	Scope[1402][5] = null
	Scope[1402][6] = null
	Scope[1402][7] = null
	Scope[1402][8] = null
	Scope[1402][9] = null
	Scope[1402][10] = null
	Scope[1402][11] = null
	Scope[1402][12] = null
	Scope[1402][13] = null
	Scope[1402][14] = null
	Scope[1402][15] = null
	if (Scope[1][272])
	{
		return Scope[1][271]
	}
	Scope[1][272] = 1
	r1 = Scope[1][270]()
	Scope[1402][2] = r1["pipeline"]
	Scope[1402][3] = Scope[1][261]()
	r1 = Scope[1][234]()
	Scope[1402][4] = r1["destroyer"]
	r1 = Scope[1][229]()
	Scope[1402][5] = r1["isNodeStream"]
	Scope[1402][6] = r1["isReadable"]
	Scope[1402][7] = r1["isWritable"]
	Scope[1402][8] = r1["isWebStream"]
	Scope[1402][9] = r1["isTransformStream"]
	Scope[1402][10] = r1["isWritableStream"]
	Scope[1402][11] = r1["isReadableStream"]
	r1 = Scope[1][219]()
	Scope[1402][12] = r1["AbortError"]
	r2 = r1["codes"]
	Scope[1402][13] = r2["ERR_INVALID_ARG_VALUE"]
	Scope[1402][14] = r2["ERR_MISSING_ARGS"]
	Scope[1402][15] = Scope[1][231]()
	Scope[1][271] = func_unknown_132754
	return Scope[1][271]
}
function func_unknown_132754()
{
	r1 = ...
	r0 = ...
	r7 = Scope[1402]
	Scope[1403][2] = null
	Scope[1403][3] = null
	Scope[1403][4] = null
	Scope[1403][5] = null
	Scope[1403][6] = null
	Scope[1403][7] = null
	Scope[1403][8] = null
	Scope[1403][9] = null
	Scope[1403][10] = null
	r8 = r1["length"]
	if (r8 === 0)
	{
		r9 = "streams"
		ACCU = Scope[1402][14]
		throw new Scope[1402][14](r9)
	}
	r8 = r0["length"]
	if (r8 === 1)
	{
		r10 = r0[0]
		return Scope[1402][3]["from"](r10)
	}
	r2 = Array.from(r0)
	if (typeof(r0[0]) == "function")
	{
		r12 = r0[0]
		r10 = Scope[1402][3]["from"](r12)
		r0[0] = Scope[1402][3]["from"](r12)
		ACCU = r10
	}
	if (typeof(r0[(r0["length"] - 1)]) == "function")
	{
		r6 = (r0["length"] - 1)
		r12 = r0[r6]
		r0[r6] = Scope[1402][3]["from"](r12)
	}
	r5 = 0
	while (true)
	{
		if (!r5 < r0["length"]) break
		r9 = r0[r5]
		if (!Scope[None][5](r9))
		{
			r9 = r0[r5]
			if (!Scope[None][8](r9)) continue
		}
		if (r5 < (r0["length"] - 1))
		{
			r9 = r0[r5]
			if (!Scope[None][6](r9))
			{
				r9 = r0[r5]
				if (!Scope[None][11](r9))
				{
					r9 = r0[r5]
					if (!Scope[None][9](r9))
					{
						r9 = "streams["
						r9 = (r9 + String(r5))
						r9 = (r9 + "]")
						r10 = r2[r5]
						r11 = "must be readable"
						ACCU = Scope[None][13]
						throw new Scope[None][13](r9, r10, r11)
					}
				}
			}
		}
		if (!r5 > 0) continue
		r9 = r0[r5]
		if (Scope[None][7](r9)) continue
		r9 = r0[r5]
		if (Scope[None][10](r9)) continue
		r9 = r0[r5]
		if (Scope[None][9](r9)) continue
		r9 = "streams["
		r9 = (r9 + String(r5))
		r9 = (r9 + "]")
		r10 = r2[r5]
		r11 = "must be writable"
		ACCU = Scope[None][13]
		throw new Scope[None][13](r9, r10, r11)
		r5++
		r5 = r5
	}
	Scope[1403][2] = undefined
	Scope[1403][3] = undefined
	Scope[1403][4] = undefined
	Scope[1403][5] = undefined
	Scope[1403][6] = undefined
	Scope[1403][7] = r0[0]
	Scope[1403][8] = Scope[1402][2](r0, func_unknown_133236)
	ACCU = Scope[1402][7](Scope[1403][7])
	if (!Scope[1402][7](Scope[1403][7]))
	{
		ACCU = Scope[1402][10](Scope[1403][7])
		if (!Scope[1402][10](Scope[1403][7]))
		{
			ACCU = Scope[1402][9](Scope[1403][7])
		}
	}
	//ToBoolean
	Scope[1403][9] = ACCU
	ACCU = Scope[1402][6](Scope[1403][8])
	if (!Scope[1402][6](Scope[1403][8]))
	{
		ACCU = Scope[1402][11](Scope[1403][8])
		if (!Scope[1402][11](Scope[1403][8]))
		{
			ACCU = Scope[1402][9](Scope[1403][8])
		}
	}
	//ToBoolean
	Scope[1403][10] = ACCU
	ACCU = !(Scope[1403][7] == null)
	if (!(Scope[1403][7] == null))
	{
		ACCU = Scope[1403][7]["writableObjectMode"]
	}
	//ToBoolean
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["writableObjectMode"] = ACCU
	ACCU = !(Scope[1403][8] == null)
	if (!(Scope[1403][8] == null))
	{
		ACCU = Scope[1403][8]["readableObjectMode"]
	}
	//ToBoolean
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["readableObjectMode"] = ACCU
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["writable"] = Scope[1403][9]
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["readable"] = Scope[1403][10]
	ACCU = Scope[1402][3]
	Scope[1403][6] = new Scope[1402][3]({"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value})
	if (Scope[1403][9])
	{
		if (Scope[1402][5](Scope[1403][7]))
		{
			Scope[1403][6]["_write"] = func_unknown_133537
			Scope[1403][6]["_final"] = func_unknown_133584
			r10 = "drain"
			ACCU = Scope[1403][7]["on"](r10, func_unknown_133622)
		}
		else
		{
			if (Scope[1402][8](Scope[1403][7]))
			{
				r8 = Scope[1403]
				Scope[1404][2] = null
				ACCU = Scope[1402][9](Scope[1403][7])
				if (Scope[1402][9](Scope[1403][7]))
				{
					ACCU = Scope[1403][7]["writable"]
				}
				else
				{
					ACCU = Scope[1403][7]
				}
				r10 = ACCU
				r9 = r10["getWriter"]
				Scope[1404][2] = r9()
				Scope[1403][6]["_write"] = func_unknown_133732
				Scope[1403][6]["_final"] = func_unknown_133826
				ACCU = Scope[1403]
			}
		}
		ACCU = Scope[1402][9](Scope[1403][8])
		if (Scope[1402][9](Scope[1403][8]))
		{
			ACCU = Scope[1403][8]["readable"]
		}
		else
		{
			ACCU = Scope[1403][8]
		}
		r4 = ACCU
		ACCU = Scope[1402][15](r4, func_unknown_133922)
	}
	if (Scope[1403][10])
	{
		if (Scope[1402][5](Scope[1403][8]))
		{
			r10 = "readable"
			ACCU = Scope[1403][8]["on"](r10, func_unknown_133995)
			r10 = "end"
			ACCU = Scope[1403][8]["on"](r10, func_unknown_134047)
			Scope[1403][6]["_read"] = func_unknown_134081
		}
		else
		{
			if (Scope[1402][8](Scope[1403][8]))
			{
				r8 = Scope[1403]
				Scope[1405][2] = null
				ACCU = Scope[1402][9](Scope[1403][8])
				if (Scope[1402][9](Scope[1403][8]))
				{
					ACCU = Scope[1403][8]["readable"]
				}
				else
				{
					ACCU = Scope[1403][8]
				}
				r10 = ACCU
				r9 = r10["getReader"]
				Scope[1405][2] = r9()
				Scope[1403][6]["_read"] = func_unknown_134238
				ACCU = Scope[1403]
			}
		}
	}
	Scope[1403][6]["_destroy"] = func_unknown_134379
	return Scope[1403][6]
}
