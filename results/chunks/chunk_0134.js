function func_unknown_730268(a0)
{
	r1 = /^\d{2}/
	r0 = r1[<invalid-map:74736574]
	ACCU = r0(a0)
	if (r0(a0))
	{
		ACCU = Scope[1][1242][<invalid-map:74736574](a0)
	}
	return ACCU
}
function func_unknown_725518()
{
	return undefined
}
function func_unknown_725261(a0)
{
	r0 = a0[<invalid-map:6d697274]
	r0 = r0()
	return !(r0 === "")
}
function func_unknown_725198(a0)
{
	ACCU = a0 >= 300
	if (a0 >= 300)
	{
		ACCU = a0 < 400
	}
	return ACCU
}
function func_unknown_725137(a0)
{
	ACCU = a0 >= 200
	if (a0 >= 200)
	{
		ACCU = a0 < 300
	}
	return ACCU
}
function func_unknown_725079(a0)
{
	r1 = /^\d\d\d-/
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_725014(a0)
{
	r1 = /^\d\d\d(?:$| )/
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_724667(a0)
{
	r9 = a0[<invalid-map:696c7073]
	r11 = /\r?\n/
	r9 = r9(r11)
	r8 = r9[<invalid-map:746c6966]
	r0 = r8(Scope[1][1233])
	r1 = []
	r2 = 0
	r3 = undefined
	r5 = 0
	while (true)
	{
		if (!r5 < r0["length"]) break
		r6 = r0[r5]
		if (r3)
		{
			r8 = r3[<invalid-map:74736574]
			if (r8(r6))
			{
				r3 = undefined
				r8 = r1[<invalid-map:68737570]
				r11 = r0[<invalid-map:63696c73]
				r14 = (r5 + 1)
				r11 = r11(r2, r14)
				r10 = r11[<invalid-map:6e696f6a]
				r10 = r10(Scope[1][1230])
				ACCU = r8(r10)
			}
			continue
		}
		if (Scope[1][1232](r6))
		{
			r8 = r6[<invalid-map:73627573]
			r7 = r8(0, 3)
			r9 = "^"
			r9 = (r9 + String(r7))
			r9 = (r9 + "(?:$| )")
			ACCU = RegExp
			r3 = new RegExp(r9)
			r2 = r5
			ACCU = r2
			continue
		}
		if (!Scope[1][1231](r6)) continue
		r8 = r1[<invalid-map:68737570]
		ACCU = r8(r6)
		r5++
		r5 = r5
	}
	ACCU = r3
	if (r3)
	{
		r9 = r0[<invalid-map:63696c73]
		r9 = r9(r2)
		r8 = r9[<invalid-map:6e696f6a]
		r8 = r8(Scope[1][1230])
		ACCU = (r8 + Scope[1][1230])
	}
	else
	{
		ACCU = ""
	}
	r4 = ACCU
	{"messages": <uninitialized_value, "rest": <uninitialized_value}["messages"] = r1
	{"messages": <uninitialized_value, "rest": <uninitialized_value}["rest"] = r4
	return {"messages": <uninitialized_value, "rest": <uninitialized_value}
}
function func_unknown_714528(a0)
{
	ACCU = Scope[1][1208](a0)
	return Scope[1][1209]["encode"](a0)
}
function func_unknown_714391(a0)
{
	if (!typeof(a0) == "string")
	{
		r1 = "Expected `string`, got `"
		r1 = (r1 + typeof(a0))
		r1 = (r1 + "`")
		ACCU = TypeError
		throw new TypeError(r1)
	}
	return undefined
}
function func_unknown_714293(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "utf8"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = Scope[1][1204](r0)
	if (!Scope[1][1206][r1] == undefined)
	{
		ACCU = globalThis[<undefined]
		r4 = new globalThis[<undefined](r1)
		Scope[1][1206][r1] = new globalThis[<undefined](r1)
		ACCU = r4
	}
	return Scope[1][1206][r1]["decode"](r0)
}
function func_unknown_714058(a0, a1)
{
	r5 = a0["length"]
	if (r5 === 0)
	{
		ACCU = Uint8Array
		return new Uint8Array(0)
	}
	if (!a1 == undefined)
	{
		r5 = a0[<invalid-map:75646572]
		a1 = r5(func_unknown_714120, 0)
	}
	ACCU = Uint8Array
	r0 = new Uint8Array(r1)
	r1 = 0
	r6 = GetIterator(a0)
	r5 = r6["next"]
	r7 = false
	ACCU = null
	r10 = null
	r11 = <context>
	try
	{
		while (true)
		{
			r7 = true
			r12 = r5()
			if (r12["done"]) break
			r12 = r12["value"]
			r7 = false
			r2 = r12
			r4 = r2
			ACCU = Scope[1][1203](r2)
			r12 = r0["set"]
			ACCU = r12(r2, r1)
			ACCU = (r1 + r2["length"])
			r12 = r1
			r1 = (r1 + r2["length"])
		}
		ACCU = -1
		r9 = -1
		r8 = -1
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
				ACCU = r13()
			}
			catch {}
		}
	}
	if (r8 === 0)
	{
		ACCU = r10
		throw r9
	}
	return r0
}
function func_unknown_714120(a0, a1)
{
	return (a0 + a1["length"])
}
function func_unknown_713946(a0)
{
	if (!Scope[1][1202](a0))
	{
		r1 = "Expected `Uint8Array` or `ArrayBuffer`, got `"
		r1 = (r1 + typeof(a0))
		r1 = (r1 + "`")
		ACCU = TypeError
		throw new TypeError(r1)
	}
	return undefined
}
function func_unknown_713853(a0)
{
	if (!Scope[1][1200](a0))
	{
		r1 = "Expected `Uint8Array`, got `"
		r1 = (r1 + typeof(a0))
		r1 = (r1 + "`")
		ACCU = TypeError
		throw new TypeError(r1)
	}
	return undefined
}
function func_unknown_713818(a0)
{
	ACCU = Scope[1][1200](a0)
	if (!Scope[1][1200](a0))
	{
		ACCU = Scope[1][1201](a0)
	}
	return ACCU
}
function func_unknown_713775(a0)
{
	r1 = a0
	return Scope[1][1199](r1, ArrayBuffer, Scope[1][1198])
}
function func_unknown_713733(a0)
{
	r1 = a0
	return Scope[1][1199](r1, Uint8Array, Scope[1][1197])
}
function func_unknown_713666(a0, a1, a2)
{
	ACCU = a0
	if (a0)
	{
		r0 = a0["constructor"]
		ACCU = r0 === a1
		if (r0 === a1)
		{
			ACCU = true
		}
		else
		{
			r0 = Scope[1][1196][<invalid-map:6c6c6163](a0)
			ACCU = r0 === a2
		}
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_706376()
{
	r1 = Scope[1]
	Scope[1032][2] = null
	Scope[1032][3] = null
	Scope[1032][4] = null
	Scope[1032][5] = null
	Scope[1032][6] = null
	Scope[1032][7] = null
	Scope[1032][8] = null
	Scope[1032][9] = null
	if (Scope[1][1159])
	{
		return Scope[1][1158]
	}
	Scope[1][1159] = 1
	r3 = "SemVer ANY"
	Scope[1032][2] = Symbol(r3)
	r2 = Scope[1032]
	Scope[1033][2] = null
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_706474, null, func_unknown_706451, func_unknown_706747, func_unknown_707028, func_unknown_707053, func_unknown_707260)
	Scope[1033][2] = func_unknown_706474
	r0 = Scope[1032]
	Scope[1][1158] = Scope[1032]
	Scope[1032][3] = Scope[1][1111]
	Scope[1032][4] = Scope[1][1108]["safeRe"]
	Scope[1032][5] = Scope[1][1108]["t"]
	Scope[1032][6] = Scope[1][1149]
	Scope[1032][7] = Scope[1][1107]
	Scope[1032][8] = Scope[1][1121]
	Scope[1032][9] = Scope[1][1157]()
	return Scope[1][1158]
}
function func_unknown_707260(a0, a1)
{
	if (!a0 instanceof Scope[1033][2])
	{
		r1 = "a Comparator is required"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	r0 = this["operator"]
	ACCU = r0 === ""
	if (r0 === "")
	{
		r0 = this["value"]
		ACCU = r0 === ""
		if (r0 === "")
		{
			ACCU = true
		}
		else
		{
			r2 = a0["value"]
			ACCU = Scope[1032][9]
			r3 = a1
			r1 = new Scope[1032][9](r2, r3)
			r0 = r1[<invalid-map:74736574]
			r2 = this["value"]
			ACCU = r0(r2)
		}
	}
	else
	{
		r0 = a0["operator"]
		ACCU = r0 === ""
		if (r0 === "")
		{
			r0 = a0["value"]
			if (r0 === "")
			{
				ACCU = true
			}
			else
			{
				r2 = this["value"]
				ACCU = Scope[1032][9]
				r3 = a1
				r1 = new Scope[1032][9](r2, r3)
				r0 = r1[<invalid-map:74736574]
				r2 = a0["semver"]
				ACCU = r0(r2)
			}
		}
		else
		{
			a1 = Scope[1032][3](a1)
			if (a1["includePrerelease"])
			r0 = this["value"]
				&& (r0 === "<0.0.0-0")
			r0 = a0["value"]
				|| (r0 === "<0.0.0-0")
				|| (!a1["includePrerelease"])
			r1 = this["value"]
			r0 = r1[<invalid-map:72617473]
			r2 = "<0.0.0"
				&& (r0(r2))
			r1 = a0["value"]
			r0 = r1[<invalid-map:72617473]
			r2 = "<0.0.0"
				|| (r0(r2))
			{
				ACCU = false
			}
			else
			{
				r1 = this["operator"]
				r0 = r1[<invalid-map:72617473]
				r2 = ""
				ACCU = r0(r2)
				if (r0(r2))
				{
					r1 = a0["operator"]
					r0 = r1[<invalid-map:72617473]
					r2 = ""
					ACCU = r0(r2)
				}
				if (!ACCU)
				{
					r1 = this["operator"]
					r0 = r1[<invalid-map:72617473]
					r2 = "<"
					ACCU = r0(r2)
					if (r0(r2))
					{
						r1 = a0["operator"]
						r0 = r1[<invalid-map:72617473]
						r2 = "<"
						ACCU = r0(r2)
					}
					if (!ACCU)
					{
						r0 = this["semver"]
						r0 = r0["version"]
						r1 = a0["semver"]
						ACCU = r0 === r1["version"]
						if (r0 === r1["version"])
						{
							r1 = this["operator"]
							r0 = r1[<invalid-map:6c636e69]
							r2 = "="
							ACCU = r0(r2)
							if (r0(r2))
							{
								r1 = a0["operator"]
								r0 = r1[<invalid-map:6c636e69]
								r2 = "="
								ACCU = r0(r2)
							}
						}
						if (!ACCU)
						{
							r1 = this["semver"]
							r2 = "<"
							r3 = a0["semver"]
							r4 = a1
							ACCU = Scope[1032][6](r1, r2, r3, r4)
							if (Scope[1032][6](r1, r2, r3, r4))
							{
								r1 = this["operator"]
								r0 = r1[<invalid-map:72617473]
								r2 = ""
								ACCU = r0(r2)
								if (r0(r2))
								{
									r1 = a0["operator"]
									r0 = r1[<invalid-map:72617473]
									r2 = "<"
									ACCU = r0(r2)
								}
							}
							if (!ACCU)
							{
								r1 = this["semver"]
								r2 = ""
								r3 = a0["semver"]
								r4 = a1
								if (Scope[1032][6](r1, r2, r3, r4))
								{
									r1 = this["operator"]
									r0 = r1[<invalid-map:72617473]
									r2 = "<"
									if (r0(r2))
									{
										r1 = a0["operator"]
										r0 = r1[<invalid-map:72617473]
										r2 = ""
										ACCU = r0(r2)
									}
								}
							}
						}
					}
				}
				//ToBoolean
			}
		}
	}
	return ACCU
}
function func_unknown_707053(a0)
{
	r1 = "Comparator.test"
	r3 = this["options"]
	r3 = r3["loose"]
	r2 = a0
	ACCU = Scope[1032][7](r1, r2, r3)
	r0 = this["semver"]
	if (r0 === Scope[1032][2])
		|| (a0 === Scope[1032][2])
	{
		return true
	}
	if (typeof(a0) == "string")
	{
		r0 = <context>
		try
		{
			r3 = this["options"]
			ACCU = Scope[1032][8]
			r2 = a0
			a0 = new Scope[1032][8](r2, r3)
		}
		catch
		{
			ACCU = null
			return false
		}
	}
	r2 = this["operator"]
	r3 = this["semver"]
	r4 = this["options"]
	r1 = a0
	return Scope[1032][6](r1, r2, r3, r4)
}
function func_unknown_707028()
{
	return this["value"]
}
function func_unknown_706747(a0)
{
	r2 = this["options"]
	ACCU = r2["loose"]
	if (r2["loose"])
	{
		ACCU = Scope[1032][4][Scope[1032][5]["COMPARATORLOOSE"]]
	}
	else
	{
		ACCU = Scope[1032][4][Scope[1032][5]["COMPARATOR"]]
	}
	r0 = ACCU
	r2 = a0[<invalid-map:6374616d]
	r1 = r2(r0)
	if (!r2(r0))
	{
		r3 = "Invalid comparator:"
		r3 = (r3 + String(a0))
		ACCU = TypeError
		throw new TypeError(r3)
	}
	ACCU = r1[1]
	r2 = this
	if (!r1[1] == undefined)
	{
		ACCU = r1[1]
	}
	else
	{
		ACCU = ""
	}
	r2["operator"] = ACCU
	r2 = this["operator"]
	if (r2 === "=")
	{
		r3 = ""
		this["operator"] = ""
		ACCU = r3
	}
	if (r1[2])
	{
		r4 = r1[2]
		r5 = this["options"]
		r5 = r5["loose"]
		ACCU = Scope[1032][8]
		r3 = new Scope[1032][8](r4, r5)
		this["semver"] = new Scope[1032][8](r4, r5)
		ACCU = r3
	}
	else
	{
		this["semver"] = Scope[1032][2]
		ACCU = Scope[1032][2]
	}
	return undefined
}
function func_unknown_706451()
{
	return Scope[1032][2]
}
function func_unknown_706474(a0, a1)
{
	a1 = Scope[1032][3](a1)
	if (a0 instanceof Scope[1033][2])
	{
		r0 = a0["loose"]
		//ToBoolean
		if (r0 === a1["loose"])
		{
			return a0
		}
		a0 = a0["value"]
	}
	r2 = a0[<invalid-map:6d697274]
	r2 = r2()
	r1 = r2[<invalid-map:696c7073]
	r3 = /\s+/
	r1 = r1(r3)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ""
	a0 = r0(r2)
	r1 = "comparator"
	r2 = a0
	r3 = a1
	ACCU = Scope[1032][7](r1, r2, r3)
	this["options"] = a1
	//ToBoolean
	this["loose"] = a1["loose"]
	r0 = this[<invalid-map:73726170]
	ACCU = r0(a0)
	r0 = this["semver"]
	if (r0 === Scope[1032][2])
	{
		r1 = ""
		this["value"] = ""
		ACCU = r1
	}
	else
	{
		r1 = this["operator"]
		r2 = this["semver"]
		ACCU = (r1 + r2["version"])
		r1 = (r1 + r2["version"])
		this["value"] = ACCU
		ACCU = r1
	}
	r1 = "comp"
	ACCU = Scope[1032][7](r1, this)
	return undefined
}
function func_unknown_701143()
{
	r2 = Scope[1]
	Scope[1034][2] = null
	Scope[1034][3] = null
	Scope[1034][4] = null
	Scope[1034][5] = null
	Scope[1034][6] = null
	Scope[1034][7] = null
	Scope[1034][8] = null
	Scope[1034][9] = null
	Scope[1034][10] = null
	Scope[1034][11] = null
	Scope[1034][12] = null
	Scope[1034][13] = null
	Scope[1034][14] = null
	Scope[1034][15] = null
	Scope[1034][16] = null
	Scope[1034][17] = null
	Scope[1034][18] = null
	Scope[1034][19] = null
	Scope[1034][20] = null
	Scope[1034][21] = null
	Scope[1034][22] = null
	Scope[1034][23] = null
	Scope[1034][24] = null
	Scope[1034][25] = null
	Scope[1034][26] = null
	Scope[1034][27] = null
	Scope[1034][28] = null
	Scope[1034][29] = null
	if (Scope[1][1156])
	{
		return Scope[1][1155]
	}
	Scope[1][1156] = 1
	Scope[1034][2] = /\s+/g
	r3 = Scope[1034]
	Scope[1035][2] = null
	r5 = <ClassBoilerplate
	ACCU = DefineClass(r5, func_unknown_701201, null, func_unknown_701925, func_unknown_702179, func_unknown_702208, func_unknown_702239, func_unknown_703037, func_unknown_703209)
	Scope[1035][2] = func_unknown_701201
	Scope[1][1155] = Scope[1034]
	Scope[1034][3] = new Scope[1][1154](Scope[1034])
	Scope[1034][4] = Scope[1][1111]
	Scope[1034][5] = Scope[1][1160]()
	Scope[1034][6] = Scope[1][1107]
	Scope[1034][7] = Scope[1][1121]
	Scope[1034][8] = Scope[1][1108]["safeRe"]
	Scope[1034][9] = Scope[1][1108]["t"]
	Scope[1034][10] = Scope[1][1108]["comparatorTrimReplace"]
	Scope[1034][11] = Scope[1][1108]["tildeTrimReplace"]
	Scope[1034][12] = Scope[1][1108]["caretTrimReplace"]
	Scope[1034][13] = Scope[1][1106]["FLAG_INCLUDE_PRERELEASE"]
	Scope[1034][14] = Scope[1][1106]["FLAG_LOOSE"]
	Scope[1034][15] = func_unknown_703551
	Scope[1034][16] = func_unknown_703577
	Scope[1034][17] = func_unknown_703595
	Scope[1034][18] = func_unknown_703716
	Scope[1034][19] = func_unknown_703833
	Scope[1034][20] = func_unknown_703873
	Scope[1034][21] = func_unknown_703929
	Scope[1034][22] = func_unknown_704272
	Scope[1034][23] = func_unknown_704328
	Scope[1034][24] = func_unknown_704988
	Scope[1034][25] = func_unknown_705063
	Scope[1034][26] = func_unknown_705577
	Scope[1034][27] = func_unknown_705641
	Scope[1034][28] = func_unknown_705734
	Scope[1034][29] = func_unknown_706030
	return Scope[1][1155]
}
function func_unknown_706030(a0, a1, a2)
{
	r2 = 0
	while (true)
	{
		if (!r2 < a0["length"]) break
		r4 = a0[r2]
		r3 = r4[<invalid-map:74736574]
		if (r3(a1)) continue
		return false
		r2++
		r2 = r2
	}
	r3 = a1["prerelease"]
	if (r3["length"])
	{
		if (!a2["includePrerelease"])
		{
			r0 = 0
			while (true)
			{
				if (!r0 < a0["length"]) break
				r4 = a0[r0]
				r4 = r4["semver"]
				ACCU = Scope[1034][6](r4)
				r3 = a0[r0]
				r3 = r3["semver"]
				if (r3 === Scope[1034][5]["ANY"]) continue
				r3 = a0[r0]
				r3 = r3["semver"]
				r3 = r3["prerelease"]
				r3 = r3["length"]
				if (!r3 > 0) continue
				r3 = a0[r0]
				r1 = r3["semver"]
				r3 = r1["major"]
				if (!r3 === a1["major"]) continue
				r3 = r1["minor"]
				if (!r3 === a1["minor"]) continue
				r3 = r1["patch"]
				if (!r3 === a1["patch"]) continue
				return true
				r0++
				r0 = r0
			}
			return false
		}
	}
	return true
}
function func_unknown_705734(a0)
{
	r0 = Scope[1034]
	Scope[1036][2] = a0
	return func_unknown_705737
}
function func_unknown_705737(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11)
{
	if (Scope[1034][19](a2))
	{
		a1 = ""
	}
	else
	{
		if (Scope[1034][19](a3))
		{
			r0 = ">="
			r0 = (r0 + String(a2))
			r0 = (r0 + ".0.0")
			ACCU = Scope[1036][2]
			if (Scope[1036][2])
			{
				ACCU = "-0"
			}
			else
			{
				ACCU = ""
			}
			a1 = (r0 + String(ACCU))
		}
		else
		{
			if (Scope[1034][19](a4))
			{
				r0 = ">="
				r0 = (r0 + String(a2))
				r0 = (r0 + ".")
				r0 = (r0 + String(a3))
				r0 = (r0 + ".0")
				ACCU = Scope[1036][2]
				if (Scope[1036][2])
				{
					ACCU = "-0"
				}
				else
				{
					ACCU = ""
				}
				a1 = (r0 + String(ACCU))
			}
			else
			{
				if (a5)
				{
					r0 = ">="
					a1 = (r0 + String(a1))
				}
				else
				{
					r0 = ">="
					r0 = (r0 + String(a1))
					ACCU = Scope[1036][2]
					if (Scope[1036][2])
					{
						ACCU = "-0"
					}
					else
					{
						ACCU = ""
					}
					a1 = (r0 + String(ACCU))
				}
			}
		}
	}
	if (Scope[1034][19](a8))
	{
		a7 = ""
	}
	else
	{
		if (Scope[1034][19](a9))
		{
			r0 = "<"
			r0 = (r0 + String((Number(a8) + 1)))
			a7 = (r0 + ".0.0-0")
		}
		else
		{
			if (Scope[1034][19](a10))
			{
				r0 = "<"
				r0 = (r0 + String(a8))
				r0 = (r0 + ".")
				r0 = (r0 + String((Number(a9) + 1)))
				a7 = (r0 + ".0-0")
			}
			else
			{
				if (a11)
				{
					r0 = "<="
					r0 = (r0 + String(a8))
					r0 = (r0 + ".")
					r0 = (r0 + String(a9))
					r0 = (r0 + ".")
					r0 = (r0 + String(a10))
					r0 = (r0 + "-")
					a7 = (r0 + String(a11))
				}
				else
				{
					if (Scope[1036][2])
					{
						r0 = "<"
						r0 = (r0 + String(a8))
						r0 = (r0 + ".")
						r0 = (r0 + String(a9))
						r0 = (r0 + ".")
						r0 = (r0 + String((Number(a10) + 1)))
						a7 = (r0 + "-0")
					}
					else
					{
						r0 = "<="
						a7 = (r0 + String(a7))
					}
				}
			}
		}
	}
	r1 = String(a1)
	r1 = (r1 + "")
	r1 = (r1 + String(a7))
	r0 = r1[<invalid-map:6d697274]
	return r0()
}
function func_unknown_705641(a0, a1)
{
	r1 = "replaceGTE0"
	r2 = a0
	r3 = a1
	ACCU = Scope[1034][6](r1, r2, r3)
	r1 = a0[<invalid-map:6d697274]
	r1 = r1()
	r0 = r1[<invalid-map:6c706572]
	ACCU = a1["includePrerelease"]
	if (a1["includePrerelease"])
	{
		ACCU = Scope[1034][9]["GTE0PRE"]
	}
	else
	{
		ACCU = Scope[1034][9]["GTE0"]
	}
	r2 = Scope[1034][8][ACCU]
	r3 = ""
	return r0(r2, r3)
}
function func_unknown_705577(a0, a1)
{
	r1 = "replaceStars"
	r2 = a0
	r3 = a1
	ACCU = Scope[1034][6](r1, r2, r3)
	r1 = a0[<invalid-map:6d697274]
	r1 = r1()
	r0 = r1[<invalid-map:6c706572]
	r3 = ""
	return r0(Scope[1034][8][Scope[1034][9]["STAR"]], r3)
}
function func_unknown_705063(a0, a1)
{
	r1 = Scope[1034]
	Scope[1037][3] = a0
	Scope[1037][2] = a1
	Scope[1037][3] = Scope[1037][3][<invalid-map:6d697274]()
	ACCU = Scope[1037][2]["loose"]
	if (Scope[1037][2]["loose"])
	{
		ACCU = Scope[1034][8][Scope[1034][9]["XRANGELOOSE"]]
	}
	else
	{
		ACCU = Scope[1034][8][Scope[1034][9]["XRANGE"]]
	}
	r0 = ACCU
	return Scope[1037][3][<invalid-map:6c706572](r0, func_unknown_705146)
}
function func_unknown_705146(a0, a1, a2, a3, a4, a5)
{
	r5 = "xRange"
	r7 = a0
	r8 = a1
	r9 = a2
	r10 = a3
	r11 = a4
	r12 = a5
	ACCU = Scope[1034][6](r5, Scope[1037][3], r7, r8, r9, r10, r11, r12)
	ACCU = Scope[1034][19](a2)
	r0 = Scope[1034][19](a2)
	if (!Scope[1034][19](a2))
	{
		ACCU = Scope[1034][19](a3)
	}
	r1 = ACCU
	if (!ACCU)
	{
		ACCU = Scope[1034][19](a4)
	}
	r2 = ACCU
	r3 = ACCU
	if (a1 === "=")
	{
		if (r3)
		{
			a1 = ""
		}
	}
	ACCU = Scope[1037][2]["includePrerelease"]
	if (Scope[1037][2]["includePrerelease"])
	{
		ACCU = "-0"
	}
	else
	{
		ACCU = ""
	}
	a5 = ACCU
	if (r0)
	{
		if (a1 === "")
			|| (a1 === "<")
		{
			a0 = "<0.0.0-0"
		}
		else
		{
			a0 = "*"
		}
	}
	else
	{
		if (a1)
			&& (r3)
		{
			if (r1)
			{
				a3 = 0
			}
			a4 = 0
			if (a1 === "")
			{
				a1 = ">="
				if (r1)
				{
					a2 = (Number(a2) + 1)
					a3 = 0
					a4 = 0
				}
				else
				{
					a3 = (Number(a3) + 1)
					a4 = 0
				}
			}
			else
			{
				if (a1 === "<=")
				{
					a1 = "<"
					if (r1)
					{
						a2 = (Number(a2) + 1)
					}
					else
					{
						a3 = (Number(a3) + 1)
					}
				}
			}
			if (a1 === "<")
			{
				a5 = "-0"
			}
			r4 = String((a1 + a2))
			r4 = (r4 + ".")
			r4 = (r4 + String(a3))
			r4 = (r4 + ".")
			r4 = (r4 + String(a4))
			a0 = (r4 + String(a5))
		}
		else
		{
			if (r1)
			{
				r4 = ">="
				r4 = (r4 + String(a2))
				r4 = (r4 + ".0.0")
				r4 = (r4 + String(a5))
				r4 = (r4 + " <")
				r4 = (r4 + String((Number(a2) + 1)))
				a0 = (r4 + ".0.0-0")
			}
			else
			{
				if (r2)
				{
					r4 = ">="
					r4 = (r4 + String(a2))
					r4 = (r4 + ".")
					r4 = (r4 + String(a3))
					r4 = (r4 + ".0")
					r4 = (r4 + String(a5))
					r4 = (r4 + " <")
					r4 = (r4 + String(a2))
					r4 = (r4 + ".")
					r4 = (r4 + String((Number(a3) + 1)))
					a0 = (r4 + ".0-0")
				}
			}
		}
	}
	r5 = "xRange return"
	ACCU = Scope[1034][6](r5, a0)
	return a0
}
function func_unknown_704988(a0, a1)
{
	r0 = Scope[1034]
	Scope[1038][2] = a1
	r2 = "replaceXRanges"
	r3 = a0
	ACCU = Scope[1034][6](r2, r3, Scope[1038][2])
	r3 = a0[<invalid-map:696c7073]
	r5 = /\s+/
	r3 = r3(r5)
	r2 = r3[<invalid-map:70616d]
	r2 = r2(func_unknown_705039)
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ""
	return r1(r3)
}
function func_unknown_705039(a0)
{
	return Scope[1034][25](a0, Scope[1038][2])
}
function func_unknown_704328(a0, a1)
{
	r1 = Scope[1034]
	Scope[1039][2] = a0
	Scope[1039][3] = null
	r3 = "caret"
	r5 = a1
	ACCU = Scope[1034][6](r3, Scope[1039][2], r5)
	ACCU = a1["loose"]
	if (a1["loose"])
	{
		ACCU = Scope[1034][8][Scope[1034][9]["CARETLOOSE"]]
	}
	else
	{
		ACCU = Scope[1034][8][Scope[1034][9]["CARET"]]
	}
	r0 = ACCU
	ACCU = a1["includePrerelease"]
	if (a1["includePrerelease"])
	{
		ACCU = "-0"
	}
	else
	{
		ACCU = ""
	}
	Scope[1039][3] = ACCU
	return Scope[1039][2][<invalid-map:6c706572](r0, func_unknown_704443)
}
function func_unknown_704443(a0, a1, a2, a3, a4)
{
	r2 = "caret"
	r4 = a0
	r5 = a1
	r6 = a2
	r7 = a3
	r8 = a4
	ACCU = Scope[1034][6](r2, Scope[1039][2], r4, r5, r6, r7, r8)
	r0 = undefined
	if (Scope[1034][19](a1))
	{
		r0 = ""
	}
	else
	{
		if (Scope[1034][19](a2))
		{
			r1 = ">="
			r1 = (r1 + String(a1))
			r1 = (r1 + ".0.0")
			r1 = (r1 + String(Scope[1039][3]))
			r1 = (r1 + " <")
			r1 = (r1 + String((Number(a1) + 1)))
			r0 = (r1 + ".0.0-0")
		}
		else
		{
			if (Scope[1034][19](a3))
			{
				if (a1 === "0")
				{
					r1 = ">="
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String(a2))
					r1 = (r1 + ".0")
					r1 = (r1 + String(Scope[1039][3]))
					r1 = (r1 + " <")
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String((Number(a2) + 1)))
					r0 = (r1 + ".0-0")
				}
				else
				{
					r1 = ">="
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String(a2))
					r1 = (r1 + ".0")
					r1 = (r1 + String(Scope[1039][3]))
					r1 = (r1 + " <")
					r1 = (r1 + String((Number(a1) + 1)))
					r0 = (r1 + ".0.0-0")
				}
			}
			else
			{
				if (a4)
				{
					r2 = "replaceCaret pr"
					ACCU = Scope[1034][6](r2, a4)
					if (a1 === "0")
					{
						if (a2 === "0")
						{
							r1 = ">="
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String(a2))
							r1 = (r1 + ".")
							r1 = (r1 + String(a3))
							r1 = (r1 + "-")
							r1 = (r1 + String(a4))
							r1 = (r1 + " <")
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String(a2))
							r1 = (r1 + ".")
							r1 = (r1 + String((Number(a3) + 1)))
							r0 = (r1 + "-0")
						}
						else
						{
							r1 = ">="
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String(a2))
							r1 = (r1 + ".")
							r1 = (r1 + String(a3))
							r1 = (r1 + "-")
							r1 = (r1 + String(a4))
							r1 = (r1 + " <")
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String((Number(a2) + 1)))
							r0 = (r1 + ".0-0")
						}
					}
					else
					{
						r1 = ">="
						r1 = (r1 + String(a1))
						r1 = (r1 + ".")
						r1 = (r1 + String(a2))
						r1 = (r1 + ".")
						r1 = (r1 + String(a3))
						r1 = (r1 + "-")
						r1 = (r1 + String(a4))
						r1 = (r1 + " <")
						r1 = (r1 + String((Number(a1) + 1)))
						r0 = (r1 + ".0.0-0")
					}
				}
				else
				{
					r2 = "no pr"
					ACCU = Scope[1034][6](r2)
					if (a1 === "0")
					{
						if (a2 === "0")
						{
							r1 = ">="
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String(a2))
							r1 = (r1 + ".")
							r1 = (r1 + String(a3))
							r1 = (r1 + String(Scope[1039][3]))
							r1 = (r1 + " <")
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String(a2))
							r1 = (r1 + ".")
							r1 = (r1 + String((Number(a3) + 1)))
							r0 = (r1 + "-0")
						}
						else
						{
							r1 = ">="
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String(a2))
							r1 = (r1 + ".")
							r1 = (r1 + String(a3))
							r1 = (r1 + String(Scope[1039][3]))
							r1 = (r1 + " <")
							r1 = (r1 + String(a1))
							r1 = (r1 + ".")
							r1 = (r1 + String((Number(a2) + 1)))
							r0 = (r1 + ".0-0")
						}
					}
					else
					{
						r1 = ">="
						r1 = (r1 + String(a1))
						r1 = (r1 + ".")
						r1 = (r1 + String(a2))
						r1 = (r1 + ".")
						r1 = (r1 + String(a3))
						r1 = (r1 + " <")
						r1 = (r1 + String((Number(a1) + 1)))
						r0 = (r1 + ".0.0-0")
					}
				}
			}
		}
	}
	r2 = "caret return"
	ACCU = Scope[1034][6](r2, r0)
	return r0
}
function func_unknown_704272(a0, a1)
{
	r0 = Scope[1034]
	Scope[1040][2] = a1
	r4 = a0[<invalid-map:6d697274]
	r4 = r4()
	r3 = r4[<invalid-map:696c7073]
	r5 = /\s+/
	r3 = r3(r5)
	r2 = r3[<invalid-map:70616d]
	r2 = r2(func_unknown_704305)
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ""
	return r1(r3)
}
function func_unknown_704305(a0)
{
	return Scope[1034][23](a0, Scope[1040][2])
}
function func_unknown_703929(a0, a1)
{
	r1 = Scope[1034]
	Scope[1041][2] = a0
	ACCU = a1["loose"]
	if (a1["loose"])
	{
		ACCU = Scope[1034][8][Scope[1034][9]["TILDELOOSE"]]
	}
	else
	{
		ACCU = Scope[1034][8][Scope[1034][9]["TILDE"]]
	}
	r0 = ACCU
	return Scope[1041][2][<invalid-map:6c706572](r0, func_unknown_703999)
}
function func_unknown_703999(a0, a1, a2, a3, a4)
{
	r2 = "tilde"
	r4 = a0
	r5 = a1
	r6 = a2
	r7 = a3
	r8 = a4
	ACCU = Scope[1034][6](r2, Scope[1041][2], r4, r5, r6, r7, r8)
	r0 = undefined
	if (Scope[1034][19](a1))
	{
		r0 = ""
	}
	else
	{
		if (Scope[1034][19](a2))
		{
			r1 = ">="
			r1 = (r1 + String(a1))
			r1 = (r1 + ".0.0 <")
			r1 = (r1 + String((Number(a1) + 1)))
			r0 = (r1 + ".0.0-0")
		}
		else
		{
			if (Scope[1034][19](a3))
			{
				r1 = ">="
				r1 = (r1 + String(a1))
				r1 = (r1 + ".")
				r1 = (r1 + String(a2))
				r1 = (r1 + ".0 <")
				r1 = (r1 + String(a1))
				r1 = (r1 + ".")
				r1 = (r1 + String((Number(a2) + 1)))
				r0 = (r1 + ".0-0")
			}
			else
			{
				if (a4)
				{
					r2 = "replaceTilde pr"
					ACCU = Scope[1034][6](r2, a4)
					r1 = ">="
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String(a2))
					r1 = (r1 + ".")
					r1 = (r1 + String(a3))
					r1 = (r1 + "-")
					r1 = (r1 + String(a4))
					r1 = (r1 + " <")
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String((Number(a2) + 1)))
					r0 = (r1 + ".0-0")
				}
				else
				{
					r1 = ">="
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String(a2))
					r1 = (r1 + ".")
					r1 = (r1 + String(a3))
					r1 = (r1 + " <")
					r1 = (r1 + String(a1))
					r1 = (r1 + ".")
					r1 = (r1 + String((Number(a2) + 1)))
					r0 = (r1 + ".0-0")
				}
			}
		}
	}
	r2 = "tilde return"
	ACCU = Scope[1034][6](r2, r0)
	return r0
}
function func_unknown_703873(a0, a1)
{
	r0 = Scope[1034]
	Scope[1042][2] = a1
	r4 = a0[<invalid-map:6d697274]
	r4 = r4()
	r3 = r4[<invalid-map:696c7073]
	r5 = /\s+/
	r3 = r3(r5)
	r2 = r3[<invalid-map:70616d]
	r2 = r2(func_unknown_703906)
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ""
	return r1(r3)
}
function func_unknown_703906(a0)
{
	return Scope[1034][21](a0, Scope[1042][2])
}
function func_unknown_703833(a0)
{
	ACCU = !(a0)
	if (!!(a0))
	{
		r0 = a0[<invalid-map:6f4c6f74]
		r0 = r0()
		ACCU = r0 === "x"
		if (!r0 === "x")
		{
			ACCU = a0 === "*"
		}
	}
	return ACCU
}
function func_unknown_703716(a0, a1)
{
	r1 = "comp"
	r2 = a0
	r3 = a1
	ACCU = Scope[1034][6](r1, r2, r3)
	a0 = Scope[1034][22](a0, a1)
	r1 = "caret"
	ACCU = Scope[1034][6](r1, a0)
	a0 = Scope[1034][20](a0, a1)
	r1 = "tildes"
	ACCU = Scope[1034][6](r1, a0)
	a0 = Scope[1034][24](a0, a1)
	r1 = "xrange"
	ACCU = Scope[1034][6](r1, a0)
	a0 = Scope[1034][26](a0, a1)
	r1 = "stars"
	ACCU = Scope[1034][6](r1, a0)
	return a0
}
function func_unknown_703595(a0, a1)
{
	r2 = Scope[1034]
	Scope[1043][2] = a1
	Scope[1043][3] = null
	r0 = true
	r3 = a0[<invalid-map:63696c73]
	r1 = r3()
	r3 = r1[<invalid-map:706f70]
	Scope[1043][3] = r3()
	while (true)
	{
		if (!r0) break
		if (!r1["length"]) break
		r3 = r1[<invalid-map:72657665]
		r0 = r3(func_unknown_703672)
		r3 = r1[<invalid-map:706f70]
		Scope[1043][3] = r3()
	}
	return r0
}
function func_unknown_703672(a0)
{
	return Scope[1043][3]["intersects"](a0, Scope[1043][2])
}
function func_unknown_703577(a0)
{
	r0 = a0["value"]
	return r0 === ""
}
function func_unknown_703551(a0)
{
	r0 = a0["value"]
	return r0 === "<0.0.0-0"
}
function func_unknown_703209(a0)
{
	if (!a0)
	{
		return false
	}
	if (typeof(a0) == "string")
	{
		r1 = <context>
		try
		{
			r4 = this["options"]
			ACCU = Scope[1034][7]
			r3 = a0
			a0 = new Scope[1034][7](r3, r4)
		}
		catch
		{
			ACCU = null
			return false
		}
	}
	r0 = 0
	while (true)
	{
		r2 = this["set"]
		if (!r0 < r2["length"]) break
		r2 = this["set"]
		r2 = r2[r0]
		r4 = this["options"]
		r3 = a0
		if (!Scope[1034][29](r2, r3, r4)) continue
		return true
		r0++
		r0 = r0
	}
	return false
}
function func_unknown_703037(a0, a1)
{
	r0 = Scope[1035]
	Scope[1044][3] = a0
	Scope[1044][2] = a1
	if (!Scope[1044][3] instanceof Scope[1035][2])
	{
		r2 = "a Range is required"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r2 = this["set"]
	r1 = r2[<invalid-map:656d6f73]
	return r1(func_unknown_703128)
}
function func_unknown_703128(a0)
{
	r0 = Scope[1044]
	Scope[1045][2] = a0
	ACCU = Scope[1034][17](Scope[1045][2], Scope[1044][2])
	if (Scope[1034][17](Scope[1045][2], Scope[1044][2]))
	{
		ACCU = Scope[1044][3]["set"][<invalid-map:656d6f73](func_unknown_703150)
	}
	return ACCU
}
function func_unknown_703150(a0)
{
	r0 = Scope[1045]
	Scope[1046][2] = a0
	ACCU = Scope[1034][17](Scope[1046][2], Scope[1044][2])
	if (Scope[1034][17](Scope[1046][2], Scope[1044][2]))
	{
		ACCU = Scope[1045][2][<invalid-map:72657665](func_unknown_703169)
	}
	return ACCU
}
function func_unknown_703169(a0)
{
	r0 = Scope[1046]
	Scope[1047][2] = a0
	return Scope[1046][2][<invalid-map:72657665](func_unknown_703180)
}
function func_unknown_703180(a0)
{
	return Scope[1047][2]["intersects"](a0, Scope[1044][2])
}
function func_unknown_702239(a0)
{
	r11 = Scope[1035]
	Scope[1048][2] = this
	ACCU = Scope[1048][2]["options"]["includePrerelease"]
	if (Scope[1048][2]["options"]["includePrerelease"])
	{
		ACCU = Scope[1034][13]
	}
	r12 = ACCU
	ACCU = Scope[1048][2]["options"]["loose"]
	if (Scope[1048][2]["options"]["loose"])
	{
		ACCU = Scope[1034][14]
	}
	r12 = (r12 | ACCU)
	r12 = (r12 + ":")
	r0 = (r12 + a0)
	r1 = Scope[1034][3]["get"](r0)
	if (Scope[1034][3]["get"](r0))
	{
		return r1
	}
	ACCU = Scope[1048][2]["options"]["loose"]
	if (Scope[1048][2]["options"]["loose"])
	{
		ACCU = Scope[1034][8][Scope[1034][9]["HYPHENRANGELOOSE"]]
	}
	else
	{
		ACCU = Scope[1034][8][Scope[1034][9]["HYPHENRANGE"]]
	}
	r3 = ACCU
	r12 = a0[<invalid-map:6c706572]
	r15 = Scope[1034][28](Scope[1048][2]["options"]["includePrerelease"])
	a0 = r12(r3, r15)
	r13 = "hyphen replace"
	ACCU = Scope[1034][6](r13, a0)
	r12 = a0[<invalid-map:6c706572]
	a0 = r12(Scope[1034][8][Scope[1034][9]["COMPARATORTRIM"]], Scope[1034][10])
	r13 = "comparator trim"
	ACCU = Scope[1034][6](r13, a0)
	r12 = a0[<invalid-map:6c706572]
	a0 = r12(Scope[1034][8][Scope[1034][9]["TILDETRIM"]], Scope[1034][11])
	r13 = "tilde trim"
	ACCU = Scope[1034][6](r13, a0)
	r12 = a0[<invalid-map:6c706572]
	a0 = r12(Scope[1034][8][Scope[1034][9]["CARETTRIM"]], Scope[1034][12])
	r13 = "caret trim"
	ACCU = Scope[1034][6](r13, a0)
	r16 = a0[<invalid-map:696c7073]
	r18 = ""
	r16 = r16(r18)
	r15 = r16[<invalid-map:70616d]
	r15 = r15(func_unknown_702662)
	r14 = r15[<invalid-map:6e696f6a]
	r16 = ""
	r14 = r14(r16)
	r13 = r14[<invalid-map:696c7073]
	r15 = /\s+/
	r13 = r13(r15)
	r12 = r13[<invalid-map:70616d]
	r4 = r12(func_unknown_702711)
	if (Scope[1048][2]["options"]["loose"])
	{
		r12 = r4[<invalid-map:746c6966]
		r4 = r12(func_unknown_702748)
	}
	r13 = "range list"
	ACCU = Scope[1034][6](r13, r4)
	r5 = new Map(r0)
	r12 = r4[<invalid-map:70616d]
	r6 = r12(func_unknown_702870)
	r13 = GetIterator(r6)
	r12 = r13["next"]
	r14 = false
	ACCU = null
	r17 = null
	r18 = <context>
	try
	{
		while (true)
		{
			r14 = true
			r19 = r12()
			if (r19["done"]) break
			r19 = r19["value"]
			r14 = false
			r7 = r19
			r10 = r7
			if (Scope[1034][15](r7))
			{
				[0][0] = r10
				r16 = [0]
				r15 = 1
				break
				r19 = r5["set"]
				r21 = r10["value"]
				ACCU = r19(r21, r10)
			}
			ACCU = -1
			r16 = -1
			r15 = -1
		}
	}
	catch
	{
		r16 = ACCU
		r15 = 0
		r17 = null
	}
	if (!r14)
	{
		r19 = <context>
		try
		{
			if (!r13["return"] == undefined)
			{
				r20 = r13["return"]
				ACCU = r20()
			}
			catch {}
		}
	}
	switch (r15)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r17
		throw r16
	}
	case (1):
	{
		return r16
	}
	r12 = r5["size"]
	if (r12 > 1)
	{
		r12 = r5["has"]
		r14 = ""
		if (r12(r14))
		{
			r12 = r5[<invalid-map:656c6564]
			r14 = ""
			ACCU = r12(r14)
		}
	}
	r14 = r5[<invalid-map:756c6176]
	r8 = Array.from(r14())
	ACCU = Scope[1034][3]["set"](r0, r8)
	return r8
}
