function func_unknown_715102(a0)
{
	return <invalid-map:4e4f534a[<invalid-map:73726170](a0)
}
function func_unknown_714702(a0, a1)
{
	ACCU = Set
	r0 = new Set(["undefined", "symbol", "function"])
	r1 = typeof(a1)
	r2 = r0["has"]
	if (r2(r1))
	{
		r3 = "Setting a value of type `"
		r3 = (r3 + String(r1))
		r3 = (r3 + "` for key `")
		r3 = (r3 + String(a0))
		r3 = (r3 + "` is not allowed as it's not supported by JSON")
		ACCU = TypeError
		throw new TypeError(r3)
	}
	return undefined
}
function func_unknown_714688(a0)
{
	return !(a0 == null)
}
function func_unknown_714661()
{
	return Object[<invalid-map:61657263](null)
}
function func_unknown_714582(a0, a1)
{
	r1 = a1["toString"]
	r1 = r1(16)
	r0 = r1[<invalid-map:53646170]
	r3 = "0"
	return r0(2, r3)
}
function func_unknown_712576(a0, a1, a2)
{
	if (!a0)
	{
		return a1
	}
	r2 = a0["semver"]
	r3 = a1["semver"]
	r4 = a2
	r0 = Scope[1][1188](r2, r3, r4)
	ACCU = r0 < 0
	if (r0 < 0)
	{
		ACCU = a0
	}
	else
	{
		if (r0 > 0)
		r1 = a1["operator"]
			|| (r1 === "<")
		r1 = a0["operator"]
		ACCU = r1 === "<="
			&& (r1 === "<=")
		{
			ACCU = a1
		}
		else
		{
			ACCU = a0
		}
	}
	return ACCU
}
function func_unknown_712457(a0, a1, a2)
{
	if (!a0)
	{
		return a1
	}
	r2 = a0["semver"]
	r3 = a1["semver"]
	r4 = a2
	r0 = Scope[1][1188](r2, r3, r4)
	ACCU = r0 > 0
	if (r0 > 0)
	{
		ACCU = a0
	}
	else
	{
		if (r0 < 0)
		r1 = a1["operator"]
			|| (r1 === "")
		r1 = a0["operator"]
		ACCU = r1 === ">="
			&& (r1 === ">=")
		{
			ACCU = a1
		}
		else
		{
			ACCU = a0
		}
	}
	return ACCU
}
function func_unknown_710843(a0, a1, a2)
{
	if (a0 === a1)
	{
		return true
	}
	r22 = a0["length"]
	if (r22 === 1)
	{
		r22 = a0[0]
		r22 = r22["semver"]
		if (r22 === Scope[1][1186])
		{
			r22 = a1["length"]
			if (r22 === 1)
			{
				r22 = a1[0]
				r22 = r22["semver"]
				if (r22 === Scope[1][1186])
				{
					return true
				}
			}
			if (a2["includePrerelease"])
			{
				a0 = Scope[1][1189]
			}
			else
			{
				a0 = Scope[1][1190]
			}
		}
	}
	r22 = a1["length"]
	if (r22 === 1)
	{
		r22 = a1[0]
		r22 = r22["semver"]
		if (r22 === Scope[1][1186])
		{
			if (a2["includePrerelease"])
			{
				return true
			}
			a1 = Scope[1][1190]
		}
	}
	r0 = new Set(r0)
	r1 = undefined
	r2 = undefined
	r23 = GetIterator(a0)
	r22 = r23["next"]
	r24 = false
	ACCU = null
	r27 = null
	r28 = <context>
	try
	{
		while (true)
		{
			r24 = true
			r29 = r22()
			if (r29["done"]) break
			r29 = r29["value"]
			r24 = false
			r10 = r29
			r21 = r10
			r29 = r29["operator"]
			if (r29 === "")
			r29 = r21["operator"]
			ACCU = r29 === ">="
				|| (r29 === ">=")
			{
				r30 = r1
				r31 = r21
				r32 = a2
				r1 = Scope[1][1192](r30, r31, r32)
				continue
				r29 = r21["operator"]
				if (r29 === "<")
				r29 = r21["operator"]
					|| (r29 === "<=")
				{
					r30 = r2
					r31 = r21
					r32 = a2
					r2 = Scope[1][1193](r30, r31, r32)
					continue
					r29 = r0["add"]
					r31 = r21["semver"]
					ACCU = r29(r31)
				}
				r26 = -1
				r25 = -1
			}
		}
	}
	catch
	{
		r26 = ACCU
		r25 = 0
		r27 = null
	}
	if (!r24)
	{
		r29 = <context>
		try
		{
			if (!r23["return"] == undefined)
			{
				r30 = r23["return"]
				ACCU = r30()
			}
			catch {}
		}
	}
	if (r25 === 0)
	{
		ACCU = r27
		throw r26
	}
	r22 = r0["size"]
	if (r22 > 1)
	{
		return null
	}
	r3 = undefined
	if (r1)
	{
		if (r2)
		{
			r23 = r1["semver"]
			r24 = r2["semver"]
			r25 = a2
			r3 = Scope[1][1188](r23, r24, r25)
			if (r3 > 0)
			{
				return null
			}
			if (r3 === 0)
			{
				r22 = r1["operator"]
				if (!r22 === ">=")
				r22 = r2["operator"]
					|| (!r22 === "<=")
				{
					return null
				}
			}
		}
	}
	r23 = GetIterator(r0)
	r22 = r23["next"]
	r24 = false
	ACCU = null
	r27 = null
	r28 = <context>
	try
	{
		r24 = true
		r29 = r22()
		ACCU = r29["done"]
		if (!r29["done"])
		{
			r29 = r29["value"]
			r24 = false
			r12 = r29
			r17 = r12
			if (r1)
			r31 = String(r1)
			r30 = r17
			r32 = a2
				&& (!Scope[1][1187](r30, r31, r32))
				|| (r2)
			r29 = Scope[1][1187]
			r31 = String(r2)
			r30 = r17
			r32 = a2
				&& (!Scope[1][1187](r30, r31, r32))
			{
				r26 = null
				r25 = 1
			}
			else
			{
				r30 = GetIterator(a1)
				r29 = r30["next"]
				r31 = false
				ACCU = null
				r34 = null
				r35 = <context>
				try
				{
					while (true)
					{
						r31 = true
						r36 = r29()
						if (r36["done"]) break
						r36 = r36["value"]
						r31 = false
						r11 = r36
						r19 = r11
						r38 = String(r11)
						r37 = r17
						r39 = a2
						if (Scope[1][1187](r37, r38, r39)) continue
						r33 = false
						r32 = 1
						break
						ACCU = -1
						r33 = -1
						r32 = -1
					}
					catch
					{
						r33 = ACCU
						r32 = 0
						r34 = null
					}
					if (!r31)
					{
						r36 = <context>
						try
						{
							if (!r30["return"] == undefined)
							{
								r37 = r30["return"]
								ACCU = r37()
							}
							catch {}
							switch (r32)
							default:
							{
								break
							}
							case (0):
							{
								ACCU = r34
								r25 = 0
								r27 = null
								r26 = r33
								break
							}
							case (1):
							{
								r25 = 1
								r26 = r33
							}
							default:
							{
								break
								r26 = true
								r25 = 1
							}
							else
							{
								r26 = -1
								r25 = -1
							}
						}
					}
				}
			}
		}
	}
	catch
	{
		r26 = ACCU
		r25 = 0
		r27 = null
	}
	if (!r24)
	{
		r29 = <context>
		try
		{
			if (!r23["return"] == undefined)
			{
				r30 = r23["return"]
				ACCU = r30()
			}
			catch {}
		}
	}
	switch (r25)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r27
		throw r26
	}
	case (1):
	{
		return r26
	}
	r4 = undefined
	r5 = undefined
	r6 = undefined
	r7 = undefined
	if (r2)
		&& (!a2["includePrerelease"])
	r22 = r2["semver"]
	r22 = r22["prerelease"]
	ACCU = r22["length"]
		&& (r22["length"])
	{
		ACCU = r2["semver"]
	}
	else
	{
		ACCU = false
	}
	r8 = ACCU
	if (r1)
		&& (!a2["includePrerelease"])
	r22 = r1["semver"]
	r22 = r22["prerelease"]
	ACCU = r22["length"]
		&& (r22["length"])
	{
		ACCU = r1["semver"]
	}
	else
	{
		ACCU = false
	}
	r9 = ACCU
	if (r8)
	{
		r22 = r8["prerelease"]
		r22 = r22["length"]
		if (r22 === 1)
		{
			r22 = r2["operator"]
			if (r22 === "<")
			{
				r22 = r8["prerelease"]
				r22 = r22[0]
				if (r22 === 0)
				{
					r8 = false
				}
			}
		}
	}
	r23 = GetIterator(a1)
	r22 = r23["next"]
	r24 = false
	ACCU = null
	r27 = null
	r28 = <context>
	try
	{
		while (true)
		{
			r24 = true
			r29 = r22()
			if (r29["done"]) break
			r29 = r29["value"]
			r24 = false
			r13 = r29
			r15 = r13
			ACCU = r7
			if (!r7)
			{
				r29 = r15["operator"]
				if (!r29 === "")
				{
					r29 = r15["operator"]
					r7 = r29 === ">="
					if (!r6)
					{
						r29 = r15["operator"]
						if (!r29 === "<")
						{
							r29 = r15["operator"]
							r6 = r29 === "<="
							if (r1)
							{
								if (r9)
								{
									r29 = r15["semver"]
									if (r29["prerelease"])
									{
										r29 = r15["semver"]
										r29 = r29["prerelease"]
										if (r29["length"])
										{
											r29 = r15["semver"]
											r29 = r29["major"]
											if (r29 === r9["major"])
											{
												r29 = r15["semver"]
												r29 = r29["minor"]
												if (r29 === r9["minor"])
												{
													r29 = r15["semver"]
													r29 = r29["patch"]
													if (r29 === r9["patch"])
													{
														r9 = false
														r29 = r15["operator"]
														if (r29 === "")
														r29 = r15["operator"]
															|| (r29 === ">=")
														{
															r30 = r1
															r31 = r15
															r32 = a2
															r4 = Scope[1][1192](r30, r31, r32)
															if (r4 === r15)
															{
																if (!r4 === r1)
																{
																	r26 = false
																	r25 = 1
																	break
																}
																else
																{
																	r29 = r1["operator"]
																	if (r29 === ">=")
																	{
																		r30 = r1["semver"]
																		r31 = String(r15)
																		r32 = a2
																		if (!Scope[1][1187](r30, r31, r32))
																		{
																			r26 = false
																			r25 = 1
																			break
																			if (r2)
																			{
																				if (r8)
																				{
																					r29 = r15["semver"]
																					if (r29["prerelease"])
																					{
																						r29 = r15["semver"]
																						r29 = r29["prerelease"]
																						if (r29["length"])
																						{
																							r29 = r15["semver"]
																							r29 = r29["major"]
																							if (r29 === r8["major"])
																							{
																								r29 = r15["semver"]
																								r29 = r29["minor"]
																								if (r29 === r8["minor"])
																								{
																									r29 = r15["semver"]
																									r29 = r29["patch"]
																									if (r29 === r8["patch"])
																									{
																										r8 = false
																										r29 = r15["operator"]
																										if (r29 === "<")
																										r29 = r15["operator"]
																											|| (r29 === "<=")
																										{
																											r30 = r2
																											r31 = r15
																											r32 = a2
																											r5 = Scope[1][1193](r30, r31, r32)
																											if (r5 === r15)
																											{
																												if (!r5 === r2)
																												{
																													r26 = false
																													r25 = 1
																													break
																												}
																												else
																												{
																													r29 = r2["operator"]
																													if (r29 === "<=")
																													{
																														r30 = r2["semver"]
																														r31 = String(r15)
																														r32 = a2
																														if (!Scope[1][1187](r30, r31, r32))
																														{
																															r26 = false
																															r25 = 1
																															break
																															if (r15["operator"]) continue
																															if (!r2)
																															{
																																if (!r1) continue
																																if (r3 === 0) continue
																																r26 = false
																																r25 = 1
																																break
																															}
																															r26 = -1
																															r25 = -1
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
				}
			}
		}
	}
	catch
	{
		r26 = ACCU
		r25 = 0
		r27 = null
	}
	if (!r24)
	{
		r29 = <context>
		try
		{
			if (!r23["return"] == undefined)
			{
				r30 = r23["return"]
				ACCU = r30()
			}
			catch {}
		}
	}
	switch (r25)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r27
		throw r26
	}
	case (1):
	{
		return r26
	}
	ACCU = r1
	if (r1)
	{
		ACCU = r6
		if (r6)
		{
			if (!(r2))
			{
				ACCU = !(r3 === 0)
			}
		}
	}
	if (!ACCU)
	{
		ACCU = r2
		if (r2)
		{
			ACCU = r7
			if (r7)
			{
				if (!(r1))
				{
					ACCU = !(r3 === 0)
				}
			}
		}
		if (!ACCU)
		{
			if (!r9)
			{
				ACCU = r8
			}
		}
	}
	return !(ACCU)
}
function func_unknown_710606(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	if (r0 === r1)
	{
		return true
	}
	ACCU = Scope[1][1185]
	r12 = r0
	r13 = r2
	r0 = new Scope[1][1185](r12, r13)
	ACCU = Scope[1][1185]
	r12 = r1
	r13 = r2
	r1 = new Scope[1][1185](r12, r13)
	r5 = false
	r13 = r0["set"]
	r12 = GetIterator(r13)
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
			r18 = r11()
			if (r18["done"]) break
			r18 = r18["value"]
			r13 = false
			r4 = r18
			r7 = r4
			r20 = r1["set"]
			r19 = GetIterator(r20)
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
					r25 = r18()
					if (r25["done"]) break
					r25 = r25["value"]
					r20 = false
					r3 = r25
					r9 = r3
					r26 = r7
					r27 = r3
					r28 = r2
					r10 = Scope[1][1191](r26, r27, r28)
					ACCU = r5
					if (!r5)
					{
						r5 = !(r10 === null)
						if (!r10) continue
						r22 = 1
						r21 = 1
						break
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
							ACCU = r26()
						}
						catch {}
						switch (r21)
						default:
						{
							break
						}
						case (0):
						{
							ACCU = r23
							r14 = 0
							r16 = null
							r15 = r22
							break
						}
						case (1):
						{}
						continue
						if (!r5) continue
						r15 = false
						r14 = 1
						break
					}
					r15 = -1
					r14 = -1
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
				ACCU = r19()
			}
			catch {}
		}
	}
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
		return r15
	}
	return true
}
function func_unknown_710158(a0, a1, a2)
{
	r15 = Scope[1]
	Scope[209][2] = a2
	r0 = []
	r1 = null
	r2 = null
	r16 = a0[<invalid-map:74726f73]
	r3 = r16(func_unknown_710212)
	r17 = GetIterator(r3)
	r16 = r17["next"]
	r18 = false
	ACCU = null
	r21 = null
	r22 = <context>
	try
	{
		while (true)
		{
			r18 = true
			r23 = r16()
			if (r23["done"]) break
			r23 = r23["value"]
			r18 = false
			r7 = r23
			r14 = r7
			r24 = r7
			r25 = a1
			ACCU = Scope[None][1183](r24, r25, Scope[209][2])
			if (Scope[None][1183](r24, r25, Scope[209][2]))
			{
				r2 = r14
				if (!r1)
				{
					r1 = r14
					ACCU = r1
					continue
					if (!r2) continue
					r23 = r0[<invalid-map:68737570]
					[0, 0][0] = r1
					[0, 0][1] = r2
					ACCU = r23([0, 0])
					r2 = null
					r1 = null
				}
				r20 = -1
				r19 = -1
			}
		}
	}
	catch
	{
		r20 = ACCU
		r19 = 0
		r21 = null
	}
	if (!r18)
	{
		r23 = <context>
		try
		{
			if (!r17["return"] == undefined)
			{
				r24 = r17["return"]
				ACCU = r24()
			}
			catch {}
		}
	}
	if (r19 === 0)
	{
		ACCU = r21
		throw r20
	}
	if (r1)
	{
		r16 = r0[<invalid-map:68737570]
		[0, null][0] = r1
		ACCU = r16([0, null])
	}
	r4 = []
	r17 = GetIterator(r0)
	r16 = r17["next"]
	r18 = false
	ACCU = null
	r21 = null
	r22 = <context>
	try
	{
		while (true)
		{
			r18 = true
			r23 = r16()
			if (r23["done"]) break
			r23 = r23["value"]
			r18 = false
			r8 = r23
			r25 = GetIterator(r8)
			r24 = r25["next"]
			r26 = false
			ACCU = null
			r29 = null
			r30 = <context>
			try
			{
				if (!false)
				r26 = true
				r31 = r24()
				ACCU = r31["done"]
					&& (!r31["done"])
				{
					r31 = r31["value"]
					r26 = false
					ACCU = r31
				}
				else
				{
					r11 = undefined
					if (!r26)
					r26 = true
					r31 = r24()
						&& (!r31["done"])
					{
						r31 = r31["value"]
						r26 = false
						ACCU = r31
					}
					else
					{
						r12 = undefined
						r28 = -1
						r27 = -1
					}
				}
			}
			catch
			{
				r28 = ACCU
				r27 = 0
				r29 = null
			}
			ACCU = r26
			if (!r26)
			{
				r32 = <context>
				try
				{
					if (!r25["return"] == undefined)
					{
						r33 = r25["return"]
						ACCU = r33()
					}
					catch {}
					if (r27 === 0)
					{
						ACCU = r29
						r19 = 0
						r21 = null
						r20 = r28
						break
						if (r11 === r12)
						{
							r23 = r4[<invalid-map:68737570]
							ACCU = r23(r11)
							continue
							if (!r12)
							{
								if (r11 === r3[0])
								{
									r23 = r4[<invalid-map:68737570]
									r25 = "*"
									ACCU = r23(r25)
									continue
									if (r12)
									{
										if (r11 === r3[0])
										{
											r23 = r4[<invalid-map:68737570]
											r25 = "<="
											r25 = (r25 + String(r12))
											ACCU = r23(r25)
										}
										else
										{
											r23 = r4[<invalid-map:68737570]
											r25 = String(r11)
											r25 = (r25 + " -")
											r25 = (r25 + String(r12))
											ACCU = r23(r25)
											continue
											r23 = r4[<invalid-map:68737570]
											r25 = ">="
											r25 = (r25 + String(r11))
											ACCU = r23(r25)
										}
										r20 = -1
										r19 = -1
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
		r20 = ACCU
		r19 = 0
		r21 = null
	}
	if (!r18)
	{
		r23 = <context>
		try
		{
			if (!r17["return"] == undefined)
			{
				r24 = r17["return"]
				ACCU = r24()
			}
			catch {}
		}
	}
	if (r19 === 0)
	{
		ACCU = r21
		throw r20
	}
	r16 = r4[<invalid-map:6e696f6a]
	r18 = " ||"
	r5 = r16(r18)
	ACCU = typeof(a1["raw"]) == "string"
	if (typeof(a1["raw"]) == "string")
	{
		ACCU = a1["raw"]
	}
	else
	{
		ACCU = String(a1)
	}
	r6 = ACCU
	r16 = r5["length"]
	ACCU = r16 < r6["length"]
	if (r16 < r6["length"])
	{
		ACCU = r5
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_710212(a0, a1)
{
	r1 = a0
	r2 = a1
	return Scope[1][1184](r1, r2, Scope[209][2])
}
function func_unknown_710066(a0, a1, a2)
{
	ACCU = Scope[1][1182]
	r1 = a0
	r2 = a2
	a0 = new Scope[1][1182](r1, r2)
	ACCU = Scope[1][1182]
	r1 = a1
	r2 = a2
	a1 = new Scope[1][1182](r1, r2)
	r0 = a0["intersects"]
	return r0(a1, a2)
}
function func_unknown_710016(a0, a1, a2)
{
	r3 = "<"
	r1 = a0
	r2 = a1
	r4 = a2
	return Scope[1][1181](r1, r2, r3, r4)
}
function func_unknown_709968(a0, a1, a2)
{
	r3 = ""
	r1 = a0
	r2 = a1
	r4 = a2
	return Scope[1][1180](r1, r2, r3, r4)
}
function func_unknown_709372(a0, a1, a2, a3)
{
	r9 = Scope[1]
	Scope[210][2] = a3
	Scope[210][3] = null
	Scope[210][4] = null
	ACCU = Scope[1][1171]
	r11 = a0
	a0 = new Scope[1][1171](r11, Scope[210][2])
	ACCU = Scope[1][1174]
	r11 = a1
	a1 = new Scope[1][1174](r11, Scope[210][2])
	Scope[210][3] = undefined
	r0 = undefined
	Scope[210][4] = undefined
	r1 = undefined
	r2 = undefined
	r10 = a2
	switch ()
	case a2 === "":
	{
		Scope[210][3] = Scope[1][1176]
		r0 = Scope[1][1178]
		Scope[210][4] = Scope[1][1177]
		r1 = ""
		r2 = ">="
		break
	}
	case r10 === "<":
	{
		Scope[210][3] = Scope[1][1177]
		r0 = Scope[1][1179]
		Scope[210][4] = Scope[1][1176]
		r1 = "<"
		r2 = "<="
		break
	}
	default:
	{
		r11 = "Must provide a hilo val of \"<\" or \">\""
		ACCU = TypeError
		throw new TypeError(r11)
	}
	r11 = a0
	r12 = a1
	if (Scope[1][1175](r11, r12, Scope[210][2]))
	{
		return false
	}
	r6 = 0
	r3 = 0
	r4 = 1
	while (true)
	{
		r7 = r3
		if (r4 == 1)
		{
			r4 = 0
		}
		else
		{
			r7++
			r7 = r7
		}
		r5 = 1
		r11 = a1["set"]
		if (r7 < r11["length"])
		{
			break
		}
		while (true)
		{
			if (!r5 == 1) continue
			r10 = Scope[210]
			Scope[211][2] = null
			Scope[211][3] = null
			r11 = a1["set"]
			r8 = r11[r7]
			Scope[211][2] = null
			Scope[211][3] = null
			r11 = r8[<invalid-map:45726f66]
			ACCU = r11(func_unknown_709691)
			if (Scope[211][2]["operator"] === r1)
				|| (Scope[211][2]["operator"] === r2)
				|| (!Scope[211][3]["operator"])
				|| (Scope[211][3]["operator"] === r1)
				&& (r0(a0, Scope[211][3]["semver"]))
			{
				return false
			}
			if (Scope[211][3]["operator"] === r2)
			{
				if (Scope[210][4](a0, Scope[211][3]["semver"]))
				{
					return false
				}
			}
			ACCU = Scope[210]
			r5 = 0
			r3 = r7
			ACCU = r3
		}
		if (!r5 == 1) continue
		break
	}
	return true
}
function func_unknown_709691(a0)
{
	r0 = a0["semver"]
	if (r0 === Scope[1][1173])
	{
		r1 = ">=0.0.0"
		ACCU = Scope[1][1172]
		a0 = new Scope[1][1172](r1)
	}
	ACCU = Scope[211][2]
	if (!Scope[211][2])
	{
		ACCU = a0
	}
	Scope[211][2] = ACCU
	ACCU = Scope[211][3]
	if (!Scope[211][3])
	{
		ACCU = a0
	}
	Scope[211][3] = ACCU
	r1 = a0["semver"]
	if (Scope[210][3](r1, Scope[211][2]["semver"], Scope[210][2]))
	{
		Scope[211][2] = a0
	}
	else
	{
		r1 = a0["semver"]
		if (Scope[210][4](r1, Scope[211][3]["semver"], Scope[210][2]))
		{
			Scope[211][3] = a0
		}
	}
	return undefined
}
function func_unknown_709227(a0, a1)
{
	r0 = <context>
	try
	{
		ACCU = Scope[1][1170]
		r2 = a0
		r3 = a1
		r1 = new Scope[1][1170](r2, r3)
		ACCU = r1["range"]
		if (!r1["range"])
		{
			ACCU = "*"
		}
		return ACCU
	}
	catch {}
	ACCU = null
	return null
}
function func_unknown_708704(a0, a1)
{
	ACCU = Scope[1][1168]
	r8 = a0
	r9 = a1
	a0 = new Scope[1][1168](r8, r9)
	r8 = "0.0.0"
	ACCU = Scope[1][1167]
	r0 = new Scope[1][1167](r8)
	r7 = a0[<invalid-map:74736574]
	if (r7(r0))
	r8 = "0.0.0-0"
	ACCU = Scope[1][1167]
	r0 = new Scope[1][1167](r8)
	r7 = a0[<invalid-map:74736574]
		|| (r7(r0))
	{
		return r0
	}
	r4 = 0
	r1 = 0
	r2 = 1
	while (true)
	{
		r5 = r1
		if (r2 == 1)
		{
			r2 = 0
		}
		else
		{
			r5++
			r5 = r5
		}
		r3 = 1
		r8 = a0["set"]
		if (r5 < r8["length"])
		{
			break
		}
		while (true)
		{
			if (!r3 == 1) continue
			r7 = Scope[1]
			Scope[212][2] = null
			r8 = a0["set"]
			r6 = r8[r5]
			Scope[212][2] = null
			r8 = r6[<invalid-map:45726f66]
			ACCU = r8(func_unknown_708880)
			if (Scope[212][2])
			{
				ACCU = !(r0)
				if (!!(r0))
				{
					ACCU = Scope[1][1169](r0, Scope[212][2])
				}
				if (ACCU)
				{
					r0 = Scope[212][2]
				}
			}
			ACCU = Scope[1]
			r3 = 0
			r1 = r5
			ACCU = r1
		}
		if (!r3 == 1) continue
		break
	}
	if (null)
	r7 = a0[<invalid-map:74736574]
	ACCU = r7(null)
		&& (r7(null))
	{
		ACCU = null
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_708880(a0)
{
	r2 = a0["semver"]
	r2 = r2["version"]
	ACCU = Scope[1][1167]
	r0 = new Scope[1][1167](r2)
	r1 = a0["operator"]
	CASE_1 = r1 === ""
	CASE_2 = r1 === ">="
	CASE_3 = r1 === "<"
	CASE_4 = r1 === "<="
	switch ()
	case r1 === "":
	{
		r1 = r0["prerelease"]
		r1 = r1["length"]
		if (r1 === 0)
		{
			r2 = Number(r0["patch"])
			Number(r0["patch"])++
			r3 = Number(r0["patch"])
			r0["patch"] = Number(r0["patch"])
			ACCU = r2
		}
		else
		{
			r2 = r0["prerelease"]
			r1 = r2[<invalid-map:68737570]
			ACCU = r1(0)
		}
		r2 = r0["format"]
		r0["raw"] = r2()
	}
	case CASE_1:
	case CASE_2:
	{
		ACCU = !(Scope[212][2])
		if (!!(Scope[212][2]))
		{
			ACCU = Scope[1][1169](r0, Scope[212][2])
		}
		if (ACCU)
		{
			Scope[212][2] = r0
		}
		break
	}
	case CASE_3:
	case CASE_4:
	{
		break
	}
	default:
	{
		r2 = "Unexpected operation:"
		r2 = (r2 + String(a0["operator"]))
		ACCU = Error
		throw new Error(r2)
	}
	return undefined
}
function func_unknown_708513(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[213][2] = a2
	Scope[213][3] = null
	Scope[213][4] = null
	Scope[213][5] = null
	Scope[213][3] = null
	Scope[213][4] = null
	Scope[213][5] = null
	r1 = <context>
	try
	{
		ACCU = Scope[1][1166]
		r3 = a1
		Scope[213][5] = new Scope[1][1166](r3, Scope[213][2])
	}
	catch
	{
		ACCU = null
		return null
	}
	r1 = a0[<invalid-map:45726f66]
	ACCU = r1(func_unknown_708601)
	return Scope[213][3]
}
function func_unknown_708601(a0)
{
	if (Scope[213][5][<invalid-map:74736574](a0))
	{
		ACCU = !(Scope[213][3])
		if (!!(Scope[213][3]))
		{
			r0 = Scope[213][4]["compare"](a0)
			ACCU = r0 === 1
		}
		if (ACCU)
		{
			Scope[213][3] = a0
			ACCU = Scope[1][1165]
			r0 = new Scope[1][1165](Scope[213][3], Scope[213][2])
			ACCU = Scope[213][4]
			Scope[213][4] = r0
		}
	}
	return undefined
}
function func_unknown_708327(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[214][2] = a2
	Scope[214][3] = null
	Scope[214][4] = null
	Scope[214][5] = null
	Scope[214][3] = null
	Scope[214][4] = null
	Scope[214][5] = null
	r1 = <context>
	try
	{
		ACCU = Scope[1][1164]
		r3 = a1
		Scope[214][5] = new Scope[1][1164](r3, Scope[214][2])
	}
	catch
	{
		ACCU = null
		return null
	}
	r1 = a0[<invalid-map:45726f66]
	ACCU = r1(func_unknown_708415)
	return Scope[214][3]
}
function func_unknown_708415(a0)
{
	if (Scope[214][5][<invalid-map:74736574](a0))
	{
		ACCU = !(Scope[214][3])
		if (!!(Scope[214][3]))
		{
			r0 = Scope[214][4]["compare"](a0)
			ACCU = r0 === -1
		}
		if (ACCU)
		{
			Scope[214][3] = a0
			ACCU = Scope[1][1163]
			r0 = new Scope[1][1163](Scope[214][3], Scope[214][2])
			ACCU = Scope[214][4]
			Scope[214][4] = r0
		}
	}
	return undefined
}
function func_unknown_708217(a0, a1)
{
	ACCU = Scope[1][1162]
	r2 = a0
	r3 = a1
	r1 = new Scope[1][1162](r2, r3)
	r1 = r1["set"]
	r0 = r1[<invalid-map:70616d]
	return r0(func_unknown_708244)
}
function func_unknown_708244(a0)
{
	r3 = a0[<invalid-map:70616d]
	r3 = r3(func_unknown_708253)
	r2 = r3[<invalid-map:6e696f6a]
	r4 = ""
	r2 = r2(r4)
	r1 = r2[<invalid-map:6d697274]
	r1 = r1()
	r0 = r1[<invalid-map:696c7073]
	r2 = ""
	return r0(r2)
}
function func_unknown_708253(a0)
{
	return a0["value"]
}
function func_unknown_708129(a0, a1, a2)
{
	r0 = <context>
	try
	{
		ACCU = Scope[1][1161]
		r2 = a1
		r3 = a2
		a1 = new Scope[1][1161](r2, r3)
	}
	catch
	{
		ACCU = null
		return false
	}
	r0 = a1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_700967(a0, a1)
{
	r1 = this[<invalid-map:656c6564]
	if (!r1(a0))
	{
		if (!a1 == undefined)
		{
			r1 = this[<invalid-map:70616d]
			r1 = r1["size"]
			if (r1 >= this[<invalid-map:78616d])
			{
				r3 = this[<invalid-map:70616d]
				r2 = r3["keys"]
				r2 = r2()
				r1 = r2["next"]
				r1 = r1()
				r0 = r1["value"]
				r1 = this[<invalid-map:656c6564]
				ACCU = r1(r0)
			}
			r2 = this[<invalid-map:70616d]
			r1 = r2["set"]
			ACCU = r1(a0, a1)
		}
	}
	return this
}
function func_unknown_700934(a0)
{
	r1 = this[<invalid-map:70616d]
	r0 = r1[<invalid-map:656c6564]
	return r0(a0)
}
function func_unknown_700840(a0)
{
	r2 = this[<invalid-map:70616d]
	r1 = r2["get"]
	r0 = r1(a0)
	if (!r1(a0) == undefined)
	{
		r2 = this[<invalid-map:70616d]
		r1 = r2[<invalid-map:656c6564]
		ACCU = r1(a0)
		r2 = this[<invalid-map:70616d]
		r1 = r2["set"]
		ACCU = r1(a0, r0)
		return r0
	}
	return undefined
}
function func_unknown_700804()
{
	this[<invalid-map:78616d] = 1000
	this[<invalid-map:70616d] = new Map(r0)
	return undefined
}
function func_unknown_700145(a0, a1)
{
	if (a0 instanceof Scope[1][1150])
	{
		return a0
	}
	if (typeof(a0) == "number")
	{
		a0 = String(a0)
	}
	if (!typeof(a0) == "string")
	{
		return null
	}
	if (!a1)
	{
	}
	a1 = {}
	r0 = null
	if (!a1["rtl"])
	{
		r8 = a0[<invalid-map:6374616d]
		ACCU = a1["includePrerelease"]
		r9 = a0
		if (a1["includePrerelease"])
		{
			ACCU = Scope[1][1152][Scope[1][1153]["COERCEFULL"]]
		}
		else
		{
			ACCU = Scope[1][1152][Scope[1][1153]["COERCE"]]
		}
		r10 = ACCU
		r0 = r8(r10)
	}
	else
	{
		ACCU = a1["includePrerelease"]
		if (a1["includePrerelease"])
		{
			ACCU = Scope[1][1152][Scope[1][1153]["COERCERTLFULL"]]
		}
		else
		{
			ACCU = Scope[1][1152][Scope[1][1153]["COERCERTL"]]
		}
		r6 = ACCU
		r7 = undefined
		while (true)
		{
			r8 = r6["exec"]
			r7 = r8(a0)
			if (!r8(a0)) break
			if (r0)
			{
				r8 = r0["index"]
				r9 = r0[0]
				r8 = (r8 + r9["length"])
				if (r8 === a0["length"]) break
			}
			ACCU = !(r0)
			if (!!(r0))
			{
				r8 = r7["index"]
				r9 = r7[0]
				r8 = (r8 + r9["length"])
				r9 = r0["index"]
				r10 = r0[0]
				ACCU = !(r8 === (r9 + r10["length"]))
			}
			if (ACCU)
			{
				r0 = r7
				ACCU = r0
			}
			r9 = r7["index"]
			r10 = r7[1]
			r9 = (r9 + r10["length"])
			r10 = r7[2]
			r6["lastIndex"] = (r9 + r10["length"])
		}
		r6["lastIndex"] = -1
	}
	if (r0 == null)
	{
		return null
	}
	r1 = r0[2]
	ACCU = r0[3]
	if (!r0[3])
	{
		ACCU = "0"
	}
	r2 = ACCU
	ACCU = r0[4]
	if (!r0[4])
	{
		ACCU = "0"
	}
	r3 = ACCU
	if (a1["includePrerelease"])
	ACCU = r0[5]
		&& (r0[5])
	{
		r8 = "-"
		ACCU = (r8 + String(r0[5]))
	}
	else
	{
		ACCU = ""
	}
	r4 = ACCU
	if (a1["includePrerelease"])
	ACCU = r0[6]
		&& (r0[6])
	{
		r8 = "+"
		ACCU = (r8 + String(r0[6]))
	}
	else
	{
		ACCU = ""
	}
	r5 = ACCU
	r9 = String(r1)
	r9 = (r9 + ".")
	r9 = (r9 + String(r2))
	r9 = (r9 + ".")
	r9 = (r9 + String(r3))
	r9 = (r9 + String(r4))
	r9 = (r9 + String(r5))
	return Scope[1][1151](r9, a1)
}
function func_unknown_699665(a0, a1, a2, a3)
{
	r0 = a1
	CASE_5 = r0 === "!="
	CASE_6 = r0 === ""
	CASE_7 = r0 === ">="
	CASE_8 = r0 === "<"
	CASE_9 = r0 === "<="
	switch ()
	case a1 === "===":
	{
		if (typeof(a0) == "object")
		{
			a0 = a0["version"]
		}
		if (typeof(a2) == "object")
		{
			a2 = a2["version"]
		}
		return a0 === a2
	}
	case r0 === "!==":
	{
		if (typeof(a0) == "object")
		{
			a0 = a0["version"]
		}
		if (typeof(a2) == "object")
		{
			a2 = a2["version"]
		}
		return !(a0 === a2)
	}
	case r0 === "":
	case r0 === "=":
	case r0 === "==":
	{
		r1 = a0
		r2 = a2
		r3 = a3
		return Scope[1][1143](r1, r2, r3)
	}
	case CASE_5:
	{
		r1 = a0
		r2 = a2
		r3 = a3
		return Scope[1][1144](r1, r2, r3)
	}
	case CASE_6:
	{
		r1 = a0
		r2 = a2
		r3 = a3
		return Scope[1][1145](r1, r2, r3)
	}
	case CASE_7:
	{
		r1 = a0
		r2 = a2
		r3 = a3
		return Scope[1][1146](r1, r2, r3)
	}
	case CASE_8:
	{
		r1 = a0
		r2 = a2
		r3 = a3
		return Scope[1][1147](r1, r2, r3)
	}
	case CASE_9:
	{
		r1 = a0
		r2 = a2
		r3 = a3
		return Scope[1][1148](r1, r2, r3)
	}
	default:
	{}
	r1 = "Invalid operator:"
	r1 = (r1 + String(a1))
	ACCU = TypeError
	throw new TypeError(r1)
}
function func_unknown_699588(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	r0 = Scope[1][1142](r1, r2, r3)
	return r0 <= 0
}
function func_unknown_699541(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	r0 = Scope[1][1141](r1, r2, r3)
	return r0 >= 0
}
function func_unknown_699493(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	r0 = Scope[1][1140](r1, r2, r3)
	return !(r0 === 0)
}
function func_unknown_699445(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	r0 = Scope[1][1139](r1, r2, r3)
	return r0 === 0
}
function func_unknown_699399(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	r0 = Scope[1][1138](r1, r2, r3)
	return r0 < 0
}
function func_unknown_699353(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	r0 = Scope[1][1137](r1, r2, r3)
	return r0 > 0
}
function func_unknown_699296(a0, a1)
{
	r0 = Scope[1]
	Scope[215][2] = a1
	r1 = a0[<invalid-map:74726f73]
	return r1(func_unknown_699310)
}
function func_unknown_699310(a0, a1)
{
	r1 = a1
	r2 = a0
	return Scope[1][1136](r1, r2, Scope[215][2])
}
function func_unknown_699239(a0, a1)
{
	r0 = Scope[1]
	Scope[216][2] = a1
	r1 = a0[<invalid-map:74726f73]
	return r1(func_unknown_699253)
}
function func_unknown_699253(a0, a1)
{
	r1 = a0
	r2 = a1
	return Scope[1][1135](r1, r2, Scope[216][2])
}
function func_unknown_699130(a0, a1, a2)
{
	ACCU = Scope[1][1134]
	r3 = a0
	r4 = a2
	r0 = new Scope[1][1134](r3, r4)
	ACCU = Scope[1][1134]
	r3 = a1
	r4 = a2
	r1 = new Scope[1][1134](r3, r4)
	r2 = r0["compare"]
	ACCU = r2(r1)
	if (!r2(r1))
	{
		r2 = r0["compareBuild"]
		ACCU = r2(r1)
	}
	return ACCU
}
function func_unknown_699087(a0, a1)
{
	r1 = a0
	r2 = a1
	return Scope[1][1133](r1, r2, true)
}
function func_unknown_699043(a0, a1, a2)
{
	r1 = a1
	r2 = a0
	r3 = a2
	return Scope[1][1132](r1, r2, r3)
}
function func_unknown_698976(a0, a1, a2)
{
	ACCU = Scope[1][1131]
	r2 = a0
	r3 = a2
	r1 = new Scope[1][1131](r2, r3)
	r0 = r1["compare"]
	ACCU = Scope[1][1131]
	r3 = a1
	r4 = a2
	r2 = new Scope[1][1131](r3, r4)
	return r0(r2)
}
