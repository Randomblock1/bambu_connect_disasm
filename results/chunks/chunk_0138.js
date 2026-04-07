function func_unknown_601001(a0, a1)
{
	r13 = Scope[1]
	Scope[1066][2] = null
	r0 = a0
	Scope[1066][2] = a1["dataLevel"]
	r1 = a1["dataNames"]
	r2 = a1["dataPathArr"]
	r4 = undefined
	r5 = undefined
	if (a0 === "")
	{
		return Scope[1][883]["default"]["rootData"]
	}
	r14 = r0[0]
	if (r14 === "/")
	{
		if (!Scope[1][918][<invalid-map:74736574](r0))
		{
			r15 = "Invalid JSON-pointer:"
			r15 = (r15 + String(r0))
			ACCU = Error
			throw new Error(r15)
		}
		r4 = r0
		r5 = Scope[1][883]["default"]["rootData"]
	}
	else
	{
		r11 = Scope[1][919]["exec"](r0)
		if (!Scope[1][919]["exec"](r0))
		{
			r15 = "Invalid JSON-pointer:"
			r15 = (r15 + String(r0))
			ACCU = Error
			throw new Error(r15)
		}
		r12 = Number(r11[1])
		r4 = r11[2]
		if (r4 === "#")
		{
			if (r12 >= Scope[1066][2])
			{
				r16 = "property/index"
				r15 = func_unknown_601586(r16, r12)
				ACCU = Error
				throw new Error(r15)
			}
			return r2[(Scope[1066][2] - r12)]
		}
		if (r12 > Scope[1066][2])
		{
			r16 = "data"
			r15 = func_unknown_601586(r16, r12)
			ACCU = Error
			throw new Error(r15)
		}
		r5 = r1[(Scope[1066][2] - r12)]
		if (!r4)
		{
			return r5
		}
	}
	r6 = r5
	r14 = r4[<invalid-map:696c7073]
	r16 = "/"
	r7 = r14(r16)
	r15 = GetIterator(r7)
	r14 = r15["next"]
	r16 = false
	ACCU = null
	r19 = null
	r20 = <context>
	try
	{
		while (true)
		{
			r16 = true
			r21 = r14()
			if (r21["done"]) break
			r21 = r21["value"]
			r16 = false
			r3 = r21
			r10 = r3
			if (!r21) continue
			r25 = Scope[None][885]["unescapeJsonPointer"](r10)
			r24 = Scope[None][882]["getProperty"](r25)
			r23 = r5
			r5 = Scope[None][882]["_"](<TemplateObjectDescription, r23, r24)
			r23 = r6
			r24 = r5
			ACCU = Scope[None][882]["_"](<TemplateObjectDescription, r23, r24)
			r6 = Scope[None][882]["_"](<TemplateObjectDescription, r23, r24)
		}
		ACCU = -1
		r18 = -1
		r17 = -1
	}
	catch
	{
		r18 = ACCU
		r17 = 0
		r19 = null
	}
	if (!r16)
	{
		r21 = <context>
		try
		{
			if (!r15["return"] == undefined)
			{
				r22 = r15["return"]
				ACCU = r22()
			}
			catch {}
		}
	}
	if (r17 === 0)
	{
		ACCU = r19
		throw r18
	}
	return r6
}
function func_unknown_601586(a0, a1)
{
	r0 = "Cannot access"
	r0 = (r0 + String(a0))
	r0 = (r0 + "")
	r0 = (r0 + String(a1))
	r0 = (r0 + " levels up, current level is")
	return (r0 + String(Scope[1066][2]))
}
function func_unknown_600724(a0, a1, a2, a3)
{
	ACCU = Scope[1][916]
	r2 = a0
	r3 = a2
	r4 = a1
	r0 = new Scope[1][916](r2, r3, r4)
	r1 = "code"
	if (r1 in a2)
	{
		r1 = a2["code"]
		ACCU = r1(r0, a3)
	}
	else
	{
		if (r0["$data"])
			&& (a2[<invalid-map:696c6176])
		{
			ACCU = Scope[1][880]["funcKeywordCode"](r0, a2)
		}
		else
		{
			r1 = "macro"
			if (r1 in a2)
			{
				ACCU = Scope[1][880]["macroKeywordCode"](r0, a2)
			}
			else
			{
				ACCU = a2[<invalid-map:706d6f63]
				if (!a2[<invalid-map:706d6f63])
				{
					ACCU = a2[<invalid-map:696c6176]
				}
				if (ACCU)
				{
					ACCU = Scope[1][880]["funcKeywordCode"](r0, a2)
				}
			}
		}
	}
	return undefined
}
function func_unknown_597374(a0, a1)
{
	r1 = a0["schemaEnv"]
	r1 = r1["baseId"]
	r0 = (r1 + a0["errSchemaPath"])
	r2 = " at \""
	r2 = (r2 + String(r0))
	r1 = a1
	a1 = (a1 + (r2 + "\" (strictTypes)"))
	r4 = a0["opts"]
	r4 = r4["strictTypes"]
	r2 = a0
	r3 = a1
	ACCU = Scope[1][885]["checkStrictMode"](r2, r3, r4)
	return undefined
}
function func_unknown_597232(a0, a1)
{
	r0 = []
	r6 = a0["dataTypes"]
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
			r1 = r11
			r3 = r1
			if (Scope[1][913](a1, r1))
			{
				r11 = r0[<invalid-map:68737570]
				ACCU = r11(r3)
				continue
				r11 = a1[<invalid-map:6c636e69]
				r13 = "integer"
				if (!r11(r13)) continue
				if (!r3 === "number") continue
				r11 = r0[<invalid-map:68737570]
				r13 = "integer"
				ACCU = r11(r13)
			}
			ACCU = -1
			r8 = -1
			r7 = -1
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
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	a0["dataTypes"] = r0
	return undefined
}
function func_unknown_597157(a0, a1)
{
	r0 = a0[<invalid-map:6c636e69]
	ACCU = r0(a1)
	if (!r0(a1))
	{
		ACCU = a1 === "integer"
		if (a1 === "integer")
		{
			r0 = a0[<invalid-map:6c636e69]
			r2 = "number"
			ACCU = r0(r2)
		}
	}
	return ACCU
}
function func_unknown_597082(a0, a1)
{
	r0 = a0[<invalid-map:6c636e69]
	ACCU = r0(a1)
	if (!r0(a1))
	{
		ACCU = a1 === "number"
		if (a1 === "number")
		{
			r0 = a0[<invalid-map:6c636e69]
			r2 = "integer"
			ACCU = r0(r2)
		}
	}
	return ACCU
}
function func_unknown_596835(a0, a1)
{
	r6 = Scope[1]
	Scope[1067][2] = a1
	r7 = a0[<undefined]
	r7 = r7["RULES"]
	r0 = r7[<invalid-map:6c6c61]
	if (!r7[<invalid-map:6c6c61] == undefined)
	{
		r7 = Generator(ToObject(r7[<invalid-map:6c6c61]))
		r11 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r7.next().value == undefined) continue
			r1 = r7.next().value
			r3 = r7.next().value
			//GetEnumeratedKeyedProperty
			r4 = r1
			if (!typeof(r1) == "object") continue
			r13 = a0["schema"]
			if (!Scope[None][877]["shouldUseRule"](r13, r4)) continue
			r12 = r4["definition"]
			r5 = r12["type"]
			if (!r5["length"]) continue
			r12 = r5[<invalid-map:656d6f73]
			if (!!(r12(func_unknown_596999))) continue
			r14 = "missing type \""
			r15 = r5[<invalid-map:6e696f6a]
			r17 = ","
			r14 = (r14 + String(r15(r17)))
			r14 = (r14 + "\" for keyword \"")
			r14 = (r14 + String(r3))
			r14 = (r14 + "\"")
			ACCU = Scope[None][915](a0, r14)
			ACCU = GeneratorStep(r11)
		}
	}
	return undefined
}
function func_unknown_596999(a0)
{
	return Scope[1][912](Scope[1067][2], a0)
}
function func_unknown_596713(a0, a1)
{
	r0 = a1["length"]
	if (r0 > 1)
	{
		r0 = a1["length"]
		ACCU = r0 === 2
		if (r0 === 2)
		{
			r0 = a1[<invalid-map:6c636e69]
			r2 = "null"
			ACCU = r0(r2)
		}
		if (!(ACCU))
		{
			r2 = "use allowUnionTypes to allow union type keyword"
			ACCU = Scope[1][915](a0, r2)
		}
	}
	return undefined
}
function func_unknown_596524(a0, a1)
{
	r0 = Scope[1]
	Scope[1068][2] = a0
	if (a1["length"])
	{
		if (!Scope[1068][2]["dataTypes"]["length"])
		{
			Scope[1068][2]["dataTypes"] = a1
			return undefined
		}
		r1 = a1[<invalid-map:45726f66]
		ACCU = r1(func_unknown_596598)
		ACCU = Scope[1][914](Scope[1068][2], a1)
	}
	return undefined
}
function func_unknown_596598(a0)
{
	if (!Scope[1][913](Scope[1068][2]["dataTypes"], a0))
	{
		r2 = "type \""
		r2 = (r2 + String(a0))
		r2 = (r2 + "\" not allowed by context \"")
		r5 = ","
		r2 = (r2 + String(Scope[1068][2]["dataTypes"][<invalid-map:6e696f6a](r5)))
		r2 = (r2 + "\"")
		ACCU = Scope[1][915](Scope[1068][2], r2)
	}
	return undefined
}
function func_unknown_596408(a0, a1)
{
	r0 = a0["schemaEnv"]
	if (!r0["meta"])
	{
		r0 = a0["opts"]
		if (!!(r0["strictTypes"]))
		{
			ACCU = Scope[1][909](a0, a1)
			r0 = a0["opts"]
			if (!r0["allowUnionTypes"])
			{
				ACCU = Scope[1][910](a0, a1)
			}
			r2 = a0["dataTypes"]
			ACCU = Scope[1][911](a0, r2)
		}
	}
	return undefined
}
function func_unknown_596210(a0, a1)
{
	r2 = Scope[1]
	Scope[1069][3] = a0
	Scope[1069][2] = a1
	Scope[1069][4] = null
	Scope[1069][4] = Scope[1069][3]["schema"]
	r1 = Scope[1069][3]["opts"]["useDefaults"]
	if (Scope[1069][3]["opts"]["useDefaults"])
	{
		ACCU = Scope[1][879]["assignDefaults"](Scope[1069][3], Scope[1069][2]["type"])
	}
	ACCU = Scope[1069][3]["gen"]["block"](func_unknown_596304)
	return undefined
}
function func_unknown_596304()
{
	r4 = GetIterator(Scope[1069][2]["rules"])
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
			if (!Scope[1][877]["shouldUseRule"](Scope[1069][4], r0)) continue
			r12 = r2["keyword"]
			r13 = r2["definition"]
			ACCU = Scope[1][917](Scope[1069][3], r12, r13, Scope[1069][2]["type"])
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
	return undefined
}
function func_unknown_595670(a0, a1, a2, a3)
{
	r1 = Scope[1]
	Scope[1070][5] = a0
	Scope[1070][4] = a1
	Scope[1070][3] = a2
	Scope[1070][2] = a3
	Scope[1070][6] = null
	Scope[1070][7] = null
	Scope[1070][8] = null
	Scope[1070][9] = null
	Scope[1070][10] = null
	Scope[1070][11] = null
	Scope[1070][12] = func_unknown_595955
	Scope[1070][6] = Scope[1070][5]["gen"]
	Scope[1070][7] = Scope[1070][5]["schema"]
	Scope[1070][8] = Scope[1070][5]["data"]
	Scope[1070][9] = Scope[1070][5]["allErrors"]
	Scope[1070][10] = Scope[1070][5]["opts"]
	Scope[1070][11] = Scope[1070][5][<undefined]["RULES"]
	if (Scope[1070][7]["$ref"])
	{
		if (Scope[1070][10]["ignoreKeywordsWithRef"])
			|| (!Scope[1][885]["schemaHasRulesButRef"](Scope[1070][7], Scope[1070][11]))
		{
			ACCU = Scope[1070][6]["block"](func_unknown_595830)
			return undefined
		}
	}
	if (!Scope[1070][10]["jtd"])
	{
		ACCU = Scope[1][908](Scope[1070][5], Scope[1070][4])
	}
	ACCU = Scope[1070][6]["block"](func_unknown_595900)
	return undefined
}
function func_unknown_595900()
{
	r4 = GetIterator(Scope[1070][11]["rules"])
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
			ACCU = Scope[1070][12](r0)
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
	ACCU = Scope[1070][12](Scope[1070][11]["post"])
	return undefined
}
function func_unknown_595830()
{
	r2 = "$ref"
	return Scope[1][917](Scope[1070][5], r2, Scope[1070][11][<invalid-map:6c6c61]["$ref"]["definition"])
}
function func_unknown_595955(a0)
{
	if (Scope[1][877]["shouldUseGroup"](Scope[1070][7], a0))
	{
		if (a0["type"])
		{
			r3 = a0["type"]
			r2 = Scope[1][878]["checkDataType"](r3, Scope[1070][8], Scope[1070][10]["strictNumbers"])
			ACCU = Scope[1070][6]["if"](r2)
			ACCU = Scope[1][907](Scope[1070][5], a0)
			if (Scope[1070][4]["length"] === 1)
			{
				if (Scope[1070][4][0] === a0["type"])
				{
					if (Scope[1070][3])
					{
						ACCU = Scope[1070][6]["else"]()
						ACCU = Scope[1][878]["reportTypeError"](Scope[1070][5])
					}
				}
			}
			ACCU = Scope[1070][6]["endIf"]()
		}
		else
		{
			ACCU = Scope[1][907](Scope[1070][5], a0)
		}
		if (!Scope[1070][9])
		{
			ACCU = Scope[1070][2]
			if (!Scope[1070][2])
			{
				ACCU = 0
			}
			r5 = ACCU
			r2 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["errors"], r5)
			ACCU = Scope[1070][6]["if"](r2)
		}
	}
	return undefined
}
function func_unknown_595511(a0)
{
	r0 = a0["gen"]
	r1 = a0["evaluated"]
	r2 = a0["props"]
	r3 = a0["items"]
	if (r2 instanceof Scope[1][882]["Name"])
	{
		r4 = r0[<invalid-map:69737361]
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, r1)
		ACCU = r4(r6, r2)
	}
	if (r3 instanceof Scope[1][882]["Name"])
	{
		r4 = r0[<invalid-map:69737361]
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, r1)
		ACCU = r4(r6, r3)
	}
	return undefined
}
function func_unknown_595171(a0)
{
	r3 = Scope[1]
	Scope[1071][2] = null
	Scope[1071][3] = null
	Scope[1071][2] = a0["gen"]
	r0 = a0["schemaEnv"]
	r1 = a0["validateName"]
	Scope[1071][3] = a0["ValidationError"]
	r2 = a0["opts"]
	if (r0["$async"])
	{
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["errors"])
		ACCU = Scope[1071][2]["if"](r6, func_unknown_595293, func_unknown_595323)
	}
	else
	{
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, r1)
		ACCU = Scope[1071][2][<invalid-map:69737361](r6, Scope[1][883]["default"]["vErrors"])
		if (r2["unevaluated"])
		{
			ACCU = Scope[1][905](a0)
		}
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["errors"])
		ACCU = Scope[1071][2]["return"](r6)
	}
	return undefined
}
