function func_unknown_267351(a0)
{
	ACCU = Scope[1268][6]
	Scope[1268][6] = a0
	return undefined
}
async function func_unknown_266887()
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
				ACCU = Scope[1268][3][Symbol.asyncIterator]
				if (!Scope[1268][3][Symbol.asyncIterator] == undefined)
				{
					r14 = Scope[1268][3][Symbol.asyncIterator]
					r12 = Scope[1268][3][Symbol.asyncIterator]()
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
								if (Scope[1268][8])
								{
									r15 = undefined
									r14 = 1
									break
									if (Scope[1268][2]["aborted"])
									{
										ACCU = new Scope[1254][6](r0)
										throw new Scope[1254][6](r0)
										r18 = <context>
										try
										{
											r4 = Scope[1267][3](r4, Scope[1268][5])
											ACCU = r4 === Scope[1254][26]
											if (r4 === Scope[1254][26])
											{
												continue
												r4 = Scope[1254][24](r4)
											}
										}
										catch
										{
											r19 = ACCU
											ACCU = null
											r19 = Scope[1268]
											r4 = Scope[1254][23](Scope[1270][2])
											ACCU = Scope[1268]
										}
										Scope[1268][9] = (Scope[1268][9] + 1)
										r19 = r4
										ACCU = Scope[1254][25](r19, Scope[1268][11], Scope[1268][10])
										ACCU = Scope[1268][4][<invalid-map:68737570](r4)
										if (Scope[1268][6])
										{
											ACCU = Scope[1268][6]()
											Scope[1268][6] = null
											if (!!(Scope[1268][8])) continue
											if (!Scope[1268][4]["length"] >= Scope[1267][5])
											{
												if (!Scope[1268][9] >= Scope[1267][4]) continue
												ACCU = Scope[1254][22]
												r19 = new Scope[1254][22](func_unknown_267104)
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
										ACCU = Scope[1268][4][<invalid-map:68737570](Scope[1254][27])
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
				r11 = Scope[1268]
				r2 = Scope[1254][23](Scope[1271][2])
				r13 = r2
				ACCU = Scope[1254][25](r13, Scope[1268][11], Scope[1268][10])
				ACCU = Scope[1268][4][<invalid-map:68737570](r2)
				ACCU = Scope[1268]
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
		ACCU = Scope[1268][8]
		Scope[1268][8] = true
		if (Scope[1268][6])
		{
			ACCU = Scope[1268][6]()
			Scope[1268][6] = null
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
function func_unknown_267104(a0)
{
	ACCU = Scope[1268][7]
	Scope[1268][7] = a0
	return undefined
}
function func_unknown_266825()
{
	if (Scope[1268][7])
	{
		if (!(Scope[1268][8]))
		{
			if (Scope[1268][9] < Scope[1267][4])
			{
				if (Scope[1268][4]["length"] < Scope[1267][5])
				{
					ACCU = Scope[1268][7]()
					Scope[1268][7] = null
				}
			}
		}
	}
	return undefined
}
function func_unknown_266800()
{
	Scope[1268][9] = (Scope[1268][9] - 1)
	ACCU = Scope[1268][12]()
	return undefined
}
function func_unknown_266776()
{
	ACCU = Scope[1268][8]
	Scope[1268][8] = true
	ACCU = Scope[1268][11]()
	return undefined
}
function func_unknown_266035(a0, a1)
{
	if (!(a1 == null))
	{
		r3 = "options"
		ACCU = Scope[1254][9](a1, r3)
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
		ACCU = Scope[1254][7](r2, r3)
	}
	if (Scope[1254][16](a0))
	{
		if (!Scope[1254][15](a0))
		{
			r2 = "stream"
			r4 = "must be writable"
			ACCU = Scope[1254][3]
			r3 = a0
			throw new Scope[1254][3](r2, r3, r4)
		}
	}
	r0 = Scope[1254][13](this, a0)
	if (!(a1 == null))
	{
		if (a1["signal"])
		{
			r2 = a1["signal"]
			ACCU = Scope[1254][14](r2, r0)
		}
	}
	return r0
}
function func_unknown_263396()
{
	r0 = Scope[1]
	Scope[1272][2] = null
	Scope[1272][3] = null
	Scope[1272][4] = null
	Scope[1272][5] = null
	Scope[1272][6] = null
	Scope[1272][7] = null
	Scope[1272][8] = null
	Scope[1272][9] = null
	Scope[1272][10] = null
	Scope[1272][11] = null
	Scope[1272][12] = null
	Scope[1272][13] = null
	Scope[1272][14] = null
	Scope[1272][15] = null
	if (Scope[1][416])
	{
		return Scope[1][415]
	}
	Scope[1][416] = 1
	r1 = Scope[1][414]()
	Scope[1272][2] = r1["pipeline"]
	Scope[1272][3] = Scope[1][405]()
	r1 = Scope[1][372]()
	Scope[1272][4] = r1["destroyer"]
	r1 = Scope[1][367]()
	Scope[1272][5] = r1["isNodeStream"]
	Scope[1272][6] = r1["isReadable"]
	Scope[1272][7] = r1["isWritable"]
	Scope[1272][8] = r1["isWebStream"]
	Scope[1272][9] = r1["isTransformStream"]
	Scope[1272][10] = r1["isWritableStream"]
	Scope[1272][11] = r1["isReadableStream"]
	r1 = Scope[1][357]()
	Scope[1272][12] = r1["AbortError"]
	r2 = r1["codes"]
	Scope[1272][13] = r2["ERR_INVALID_ARG_VALUE"]
	Scope[1272][14] = r2["ERR_MISSING_ARGS"]
	Scope[1272][15] = Scope[1][369]()
	Scope[1][415] = func_unknown_263685
	return Scope[1][415]
}
function func_unknown_263685()
{
	r1 = ...
	r0 = ...
	r7 = Scope[1272]
	Scope[1273][2] = null
	Scope[1273][3] = null
	Scope[1273][4] = null
	Scope[1273][5] = null
	Scope[1273][6] = null
	Scope[1273][7] = null
	Scope[1273][8] = null
	Scope[1273][9] = null
	Scope[1273][10] = null
	r8 = r1["length"]
	if (r8 === 0)
	{
		r9 = "streams"
		ACCU = Scope[1272][14]
		throw new Scope[1272][14](r9)
	}
	r8 = r0["length"]
	if (r8 === 1)
	{
		r10 = r0[0]
		return Scope[1272][3]["from"](r10)
	}
	r2 = Array.from(r0)
	if (typeof(r0[0]) == "function")
	{
		r12 = r0[0]
		r10 = Scope[1272][3]["from"](r12)
		r0[0] = Scope[1272][3]["from"](r12)
		ACCU = r10
	}
	if (typeof(r0[(r0["length"] - 1)]) == "function")
	{
		r6 = (r0["length"] - 1)
		r12 = r0[r6]
		r0[r6] = Scope[1272][3]["from"](r12)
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
	Scope[1273][2] = undefined
	Scope[1273][3] = undefined
	Scope[1273][4] = undefined
	Scope[1273][5] = undefined
	Scope[1273][6] = undefined
	Scope[1273][7] = r0[0]
	Scope[1273][8] = Scope[1272][2](r0, func_unknown_264167)
	ACCU = Scope[1272][7](Scope[1273][7])
	if (!Scope[1272][7](Scope[1273][7]))
	{
		ACCU = Scope[1272][10](Scope[1273][7])
		if (!Scope[1272][10](Scope[1273][7]))
		{
			ACCU = Scope[1272][9](Scope[1273][7])
		}
	}
	//ToBoolean
	Scope[1273][9] = ACCU
	ACCU = Scope[1272][6](Scope[1273][8])
	if (!Scope[1272][6](Scope[1273][8]))
	{
		ACCU = Scope[1272][11](Scope[1273][8])
		if (!Scope[1272][11](Scope[1273][8]))
		{
			ACCU = Scope[1272][9](Scope[1273][8])
		}
	}
	//ToBoolean
	Scope[1273][10] = ACCU
	ACCU = !(Scope[1273][7] == null)
	if (!(Scope[1273][7] == null))
	{
		ACCU = Scope[1273][7]["writableObjectMode"]
	}
	//ToBoolean
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["writableObjectMode"] = ACCU
	ACCU = !(Scope[1273][8] == null)
	if (!(Scope[1273][8] == null))
	{
		ACCU = Scope[1273][8]["readableObjectMode"]
	}
	//ToBoolean
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["readableObjectMode"] = ACCU
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["writable"] = Scope[1273][9]
	{"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value}["readable"] = Scope[1273][10]
	ACCU = Scope[1272][3]
	Scope[1273][6] = new Scope[1272][3]({"writableObjectMode": <uninitialized_value, "readableObjectMode": <uninitialized_value, "writable": <uninitialized_value, "readable": <uninitialized_value})
	if (Scope[1273][9])
	{
		if (Scope[1272][5](Scope[1273][7]))
		{
			Scope[1273][6]["_write"] = func_unknown_264468
			Scope[1273][6]["_final"] = func_unknown_264515
			r10 = "drain"
			ACCU = Scope[1273][7]["on"](r10, func_unknown_264553)
		}
		else
		{
			if (Scope[1272][8](Scope[1273][7]))
			{
				r8 = Scope[1273]
				Scope[1274][2] = null
				ACCU = Scope[1272][9](Scope[1273][7])
				if (Scope[1272][9](Scope[1273][7]))
				{
					ACCU = Scope[1273][7]["writable"]
				}
				else
				{
					ACCU = Scope[1273][7]
				}
				r10 = ACCU
				r9 = r10["getWriter"]
				Scope[1274][2] = r9()
				Scope[1273][6]["_write"] = func_unknown_264663
				Scope[1273][6]["_final"] = func_unknown_264757
				ACCU = Scope[1273]
			}
		}
		ACCU = Scope[1272][9](Scope[1273][8])
		if (Scope[1272][9](Scope[1273][8]))
		{
			ACCU = Scope[1273][8]["readable"]
		}
		else
		{
			ACCU = Scope[1273][8]
		}
		r4 = ACCU
		ACCU = Scope[1272][15](r4, func_unknown_264853)
	}
	if (Scope[1273][10])
	{
		if (Scope[1272][5](Scope[1273][8]))
		{
			r10 = "readable"
			ACCU = Scope[1273][8]["on"](r10, func_unknown_264926)
			r10 = "end"
			ACCU = Scope[1273][8]["on"](r10, func_unknown_264978)
			Scope[1273][6]["_read"] = func_unknown_265012
		}
		else
		{
			if (Scope[1272][8](Scope[1273][8]))
			{
				r8 = Scope[1273]
				Scope[1275][2] = null
				ACCU = Scope[1272][9](Scope[1273][8])
				if (Scope[1272][9](Scope[1273][8]))
				{
					ACCU = Scope[1273][8]["readable"]
				}
				else
				{
					ACCU = Scope[1273][8]
				}
				r10 = ACCU
				r9 = r10["getReader"]
				Scope[1275][2] = r9()
				Scope[1273][6]["_read"] = func_unknown_265169
				ACCU = Scope[1273]
			}
		}
	}
	Scope[1273][6]["_destroy"] = func_unknown_265310
	return Scope[1273][6]
}
function func_unknown_265310(a0, a1)
{
	if (!(a0))
	{
		if (!(Scope[1273][5] === null))
		{
			a0 = new Scope[1272][12](Scope[1272][12])
		}
	}
	ACCU = Scope[1273][4]
	Scope[1273][4] = null
	ACCU = Scope[1273][2]
	Scope[1273][2] = null
	ACCU = Scope[1273][3]
	Scope[1273][3] = null
	if (Scope[1273][5] == null)
	{
		ACCU = a1(a0)
	}
	else
	{
		Scope[1273][5] = a1
		if (Scope[1272][5](Scope[1273][8]))
		{
			ACCU = Scope[1272][4](Scope[1273][8], a0)
		}
	}
	return undefined
}
async function func_unknown_265169()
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
				r6 = Scope[1275][2]["read"]()
				r5 = r0
				r5 = await r6
				r6 = _GeneratorGetResumeMode(r0)
				if (!r6 === 0)
				{
					throw r5
				}
				r1 = r5["value"]
				r2 = r5["done"]
				if (!Scope[1273][6][<invalid-map:68737570](r1))
				{
					r6 = undefined
					r5 = r0
					return r6
				}
				if (r2)
				{
					ACCU = Scope[1273][6][<invalid-map:68737570](null)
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
function func_unknown_265012()
{
	while (true)
	{
		r0 = Scope[1273][8]["read"]()
		if (Scope[1273][8]["read"]() == null)
		{
			ACCU = Scope[1273][4]
			Scope[1273][4] = Scope[1273][6]["_read"]
			return undefined
		}
		if (Scope[1273][6][<invalid-map:68737570](r0)) continue
		return undefined
	}
}
function func_unknown_264978()
{
	ACCU = Scope[1273][6][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_264926()
{
	if (Scope[1273][4])
	{
		Scope[1273][4] = null
		ACCU = Scope[1273][4]()
	}
	return undefined
}
function func_unknown_264853()
{
	if (Scope[1273][3])
	{
		Scope[1273][3] = null
		ACCU = Scope[1273][3]()
	}
	return undefined
}
async function func_unknown_264757(a0)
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
			r3 = await Scope[1274][2]["ready"]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				r4 = Scope[1274][2][<undefined]()
				r3 = r4[<invalid-map:63746163]
				ACCU = r3(func_unknown_264795)
				ACCU = Scope[1273][3]
				Scope[1273][3] = a0
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1274]
			ACCU = a0(Scope[1276][2])
			ACCU = Scope[1274]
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
function func_unknown_264795()
{
	return undefined
}
async function func_unknown_264663(a0, a1, a2)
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
			r3 = await Scope[1274][2]["ready"]
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				r4 = Scope[1274][2][<undefined](a0)
				r3 = r4[<invalid-map:63746163]
				ACCU = r3(func_unknown_264706)
				ACCU = a2()
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1274]
			ACCU = a2(Scope[1277][2])
			ACCU = Scope[1274]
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
function func_unknown_264706()
{
	return undefined
}
function func_unknown_264553()
{
	if (Scope[1273][2])
	{
		Scope[1273][2] = null
		ACCU = Scope[1273][2]()
	}
	return undefined
}
function func_unknown_264515(a0)
{
	ACCU = Scope[1273][7]["end"]()
	ACCU = Scope[1273][3]
	Scope[1273][3] = a0
	return undefined
}
function func_unknown_264468(a0, a1, a2)
{
	if (Scope[1273][7][<undefined](a0, a1))
	{
		ACCU = a2()
	}
	else
	{
		ACCU = Scope[1273][2]
		Scope[1273][2] = a2
	}
	return undefined
}
function func_unknown_264167(a0)
{
	Scope[1273][5] = null
	if (Scope[1273][5])
	{
		ACCU = Scope[1273][5](a0)
	}
	else
	{
		if (a0)
		{
			ACCU = Scope[1273][6]["destroy"](a0)
		}
		else
		{
			if (!(Scope[1273][10]))
			{
				if (!(Scope[1273][9]))
				{
					ACCU = Scope[1273][6]["destroy"]()
				}
			}
		}
	}
	return undefined
}
function func_unknown_258895()
{
	r1 = Scope[1]
	Scope[1278][2] = null
	Scope[1278][3] = null
	Scope[1278][4] = null
	Scope[1278][5] = null
	Scope[1278][6] = null
	Scope[1278][7] = null
	Scope[1278][8] = null
	Scope[1278][9] = null
	Scope[1278][10] = null
	Scope[1278][11] = null
	Scope[1278][12] = null
	Scope[1278][13] = null
	Scope[1278][14] = null
	Scope[1278][15] = null
	Scope[1278][16] = null
	Scope[1278][17] = null
	Scope[1278][18] = null
	Scope[1278][19] = null
	Scope[1278][20] = null
	Scope[1278][21] = null
	Scope[1278][22] = null
	Scope[1278][23] = null
	Scope[1278][24] = null
	Scope[1278][25] = null
	Scope[1278][26] = null
	Scope[1278][27] = null
	Scope[1278][28] = null
	Scope[1278][29] = null
	Scope[1278][30] = null
	Scope[1278][31] = null
	Scope[1278][32] = func_unknown_259469
	Scope[1278][33] = func_unknown_259646
	Scope[1278][34] = func_unknown_259721
	Scope[1278][35] = func_unknown_259839
	Scope[1278][36] = func_unknown_259900
	Scope[1278][37] = func_unknown_260267
	Scope[1278][38] = func_unknown_260529
	Scope[1278][39] = func_unknown_262955
	if (Scope[1][413])
	{
		return Scope[1][412]
	}
	Scope[1][413] = 1
	Scope[1278][2] = Scope[1][226]()
	r2 = Scope[1][350]()
	Scope[1278][3] = r2["ArrayIsArray"]
	Scope[1278][4] = r2["Promise"]
	Scope[1278][5] = r2["SymbolAsyncIterator"]
	Scope[1278][6] = r2["SymbolDispose"]
	Scope[1278][7] = Scope[1][369]()
	r2 = Scope[1][359]()
	Scope[1278][8] = r2["once"]
	Scope[1278][9] = Scope[1][372]()
	Scope[1278][10] = Scope[1][405]()
	r2 = Scope[1][357]()
	Scope[1278][11] = r2["aggregateTwoErrors"]
	r3 = r2["codes"]
	Scope[1278][12] = r3["ERR_INVALID_ARG_TYPE"]
	Scope[1278][13] = r3["ERR_INVALID_RETURN_VALUE"]
	Scope[1278][14] = r3["ERR_MISSING_ARGS"]
	Scope[1278][15] = r3["ERR_STREAM_DESTROYED"]
	Scope[1278][16] = r3["ERR_STREAM_PREMATURE_CLOSE"]
	Scope[1278][17] = r2["AbortError"]
	r2 = Scope[1][363]()
	Scope[1278][18] = r2["validateFunction"]
	Scope[1278][19] = r2["validateAbortSignal"]
	r2 = Scope[1][367]()
	Scope[1278][20] = r2["isIterable"]
	Scope[1278][21] = r2["isReadable"]
	Scope[1278][22] = r2["isReadableNodeStream"]
	Scope[1278][23] = r2["isNodeStream"]
	Scope[1278][24] = r2["isTransformStream"]
	Scope[1278][25] = r2["isWebStream"]
	Scope[1278][26] = r2["isReadableStream"]
	Scope[1278][27] = r2["isReadableFinished"]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1278][28] = ACCU
	Scope[1278][29] = undefined
	Scope[1278][30] = undefined
	Scope[1278][31] = undefined
	{"pipelineImpl": <uninitialized_value, "pipeline": <uninitialized_value}["pipelineImpl"] = Scope[1278][38]
	{"pipelineImpl": <uninitialized_value, "pipeline": <uninitialized_value}["pipeline"] = func_unknown_260492
	Scope[1][412] = {"pipelineImpl": <uninitialized_value, "pipeline": <uninitialized_value}
	return Scope[1][412]
}
function func_unknown_262955(a0, a1, a2, a3)
{
	r2 = Scope[1278]
	Scope[1279][2] = null
	Scope[1279][3] = null
	Scope[1279][4] = null
	Scope[1279][2] = a0
	Scope[1279][3] = a1
	Scope[1279][4] = a2
	r0 = a3["end"]
	r3 = Scope[1279]
	Scope[1280][2] = null
	Scope[1280][2] = false
	r6 = <undefined
	ACCU = Scope[1279][3]["on"](r6, func_unknown_262997)
	ACCU = Scope[1279][2]["pipe"](Scope[1279][3], {"end": <false})
	if (r0)
	{
		if (Scope[1278][27](Scope[1279][2]))
		{
			ACCU = Scope[1278][2]["nextTick"](func_unknown_263053)
		}
		else
		{
			r6 = "end"
			ACCU = Scope[1279][2]["once"](r6, func_unknown_263053)
		}
	}
	else
	{
		ACCU = Scope[1279][4]()
	}
	ACCU = Scope[1278][7](Scope[1279][2], {"readable": <true, "writable": <false}, func_unknown_263151)
	return Scope[1278][7](Scope[1279][3], {"readable": <false, "writable": <true}, Scope[1279][4])
}
function func_unknown_263151(a0)
{
	if (a0)
	r1 = a0["code"]
		&& (r1 === "ERR_STREAM_PREMATURE_CLOSE")
		&& (Scope[1279][2]["_readableState"])
		&& (Scope[1279][2]["_readableState"]["ended"])
		&& (!Scope[1279][2]["_readableState"]["errored"])
		&& (!Scope[1279][2]["_readableState"]["errorEmitted"])
	{
		r4 = "end"
		r2 = Scope[1279][2]["once"](r4, Scope[1279][4])
		r1 = r2["once"]
		r3 = "error"
		ACCU = r1(r3, Scope[1279][4])
	}
	else
	{
		ACCU = Scope[1279][4](a0)
	}
	return undefined
}
function func_unknown_263053()
{
	ACCU = Scope[1280][2]
	Scope[1280][2] = true
	ACCU = Scope[1279][3]["end"]()
	return undefined
}
function func_unknown_262997()
{
	if (!Scope[1280][2])
	{
		r1 = new Scope[1278][16](Scope[1279][4])
		ACCU = Scope[1279][4](r1)
	}
	return undefined
}
function func_unknown_260529(a0, a1, a2)
{
	r22 = Scope[1278]
	Scope[1281][2] = a1
	Scope[1281][3] = null
	Scope[1281][4] = null
	Scope[1281][5] = null
	Scope[1281][6] = null
	Scope[1281][7] = null
	Scope[1281][8] = null
	Scope[1281][9] = null
	Scope[1281][10] = func_unknown_260797
	Scope[1281][11] = func_unknown_260828
	r23 = a0["length"]
	if (r23 === 1)
	{
		r24 = a0[0]
		if (Scope[1278][3](r24))
		{
			a0 = a0[0]
		}
	}
	r23 = a0["length"]
	if (r23 < 2)
	{
		r24 = "streams"
		ACCU = Scope[1278][14]
		throw new Scope[1278][14](r24)
	}
	Scope[1281][3] = new Scope[1278][28](r0)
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
	Scope[1281][4] = []
	r25 = "options.signal"
	ACCU = Scope[1278][19](r1, r25)
	ACCU = Scope[1278][31]
	if (!Scope[1278][31])
	{
		r23 = Scope[1][359]()
		ACCU = r23["addAbortListener"]
	}
	Scope[1278][31] = ACCU
	Scope[1281][5] = undefined
	if (r1)
	{
		Scope[1281][5] = Scope[1278][31](r1, func_unknown_260696)
	}
	Scope[1281][6] = undefined
	Scope[1281][7] = undefined
	Scope[1281][8] = []
	Scope[1281][9] = 0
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
			r23 = Scope[1281]
			Scope[1282][2] = null
			Scope[1282][3] = null
			Scope[1282][2] = a0[r10]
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
			Scope[1282][3] = ACCU
			r13 = r10 === (a0["length"] - 1)
			if (Scope[None][23](Scope[1282][2]))
			{
				r24 = Scope[1282]
				Scope[1283][2] = null
				Scope[1283][2] = func_unknown_261202
				if (Scope[1282][3])
				{
					r27 = r11
					r28 = r12
					r25 = Scope[None][32](Scope[1282][2], r27, r28)
					r20 = r25["destroy"]
					r21 = r25["cleanup"]
					ACCU = Scope[1281][8][<invalid-map:68737570](r20)
					if (Scope[None][21](Scope[1282][2]))
					{
						if (r13)
						{
							ACCU = Scope[1281][4][<invalid-map:68737570](r21)
						}
					}
				}
				r27 = "error"
				ACCU = Scope[1282][2]["on"](r27, Scope[1283][2])
				if (Scope[None][21](Scope[1282][2]))
				{
					if (r13)
					{
						ACCU = Scope[1281][4][<invalid-map:68737570](func_unknown_261400)
					}
				}
				ACCU = Scope[1282]
			}
			if (r10 === 0)
			{
				if (typeof(Scope[1282][2]) == "function")
				{
					{"signal": <uninitialized_value}["signal"] = r0
					r3 = Scope[1282][2]({"signal": <uninitialized_value})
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
					if (Scope[None][20](Scope[1282][2]))
						|| (Scope[None][22](Scope[1282][2]))
						|| (Scope[None][24](Scope[1282][2]))
					{
						r3 = Scope[1282][2]
					}
					else
					{
						r3 = Scope[None][10]["from"](Scope[1282][2])
					}
				}
			}
			else
			{
				if (typeof(Scope[1282][2]) == "function")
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
					r3 = Scope[1282][2](r3, {"signal": <uninitialized_value})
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
						r24 = Scope[1282]
						Scope[1284][2] = null
						if (!Scope[None][29])
						{
							Scope[None][29] = Scope[1][411]()
						}
						ACCU = Scope[None][29]
						Scope[1284][2] = new Scope[None][29]({"objectMode": <true})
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
							Scope[1281][9]++
							Scope[1281][9] = Scope[1281][9]
							r25 = r16[<invalid-map:6c6c6163]
							r26 = r16
							r27 = r3
							ACCU = r25(r27, func_unknown_261954, func_unknown_262016)
						}
						else
						{
							if (Scope[None][20](r3, true))
							{
								Scope[1281][9]++
								Scope[1281][9] = Scope[1281][9]
								{"end": <uninitialized_value}["end"] = Scope[1282][3]
								r26 = r3
								ACCU = Scope[None][36](r26, Scope[1284][2], Scope[1281][10], {"end": <uninitialized_value})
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
									Scope[1281][9]++
									Scope[1281][9] = Scope[1281][9]
									{"end": <uninitialized_value}["end"] = Scope[1282][3]
									r26 = r19
									ACCU = Scope[None][36](r26, Scope[1284][2], Scope[1281][10], {"end": <uninitialized_value})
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
						r25 = Scope[None][32](Scope[1284][2], false, true)
						r17 = r25["destroy"]
						r18 = r25["cleanup"]
						ACCU = Scope[1281][8][<invalid-map:68737570](r17)
						if (r13)
						{
							ACCU = Scope[1281][4][<invalid-map:68737570](r18)
						}
						ACCU = Scope[1282]
					}
				}
				else
				{
					if (Scope[None][23](Scope[1282][2]))
					{
						if (Scope[None][22](r3))
						{
							Scope[1281][9] = (Scope[1281][9] + 2)
							{"end": <uninitialized_value}["end"] = Scope[1282][3]
							r25 = r3
							r15 = Scope[None][39](r25, Scope[1282][2], Scope[1281][10], {"end": <uninitialized_value})
							if (Scope[None][21](Scope[1282][2]))
							{
								if (r13)
								{
									ACCU = Scope[1281][4][<invalid-map:68737570](r15)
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
								Scope[1281][9]++
								Scope[1281][9] = Scope[1281][9]
								{"end": <uninitialized_value}["end"] = Scope[1282][3]
								r25 = r14
								ACCU = Scope[None][36](r25, Scope[1282][2], Scope[1281][10], {"end": <uninitialized_value})
							}
							else
							{
								if (Scope[None][20](r3))
								{
									Scope[1281][9]++
									Scope[1281][9] = Scope[1281][9]
									{"end": <uninitialized_value}["end"] = Scope[1282][3]
									r25 = r3
									ACCU = Scope[None][36](r25, Scope[1282][2], Scope[1281][10], {"end": <uninitialized_value})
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
						r3 = Scope[1282][2]
					}
					else
					{
						if (Scope[None][25](Scope[1282][2]))
						{
							if (Scope[None][22](r3))
							{
								Scope[1281][9]++
								Scope[1281][9] = Scope[1281][9]
								r25 = Scope[None][34](r3)
								{"end": <uninitialized_value}["end"] = Scope[1282][3]
								ACCU = Scope[None][37](r25, Scope[1282][2], Scope[1281][10], {"end": <uninitialized_value})
							}
							else
							{
								if (Scope[None][26](r3))
									|| (Scope[None][20](r3))
								{
									Scope[1281][9]++
									Scope[1281][9] = Scope[1281][9]
									{"end": <uninitialized_value}["end"] = Scope[1282][3]
									r25 = r3
									ACCU = Scope[None][37](r25, Scope[1282][2], Scope[1281][10], {"end": <uninitialized_value})
								}
								else
								{
									if (Scope[None][24](r3))
									{
										Scope[1281][9]++
										Scope[1281][9] = Scope[1281][9]
										r25 = r3["readable"]
										{"end": <uninitialized_value}["end"] = Scope[1282][3]
										ACCU = Scope[None][37](r25, Scope[1282][2], Scope[1281][10], {"end": <uninitialized_value})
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
							r3 = Scope[1282][2]
						}
						else
						{
							r3 = Scope[None][10]["from"](Scope[1282][2])
						}
					}
				}
			}
			ACCU = Scope[1281]
			r8 = 0
			r6 = r10
			ACCU = r6
		}
		if (!r8 == 1) continue
		break
	}
	ACCU = !(Scope[1281][3]["signal"] == null)
	if (!(Scope[1281][3]["signal"] == null))
	{
		ACCU = Scope[1281][3]["signal"]["aborted"]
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
		ACCU = Scope[1278][2]["nextTick"](func_unknown_260696)
	}
	return r3
}
