function func_unknown_649177(a0)
{
	return !(Scope[1][1023]["alwaysValidSchema"](Scope[255][4], Scope[255][3][a0]))
}
function func_unknown_649523(a0)
{
	{"keyword": "properties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}["schemaProp"] = a0
	{"keyword": "properties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}["dataProp"] = a0
	ACCU = Scope[255][2]["subschema"]({"keyword": "properties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value}, Scope[255][5])
	return undefined
}
function func_unknown_649442(a0)
{
	ACCU = Scope[255][4]["opts"]["useDefaults"]
	if (Scope[255][4]["opts"]["useDefaults"])
	{
		ACCU = !(Scope[255][4]["compositeRule"])
		if (!(Scope[255][4]["compositeRule"]))
		{
			ACCU = !(Scope[255][3][a0]["default"] === undefined)
		}
	}
	return ACCU
}
function func_unknown_647243(a0)
{
	r2 = Scope[1]
	Scope[256][2] = a0
	Scope[256][3] = null
	Scope[256][4] = null
	Scope[256][5] = null
	Scope[256][6] = null
	Scope[256][7] = null
	Scope[256][8] = null
	Scope[256][9] = null
	Scope[256][10] = null
	Scope[256][11] = null
	Scope[256][12] = func_unknown_647707
	Scope[256][13] = func_unknown_648012
	Scope[256][14] = func_unknown_648062
	Scope[256][15] = func_unknown_648434
	Scope[256][3] = Scope[256][2]["gen"]
	Scope[256][4] = Scope[256][2]["schema"]
	Scope[256][5] = Scope[256][2]["parentSchema"]
	Scope[256][6] = Scope[256][2]["data"]
	Scope[256][7] = Scope[256][2]["it"]
	if (!Scope[256][2]["errsCount"])
	{
		r4 = "ajv implementation error"
		ACCU = Error
		throw new Error(r4)
	}
	Scope[256][8] = Scope[256][7]["allErrors"]
	Scope[256][9] = Scope[256][7]["opts"]
	Scope[256][7]["props"] = true
	if (!Scope[256][9]["removeAdditional"] === <invalid-map:6c6c61)
	{
		if (Scope[1][1020]["alwaysValidSchema"](Scope[256][7], Scope[256][4]))
		{
			return undefined
		}
	}
	Scope[256][10] = Scope[1][1017]["allSchemaProperties"](Scope[256][5]["properties"])
	Scope[256][11] = Scope[1][1017]["allSchemaProperties"](Scope[256][5]["patternProperties"])
	ACCU = func_unknown_647626()
	r5 = Scope[1][1018]["_"](<TemplateObjectDescription, Scope[256][2]["errsCount"], Scope[1][1019]["default"]["errors"])
	ACCU = Scope[256][2]["ok"](r5)
	return undefined
}
function func_unknown_648434(a0, a1, a2)
{
	{"keyword": "additionalProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataProp"] = a0
	{"keyword": "additionalProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataPropType"] = Scope[1][1020]["Type"]["Str"]
	if (a2 === false)
	{
		ACCU = Object[<invalid-map:69737361]({"keyword": "additionalProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, {"compositeRule": <true, "createErrors": <false, "allErrors": <false})
	}
	ACCU = Scope[256][2]["subschema"]({"keyword": "additionalProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, a1)
	return undefined
}
function func_unknown_648062(a0)
{
	r1 = Scope[256]
	Scope[257][2] = a0
	if (Scope[256][9]["removeAdditional"] === <invalid-map:6c6c61)
		|| (Scope[256][9]["removeAdditional"])
		&& (Scope[256][4] === false)
	{
		ACCU = Scope[256][13](Scope[257][2])
		return undefined
	}
	if (Scope[256][4] === false)
	{
		{"additionalProperty": <uninitialized_value}["additionalProperty"] = Scope[257][2]
		ACCU = Scope[256][2]["setParams"]({"additionalProperty": <uninitialized_value})
		ACCU = Scope[256][2]["error"]()
		if (!Scope[256][8])
		{
			ACCU = Scope[256][3]["break"]()
		}
		return undefined
	}
	if (typeof(Scope[256][4]) == "object")
	{
		if (!Scope[1][1020]["alwaysValidSchema"](Scope[256][7], Scope[256][4]))
		{
			r4 = "valid"
			r0 = Scope[256][3]["name"](r4)
			if (Scope[256][9]["removeAdditional"] === "failing")
			{
				r4 = r0
				ACCU = Scope[256][15](Scope[257][2], r4, false)
				r4 = Scope[1][1018]["not"](r0)
				ACCU = Scope[256][3]["if"](r4, func_unknown_648354)
			}
			else
			{
				ACCU = Scope[256][15](Scope[257][2], r0)
				if (!Scope[256][8])
				{
					r4 = Scope[1][1018]["not"](r0)
					ACCU = Scope[256][3]["if"](r4, func_unknown_648407)
				}
			}
		}
	}
	return undefined
}
function func_unknown_648407()
{
	return Scope[256][3]["break"]()
}
function func_unknown_648354()
{
	ACCU = Scope[256][2]["reset"]()
	ACCU = Scope[256][13](Scope[257][2])
	return undefined
}
function func_unknown_648012(a0)
{
	r5 = a0
	r2 = Scope[1][1018]["_"](<TemplateObjectDescription, Scope[256][6], r5)
	ACCU = Scope[256][3]["code"](r2)
	return undefined
}
function func_unknown_647707(a0)
{
	r2 = Scope[256]
	Scope[258][2] = a0
	r0 = undefined
	if (Scope[256][10]["length"] > 8)
	{
		r6 = "properties"
		r1 = Scope[1][1020]["schemaRefOrVal"](Scope[256][7], Scope[256][5]["properties"], r6)
		r5 = r1
		r0 = Scope[1][1017]["isOwnProperty"](Scope[256][3], r5, Scope[258][2])
	}
	else
	{
		if (Scope[256][10]["length"])
		{
			r4 = undefined
			r5 = Scope[256][10][<invalid-map:70616d](func_unknown_647856)
			r0 = Scope[1][1018][<invalid-map:726f].call(r4, ...r5)
		}
		else
		{
			r0 = Scope[1][1018]["nil"]
		}
	}
	if (Scope[256][11]["length"])
	{
		r4 = undefined
		r6 = Scope[256][11][<invalid-map:70616d](func_unknown_647935)
		r5 = r0
		r0 = Scope[1][1018][<invalid-map:726f].call(r4, r5, ...r6)
	}
	return Scope[1][1018]["not"](r0)
}
function func_unknown_647935(a0)
{
	r2 = Scope[1][1017]["usePattern"](Scope[256][2], a0)
	return Scope[1][1018]["_"](<TemplateObjectDescription, r2, Scope[258][2])
}
function func_unknown_647856(a0)
{
	r3 = a0
	return Scope[1][1018]["_"](<TemplateObjectDescription, Scope[258][2], r3)
}
function func_unknown_647626()
{
	r2 = "key"
	ACCU = Scope[256][3]["forIn"](r2, Scope[256][6], func_unknown_647645)
	return undefined
}
function func_unknown_647645(a0)
{
	r0 = Scope[256]
	Scope[259][2] = a0
	if (!Scope[256][10]["length"])
		&& (!Scope[256][11]["length"])
	{
		ACCU = Scope[256][14](Scope[259][2])
	}
	else
	{
		r3 = Scope[256][12](Scope[259][2])
		ACCU = Scope[256][3]["if"](r3, func_unknown_647685)
	}
	return undefined
}
function func_unknown_647685()
{
	return Scope[256][14](Scope[259][2])
}
function func_unknown_647043(a0)
{
	r0 = a0["params"]
	r3 = r0["additionalProperty"]
	return Scope[1][1018]["_"](<TemplateObjectDescription, r3)
}
function func_unknown_646554(a0)
{
	r2 = Scope[1]
	Scope[260][2] = a0
	Scope[260][3] = null
	Scope[260][4] = null
	Scope[260][5] = null
	Scope[260][3] = Scope[260][2]["gen"]
	Scope[260][4] = Scope[260][2]["it"]
	if (Scope[1][1016]["alwaysValidSchema"](Scope[260][4], Scope[260][2]["schema"]))
	{
		return undefined
	}
	r5 = "valid"
	Scope[260][5] = Scope[260][3]["name"](r5)
	r5 = "key"
	ACCU = Scope[260][3]["forIn"](r5, Scope[260][2]["data"], func_unknown_646674)
	ACCU = Scope[260][2]["ok"](Scope[260][5])
	return undefined
}
function func_unknown_646674(a0)
{
	{"propertyName": <uninitialized_value}["propertyName"] = a0
	ACCU = Scope[260][2]["setParams"]({"propertyName": <uninitialized_value})
	{"keyword": "propertyNames", "data": <uninitialized_value, "dataTypes": ["string"], "propertyName": <uninitialized_value, "compositeRule": <true}["data"] = a0
	{"keyword": "propertyNames", "data": <uninitialized_value, "dataTypes": ["string"], "propertyName": <uninitialized_value, "compositeRule": <true}["propertyName"] = a0
	ACCU = Scope[260][2]["subschema"]({"keyword": "propertyNames", "data": <uninitialized_value, "dataTypes": ["string"], "propertyName": <uninitialized_value, "compositeRule": <true}, Scope[260][5])
	r2 = Scope[1][1015]["not"](Scope[260][5])
	ACCU = Scope[260][3]["if"](r2, func_unknown_646828)
	return undefined
}
function func_unknown_646828()
{
	ACCU = Scope[260][2]["error"](true)
	if (!Scope[260][4]["allErrors"])
	{
		ACCU = Scope[260][3]["break"]()
	}
	return undefined
}
function func_unknown_646408(a0)
{
	r0 = a0["params"]
	r3 = r0["propertyName"]
	return Scope[1][1015]["_"](<TemplateObjectDescription, r3)
}
function func_unknown_644738(a0)
{
	r1 = Scope[1]
	Scope[261][2] = null
	Scope[261][3] = null
	Scope[261][4] = null
	Scope[261][5] = func_unknown_645329
	Scope[261][6] = func_unknown_645468
	Scope[261][7] = func_unknown_645958
	r5 = "__esModule"
	r4 = a0
	ACCU = Object["defineProperty"](r4, r5, {"value": <true})
	r5 = undefined
	a0["error"] = undefined
	a0["validatePropertyDeps"] = r5
	a0["validateSchemaDeps"] = r5
	Scope[261][2] = Scope[1][795]
	Scope[261][3] = Scope[1][798]
	Scope[261][4] = Scope[1][839]
	{"message": <uninitialized_value, "params": <uninitialized_value}["message"] = func_unknown_644888
	{"message": <uninitialized_value, "params": <uninitialized_value}["params"] = func_unknown_645046
	a0["error"] = {"message": <uninitialized_value, "params": <uninitialized_value}
	{"keyword": "dependencies", "type": "object", "schemaType": "object", "error": <uninitialized_value, "code": <uninitialized_value}["error"] = a0["error"]
	{"keyword": "dependencies", "type": "object", "schemaType": "object", "error": <uninitialized_value, "code": <uninitialized_value}["code"] = func_unknown_645283
	a0["validatePropertyDeps"] = Scope[261][6]
	a0["validateSchemaDeps"] = Scope[261][7]
	a0["default"] = {"keyword": "dependencies", "type": "object", "schemaType": "object", "error": <uninitialized_value, "code": <uninitialized_value}
	return undefined
}
function func_unknown_645283(a0)
{
	r2 = Scope[261][5](a0)
	r4 = GetIterator(r2)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		if (!false)
		r5 = true
		r10 = r3()
		ACCU = r10["done"]
			&& (!r10["done"])
		{
			r10 = r10["value"]
			r5 = false
			ACCU = r10
		}
		else
		{
			r0 = undefined
			if (!r5)
			r5 = true
			r10 = r3()
				&& (!r10["done"])
			{
				r10 = r10["value"]
				r5 = false
				ACCU = r10
			}
			else
			{
				r1 = undefined
				r7 = -1
				r6 = -1
			}
		}
	}
	catch
	{
		r7 = ACCU
		r6 = 0
		r8 = null
	}
	if (!r5)
	{
		r11 = <context>
		try
		{
			if (!r4["return"] == undefined)
			{
				r12 = r4["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r6 === 0)
	{
		ACCU = r8
		throw r7
	}
	ACCU = Scope[261][6](a0, r0)
	ACCU = Scope[261][7](a0, r1)
	return undefined
}
function func_unknown_645046(a0)
{
	r5 = a0["params"]
	r0 = r5["property"]
	r1 = r5["depsCount"]
	r2 = r5["deps"]
	r3 = r5["missingProperty"]
	r6 = r0
	r7 = r3
	r8 = r1
	r9 = r2
	return Scope[261][2]["_"](<TemplateObjectDescription, r6, r7, r8, r9)
}
function func_unknown_644888(a0)
{
	r5 = a0["params"]
	r0 = r5["property"]
	r1 = r5["depsCount"]
	r2 = r5["deps"]
	ACCU = r1 === 1
	if (r1 === 1)
	{
		ACCU = "property"
	}
	else
	{
		ACCU = "properties"
	}
	r3 = ACCU
	r6 = r3
	r7 = r2
	r8 = r0
	return Scope[261][2]["str"](<TemplateObjectDescription, r6, r7, r8)
}
function func_unknown_645958(a0, a1)
{
	r5 = Scope[261]
	Scope[262][2] = null
	Scope[262][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[262][2]["schema"]
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	r6 = Scope[262]
	Scope[263][2] = null
	Scope[263][3] = null
	Scope[263][4] = null
	Scope[263][2] = Scope[262][2]["gen"]
	r2 = Scope[262][2]["data"]
	Scope[263][3] = Scope[262][2]["keyword"]
	r3 = Scope[262][2]["it"]
	r7 = Scope[263][2]["name"]
	r9 = "valid"
	Scope[263][4] = Scope[263][2]["name"](r9)
	if (!r0 == undefined)
	{
		r7 = Generator(ToObject(r0))
		r11 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r7.next().value == undefined) continue
			r1 = r7.next().value
			r12 = Scope[263]
			Scope[264][2] = null
			Scope[264][2] = r1
			r15 = r0[Scope[264][2]]
			if (Scope[None][3]["alwaysValidSchema"](r3, r15)) continue
			r19 = r3["opts"]
			r19 = r19["ownProperties"]
			r17 = r2
			r15 = Scope[None][4]["propertyInData"](Scope[263][2], r17, Scope[264][2], r19)
			ACCU = Scope[263][2]["if"](r15, func_unknown_646133, func_unknown_646214)
			ACCU = Scope[None][2]["ok"](Scope[263][4])
			ACCU = Scope[263]
			ACCU = GeneratorStep(r11)
		}
	}
	ACCU = Scope[262]
	return undefined
}
function func_unknown_646214()
{
	return Scope[263][2]["var"](Scope[263][4], true)
}
function func_unknown_646133()
{
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value}["keyword"] = Scope[263][3]
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value}["schemaProp"] = Scope[264][2]
	r0 = Scope[262][2]["subschema"]({"keyword": <uninitialized_value, "schemaProp": <uninitialized_value}, Scope[263][4])
	ACCU = Scope[262][2]["mergeValidEvaluated"](r0, Scope[263][4])
	return undefined
}
function func_unknown_645468(a0, a1)
{
	r9 = Scope[261]
	Scope[265][2] = null
	Scope[265][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[265][2]["schema"]
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	r2 = Scope[265][2]["gen"]
	r3 = Scope[265][2]["data"]
	r4 = Scope[265][2]["it"]
	r10 = Object["keys"](r0)
	r10 = r10["length"]
	if (r10 === 0)
	{
		return undefined
	}
	r10 = Scope[265][2]["gen"]["let"]
	r12 = "missing"
	r5 = Scope[265][2]["gen"]["let"](r12)
	if (!r0 == undefined)
	{
		r10 = Generator(ToObject(r0))
		r14 = 0
		while (true)
		{
			//JumpIfForInDoneConstant
			if (r10.next().value == undefined) continue
			r1 = r10.next().value
			r7 = r10.next().value
			r15 = Scope[265]
			Scope[266][2] = null
			//GetEnumeratedKeyedProperty
			Scope[266][2] = r1
			if (Scope[266][2]["length"] === 0)
			{
				ACCU = Scope[265]
				continue
			}
			r20 = r4["opts"]
			r20 = r20["ownProperties"]
			r17 = r2
			r18 = r3
			r19 = r7
			r8 = Scope[None][4]["propertyInData"](r17, r18, r19, r20)
			{"property": <uninitialized_value, "depsCount": <uninitialized_value, "deps": <uninitialized_value}["property"] = r7
			{"property": <uninitialized_value, "depsCount": <uninitialized_value, "deps": <uninitialized_value}["depsCount"] = Scope[266][2]["length"]
			r21 = ","
			{"property": <uninitialized_value, "depsCount": <uninitialized_value, "deps": <uninitialized_value}["deps"] = Scope[266][2][<invalid-map:6e696f6a](r21)
			ACCU = Scope[265][2]["setParams"]({"property": <uninitialized_value, "depsCount": <uninitialized_value, "deps": <uninitialized_value})
			if (r4["allErrors"])
			{
				r16 = r2["if"]
				ACCU = r16(r8, func_unknown_645766)
				continue
			}
			r16 = r2["if"]
			r24 = r5
			r21 = Scope[None][4]["checkMissingProp"](Scope[265][2], Scope[266][2], r24)
			r20 = r8
			r18 = Scope[None][2]["_"](<TemplateObjectDescription, r20, r21)
			ACCU = r16(r18)
			ACCU = Scope[None][4]["reportMissingProp"](Scope[265][2], r5)
			r16 = r2["else"]
			ACCU = r16()
			ACCU = Scope[265]
			ACCU = GeneratorStep(r14)
		}
	}
	return undefined
}
function func_unknown_645766()
{
	r4 = GetIterator(Scope[266][2])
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
			ACCU = Scope[261][4]["checkReportMissingProp"](Scope[265][2], r0)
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
function func_unknown_645329(a0)
{
	r0 = a0["schema"]
	r2 = {}
	r3 = {}
	if (!r0 == undefined)
	{
		r7 = Generator(ToObject(r0))
		r11 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r7.next().value == undefined) continue
			r1 = r7.next().value
			r5 = r7.next().value
			if (r5 === "__proto__")
			{
				continue
			}
			//GetEnumeratedKeyedProperty
			r14 = r5
			ACCU = Array[<invalid-map:72417369](r14)
			if (Array[<invalid-map:72417369](r14))
			{
				ACCU = r2
			}
			else
			{
				ACCU = r3
			}
			r6 = ACCU
			//GetEnumeratedKeyedProperty
			r6[r5] = r5
			ACCU = GeneratorStep(r11)
		}
	}
	[0, 0][0] = r2
	[0, 0][1] = r3
	return [0, 0]
}
function func_unknown_643483(a0)
{
	r8 = Scope[1]
	Scope[267][2] = a0
	Scope[267][3] = null
	Scope[267][4] = null
	Scope[267][5] = null
	Scope[267][6] = null
	Scope[267][7] = null
	Scope[267][8] = func_unknown_644346
	Scope[267][9] = func_unknown_644480
	Scope[267][3] = Scope[267][2]["gen"]
	Scope[267][4] = undefined
	Scope[267][5] = undefined
	if (Scope[267][2]["it"]["opts"]["next"])
	{
		ACCU = Scope[267][2]["parentSchema"]["minContains"]
		if (Scope[267][2]["parentSchema"]["minContains"] == undefined)
		{
			ACCU = 1
		}
		else
		{
			ACCU = Scope[267][2]["parentSchema"]["minContains"]
		}
		Scope[267][4] = ACCU
		Scope[267][5] = Scope[267][2]["parentSchema"]["maxContains"]
	}
	else
	{
		Scope[267][4] = 1
	}
	r11 = "len"
	r12 = Scope[1][1013]["_"](<TemplateObjectDescription, Scope[267][2]["data"])
	Scope[267][6] = Scope[267][3]["const"](r11, r12)
	{<invalid-map:6e696d: <uninitialized_value, <invalid-map:78616d: <uninitialized_value}[<invalid-map:6e696d] = Scope[267][4]
	{<invalid-map:6e696d: <uninitialized_value, <invalid-map:78616d: <uninitialized_value}[<invalid-map:78616d] = Scope[267][5]
	ACCU = Scope[267][2]["setParams"]({<invalid-map:6e696d: <uninitialized_value, <invalid-map:78616d: <uninitialized_value})
	if (Scope[267][5] == undefined)
	{
		if (Scope[267][4] === 0)
		{
			r11 = "\"minContains\" == 0 without \"maxContains\": \"contains\" keyword ignored"
			ACCU = Scope[1][1014]["checkStrictMode"](Scope[267][2]["it"], r11)
			return undefined
		}
	}
	if (!Scope[267][5] == undefined)
	{
		if (Scope[267][4] > Scope[267][5])
		{
			r11 = "\"minContains\" > \"maxContains\" is always invalid"
			ACCU = Scope[1][1014]["checkStrictMode"](Scope[267][2]["it"], r11)
			ACCU = Scope[267][2]["fail"]()
			return undefined
		}
	}
	if (Scope[1][1014]["alwaysValidSchema"](Scope[267][2]["it"], Scope[267][2]["schema"]))
	{
		r7 = Scope[1][1013]["_"](<TemplateObjectDescription, Scope[267][6], Scope[267][4])
		if (!(Scope[267][5] === undefined))
		{
			r11 = r7
			r7 = Scope[1][1013]["_"](<TemplateObjectDescription, r11, Scope[267][6], Scope[267][5])
		}
		ACCU = Scope[267][2]["pass"](r7)
		return undefined
	}
	Scope[267][2]["it"]["items"] = true
	r11 = "valid"
	Scope[267][7] = Scope[267][3]["name"](r11)
	if (Scope[267][5] == undefined)
		&& (Scope[267][4] === 1)
	{
		ACCU = Scope[267][8](Scope[267][7], func_unknown_644116)
	}
	else
	{
		if (Scope[267][4] === 0)
		{
			ACCU = Scope[267][3]["let"](Scope[267][7], true)
			if (!(Scope[267][5] === undefined))
			{
				r11 = Scope[1][1013]["_"](<TemplateObjectDescription, Scope[267][2]["data"])
				ACCU = Scope[267][3]["if"](r11, func_unknown_644263)
			}
		}
		else
		{
			ACCU = Scope[267][3]["let"](Scope[267][7], false)
			ACCU = func_unknown_644263()
		}
	}
	ACCU = Scope[267][2]["result"](Scope[267][7], func_unknown_644238)
	return undefined
}
function func_unknown_644238()
{
	return Scope[267][2]["reset"]()
}
function func_unknown_644116()
{
	return Scope[267][3]["if"](Scope[267][7], func_unknown_644127)
}
function func_unknown_644127()
{
	return Scope[267][3]["break"]()
}
function func_unknown_644480(a0)
{
	r2 = Scope[1][1013]["_"](<TemplateObjectDescription, a0)
	ACCU = Scope[267][3]["code"](r2)
	if (Scope[267][5] == undefined)
	{
		r4 = a0
		r2 = Scope[1][1013]["_"](<TemplateObjectDescription, r4, Scope[267][4])
		ACCU = Scope[267][3]["if"](r2, func_unknown_644548)
	}
	else
	{
		r4 = a0
		r2 = Scope[1][1013]["_"](<TemplateObjectDescription, r4, Scope[267][5])
		ACCU = Scope[267][3]["if"](r2, func_unknown_644604)
		if (Scope[267][4] === 1)
		{
			ACCU = Scope[267][3][<invalid-map:69737361](Scope[267][7], true)
		}
		else
		{
			r4 = a0
			r2 = Scope[1][1013]["_"](<TemplateObjectDescription, r4, Scope[267][4])
			ACCU = Scope[267][3]["if"](r2, func_unknown_644681)
		}
	}
	return undefined
}
function func_unknown_644681()
{
	return Scope[267][3][<invalid-map:69737361](Scope[267][7], true)
}
function func_unknown_644604()
{
	r1 = Scope[267][3][<invalid-map:69737361](Scope[267][7], false)
	r0 = r1["break"]
	return r0()
}
function func_unknown_644548()
{
	r1 = Scope[267][3][<invalid-map:69737361](Scope[267][7], true)
	r0 = r1["break"]
	return r0()
}
function func_unknown_644346(a0, a1)
{
	r0 = Scope[267]
	Scope[268][3] = a0
	Scope[268][2] = a1
	r3 = "i"
	ACCU = Scope[267][3]["forRange"](r3, 0, Scope[267][6], func_unknown_644371)
	return undefined
}
function func_unknown_644371(a0)
{
	{"keyword": <undefined, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value, "compositeRule": <true}["dataProp"] = a0
	{"keyword": <undefined, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value, "compositeRule": <true}["dataPropType"] = Scope[1][1014]["Type"]["Num"]
	ACCU = Scope[267][2]["subschema"]({"keyword": <undefined, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value, "compositeRule": <true}, Scope[268][3])
	ACCU = Scope[268][2]()
	return undefined
}
function func_unknown_644263()
{
	r0 = Scope[267]
	Scope[269][2] = null
	Scope[269][3] = null
	r3 = "_valid"
	Scope[269][2] = Scope[267][3]["name"](r3)
	r3 = <invalid-map:6e756f63
	Scope[269][3] = Scope[267][3]["let"](r3, 0)
	ACCU = Scope[267][8](Scope[269][2], func_unknown_644314)
	return undefined
}
function func_unknown_644314()
{
	return Scope[267][3]["if"](Scope[269][2], func_unknown_644325)
}
function func_unknown_644325()
{
	return Scope[267][9](Scope[269][3])
}
function func_unknown_643249(a0)
{
	r3 = a0["params"]
	r0 = r3[<invalid-map:6e696d]
	ACCU = r3[<invalid-map:78616d]
	r1 = r3[<invalid-map:78616d]
	if (r3[<invalid-map:78616d] == undefined)
	{
		ACCU = Scope[1][1013]["_"](<TemplateObjectDescription, r0)
	}
	else
	{
		r4 = r0
		r5 = r1
		ACCU = Scope[1][1013]["_"](<TemplateObjectDescription, r4, r5)
	}
	return ACCU
}
function func_unknown_643077(a0)
{
	r3 = a0["params"]
	r0 = r3[<invalid-map:6e696d]
	ACCU = r3[<invalid-map:78616d]
	r1 = r3[<invalid-map:78616d]
	if (r3[<invalid-map:78616d] == undefined)
	{
		ACCU = Scope[1][1013]["str"](<TemplateObjectDescription, r0)
	}
	else
	{
		r4 = r0
		r5 = r1
		ACCU = Scope[1][1013]["str"](<TemplateObjectDescription, r4, r5)
	}
	return ACCU
}
function func_unknown_642798(a0)
{
	r0 = a0["schema"]
	r1 = a0["parentSchema"]
	r2 = a0["it"]
	r3 = r1["prefixItems"]
	r2["items"] = true
	if (!(Scope[1][1010]["alwaysValidSchema"](r2, r0)))
	{
		if (r3)
		{
			ACCU = Scope[1][1012]["validateAdditionalItems"](a0, r3)
		}
		else
		{
			r4 = a0["ok"]
			r6 = Scope[1][1011]["validateArray"](a0)
			ACCU = r4(r6)
		}
	}
	return undefined
}
function func_unknown_642654(a0)
{
	r2 = a0["params"]
	r0 = r2["len"]
	return Scope[1][1009]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_642580(a0)
{
	r2 = a0["params"]
	r0 = r2["len"]
	return Scope[1][1009]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_642428(a0)
{
	r2 = "items"
	return Scope[1][1008]["validateTuple"](a0, r2)
}
function func_unknown_641422(a0)
{
	r0 = a0["schema"]
	r1 = a0["it"]
	if (Array[<invalid-map:72417369](r0))
	{
		r4 = "additionalItems"
		r3 = a0
		r5 = r0
		return Scope[1][1007](r3, r4, r5)
	}
	r1["items"] = true
	if (!(Scope[1][1005]["alwaysValidSchema"](r1, r0)))
	{
		r2 = a0["ok"]
		r4 = Scope[1][1006]["validateArray"](a0)
		ACCU = r2(r4)
	}
	return undefined
}
function func_unknown_640483(a0)
{
	r0 = a0["parentSchema"]
	r1 = a0["it"]
	r2 = r0["items"]
	if (!Array[<invalid-map:72417369](r2))
	{
		r5 = "\"additionalItems\" is ignored when \"items\" is not an array of schemas"
		ACCU = Scope[1][1002]["checkStrictMode"](r1, r5)
		return undefined
	}
	ACCU = Scope[1][1003](a0, r2)
	return undefined
}
function func_unknown_640329(a0)
{
	r2 = a0["params"]
	r0 = r2["len"]
	return Scope[1][1001]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_640255(a0)
{
	r2 = a0["params"]
	r0 = r2["len"]
	return Scope[1][1001]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_639128(a0)
{
	r4 = Scope[1]
	Scope[270][2] = null
	Scope[270][3] = null
	Scope[270][4] = null
	Scope[270][5] = null
	Scope[270][6] = null
	Scope[270][7] = null
	Scope[270][8] = null
	Scope[270][9] = func_unknown_639660
	Scope[270][2] = a0["gen"]
	Scope[270][3] = a0["data"]
	r0 = a0["$data"]
	Scope[270][4] = a0["schema"]
	Scope[270][5] = a0["schemaCode"]
	r1 = a0["it"]
	if (!r0)
	{
		if (Scope[270][4]["length"] === 0)
		{
			r6 = "enum must have non-empty array"
			ACCU = Error
			throw new Error(r6)
		}
	}
	r6 = r1["opts"]
	Scope[270][6] = undefined
	Scope[270][7] = func_unknown_639307
	Scope[270][8] = undefined
	if (Scope[270][4]["length"] >= r6["loopEnum"])
		|| (r0)
	{
		r7 = "valid"
		Scope[270][8] = Scope[270][2]["let"](r7)
		r5 = a0["block$data"]
		ACCU = r5(Scope[270][8], func_unknown_639552)
	}
	else
	{
		r5 = Scope[270]
		Scope[271][2] = null
		if (!Array[<invalid-map:72417369](Scope[270][4]))
		{
			r7 = "ajv implementation error"
			ACCU = Error
			throw new Error(r7)
		}
		r8 = "vSchema"
		Scope[271][2] = Scope[270][2]["const"](r8, Scope[270][5])
		r7 = undefined
		r8 = Scope[270][4][<invalid-map:70616d](func_unknown_639516)
		Scope[270][8] = Scope[1][998][<invalid-map:726f].call(r7, ...r8)
		ACCU = Scope[270]
	}
	r5 = a0["pass"]
	ACCU = r5(Scope[270][8])
	return undefined
}
function func_unknown_639516(a0, a1)
{
	return Scope[270][9](Scope[271][2], a1)
}
function func_unknown_639307()
{
	ACCU = Scope[270][6]
	if (!Scope[270][6] == undefined)
	{
		ACCU = Scope[1][999]["useFunc"](Scope[270][2], Scope[1][1000]["default"])
		Scope[270][6] = Scope[1][999]["useFunc"](Scope[270][2], Scope[1][1000]["default"])
	}
	return ACCU
}
function func_unknown_639660(a0, a1)
{
	if (typeof(Scope[270][4][a1]) == "object")
	ACCU = Scope[270][4][a1]
		&& (!Scope[270][4][a1] == null)
	{
		r3 = Scope[270][7]()
		r5 = a0
		r6 = a1
		ACCU = Scope[1][998]["_"](<TemplateObjectDescription, r3, Scope[270][3], r5, r6)
	}
	else
	{
		ACCU = Scope[1][998]["_"](<TemplateObjectDescription, Scope[270][3], Scope[270][4][a1])
	}
	return ACCU
}
function func_unknown_639552()
{
	ACCU = Scope[270][2][<invalid-map:69737361](Scope[270][8], false)
	r2 = "v"
	ACCU = Scope[270][2]["forOf"](r2, Scope[270][5], func_unknown_639584)
	return undefined
}
function func_unknown_639584(a0)
{
	r4 = Scope[270][7]()
	r6 = a0
	r2 = Scope[1][998]["_"](<TemplateObjectDescription, r4, Scope[270][3], r6)
	return Scope[270][2]["if"](r2, func_unknown_639621)
}
function func_unknown_639621()
{
	r1 = Scope[270][2][<invalid-map:69737361](Scope[270][8], true)
	r0 = r1["break"]
	return r0()
}
function func_unknown_639017(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][998]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_638672(a0)
{
	r0 = a0["gen"]
	r1 = a0["data"]
	r2 = a0["$data"]
	r3 = a0["schemaCode"]
	r4 = a0["schema"]
	if (r2)
		|| (r4)
		&& (typeof(r4) == "object")
	{
		r5 = a0["fail$data"]
		r9 = Scope[1][996]["useFunc"](r0, Scope[1][997]["default"])
		r10 = r1
		r11 = r3
		r7 = Scope[1][995]["_"](<TemplateObjectDescription, r9, r10, r11)
		ACCU = r5(r7)
	}
	else
	{
		r5 = a0["fail"]
		r9 = r4
		r10 = r1
		r7 = Scope[1][995]["_"](<TemplateObjectDescription, r9, r10)
		ACCU = r5(r7)
	}
	return undefined
}
function func_unknown_638580(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][995]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_637309(a0)
{
	r5 = Scope[1]
	Scope[272][2] = a0
	Scope[272][3] = null
	Scope[272][4] = null
	Scope[272][5] = null
	Scope[272][6] = null
	Scope[272][7] = null
	Scope[272][8] = func_unknown_637679
	Scope[272][9] = func_unknown_637749
	Scope[272][10] = func_unknown_638205
	Scope[272][3] = Scope[272][2]["gen"]
	Scope[272][4] = Scope[272][2]["data"]
	Scope[272][5] = Scope[272][2]["it"]
	if (!Scope[272][2]["$data"])
	{
		if (!Scope[272][2]["schema"])
		{
			return undefined
		}
	}
	r8 = "valid"
	Scope[272][6] = Scope[272][3]["let"](r8)
	ACCU = Scope[272][2]["parentSchema"]["items"]
	if (Scope[272][2]["parentSchema"]["items"])
	{
		ACCU = Scope[1][991]["getSchemaTypes"](Scope[272][2]["parentSchema"]["items"])
	}
	else
	{
		ACCU = []
	}
	Scope[272][7] = ACCU
	r10 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[272][2]["schemaCode"])
	ACCU = Scope[272][2]["block$data"](Scope[272][6], func_unknown_637530, r10)
	ACCU = Scope[272][2]["ok"](Scope[272][6])
	return undefined
}
function func_unknown_638205(a0, a1)
{
	r0 = Scope[272]
	Scope[273][3] = a0
	Scope[273][2] = a1
	Scope[273][4] = null
	Scope[273][5] = null
	Scope[273][4] = Scope[1][993]["useFunc"](Scope[272][3], Scope[1][994]["default"])
	r3 = "outer"
	Scope[273][5] = Scope[272][3]["name"](r3)
	r2 = Scope[272][3]["label"](Scope[273][5])
	r1 = r2[<invalid-map:726f66]
	r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[273][3])
	ACCU = r1(r3, func_unknown_638300)
	return undefined
}
function func_unknown_638300()
{
	r2 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[273][2], Scope[273][3], Scope[273][2])
	return Scope[272][3][<invalid-map:726f66](r2, func_unknown_638341)
}
function func_unknown_638341()
{
	r2 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[273][4], Scope[272][4], Scope[273][3], Scope[272][4], Scope[273][2])
	return Scope[272][3]["if"](r2, func_unknown_638389)
}
function func_unknown_638389()
{
	ACCU = Scope[272][2]["error"]()
	r1 = Scope[272][3][<invalid-map:69737361](Scope[272][6], false)
	r0 = r1["break"]
	ACCU = r0(Scope[273][5])
	return undefined
}
function func_unknown_637749(a0, a1)
{
	r0 = Scope[272]
	Scope[274][3] = a0
	Scope[274][2] = a1
	Scope[274][4] = null
	Scope[274][5] = null
	Scope[274][6] = null
	r3 = "item"
	Scope[274][4] = Scope[272][3]["name"](r3)
	Scope[274][5] = Scope[1][991]["checkDataTypes"](Scope[272][7], Scope[274][4], Scope[272][5]["opts"]["strictNumbers"], Scope[1][991]["DataType"]["Wrong"])
	r3 = "indices"
	r4 = Scope[1][992]["_"](<TemplateObjectDescription)
	Scope[274][6] = Scope[272][3]["const"](r3, r4)
	r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[274][3])
	ACCU = Scope[272][3][<invalid-map:726f66](r3, func_unknown_637905)
	return undefined
}
function func_unknown_637905()
{
	r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[272][4], Scope[274][3])
	ACCU = Scope[272][3]["let"](Scope[274][4], r3)
	r3 = Scope[1][992]["_"](<TemplateObjectDescription)
	ACCU = Scope[272][3]["if"](Scope[274][5], r3)
	if (Scope[272][7]["length"] > 1)
	{
		r2 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[274][4])
		r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[274][4])
		ACCU = Scope[272][3]["if"](r2, r3)
	}
	r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[274][6], Scope[274][4])
	r1 = Scope[272][3]["if"](r3, func_unknown_638086)
	r0 = r1["code"]
	r2 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[274][6], Scope[274][4], Scope[274][3])
	ACCU = r0(r2)
	return undefined
}
