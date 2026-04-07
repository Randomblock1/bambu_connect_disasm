function func_unknown_664006(a0)
{
	r0 = a0["required"]
	ACCU = Array[<invalid-map:72417369](r0)
	if (Array[<invalid-map:72417369](r0))
	{
		r1 = r0[<invalid-map:6c636e69]
		ACCU = r1(Scope[235][7])
	}
	return ACCU
}
function func_unknown_663263(a0)
{
	r4 = "valid"
	r0 = Scope[235][3]["name"](r4)
	{"keyword": "oneOf", "schemaProp": <uninitialized_value}["schemaProp"] = a0
	r1 = Scope[235][2]["subschema"]({"keyword": "oneOf", "schemaProp": <uninitialized_value}, r0)
	ACCU = Scope[235][2]["mergeEvaluated"](r1, Scope[1][1076]["Name"])
	return r0
}
function func_unknown_663076()
{
	r0 = Scope[235][12]()
	r4 = Scope[235][3]["if"]
	ACCU = Scope[235][3]["if"](false)
	if (!r0 == undefined)
	{
		r4 = Generator(ToObject(r0))
		r8 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r4.next().value == undefined) continue
			r1 = r4.next().value
			r3 = r4.next().value
			r14 = r1
			r11 = Scope[1][1076]["_"](<TemplateObjectDescription, Scope[235][9], r14)
			ACCU = Scope[235][3]["elseIf"](r11)
			//GetEnumeratedKeyedProperty
			r13 = r1
			r12 = Scope[235][11](r13)
			ACCU = Scope[235][3][<invalid-map:69737361](Scope[235][8], r12)
			ACCU = GeneratorStep(r8)
		}
	}
	ACCU = Scope[235][3]["else"]()
	{"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value}["discrError"] = Scope[1][1077]["DiscrError"]["Mapping"]
	{"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value}["tag"] = Scope[235][9]
	{"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value}["tagName"] = Scope[235][7]
	ACCU = Scope[235][2]["error"](false, {"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value})
	ACCU = Scope[235][3]["endIf"]()
	return undefined
}
function func_unknown_662303(a0)
{
	r4 = a0["params"]
	r0 = r4["discrError"]
	r1 = r4["tag"]
	r2 = r4["tagName"]
	r5 = r0
	r6 = r2
	r7 = r1
	return Scope[1][1076]["_"](<TemplateObjectDescription, r5, r6, r7)
}
function func_unknown_662170(a0)
{
	r3 = a0["params"]
	r0 = r3["discrError"]
	r1 = r3["tagName"]
	ACCU = r0 === Scope[1][1077]["DiscrError"][<invalid-map:676154]
	if (r0 === Scope[1][1077]["DiscrError"][<invalid-map:676154])
	{
		r2 = "tag \""
		r2 = (r2 + String(r1))
		ACCU = (r2 + "\" must be string")
	}
	else
	{
		r2 = "value of tag \""
		r2 = (r2 + String(r1))
		ACCU = (r2 + "\" must be in oneOf")
	}
	return ACCU
}
function func_unknown_662007(a0)
{
	a0[<invalid-map:676154] = "tag"
	a0["Mapping"] = "mapping"
	return undefined
}
function func_unknown_659607(a0, a1)
{
	r4 = Scope[1]
	Scope[237][3] = a0
	Scope[237][2] = a1
	Scope[237][4] = null
	Scope[237][5] = null
	Scope[237][6] = null
	Scope[237][7] = null
	Scope[237][8] = null
	Scope[237][9] = null
	Scope[237][10] = null
	Scope[237][11] = null
	Scope[237][4] = Scope[237][3]["gen"]
	Scope[237][5] = Scope[237][3]["data"]
	Scope[237][6] = Scope[237][3]["schema"]
	Scope[237][7] = Scope[237][3]["schemaCode"]
	Scope[237][8] = Scope[237][3]["it"]["opts"]
	Scope[237][9] = Scope[237][3]["it"]["errSchemaPath"]
	Scope[237][10] = Scope[237][3]["it"]["schemaEnv"]
	Scope[237][11] = Scope[237][3]["it"][<undefined]
	if (!Scope[237][8]["validateFormats"])
	{
		return undefined
	}
	if (Scope[237][3]["$data"])
	{
		ACCU = func_unknown_659765()
	}
	else
	{
		ACCU = func_unknown_660457()
	}
	return undefined
}
function func_unknown_660457()
{
	r4 = Scope[237]
	Scope[238][2] = null
	Scope[238][3] = null
	Scope[238][4] = null
	Scope[238][2] = Scope[237][11]["formats"][Scope[237][6]]
	if (!Scope[238][2])
	{
		ACCU = func_unknown_660563()
		return undefined
	}
	if (Scope[238][2] === true)
	{
		return undefined
	}
	r5 = func_unknown_660724(Scope[238][2])
	r7 = GetIterator(r5)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		if (!false)
		r8 = true
		r13 = r6()
		ACCU = r13["done"]
			&& (!r13["done"])
		{
			r13 = r13["value"]
			r8 = false
			ACCU = r13
		}
		else
		{
			r0 = undefined
			if (!r8)
			r8 = true
			r13 = r6()
				&& (!r13["done"])
			{
				r13 = r13["value"]
				r8 = false
				ACCU = r13
			}
			else
			{
				Scope[238][3] = undefined
				if (!r8)
				r8 = true
				r13 = r6()
					&& (!r13["done"])
				{
					r13 = r13["value"]
					r8 = false
					ACCU = r13
				}
				else
				{
					Scope[238][4] = undefined
					r10 = -1
					r9 = -1
				}
			}
		}
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r14 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r15 = r7["return"]
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	if (r0 === Scope[237][2])
	{
		r7 = func_unknown_661027()
		ACCU = Scope[237][3]["pass"](r7)
	}
	return undefined
}
function func_unknown_661027()
{
	if (typeof(Scope[238][2]) == "object")
	{
		if (!Scope[238][2] instanceof RegExp)
		{
			if (Scope[238][2]["async"])
			{
				if (!Scope[237][10]["$async"])
				{
					r1 = "async format in sync schema"
					ACCU = Error
					throw new Error(r1)
				}
				return Scope[1][1074]["_"](<TemplateObjectDescription, Scope[238][4], Scope[237][5])
			}
		}
	}
	ACCU = typeof(Scope[238][3]) == "function"
	if (typeof(Scope[238][3]) == "function")
	{
		ACCU = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[238][4], Scope[237][5])
	}
	else
	{
		ACCU = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[238][4], Scope[237][5])
	}
	return ACCU
}
function func_unknown_660724(a0)
{
	ACCU = a0 instanceof RegExp
	if (a0 instanceof RegExp)
	{
		ACCU = Scope[1][1074]["regexpCode"](a0)
	}
	else
	{
		ACCU = Scope[237][8]["code"]["formats"]
		if (Scope[237][8]["code"]["formats"])
		{
			r5 = Scope[1][1074]["getProperty"](Scope[237][6])
			ACCU = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[237][8]["code"]["formats"], r5)
		}
		else
		{
			ACCU = undefined
		}
	}
	r0 = ACCU
	r4 = "formats"
	{"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value}["key"] = Scope[237][6]
	{"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = a0
	{"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value}["code"] = r0
	r1 = Scope[237][4]["scopeValue"](r4, {"key": <uninitialized_value, "ref": <uninitialized_value, "code": <uninitialized_value})
	if (typeof(a0) == "object")
	ACCU = a0 instanceof RegExp
		&& (!a0 instanceof RegExp)
	{
		ACCU = a0["type"]
		if (!a0["type"])
		{
			ACCU = "string"
		}
		[0, 0, 0][0] = ACCU
		[0, 0, 0][1] = a0[<invalid-map:696c6176]
		[0, 0, 0][2] = Scope[1][1074]["_"](<TemplateObjectDescription, r1)
		ACCU = [0, 0, 0]
	}
	else
	{
		["string", 0, 0][1] = a0
		["string", 0, 0][2] = r1
		ACCU = ["string", 0, 0]
	}
	return ACCU
}
function func_unknown_660563()
{
	if (Scope[237][8]["strictSchema"] === false)
	{
		r3 = func_unknown_660647()
		ACCU = Scope[237][11]["logger"][<invalid-map:6e726177](r3)
		return undefined
	}
	r2 = func_unknown_660647()
	ACCU = Error
	throw new Error(r2)
}
function func_unknown_660647()
{
	r0 = "unknown format \""
	r0 = (r0 + String(Scope[237][6]))
	r0 = (r0 + "\" ignored in schema at path \"")
	r0 = (r0 + String(Scope[237][9]))
	return (r0 + "\"")
}
function func_unknown_659765()
{
	r3 = Scope[237]
	Scope[239][2] = null
	Scope[239][3] = null
	Scope[239][4] = null
	r6 = "formats"
	{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = Scope[237][11]["formats"]
	{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[237][8]["code"]["formats"]
	r0 = Scope[237][4]["scopeValue"](r6, {"ref": <uninitialized_value, "code": <uninitialized_value})
	r6 = "fDef"
	r9 = r0
	r7 = Scope[1][1074]["_"](<TemplateObjectDescription, r9, Scope[237][7])
	Scope[239][2] = Scope[237][4]["const"](r6, r7)
	r6 = "fType"
	Scope[239][3] = Scope[237][4]["let"](r6)
	r6 = "format"
	Scope[239][4] = Scope[237][4]["let"](r6)
	r6 = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][2], Scope[239][2])
	ACCU = Scope[237][4]["if"](r6, func_unknown_659978, func_unknown_660060)
	r7 = func_unknown_660150()
	r8 = func_unknown_660221()
	r6 = Scope[1][1074][<invalid-map:726f](r7, r8)
	ACCU = Scope[237][3]["fail$data"](r6)
	return undefined
}
function func_unknown_660060()
{
	r4 = Scope[1][1074]["_"](<TemplateObjectDescription)
	r1 = Scope[237][4][<invalid-map:69737361](Scope[239][3], r4)
	r0 = r1[<invalid-map:69737361]
	return r0(Scope[239][4], Scope[239][2])
}
function func_unknown_659978()
{
	r4 = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][2])
	r1 = Scope[237][4][<invalid-map:69737361](Scope[239][3], r4)
	r0 = r1[<invalid-map:69737361]
	r3 = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][2])
	return r0(Scope[239][4], r3)
}
function func_unknown_660221()
{
	ACCU = Scope[237][10]["$async"]
	if (Scope[237][10]["$async"])
	{
		ACCU = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][2], Scope[239][4], Scope[237][5], Scope[239][4], Scope[237][5])
	}
	else
	{
		ACCU = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][4], Scope[237][5])
	}
	r0 = ACCU
	r5 = r0
	r1 = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][4], r5, Scope[239][4], Scope[237][5])
	r8 = r1
	return Scope[1][1074]["_"](<TemplateObjectDescription, Scope[239][4], Scope[239][4], Scope[239][3], Scope[237][2], r8)
}
function func_unknown_660150()
{
	ACCU = Scope[237][8]["strictSchema"] === false
	if (Scope[237][8]["strictSchema"] === false)
	{
		ACCU = Scope[1][1074]["nil"]
	}
	else
	{
		ACCU = Scope[1][1074]["_"](<TemplateObjectDescription, Scope[237][7], Scope[239][4])
	}
	return ACCU
}
function func_unknown_659475(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][1074]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_659413(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][1074]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_658697(a0)
{
	r2 = Scope[1]
	Scope[240][2] = a0
	Scope[240][3] = null
	Scope[240][4] = null
	Scope[240][5] = null
	Scope[240][6] = null
	Scope[240][7] = func_unknown_659039
	Scope[240][3] = Scope[240][2]["gen"]
	Scope[240][4] = Scope[240][2]["it"]
	ACCU = Scope[240][4]["items"]
	if (!Scope[240][4]["items"])
	{
		ACCU = 0
	}
	Scope[240][5] = ACCU
	if (Scope[240][5] === true)
	{
		return undefined
	}
	r5 = "len"
	r6 = Scope[1][1072]["_"](<TemplateObjectDescription, Scope[240][2]["data"])
	Scope[240][6] = Scope[240][3]["const"](r5, r6)
	if (Scope[240][2]["schema"] === false)
	{
		{"len": <uninitialized_value}["len"] = Scope[240][5]
		ACCU = Scope[240][2]["setParams"]({"len": <uninitialized_value})
		r5 = Scope[1][1072]["_"](<TemplateObjectDescription, Scope[240][6], Scope[240][5])
		ACCU = Scope[240][2]["fail"](r5)
	}
	else
	{
		if (typeof(Scope[240][2]["schema"]) == "object")
		{
			if (!Scope[1][1073]["alwaysValidSchema"](Scope[240][4], Scope[240][2]["schema"]))
			{
				r3 = Scope[240]
				Scope[241][2] = null
				r6 = "valid"
				r7 = Scope[1][1072]["_"](<TemplateObjectDescription, Scope[240][6], Scope[240][5])
				Scope[241][2] = Scope[240][3]["var"](r6, r7)
				r6 = Scope[1][1072]["not"](Scope[241][2])
				ACCU = Scope[240][3]["if"](r6, func_unknown_658998)
				ACCU = Scope[240][2]["ok"](Scope[241][2])
				ACCU = Scope[240]
			}
		}
	}
	Scope[240][4]["items"] = true
	return undefined
}
function func_unknown_658998()
{
	return Scope[240][7](Scope[241][2], Scope[240][5])
}
function func_unknown_659039(a0, a1)
{
	r0 = Scope[240]
	Scope[242][2] = a0
	r3 = "i"
	r4 = a1
	ACCU = Scope[240][3]["forRange"](r3, r4, Scope[240][6], func_unknown_659064)
	return undefined
}
function func_unknown_659064(a0)
{
	{"keyword": "unevaluatedItems", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataProp"] = a0
	{"keyword": "unevaluatedItems", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataPropType"] = Scope[1][1073]["Type"]["Num"]
	ACCU = Scope[240][2]["subschema"]({"keyword": "unevaluatedItems", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, Scope[242][2])
	if (!Scope[240][4]["allErrors"])
	{
		r2 = Scope[1][1072]["not"](Scope[242][2])
		ACCU = Scope[240][3]["if"](r2, func_unknown_659180)
	}
	return undefined
}
function func_unknown_659180()
{
	return Scope[240][3]["break"]()
}
function func_unknown_658563(a0)
{
	r2 = a0["params"]
	r0 = r2["len"]
	return Scope[1][1072]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_658489(a0)
{
	r2 = a0["params"]
	r0 = r2["len"]
	return Scope[1][1072]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_657594(a0)
{
	r1 = Scope[1]
	Scope[243][2] = a0
	Scope[243][3] = null
	Scope[243][4] = null
	Scope[243][5] = null
	Scope[243][6] = null
	Scope[243][7] = null
	Scope[243][8] = null
	Scope[243][9] = func_unknown_657955
	Scope[243][10] = func_unknown_658229
	Scope[243][11] = func_unknown_658282
	Scope[243][3] = Scope[243][2]["gen"]
	Scope[243][4] = Scope[243][2]["schema"]
	Scope[243][5] = Scope[243][2]["data"]
	Scope[243][6] = Scope[243][2]["it"]
	if (!Scope[243][2]["errsCount"])
	{
		r3 = "ajv implementation error"
		ACCU = Error
		throw new Error(r3)
	}
	Scope[243][7] = Scope[243][6]["allErrors"]
	Scope[243][8] = Scope[243][6]["props"]
	if (Scope[243][8] instanceof Scope[1][1069]["Name"])
	{
		r4 = Scope[1][1069]["_"](<TemplateObjectDescription, Scope[243][8])
		ACCU = Scope[243][3]["if"](r4, func_unknown_657775)
	}
	else
	{
		if (!(Scope[243][8] === true))
		{
			r4 = "key"
			ACCU = Scope[243][3]["forIn"](r4, Scope[243][5], func_unknown_657846)
		}
	}
	Scope[243][6]["props"] = true
	r4 = Scope[1][1069]["_"](<TemplateObjectDescription, Scope[243][2]["errsCount"], Scope[1][1071]["default"]["errors"])
	ACCU = Scope[243][2]["ok"](r4)
	return undefined
}
function func_unknown_657846(a0)
{
	r0 = Scope[243]
	Scope[244][2] = a0
	ACCU = Scope[243][8]
	if (Scope[243][8] == undefined)
	{
		ACCU = Scope[243][9](Scope[244][2])
	}
	else
	{
		r3 = Scope[243][11](Scope[243][8], Scope[244][2])
		ACCU = Scope[243][3]["if"](r3, func_unknown_657877)
	}
	return ACCU
}
function func_unknown_657877()
{
	return Scope[243][9](Scope[244][2])
}
function func_unknown_657775()
{
	r2 = "key"
	return Scope[243][3]["forIn"](r2, Scope[243][5], func_unknown_657795)
}
function func_unknown_657795(a0)
{
	r0 = Scope[243]
	Scope[245][2] = a0
	r3 = Scope[243][10](Scope[243][8], Scope[245][2])
	return Scope[243][3]["if"](r3, func_unknown_657810)
}
function func_unknown_657810()
{
	return Scope[243][9](Scope[245][2])
}
function func_unknown_658282(a0, a1)
{
	r0 = []
	if (!a0 == undefined)
	{
		r4 = Generator(ToObject(a0))
		r8 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r4.next().value == undefined) continue
			r1 = r4.next().value
			r3 = r4.next().value
			//GetEnumeratedKeyedProperty
			r9 = r1
			if (!r9 === true) continue
			r9 = r0[<invalid-map:68737570]
			r13 = a1
			r14 = r3
			r11 = Scope[1][1069]["_"](<TemplateObjectDescription, r13, r14)
			ACCU = r9(r11)
			ACCU = GeneratorStep(r8)
		}
	}
	r5 = undefined
	r6 = r0
	return Scope[1][1069][<invalid-map:646e61].call(r5, ...r6)
}
function func_unknown_658229(a0, a1)
{
	r2 = a0
	r3 = r2
	r4 = a1
	return Scope[1][1069]["_"](<TemplateObjectDescription, r2, r3, r4)
}
function func_unknown_657955(a0)
{
	if (Scope[243][4] === false)
	{
		{"unevaluatedProperty": <uninitialized_value}["unevaluatedProperty"] = a0
		ACCU = Scope[243][2]["setParams"]({"unevaluatedProperty": <uninitialized_value})
		ACCU = Scope[243][2]["error"]()
		if (!Scope[243][7])
		{
			ACCU = Scope[243][3]["break"]()
		}
		return undefined
	}
	if (!Scope[1][1070]["alwaysValidSchema"](Scope[243][6], Scope[243][4]))
	{
		r3 = "valid"
		r0 = Scope[243][3]["name"](r3)
		{"keyword": "unevaluatedProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataProp"] = a0
		{"keyword": "unevaluatedProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataPropType"] = Scope[1][1070]["Type"]["Str"]
		ACCU = Scope[243][2]["subschema"]({"keyword": "unevaluatedProperties", "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, r0)
		if (!Scope[243][7])
		{
			r3 = Scope[1][1069]["not"](r0)
			ACCU = Scope[243][3]["if"](r3, func_unknown_658203)
		}
	}
	return undefined
}
function func_unknown_658203()
{
	return Scope[243][3]["break"]()
}
function func_unknown_657411(a0)
{
	r0 = a0["params"]
	r3 = r0["unevaluatedProperty"]
	return Scope[1][1069]["_"](<TemplateObjectDescription, r3)
}
function func_unknown_657001(a0)
{
	r0 = a0["keyword"]
	r1 = a0["parentSchema"]
	r2 = a0["it"]
	if (r1[<undefined] === undefined)
	{
		r5 = "\""
		r5 = (r5 + String(r0))
		r5 = (r5 + "\" without \"contains\" is ignored")
		ACCU = Scope[1][1068]["checkStrictMode"](r2, r5)
	}
	return undefined
}
function func_unknown_656803(a0)
{
	return Scope[1][1067]["validateSchemaDeps"](a0)
}
function func_unknown_656612(a0)
{
	return Scope[1][1066]["validatePropertyDeps"](a0)
}
function func_unknown_656257(a0)
{
	r2 = a0["schema"]
	return Scope[1][1065]["dynamicRef"](a0, r2)
}
function func_unknown_656010(a0)
{
	if (a0["schema"])
	{
		r2 = ""
		ACCU = Scope[1][1063]["dynamicAnchor"](a0, r2)
	}
	else
	{
		r1 = a0["it"]
		r2 = "$recursiveAnchor: false is ignored"
		ACCU = Scope[1][1064]["checkStrictMode"](r1, r2)
	}
	return undefined
}
function func_unknown_655320(a0)
{
	r2 = a0["schema"]
	return Scope[1][1062](a0, r2)
}
function func_unknown_654626(a0)
{
	r2 = a0["schema"]
	return Scope[1][1057](a0, r2)
}
function func_unknown_653923(a0)
{
	r0 = a0["keyword"]
	r1 = a0["parentSchema"]
	r2 = a0["it"]
	if (r1["if"] === undefined)
	{
		r5 = "\""
		r5 = (r5 + String(r0))
		r5 = (r5 + "\" without \"if\" is ignored")
		ACCU = Scope[1][1036]["checkStrictMode"](r2, r5)
	}
	return undefined
}
function func_unknown_652978(a0)
{
	r7 = Scope[1]
	Scope[246][2] = a0
	Scope[246][3] = null
	Scope[246][4] = null
	Scope[246][5] = null
	Scope[246][3] = Scope[246][2]["gen"]
	if (Scope[246][2]["parentSchema"]["then"] === undefined)
	{
		if (Scope[246][2]["parentSchema"]["else"] === undefined)
		{
			r10 = "\"if\" without \"then\" and \"else\" is ignored"
			ACCU = Scope[1][1034]["checkStrictMode"](Scope[246][2]["it"], r10)
		}
	}
	r10 = "then"
	r2 = Scope[1][1035](Scope[246][2]["it"], r10)
	r10 = "else"
	r3 = Scope[1][1035](Scope[246][2]["it"], r10)
	if (!r2)
	{
		if (!r3)
		{
			return undefined
		}
	}
	r10 = "valid"
	Scope[246][4] = Scope[246][3]["let"](r10, true)
	r10 = "_valid"
	Scope[246][5] = Scope[246][3]["name"](r10)
	ACCU = func_unknown_653417()
	ACCU = Scope[246][2]["reset"]()
	if (r2)
		&& (r3)
	{
		r10 = "ifClause"
		r6 = Scope[246][3]["let"](r10)
		{"ifClause": <uninitialized_value}["ifClause"] = r6
		ACCU = Scope[246][2]["setParams"]({"ifClause": <uninitialized_value})
		r12 = "then"
		r11 = func_unknown_653534(r12, r6)
		r13 = "else"
		r12 = func_unknown_653534(r13, r6)
		ACCU = Scope[246][3]["if"](Scope[246][5], r11, r12)
	}
	else
	{
		if (r2)
		{
			r12 = "then"
			r11 = func_unknown_653534(r12)
			ACCU = Scope[246][3]["if"](Scope[246][5], r11)
		}
		else
		{
			r10 = Scope[1][1033]["not"](Scope[246][5])
			r12 = "else"
			r11 = func_unknown_653534(r12)
			ACCU = Scope[246][3]["if"](r10, r11)
		}
	}
	ACCU = Scope[246][2]["pass"](Scope[246][4], func_unknown_653390)
	return undefined
}
function func_unknown_653390()
{
	return Scope[246][2]["error"](true)
}
function func_unknown_653534(a0, a1)
{
	r0 = Scope[246]
	Scope[247][3] = a0
	Scope[247][2] = a1
	return func_unknown_653546
}
function func_unknown_653546()
{
	{"keyword": <uninitialized_value}["keyword"] = Scope[247][3]
	r0 = Scope[246][2]["subschema"]({"keyword": <uninitialized_value}, Scope[246][5])
	ACCU = Scope[246][3][<invalid-map:69737361](Scope[246][4], Scope[246][5])
	ACCU = Scope[246][2]["mergeValidEvaluated"](r0, Scope[246][4])
	if (Scope[247][2])
	{
		r4 = Scope[1][1033]["_"](<TemplateObjectDescription, Scope[247][3])
		ACCU = Scope[246][3][<invalid-map:69737361](Scope[247][2], r4)
	}
	else
	{
		{"ifClause": <uninitialized_value}["ifClause"] = Scope[247][3]
		ACCU = Scope[246][2]["setParams"]({"ifClause": <uninitialized_value})
	}
	return undefined
}
function func_unknown_653417()
{
	r0 = Scope[246][2]["subschema"]({"keyword": "if", "compositeRule": <true, "createErrors": <false, "allErrors": <false}, Scope[246][5])
	ACCU = Scope[246][2]["mergeEvaluated"](r0)
	return undefined
}
function func_unknown_652844(a0)
{
	r0 = a0["params"]
	r3 = r0["ifClause"]
	return Scope[1][1033]["_"](<TemplateObjectDescription, r3)
}
function func_unknown_652777(a0)
{
	r0 = a0["params"]
	r3 = r0["ifClause"]
	return Scope[1][1033]["str"](<TemplateObjectDescription, r3)
}
function func_unknown_652407(a0)
{
	r2 = Scope[1]
	Scope[248][2] = a0
	Scope[248][3] = null
	Scope[248][4] = null
	Scope[248][3] = Scope[248][2]["it"]
	if (!Array[<invalid-map:72417369](Scope[248][2]["schema"]))
	{
		r4 = "ajv implementation error"
		ACCU = Error
		throw new Error(r4)
	}
	r5 = "valid"
	Scope[248][4] = Scope[248][2]["gen"]["name"](r5)
	ACCU = Scope[248][2]["schema"][<invalid-map:45726f66](func_unknown_652539)
	return undefined
}
function func_unknown_652539(a0, a1)
{
	if (Scope[1][1032]["alwaysValidSchema"](Scope[248][3], a0))
	{
		return undefined
	}
	{"keyword": "allOf", "schemaProp": <uninitialized_value}["schemaProp"] = a1
	r0 = Scope[248][2]["subschema"]({"keyword": "allOf", "schemaProp": <uninitialized_value}, Scope[248][4])
	ACCU = Scope[248][2]["ok"](Scope[248][4])
	ACCU = Scope[248][2]["mergeEvaluated"](r0)
	return undefined
}
function func_unknown_651656(a0)
{
	r3 = Scope[1]
	Scope[249][2] = a0
	Scope[249][3] = null
	Scope[249][4] = null
	Scope[249][5] = null
	Scope[249][6] = null
	Scope[249][7] = null
	Scope[249][8] = null
	Scope[249][3] = Scope[249][2]["gen"]
	Scope[249][4] = Scope[249][2]["it"]
	if (!Array[<invalid-map:72417369](Scope[249][2]["schema"]))
	{
		r5 = "ajv implementation error"
		ACCU = Error
		throw new Error(r5)
	}
	if (Scope[249][4]["opts"]["discriminator"])
	{
		if (Scope[249][2]["parentSchema"]["discriminator"])
		{
			return undefined
		}
	}
	Scope[249][5] = Scope[249][2]["schema"]
	r6 = "valid"
	Scope[249][6] = Scope[249][3]["let"](r6, false)
	r6 = "passing"
	Scope[249][7] = Scope[249][3]["let"](r6, null)
	r6 = "_valid"
	Scope[249][8] = Scope[249][3]["name"](r6)
	{"passing": <uninitialized_value}["passing"] = Scope[249][7]
	ACCU = Scope[249][2]["setParams"]({"passing": <uninitialized_value})
	ACCU = Scope[249][3]["block"](func_unknown_651978)
	ACCU = Scope[249][2]["result"](Scope[249][6], func_unknown_651937, func_unknown_651951)
	return undefined
}
function func_unknown_651951()
{
	return Scope[249][2]["error"](true)
}
function func_unknown_651937()
{
	return Scope[249][2]["reset"]()
}
function func_unknown_651978()
{
	ACCU = Scope[249][5][<invalid-map:45726f66](func_unknown_651991)
	return undefined
}
function func_unknown_651991(a0, a1)
{
	r0 = Scope[249]
	Scope[250][2] = a1
	Scope[250][3] = null
	Scope[250][3] = undefined
	if (Scope[1][1031]["alwaysValidSchema"](Scope[249][4], a0))
	{
		ACCU = Scope[249][3]["var"](Scope[249][8], true)
	}
	else
	{
		{"keyword": "oneOf", "schemaProp": <uninitialized_value, "compositeRule": <true}["schemaProp"] = Scope[250][2]
		Scope[250][3] = Scope[249][2]["subschema"]({"keyword": "oneOf", "schemaProp": <uninitialized_value, "compositeRule": <true}, Scope[249][8])
	}
	if (Scope[250][2] > 0)
	{
		r6 = Scope[1][1030]["_"](<TemplateObjectDescription, Scope[249][8], Scope[249][6])
		r4 = Scope[249][3]["if"](r6)
		r3 = r4[<invalid-map:69737361]
		r3 = r3(Scope[249][6], false)
		r2 = r3[<invalid-map:69737361]
		r5 = Scope[1][1030]["_"](<TemplateObjectDescription, Scope[249][7], Scope[250][2])
		r2 = r2(Scope[249][7], r5)
		r1 = r2["else"]
		ACCU = r1()
	}
	ACCU = Scope[249][3]["if"](Scope[249][8], func_unknown_652206)
	return undefined
}
function func_unknown_652206()
{
	ACCU = Scope[249][3][<invalid-map:69737361](Scope[249][6], true)
	ACCU = Scope[249][3][<invalid-map:69737361](Scope[249][7], Scope[250][2])
	if (Scope[250][3])
	{
		ACCU = Scope[249][2]["mergeEvaluated"](Scope[250][3], Scope[1][1030]["Name"])
	}
	return undefined
}
function func_unknown_651533(a0)
{
	r0 = a0["params"]
	r3 = r0["passing"]
	return Scope[1][1030]["_"](<TemplateObjectDescription, r3)
}
function func_unknown_650905(a0)
{
	r4 = Scope[1]
	Scope[251][2] = a0
	if (Scope[1][1029]["alwaysValidSchema"](Scope[251][2]["it"], Scope[251][2]["schema"]))
	{
		ACCU = Scope[251][2]["fail"]()
		return undefined
	}
	r7 = "valid"
	r3 = Scope[251][2]["gen"]["name"](r7)
	ACCU = Scope[251][2]["subschema"]({"keyword": "not", "compositeRule": <true, "createErrors": <false, "allErrors": <false}, r3)
	r7 = r3
	ACCU = Scope[251][2]["failResult"](r7, func_unknown_651104, func_unknown_651118)
	return undefined
}
function func_unknown_651118()
{
	return Scope[251][2]["error"]()
}
function func_unknown_651104()
{
	return Scope[251][2]["reset"]()
}
function func_unknown_649766(a0)
{
	r3 = Scope[1]
	Scope[252][2] = a0
	Scope[252][3] = null
	Scope[252][4] = null
	Scope[252][5] = null
	Scope[252][6] = null
	Scope[252][7] = null
	Scope[252][8] = null
	Scope[252][9] = null
	Scope[252][10] = null
	Scope[252][11] = null
	Scope[252][12] = func_unknown_650283
	Scope[252][13] = func_unknown_650430
	Scope[252][3] = Scope[252][2]["gen"]
	Scope[252][4] = Scope[252][2]["schema"]
	Scope[252][5] = Scope[252][2]["data"]
	Scope[252][6] = Scope[252][2]["it"]
	Scope[252][7] = Scope[1][1025]["allSchemaProperties"](Scope[252][4])
	Scope[252][8] = Scope[252][7][<invalid-map:746c6966](func_unknown_649875)
	if (Scope[252][7]["length"] === 0)
		|| (Scope[252][8]["length"] === Scope[252][7]["length"])
		&& (!Scope[252][6]["opts"]["unevaluated"])
		|| (Scope[252][6]["props"] === true)
	{
		return undefined
	}
	ACCU = Scope[252][6]["opts"]["strictSchema"]
	if (Scope[252][6]["opts"]["strictSchema"])
	{
		ACCU = !(Scope[252][6]["opts"]["allowMatchingProperties"])
		if (!(Scope[252][6]["opts"]["allowMatchingProperties"]))
		{
			ACCU = Scope[252][2]["parentSchema"]["properties"]
		}
	}
	Scope[252][9] = ACCU
	r6 = "valid"
	Scope[252][10] = Scope[252][3]["name"](r6)
	if (!(Scope[252][6]["props"] === true))
	{
		if (!(Scope[252][6]["props"] instanceof Scope[1][1026]["Name"]))
		{
			r5 = Scope[1][1028]["evaluatedPropsToName"](Scope[252][3], Scope[252][6]["props"])
			Scope[252][6]["props"] = Scope[1][1028]["evaluatedPropsToName"](Scope[252][3], Scope[252][6]["props"])
			ACCU = r5
		}
	}
	Scope[252][11] = Scope[252][6]["props"]
	ACCU = func_unknown_650201()
	return undefined
}
function func_unknown_649875(a0)
{
	return Scope[1][1027]["alwaysValidSchema"](Scope[252][6], Scope[252][4][a0])
}
function func_unknown_650430(a0)
{
	r0 = Scope[252]
	Scope[253][2] = a0
	r3 = "key"
	ACCU = Scope[252][3]["forIn"](r3, Scope[252][5], func_unknown_650450)
	return undefined
}
function func_unknown_650450(a0)
{
	r0 = Scope[253]
	Scope[254][2] = a0
	r5 = Scope[1][1025]["usePattern"](Scope[252][2], Scope[253][2])
	r3 = Scope[1][1026]["_"](<TemplateObjectDescription, r5, Scope[254][2])
	ACCU = Scope[252][3]["if"](r3, func_unknown_650506)
	return undefined
}
function func_unknown_650506()
{
	r0 = Scope[252][8][<invalid-map:6c636e69](Scope[253][2])
	if (!Scope[252][8][<invalid-map:6c636e69](Scope[253][2]))
	{
		{"keyword": "patternProperties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["schemaProp"] = Scope[253][2]
		{"keyword": "patternProperties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataProp"] = Scope[254][2]
		{"keyword": "patternProperties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}["dataPropType"] = Scope[1][1028]["Type"]["Str"]
		ACCU = Scope[252][2]["subschema"]({"keyword": "patternProperties", "schemaProp": <uninitialized_value, "dataProp": <uninitialized_value, "dataPropType": <uninitialized_value}, Scope[252][10])
	}
	if (Scope[252][6]["opts"]["unevaluated"])
		&& (!Scope[252][11] === true)
	{
		r3 = Scope[1][1026]["_"](<TemplateObjectDescription, Scope[252][11], Scope[254][2])
		ACCU = Scope[252][3][<invalid-map:69737361](r3, true)
	}
	else
	{
		if (!(r0))
		{
			if (!(Scope[252][6]["allErrors"]))
			{
				r3 = Scope[1][1026]["not"](Scope[252][10])
				ACCU = Scope[252][3]["if"](r3, func_unknown_650728)
			}
		}
	}
	return undefined
}
function func_unknown_650728()
{
	return Scope[252][3]["break"]()
}
function func_unknown_650283(a0)
{
	if (!Scope[252][9] == undefined)
	{
		r3 = Generator(ToObject(Scope[252][9]))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r0 = r3.next().value
			r2 = r3.next().value
			ACCU = RegExp
			r9 = new RegExp(r0)
			r8 = r9[<invalid-map:74736574]
			if (!r8(r0)) continue
			r10 = "property"
			r10 = (r10 + String(r2))
			r10 = (r10 + " matches pattern")
			r10 = (r10 + String(a0))
			r10 = (r10 + " (use allowMatchingProperties)")
			ACCU = Scope[1][1027]["checkStrictMode"](Scope[252][6], r10)
			ACCU = GeneratorStep(r7)
		}
	}
	return undefined
}
function func_unknown_650201()
{
	r4 = GetIterator(Scope[252][7])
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
			ACCU = Scope[252][9]
			if (Scope[252][9])
			{
				ACCU = Scope[252][12](r2)
				if (Scope[252][6]["allErrors"])
				{
					ACCU = Scope[252][13](r2)
					continue
					ACCU = Scope[252][3]["var"](Scope[252][10], true)
					ACCU = Scope[252][13](r2)
					ACCU = Scope[252][3]["if"](Scope[252][10])
				}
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
function func_unknown_648779(a0)
{
	r13 = Scope[1]
	Scope[255][2] = a0
	Scope[255][3] = null
	Scope[255][4] = null
	Scope[255][5] = null
	r7 = func_unknown_649442
	r8 = func_unknown_649523
	r0 = Scope[255][2]["gen"]
	Scope[255][3] = Scope[255][2]["schema"]
	r2 = Scope[255][2]["data"]
	Scope[255][4] = Scope[255][2]["it"]
	if (Scope[255][4]["opts"]["removeAdditional"] === <invalid-map:6c6c61)
	{
		if (Scope[255][2]["parentSchema"]["additionalProperties"] === undefined)
		{
			r19 = "additionalProperties"
			ACCU = Scope[1][1021]["KeywordCxt"]
			r16 = new Scope[1][1021]["KeywordCxt"](Scope[255][4], Scope[1][1024]["default"], r19)
			ACCU = Scope[1][1024]["default"]["code"](r16)
		}
	}
	r3 = Scope[1][1022]["allSchemaProperties"](Scope[255][3])
	r15 = GetIterator(r3)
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
			r4 = r21
			r12 = r4
			ACCU = Scope[255][4]["definedProperties"]["add"](r4)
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
	if (Scope[255][4]["opts"]["unevaluated"])
	{
		if (r3["length"])
		{
			if (!(Scope[255][4]["props"] === true))
			{
				r18 = Scope[1][1023]["toHash"](r3)
				r15 = Scope[1][1023]["mergeEvaluated"]["props"](Scope[255][2]["gen"], r18, Scope[255][4]["props"])
				Scope[255][4]["props"] = Scope[1][1023]["mergeEvaluated"]["props"](Scope[255][2]["gen"], r18, Scope[255][4]["props"])
				ACCU = r15
			}
		}
	}
	r14 = r3[<invalid-map:746c6966]
	r5 = r14(func_unknown_649177)
	r14 = r5["length"]
	if (r14 === 0)
	{
		return undefined
	}
	r16 = "valid"
	Scope[255][5] = Scope[255][2]["gen"]["name"](r16)
	r15 = GetIterator(r5)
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
			r6 = r21
			r10 = r6
			ACCU = r7(r6)
			if (r7(r6))
			{
				ACCU = r8(r10)
			}
			else
			{
				r21 = r0["if"]
				r24 = r0
				r25 = r2
				r26 = r10
				r23 = Scope[None][1022]["propertyInData"](r24, r25, r26, Scope[255][4]["opts"]["ownProperties"])
				ACCU = r21(r23)
				ACCU = r8(r10)
				if (!Scope[255][4]["allErrors"])
				{
					r22 = r0["else"]
					r22 = r22()
					r21 = r22["var"]
					ACCU = r21(Scope[255][5], true)
					r21 = r0["endIf"]
					ACCU = r21()
					ACCU = Scope[255][2]["it"]["definedProperties"]["add"](r10)
					ACCU = Scope[255][2]["ok"](Scope[255][5])
				}
				r18 = -1
				r17 = -1
			}
		}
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
	return undefined
}
