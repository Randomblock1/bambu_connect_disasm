function func_unknown_702870(a0)
{
	ACCU = Scope[1034][5]
	r1 = a0
	return new Scope[1034][5](r1, Scope[1048][2]["options"])
}
function func_unknown_702748(a0)
{
	r1 = "loose invalid filter"
	r2 = a0
	ACCU = Scope[1034][6](r1, r2, Scope[1048][2]["options"])
	r0 = a0[<invalid-map:6374616d]
	//ToBoolean
	return r0(Scope[1034][8][Scope[1034][9]["COMPARATORLOOSE"]])
}
function func_unknown_702711(a0)
{
	return Scope[1034][27](a0, Scope[1048][2]["options"])
}
function func_unknown_702662(a0)
{
	return Scope[1034][18](a0, Scope[1048][2]["options"])
}
function func_unknown_702208()
{
	return this["range"]
}
function func_unknown_702179()
{
	return this["range"]
}
function func_unknown_701925()
{
	if (this["formatted"] == undefined)
	{
		this["formatted"] = ""
		r0 = 0
		while (true)
		{
			r4 = this["set"]
			if (!r0 < r4["length"]) break
			if (r0 > 0)
			{
				r4 = this["formatted"]
				r5 = (r4 + "||")
				this["formatted"] = (r4 + "||")
				ACCU = r5
			}
			r3 = this["set"]
			r1 = r3[r0]
			r2 = 0
			while (true)
			{
				if (!r2 < r1["length"]) continue
				if (r2 > 0)
				{
					r4 = this["formatted"]
					r5 = (r4 + "")
					this["formatted"] = (r4 + "")
					ACCU = r5
				}
				r4 = this["formatted"]
				r7 = r1[r2]
				r6 = r7["toString"]
				r6 = r6()
				r5 = r6[<invalid-map:6d697274]
				this["formatted"] = (r4 + r5())
				r2++
				r2 = r2
			}
			r0++
			r0 = r0
		}
	}
	return this["formatted"]
}
function func_unknown_701201(a0, a1)
{
	r4 = Scope[1035]
	Scope[1049][2] = this
	a1 = Scope[1034][4](a1)
	if (a0 instanceof Scope[1035][2])
	{
		r5 = a0["loose"]
		//ToBoolean
		if (r5 === a1["loose"])
		r5 = a0["includePrerelease"]
		//ToBoolean
		ACCU = r5 === a1["includePrerelease"]
			&& (r5 === a1["includePrerelease"])
		{
			ACCU = a0
		}
		else
		{
			r6 = a0["raw"]
			ACCU = Scope[1035][2]
			r7 = a1
			ACCU = new Scope[1035][2](r6, r7)
		}
		return ACCU
	}
	if (a0 instanceof Scope[1034][5])
	{
		Scope[1049][2]["raw"] = a0["value"]
		[0][0] = a0
		[0][0] = [0]
		Scope[1049][2]["set"] = [0]
		Scope[1049][2]["formatted"] = undefined
		return Scope[1049][2]
	}
	Scope[1049][2]["options"] = a1
	//ToBoolean
	Scope[1049][2]["loose"] = a1["loose"]
	//ToBoolean
	Scope[1049][2]["includePrerelease"] = a1["includePrerelease"]
	r7 = a0[<invalid-map:6d697274]
	r7 = r7()
	r6 = r7[<invalid-map:6c706572]
	r9 = ""
	Scope[1049][2]["raw"] = r6(Scope[1034][2], r9)
	r10 = "||"
	r8 = Scope[1049][2]["raw"][<invalid-map:696c7073](r10)
	r7 = r8[<invalid-map:70616d]
	r9 = func_unknown_701556
	r7 = r7(func_unknown_701556)
	r6 = r7[<invalid-map:746c6966]
	Scope[1049][2]["set"] = r6(func_unknown_701593)
	if (!Scope[1049][2]["set"]["length"])
	{
		r6 = "Invalid SemVer Range:"
		r6 = (r6 + String(Scope[1049][2]["raw"]))
		ACCU = TypeError
		throw new TypeError(r6)
	}
	if (Scope[1049][2]["set"]["length"] > 1)
	{
		r6 = Scope[1049][2]["set"][<invalid-map:746c6966]
		r8 = func_unknown_701750
		Scope[1049][2]["set"] = Scope[1049][2]["set"][<invalid-map:746c6966](func_unknown_701750)
		if (Scope[1049][2]["set"]["length"] === 0)
		{
			r6 = [0]
			[0][0] = Scope[1049][2]["set"][0]
			Scope[1049][2]["set"] = [0]
		}
		else
		{
			r5 = Scope[1049][2]["set"]["length"]
			if (Scope[1049][2]["set"]["length"] > 1)
			{
				r6 = GetIterator(Scope[1049][2]["set"])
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
						r0 = r12
						r3 = r0
						r12 = r12["length"]
						if (!r12 === 1) continue
						r13 = r3[0]
						if (!Scope[1034][16](r13)) continue
						[0][0] = r3
						ACCU = [0]
						Scope[1049][2]["set"] = [0]
						break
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
			}
		}
	}
	Scope[1049][2]["formatted"] = undefined
	return undefined
}
function func_unknown_701750(a0)
{
	r1 = a0[0]
	return !(Scope[1034][15](r1))
}
function func_unknown_701593(a0)
{
	return a0["length"]
}
function func_unknown_701556(a0)
{
	r2 = a0[<invalid-map:6d697274]
	r2 = r2()
	return Scope[1049][2]["parseRange"](r2)
}
function func_unknown_688927(a0, a1, a2)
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
	r7 = ACCU
	ACCU = r7["ignoreNonConfigurable"]
	if (r7["ignoreNonConfigurable"] == undefined)
	{
		ACCU = false
	}
	r2 = ACCU
	r4 = r0["name"]
	r9 = <invalid-map:6c666552["ownKeys"](r1)
	r8 = GetIterator(r9)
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
			r3 = r14
			r6 = r3
			r15 = r0
			r16 = r1
			r17 = r3
			r18 = r2
			ACCU = Scope[1][1097](r15, r16, r17, r18)
		}
		ACCU = -1
		r11 = -1
		r10 = -1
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
	if (r10 === 0)
	{
		ACCU = r12
		throw r11
	}
	ACCU = Scope[1][1099](r0, r1)
	r8 = r0
	r9 = r1
	r10 = r4
	ACCU = Scope[1][1103](r8, r9, r10)
	return r0
}
function func_unknown_671767(a0)
{
	r1 = Scope[1]
	Scope[1050][2] = this
	Scope[1050][3] = a0
	[0, 0, 0, 0, 0, 0, 0, 0][0] = Scope[1][1082]
	[0, 0, 0, 0, 0, 0, 0, 0][1] = Scope[1][1083]
	[0, 0, 0, 0, 0, 0, 0, 0][2] = Scope[1][1084]
	[0, 0, 0, 0, 0, 0, 0, 0][3] = Scope[1][1085]
	[0, 0, 0, 0, 0, 0, 0, 0][4] = Scope[1][1086]
	[0, 0, 0, 0, 0, 0, 0, 0][5] = func_unknown_671878(Scope[1050][2], Scope[1][1087])
	[0, 0, 0, 0, 0, 0, 0, 0][6] = Scope[1][1088]
	[0, 0, 0, 0, 0, 0, 0, 0][7] = func_unknown_671878(Scope[1050][2], Scope[1][1089])
	ACCU = [0, 0, 0, 0, 0, 0, 0, 0][<invalid-map:45726f66](func_unknown_671827)
	return Scope[1050][2]
}
function func_unknown_671827(a0)
{
	r3 = undefined
	r2 = a0
	return Scope[1050][2]["addMetaSchema"](r2, r3, false)
}
function func_unknown_671878(a0, a1)
{
	ACCU = Scope[1050][3]
	if (Scope[1050][3])
	{
		r0 = a0["$dataMetaSchema"]
		ACCU = r0(a1, Scope[1][1090])
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_655350(a0, a1)
{
	r3 = Scope[1]
	Scope[1051][2] = a0
	Scope[1051][3] = null
	Scope[1051][4] = null
	Scope[1051][5] = null
	Scope[1051][6] = func_unknown_655754
	Scope[1051][3] = Scope[1051][2]["gen"]
	Scope[1051][4] = Scope[1051][2]["it"]
	r4 = a1[0]
	if (!r4 === "#")
	{
		r5 = "\""
		r5 = (r5 + String(Scope[1051][2]["keyword"]))
		r5 = (r5 + "\" only supports hash fragment reference")
		ACCU = Error
		throw new Error(r5)
	}
	r4 = a1[<invalid-map:63696c73]
	Scope[1051][5] = r4(1)
	if (Scope[1051][4]["allErrors"])
	{
		ACCU = func_unknown_655556()
	}
	else
	{
		r6 = "valid"
		r2 = Scope[1051][3]["let"](r6, false)
		ACCU = func_unknown_655556(r2)
		ACCU = Scope[1051][2]["ok"](r2)
	}
	return undefined
}
function func_unknown_655754(a0, a1)
{
	r0 = Scope[1051]
	Scope[1052][3] = a0
	Scope[1052][2] = a1
	ACCU = Scope[1052][2]
	if (Scope[1052][2])
	{
		ACCU = func_unknown_655769
	}
	else
	{
		ACCU = func_unknown_655820
	}
	return ACCU
}
function func_unknown_655820()
{
	return Scope[1][1061]["callRef"](Scope[1051][2], Scope[1052][3])
}
function func_unknown_655769()
{
	return Scope[1051][3]["block"](func_unknown_655781)
}
function func_unknown_655781()
{
	ACCU = Scope[1][1061]["callRef"](Scope[1051][2], Scope[1052][3])
	ACCU = Scope[1051][3]["let"](Scope[1052][2], true)
	return undefined
}
function func_unknown_655556(a0)
{
	if (Scope[1051][4]["schemaEnv"]["root"]["dynamicAnchors"][Scope[1051][5]])
	{
		r3 = "_v"
		r7 = Scope[1][1059]["getProperty"](Scope[1051][5])
		r4 = Scope[1][1059]["_"](<TemplateObjectDescription, Scope[1][1060]["default"]["dynamicAnchors"], r7)
		r0 = Scope[1051][3]["let"](r3, r4)
		r4 = Scope[1051][6](r0, a0)
		r5 = Scope[1051][6](Scope[1051][4]["validateName"], a0)
		r3 = r0
		ACCU = Scope[1051][3]["if"](r3, r4, r5)
	}
	else
	{
		r1 = Scope[1051][6](Scope[1051][4]["validateName"], a0)
		ACCU = r1()
	}
	return undefined
}
function func_unknown_654907(a0)
{
	r9 = a0["it"]
	r0 = r9["schemaEnv"]
	r1 = r9["schema"]
	r2 = r9[<undefined]
	r9 = r0["root"]
	r3 = r9["root"]
	r4 = r9["baseId"]
	r5 = r9["localRefs"]
	r6 = r9["meta"]
	r9 = r2["opts"]
	r7 = r9["schemaId"]
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value}["schema"] = r1
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value}["schemaId"] = r7
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value}["root"] = r3
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value}["baseId"] = r4
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value}["localRefs"] = r5
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value}["meta"] = r6
	ACCU = Scope[1][1055]["SchemaEnv"]
	r8 = new Scope[1][1055]["SchemaEnv"]({"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value, "meta": <uninitialized_value})
	ACCU = Scope[1][1055]["compileSchema"][<invalid-map:6c6c6163](r2, r8)
	return Scope[1][1056]["getValidate"](a0, r8)
}
function func_unknown_654656(a0, a1)
{
	r1 = Scope[1]
	Scope[1053][2] = null
	Scope[1053][3] = null
	Scope[1053][4] = null
	Scope[1053][2] = a0["gen"]
	r0 = a0["it"]
	r2 = r0["schemaEnv"]
	r2 = r2["root"]
	r2 = r2["dynamicAnchors"]
	r2[a1] = true
	r5 = Scope[1][1053]["getProperty"](a1)
	Scope[1053][3] = Scope[1][1053]["_"](<TemplateObjectDescription, Scope[1][1054]["default"]["dynamicAnchors"], r5)
	r2 = r0["errSchemaPath"]
	ACCU = r2 === "#"
	if (r2 === "#")
	{
		ACCU = r0["validateName"]
	}
	else
	{
		ACCU = Scope[1][1058](a0)
	}
	Scope[1053][4] = ACCU
	r4 = Scope[1][1053]["_"](<TemplateObjectDescription, Scope[1053][3])
	ACCU = Scope[1053][2]["if"](r4, func_unknown_654857)
	return undefined
}
function func_unknown_654857()
{
	return Scope[1053][2][<invalid-map:69737361](Scope[1053][3], Scope[1053][4])
}
function func_unknown_654210(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0] = Scope[1][1047]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][1] = Scope[1][1048]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][2] = Scope[1][1049]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][3] = Scope[1][1050]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][4] = Scope[1][1051]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][5] = Scope[1][1052]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][6] = Scope[1][1043]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][7] = Scope[1][1044]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][8] = Scope[1][1042]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][9] = Scope[1][1045]["default"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][10] = Scope[1][1046]["default"]
	if (r0)
	{
		ACCU = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][<invalid-map:68737570](Scope[1][1038]["default"], Scope[1][1040]["default"])
	}
	else
	{
		ACCU = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][<invalid-map:68737570](Scope[1][1037]["default"], Scope[1][1039]["default"])
	}
	ACCU = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][<invalid-map:68737570](Scope[1][1041]["default"])
	return [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
}
function func_unknown_653697(a0, a1)
{
	r1 = a0["schema"]
	r0 = r1[a1]
	ACCU = !(r1[a1] === undefined)
	if (!(r1[a1] === undefined))
	{
		ACCU = !(Scope[1][1034]["alwaysValidSchema"](a0, r0))
	}
	return ACCU
}
function func_unknown_641588(a0, a1, a2)
{
	r3 = Scope[1]
	Scope[1054][2] = null
	Scope[1054][3] = null
	Scope[1054][4] = null
	Scope[1054][2] = a0
	Scope[1054][3] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = Scope[1054][2]["schema"]
	}
	else
	{
		ACCU = a2
	}
	Scope[1054][4] = ACCU
	r4 = Scope[1054]
	Scope[1055][2] = null
	Scope[1055][3] = null
	Scope[1055][4] = null
	Scope[1055][5] = null
	Scope[1055][6] = null
	Scope[1055][2] = Scope[1054][2]["gen"]
	Scope[1055][3] = Scope[1054][2]["keyword"]
	Scope[1055][4] = Scope[1054][2]["it"]
	ACCU = func_unknown_641977(Scope[1054][2]["parentSchema"])
	if (Scope[1055][4]["opts"]["unevaluated"])
	{
		if (Scope[1054][4]["length"])
		{
			if (!(Scope[1055][4]["items"] === true))
			{
				r6 = Scope[1][1005]["mergeEvaluated"]["items"](Scope[1055][2], Scope[1054][4]["length"], Scope[1055][4]["items"])
				Scope[1055][4]["items"] = Scope[1][1005]["mergeEvaluated"]["items"](Scope[1055][2], Scope[1054][4]["length"], Scope[1055][4]["items"])
				ACCU = r6
			}
		}
	}
	r7 = "valid"
	Scope[1055][5] = Scope[1055][2]["name"](r7)
	r7 = "len"
	r8 = Scope[1][1004]["_"](<TemplateObjectDescription, Scope[1054][2]["data"])
	Scope[1055][6] = Scope[1055][2]["const"](r7, r8)
	ACCU = Scope[1054][4][<invalid-map:45726f66](func_unknown_641833)
	ACCU = Scope[1054]
	return undefined
}
function func_unknown_641833(a0, a1)
{
	r0 = Scope[1055]
	Scope[1056][2] = a1
	if (!Scope[1][1005]["alwaysValidSchema"](Scope[1055][4], a0))
	{
		r3 = Scope[1][1004]["_"](<TemplateObjectDescription, Scope[1055][6], Scope[1056][2])
		ACCU = Scope[1055][2]["if"](r3, func_unknown_641900)
		ACCU = Scope[1054][2]["ok"](Scope[1055][5])
	}
	return undefined
}
function func_unknown_641900()
{
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}["keyword"] = Scope[1055][3]
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}["schemaProp"] = Scope[1056][2]
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}["dataProp"] = Scope[1056][2]
	return Scope[1054][2]["subschema"]({"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}, Scope[1055][5])
}
function func_unknown_641977(a0)
{
	ACCU = Scope[1054][4]["length"] === a0["minItems"]
	if (Scope[1054][4]["length"] === a0["minItems"])
	{
		ACCU = Scope[1054][4]["length"] === a0["maxItems"]
		if (!Scope[1054][4]["length"] === a0["maxItems"])
		{
			r5 = a0[Scope[1054][3]]
			ACCU = r5 === false
		}
	}
	r3 = ACCU
	if (Scope[1055][4]["opts"]["strictTuples"])
	{
		if (!r3)
		{
			r5 = "\""
			r5 = (r5 + String(Scope[1055][3]))
			r5 = (r5 + "\" is")
			r5 = (r5 + String(Scope[1054][4]["length"]))
			r5 = (r5 + "-tuple, but minItems or maxItems/")
			r5 = (r5 + String(Scope[1054][3]))
			r5 = (r5 + " are not specified or different at path \"")
			r5 = (r5 + String(Scope[1055][4]["errSchemaPath"]))
			r4 = (r5 + "\"")
			r7 = r4
			ACCU = Scope[1][1005]["checkStrictMode"](Scope[1055][4], r7, Scope[1055][4]["opts"]["strictTuples"])
		}
	}
	return undefined
}
function func_unknown_640675(a0, a1)
{
	r2 = Scope[1]
	Scope[1057][3] = a0
	Scope[1057][2] = a1
	Scope[1057][4] = null
	Scope[1057][5] = null
	Scope[1057][6] = null
	Scope[1057][7] = null
	Scope[1057][8] = func_unknown_641019
	Scope[1057][4] = Scope[1057][3]["gen"]
	Scope[1057][5] = Scope[1057][3]["keyword"]
	Scope[1057][6] = Scope[1057][3]["it"]
	Scope[1057][6]["items"] = true
	r5 = "len"
	r6 = Scope[1][1001]["_"](<TemplateObjectDescription, Scope[1057][3]["data"])
	Scope[1057][7] = Scope[1057][4]["const"](r5, r6)
	if (Scope[1057][3]["schema"] === false)
	{
		{"len": <uninitialized_value}["len"] = Scope[1057][2]["length"]
		ACCU = Scope[1057][3]["setParams"]({"len": <uninitialized_value})
		r5 = Scope[1][1001]["_"](<TemplateObjectDescription, Scope[1057][7], Scope[1057][2]["length"])
		ACCU = Scope[1057][3]["pass"](r5)
	}
	else
	{
		if (typeof(Scope[1057][3]["schema"]) == "object")
		{
			if (!Scope[1][1002]["alwaysValidSchema"](Scope[1057][6], Scope[1057][3]["schema"]))
			{
				r3 = Scope[1057]
				Scope[1058][2] = null
				r6 = "valid"
				r7 = Scope[1][1001]["_"](<TemplateObjectDescription, Scope[1057][7], Scope[1057][2]["length"])
				Scope[1058][2] = Scope[1057][4]["var"](r6, r7)
				r6 = Scope[1][1001]["not"](Scope[1058][2])
				ACCU = Scope[1057][4]["if"](r6, func_unknown_640991)
				ACCU = Scope[1057][3]["ok"](Scope[1058][2])
				ACCU = Scope[1057]
			}
		}
	}
	return undefined
}
function func_unknown_640991()
{
	return Scope[1057][8](Scope[1058][2])
}
function func_unknown_641019(a0)
{
	r0 = Scope[1057]
	Scope[1059][2] = a0
	r3 = "i"
	ACCU = Scope[1057][4]["forRange"](r3, Scope[1057][2]["length"], Scope[1057][7], func_unknown_641049)
	return undefined
}
function func_unknown_641049(a0)
{
	{"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["keyword"] = Scope[1057][5]
	{"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataProp"] = a0
	{"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataPropType"] = Scope[1][1002]["Type"]["Num"]
	ACCU = Scope[1057][3]["subschema"]({"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, Scope[1059][2])
	if (!Scope[1057][6]["allErrors"])
	{
		r2 = Scope[1][1001]["not"](Scope[1059][2])
		ACCU = Scope[1057][4]["if"](r2, func_unknown_641148)
	}
	return undefined
}
function func_unknown_641148()
{
	return Scope[1057][4]["break"]()
}
function func_unknown_633090(a0)
{
	r0 = a0["length"]
	r1 = 0
	r2 = 0
	r3 = undefined
	while (true)
	{
		if (!r2 < r0) break
		r1++
		r1 = r1
		r4 = a0[<invalid-map:72616863]
		r6 = Number(r2)
		Number(r2)++
		r2 = Number(r2)
		r3 = r4(r6)
		if (!r3 >= 55296) continue
		if (!r3 <= 56319) continue
		if (!r2 < r0) continue
		r4 = a0[<invalid-map:72616863]
		r3 = r4(r2)
		r4 = (r4(r2) & 64512)
		if (!r4 === 56320) continue
		r4 = Number(r2)
		Number(r2)++
		r2 = Number(r2)
		ACCU = r4
	}
	return r1
}
function func_unknown_630323(a0, a1, a2, a3)
{
	r3 = Scope[1]
	Scope[1060][4] = a0
	Scope[1060][3] = a1
	Scope[1060][2] = a2
	Scope[1060][5] = null
	Scope[1060][6] = null
	Scope[1060][7] = null
	Scope[1060][8] = null
	Scope[1060][9] = null
	Scope[1060][10] = func_unknown_630827
	Scope[1060][11] = func_unknown_631052
	Scope[1060][5] = Scope[1060][4]["gen"]
	Scope[1060][6] = Scope[1060][4]["it"]
	Scope[1060][7] = Scope[1060][6]["allErrors"]
	Scope[1060][8] = Scope[1060][6]["schemaEnv"]
	ACCU = Scope[1060][6]["opts"]["passContext"]
	if (Scope[1060][6]["opts"]["passContext"])
	{
		ACCU = Scope[1][973]["default"]["this"]
	}
	else
	{
		ACCU = Scope[1][972]["nil"]
	}
	Scope[1060][9] = ACCU
	if (a3)
	{
		ACCU = func_unknown_630447()
	}
	else
	{
		ACCU = func_unknown_630755()
	}
	return undefined
}
function func_unknown_631052(a0)
{
	if (!Scope[1060][6]["opts"]["unevaluated"])
	{
		return undefined
	}
	ACCU = Scope[1060][2] == null
	if (Scope[1060][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1060][2][<invalid-map:696c6176]
	}
	r0 = ACCU
	if (ACCU == null)
	ACCU = r0
		|| (r0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["evaluated"]
	}
	r1 = ACCU
	if (!Scope[1060][6]["props"] === true)
	{
		if (r1)
			&& (!r1["dynamicProps"])
		{
			if (!(r1["props"] === undefined))
			{
				r8 = r1["props"]
				r5 = Scope[1][975]["mergeEvaluated"]["props"](Scope[1060][5], r8, Scope[1060][6]["props"])
				Scope[1060][6]["props"] = Scope[1][975]["mergeEvaluated"]["props"](Scope[1060][5], r8, Scope[1060][6]["props"])
				ACCU = r5
			}
		}
		else
		{
			r6 = "props"
			r7 = Scope[1][972]["_"](<TemplateObjectDescription, a0)
			r3 = Scope[1060][5]["var"](r6, r7)
			r8 = r3
			Scope[1060][6]["props"] = Scope[1][975]["mergeEvaluated"]["props"](Scope[1060][5], r8, Scope[1060][6]["props"], Scope[1][972]["Name"])
		}
	}
	if (!Scope[1060][6]["items"] === true)
	{
		if (r1)
			&& (!r1["dynamicItems"])
		{
			if (!(r1["items"] === undefined))
			{
				r8 = r1["items"]
				r5 = Scope[1][975]["mergeEvaluated"]["items"](Scope[1060][5], r8, Scope[1060][6]["items"])
				Scope[1060][6]["items"] = Scope[1][975]["mergeEvaluated"]["items"](Scope[1060][5], r8, Scope[1060][6]["items"])
				ACCU = r5
			}
		}
		else
		{
			r6 = "items"
			r7 = Scope[1][972]["_"](<TemplateObjectDescription, a0)
			r2 = Scope[1060][5]["var"](r6, r7)
			r8 = r2
			Scope[1060][6]["items"] = Scope[1][975]["mergeEvaluated"]["items"](Scope[1060][5], r8, Scope[1060][6]["items"], Scope[1][972]["Name"])
		}
	}
	return undefined
}
function func_unknown_630827(a0)
{
	r0 = Scope[1][972]["_"](<TemplateObjectDescription, a0)
	r7 = r0
	r9 = r7
	r4 = Scope[1][972]["_"](<TemplateObjectDescription, Scope[1][973]["default"]["vErrors"], r7, Scope[1][973]["default"]["vErrors"], r9)
	ACCU = Scope[1060][5][<invalid-map:69737361](Scope[1][973]["default"]["vErrors"], r4)
	r4 = Scope[1][972]["_"](<TemplateObjectDescription, Scope[1][973]["default"]["vErrors"])
	ACCU = Scope[1060][5][<invalid-map:69737361](Scope[1][973]["default"]["errors"], r4)
	return undefined
}
function func_unknown_630755()
{
	r2 = Scope[1][971]["callValidateCode"](Scope[1060][4], Scope[1060][3], Scope[1060][9])
	ACCU = Scope[1060][4]["result"](r2, func_unknown_630798, func_unknown_630807)
	return undefined
}
function func_unknown_630807()
{
	return Scope[1060][10](Scope[1060][3])
}
function func_unknown_630798()
{
	return Scope[1060][11](Scope[1060][3])
}
function func_unknown_630447()
{
	r0 = Scope[1060]
	Scope[1061][2] = null
	if (!Scope[1060][8]["$async"])
	{
		r2 = "async schema referenced by sync schema"
		ACCU = Error
		throw new Error(r2)
	}
	r3 = "valid"
	Scope[1061][2] = Scope[1060][5]["let"](r3)
	ACCU = Scope[1060][5]["try"](func_unknown_630550, func_unknown_630637)
	ACCU = Scope[1060][4]["ok"](Scope[1061][2])
	return undefined
}
function func_unknown_630637(a0)
{
	r0 = Scope[1061]
	Scope[1062][2] = a0
	r3 = Scope[1][972]["_"](<TemplateObjectDescription, Scope[1062][2], Scope[1060][6]["ValidationError"])
	ACCU = Scope[1060][5]["if"](r3, func_unknown_630696)
	ACCU = Scope[1060][10](Scope[1062][2])
	if (!Scope[1060][7])
	{
		ACCU = Scope[1060][5][<invalid-map:69737361](Scope[1061][2], false)
	}
	return undefined
}
function func_unknown_630696()
{
	return Scope[1060][5]["throw"](Scope[1062][2])
}
function func_unknown_630550()
{
	r4 = Scope[1][971]["callValidateCode"](Scope[1060][4], Scope[1060][3], Scope[1060][9])
	r2 = Scope[1][972]["_"](<TemplateObjectDescription, r4)
	ACCU = Scope[1060][5]["code"](r2)
	ACCU = Scope[1060][11](Scope[1060][3])
	if (!Scope[1060][7])
	{
		ACCU = Scope[1060][5][<invalid-map:69737361](Scope[1061][2], true)
	}
	return undefined
}
function func_unknown_630159(a0, a1)
{
	r0 = a0["gen"]
	ACCU = a1[<invalid-map:696c6176]
	if (a1[<invalid-map:696c6176])
	{
		r1 = r0["scopeValue"]
		r3 = <invalid-map:696c6176
		{"ref": <uninitialized_value}["ref"] = a1[<invalid-map:696c6176]
		ACCU = r1(r3, {"ref": <uninitialized_value})
	}
	else
	{
		r3 = r0["scopeValue"]
		r5 = "wrapper"
		{"ref": <uninitialized_value}["ref"] = a1
		r3 = r3(r5, {"ref": <uninitialized_value})
		ACCU = Scope[1][972]["_"](<TemplateObjectDescription, r3)
	}
	return ACCU
}
function func_unknown_614862(a0, a1)
{
	r10 = {}
	r0 = Object[<invalid-map:69737361](r10, a1)
	{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"] = undefined
	{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["userinfo"] = undefined
	{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["port"] = undefined
	{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["query"] = undefined
	{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"] = undefined
	r8 = a0[<invalid-map:65646e69]
	r10 = "%"
	r8 = r8(r10)
	r2 = !(r8 === -1)
	r3 = false
	r8 = r0["reference"]
	if (r8 === "suffix")
	{
		ACCU = r0["scheme"]
		if (r0["scheme"])
		{
			r8 = r0["scheme"]
			ACCU = (r8 + ":")
		}
		else
		{
			ACCU = ""
		}
		r8 = ACCU
		r8 = (r8 + "//")
		a0 = (r8 + a0)
	}
	r8 = a0[<invalid-map:6374616d]
	r4 = r8(Scope[1][967])
	if (r8(Scope[1][967]))
	{
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"] = r4[1]
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["userinfo"] = r4[3]
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] = r4[4]
		r10 = r4[5]
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["port"] = <invalid-map:73726170(r10, 10)
		ACCU = r4[6]
		if (!r4[6])
		{
			ACCU = ""
		}
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["path"] = ACCU
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["query"] = r4[7]
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"] = r4[8]
		if (<invalid-map:614e7369({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["port"]))
		{
			r9 = r4[5]
			{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["port"] = r4[5]
			ACCU = r9
		}
		if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"])
		{
			r6 = Scope[1][958]({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"])
			r8 = r6["isIPV4"]
			if (r8 === false)
			{
				r9 = r6["host"]
				r7 = Scope[1][957](r9, {"isIPV4": <false})
				r10 = r7["host"]
				r9 = r10[<invalid-map:6f4c6f74]
				{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] = r9()
				r3 = r7["isIPV6"]
			}
			else
			{
				{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] = r6["host"]
				r3 = true
			}
		}
		if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"] == undefined)
			&& ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["userinfo"] == undefined)
			&& ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] == undefined)
			&& ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["port"] == undefined)
			&& (!{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["path"])
			&& ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["query"] == undefined)
		{
			r9 = "same-document"
			{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["reference"] = "same-document"
			ACCU = r9
		}
		else
		{
			if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"] == undefined)
			{
				r9 = "relative"
				{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["reference"] = "relative"
				ACCU = r9
			}
			else
			{
				if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"] == undefined)
				{
					r9 = "absolute"
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["reference"] = "absolute"
					ACCU = r9
				}
				else
				{
					r9 = "uri"
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["reference"] = "uri"
					ACCU = r9
				}
			}
		}
		if (r0["reference"])
		{
			r8 = r0["reference"]
			if (!(r8 === "suffix"))
			{
				r8 = r0["reference"]
				if (!(r8 === {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["reference"]))
				{
					ACCU = {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"]
					if (!{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"])
					{
						r9 = "URI is not a"
						r9 = (r9 + r0["reference"])
						ACCU = (r9 + " reference.")
					}
					r9 = ACCU
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"] = ACCU
					ACCU = r9
				}
			}
		}
		ACCU = r0["scheme"]
		if (!r0["scheme"])
		{
			ACCU = {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"]
			if (!{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"])
			{
				ACCU = ""
			}
		}
		r10 = ACCU
		r9 = r10[<invalid-map:6f4c6f74]
		r5 = Scope[1][962][r9()]
		if (!r0["unicodeSupport"])
		{
			if (!r5)
				|| (!r5["unicodeSupport"])
			{
				if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"])
				{
					if (r0["domainHost"])
						|| (r5)
						&& (r5["domainHost"])
					{
						if (r3 === false)
						{
							ACCU = Scope[1][966]({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"])
							if (Scope[1][966]({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"]))
							{
								r8 = <context>
								try
								{
									r12 = {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"][<invalid-map:6f4c6f74]()
									ACCU = <undefined["domainToASCII"](r12)
									{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] = <undefined["domainToASCII"](r12)
								}
								catch
								{
									r9 = ACCU
									ACCU = null
									r9 = Scope[1]
									ACCU = {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"]
									if (!{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"])
									{
										r11 = "Host's domain name can not be converted to ASCII:"
										ACCU = (r11 + Scope[1063][2])
									}
									{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"] = ACCU
									ACCU = Scope[1]
								}
							}
						}
					}
				}
			}
		}
		ACCU = !(r5)
		if (!!(r5))
		{
			ACCU = r5
			if (r5)
			{
				ACCU = !(r5["skipNormalize"])
			}
		}
		if (ACCU)
		{
			if (r2)
			{
				if (!({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"] === undefined))
				{
					r9 = <invalid-map:73656e75({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"])
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"] = <invalid-map:73656e75({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["scheme"])
					ACCU = r9
				}
			}
			if (r2)
			{
				if (!({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] === undefined))
				{
					r9 = <invalid-map:73656e75({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"])
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"] = <invalid-map:73656e75({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["host"])
					ACCU = r9
				}
			}
			if (!({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["path"] === undefined))
			{
				if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["path"]["length"])
				{
					r10 = <invalid-map:73656e75({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["path"])
					r9 = <invalid-map:61637365(r10)
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["path"] = <invalid-map:61637365(r10)
					ACCU = r9
				}
			}
			if (!({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"] === undefined))
			{
				if ({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"]["length"])
				{
					r10 = <invalid-map:6f636564({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"])
					r9 = <invalid-map:6f636e65(r10)
					{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["fragment"] = <invalid-map:6f636e65(r10)
					ACCU = r9
				}
			}
		}
		if (r5)
		{
			if (r5[<invalid-map:73726170])
			{
				r8 = r5[<invalid-map:73726170]
				ACCU = r8({"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}, r0)
			}
		}
	}
	else
	{
		ACCU = {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"]
		if (!{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"])
		{
			ACCU = "URI can not be parsed."
		}
		{"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}["error"] = ACCU
	}
	return {"scheme": <uninitialized_value, "userinfo": <uninitialized_value, "host": "", "port": <uninitialized_value, "path": "", "query": <uninitialized_value, "fragment": <uninitialized_value}
}
