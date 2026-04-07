function func_unknown_573586(a0)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = Scope[1][817]["has"](a0)
	}
	return ACCU
}
function func_unknown_573232(a0, a1)
{
	r0 = a0["gen"]
	r1 = a0["data"]
	{"gen": <uninitialized_value, "keyword": "false schema", "data": <uninitialized_value, "schema": <false, "schemaCode": <false, "schemaValue": <false, "params": {}, "it": <uninitialized_value}["gen"] = r0
	{"gen": <uninitialized_value, "keyword": "false schema", "data": <uninitialized_value, "schema": <false, "schemaCode": <false, "schemaValue": <false, "params": {}, "it": <uninitialized_value}["data"] = r1
	{"gen": <uninitialized_value, "keyword": "false schema", "data": <uninitialized_value, "schema": <false, "schemaCode": <false, "schemaValue": <false, "params": {}, "it": <uninitialized_value}["it"] = a0
	r6 = undefined
	r7 = a1
	ACCU = Scope[1][810][<undefined]({"gen": <uninitialized_value, "keyword": "false schema", "data": <uninitialized_value, "schema": <false, "schemaCode": <false, "schemaValue": <false, "params": {}, "it": <uninitialized_value}, Scope[1][813], r6, r7)
	return undefined
}
function func_unknown_573128(a0, a1)
{
	r0 = a0["gen"]
	r1 = a0["schema"]
	if (r1 === false)
	{
		r2 = r0["var"]
		ACCU = r2(a1, false)
		ACCU = Scope[1][814](a0)
	}
	else
	{
		r2 = r0["var"]
		ACCU = r2(a1, true)
	}
	return undefined
}
function func_unknown_572919(a0)
{
	r0 = a0["gen"]
	r1 = a0["schema"]
	r2 = a0["validateName"]
	if (r1 === false)
	{
		ACCU = Scope[1][814](a0, false)
	}
	else
	{
		if (typeof(r1) == "object")
		r3 = r1["$async"]
			&& (r3 === true)
		{
			r3 = r0["return"]
			ACCU = r3(Scope[1][812]["default"]["data"])
		}
		else
		{
			r3 = r0[<invalid-map:69737361]
			r5 = Scope[1][811]["_"](<TemplateObjectDescription, r2)
			ACCU = r3(r5, null)
			r3 = r0["return"]
			ACCU = r3(true)
		}
	}
	return undefined
}
function func_unknown_568959(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		r3 = r0["opts"]
		ACCU = r3["strictSchema"]
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	if (ACCU)
	{
		r3 = "strict mode:"
		r1 = (r3 + String(r1))
		if (r2 === true)
		{
			ACCU = Error
			throw new Error(r1)
		}
		r4 = r0[<undefined]
		r4 = r4["logger"]
		r3 = r4[<invalid-map:6e726177]
		ACCU = r3(r1)
	}
	return undefined
}
function func_unknown_568672(a0, a1, a2)
{
	if (a0 instanceof Scope[1][799]["Name"])
	{
		r0 = a1 === Scope[1][807]["Num"]
		ACCU = a2
		if (a2)
		{
			ACCU = r0
			if (r0)
			{
				ACCU = Scope[1][799]["_"](<TemplateObjectDescription, a0)
			}
			else
			{
				ACCU = Scope[1][799]["_"](<TemplateObjectDescription, a0)
			}
		}
		else
		{
			ACCU = r0
			if (r0)
			{
				ACCU = Scope[1][799]["_"](<TemplateObjectDescription, a0)
			}
			else
			{
				ACCU = Scope[1][799]["_"](<TemplateObjectDescription, a0)
			}
		}
		return ACCU
	}
	ACCU = a2
	if (a2)
	{
		r2 = Scope[1][799]["getProperty"](a0)
		r1 = r2["toString"]
		ACCU = r1()
	}
	else
	{
		r1 = "/"
		ACCU = (r1 + Scope[1][803](a0))
	}
	return ACCU
}
function func_unknown_568477(a0, a1)
{
	r0 = a0["scopeValue"]
	r2 = "func"
	{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = a1
	ACCU = Scope[1][806][a1["code"]]
	r1 = a0
	if (!Scope[1][806][a1["code"]])
	{
		r5 = a1["code"]
		r7 = a1["code"]
		ACCU = Scope[1][800]["_Code"]
		r6 = new Scope[1][800]["_Code"](r7)
		Scope[1][806][r5] = new Scope[1][800]["_Code"](r7)
		ACCU = r6
	}
	{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = ACCU
	return r0(r2, {"ref": <uninitialized_value, "code": <uninitialized_value})
}
function func_unknown_568348(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[1105][3] = a0
	Scope[1105][2] = a1
	r2 = Object["keys"](a2)
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_568379)
	return undefined
}
function func_unknown_568379(a0)
{
	r5 = Scope[1][799]["getProperty"](a0)
	r2 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[1105][2], r5)
	return Scope[1105][3][<invalid-map:69737361](r2, true)
}
function func_unknown_568202(a0, a1)
{
	if (a1 === true)
	{
		r1 = a0["var"]
		r3 = "props"
		return r1(r3, true)
	}
	r1 = a0["var"]
	r3 = "props"
	r4 = Scope[1][799]["_"](<TemplateObjectDescription)
	r0 = r1(r3, r4)
	if (!(a1 === undefined))
	{
		r2 = a0
		r3 = r0
		r4 = a1
		ACCU = Scope[1][805](r2, r3, r4)
	}
	return r0
}
function func_unknown_567162(a0)
{
	r0 = Scope[1]
	Scope[1106][2] = null
	Scope[1106][3] = null
	Scope[1106][4] = null
	Scope[1106][5] = null
	Scope[1106][2] = a0["mergeNames"]
	Scope[1106][3] = a0["mergeToName"]
	Scope[1106][4] = a0["mergeValues"]
	Scope[1106][5] = a0["resultToName"]
	return func_unknown_567228
}
function func_unknown_567228(a0, a1, a2, a3)
{
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = a1
	}
	else
	{
		ACCU = a2 instanceof Scope[1][799]["Name"]
		if (a2 instanceof Scope[1][799]["Name"])
		{
			if (a1 instanceof Scope[1][799]["Name"])
			{
				r2 = a0
				r3 = a1
				r4 = a2
				ACCU = Scope[1106][2](r2, r3, r4)
			}
			else
			{
				r2 = a0
				r3 = a1
				r4 = a2
				ACCU = Scope[1106][3](r2, r3, r4)
			}
			ACCU = a2
		}
		else
		{
			if (a1 instanceof Scope[1][799]["Name"])
			{
				r2 = a0
				r3 = a2
				r4 = a1
				ACCU = Scope[1106][3](r2, r3, r4)
				ACCU = a1
			}
			else
			{
				ACCU = Scope[1106][4](a1, a2)
			}
		}
	}
	r0 = ACCU
	if (a3 === Scope[1][799]["Name"])
	ACCU = r0 instanceof Scope[1][799]["Name"]
		&& (!r0 instanceof Scope[1][799]["Name"])
	{
		ACCU = Scope[1106][5](a0, r0)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_567078(a0, a1)
{
	r4 = Array
	r3 = Array[<invalid-map:72417369]
	if (Array[<invalid-map:72417369](a0))
	{
		r4 = GetIterator(a0)
		r3 = r4["next"]
		r5 = false
		ACCU = null
		r8 = null
		r9 = <context>
		try
		{
			while (true)
			{
				r5 = true
				r10 = r3()
				if (r10["done"]) break
				r10 = r10["value"]
				r5 = false
				r0 = r10
				r2 = r0
				ACCU = a1(r0)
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
		if (!r5)
		{
			r10 = <context>
			try
			{
				if (!r4["return"] == undefined)
				{
					r11 = r4["return"]
					ACCU = r11()
				}
				catch {}
			}
		}
		if (r6 === 0)
		{
			ACCU = r8
			throw r7
		}
	}
	else
	{
		ACCU = a1(a0)
	}
	return undefined
}
function func_unknown_566990(a0)
{
	r1 = a0[<invalid-map:6c706572]
	r3 = /~1/g
	r4 = "/"
	r1 = r1(r3, r4)
	r0 = r1[<invalid-map:6c706572]
	r2 = /~0/g
	r3 = "~"
	return r0(r2, r3)
}
function func_unknown_566877(a0)
{
	ACCU = typeof(a0) == "number"
	if (typeof(a0) == "number")
	{
		ACCU = String(a0)
	}
	else
	{
		r1 = a0[<invalid-map:6c706572]
		r3 = /~/g
		r4 = "~0"
		r1 = r1(r3, r4)
		r0 = r1[<invalid-map:6c706572]
		r2 = /\//g
		r3 = "~1"
		ACCU = r0(r2, r3)
	}
	return ACCU
}
function func_unknown_566808(a0)
{
	r1 = Scope[1][803](a0)
	return <invalid-map:6f636e65(r1)
}
function func_unknown_566737(a0)
{
	r1 = <invalid-map:6f636564(a0)
	return Scope[1][804](r1)
}
function func_unknown_566516(a0, a1, a2, a3)
{
	r0 = a0["topSchemaRef"]
	r1 = a0["schemaPath"]
	r2 = a1
	r3 = a2
	r4 = a3
	if (!r4)
	{
		if (typeof(r2) == "number")
			|| (typeof(r2) == "boolean")
		{
			return r2
		}
		if (typeof(r2) == "string")
		{
			return Scope[1][799]["_"](<TemplateObjectDescription, r2)
		}
	}
	r9 = Scope[1][799]["getProperty"](r3)
	r7 = r0
	r8 = r1
	return Scope[1][799]["_"](<TemplateObjectDescription, r7, r8, r9)
}
function func_unknown_566381(a0, a1)
{
	if (typeof(a0) == "boolean")
	{
		return !(a0)
	}
	if (!a0 == undefined)
	{
		r3 = Generator(ToObject(a0))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r0 = r3.next().value
			r2 = r3.next().value
			if (r2 === "$ref") continue
			r8 = a1[<invalid-map:6c6c61]
			//GetEnumeratedKeyedProperty
			if (!r2) continue
			return true
			ACCU = GeneratorStep(r7)
		}
	}
	return false
}
function func_unknown_566268(a0, a1)
{
	if (typeof(a0) == "boolean")
	{
		return !(a0)
	}
	if (!a0 == undefined)
	{
		r3 = Generator(ToObject(a0))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r0 = r3.next().value
			r2 = r3.next().value
			//GetEnumeratedKeyedProperty
			if (!r0) continue
			return true
			ACCU = GeneratorStep(r7)
		}
	}
	return false
}
function func_unknown_566068(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = r0["schema"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r3 = r0["opts"]
	r4 = r0[<undefined]
	if (!r3["strictSchema"])
		|| (typeof(r1) == "boolean")
	{
		return undefined
	}
	r8 = r4["RULES"]
	r5 = r8["keywords"]
	if (!r1 == undefined)
	{
		r8 = Generator(ToObject(r1))
		r12 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r8.next().value == undefined) continue
			r2 = r8.next().value
			r7 = r8.next().value
			//GetEnumeratedKeyedProperty
			if (r2) continue
			r15 = "unknown keyword: \""
			r15 = (r15 + String(r7))
			r15 = (r15 + "\"")
			ACCU = Scope[1][808](r0, r15)
			ACCU = GeneratorStep(r12)
		}
	}
	return undefined
}
function func_unknown_565935(a0, a1)
{
	ACCU = typeof(a1) == "boolean"
	if (typeof(a1) == "boolean")
	{
		ACCU = a1
	}
	else
	{
		r0 = Object["keys"](a1)
		r0 = r0["length"]
		ACCU = r0 === 0
		if (r0 === 0)
		{
			ACCU = true
		}
		else
		{
			ACCU = Scope[1][801](a0, a1)
			r2 = a0[<undefined]
			r2 = r2["RULES"]
			r2 = r2[<invalid-map:6c6c61]
			ACCU = !(Scope[1][802](a1, r2))
		}
	}
	return ACCU
}
function func_unknown_565862(a0)
{
	r0 = {}
	r5 = GetIterator(a0)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			r3 = r1
			ACCU = true
			r0[r1] = true
		}
		ACCU = -1
		r8 = -1
		r7 = -1
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return r0
}
function func_unknown_547566(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = Scope[1][780]
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	if (Scope[1][787](r2))
	{
		{"encoding": <uninitialized_value}["encoding"] = r2
		r14 = r0
		r15 = r1
		return Scope[1][792](r14, r15, {"encoding": <uninitialized_value})
	}
	r14 = Date
	r13 = Date[<invalid-map:776f6e]()
	ACCU = r2["timeout"]
	if (!r2["timeout"] == undefined)
	{
		ACCU = Scope[1][783]
	}
	if (!ACCU)
	{
		ACCU = -1
	}
	r3 = (r13 + ACCU)
	r4 = null
	r5 = null
	r6 = null
	ACCU = null
	r15 = null
	r16 = <context>
	try
	{
		r7 = Scope[1][776]["attempt"]["realpathSync"](r0)
		//ToBoolean
		r8 = Scope[1][776]["attempt"]["realpathSync"](r0)
		ACCU = r7
		if (!r7)
		{
			r0 = r0
			r18 = Scope[1][791]
			r19 = r0
			if (!r2["tmpCreate"])
			{
				r21 = r2["tmpPurge"]
				r21 = !(r21 === false)
				r17 = Scope[1][791]["get"](r19, Scope[1][791][<invalid-map:61657263], r21)
				r19 = GetIterator(r17)
				r18 = r19["next"]
				r20 = false
				ACCU = null
				r23 = null
				r24 = <context>
				try
				{
					if (!false)
					r20 = true
					r25 = r18()
					ACCU = r25["done"]
						&& (!r25["done"])
					{
						r25 = r25["value"]
						r20 = false
						ACCU = r25
					}
					else
					{
						r5 = undefined
						if (!r20)
						r20 = true
						r25 = r18()
							&& (!r25["done"])
						{
							r25 = r25["value"]
							r20 = false
							ACCU = r25
						}
						else
						{
							r4 = undefined
							r22 = -1
							r21 = -1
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
					r26 = <context>
					try
					{
						if (!r19["return"] == undefined)
						{
							r27 = r19["return"]
							ACCU = r27()
						}
						catch {}
						if (r21 === 0)
						{
							ACCU = r23
							r13 = 0
							r15 = null
							r14 = r22
						}
						else
						{
							if (Scope[1][784])
							{
								r18 = r2["chown"]
								r9 = Scope[1][788](r18)
								r18 = r2["mode"]
								r10 = Scope[1][788](r18)
								if (r8)
								{
									if (r9)
										|| (r10)
									{
										r17 = Scope[1][776]["attempt"]["statSync"]
										r12 = Scope[1][776]["attempt"]["statSync"](r0)
										if (Scope[1][776]["attempt"]["statSync"](r0))
										{
											r2 = { ...r2 }
											if (r9)
											{
												r18 = {"uid": <uninitialized_value, "gid": <uninitialized_value}
												{"uid": <uninitialized_value, "gid": <uninitialized_value}["uid"] = r12["uid"]
												{"uid": <uninitialized_value, "gid": <uninitialized_value}["gid"] = r12["gid"]
												r2["chown"] = {"uid": <uninitialized_value, "gid": <uninitialized_value}
												ACCU = {"uid": <uninitialized_value, "gid": <uninitialized_value}
												if (r10)
												{
													r18 = r12["mode"]
													r2["mode"] = r12["mode"]
													ACCU = r18
													if (!r8)
													{
														r11 = Scope[1][36]["dirname"](r0)
														{"mode": <uninitialized_value, "recursive": <true}["mode"] = Scope[1][779]
														ACCU = Scope[1][776]["attempt"]["mkdirSync"](r11, {"mode": <uninitialized_value, "recursive": <true})
														r17 = Scope[1][776]["retry"]["openSync"](r3)
														r19 = "w"
														r18 = r5
														if (!r2["mode"])
														{
															r6 = r17(r18, r19, Scope[1][778])
															if (r2["tmpCreated"])
															{
																r17 = r2["tmpCreated"]
																ACCU = r17(r5)
																r17 = Scope[1][787]
																if (Scope[1][787](r1))
																{
																	r17 = Scope[1][776]["retry"]["writeSync"](r3)
																	r19 = r1
																	r18 = r6
																	if (!r2["encoding"])
																	{
																		ACCU = r17(r18, r19, 0, Scope[1][777])
																	}
																	else
																	{
																		if (!Scope[1][788](r1))
																		{
																			r17 = Scope[1][776]["retry"]["writeSync"](r3)
																			r21 = r1["length"]
																			r18 = r6
																			r19 = r1
																			ACCU = r17(r18, r19, 0, r21, 0)
																			r17 = r2["fsync"]
																			if (!(r17 === false))
																			{
																				r17 = r2["fsyncWait"]
																				if (!r17 === false)
																				{
																					r17 = Scope[1][776]["retry"]["fsyncSync"](r3)
																					ACCU = r17(r6)
																				}
																				else
																				{
																					ACCU = Scope[1][776]["attempt"]["fsync"](r6)
																					r17 = Scope[1][776]["retry"]["closeSync"](r3)
																					ACCU = r17(r6)
																					r6 = null
																					if (r2["chown"])
																					{
																						r17 = r2["chown"]
																						r17 = r17["uid"]
																						if (!!(r17 === Scope[1][781]))
																						{
																							r17 = r2["chown"]
																							r17 = r17["gid"]
																							if (!(r17 === Scope[1][782]))
																							{
																								r20 = r2["chown"]
																								r20 = r20["uid"]
																								r21 = r2["chown"]
																								r21 = r21["gid"]
																								r19 = r5
																								ACCU = Scope[1][776]["attempt"]["chownSync"](r19, r20, r21)
																								if (r2["mode"])
																								{
																									r17 = r2["mode"]
																									if (!(r17 === Scope[1][778]))
																									{
																										r20 = r2["mode"]
																										ACCU = Scope[1][776]["attempt"]["chmodSync"](r5, r20)
																										r17 = <context>
																										try
																										{
																											r18 = Scope[1][776]["retry"]["renameSync"](r3)
																											ACCU = r18(r5, r0)
																										}
																										catch
																										{
																											r18 = ACCU
																											ACCU = null
																											r18 = Scope[1]
																											if (!Scope[1][786](Scope[1107][2]))
																												|| (!Scope[1107][2]["code"] === "ENAMETOOLONG")
																											{
																												throw Scope[1107][2]
																												r19 = Scope[1][776]["retry"]["renameSync"](r3)
																												r21 = Scope[1][791]["truncate"](r0)
																												ACCU = r19(r5, r21)
																												ACCU = Scope[1]
																											}
																											ACCU = r4()
																											r5 = null
																											r14 = -1
																											r13 = -1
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
		r14 = ACCU
		r13 = 0
		r15 = null
	}
	if (r6)
	{
		ACCU = Scope[1][776]["attempt"]["closeSync"](r6)
	}
	if (r5)
	{
		ACCU = Scope[1][791]["purge"](r5)
	}
	if (r13 === 0)
	{
		ACCU = r15
		throw r14
	}
	return undefined
}
function func_unknown_542336(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r2 = ACCU
	ACCU = r2["suffix"]
	if (r2["suffix"] == undefined)
	{
		ACCU = "nodejs"
	}
	r1 = ACCU
	if (!typeof(r0) == "string")
	{
		r3 = "Expected a string, got"
		r3 = (r3 + typeof(r0))
		ACCU = TypeError
		throw new TypeError(r3)
	}
	if (r1)
	{
		r3 = "-"
		r2 = r0
		r0 = (r0 + (r3 + String(r1)))
	}
	ACCU = Scope[1][35]["platform"] === "darwin"
	if (Scope[1][35]["platform"] === "darwin")
	{
		ACCU = Scope[1][768](r0)
	}
	else
	{
		ACCU = Scope[1][35]["platform"] === "win32"
		if (Scope[1][35]["platform"] === "win32")
		{
			ACCU = Scope[1][769](r0)
		}
		else
		{
			ACCU = Scope[1][770](r0)
		}
	}
	return ACCU
}
function func_unknown_541384(a0, a1)
{
	if (!Scope[1][755](a0))
		|| (!typeof(a1) == "string")
	{
		return false
	}
	r0 = Scope[1][758](a1)
	r4 = r0["length"]
	if (r4 === 0)
	{
		return false
	}
	r5 = GetIterator(r0)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			r3 = r1
			ACCU = Scope[1][755](a0)
			if (Scope[1][755](a0))
			{
				if (r3 in a0)
				{
					if (!Scope[1][759](a0, r3)) continue
					r8 = false
					r7 = 1
					break
					a0 = a0[r3]
				}
				r8 = -1
				r7 = -1
			}
		}
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	return true
}
function func_unknown_541198(a0, a1)
{
	if (!Scope[1][755](a0))
		|| (!typeof(a1) == "string")
	{
		return false
	}
	r0 = Scope[1][758](a1)
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		ACCU = Scope[1][760](a0, r2)
		if (r1 === (r0["length"] - 1))
		{
			delete a0[r2]
			return true
		}
		a0 = a0[r2]
		if (Scope[1][755](a0)) continue
		return false
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_540988(a0, a1, a2)
{
	if (!Scope[1][755](a0))
		|| (!typeof(a1) == "string")
	{
		return a0
	}
	r0 = a0
	r1 = Scope[1][758](a1)
	r2 = 0
	while (true)
	{
		if (!r2 < r1["length"]) break
		r3 = r1[r2]
		ACCU = Scope[1][760](a0, r3)
		if (r2 === (r1["length"] - 1))
		{
			a0[r3] = a2
			ACCU = a2
		}
		else
		{
			r5 = a0[r3]
			if (!Scope[1][755](r5))
			{
				r4 = a0
				r5 = r3
				if (typeof(r1[(r2 + 1)]) == "number")
				{
					ACCU = []
				}
				else
				{
				}
				r6 = {}
				r4[r5] = {}
				ACCU = r6
			}
		}
		a0 = a0[r3]
		r2++
		r2 = r2
	}
	return r0
}
function func_unknown_540725(a0, a1, a2)
{
	if (!Scope[1][755](a0))
		|| (!typeof(a1) == "string")
	{
		ACCU = a2
		if (a2 == undefined)
		{
			ACCU = a0
		}
		else
		{
			ACCU = a2
		}
		return ACCU
	}
	r0 = Scope[1][758](a1)
	r3 = r0["length"]
	if (r3 === 0)
	{
		return a2
	}
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		if (Scope[1][759](a0, r2))
		{
			ACCU = r1 === (r0["length"] - 1)
			if (r1 === (r0["length"] - 1))
			{
				ACCU = undefined
			}
			else
			{
				ACCU = null
			}
			a0 = ACCU
		}
		else
		{
			a0 = a0[r2]
		}
		if (!a0 == null) continue
		if (r1 === (r0["length"] - 1)) continue
		return a2
		break
		r1++
		r1 = r1
	}
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = a2
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_540654(a0, a1)
{
	if (Scope[1][759](a0, a1))
	{
		r1 = "Cannot use string index"
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_540517(a0, a1)
{
	if (!typeof(a1) == "number")
	{
		if (Array[<invalid-map:72417369](a0))
		{
			r0 = Number[<invalid-map:73726170](a1, 10)
			ACCU = Number[<invalid-map:6e497369](r0)
			if (Number[<invalid-map:6e497369](r0))
			{
				r1 = a0[r0]
				ACCU = r1 === a0[a1]
			}
			return ACCU
		}
	}
	return false
}
function func_unknown_539346(a0)
{
	r0 = []
	r1 = ""
	r2 = "start"
	r3 = false
	r8 = GetIterator(a0)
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
			r14 = r7()
			if (r14["done"]) break
			r14 = r14["value"]
			r9 = false
			r4 = r14
			r6 = r4
			CASE_1 = r14 === "."
			CASE_2 = r14 === "["
			ACCU = r14 === "]"
			CASE_3 = r14 === "]"
			switch ()
			case r14 === "\\":
			{
				if (r2 === "index")
				{
					r15 = "Invalid character in an index"
					ACCU = Error
					throw new Error(r15)
					if (r2 === "indexEnd")
					{
						r15 = "Invalid character after an index"
						ACCU = Error
						throw new Error(r15)
						if (r3)
						{
							r14 = r1
							r1 = (r1 + r6)
							r2 = "property"
							r3 = !(r3)
							continue
						}
						case CASE_1:
						{
							if (r2 === "index")
							{
								r15 = "Invalid character in an index"
								ACCU = Error
								throw new Error(r15)
								if (r2 === "indexEnd")
								{
									r2 = "property"
									continue
									if (r3)
									{
										r3 = false
										r14 = r1
										r1 = (r1 + r6)
										continue
										if (Scope[1][756]["has"](r1))
										{
											r11 = []
											r10 = 1
											break
											r14 = r0[<invalid-map:68737570]
											ACCU = r14(r1)
											r1 = ""
											r2 = "property"
											continue
										}
										case CASE_2:
										{
											if (r2 === "index")
											{
												r15 = "Invalid character in an index"
												ACCU = Error
												throw new Error(r15)
												if (r2 === "indexEnd")
												{
													r2 = "index"
													continue
													if (false)
													{
														r14 = r1
														r1 = (r1 + r6)
														continue
														if (r2 === "property")
														{
															if (Scope[1][756]["has"](r1))
															{
																r11 = []
																r10 = 1
																break
																r14 = r0[<invalid-map:68737570]
																ACCU = r14(r1)
																r1 = ""
																r2 = "index"
																continue
															}
															case CASE_3:
															{
																if (r2 === "index")
																{
																	r14 = r0[<invalid-map:68737570]
																	r16 = Number[<invalid-map:73726170](r1, 10)
																	ACCU = r14(r16)
																	r1 = ""
																	r2 = "indexEnd"
																	continue
																	if (r2 === "indexEnd")
																	{
																		r15 = "Invalid character after an index"
																		ACCU = Error
																		throw new Error(r15)
																	}
																	default:
																	{}
																	if (r2 === "index")
																	{
																		if (!Scope[1][757]["has"](r6))
																		{
																			r15 = "Invalid character in an index"
																			ACCU = Error
																			throw new Error(r15)
																			if (r2 === "indexEnd")
																			{
																				r15 = "Invalid character after an index"
																				ACCU = Error
																				throw new Error(r15)
																				if (r2 === "start")
																				{
																					r2 = "property"
																					if (!false) continue
																					r3 = false
																					r14 = r1
																					r1 = (r1 + "\\")
																					r14 = r1
																					r1 = (r1 + r6)
																				}
																				r11 = -1
																				r10 = -1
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
						}
					}
				}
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
				ACCU = r15()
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
		return r11
	}
	if (r3)
	{
		r7 = r1
		r1 = (r1 + "\\")
	}
	r7 = r2
	CASE_1 = r7 === "index"
	CASE_2 = r7 === "start"
	switch ()
	case r2 === "property":
	{
		if (Scope[1][756]["has"](r1))
		{
			return []
		}
		r7 = r0[<invalid-map:68737570]
		ACCU = r7(r1)
		break
	}
	case CASE_1:
	{
		r8 = "Index was not closed"
		ACCU = Error
		throw new Error(r8)
	}
	case CASE_2:
	{
		r7 = r0[<invalid-map:68737570]
		r9 = ""
		ACCU = r7(r9)
	}
	default:
	{}
	return r0
}
function func_unknown_536988(a0, a1)
{
	r1 = Scope[1][746](a1)
	if (!Scope[1][746](a1))
	{
		{"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value}["deviceId"] = a0
		{"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value}["message"] = a1
		ACCU = Scope[1][747]["addLog"]({"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value})
		return a1
	}
	r2 = r1["type"]
	r3 = r1["command"]
	{"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["deviceId"] = a0
	{"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["message"] = a1
	{"type": <uninitialized_value, "command": <uninitialized_value}["type"] = r2
	{"type": <uninitialized_value, "command": <uninitialized_value}["command"] = r3
	{"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["metadata"] = {"type": <uninitialized_value, "command": <uninitialized_value}
	ACCU = Scope[1][747]["addLog"]({"direction": "receive", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value})
	ACCU = Scope[1][751][r2] == null
	if (Scope[1][751][r2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1][751][r2][r3]
	}
	r4 = ACCU
	if (ACCU)
	{
		ACCU = r4(a0, a1)
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_536809(a0, a1)
{
	r0 = a1["security"]
	ACCU = a1["security"] == null
	if (a1["security"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["result"]
	}
	r1 = ACCU
	if (r1 === "SUCCESS")
	{
		r4 = a1["security"]
		r4 = r4["printer_cert"]
		ACCU = process["report"]["CM"]["adc"](a0, r4)
	}
	return a1
}
function func_unknown_536452(a0, a1)
{
	r1 = Scope[1][746](a1)
	if (!Scope[1][746](a1))
	{
		return a1
	}
	r2 = r1["type"]
	r3 = r1["command"]
	ACCU = Scope[1][749][r2] == null
	if (Scope[1][749][r2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1][749][r2][r3]
	}
	r4 = ACCU
	if (ACCU)
	{
		r6 = r4(a0, a1)
		{"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["deviceId"] = a0
		{"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["message"] = r6
		{"type": <uninitialized_value, "command": <uninitialized_value}["type"] = r2
		{"type": <uninitialized_value, "command": <uninitialized_value}["command"] = r3
		{"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["metadata"] = {"type": <uninitialized_value, "command": <uninitialized_value}
		ACCU = Scope[1][747]["addLog"]({"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value})
		return r4(a0, a1)
	}
	if (r2 === <undefined)
	{
		r5 = Scope[1][748](a0, a1)
		{"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["deviceId"] = a0
		{"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["message"] = r5
		{"type": <uninitialized_value, "command": <uninitialized_value}["type"] = r2
		{"type": <uninitialized_value, "command": <uninitialized_value}["command"] = r3
		{"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value}["metadata"] = {"type": <uninitialized_value, "command": <uninitialized_value}
		ACCU = Scope[1][747]["addLog"]({"direction": "send", "deviceId": <uninitialized_value, "message": <uninitialized_value, "metadata": <uninitialized_value})
		return Scope[1][748](a0, a1)
	}
	return a1
}
function func_unknown_536158(a0, a1)
{
	return process["report"]["CM"]["sm"](a0, a1)
}
function func_unknown_536051(a0, a1)
{
	r0 = a1[<undefined]
	r4 = a1[<undefined]
	r4 = r4["param"]
	r0["param_enc"] = process["report"]["CM"]["dpe"](a0, r4)
	return process["report"]["CM"]["sm"](a0, a1)
}
function func_unknown_535948(a0, a1)
{
	r0 = a1[<undefined]
	r4 = a1[<undefined]
	r4 = r4["url"]
	r0["url_enc"] = process["report"]["CM"]["dpe"](a0, r4)
	return process["report"]["CM"]["sm"](a0, a1)
}
function func_unknown_535840(a0, a1)
{
	r0 = a1["security"]
	r0["app_cert"] = process["report"]["CM"]["gc"]()
	r0 = a1["security"]
	r0["crl"] = process["report"]["CM"]["gfc"]()
	return a1
}
function func_unknown_534875(a0)
{
	r6 = Object["keys"](a0)
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r0 = r11
			r2 = r0
			if (!typeof(a0[r0]) == "object") continue
			r12 = a0[r2]
			r12 = r12["sequence_id"]
			r3 = Number(r12)
			if (!Number(r12)) continue
			{"type": <uninitialized_value, "command": <uninitialized_value, "sequenceId": <uninitialized_value}["type"] = r2
			r12 = a0[r2]
			{"type": <uninitialized_value, "command": <uninitialized_value, "sequenceId": <uninitialized_value}["command"] = r12["command"]
			{"type": <uninitialized_value, "command": <uninitialized_value, "sequenceId": <uninitialized_value}["sequenceId"] = r3
			ACCU = 1
			r8 = {"type": <uninitialized_value, "command": <uninitialized_value, "sequenceId": <uninitialized_value}
			r7 = 1
			break
		}
		ACCU = -1
		r8 = -1
		r7 = -1
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	return undefined
}
