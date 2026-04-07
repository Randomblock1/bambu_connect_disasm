function func_unknown_1176803()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[752][3](Scope[751][2])
		r2 = r3[Symbol[<invalid-map:6e797361]]()
		ACCU = Scope[754][2]
		Scope[754][2] = r2
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
async function* func_unknown_1176316()
{
	r4 = <closure>
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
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
				r10 = GetIterator(Scope[753][2])
				r9 = r10["next"]
				r11 = false
				ACCU = null
				r14 = null
				r15 = <context>
				try
				{
					while (true)
					{
						r11 = true
						r16 = r9()
						if (r16["done"]) break
						r16 = r16["value"]
						r11 = false
						r1 = r16
						r3 = r1
						ACCU = r16["stream"]
						if (r16["stream"])
						{
							r20 = r3["stream"]
							r21 = r20()
							if (!r21[Symbol.asyncIterator] == undefined)
							{
								r22 = r21[Symbol.asyncIterator]
								r18 = r22()
								r20 = r18["next"]
								r19 = undefined
								r17 = 0
								while (true)
								{
									switch (r17)
									default:
									{
										ACCU = r20(r19)
										break
									}
									case (1):
									{
										if (!r18["return"] == undefined)
										{
											r21 = r18["return"]
											ACCU = r21(r19)
											break
											r21 = r0
											r22 = r19
											r21 = _AsyncGeneratorAwait(r21, r22)
											r22 = _GeneratorGetResumeMode(r0)
											if (!r22 === 0)
											{
												throw r21
												r12 = 1
												r13 = r21
												break
											}
											case (2):
											{
												if (!r18["throw"] == undefined)
												{
													r23 = r18["throw"]
													ACCU = r23(r19)
													break
													if (!r18["return"] == undefined)
													{
														r23 = r18["return"]
														r24 = r23()
														r23 = r0
														r23 = _AsyncGeneratorAwait(r23, r24)
														r24 = _GeneratorGetResumeMode(r0)
														if (!r24 === 0)
														{
															throw r23
															ACCU = r23
															r24 = ThrowThrowMethodMissing(r0)
															r23 = r0
															r23 = _AsyncGeneratorAwait(r23, r24)
															r24 = _GeneratorGetResumeMode(r0)
															if (!r24 === 0)
															{
																throw r23
																ACCU = r23
																r16 = r23
																if (r16["done"]) break
																r26 = r16["value"]
																r25 = r0
																r19 = _AsyncGeneratorResolve(r25, r26, false)
																r17 = _GeneratorGetResumeMode(r0)
																r18 = r16["value"]
																if (r17 === 1)
																{
																	r12 = 1
																	r13 = r18
																	break
																	ACCU = r18
																	continue
																	r16 = r0
																	r17 = r3
																	r16 = _AsyncGeneratorYieldWithAwait(r16, r17)
																	switch (_GeneratorGetResumeMode(r0))
																	default:
																	{
																		throw r16
																	}
																	case (2):
																	{
																		throw r16
																	}
																	case (1):
																	{
																		r12 = 1
																		r13 = r16
																		break
																	}
																	case (0):
																	{}
																	ACCU = r16
																	r13 = -1
																	r12 = -1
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
						r13 = ACCU
						r12 = 0
						r14 = null
					}
					if (!r11)
					{
						r16 = <context>
						try
						{
							if (!r10["return"] == undefined)
							{
								r17 = r10["return"]
								ACCU = r17()
							}
							catch {}
							switch (r12)
							default:
							{
								break
							}
							case (0):
							{
								ACCU = r14
								throw r13
							}
							case (1):
							{
								r4 = 1
								r5 = r13
								break
								r5 = undefined
								r4 = 1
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
			r9 = Scope[753]
			r10 = r0
			ACCU = _AsyncGeneratorReject(r10, Scope[756][2])
			r5 = Scope[753]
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
function func_unknown_1175787(a0)
{
	r0 = a0[<invalid-map:6c706572]
	r2 = /\r?\n|\r/g
	r3 = "\r\n"
	return r0(r2, r3)
}
function func_unknown_1175718(a0)
{
	r2 = a0[<invalid-map:6c706572]
	r4 = /\n/g
	r5 = "%0A"
	r2 = r2(r4, r5)
	r1 = r2[<invalid-map:6c706572]
	r3 = /\r/g
	r4 = "%0D"
	r1 = r1(r3, r4)
	r0 = r1[<invalid-map:6c706572]
	r2 = /\"/g
	r3 = "%22"
	return r0(r2, r3)
}
function func_unknown_1175096()
{
	return undefined
}
function func_unknown_1174990(a0)
{
	r2 = Scope[752]
	ACCU = a0
	Scope[757][2] = a0
	r3 = <closure>
	r4 = this
	r0 = a0
	r3 = <context>
	try
	{
		ACCU = typeof(Scope[752][4]) == "string"
		if (typeof(Scope[752][4]) == "string")
		{
			ACCU = Scope[745][21]["encode"](Scope[752][4])
		}
		else
		{
			ACCU = Scope[752][4]
		}
		r1 = ACCU
		if (r1["byteLength"])
		{
			ACCU = Scope[757][2]["enqueue"](r1)
		}
		ACCU = <undefined(func_unknown_1175080)
		r5 = undefined
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1175080()
{
	return Scope[745][6](Scope[757][2])
}
function func_unknown_1174644()
{
	return undefined
}
function func_unknown_1170919()
{
	r3 = Scope[1]
	Scope[758][2] = null
	Scope[758][3] = null
	Scope[758][4] = null
	Scope[758][5] = null
	Scope[758][6] = null
	Scope[758][7] = null
	Scope[758][8] = null
	Scope[758][9] = null
	Scope[758][10] = null
	Scope[758][11] = null
	Scope[758][12] = null
	Scope[758][13] = null
	Scope[758][14] = null
	Scope[758][15] = func_unknown_1171266
	Scope[758][16] = func_unknown_1172656
	Scope[758][17] = func_unknown_1173572
	Scope[758][18] = func_unknown_1173792
	Scope[758][19] = func_unknown_1173900
	Scope[758][20] = func_unknown_1174048
	if (Scope[1][1971])
	{
		return Scope[1][1970]
	}
	Scope[1][1971] = 1
	Scope[758][2] = Scope[1][1876]["isUSVString"]
	Scope[758][3] = Scope[1][1876]["bufferToLowerCasedHeaderName"]
	r4 = Scope[1][1960]()
	Scope[758][4] = r4["utf8DecodeBytes"]
	r4 = Scope[1][1954]()
	Scope[758][5] = r4["HTTP_TOKEN_CODEPOINTS"]
	Scope[758][6] = r4["isomorphicDecode"]
	r4 = Scope[1][1966]()
	Scope[758][7] = r4["isFileLike"]
	r4 = Scope[1][1969]()
	Scope[758][8] = r4["makeEntry"]
	Scope[758][9] = Scope[1][40]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined] == undefined)
	{
		ACCU = Scope[1][45][<undefined]
	}
	Scope[758][10] = ACCU
	r6 = "form-data; name=\""
	Scope[758][11] = Buffer["from"](r6)
	r6 = "; filename"
	Scope[758][12] = Buffer["from"](r6)
	r6 = "--"
	Scope[758][13] = Buffer["from"](r6)
	r6 = "--\r\n"
	Scope[758][14] = Buffer["from"](r6)
	{"multipartFormDataParser": <uninitialized_value, "validateBoundary": <uninitialized_value}["multipartFormDataParser"] = func_unknown_1171538
	{"multipartFormDataParser": <uninitialized_value, "validateBoundary": <uninitialized_value}["validateBoundary"] = func_unknown_1171349
	Scope[1][1970] = {"multipartFormDataParser": <uninitialized_value, "validateBoundary": <uninitialized_value}
	return Scope[1][1970]
}
function func_unknown_1174048(a0, a1, a2)
{
	r1 = a0["length"]
	if (r1 < a1["length"])
	{
		return false
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a1["length"]) break
		r1 = a1[r0]
		r3 = a2["position"]
		if (r1 === a0[(r3 + r0)]) continue
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1173900(a0, a1, a2, a3)
{
	r0 = 0
	r1 = (a0["length"] - 1)
	if (a1)
	{
		while (true)
		{
			if (!r0 < a0["length"]) break
			r3 = a0[r0]
			if (!a3(r3)) break
			r0++
			r0 = r0
		}
	}
	while (true)
	{
		if (!r1 > 0) break
		r3 = a0[r1]
		if (!a3(r3)) break
		r1--
		r1 = r1
	}
	if (r0 === 0)
	ACCU = r1 === (a0["length"] - 1)
		&& (r1 === (a0["length"] - 1))
	{
		ACCU = a0
	}
	else
	{
		r2 = a0[<invalid-map:61627573]
		r5 = (r1 + 1)
		ACCU = r2(r0, r5)
	}
	return ACCU
}
function func_unknown_1173792(a0, a1, a2)
{
	r0 = a2["position"]
	while (true)
	{
		if (!r0 < a1["length"]) break
		r2 = a1[r0]
		if (!a0(r2)) break
		r0++
		r0 = r0
	}
	r1 = a1[<invalid-map:61627573]
	r3 = a2["position"]
	a2["position"] = r0
	return r1(r3, r0)
}
function func_unknown_1173572(a0, a1)
{
	r2 = a0[(a1["position"] - 1)]
	r2 = r2 === 34
	ACCU = Scope[758][9](r2)
	r3 = a0
	r4 = a1
	r0 = Scope[758][18](func_unknown_1173610, r3, r4)
	r1 = a0[a1["position"]]
	ACCU = r1 === 34
	if (!r1 === 34)
	{
		ACCU = null
	}
	else
	{
		a1["position"]++
		a1["position"] = a1["position"]
		r5 = new <undefined(r0)
		r4 = r5["decode"]
		r4 = r4(r0)
		r3 = r4[<invalid-map:6c706572]
		r5 = /%0A/gi
		r6 = "\n"
		r3 = r3(r5, r6)
		r2 = r3[<invalid-map:6c706572]
		r4 = /%0D/gi
		r5 = "\r"
		r2 = r2(r4, r5)
		r1 = r2[<invalid-map:6c706572]
		r3 = /%22/g
		r4 = "\""
		ACCU = r1(r3, r4)
		r0 = r1(r3, r4)
	}
	return ACCU
}
function func_unknown_1173610(a0)
{
	ACCU = !(a0 === 10)
	if (!(a0 === 10))
	{
		ACCU = !(a0 === 13)
		if (!(a0 === 13))
		{
			ACCU = !(a0 === 34)
		}
	}
	return ACCU
}
function func_unknown_1172656(a0, a1)
{
	r0 = null
	r1 = null
	r2 = null
	r3 = null
	while (true)
	{
		r8 = a0[a1["position"]]
		if (r8 === 13)
		{
			r8 = a0[(a1["position"] + 1)]
			if (r8 === 10)
			{
				ACCU = r0
				if (r0 == null)
				{
					ACCU = "failure"
				}
				else
				{
					{"name": <uninitialized_value, "filename": <uninitialized_value, <undefined: <uninitialized_value, "encoding": <uninitialized_value}["name"] = r0
					{"name": <uninitialized_value, "filename": <uninitialized_value, <undefined: <uninitialized_value, "encoding": <uninitialized_value}["filename"] = r1
					{"name": <uninitialized_value, "filename": <uninitialized_value, <undefined: <uninitialized_value, "encoding": <uninitialized_value}[<undefined] = r2
					{"name": <uninitialized_value, "filename": <uninitialized_value, <undefined: <uninitialized_value, "encoding": <uninitialized_value}["encoding"] = r3
					ACCU = {"name": <uninitialized_value, "filename": <uninitialized_value, <undefined: <uninitialized_value, "encoding": <uninitialized_value}
				}
				return ACCU
			}
		}
		r10 = a0
		r11 = a1
		r4 = Scope[758][18](func_unknown_1172825, r10, r11)
		r9 = r4
		r4 = Scope[758][19](r9, true, true, func_unknown_1172871)
		r10 = r4["toString"]
		r10 = r10()
		if (!Scope[758][5][<invalid-map:74736574](r10))
		r8 = a0[a1["position"]]
			|| (!r8 === 58)
		{
			return "failure"
		}
		a1["position"]++
		a1["position"] = a1["position"]
		r10 = a0
		r11 = a1
		ACCU = Scope[758][18](func_unknown_1172969, r10, r11)
		r8 = Scope[758][3](r4)
		CASE_1 = r8 === "content-type"
		CASE_2 = r8 === "content-transfer-encoding"
		switch ()
		case r8 === "content-disposition":
		{
			r1 = null
			r0 = null
			r9 = a0
			r11 = a1
			if (!Scope[758][20](r9, Scope[758][11], r11))
			a1["position"] = (a1["position"] + 17)
			r0 = Scope[758][17](a0, a1)
				|| (Scope[758][17](a0, a1) == null)
			{
				return "failure"
			}
			r9 = a0
			r11 = a1
			if (Scope[758][20](r9, Scope[758][12], r11))
			{
				r8 = a1["position"]
				r7 = (r8 + Scope[758][12]["length"])
				r8 = a0[r7]
				if (r8 === 42)
				{
					a1["position"] = (a1["position"] + 1)
					r7 = (r7 + 1)
				}
				r8 = a0[r7]
				if (!r8 === 61)
				r8 = a0[(r7 + 1)]
					|| (!r8 === 34)
				a1["position"] = (a1["position"] + 12)
				r1 = Scope[758][17](a0, a1)
					|| (Scope[758][17](a0, a1) == null)
				{
					return "failure"
				}
			}
			break
		}
		case CASE_1:
		{
			r10 = a0
			r11 = a1
			r6 = Scope[758][18](func_unknown_1173281, r10, r11)
			r9 = r6
			r6 = Scope[758][19](r9, false, true, func_unknown_1173316)
			r2 = Scope[758][6](r6)
			break
		}
		case CASE_2:
		{
			r10 = a0
			r11 = a1
			r5 = Scope[758][18](func_unknown_1173388, r10, r11)
			r9 = r5
			r5 = Scope[758][19](r9, false, true, func_unknown_1173423)
			r3 = Scope[758][6](r5)
			break
		}
		default:
		{
			r10 = a0
			r11 = a1
			ACCU = Scope[758][18](func_unknown_1173464, r10, r11)
		}
		r8 = a0[a1["position"]]
		if (r8 === 13) continue
		r8 = a0[(a1["position"] + 1)]
		if (r8 === 10) continue
		return "failure"
		a1["position"] = (a1["position"] + 2)
	}
}
function func_unknown_1173464(a0)
{
	ACCU = !(a0 === 10)
	if (!(a0 === 10))
	{
		ACCU = !(a0 === 13)
	}
	return ACCU
}
function func_unknown_1173423(a0)
{
	ACCU = a0 === 9
	if (!a0 === 9)
	{
		ACCU = a0 === 32
	}
	return ACCU
}
function func_unknown_1173388(a0)
{
	ACCU = !(a0 === 10)
	if (!(a0 === 10))
	{
		ACCU = !(a0 === 13)
	}
	return ACCU
}
function func_unknown_1173316(a0)
{
	ACCU = a0 === 9
	if (!a0 === 9)
	{
		ACCU = a0 === 32
	}
	return ACCU
}
function func_unknown_1173281(a0)
{
	ACCU = !(a0 === 10)
	if (!(a0 === 10))
	{
		ACCU = !(a0 === 13)
	}
	return ACCU
}
function func_unknown_1172969(a0)
{
	ACCU = a0 === 32
	if (!a0 === 32)
	{
		ACCU = a0 === 9
	}
	return ACCU
}
function func_unknown_1172871(a0)
{
	ACCU = a0 === 9
	if (!a0 === 9)
	{
		ACCU = a0 === 32
	}
	return ACCU
}
function func_unknown_1172825(a0)
{
	ACCU = !(a0 === 10)
	if (!(a0 === 10))
	{
		ACCU = !(a0 === 13)
		if (!(a0 === 13))
		{
			ACCU = !(a0 === 58)
		}
	}
	return ACCU
}
function func_unknown_1171538(a0, a1)
{
	ACCU = !(a1 === "failure")
	if (!(a1 === "failure"))
	{
		r14 = a1["essence"]
		ACCU = r14 === "multipart/form-data"
	}
	r14 = ACCU
	ACCU = Scope[758][9](r14)
	r14 = a1["parameters"]
	r13 = r14["get"]
	r15 = "boundary"
	r0 = r13(r15)
	if (r13(r15) == undefined)
	{
		return "failure"
	}
	r15 = "--"
	r15 = (r15 + String(r0))
	r16 = "utf8"
	r1 = Buffer["from"](r15, r16)
	r2 = []
	r3 = {"position": 0}
	while (true)
	{
		r13 = a0[r3["position"]]
		if (!r13 === 13) break
		r13 = a0[(r3["position"] + 1)]
		if (!r13 === 10) break
		r3["position"] = (r3["position"] + 2)
	}
	r4 = a0["length"]
	while (true)
	{
		r13 = a0[(r4 - 1)]
		if (!r13 === 10) break
		r13 = a0[(r4 - 2)]
		if (!r13 === 13) break
		r4 = (r4 - 2)
	}
	if (!(r4 === a0["length"]))
	{
		r13 = a0[<invalid-map:61627573]
		a0 = r13(0, r4)
	}
	while (true)
	{
		r14 = a0[<invalid-map:61627573]
		r16 = r3["position"]
		r17 = r3["position"]
		r17 = (r17 + r1["length"])
		r14 = r14(r16, r17)
		r13 = r14["equals"]
		if (r13(r1))
		{
			r14 = r3["position"]
			r3["position"] = (r14 + r1["length"])
		}
		else
		{
			return "failure"
		}
		r13 = r3["position"]
		if (r13 === (a0["length"] - 2))
		r14 = a0
		r16 = r3
			&& (Scope[758][20](r14, Scope[758][13], r16))
		r13 = r3["position"]
			|| (r13 === (a0["length"] - 4))
		r14 = a0
		r16 = r3
			&& (Scope[758][20](r14, Scope[758][14], r16))
		{
			return r2
		}
		r13 = a0[r3["position"]]
		if (!r13 === 13)
		r13 = a0[(r3["position"] + 1)]
			|| (!r13 === 10)
		{
			return "failure"
		}
		r3["position"] = (r3["position"] + 2)
		r5 = Scope[758][16](a0, r3)
		if (r5 === "failure")
		{
			return "failure"
		}
		r6 = r5["name"]
		r7 = r5["filename"]
		r8 = r5[<undefined]
		r9 = r5["encoding"]
		r3["position"] = (r3["position"] + 2)
		r10 = undefined
		r13 = a0[<invalid-map:65646e69]
		r15 = r1[<invalid-map:61627573]
		r15 = r15(2)
		r16 = r3["position"]
		r12 = r13(r15, r16)
		if (r12 === -1)
		{
			return "failure"
		}
		r13 = a0[<invalid-map:61627573]
		r15 = r3["position"]
		r16 = (r12 - 4)
		r10 = r13(r15, r16)
		r14 = r3["position"]
		r3["position"] = (r14 + r10["length"])
		if (r9 === "base64")
		{
			r15 = r10["toString"]
			r15 = r15()
			r16 = "base64"
			r10 = Buffer["from"](r15, r16)
		}
		r13 = a0[r3["position"]]
		if (!r13 === 13)
		r13 = a0[(r3["position"] + 1)]
			|| (!r13 === 10)
		{
			return "failure"
		}
		r3["position"] = (r3["position"] + 2)
		r11 = undefined
		if (!r7 == null)
		{
			if (!r8 == undefined)
			{
				r8 = "text/plain"
			}
			if (!Scope[758][15](r8))
			{
				r8 = ""
			}
			[0][0] = r10
			{"type": <uninitialized_value}["type"] = r8
			ACCU = Scope[758][10]
			r15 = r7
			r11 = new Scope[758][10]([0], r15, {"type": <uninitialized_value})
		}
		else
		{
			r14 = Buffer["from"](r10)
			r11 = Scope[758][4](r14)
		}
		r14 = Scope[758][2](r6)
		ACCU = Scope[758][9](r14)
		ACCU = typeof(r11) == "string"
		if (typeof(r11) == "string")
		{
			ACCU = Scope[758][2](r11)
		}
		if (!ACCU)
		{
			ACCU = Scope[758][7](r11)
		}
		r14 = ACCU
		ACCU = Scope[758][9](r14)
		r13 = r2[<invalid-map:68737570]
		r16 = r6
		r17 = r11
		r18 = r7
		r15 = Scope[758][8](r16, r17, r18)
		ACCU = r13(r15)
	}
}
function func_unknown_1171349(a0)
{
	r0 = a0["length"]
	if (r0 < 27)
		|| (r0 > 70)
	{
		return false
	}
	r1 = 0
	while (true)
	{
		if (!r1 < r0) break
		r3 = a0[<invalid-map:72616863]
		r2 = r3(r1)
		if (r2 >= 48)
		{
			if (r2 <= 57) continue
		}
		if (r2 >= 65)
		{
			if (r2 <= 90) continue
		}
		if (r2 >= 97)
		{
			if (r2 <= 122) continue
		}
		if (r2 === 39) continue
		if (r2 === 45) continue
		if (r2 === 95) continue
		return false
		r1++
		r1 = r1
	}
	return true
}
function func_unknown_1171266(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r1 = a0[<invalid-map:72616863]
		if (!(r1(r0) & -128)) continue
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1167984()
{
	r3 = Scope[1]
	Scope[759][2] = null
	Scope[759][3] = null
	Scope[759][4] = null
	Scope[759][5] = null
	Scope[759][6] = null
	Scope[759][7] = null
	Scope[759][8] = null
	Scope[759][9] = null
	Scope[759][10] = func_unknown_1170604
	if (Scope[1][1968])
	{
		return Scope[1][1967]
	}
	Scope[1][1968] = 1
	r4 = Scope[1][1960]()
	Scope[759][2] = r4["isBlobLike"]
	r0 = r4["iteratorMixin"]
	r4 = Scope[1][1963]()
	Scope[759][3] = r4["kState"]
	r4 = Scope[1][1966]()
	Scope[759][4] = r4["FileLike"]
	Scope[759][5] = r4["isFileLike"]
	r4 = Scope[1][1957]()
	Scope[759][6] = r4["webidl"]
	Scope[759][7] = Scope[1][45][<undefined]
	Scope[759][8] = Scope[1][37]
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined] == undefined)
	{
		ACCU = Scope[759][7]
	}
	Scope[759][9] = ACCU
	r4 = Scope[759]
	Scope[760][2] = null
	r6 = <ClassBoilerplate
	r15 = ToName(Scope[759][8]["inspect"]["custom"])
	ACCU = DefineClass(r6, func_unknown_1168196, null, func_unknown_1168369, func_unknown_1168829, func_unknown_1168995, func_unknown_1169200, func_unknown_1169381, func_unknown_1169551, r15, func_unknown_1170131)
	Scope[760][2] = func_unknown_1168196
	r5 = <undefined
	r8 = "name"
	r9 = "value"
	ACCU = r0(r5, Scope[759], Scope[759][3], r8, r9)
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}[<invalid-map:656c6564] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}["get"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}["getAll"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}["has"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}["set"] = Scope[1][1876]["kEnumerableProperty"]
	r8 = ToName(Symbol[<invalid-map:74536f74])
	{<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value}[r8] = {"value": <undefined, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](Scope[759]["prototype"], {<undefined: <uninitialized_value, <invalid-map:656c6564: <uninitialized_value, "get": <uninitialized_value, "getAll": <uninitialized_value, "has": <uninitialized_value, "set": <uninitialized_value})
	{<undefined: <uninitialized_value, "makeEntry": <uninitialized_value}[<undefined] = Scope[759]
	{<undefined: <uninitialized_value, "makeEntry": <uninitialized_value}["makeEntry"] = Scope[759][10]
	Scope[1][1967] = {<undefined: <uninitialized_value, "makeEntry": <uninitialized_value}
	return Scope[1][1967]
}
function func_unknown_1170131(a0, a1)
{
	r3 = this[Scope[759][3]]
	r2 = r3[<invalid-map:75646572]
	r0 = r2(func_unknown_1170160, {})
	if (!a1["depth"] == undefined)
	{
		a1["depth"] = a0
		ACCU = a0
	}
	if (!a1["colors"] == undefined)
	{
		a1["colors"] = true
		ACCU = true
	}
	r1 = Scope[759][8]["formatWithOptions"](a1, r0)
	r2 = "FormData"
	r3 = r1[<invalid-map:63696c73]
	r5 = r1[<invalid-map:65646e69]
	r7 = "]"
	r5 = (r5(r7) + 2)
	return (r2 + String(r3(r5)))
}
function func_unknown_1170160(a0, a1)
{
	if (a0[a1["name"]])
	{
		r2 = a0[a1["name"]]
		if (Array[<invalid-map:72417369](r2))
		{
			r1 = a0[a1["name"]]
			r0 = r1[<invalid-map:68737570]
			r2 = a1["value"]
			ACCU = r0(r2)
		}
		else
		{
			r1 = a1["name"]
			[0, 0][0] = a0[a1["name"]]
			[0, 0][1] = a1["value"]
			a0[r1] = [0, 0]
			ACCU = [0, 0]
		}
	}
	else
	{
		r1 = a1["name"]
		r2 = a1["value"]
		a0[r1] = a1["value"]
		ACCU = r2
	}
	return a0
}
function func_unknown_1169551(a0, a1, a2)
{
	r6 = Scope[760]
	r2 = unmapped(a0)
	Scope[761][2] = null
	Scope[761][2] = a0
	r0 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a2
	}
	r1 = ACCU
	ACCU = Scope[759][6]["brandCheck"](this, Scope[760][2])
	r3 = "FormData.set"
	r9 = r2
	r11 = r3
	ACCU = Scope[759][6]["argumentLengthCheck"](r9, 2, r11)
	r7 = r2["length"]
	if (r7 === 3)
	{
		if (!Scope[759][2](r0))
		{
			r8 = "Failed to execute 'set' on 'FormData': parameter 2 is not of type 'Blob'"
			ACCU = TypeError
			throw new TypeError(r8)
		}
	}
	r11 = "name"
	r10 = r3
	Scope[761][2] = Scope[759][6]["converters"]["USVString"](Scope[761][2], r10, r11)
	ACCU = Scope[759][2](r0)
	if (Scope[759][2](r0))
	{
		r11 = "name"
		r9 = r0
		r10 = r3
		ACCU = Scope[759][6]["converters"][<undefined](r9, r10, r11, {"strict": <false})
	}
	else
	{
		r11 = "name"
		r9 = r0
		r10 = r3
		ACCU = Scope[759][6]["converters"]["USVString"](r9, r10, r11)
	}
	r0 = ACCU
	r7 = r2["length"]
	ACCU = r7 === 3
	if (r7 === 3)
	{
		r11 = "name"
		r9 = r1
		r10 = r3
		ACCU = Scope[759][6]["converters"]["USVString"](r9, r10, r11)
	}
	else
	{
		ACCU = undefined
	}
	r1 = ACCU
	r9 = r0
	r10 = r1
	r4 = Scope[759][10](Scope[761][2], r9, r10)
	r8 = this[Scope[759][3]]
	r7 = r8[<invalid-map:646e6966]
	r9 = func_unknown_1169997
	r5 = r7(func_unknown_1169997)
	if (!r5 === -1)
	{
		r12 = this[Scope[759][3]]
		r11 = r12[<invalid-map:63696c73]
		r9 = Array.from(r11(0, r5))
		r10 = r9["length"]
		r9[r10] = r4
		r10++
		r10 = r10
		r13 = this[Scope[759][3]]
		r12 = r13[<invalid-map:63696c73]
		r14 = (r5 + 1)
		r12 = r12(r14)
		r11 = r12[<invalid-map:746c6966]
		r13 = r11(func_unknown_1170081)
		r12 = GetIterator(r13)
		r11 = r12["next"]
		r7 = this
		while (true)
		{
			r13 = r11()
			if (r13["done"]) break
			r9[r10] = r13["value"]
			r10++
			r10 = r10
		}
		r7[Scope[759][3]] = r9
		ACCU = r9
	}
	else
	{
		r8 = this[Scope[759][3]]
		r7 = r8[<invalid-map:68737570]
		ACCU = r7(r4)
	}
	return undefined
}
function func_unknown_1170081(a0)
{
	r0 = a0["name"]
	return !(r0 === Scope[761][2])
}
function func_unknown_1169997(a0)
{
	r0 = a0["name"]
	return r0 === Scope[761][2]
}
function func_unknown_1169381(a0)
{
	r2 = Scope[760]
	Scope[762][2] = a0
	r1 = unmapped(a0)
	ACCU = Scope[759][6]["brandCheck"](this, Scope[760][2])
	r0 = "FormData.has"
	r5 = r1
	r7 = r0
	ACCU = Scope[759][6]["argumentLengthCheck"](r5, 1, r7)
	r7 = "name"
	r6 = r0
	Scope[762][2] = Scope[759][6]["converters"]["USVString"](Scope[762][2], r6, r7)
	r4 = this[Scope[759][3]]
	r3 = r4[<invalid-map:646e6966]
	r3 = r3(func_unknown_1169528)
	return !(r3 === -1)
}
function func_unknown_1169528(a0)
{
	r0 = a0["name"]
	return r0 === Scope[762][2]
}
function func_unknown_1169200(a0)
{
	r2 = Scope[760]
	Scope[763][2] = a0
	r1 = unmapped(a0)
	ACCU = Scope[759][6]["brandCheck"](this, Scope[760][2])
	r0 = "FormData.getAll"
	r5 = r1
	r7 = r0
	ACCU = Scope[759][6]["argumentLengthCheck"](r5, 1, r7)
	r7 = "name"
	r6 = r0
	Scope[763][2] = Scope[759][6]["converters"]["USVString"](Scope[763][2], r6, r7)
	r5 = this[Scope[759][3]]
	r4 = r5[<invalid-map:746c6966]
	r4 = r4(func_unknown_1169347)
	r3 = r4[<invalid-map:70616d]
	return r3(func_unknown_1169366)
}
function func_unknown_1169366(a0)
{
	return a0["value"]
}
function func_unknown_1169347(a0)
{
	r0 = a0["name"]
	return r0 === Scope[763][2]
}
function func_unknown_1168995(a0)
{
	r3 = Scope[760]
	Scope[764][2] = a0
	r2 = unmapped(a0)
	ACCU = Scope[759][6]["brandCheck"](this, Scope[760][2])
	r0 = "FormData.get"
	r6 = r2
	r8 = r0
	ACCU = Scope[759][6]["argumentLengthCheck"](r6, 1, r8)
	r8 = "name"
	r7 = r0
	Scope[764][2] = Scope[759][6]["converters"]["USVString"](Scope[764][2], r7, r8)
	r5 = this[Scope[759][3]]
	r4 = r5[<invalid-map:646e6966]
	r1 = r4(func_unknown_1169143)
	ACCU = r1 === -1
	if (r1 === -1)
	{
		ACCU = null
	}
	else
	{
		r4 = this[Scope[759][3]]
		r4 = r4[r1]
		ACCU = r4["value"]
	}
	return ACCU
}
function func_unknown_1169143(a0)
{
	r0 = a0["name"]
	return r0 === Scope[764][2]
}
function func_unknown_1168829(a0)
{
	r2 = Scope[760]
	Scope[765][2] = a0
	r1 = unmapped(a0)
	ACCU = Scope[759][6]["brandCheck"](this, Scope[760][2])
	r0 = "FormData.delete"
	r5 = r1
	r7 = r0
	ACCU = Scope[759][6]["argumentLengthCheck"](r5, 1, r7)
	r7 = "name"
	r6 = r0
	Scope[765][2] = Scope[759][6]["converters"]["USVString"](Scope[765][2], r6, r7)
	r6 = this[Scope[759][3]]
	r5 = r6[<invalid-map:746c6966]
	this[Scope[759][3]] = r5(func_unknown_1168977)
	return undefined
}
function func_unknown_1168977(a0)
{
	r0 = a0["name"]
	return !(r0 === Scope[765][2])
}
function func_unknown_1168369(a0, a1, a2)
{
	r3 = unmapped(a0)
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = Scope[759][6]["brandCheck"](this, Scope[760][2])
	r4 = "FormData.append"
	r8 = r3
	r10 = r4
	ACCU = Scope[759][6]["argumentLengthCheck"](r8, 2, r10)
	r6 = r3["length"]
	if (r6 === 3)
	{
		if (!Scope[759][2](r1))
		{
			r7 = "Failed to execute 'append' on 'FormData': parameter 2 is not of type 'Blob'"
			ACCU = TypeError
			throw new TypeError(r7)
		}
	}
	r10 = "name"
	r8 = r0
	r9 = r4
	r0 = Scope[759][6]["converters"]["USVString"](r8, r9, r10)
	ACCU = Scope[759][2](r1)
	if (Scope[759][2](r1))
	{
		r10 = "value"
		r8 = r1
		r9 = r4
		ACCU = Scope[759][6]["converters"][<undefined](r8, r9, r10, {"strict": <false})
	}
	else
	{
		r10 = "value"
		r8 = r1
		r9 = r4
		ACCU = Scope[759][6]["converters"]["USVString"](r8, r9, r10)
	}
	r1 = ACCU
	r6 = r3["length"]
	ACCU = r6 === 3
	if (r6 === 3)
	{
		r10 = "filename"
		r8 = r2
		r9 = r4
		ACCU = Scope[759][6]["converters"]["USVString"](r8, r9, r10)
	}
	else
	{
		ACCU = undefined
	}
	r2 = ACCU
	r7 = r0
	r8 = r1
	r9 = r2
	r5 = Scope[759][10](r7, r8, r9)
	r7 = this[Scope[759][3]]
	r6 = r7[<invalid-map:68737570]
	ACCU = r6(r5)
	return undefined
}
function func_unknown_1168196(a0)
{
	ACCU = Scope[759][6]["util"]["markAsUncloneable"](this)
	if (!a0 == undefined)
	{
		throw Scope[759][6]["errors"]["conversionFailed"]({"prefix": "FormData constructor", "argument": "Argument 1", "types": ["undefined"]})
	}
	this[Scope[759][3]] = []
	return undefined
}
function func_unknown_1170604(a0, a1, a2)
{
	if (!typeof(a1) == "string")
	{
		if (!Scope[759][5](a1))
		{
			ACCU = a1 instanceof <undefined
			if (a1 instanceof <undefined)
			{
				[0][0] = a1
				r3 = "blob"
				{"type": <uninitialized_value}["type"] = a1["type"]
				ACCU = Scope[759][9]
				ACCU = new Scope[759][9]([0], r3, {"type": <uninitialized_value})
			}
			else
			{
				r3 = "blob"
				{"type": <uninitialized_value}["type"] = a1["type"]
				ACCU = Scope[759][4]
				r2 = a1
				ACCU = new Scope[759][4](r2, r3, {"type": <uninitialized_value})
			}
			a1 = ACCU
		}
		if (!a2 == undefined)
		{
			{"type": <uninitialized_value, <undefined: <uninitialized_value}["type"] = a1["type"]
			{"type": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = a1[<undefined]
			ACCU = a1 instanceof Scope[759][7]
			if (a1 instanceof Scope[759][7])
			{
				[0][0] = a1
				ACCU = Scope[759][9]
				r3 = a2
				ACCU = new Scope[759][9]([0], r3, {"type": <uninitialized_value, <undefined: <uninitialized_value})
			}
			else
			{
				ACCU = Scope[759][4]
				r2 = a1
				r3 = a2
				ACCU = new Scope[759][4](r2, r3, {"type": <uninitialized_value, <undefined: <uninitialized_value})
			}
			a1 = ACCU
		}
	}
	{"name": <uninitialized_value, "value": <uninitialized_value}["name"] = a0
	{"name": <uninitialized_value, "value": <uninitialized_value}["value"] = a1
	return {"name": <uninitialized_value, "value": <uninitialized_value}
}
function func_unknown_1166968()
{
	r3 = Scope[1]
	Scope[766][2] = null
	Scope[766][3] = null
	Scope[766][4] = null
	if (Scope[1][1965])
	{
		return Scope[1][1964]
	}
	Scope[1][1965] = 1
	Scope[766][2] = Scope[1][45][<undefined]
	r4 = Scope[1][1963]()
	Scope[766][3] = r4["kState"]
	r4 = Scope[1][1957]()
	Scope[766][4] = r4["webidl"]
	r4 = Scope[766]
	Scope[767][2] = null
	r6 = <ClassBoilerplate
	r17 = ToName(Symbol[<invalid-map:74536f74])
	ACCU = DefineClass(r6, func_unknown_1167067, null, func_unknown_1167182, func_unknown_1167258, func_unknown_1167333, func_unknown_1167401, func_unknown_1167472, func_unknown_1167533, func_unknown_1167594, func_unknown_1167654, r17, func_unknown_1167729)
	Scope[767][2] = func_unknown_1167067
	Scope[766][4]["converters"][<undefined] = Scope[766][4]["interfaceConverter"](Scope[1][45][<undefined])
	{"FileLike": <uninitialized_value, "isFileLike": <uninitialized_value}["FileLike"] = Scope[766]
	{"FileLike": <uninitialized_value, "isFileLike": <uninitialized_value}["isFileLike"] = func_unknown_1167798
	Scope[1][1964] = {"FileLike": <uninitialized_value, "isFileLike": <uninitialized_value}
	return Scope[1][1964]
}
function func_unknown_1167729()
{
	return <undefined
}
function func_unknown_1167654()
{
	ACCU = Scope[766][4]["brandCheck"](this, Scope[767][2])
	r0 = this[Scope[766][3]]
	return r0[<undefined]
}
function func_unknown_1167594()
{
	ACCU = Scope[766][4]["brandCheck"](this, Scope[767][2])
	r0 = this[Scope[766][3]]
	return r0["name"]
}
function func_unknown_1167533()
{
	ACCU = Scope[766][4]["brandCheck"](this, Scope[767][2])
	r0 = this[Scope[766][3]]
	r0 = r0["blobLike"]
	return r0["type"]
}
function func_unknown_1167472()
{
	ACCU = Scope[766][4]["brandCheck"](this, Scope[767][2])
	r0 = this[Scope[766][3]]
	r0 = r0["blobLike"]
	return r0["size"]
}
function func_unknown_1167401()
{
	r1 = ...
	r0 = ...
	ACCU = Scope[766][4]["brandCheck"](this, Scope[767][2])
	r3 = this[Scope[766][3]]
	r3 = r3["blobLike"]
	r2 = r3["text"]
	r4 = r1
	return r2.call(r3, ...r4)
}
