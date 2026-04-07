function func_unknown_583605(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = Scope[1085][2]["async"]
		if (Scope[1085][2]["async"])
		{
			ACCU = Scope[1][849]["_"](<TemplateObjectDescription)
		}
		else
		{
			ACCU = Scope[1][849]["nil"]
		}
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = Scope[1085][6]["opts"]["passContext"]
	if (Scope[1085][6]["opts"]["passContext"])
	{
		ACCU = Scope[1][850]["default"]["this"]
	}
	else
	{
		ACCU = Scope[1][850]["default"][<undefined]
	}
	r1 = ACCU
	r3 = <invalid-map:706d6f63
	ACCU = r3 in Scope[1085][2]
	if (r3 in Scope[1085][2])
	{
		ACCU = !(Scope[1085][5])
	}
	if (!ACCU)
	{
		ACCU = Scope[1085][2]["schema"] === false
	}
	r2 = !(ACCU)
	r12 = r1
	r13 = r2
	r9 = Scope[1][851]["callValidateCode"](Scope[1085][3], Scope[1085][7], r12, r13)
	r8 = r0
	r6 = Scope[1][849]["_"](<TemplateObjectDescription, r8, r9)
	ACCU = Scope[1085][4][<invalid-map:69737361](Scope[1085][8], r6, Scope[1085][2]["modifying"])
	return undefined
}
function func_unknown_583526()
{
	r0 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1085][7])
	ACCU = Scope[1085][4][<invalid-map:69737361](r0, null)
	ACCU = Scope[1085][11](Scope[1][849]["nil"])
	return r0
}
function func_unknown_583320()
{
	r0 = Scope[1085]
	Scope[1086][2] = null
	r3 = "ruleErrs"
	Scope[1086][2] = Scope[1085][4]["let"](r3, null)
	ACCU = Scope[1085][4]["try"](func_unknown_583367, func_unknown_583391)
	return Scope[1086][2]
}
function func_unknown_583391(a0)
{
	r0 = Scope[1086]
	Scope[1087][2] = a0
	r2 = Scope[1085][4][<invalid-map:69737361](Scope[1085][8], false)
	r1 = r2["if"]
	r3 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1087][2], Scope[1085][6]["ValidationError"])
	return r1(r3, func_unknown_583459, func_unknown_583497)
}
function func_unknown_583497()
{
	return Scope[1085][4]["throw"](Scope[1087][2])
}
function func_unknown_583459()
{
	r3 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1087][2])
	return Scope[1085][4][<invalid-map:69737361](Scope[1086][2], r3)
}
function func_unknown_583367()
{
	r1 = Scope[1][849]["_"](<TemplateObjectDescription)
	return Scope[1085][11](r1)
}
function func_unknown_583186()
{
	if (Scope[1085][2]["errors"] === false)
	{
		ACCU = Scope[1085][11]()
		if (Scope[1085][2]["modifying"])
		{
			ACCU = Scope[1][853](Scope[1085][3])
		}
		ACCU = Scope[1085][12](func_unknown_583231)
	}
	else
	{
		r0 = Scope[1085]
		Scope[1088][2] = null
		ACCU = Scope[1085][2]["async"]
		if (Scope[1085][2]["async"])
		{
			ACCU = Scope[1085][9]()
		}
		else
		{
			ACCU = Scope[1085][10]()
		}
		Scope[1088][2] = ACCU
		if (Scope[1085][2]["modifying"])
		{
			ACCU = Scope[1][853](Scope[1085][3])
		}
		ACCU = Scope[1085][12](func_unknown_583296)
		ACCU = Scope[1085]
	}
	return undefined
}
function func_unknown_583296()
{
	return Scope[1][854](Scope[1085][3], Scope[1088][2])
}
function func_unknown_583231()
{
	return Scope[1085][3]["error"]()
}
function func_unknown_582587(a0, a1)
{
	r8 = Scope[1]
	Scope[1089][2] = a0
	r10 = a1["macro"]
	r9 = r10[<invalid-map:6c6c6163]
	r5 = r9(Scope[1089][2]["it"][<undefined], Scope[1089][2]["schema"], Scope[1089][2]["parentSchema"], Scope[1089][2]["it"])
	r12 = r5
	r6 = Scope[1][856](Scope[1089][2]["gen"], Scope[1089][2]["keyword"], r12)
	if (!(Scope[1089][2]["it"]["opts"]["validateSchema"] === false))
	{
		ACCU = Scope[1089][2]["it"][<undefined]["validateSchema"](r5, true)
	}
	r11 = "valid"
	r7 = Scope[1089][2]["gen"]["name"](r11)
	{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "compositeRule": <true}["schema"] = r5
	{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "compositeRule": <true}["schemaPath"] = Scope[1][849]["nil"]
	r12 = String(Scope[1089][2]["it"]["errSchemaPath"])
	r12 = (r12 + "/")
	{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "compositeRule": <true}["errSchemaPath"] = (r12 + String(Scope[1089][2]["keyword"]))
	{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "compositeRule": <true}["topSchemaRef"] = r6
	ACCU = Scope[1089][2]["subschema"]({"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "compositeRule": <true}, r7)
	ACCU = Scope[1089][2]["pass"](r7, func_unknown_582893)
	return undefined
}
function func_unknown_582893()
{
	return Scope[1089][2]["error"](true)
}
function func_unknown_581939(a0)
{
	r0 = Scope[1]
	Scope[1090][2] = a0
	Scope[1090][3] = null
	Scope[1090][4] = null
	Scope[1090][5] = null
	Scope[1090][6] = null
	Scope[1090][7] = null
	Scope[1090][8] = null
	Scope[1090][3] = Scope[1090][2]["gen"]
	Scope[1090][4] = Scope[1090][2]["schema"]
	Scope[1090][5] = Scope[1090][2]["keyword"]
	Scope[1090][6] = Scope[1090][2]["it"]
	if (!Array[<invalid-map:72417369](Scope[1090][4]))
	{
		r2 = "ajv implementation error"
		ACCU = Error
		throw new Error(r2)
	}
	if (Scope[1090][4][<invalid-map:656d6f73](func_unknown_582057))
	{
		if (!Scope[1090][6]["opts"]["unevaluated"])
		{
			return undefined
		}
	}
	r3 = "valid"
	Scope[1090][7] = Scope[1090][3]["let"](r3, false)
	r3 = "_valid"
	Scope[1090][8] = Scope[1090][3]["name"](r3)
	ACCU = Scope[1090][3]["block"](func_unknown_582172)
	ACCU = Scope[1090][2]["result"](Scope[1090][7], func_unknown_582356, func_unknown_582370)
	return undefined
}
function func_unknown_582370()
{
	return Scope[1090][2]["error"](true)
}
function func_unknown_582356()
{
	return Scope[1090][2]["reset"]()
}
function func_unknown_582172()
{
	return Scope[1090][4][<invalid-map:45726f66](func_unknown_582186)
}
function func_unknown_582186(a0, a1)
{
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "compositeRule": <true}["keyword"] = Scope[1090][5]
	{"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "compositeRule": <true}["schemaProp"] = a1
	r0 = Scope[1090][2]["subschema"]({"keyword": <uninitialized_value, "schemaProp": <uninitialized_value, "compositeRule": <true}, Scope[1090][8])
	r4 = Scope[1][840]["_"](<TemplateObjectDescription, Scope[1090][7], Scope[1090][8])
	ACCU = Scope[1090][3][<invalid-map:69737361](Scope[1090][7], r4)
	if (!Scope[1090][2]["mergeValidEvaluated"](r0, Scope[1090][8]))
	{
		r3 = Scope[1][840]["not"](Scope[1090][7])
		ACCU = Scope[1090][3]["if"](r3)
	}
	return undefined
}
function func_unknown_582057(a0)
{
	return Scope[1][841]["alwaysValidSchema"](Scope[1090][6], a0)
}
function func_unknown_581568(a0)
{
	r2 = Scope[1]
	Scope[1091][2] = a0
	Scope[1091][3] = null
	Scope[1091][4] = null
	Scope[1091][5] = null
	Scope[1091][6] = null
	Scope[1091][3] = Scope[1091][2]["gen"]
	Scope[1091][4] = Scope[1091][2]["data"]
	Scope[1091][5] = Scope[1091][2]["keyword"]
	r5 = "valid"
	Scope[1091][6] = Scope[1091][3]["name"](r5)
	if (Scope[1091][2]["it"]["allErrors"])
	{
		r3 = Scope[1091]
		Scope[1092][2] = null
		r6 = "valid"
		Scope[1092][2] = Scope[1091][3]["let"](r6, true)
		ACCU = func_unknown_581748(func_unknown_581678)
		return Scope[1092][2]
	}
	ACCU = Scope[1091][3]["var"](Scope[1091][6], true)
	ACCU = func_unknown_581748(func_unknown_581721)
	return Scope[1091][6]
}
function func_unknown_581721()
{
	return Scope[1091][3]["break"]()
}
function func_unknown_581678()
{
	return Scope[1091][3][<invalid-map:69737361](Scope[1092][2], false)
}
function func_unknown_581748(a0)
{
	r1 = Scope[1091]
	Scope[1093][2] = a0
	r4 = "len"
	r5 = Scope[1][840]["_"](<TemplateObjectDescription, Scope[1091][4])
	r0 = Scope[1091][3]["const"](r4, r5)
	r4 = "i"
	r6 = r0
	ACCU = Scope[1091][3]["forRange"](r4, 0, r6, func_unknown_581816)
	return undefined
}
function func_unknown_581816(a0)
{
	{"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["keyword"] = Scope[1091][5]
	{"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataProp"] = a0
	{"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataPropType"] = Scope[1][841]["Type"]["Num"]
	ACCU = Scope[1091][2]["subschema"]({"keyword": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, Scope[1091][6])
	r2 = Scope[1][840]["not"](Scope[1091][6])
	ACCU = Scope[1091][3]["if"](r2, Scope[1093][2])
	return undefined
}
function func_unknown_581327(a0, a1)
{
	r0 = a0["gen"]
	r7 = a0["it"]
	r1 = r7["opts"]
	r2 = a1
	ACCU = r1["unicodeRegExp"]
	if (r1["unicodeRegExp"])
	{
		ACCU = "u"
	}
	else
	{
		ACCU = ""
	}
	r3 = ACCU
	r6 = r1["code"]
	r4 = r6["regExp"]
	r5 = r4(r2, r3)
	r6 = r0["scopeValue"]
	r8 = "pattern"
	r10 = r5["toString"]
	{"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value}["key"] = r10()
	{"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = r5
	r12 = r4["code"]
	ACCU = r12 === "new RegExp"
	r7 = r0
	if (r12 === "new RegExp")
	{
		ACCU = Scope[1][848]
	}
	else
	{
		ACCU = Scope[1][843]["useFunc"](r0, r4)
	}
	r12 = ACCU
	r13 = r2
	r14 = r3
	{"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[1][840]["_"](<TemplateObjectDescription, r12, r13, r14)
	return r6(r8, {"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value})
}
function func_unknown_580734(a0, a1, a2, a3)
{
	r0 = a0["schemaCode"]
	r1 = a0["data"]
	r14 = a0["it"]
	r2 = r14["gen"]
	r3 = r14["topSchemaRef"]
	r4 = r14["schemaPath"]
	r5 = r14["errorPath"]
	r6 = a0["it"]
	r7 = a1
	r8 = a2
	r9 = a3
	ACCU = r9
	if (r9)
	{
		r15 = r0
		r16 = r1
		r17 = r3
		r18 = r4
		ACCU = Scope[1][840]["_"](<TemplateObjectDescription, r15, r16, r17, r18)
	}
	else
	{
		ACCU = r1
	}
	r10 = ACCU
	[0, 0][0] = Scope[1][842]["default"]["instancePath"]
	[0, 0][1] = Scope[1][840]["strConcat"](Scope[1][842]["default"]["instancePath"], r5)
	[0, 0, 0, 0][0] = [0, 0]
	[0, 0][0] = Scope[1][842]["default"]["parentData"]
	[0, 0][1] = r6["parentData"]
	[0, 0, 0, 0][1] = [0, 0]
	[0, 0][0] = Scope[1][842]["default"]["parentDataProperty"]
	[0, 0][1] = r6["parentDataProperty"]
	[0, 0, 0, 0][2] = [0, 0]
	[0, 0][0] = Scope[1][842]["default"]["rootData"]
	[0, 0][1] = Scope[1][842]["default"]["rootData"]
	[0, 0, 0, 0][3] = [0, 0]
	r13 = r6["opts"]
	if (r13["dynamicRef"])
	{
		[0, 0][0] = Scope[1][842]["default"]["dynamicAnchors"]
		[0, 0][1] = Scope[1][842]["default"]["dynamicAnchors"]
		ACCU = [0, 0, 0, 0][<invalid-map:68737570]([0, 0])
	}
	r16 = r2["object"]
	r17 = r2
	r16 = r16.call(r17, ...[0, 0, 0, 0])
	r15 = r10
	r12 = Scope[1][840]["_"](<TemplateObjectDescription, r15, r16)
	ACCU = r8 === Scope[1][840]["nil"]
	if (!r8 === Scope[1][840]["nil"])
	{
		r15 = r7
		r16 = r8
		r17 = r12
		ACCU = Scope[1][840]["_"](<TemplateObjectDescription, r15, r16, r17)
	}
	else
	{
		r15 = r7
		r16 = r12
		ACCU = Scope[1][840]["_"](<TemplateObjectDescription, r15, r16)
	}
	return ACCU
}
function func_unknown_580636(a0, a1)
{
	r0 = Scope[1]
	Scope[1094][3] = a0
	Scope[1094][2] = a1
	r2 = Scope[1][847](Scope[1094][2])
	r1 = r2[<invalid-map:746c6966]
	return r1(func_unknown_580662)
}
function func_unknown_580662(a0)
{
	return !(Scope[1][841]["alwaysValidSchema"](Scope[1094][3], Scope[1094][2][a0]))
}
function func_unknown_580541(a0)
{
	ACCU = a0
	if (a0)
	{
		r1 = Object["keys"](a0)
		r0 = r1[<invalid-map:746c6966]
		ACCU = r0(func_unknown_580576)
	}
	else
	{
		ACCU = []
	}
	return ACCU
}
function func_unknown_580576(a0)
{
	return !(a0 === "__proto__")
}
function func_unknown_580390(a0, a1, a2, a3)
{
	r4 = Scope[1][840]["getProperty"](a2)
	r3 = a1
	r0 = Scope[1][840]["_"](<TemplateObjectDescription, r3, r4)
	ACCU = a3
	if (a3)
	{
		r5 = a0
		r6 = a1
		r7 = a2
		r4 = Scope[1][845](r5, r6, r7)
		r3 = Scope[1][840]["not"](r4)
		ACCU = Scope[1][840][<invalid-map:726f](r0, r3)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_580245(a0, a1, a2, a3)
{
	r4 = Scope[1][840]["getProperty"](a2)
	r3 = a1
	r0 = Scope[1][840]["_"](<TemplateObjectDescription, r3, r4)
	ACCU = a3
	if (a3)
	{
		r5 = a0
		r6 = a1
		r7 = a2
		r4 = Scope[1][845](r5, r6, r7)
		r3 = r0
		ACCU = Scope[1][840]["_"](<TemplateObjectDescription, r3, r4)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_580164(a0, a1, a2)
{
	r2 = Scope[1][844](a0)
	r3 = a1
	r4 = a2
	return Scope[1][840]["_"](<TemplateObjectDescription, r2, r3, r4)
}
function func_unknown_580018(a0)
{
	r0 = a0["scopeValue"]
	r2 = "func"
	{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = Object["prototype"][<invalid-map:4f736168]
	{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[1][840]["_"](<TemplateObjectDescription)
	return r0(r2, {"ref": <uninitialized_value, "code": <uninitialized_value})
}
function func_unknown_579931(a0, a1)
{
	r0 = a0["setParams"]
	{"missingProperty": <uninitialized_value}["missingProperty"] = a1
	ACCU = r0({"missingProperty": <uninitialized_value}, true)
	r0 = a0["error"]
	ACCU = r0()
	return undefined
}
function func_unknown_579774(a0, a1, a2)
{
	r1 = Scope[1]
	Scope[1095][2] = null
	Scope[1095][3] = null
	Scope[1095][4] = null
	Scope[1095][5] = null
	Scope[1095][2] = a0["gen"]
	Scope[1095][3] = a0["data"]
	r3 = a0["it"]
	Scope[1095][4] = r3["opts"]
	r0 = a1
	Scope[1095][5] = a2
	r3 = undefined
	r4 = a1[<invalid-map:70616d]
	r4 = r4(func_unknown_579832)
	return Scope[1][840][<invalid-map:726f].call(r3, ...r4)
}
function func_unknown_579832(a0)
{
	r4 = a0
	r1 = Scope[1][846](Scope[1095][2], Scope[1095][3], r4, Scope[1095][4]["ownProperties"])
	r5 = a0
	r2 = Scope[1][840]["_"](<TemplateObjectDescription, Scope[1095][5], r5)
	return Scope[1][840][<invalid-map:646e61](r1, r2)
}
function func_unknown_579599(a0, a1)
{
	r3 = Scope[1]
	Scope[1096][3] = a0
	Scope[1096][2] = a1
	r6 = Scope[1][846](Scope[1096][3]["gen"], Scope[1096][3]["data"], Scope[1096][2], Scope[1096][3]["it"]["opts"]["ownProperties"])
	ACCU = Scope[1096][3]["gen"]["if"](r6, func_unknown_579668)
	return undefined
}
function func_unknown_579668()
{
	{"missingProperty": <uninitialized_value}["missingProperty"] = Scope[1][840]["_"](<TemplateObjectDescription, Scope[1096][2])
	ACCU = Scope[1096][3]["setParams"]({"missingProperty": <uninitialized_value}, true)
	ACCU = Scope[1096][3]["error"]()
	return undefined
}
function func_unknown_578887(a0, a1, a2)
{
	r0 = a0["gen"]
	r1 = a0["compositeRule"]
	r2 = a0["data"]
	r3 = a0["opts"]
	if (a2 == undefined)
	{
		return undefined
	}
	r9 = Scope[1][836]["getProperty"](a1)
	r8 = r2
	r4 = Scope[1][836]["_"](<TemplateObjectDescription, r8, r9)
	if (r1)
	{
		r8 = "default is ignored for:"
		r8 = (r8 + String(r4))
		ACCU = Scope[1][837]["checkStrictMode"](a0, r8)
		return undefined
	}
	r5 = Scope[1][836]["_"](<TemplateObjectDescription, r4)
	r6 = r3["useDefaults"]
	if (r6 === "empty")
	{
		r8 = r5
		r9 = r4
		r10 = r9
		r5 = Scope[1][836]["_"](<TemplateObjectDescription, r8, r9, r10)
	}
	r6 = r0["if"]
	r12 = Scope[1][836][<invalid-map:69727473](a2)
	r11 = r4
	r9 = Scope[1][836]["_"](<TemplateObjectDescription, r11, r12)
	ACCU = r6(r5, r9)
	return undefined
}
function func_unknown_578683(a0, a1)
{
	r5 = Scope[1]
	Scope[1097][2] = a0
	r6 = Scope[1097][2]["schema"]
	if (a1 === "object")
		&& (Scope[1097][2]["schema"]["properties"])
	{
		if (!Scope[1097][2]["schema"]["properties"] == undefined)
		{
			r6 = Generator(ToObject(Scope[1097][2]["schema"]["properties"]))
			r10 = 0
			while (true)
			{
				//JumpIfForInDone
				if (r6.next().value == undefined) continue
				r2 = r6.next().value
				r4 = r6.next().value
				//GetEnumeratedKeyedProperty
				r14 = r2
				r14 = r14["default"]
				r13 = r2
				ACCU = Scope[None][838](Scope[1097][2], r13, r14)
				ACCU = GeneratorStep(r10)
			}
		}
	}
	else
	{
		if (a1 === "array")
		{
			if (Array[<invalid-map:72417369](Scope[1097][2]["schema"]["items"]))
			{
				ACCU = Scope[1097][2]["schema"]["items"][<invalid-map:45726f66](func_unknown_578829)
			}
		}
	}
	return undefined
}
function func_unknown_578829(a0, a1)
{
	r3 = a0["default"]
	r2 = a1
	return Scope[1][838](Scope[1097][2], r2, r3)
}
function func_unknown_578391(a0)
{
	r0 = a0["gen"]
	r1 = a0["data"]
	r2 = a0["schema"]
	r7 = "type"
	r5 = a0
	r6 = r2
	r3 = Scope[1][824]["schemaRefOrVal"](r5, r6, r7)
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["gen"] = r0
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["data"] = r1
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["schema"] = r2["type"]
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["schemaCode"] = r3
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["schemaValue"] = r3
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["parentSchema"] = r2
	{"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}["it"] = a0
	return {"gen": <uninitialized_value, "keyword": "type", "data": <uninitialized_value, "schema": <uninitialized_value, "schemaCode": <uninitialized_value, "schemaValue": <uninitialized_value, "parentSchema": <uninitialized_value, "params": {}, "it": <uninitialized_value}
}
function func_unknown_578315(a0)
{
	r0 = Scope[1][835](a0)
	ACCU = Scope[1][822][<undefined](r0, Scope[1][833])
	return undefined
}
function func_unknown_577817(a0, a1, a2, a3)
{
	r6 = a0["length"]
	if (r6 === 1)
	{
		r7 = a0[0]
		r8 = a1
		r9 = a2
		r10 = a3
		return Scope[1][831](r7, r8, r9, r10)
	}
	r0 = undefined
	r6 = Scope[1][824]["toHash"]
	r1 = Scope[1][824]["toHash"](a0)
	if (r1["array"])
		&& (r1["object"])
	{
		r5 = Scope[1][823]["_"](<TemplateObjectDescription, a1)
		ACCU = r1["null"]
		if (r1["null"])
		{
			ACCU = r5
		}
		else
		{
			r8 = a1
			r9 = r5
			ACCU = Scope[1][823]["_"](<TemplateObjectDescription, r8, r9)
		}
		r0 = ACCU
		delete r1["null"]
		delete r1["array"]
		delete r1["object"]
	}
	else
	{
		r0 = Scope[1][823]["nil"]
	}
	if (r1["number"])
	{
		delete r1["integer"]
	}
	if (!r1 == undefined)
	{
		r6 = Generator(ToObject(r1))
		r10 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r6.next().value == undefined) continue
			r2 = r6.next().value
			r4 = r6.next().value
			r14 = r2
			r15 = a1
			r16 = a2
			r17 = a3
			r13 = Scope[1][831](r14, r15, r16, r17)
			r0 = Scope[1][823][<invalid-map:646e61](r0, r13)
			ACCU = GeneratorStep(r10)
		}
	}
	return r0
}
function func_unknown_577232(a0, a1, a2, a3)
{
	r5 = Scope[1]
	Scope[1098][2] = null
	Scope[1098][3] = null
	r0 = a0
	Scope[1098][2] = a1
	Scope[1098][3] = a2
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = Scope[1][825]["Correct"]
	}
	else
	{
		ACCU = a3
	}
	r1 = ACCU
	ACCU = r1 === Scope[1][825]["Correct"]
	if (r1 === Scope[1][825]["Correct"])
	{
		ACCU = Scope[1][823]["operators"]["EQ"]
	}
	else
	{
		ACCU = Scope[1][823]["operators"]["NEQ"]
	}
	r2 = ACCU
	r3 = undefined
	r6 = r0
	CASE_1 = r6 === "array"
	CASE_2 = r6 === "object"
	CASE_3 = r6 === "integer"
	CASE_4 = r6 === "number"
	switch ()
	case r0 === "null":
	{
		r9 = r2
		return Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2], r9)
	}
	case CASE_1:
	{
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2])
		break
	}
	case CASE_2:
	{
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2], Scope[1098][2], Scope[1098][2])
		break
	}
	case CASE_3:
	{
		r7 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2], Scope[1098][2])
		r3 = func_unknown_577686(r7)
		break
	}
	case CASE_4:
	{
		r3 = func_unknown_577686()
		break
	}
	default:
	{
		r9 = r2
		r10 = r0
		return Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2], r9, r10)
	}
	ACCU = r1 === Scope[1][825]["Correct"]
	if (r1 === Scope[1][825]["Correct"])
	{
		ACCU = r3
	}
	else
	{
		ACCU = Scope[1][823]["not"](r3)
	}
	return ACCU
}
function func_unknown_577686(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = Scope[1][823]["nil"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r2 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2])
	ACCU = Scope[1098][3]
	r3 = r0
	if (Scope[1098][3])
	{
		ACCU = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1098][2])
	}
	else
	{
		ACCU = Scope[1][823]["nil"]
	}
	r4 = ACCU
	return Scope[1][823][<invalid-map:646e61](r2, r3, r4)
}
function func_unknown_577103(a0, a1)
{
	r0 = Scope[1]
	Scope[1099][2] = null
	Scope[1099][3] = null
	Scope[1099][4] = null
	Scope[1099][5] = null
	Scope[1099][2] = a0["gen"]
	Scope[1099][3] = a0["parentData"]
	Scope[1099][4] = a0["parentDataProperty"]
	Scope[1099][5] = a1
	r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1099][3])
	ACCU = Scope[1099][2]["if"](r3, func_unknown_577183)
	return undefined
}
function func_unknown_577183()
{
	r2 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1099][3], Scope[1099][4])
	return Scope[1099][2][<invalid-map:69737361](r2, Scope[1099][5])
}
function func_unknown_575621(a0, a1, a2)
{
	r4 = Scope[1]
	Scope[1100][3] = a0
	Scope[1100][2] = a1
	Scope[1100][4] = null
	Scope[1100][5] = null
	Scope[1100][6] = null
	Scope[1100][7] = null
	Scope[1100][8] = null
	r1 = func_unknown_576158
	Scope[1100][4] = Scope[1100][3]["gen"]
	Scope[1100][5] = Scope[1100][3]["data"]
	Scope[1100][6] = Scope[1100][3]["opts"]
	r7 = "dataType"
	r8 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
	Scope[1100][7] = Scope[1100][4]["let"](r7, r8)
	r7 = "coerced"
	r8 = Scope[1][823]["_"](<TemplateObjectDescription)
	Scope[1100][8] = Scope[1100][4]["let"](r7, r8)
	if (Scope[1100][6]["coerceTypes"] === "array")
	{
		r7 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][7], Scope[1100][5], Scope[1100][5])
		ACCU = Scope[1100][4]["if"](r7, func_unknown_575839)
	}
	r8 = <TemplateObjectDescription
	r9 = Scope[1100][8]
	r7 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][8])
	ACCU = Scope[1100][4]["if"](r7)
	r6 = GetIterator(a2)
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
			if (Scope[None][827]["has"](r0)) continue
			if (!r3 === "array") continue
			if (!Scope[1100][6]["coerceTypes"] === "array") continue
			ACCU = r1(r3)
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
	ACCU = Scope[1100][4]["else"]()
	ACCU = Scope[1][834](Scope[1100][3])
	ACCU = Scope[1100][4]["endIf"]()
	r7 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][8])
	ACCU = Scope[1100][4]["if"](r7, func_unknown_576119)
	return undefined
}
function func_unknown_576119()
{
	ACCU = Scope[1100][4][<invalid-map:69737361](Scope[1100][5], Scope[1100][8])
	ACCU = Scope[1][830](Scope[1100][3], Scope[1100][8])
	return undefined
}
function func_unknown_575839()
{
	r5 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
	r2 = Scope[1100][4][<invalid-map:69737361](Scope[1100][5], r5)
	r1 = r2[<invalid-map:69737361]
	r4 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
	r1 = r1(Scope[1100][7], r4)
	r0 = r1["if"]
	r2 = Scope[1][832](Scope[1100][2], Scope[1100][5], Scope[1100][6]["strictNumbers"])
	return r0(r2, func_unknown_575932)
}
function func_unknown_575932()
{
	return Scope[1100][4][<invalid-map:69737361](Scope[1100][8], Scope[1100][5])
}
function func_unknown_576158(a0)
{
	r0 = a0
	CASE_1 = r0 === "number"
	CASE_2 = r0 === "integer"
	CASE_3 = r0 === "boolean"
	CASE_4 = r0 === "null"
	CASE_5 = r0 === "array"
	switch ()
	case a0 === "string":
	{
		r5 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][7], Scope[1100][7])
		r3 = Scope[1100][4]["elseIf"](r5)
		r2 = r3[<invalid-map:69737361]
		r5 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
		r2 = r2(Scope[1100][8], r5)
		r1 = r2["elseIf"]
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
		r1 = r1(r3)
		r0 = r1[<invalid-map:69737361]
		r3 = Scope[1][823]["_"](<TemplateObjectDescription)
		ACCU = r0(Scope[1100][8], r3)
		return undefined
	}
	case CASE_1:
	{
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][7], Scope[1100][5], Scope[1100][7], Scope[1100][5], Scope[1100][5], Scope[1100][5])
		r1 = Scope[1100][4]["elseIf"](r3)
		r0 = r1[<invalid-map:69737361]
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
		ACCU = r0(Scope[1100][8], r3)
		return undefined
	}
	case CASE_2:
	{
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][7], Scope[1100][5], Scope[1100][7], Scope[1100][5], Scope[1100][5], Scope[1100][5], Scope[1100][5])
		r1 = Scope[1100][4]["elseIf"](r3)
		r0 = r1[<invalid-map:69737361]
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
		ACCU = r0(Scope[1100][8], r3)
		return undefined
	}
	case CASE_3:
	{
		r5 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5], Scope[1100][5], Scope[1100][5])
		r3 = Scope[1100][4]["elseIf"](r5)
		r2 = r3[<invalid-map:69737361]
		r2 = r2(Scope[1100][8], false)
		r1 = r2["elseIf"]
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5], Scope[1100][5])
		r1 = r1(r3)
		r0 = r1[<invalid-map:69737361]
		ACCU = r0(Scope[1100][8], true)
		return undefined
	}
	case CASE_4:
	{
		r2 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5], Scope[1100][5], Scope[1100][5])
		ACCU = Scope[1100][4]["elseIf"](r2)
		ACCU = Scope[1100][4][<invalid-map:69737361](Scope[1100][8], null)
		return undefined
	}
	case CASE_5:
	{
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][7], Scope[1100][7], Scope[1100][7], Scope[1100][5])
		r1 = Scope[1100][4]["elseIf"](r3)
		r0 = r1[<invalid-map:69737361]
		r3 = Scope[1][823]["_"](<TemplateObjectDescription, Scope[1100][5])
		ACCU = r0(Scope[1100][8], r3)
	}
	default:
	{}
	return undefined
}
function func_unknown_575543(a0, a1)
{
	r0 = Scope[1]
	Scope[1101][2] = a1
	ACCU = Scope[1101][2]
	if (Scope[1101][2])
	{
		r1 = a0[<invalid-map:746c6966]
		ACCU = r1(func_unknown_575567)
	}
	else
	{
		ACCU = []
	}
	return ACCU
}
function func_unknown_575567(a0)
{
	ACCU = Scope[1][827]["has"](a0)
	if (!Scope[1][827]["has"](a0))
	{
		ACCU = Scope[1101][2] === "array"
		if (Scope[1101][2] === "array")
		{
			ACCU = a0 === "array"
		}
	}
	return ACCU
}
function func_unknown_575204(a0, a1)
{
	r5 = Scope[1]
	Scope[1102][3] = a0
	Scope[1102][2] = a1
	Scope[1102][4] = null
	Scope[1102][4] = Scope[1][828](Scope[1102][2], Scope[1102][3]["opts"]["coerceTypes"])
	ACCU = Scope[1102][2]["length"] > 0
	if (Scope[1102][2]["length"] > 0)
	{
		ACCU = Scope[1102][4]["length"] === 0
		if (Scope[1102][4]["length"] === 0)
		{
			ACCU = Scope[1102][2]["length"] === 1
			if (Scope[1102][2]["length"] === 1)
			{
				ACCU = Scope[1][821]["schemaHasRulesForType"](Scope[1102][3], Scope[1102][2][0])
			}
		}
		ACCU = !(ACCU)
	}
	r3 = ACCU
	if (ACCU)
	{
		r4 = Scope[1][832](Scope[1102][2], Scope[1102][3]["data"], Scope[1102][3]["opts"]["strictNumbers"], Scope[1][825]["Wrong"])
		ACCU = Scope[1102][3]["gen"]["if"](r4, func_unknown_575397)
	}
	return r3
}
function func_unknown_575397()
{
	if (Scope[1102][4]["length"])
	{
		ACCU = Scope[1][829](Scope[1102][3], Scope[1102][2], Scope[1102][4])
	}
	else
	{
		ACCU = Scope[1][834](Scope[1102][3])
	}
	return undefined
}
function func_unknown_575030(a0)
{
	ACCU = Array[<invalid-map:72417369](a0)
	if (Array[<invalid-map:72417369](a0))
	{
		ACCU = a0
	}
	else
	{
		ACCU = a0
		if (a0)
		{
			[0][0] = a0
			ACCU = [0]
		}
		else
		{
			ACCU = []
		}
	}
	r0 = ACCU
	r1 = r0[<invalid-map:72657665]
	if (r1(Scope[1][820]["isJSONType"]))
	{
		return r0
	}
	r2 = "type must be JSONType or JSONType[]:"
	r3 = r0[<invalid-map:6e696f6a]
	r5 = ","
	r2 = (r2 + r3(r5))
	ACCU = Error
	throw new Error(r2)
}
function func_unknown_574735(a0)
{
	r2 = a0["type"]
	r0 = Scope[1][826](r2)
	r1 = r0[<invalid-map:6c636e69]
	r3 = "null"
	if (r1(r3))
	{
		r1 = a0["nullable"]
		if (r1 === false)
		{
			r2 = "type: null contradicts nullable: false"
			ACCU = Error
			throw new Error(r2)
		}
	}
	else
	{
		if (!r0["length"])
		{
			if (!a0["nullable"] == undefined)
			{
				r2 = "\"nullable\" cannot be used without \"type\""
				ACCU = Error
				throw new Error(r2)
			}
		}
		r1 = a0["nullable"]
		if (r1 === true)
		{
			r1 = r0[<invalid-map:68737570]
			r3 = "null"
			ACCU = r1(r3)
		}
	}
	return r0
}
function func_unknown_574269(a0, a1)
{
	r1 = Scope[1]
	Scope[1103][2] = a0
	ACCU = !(Scope[1103][2][a1["keyword"]] === undefined)
	if (!!(Scope[1103][2][a1["keyword"]] === undefined))
	{
		r2 = a1["definition"]
		r0 = r2["implements"]
		if (r2["implements"] == null)
		ACCU = r0
			|| (r0 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			r2 = r0[<invalid-map:656d6f73]
			ACCU = r2(func_unknown_574373)
		}
	}
	return ACCU
}
function func_unknown_574373(a0)
{
	return !(Scope[1103][2][a0] === undefined)
}
function func_unknown_574199(a0, a1)
{
	r0 = Scope[1]
	Scope[1104][2] = a0
	r2 = a1["rules"]
	r1 = r2[<invalid-map:656d6f73]
	return r1(func_unknown_574225)
}
function func_unknown_574225(a0)
{
	return Scope[1][819](Scope[1104][2], a0)
}
function func_unknown_574087(a0, a1)
{
	r0 = a0["schema"]
	r1 = a0[<undefined]
	r2 = a1
	r4 = r1["RULES"]
	r4 = r4["types"]
	ACCU = r4[a1]
	r3 = r4[a1]
	if (r4[a1])
	{
		ACCU = !(r3 === true)
		if (!(r3 === true))
		{
			ACCU = Scope[1][818](r0, r3)
		}
	}
	return ACCU
}
function func_unknown_573655()
{
	r2 = { ...{"number": {"type": "number", "rules": []}, "string": {"type": "string", "rules": []}, "array": {"type": "array", "rules": []}, "object": {"type": "object", "rules": []}} }
	r2["integer"] = true
	r2["boolean"] = true
	r2["null"] = true
	{"types": <uninitialized_value, "rules": <uninitialized_value, "post": {"rules": []}, <invalid-map:6c6c61: {}, "keywords": {}}["types"] = r2
	[{"rules": []}, 0, 0, 0, 0][1] = {"number": {"type": "number", "rules": []}, "string": {"type": "string", "rules": []}, "array": {"type": "array", "rules": []}, "object": {"type": "object", "rules": []}}["number"]
	[{"rules": []}, 0, 0, 0, 0][2] = {"number": {"type": "number", "rules": []}, "string": {"type": "string", "rules": []}, "array": {"type": "array", "rules": []}, "object": {"type": "object", "rules": []}}["string"]
	[{"rules": []}, 0, 0, 0, 0][3] = {"number": {"type": "number", "rules": []}, "string": {"type": "string", "rules": []}, "array": {"type": "array", "rules": []}, "object": {"type": "object", "rules": []}}["array"]
	[{"rules": []}, 0, 0, 0, 0][4] = {"number": {"type": "number", "rules": []}, "string": {"type": "string", "rules": []}, "array": {"type": "array", "rules": []}, "object": {"type": "object", "rules": []}}["object"]
	{"types": <uninitialized_value, "rules": <uninitialized_value, "post": {"rules": []}, <invalid-map:6c6c61: {}, "keywords": {}}["rules"] = [{"rules": []}, 0, 0, 0, 0]
	return {"types": <uninitialized_value, "rules": <uninitialized_value, "post": {"rules": []}, <invalid-map:6c6c61: {}, "keywords": {}}
}
