function func_unknown_638086()
{
	r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[274][6], Scope[274][4])
	ACCU = Scope[272][3][<invalid-map:69737361](Scope[274][2], r3)
	ACCU = Scope[272][2]["error"]()
	r1 = Scope[272][3][<invalid-map:69737361](Scope[272][6], false)
	r0 = r1["break"]
	ACCU = r0()
	return undefined
}
function func_unknown_637679()
{
	ACCU = Scope[272][7]["length"] > 0
	if (Scope[272][7]["length"] > 0)
	{
		ACCU = !(Scope[272][7][<invalid-map:656d6f73](func_unknown_637709))
	}
	return ACCU
}
function func_unknown_637709(a0)
{
	ACCU = a0 === "object"
	if (!a0 === "object")
	{
		ACCU = a0 === "array"
	}
	return ACCU
}
function func_unknown_637530()
{
	r0 = Scope[272]
	Scope[275][2] = null
	Scope[275][3] = null
	r3 = "i"
	r4 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[272][4])
	Scope[275][2] = Scope[272][3]["let"](r3, r4)
	r3 = "j"
	Scope[275][3] = Scope[272][3]["let"](r3)
	{"i": <uninitialized_value, "j": <uninitialized_value}["i"] = Scope[275][2]
	{"i": <uninitialized_value, "j": <uninitialized_value}["j"] = Scope[275][3]
	ACCU = Scope[272][2]["setParams"]({"i": <uninitialized_value, "j": <uninitialized_value})
	ACCU = Scope[272][3][<invalid-map:69737361](Scope[272][6], true)
	r3 = Scope[1][992]["_"](<TemplateObjectDescription, Scope[275][2])
	ACCU = Scope[272][3]["if"](r3, func_unknown_637649)
	return undefined
}
function func_unknown_637649()
{
	ACCU = Scope[272][8]()
	if (Scope[272][8]())
	{
		ACCU = Scope[272][9]
	}
	else
	{
		ACCU = Scope[272][10]
	}
	r0 = ACCU
	return r0(Scope[275][2], Scope[275][3])
}
function func_unknown_637175(a0)
{
	r3 = a0["params"]
	r0 = r3["i"]
	r1 = r3["j"]
	r4 = r0
	r5 = r1
	return Scope[1][992]["_"](<TemplateObjectDescription, r4, r5)
}
function func_unknown_637065(a0)
{
	r3 = a0["params"]
	r0 = r3["i"]
	r1 = r3["j"]
	r4 = r1
	r5 = r0
	return Scope[1][992]["str"](<TemplateObjectDescription, r4, r5)
}
function func_unknown_636676(a0)
{
	r0 = a0["keyword"]
	r1 = a0["data"]
	r2 = a0["schemaCode"]
	ACCU = r0 === "maxItems"
	if (r0 === "maxItems")
	{
		ACCU = Scope[1][990]["operators"]["GT"]
	}
	else
	{
		ACCU = Scope[1][990]["operators"]["LT"]
	}
	r3 = ACCU
	r4 = a0["fail$data"]
	r8 = r1
	r9 = r3
	r10 = r2
	r6 = Scope[1][990]["_"](<TemplateObjectDescription, r8, r9, r10)
	ACCU = r4(r6)
	return undefined
}
function func_unknown_636542(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][990]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_636416(a0)
{
	r0 = a0["keyword"]
	r1 = a0["schemaCode"]
	ACCU = r0 === "maxItems"
	if (r0 === "maxItems")
	{
		ACCU = "more"
	}
	else
	{
		ACCU = "fewer"
	}
	r2 = ACCU
	r5 = r2
	r6 = r1
	return Scope[1][990]["str"](<TemplateObjectDescription, r5, r6)
}
function func_unknown_635250(a0)
{
	r10 = Scope[1]
	Scope[276][2] = a0
	Scope[276][3] = null
	Scope[276][4] = null
	Scope[276][5] = null
	Scope[276][6] = null
	Scope[276][7] = null
	Scope[276][8] = null
	Scope[276][9] = null
	Scope[276][10] = func_unknown_636012
	Scope[276][11] = func_unknown_636148
	Scope[276][3] = Scope[276][2]["gen"]
	Scope[276][4] = Scope[276][2]["schema"]
	Scope[276][5] = Scope[276][2]["schemaCode"]
	Scope[276][6] = Scope[276][2]["data"]
	Scope[276][7] = Scope[276][2]["$data"]
	r0 = Scope[276][2]["it"]
	Scope[276][8] = Scope[276][2]["it"]["opts"]
	if (!Scope[276][7])
	{
		if (Scope[276][4]["length"] === 0)
		{
			return undefined
		}
	}
	r12 = Scope[276][8]
	Scope[276][9] = Scope[276][4]["length"] >= Scope[276][8]["loopRequired"]
	if (Scope[276][2]["it"]["allErrors"])
	{
		ACCU = func_unknown_635722()
	}
	else
	{
		ACCU = func_unknown_635823()
	}
	r11 = Scope[276][8]
	if (Scope[276][8]["strictRequired"])
	{
		r4 = Scope[276][2]["parentSchema"]["properties"]
		r5 = Scope[276][2]["it"]["definedProperties"]
		r12 = GetIterator(Scope[276][4])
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
				r1 = r18
				r7 = r1
				if (r4 == null)
				{
					ACCU = undefined
				}
				else
				{
					if (r4[r7] != undefined) continue
					r18 = r5["has"]
					if (r18(r7)) continue
					r18 = r0["schemaEnv"]
					r18 = r18["baseId"]
					r8 = (r18 + r0["errSchemaPath"])
					r18 = "required property \""
					r18 = (r18 + String(r7))
					r18 = (r18 + "\" is not defined at \"")
					r18 = (r18 + String(r8))
					r9 = (r18 + "\" (strictRequired)")
					r21 = r0["opts"]
					r21 = r21["strictRequired"]
					r19 = r0
					r20 = r9
					ACCU = Scope[None][989]["checkStrictMode"](r19, r20, r21)
				}
				ACCU = -1
				r15 = -1
				r14 = -1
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
		if (r14 === 0)
		{
			ACCU = r16
			throw r15
		}
	}
	return undefined
}
function func_unknown_636148(a0, a1)
{
	r0 = Scope[276]
	Scope[277][3] = a0
	Scope[277][2] = a1
	{"missingProperty": <uninitialized_value}["missingProperty"] = Scope[277][3]
	ACCU = Scope[276][2]["setParams"]({"missingProperty": <uninitialized_value})
	ACCU = Scope[276][3]["forOf"](Scope[277][3], Scope[276][5], func_unknown_636199, Scope[1][988]["nil"])
	return undefined
}
function func_unknown_636199()
{
	r3 = Scope[1][987]["propertyInData"](Scope[276][3], Scope[276][6], Scope[277][3], Scope[276][8]["ownProperties"])
	ACCU = Scope[276][3][<invalid-map:69737361](Scope[277][2], r3)
	r2 = Scope[1][988]["not"](Scope[277][2])
	ACCU = Scope[276][3]["if"](r2, func_unknown_636280)
	return undefined
}
function func_unknown_636280()
{
	ACCU = Scope[276][2]["error"]()
	ACCU = Scope[276][3]["break"]()
	return undefined
}
function func_unknown_636012()
{
	r2 = "prop"
	ACCU = Scope[276][3]["forOf"](r2, Scope[276][5], func_unknown_636032)
	return undefined
}
function func_unknown_636032(a0)
{
	{"missingProperty": <uninitialized_value}["missingProperty"] = a0
	ACCU = Scope[276][2]["setParams"]({"missingProperty": <uninitialized_value})
	r5 = a0
	r2 = Scope[1][987]["noPropertyInData"](Scope[276][3], Scope[276][6], r5, Scope[276][8]["ownProperties"])
	ACCU = Scope[276][3]["if"](r2, func_unknown_636121)
	return undefined
}
function func_unknown_636121()
{
	return Scope[276][2]["error"]()
}
function func_unknown_635823()
{
	r0 = Scope[276]
	Scope[278][2] = null
	r3 = "missing"
	Scope[278][2] = Scope[276][3]["let"](r3)
	if (Scope[276][9])
		|| (Scope[276][7])
	{
		r1 = Scope[278]
		Scope[279][2] = null
		r4 = "valid"
		Scope[279][2] = Scope[276][3]["let"](r4, true)
		ACCU = Scope[276][2]["block$data"](Scope[279][2], func_unknown_635901)
		ACCU = Scope[276][2]["ok"](Scope[279][2])
		ACCU = Scope[278]
	}
	else
	{
		r4 = Scope[1][987]["checkMissingProp"](Scope[276][2], Scope[276][4], Scope[278][2])
		ACCU = Scope[276][3]["if"](r4)
		ACCU = Scope[1][987]["reportMissingProp"](Scope[276][2], Scope[278][2])
		ACCU = Scope[276][3]["else"]()
	}
	return undefined
}
function func_unknown_635901()
{
	return Scope[276][11](Scope[278][2], Scope[279][2])
}
function func_unknown_635722()
{
	if (Scope[276][9])
		|| (Scope[276][7])
	{
		ACCU = Scope[276][2]["block$data"](Scope[1][988]["nil"], Scope[276][10])
	}
	else
	{
		r4 = GetIterator(Scope[276][4])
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
				ACCU = Scope[1][987]["checkReportMissingProp"](Scope[276][2], r0)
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
	return undefined
}
function func_unknown_635105(a0)
{
	r2 = a0["params"]
	r0 = r2["missingProperty"]
	return Scope[1][988]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_635019(a0)
{
	r2 = a0["params"]
	r0 = r2["missingProperty"]
	return Scope[1][988]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_634752(a0)
{
	r0 = a0["keyword"]
	r1 = a0["data"]
	r2 = a0["schemaCode"]
	ACCU = r0 === "maxProperties"
	if (r0 === "maxProperties")
	{
		ACCU = Scope[1][986]["operators"]["GT"]
	}
	else
	{
		ACCU = Scope[1][986]["operators"]["LT"]
	}
	r3 = ACCU
	r4 = a0["fail$data"]
	r8 = r1
	r9 = r3
	r10 = r2
	r6 = Scope[1][986]["_"](<TemplateObjectDescription, r8, r9, r10)
	ACCU = r4(r6)
	return undefined
}
function func_unknown_634607(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][986]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_634471(a0)
{
	r0 = a0["keyword"]
	r1 = a0["schemaCode"]
	ACCU = r0 === "maxProperties"
	if (r0 === "maxProperties")
	{
		ACCU = "more"
	}
	else
	{
		ACCU = "fewer"
	}
	r2 = ACCU
	r5 = r2
	r6 = r1
	return Scope[1][986]["str"](<TemplateObjectDescription, r5, r6)
}
function func_unknown_634185(a0)
{
	r0 = a0["data"]
	r1 = a0["$data"]
	r2 = a0["schema"]
	r3 = a0["schemaCode"]
	r4 = a0["it"]
	r7 = r4["opts"]
	ACCU = r7["unicodeRegExp"]
	if (r7["unicodeRegExp"])
	{
		ACCU = "u"
	}
	else
	{
		ACCU = ""
	}
	r5 = ACCU
	ACCU = r1
	if (r1)
	{
		r9 = r3
		r10 = r5
		ACCU = Scope[1][985]["_"](<TemplateObjectDescription, r9, r10)
	}
	else
	{
		ACCU = Scope[1][984]["usePattern"](a0, r2)
	}
	r6 = ACCU
	r7 = a0["fail$data"]
	r11 = r6
	r12 = r0
	r9 = Scope[1][985]["_"](<TemplateObjectDescription, r11, r12)
	ACCU = r7(r9)
	return undefined
}
function func_unknown_634062(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][985]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_633999(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][985]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_633661(a0)
{
	r0 = a0["keyword"]
	r1 = a0["data"]
	r2 = a0["schemaCode"]
	r3 = a0["it"]
	ACCU = r0 === "maxLength"
	if (r0 === "maxLength")
	{
		ACCU = Scope[1][981]["operators"]["GT"]
	}
	else
	{
		ACCU = Scope[1][981]["operators"]["LT"]
	}
	r4 = ACCU
	r6 = r3["opts"]
	r6 = r6["unicode"]
	ACCU = r6 === false
	if (r6 === false)
	{
		ACCU = Scope[1][981]["_"](<TemplateObjectDescription, r1)
	}
	else
	{
		r9 = a0["gen"]
		r8 = Scope[1][982]["useFunc"](r9, Scope[1][983]["default"])
		r9 = r1
		ACCU = Scope[1][981]["_"](<TemplateObjectDescription, r8, r9)
	}
	r5 = ACCU
	r6 = a0["fail$data"]
	r10 = r5
	r11 = r4
	r12 = r2
	r8 = Scope[1][981]["_"](<TemplateObjectDescription, r10, r11, r12)
	ACCU = r6(r8)
	return undefined
}
function func_unknown_633524(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][981]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_633392(a0)
{
	r0 = a0["keyword"]
	r1 = a0["schemaCode"]
	ACCU = r0 === "maxLength"
	if (r0 === "maxLength")
	{
		ACCU = "more"
	}
	else
	{
		ACCU = "fewer"
	}
	r2 = ACCU
	r5 = r2
	r6 = r1
	return Scope[1][981]["str"](<TemplateObjectDescription, r5, r6)
}
function func_unknown_632753(a0)
{
	r0 = a0["gen"]
	r1 = a0["data"]
	r2 = a0["schemaCode"]
	r3 = a0["it"]
	r7 = r3["opts"]
	r4 = r7["multipleOfPrecision"]
	r7 = r0["let"]
	r9 = "res"
	r5 = r7(r9)
	ACCU = r4
	if (r4)
	{
		r9 = r5
		r10 = r9
		r11 = r4
		ACCU = Scope[1][980]["_"](<TemplateObjectDescription, r9, r10, r11)
	}
	else
	{
		r9 = r5
		r10 = r9
		ACCU = Scope[1][980]["_"](<TemplateObjectDescription, r9, r10)
	}
	r6 = ACCU
	r7 = a0["fail$data"]
	r11 = r2
	r12 = r5
	r13 = r1
	r14 = r11
	r15 = r6
	r9 = Scope[1][980]["_"](<TemplateObjectDescription, r11, r12, r13, r14, r15)
	ACCU = r7(r9)
	return undefined
}
function func_unknown_632624(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][980]["_"](<TemplateObjectDescription, r0)
}
function func_unknown_632562(a0)
{
	r0 = a0["schemaCode"]
	return Scope[1][980]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_632357(a0)
{
	r0 = a0["keyword"]
	r1 = a0["data"]
	r2 = a0["schemaCode"]
	r3 = a0["fail$data"]
	r7 = r1
	r9 = r2
	r10 = r7
	r5 = Scope[1][978]["_"](<TemplateObjectDescription, r7, Scope[1][979][r0]["fail"], r9, r10)
	ACCU = r3(r5)
	return undefined
}
function func_unknown_632192(a0)
{
	r0 = a0["keyword"]
	r1 = a0["schemaCode"]
	r5 = r1
	return Scope[1][978]["_"](<TemplateObjectDescription, Scope[1][979][r0]["okStr"], r5)
}
function func_unknown_632117(a0)
{
	r0 = a0["keyword"]
	r1 = a0["schemaCode"]
	r5 = r1
	return Scope[1][978]["str"](<TemplateObjectDescription, Scope[1][979][r0]["okStr"], r5)
}
function func_unknown_629428(a0)
{
	r7 = Scope[1]
	Scope[280][2] = a0
	Scope[280][3] = null
	Scope[280][4] = null
	Scope[280][5] = null
	Scope[280][6] = null
	Scope[280][7] = null
	Scope[280][8] = null
	Scope[280][3] = Scope[280][2]["gen"]
	Scope[280][4] = Scope[280][2]["schema"]
	Scope[280][5] = Scope[280][2]["it"]["schemaEnv"]
	Scope[280][6] = Scope[280][2]["it"]["validateName"]
	Scope[280][7] = Scope[280][2]["it"]["opts"]
	Scope[280][8] = Scope[280][5]["root"]
	if (Scope[280][4] === "#")
		|| (Scope[280][4] === "#/")
	{
		if (Scope[280][2]["it"]["baseId"] === Scope[280][8]["baseId"])
		{
			return func_unknown_629732()
		}
	}
	r3 = Scope[1][974]["resolveRef"][<invalid-map:6c6c6163](Scope[280][2]["it"][<undefined], Scope[280][8], Scope[280][2]["it"]["baseId"], Scope[280][4])
	if (Scope[1][974]["resolveRef"][<invalid-map:6c6c6163](Scope[280][2]["it"][<undefined], Scope[280][8], Scope[280][2]["it"]["baseId"], Scope[280][4]) == undefined)
	{
		ACCU = Scope[1][970]["default"]
		throw new Scope[1][970]["default"](Scope[280][2]["it"]["opts"]["uriResolver"], Scope[280][2]["it"]["baseId"], Scope[280][4])
	}
	if (r3 instanceof Scope[1][974]["SchemaEnv"])
	{
		return func_unknown_629865(r3)
	}
	return func_unknown_629914(r3)
}
function func_unknown_629914(a0)
{
	r5 = "schema"
	ACCU = Scope[280][7]["code"]["source"] === true
	if (Scope[280][7]["code"]["source"] === true)
	{
		{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = a0
		{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[1][972][<invalid-map:69727473](a0)
		ACCU = {"ref": <uninitialized_value, "code": <uninitialized_value}
	}
	else
	{
		{"ref": <uninitialized_value}["ref"] = a0
		ACCU = {"ref": <uninitialized_value}
	}
	r6 = ACCU
	r0 = Scope[280][3]["scopeValue"](r5, r6)
	r5 = "valid"
	r1 = Scope[280][3]["name"](r5)
	{"schema": <uninitialized_value, "dataTypes": [], "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schema"] = a0
	{"schema": <uninitialized_value, "dataTypes": [], "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schemaPath"] = Scope[1][972]["nil"]
	{"schema": <uninitialized_value, "dataTypes": [], "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["topSchemaRef"] = r0
	{"schema": <uninitialized_value, "dataTypes": [], "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["errSchemaPath"] = Scope[280][4]
	r2 = Scope[280][2]["subschema"]({"schema": <uninitialized_value, "dataTypes": [], "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}, r1)
	ACCU = Scope[280][2]["mergeEvaluated"](r2)
	ACCU = Scope[280][2]["ok"](r1)
	return undefined
}
function func_unknown_629865(a0)
{
	r0 = Scope[1][976](Scope[280][2], a0)
	r5 = a0["$async"]
	r3 = r0
	r4 = a0
	ACCU = Scope[1][977](Scope[280][2], r3, r4, r5)
	return undefined
}
function func_unknown_629732()
{
	if (Scope[280][5] === Scope[280][8])
	{
		return Scope[1][977](Scope[280][2], Scope[280][6], Scope[280][5], Scope[280][5]["$async"])
	}
	r3 = "root"
	{"ref": <uninitialized_value}["ref"] = Scope[280][8]
	r0 = Scope[280][3]["scopeValue"](r3, {"ref": <uninitialized_value})
	r3 = Scope[1][972]["_"](<TemplateObjectDescription, r0)
	return Scope[1][977](Scope[280][2], r3, Scope[280][8], Scope[280][8]["$async"])
}
function func_unknown_629159()
{
	r1 = "NOT SUPPORTED: keyword \"id\", use \"$id\" for schema ID"
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_616712(a0)
{
	r2 = Scope[1]
	Scope[281][4] = null
	Scope[281][5] = null
	Scope[281][6] = null
	Scope[281][7] = null
	Scope[281][8] = null
	Scope[281][9] = null
	Scope[281][10] = null
	Scope[281][11] = null
	Scope[281][12] = null
	Scope[281][13] = null
	Scope[281][14] = null
	Scope[281][15] = null
	Scope[281][16] = null
	Scope[281][17] = null
	Scope[281][18] = null
	Scope[281][19] = func_unknown_618724
	Scope[281][20] = func_unknown_626906
	Scope[281][21] = func_unknown_627016
	Scope[281][22] = func_unknown_627090
	Scope[281][23] = func_unknown_627217
	Scope[281][24] = func_unknown_627317
	Scope[281][25] = func_unknown_627526
	Scope[281][26] = null
	Scope[281][27] = func_unknown_627637
	Scope[281][28] = null
	Scope[281][29] = func_unknown_627837
	Scope[281][30] = func_unknown_628147
	Scope[281][31] = func_unknown_628662
	Scope[281][32] = func_unknown_628814
	Scope[281][33] = null
	Scope[281][34] = func_unknown_629029
	r6 = "__esModule"
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"value": <true})
	r10 = undefined
	a0["KeywordCxt"] = undefined
	a0["_"] = r10
	a0["str"] = r10
	a0[<invalid-map:69727473] = r10
	a0["nil"] = r10
	a0["Name"] = r10
	a0["CodeGen"] = r10
	Scope[281][2] = Scope[1][794]
	r6 = "KeywordCxt"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_616903
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[281][3] = Scope[1][795]
	r6 = "_"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_616993
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "str"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_617067
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = <invalid-map:69727473
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_617149
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "nil"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_617231
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "Name"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_617308
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "CodeGen"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_617389
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[281][4] = Scope[1][922]
	Scope[281][5] = Scope[1][816]
	Scope[281][6] = Scope[1][924]
	Scope[281][7] = Scope[1][795]
	Scope[281][8] = Scope[1][859]
	Scope[281][9] = Scope[1][815]
	Scope[281][10] = Scope[1][798]
	Scope[281][11] = Scope[1][940]
	Scope[281][12] = Scope[1][941]
	Scope[281][13] = func_unknown_617470
	Scope[281][13]["code"] = "new RegExp"
	Scope[281][14] = ["removeAdditional", "useDefaults", "coerceTypes"]
	ACCU = Set
	Scope[281][15] = new Set([<invalid-map:696c6176, "serialize", <invalid-map:73726170, "wrapper", "root", "schema", "keyword", "pattern", "formats", "validate$data", "func", "obj", "Error"])
	Scope[281][16] = {"errorDataPath": "", "format": "`validateFormats: false` can be used instead.", "nullable": "\"nullable\" keyword is supported by default.", "jsonPointers": "Deprecated jsPropertySyntax can be used instead.", "extendRefs": "Deprecated ignoreKeywordsWithRef can be used instead.", "missingRefs": "Pass empty schema with $id that should be ignored to ajv.addSchema.", "processCode": "Use option `code: {process: (code, schemaEnv: object) => string}`", "sourceCode": "Use option `code: {source: true}`", "strictDefaults": "It is default now, see option `strict`.", "strictKeywords": "It is default now, see option `strict`.", "uniqueItems": "\"uniqueItems\" keyword is always validated.", "unknownFormats": "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).", "cache": "Map is used as cache, schema object as key.", "serialize": "Map is used as cache, schema object as key.", "ajvErrors": "It is default now."}
	Scope[281][17] = {"ignoreKeywordsWithRef": "", "jsPropertySyntax": "", "unicode": "\"minLength\"/\"maxLength\" account for unicode characters by default."}
	Scope[281][18] = 200
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_620184, null, func_unknown_620839, func_unknown_620889, func_unknown_621035, func_unknown_621144, func_unknown_621345, func_unknown_621437, func_unknown_622385, func_unknown_622764, func_unknown_622848, func_unknown_623292, func_unknown_623550, func_unknown_624175, func_unknown_624237, func_unknown_624898, func_unknown_624984, func_unknown_625160, func_unknown_625244, func_unknown_625417, func_unknown_625705, func_unknown_625858, func_unknown_626447, func_unknown_626564, func_unknown_626726)
	func_unknown_620184["ValidationError"] = Scope[1][921]["default"]
	func_unknown_620184["MissingRefError"] = Scope[281][4]["default"]
	a0["default"] = func_unknown_620184
	{<invalid-map:676f6c: <uninitialized_value, <invalid-map:6e726177: <uninitialized_value, "error": <uninitialized_value}[<invalid-map:676f6c] = func_unknown_627602
	{<invalid-map:676f6c: <uninitialized_value, <invalid-map:6e726177: <uninitialized_value, "error": <uninitialized_value}[<invalid-map:6e726177] = func_unknown_627611
	{<invalid-map:676f6c: <uninitialized_value, <invalid-map:6e726177: <uninitialized_value, "error": <uninitialized_value}["error"] = func_unknown_627621
	Scope[281][26] = {<invalid-map:676f6c: <uninitialized_value, <invalid-map:6e726177: <uninitialized_value, "error": <uninitialized_value}
	Scope[281][28] = /^[a-z_$][a-z0-9_$:-]*$/i
	Scope[281][33] = {"$ref": "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"}
	return undefined
}
function func_unknown_627621()
{
	return undefined
}
function func_unknown_627611()
{
	return undefined
}
function func_unknown_627602()
{
	return undefined
}
function func_unknown_626726(a0)
{
	r0 = this["opts"]
	this["opts"] = this["_metaOpts"]
	ACCU = null
	r3 = null
	r4 = <context>
	try
	{
		ACCU = Scope[281][6]["compileSchema"][<invalid-map:6c6c6163](this, a0)
		ACCU = -1
		r2 = -1
		r1 = -1
	}
	catch
	{
		r2 = ACCU
		r1 = 0
		r3 = null
	}
	this["opts"] = r0
	if (r1 === 0)
	{
		ACCU = r3
		throw r2
	}
	return undefined
}
function func_unknown_626564(a0)
{
	if (a0["meta"])
	{
		r0 = this["_compileMetaSchema"]
		ACCU = r0(a0)
	}
	else
	{
		ACCU = Scope[281][6]["compileSchema"][<invalid-map:6c6c6163](this, a0)
	}
	if (!a0[<invalid-map:696c6176])
	{
		r1 = "ajv implementation error"
		ACCU = Error
		throw new Error(r1)
	}
	return a0[<invalid-map:696c6176]
}
function func_unknown_626447(a0)
{
	r0 = this["schemas"]
	if (r0[a0])
	r0 = this["refs"]
		|| (r0[a0])
	{
		r1 = "schema with key or id \""
		r1 = (r1 + String(a0))
		r1 = (r1 + "\" already exists")
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_625858(a0, a1, a2, a3, a4)
{
	r0 = a0
	r1 = a1
	r2 = a2
	ACCU = a3
	if (a3 == undefined)
	{
		r9 = this["opts"]
		ACCU = r9["validateSchema"]
	}
	else
	{
		ACCU = a3
	}
	r3 = ACCU
	ACCU = a4
	if (a4 == undefined)
	{
		r9 = this["opts"]
		ACCU = r9["addUsedSchema"]
	}
	else
	{
		ACCU = a4
	}
	r4 = ACCU
	r5 = undefined
	r9 = this["opts"]
	r6 = r9["schemaId"]
	if (typeof(r0) == "object")
	{
		r5 = r0[r6]
	}
	else
	{
		r9 = this["opts"]
		if (r9["jtd"])
		{
			r10 = "schema must be object"
			ACCU = Error
			throw new Error(r10)
		}
		if (!typeof(r0) == "boolean")
		{
			r10 = "schema must be object or boolean"
			ACCU = Error
			throw new Error(r10)
		}
	}
	r10 = this["_cache"]
	r9 = r10["get"]
	r7 = r9(r0)
	if (!r9(r0) == undefined)
	{
		return r7
	}
	ACCU = r5
	if (!r5)
	{
		ACCU = r2
	}
	r10 = ACCU
	r2 = Scope[281][8]["normalizeId"](r10)
	r11 = this
	r12 = r0
	r13 = r2
	r8 = Scope[281][8]["getSchemaRefs"][<invalid-map:6c6c6163](r11, r12, r13)
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "meta": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value}["schema"] = r0
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "meta": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value}["schemaId"] = r6
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "meta": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value}["meta"] = r1
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "meta": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value}["baseId"] = r2
	{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "meta": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value}["localRefs"] = r8
	ACCU = Scope[281][6]["SchemaEnv"]
	r7 = new Scope[281][6]["SchemaEnv"]({"schema": <uninitialized_value, "schemaId": <uninitialized_value, "meta": <uninitialized_value, "baseId": <uninitialized_value, "localRefs": <uninitialized_value})
	r10 = this["_cache"]
	r9 = r10["set"]
	r11 = r7["schema"]
	ACCU = r9(r11, r7)
	if (r4)
	{
		r9 = r2[<invalid-map:72617473]
		r11 = "#"
		if (!(r9(r11)))
		{
			if (r2)
			{
				r9 = this["_checkUnique"]
				ACCU = r9(r2)
			}
			r9 = this["refs"]
			r9[r2] = r7
			ACCU = r7
		}
	}
	if (r3)
	{
		r9 = this["validateSchema"]
		ACCU = r9(r0, true)
	}
	return r7
}
function func_unknown_625705(a0, a1)
{
	if (!a0 == undefined)
	{
		r4 = Generator(ToObject(a0))
		r8 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r4.next().value == undefined) continue
			r0 = r4.next().value
			r2 = r4.next().value
			//GetEnumeratedKeyedProperty
			r3 = r0
			ACCU = !(a1)
			if (!!(a1))
			{
				r9 = a1[<invalid-map:74736574]
				ACCU = r9(r2)
			}
			if (!ACCU) continue
			if (typeof(r3) == "string")
			{
				delete a0[r2]
				continue
			}
			if (!r3) continue
			if (!!(r3["meta"])) continue
			r10 = this["_cache"]
			r9 = r10[<invalid-map:656c6564]
			r11 = r3["schema"]
			ACCU = r9(r11)
			delete a0[r2]
			ACCU = GeneratorStep(r8)
		}
	}
	return undefined
}
function func_unknown_625417(a0, a1)
{
	r15 = this["RULES"]
	r0 = r15[<invalid-map:6c6c61]
	r18 = <invalid-map:4e4f534a
	r17 = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	a0 = <invalid-map:4e4f534a[<invalid-map:73726170](r17)
	r16 = GetIterator(a1)
	r15 = r16["next"]
	r17 = false
	ACCU = null
	r20 = null
	r21 = <context>
	try
	{
		while (true)
		{
			r17 = true
			r22 = r15()
			if (r22["done"]) break
			r22 = r22["value"]
			r17 = false
			r3 = r22
			r5 = r3
			r23 = r5[<invalid-map:696c7073]
			r25 = "/"
			r23 = r23(r25)
			r22 = r23[<invalid-map:63696c73]
			r6 = r22(1)
			r7 = a0
			r23 = GetIterator(r6)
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
					r1 = r29
					r14 = r1
					r7 = r7[r1]
					ACCU = -1
					r26 = -1
					r25 = -1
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
						if (r25 === 0)
						{
							ACCU = r27
							r18 = 0
							r20 = null
							r19 = r26
							break
							if (r0 == undefined) continue
							r22 = Generator(ToObject(r0))
							r26 = 0
							while (true)
							{
								//JumpIfForInDone
								if (r22.next().value == undefined) continue
								r2 = r22.next().value
								r9 = r22.next().value
								//GetEnumeratedKeyedProperty
								r10 = r2
								if (!typeof(r2) == "object")
								{
									continue
									r27 = r10["definition"]
									r11 = r27["$data"]
									//GetEnumeratedKeyedProperty
									r12 = r9
									if (!r11) continue
									if (!r12) continue
									r29 = Scope[281][34](r12)
									r7[r9] = Scope[281][34](r12)
									ACCU = r29
									ACCU = GeneratorStep(r26)
								}
								r19 = -1
								r18 = -1
							}
						}
					}
				}
			}
		}
	}
	catch
	{
		r19 = ACCU
		r18 = 0
		r20 = null
	}
	if (!r17)
	{
		r22 = <context>
		try
		{
			if (!r16["return"] == undefined)
			{
				r23 = r16["return"]
				ACCU = r23()
			}
			catch {}
		}
	}
	if (r18 === 0)
	{
		ACCU = r20
		throw r19
	}
	return a0
}
function func_unknown_625244(a0, a1)
{
	r1 = Scope[281]
	Scope[282][2] = null
	Scope[282][3] = null
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = this["errors"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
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
	ACCU = r2["separator"]
	if (r2["separator"] == undefined)
	{
		ACCU = ","
	}
	Scope[282][2] = ACCU
	ACCU = r2["dataVar"]
	if (r2["dataVar"] == undefined)
	{
		ACCU = "data"
	}
	Scope[282][3] = ACCU
	if (!r0)
	r2 = r0["length"]
	ACCU = r2 === 0
		|| (r2 === 0)
	{
		ACCU = "No errors"
	}
	else
	{
		r3 = r0[<invalid-map:70616d]
		r3 = r3(func_unknown_625340)
		r2 = r3[<invalid-map:75646572]
		ACCU = r2(func_unknown_625388)
	}
	return ACCU
}
function func_unknown_625388(a0, a1)
{
	r0 = (a0 + Scope[282][2])
	return (r0 + a1)
}
function func_unknown_625340(a0)
{
	r0 = String(Scope[282][3])
	r0 = (r0 + String(a0["instancePath"]))
	r0 = (r0 + "")
	return (r0 + String(a0["message"]))
}
function func_unknown_625160(a0, a1)
{
	if (typeof(a1) == "string")
	{
		ACCU = RegExp
		a1 = new RegExp(r1)
	}
	r0 = this["formats"]
	r0[a0] = a1
	return this
}
function func_unknown_624984(a0)
{
	r5 = Scope[281]
	Scope[283][2] = a0
	r0 = this["RULES"]
	r6 = r0["keywords"]
	delete r6[Scope[283][2]]
	r6 = r0[<invalid-map:6c6c61]
	delete r6[Scope[283][2]]
	r8 = r0["rules"]
	r7 = GetIterator(r8)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r1 = r13
			r3 = r1
			r14 = r3["rules"]
			r13 = r14[<invalid-map:646e6966]
			r4 = r13(func_unknown_625095)
			if (!r4 >= 0) continue
			r14 = r3["rules"]
			r13 = r14[<invalid-map:696c7073]
			ACCU = r13(r4, 1)
		}
		ACCU = -1
		r10 = -1
		r9 = -1
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r13 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r14 = r7["return"]
				ACCU = r14()
			}
			catch {}
		}
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	return this
}
function func_unknown_625095(a0)
{
	r0 = a0["keyword"]
	return r0 === Scope[283][2]
}
function func_unknown_624898(a0)
{
	r1 = this["RULES"]
	r1 = r1[<invalid-map:6c6c61]
	r0 = r1[a0]
	ACCU = typeof(r1[a0]) == "object"
	if (typeof(r1[a0]) == "object")
	{
		ACCU = r0["definition"]
	}
	else
	{
		ACCU = r0
		//ToBoolean
	}
	return ACCU
}
