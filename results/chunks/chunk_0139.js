function func_unknown_595323()
{
	r2 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1071][3], Scope[1][883]["default"]["vErrors"])
	return Scope[1071][2]["throw"](r2)
}
function func_unknown_595293()
{
	return Scope[1071][2]["return"](Scope[1][883]["default"]["data"])
}
function func_unknown_594828(a0)
{
	r0 = a0["gen"]
	r1 = a0["schemaEnv"]
	r2 = a0["schema"]
	r3 = a0["errSchemaPath"]
	r4 = a0["opts"]
	r5 = r2["$comment"]
	r8 = r4["$comment"]
	if (r8 === true)
	{
		r8 = r0["code"]
		r13 = r5
		r10 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"][<undefined], r13)
		ACCU = r8(r10)
	}
	else
	{
		if (typeof(r4["$comment"]) == "function")
		{
			r6 = Scope[1][882]["str"](<TemplateObjectDescription, r3)
			r8 = r0["scopeValue"]
			r10 = "root"
			{"ref": <uninitialized_value}["ref"] = r1["root"]
			r7 = r8(r10, {"ref": <uninitialized_value})
			r8 = r0["code"]
			r13 = r5
			r14 = r6
			r15 = r7
			r10 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"][<undefined], r13, r14, r15)
			ACCU = r8(r10)
		}
	}
	return undefined
}
function func_unknown_594726(a0)
{
	r0 = a0["schema"]
	if (r0["$async"])
	{
		r0 = a0["schemaEnv"]
		if (!r0["$async"])
		{
			r1 = "async schema in sync schema"
			ACCU = Error
			throw new Error(r1)
		}
	}
	return undefined
}
function func_unknown_594614(a0)
{
	r1 = a0["schema"]
	r2 = a0["opts"]
	r0 = r1[r2["schemaId"]]
	if (r1[r2["schemaId"]])
	{
		r3 = a0["opts"]
		r3 = r3["uriResolver"]
		r4 = a0["baseId"]
		r5 = r0
		r2 = Scope[1][884]["resolveUrl"](r3, r4, r5)
		a0["baseId"] = Scope[1][884]["resolveUrl"](r3, r4, r5)
		ACCU = r2
	}
	return undefined
}
function func_unknown_594457(a0)
{
	r0 = a0["schema"]
	r1 = a0["opts"]
	if (!(r0["default"] === undefined))
	{
		if (r1["useDefaults"])
		{
			if (r1["strictSchema"])
			{
				r4 = "default is ignored in the schema root"
				ACCU = Scope[1][885]["checkStrictMode"](a0, r4)
			}
		}
	}
	return undefined
}
function func_unknown_594256(a0)
{
	r0 = a0["schema"]
	r1 = a0["errSchemaPath"]
	r2 = a0["opts"]
	r3 = a0[<undefined]
	if (r0["$ref"])
	{
		if (r2["ignoreKeywordsWithRef"])
		{
			r6 = r3["RULES"]
			if (Scope[1][885]["schemaHasRulesButRef"](r0, r6))
			{
				r5 = r3["logger"]
				r4 = r5[<invalid-map:6e726177]
				r6 = "$ref: keywords ignored in schema at path \""
				r6 = (r6 + String(r1))
				r6 = (r6 + "\"")
				ACCU = r4(r6)
			}
		}
	}
	return undefined
}
function func_unknown_594114(a0, a1)
{
	r2 = a0["opts"]
	if (r2["jtd"])
	{
		r4 = []
		r3 = a0
		r6 = a1
		return Scope[1][906](r3, r4, false, r6)
	}
	r3 = a0["schema"]
	r0 = Scope[1][876]["getSchemaTypes"](r3)
	r1 = Scope[1][876]["coerceAndCheckDataType"](a0, r0)
	r5 = !(r1)
	r3 = a0
	r4 = r0
	r6 = a1
	ACCU = Scope[1][906](r3, r4, r5, r6)
	return undefined
}
function func_unknown_594065(a0)
{
	ACCU = Scope[1][885]["checkUnknownRules"](a0)
	ACCU = Scope[1][899](a0)
	return undefined
}
function func_unknown_593875(a0, a1)
{
	r0 = a0["schema"]
	r1 = a0["gen"]
	r2 = a0["opts"]
	if (r2["$comment"])
	{
		if (r0["$comment"])
		{
			ACCU = Scope[1][903](a0)
		}
	}
	ACCU = Scope[1][901](a0)
	ACCU = Scope[1][902](a0)
	r4 = r1["const"]
	r6 = "_errs"
	r3 = r4(r6, Scope[1][883]["default"]["errors"])
	ACCU = Scope[1][898](a0, r3)
	r4 = r1["var"]
	r9 = r3
	r7 = Scope[1][882]["_"](<TemplateObjectDescription, r9, Scope[1][883]["default"]["errors"])
	ACCU = r4(a1, r7)
	return undefined
}
function func_unknown_593826(a0)
{
	return !(typeof(a0["schema"]) == "boolean")
}
function func_unknown_593710(a0)
{
	r0 = a0["schema"]
	r1 = a0[<undefined]
	if (typeof(r0) == "boolean")
	{
		return !(r0)
	}
	if (!r0 == undefined)
	{
		r5 = Generator(ToObject(r0))
		r9 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r5.next().value == undefined) continue
			r2 = r5.next().value
			r4 = r5.next().value
			r10 = r1["RULES"]
			r10 = r10[<invalid-map:6c6c61]
			//GetEnumeratedKeyedProperty
			if (!r2) continue
			return true
			ACCU = GeneratorStep(r9)
		}
	}
	return false
}
function func_unknown_593623(a0, a1)
{
	if (Scope[1][895](a0))
	{
		ACCU = Scope[1][897](a0)
		if (Scope[1][894](a0))
		{
			ACCU = Scope[1][896](a0, a1)
			return undefined
		}
	}
	ACCU = Scope[1][875]["boolOrEmptySchema"](a0, a1)
	return undefined
}
function func_unknown_593483(a0, a1)
{
	ACCU = typeof(a0) == "object"
	if (typeof(a0) == "object")
	{
		ACCU = a0[a1["schemaId"]]
	}
	r0 = ACCU
	if (ACCU)
	r1 = a1["code"]
		&& (r1["source"])
	r1 = a1["code"]
	ACCU = r1["process"]
		|| (r1["process"])
	{
		ACCU = Scope[1][882]["_"](<TemplateObjectDescription, r0)
	}
	else
	{
		ACCU = Scope[1][882]["nil"]
	}
	return ACCU
}
function func_unknown_593162(a0)
{
	r1 = Scope[1]
	Scope[1072][2] = a0
	Scope[1072][3] = null
	Scope[1072][3] = Scope[1072][2]["gen"]
	r5 = "evaluated"
	r6 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1072][2]["validateName"])
	Scope[1072][2]["evaluated"] = Scope[1072][3]["const"](r5, r6)
	r4 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1072][2]["evaluated"])
	ACCU = Scope[1072][3]["if"](r4, func_unknown_593297)
	r4 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1072][2]["evaluated"])
	ACCU = Scope[1072][3]["if"](r4, func_unknown_593406)
	return undefined
}
function func_unknown_593406()
{
	r2 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1072][2]["evaluated"])
	r3 = Scope[1][882]["_"](<TemplateObjectDescription)
	return Scope[1072][3][<invalid-map:69737361](r2, r3)
}
function func_unknown_593297()
{
	r2 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1072][2]["evaluated"])
	r3 = Scope[1][882]["_"](<TemplateObjectDescription)
	return Scope[1072][3][<invalid-map:69737361](r2, r3)
}
function func_unknown_592977(a0)
{
	r0 = Scope[1]
	Scope[1073][2] = a0
	Scope[1073][3] = null
	Scope[1073][4] = null
	Scope[1073][5] = null
	Scope[1073][3] = Scope[1073][2]["schema"]
	Scope[1073][4] = Scope[1073][2]["opts"]
	Scope[1073][5] = Scope[1073][2]["gen"]
	ACCU = Scope[1][887](Scope[1073][2], func_unknown_593017)
	return undefined
}
function func_unknown_593017()
{
	if (Scope[1073][4]["$comment"])
	{
		if (Scope[1073][3]["$comment"])
		{
			ACCU = Scope[1][903](Scope[1073][2])
		}
	}
	ACCU = Scope[1][900](Scope[1073][2])
	ACCU = Scope[1073][5]["let"](Scope[1][883]["default"]["vErrors"], null)
	ACCU = Scope[1073][5]["let"](Scope[1][883]["default"]["errors"], 0)
	if (Scope[1073][4]["unevaluated"])
	{
		ACCU = Scope[1][891](Scope[1073][2])
	}
	ACCU = Scope[1][898](Scope[1073][2])
	ACCU = Scope[1][904](Scope[1073][2])
	return undefined
}
function func_unknown_592208(a0, a1)
{
	r0 = Scope[1]
	Scope[1074][3] = a0
	Scope[1074][2] = a1
	ACCU = Scope[1074][3]["if"](Scope[1][883]["default"]["valCxt"], func_unknown_592237, func_unknown_592706)
	return undefined
}
function func_unknown_592706()
{
	r3 = Scope[1][882]["_"](<TemplateObjectDescription)
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["instancePath"], r3)
	r3 = Scope[1][882]["_"](<TemplateObjectDescription)
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["parentData"], r3)
	r3 = Scope[1][882]["_"](<TemplateObjectDescription)
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["parentDataProperty"], r3)
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["rootData"], Scope[1][883]["default"]["data"])
	if (Scope[1074][2]["dynamicRef"])
	{
		r3 = Scope[1][882]["_"](<TemplateObjectDescription)
		ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["dynamicAnchors"], r3)
	}
	return undefined
}
function func_unknown_592237()
{
	r3 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["valCxt"], Scope[1][883]["default"]["instancePath"])
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["instancePath"], r3)
	r3 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["valCxt"], Scope[1][883]["default"]["parentData"])
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["parentData"], r3)
	r3 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["valCxt"], Scope[1][883]["default"]["parentDataProperty"])
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["parentDataProperty"], r3)
	r3 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["valCxt"], Scope[1][883]["default"]["rootData"])
	ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["rootData"], r3)
	if (Scope[1074][2]["dynamicRef"])
	{
		r3 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["valCxt"], Scope[1][883]["default"]["dynamicAnchors"])
		ACCU = Scope[1074][3]["var"](Scope[1][883]["default"]["dynamicAnchors"], r3)
	}
	return undefined
}
function func_unknown_591973(a0)
{
	ACCU = a0["dynamicRef"]
	if (a0["dynamicRef"])
	{
		ACCU = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["dynamicAnchors"])
	}
	else
	{
		ACCU = Scope[1][882]["nil"]
	}
	r7 = ACCU
	return Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["instancePath"], Scope[1][883]["default"]["parentData"], Scope[1][883]["default"]["parentDataProperty"], Scope[1][883]["default"]["rootData"], Scope[1][883]["default"]["data"], r7)
}
function func_unknown_591673(a0, a1)
{
	r2 = Scope[1]
	Scope[1075][2] = null
	Scope[1075][3] = null
	Scope[1075][4] = null
	Scope[1075][5] = null
	Scope[1075][2] = a0["gen"]
	r0 = a0["validateName"]
	Scope[1075][3] = a0["schema"]
	r1 = a0["schemaEnv"]
	Scope[1075][4] = a0["opts"]
	Scope[1075][5] = a1
	if (Scope[1075][4]["code"]["es5"])
	{
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["data"], Scope[1][883]["default"]["valCxt"])
		r7 = r1["$async"]
		r5 = r0
		ACCU = Scope[1075][2]["func"](r5, r6, r7, func_unknown_591808)
	}
	else
	{
		r9 = Scope[1][888](Scope[1075][4])
		r6 = Scope[1][882]["_"](<TemplateObjectDescription, Scope[1][883]["default"]["data"], r9)
		r7 = r1["$async"]
		r5 = r0
		ACCU = Scope[1075][2]["func"](r5, r6, r7, func_unknown_591933)
	}
	return undefined
}
function func_unknown_591933()
{
	r3 = Scope[1][892](Scope[1075][3], Scope[1075][4])
	r1 = Scope[1075][2]["code"](r3)
	r0 = r1["code"]
	return r0(Scope[1075][5])
}
function func_unknown_591808()
{
	r4 = Scope[1][892](Scope[1075][3], Scope[1075][4])
	r2 = Scope[1][882]["_"](<TemplateObjectDescription, r4)
	ACCU = Scope[1075][2]["code"](r2)
	ACCU = Scope[1][889](Scope[1075][2], Scope[1075][4])
	ACCU = Scope[1075][2]["code"](Scope[1075][5])
	return undefined
}
function func_unknown_591552(a0)
{
	r0 = Scope[1]
	Scope[1076][2] = a0
	if (Scope[1][895](Scope[1076][2]))
	{
		ACCU = Scope[1][897](Scope[1076][2])
		if (Scope[1][894](Scope[1076][2]))
		{
			ACCU = Scope[1][890](Scope[1076][2])
			return undefined
		}
	}
	ACCU = Scope[1][887](Scope[1076][2], func_unknown_591599)
	return undefined
}
function func_unknown_591599()
{
	return Scope[1][875]["topBoolOrEmptySchema"](Scope[1076][2])
}
function func_unknown_590501(a0, a1)
{
	r2 = Scope[1]
	Scope[1077][2] = this
	Scope[1077][3] = null
	Scope[1077][4] = null
	Scope[1077][5] = null
	Scope[1077][6] = null
	Scope[1077][7] = null
	Scope[1077][8] = func_unknown_591209
	Scope[1077][9] = func_unknown_591262
	if (typeof(a0) == "boolean")
	{
		return {}
	}
	Scope[1077][3] = Scope[1077][2]["opts"]["schemaId"]
	ACCU = a0[Scope[1077][3]]
	if (!a0[Scope[1077][3]])
	{
		ACCU = a1
	}
	r4 = ACCU
	r1 = Scope[1][873](r4)
	{"": <uninitialized_value}[""] = r1
	Scope[1077][4] = {"": <uninitialized_value}
	r5 = r1
	Scope[1077][5] = Scope[1][870](Scope[1077][2]["opts"]["uriResolver"], r5, false)
	Scope[1077][6] = {}
	Scope[1077][7] = new Set(Scope[1077][2]["opts"]["uriResolver"])
	r4 = a0
	ACCU = Scope[1][865](r4, {"allKeys": <true}, func_unknown_590657)
	return Scope[1077][6]
}
function func_unknown_590657(a0, a1, a2, a3)
{
	r1 = Scope[1077]
	Scope[1078][2] = a0
	Scope[1078][3] = null
	Scope[1078][4] = null
	Scope[1078][5] = func_unknown_590828
	if (a3 == undefined)
	{
		return undefined
	}
	Scope[1078][3] = (Scope[1077][5] + a1)
	Scope[1078][4] = Scope[1077][4][a3]
	if (typeof(Scope[1078][2][Scope[1077][3]]) == "string")
	{
		Scope[1078][4] = Scope[1078][5][<invalid-map:6c6c6163](Scope[1077][2], Scope[1078][2][Scope[1077][3]])
	}
	ACCU = func_unknown_591089[<invalid-map:6c6c6163](Scope[1077][2], Scope[1078][2]["$anchor"])
	ACCU = func_unknown_591089[<invalid-map:6c6c6163](Scope[1077][2], Scope[1078][2]["$dynamicAnchor"])
	Scope[1077][4][a1] = Scope[1078][4]
	return undefined
}
function func_unknown_591089(a0)
{
	if (typeof(a0) == "string")
	{
		if (!Scope[1][874][<invalid-map:74736574](a0))
		{
			r1 = "invalid anchor \""
			r1 = (r1 + String(a0))
			r1 = (r1 + "\"")
			ACCU = Error
			throw new Error(r1)
		}
		r3 = "#"
		r3 = (r3 + String(a0))
		ACCU = Scope[1078][5][<invalid-map:6c6c6163](this, r3)
	}
	return undefined
}
function func_unknown_590828(a0)
{
	r2 = this["opts"]
	r2 = r2["uriResolver"]
	r0 = r2["resolve"]
	ACCU = Scope[1078][4]
	if (Scope[1078][4])
	{
		ACCU = r0(Scope[1078][4], a0)
	}
	else
	{
		ACCU = a0
	}
	r3 = ACCU
	a0 = Scope[1][873](r3)
	if (Scope[1077][7]["has"](a0))
	{
		throw Scope[1077][9](a0)
	}
	ACCU = Scope[1077][7]["add"](a0)
	r2 = this["refs"]
	r1 = r2[a0]
	if (typeof(r2[a0]) == "string")
	{
		r2 = this["refs"]
		r1 = r2[r1]
	}
	if (typeof(r1) == "object")
	{
		r4 = r1["schema"]
		r5 = a0
		ACCU = Scope[1077][8](Scope[1078][2], r4, r5)
	}
	else
	{
		if (!(a0 === Scope[1][873](Scope[1078][3])))
		{
			r2 = a0[0]
			if (r2 === "#")
			{
				r5 = a0
				ACCU = Scope[1077][8](Scope[1078][2], Scope[1077][6][a0], r5)
				Scope[1077][6][a0] = Scope[1078][2]
				ACCU = Scope[1078][2]
			}
			else
			{
				r2 = this["refs"]
				r2[a0] = Scope[1078][3]
				ACCU = Scope[1078][3]
			}
		}
	}
	return a0
}
function func_unknown_591262(a0)
{
	r1 = "reference \""
	r1 = (r1 + String(a0))
	r1 = (r1 + "\" resolves to more than one schema")
	ACCU = Error
	return new Error(r1)
}
function func_unknown_591209(a0, a1, a2)
{
	if (!a1 == undefined)
	{
		if (!Scope[1][864](a0, a1))
		{
			throw Scope[1077][9](a2)
		}
	}
	return undefined
}
function func_unknown_590402(a0, a1, a2)
{
	a2 = Scope[1][873](a2)
	r0 = a0["resolve"]
	return r0(a1, a2)
}
function func_unknown_590340(a0)
{
	ACCU = a0
	if (a0)
	{
		r0 = a0[<invalid-map:6c706572]
		r3 = ""
		ACCU = r0(Scope[1][872], r3)
	}
	else
	{
		ACCU = ""
	}
	return ACCU
}
function func_unknown_590247(a0, a1)
{
	r1 = a0["serialize"]
	r1 = r1(a1)
	r0 = r1[<invalid-map:696c7073]
	r2 = "#"
	r0 = r0(r2)
	r0 = r0[0]
	return (r0 + "#")
}
function func_unknown_590155(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = ""
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r2 = a2
	if (!(r2 === false))
	{
		r1 = Scope[1][873](r1)
	}
	r4 = r0[<invalid-map:73726170]
	r3 = r4(r1)
	return Scope[1][871](r0, r3)
}
function func_unknown_589983(a0)
{
	r3 = Scope[1]
	Scope[1079][2] = null
	Scope[1079][2] = 0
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
			if (r2 === "$ref")
			{
				return inf
			}
			Scope[1079][2]++
			Scope[1079][2] = Scope[1079][2]
			if (Scope[None][866]["has"](r2)) continue
			//GetEnumeratedKeyedProperty
			if (typeof(r2) == "object")
			{
				//GetEnumeratedKeyedProperty
				r10 = r2
				ACCU = Scope[None][863]["eachItem"](r10, func_unknown_590102)
			}
			if (!Scope[1079][2] === inf) continue
			return inf
			ACCU = GeneratorStep(r8)
		}
	}
	return Scope[1079][2]
}
function func_unknown_590102(a0)
{
	Scope[1079][2] = (Scope[1079][2] + Scope[1][869](a0))
	return (Scope[1079][2] + Scope[1][869](a0))
}
function func_unknown_589838(a0)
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
			if (Scope[1][867]["has"](r0))
			{
				return true
			}
			//GetEnumeratedKeyedProperty
			r3 = r2
			if (Array[<invalid-map:72417369](r3))
			{
				r9 = r3[<invalid-map:656d6f73]
				if (r9(Scope[1][868])) continue
			}
			if (!typeof(r3) == "object") continue
			if (!Scope[1][868](r3)) continue
			return true
			ACCU = GeneratorStep(r8)
		}
	}
	return false
}
function func_unknown_589651(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = typeof(r0) == "boolean"
	if (typeof(r0) == "boolean")
	{
		ACCU = true
	}
	else
	{
		ACCU = r1 === true
		if (r1 === true)
		{
			ACCU = !(Scope[1][868](r0))
		}
		else
		{
			if (r1)
			{
				r2 = Scope[1][869](r0)
				ACCU = r2 <= r1
			}
			else
			{
				ACCU = false
			}
		}
	}
	return ACCU
}
function func_unknown_589208(a0)
{
	r1 = a0[<invalid-map:6c706572]
	r3 = /~/g
	r4 = "~0"
	r1 = r1(r3, r4)
	r0 = r1[<invalid-map:6c706572]
	r2 = /\//g
	r3 = "~1"
	return r0(r2, r3)
}
function func_unknown_588754(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9)
{
	if (a3)
	{
		if (typeof(a3) == "object")
		{
			r6 = Array[<invalid-map:72417369]
			if (!Array[<invalid-map:72417369](a3))
			{
				r7 = a3
				r8 = a4
				r9 = a5
				r10 = a6
				r11 = a7
				r12 = a8
				r13 = a9
				ACCU = a1(r7, r8, r9, r10, r11, r12, r13)
				if (!a3 == undefined)
				{
					r6 = Generator(ToObject(a3))
					r10 = 0
					while (true)
					{
						//JumpIfForInDoneConstant
						if (r6.next().value == undefined) continue
						r5 = r6.next().value
						r0 = r6.next().value
						//GetEnumeratedKeyedProperty
						r1 = r5
						r11 = Array[<invalid-map:72417369]
						if (Array[<invalid-map:72417369](r1))
						{
							if (r0 in Scope[1][860]["arrayKeywords"])
							{
								r2 = 0
								while (true)
								{
									if (!r2 < r1["length"]) break
									r15 = r1[r2]
									r16 = (a4 + "/")
									r16 = (r16 + r0)
									r16 = (r16 + "/")
									r16 = (r16 + r2)
									r12 = a0
									r13 = a1
									r14 = a2
									r17 = a5
									r18 = a4
									r19 = r0
									r20 = a3
									r21 = r2
									ACCU = Scope[1][861](r12, r13, r14, r15, r16, r17, r18, r19, r20, r21)
									r2++
									r2 = r2
								}
							}
							continue
						}
						if (r0 in Scope[1][860]["propsKeywords"])
						{
							if (r1)
							{
								if (typeof(r1) == "object")
								{
									if (!r1 == undefined)
									{
										r11 = Generator(ToObject(r1))
										r15 = 0
										while (true)
										{
											//JumpIfForInDone
											if (r11.next().value == undefined) continue
											r4 = r11.next().value
											r3 = r11.next().value
											//GetEnumeratedKeyedProperty
											r20 = r4
											r21 = (a4 + "/")
											r21 = (r21 + r0)
											r21 = (r21 + "/")
											r21 = (r21 + Scope[1][862](r4))
											r17 = a0
											r18 = a1
											r19 = a2
											r22 = a5
											r23 = a4
											r24 = r0
											r25 = a3
											r26 = r4
											ACCU = Scope[1][861](r17, r18, r19, r20, r21, r22, r23, r24, r25, r26)
											ACCU = GeneratorStep(r15)
										}
									}
								}
							}
							continue
						}
						ACCU = r0 in Scope[1][860]["keywords"]
						if (!r0 in Scope[1][860]["keywords"])
						{
							ACCU = a0["allKeys"]
							if (a0["allKeys"])
							{
								ACCU = !(r0 in Scope[1][860]["skipKeywords"])
							}
						}
						if (!ACCU) continue
						r16 = (a4 + "/")
						r16 = (r16 + r0)
						r12 = a0
						r13 = a1
						r14 = a2
						r15 = r1
						r17 = a5
						r18 = a4
						r19 = r0
						r20 = a3
						ACCU = Scope[1][861](r12, r13, r14, r15, r16, r17, r18, r19, r20)
						ACCU = GeneratorStep(r10)
					}
				}
				r7 = a3
				r8 = a4
				r9 = a5
				r10 = a6
				r11 = a7
				r12 = a8
				r13 = a9
				ACCU = a2(r7, r8, r9, r10, r11, r12, r13)
			}
		}
	}
	return undefined
}
function func_unknown_587097(a0, a1)
{
	r0 = a0
	r1 = a1["jtdDiscriminator"]
	r2 = a1["jtdMetadata"]
	r3 = a1["compositeRule"]
	r4 = a1["createErrors"]
	r5 = a1["allErrors"]
	if (!(r3 === undefined))
	{
		r0["compositeRule"] = r3
		ACCU = r3
	}
	if (!(r4 === undefined))
	{
		r0["createErrors"] = r4
		ACCU = r4
	}
	if (!(r5 === undefined))
	{
		r0["allErrors"] = r5
		ACCU = r5
	}
	r0["jtdDiscriminator"] = r1
	r0["jtdMetadata"] = r2
	return undefined
}
function func_unknown_586338(a0, a1, a2)
{
	r12 = Scope[1]
	Scope[1080][2] = null
	Scope[1080][3] = null
	Scope[1080][2] = a0
	Scope[1080][3] = a1
	r0 = a2["dataProp"]
	r1 = a2["dataPropType"]
	r2 = a2["data"]
	r3 = a2["dataTypes"]
	r4 = a2["propertyName"]
	if (!r2 == undefined)
	{
		if (!r0 == undefined)
		{
			r14 = "both \"data\" and \"dataProp\" passed, only one allowed"
			ACCU = Error
			throw new Error(r14)
		}
	}
	if (!r0 == undefined)
	{
		r15 = "data"
		r19 = Scope[1][857]["getProperty"](r0)
		r16 = Scope[1][857]["_"](<TemplateObjectDescription, Scope[1080][3]["data"], r19)
		r14 = Scope[1080][3]["gen"]
		r11 = Scope[1080][3]["gen"]["let"](r15, r16, true)
		ACCU = func_unknown_586926(r11)
		r18 = r0
		r19 = r1
		r17 = Scope[1][858]["getErrorPath"](r18, r19, Scope[1080][3]["opts"]["jsPropertySyntax"])
		Scope[1080][2]["errorPath"] = Scope[1][857]["str"](<TemplateObjectDescription, Scope[1080][3]["errorPath"], r17)
		Scope[1080][2]["parentDataProperty"] = Scope[1][857]["_"](<TemplateObjectDescription, r0)
		r14 = Array.from(Scope[1080][3]["dataPathArr"])
		r15 = r14["length"]
		r14[r15] = Scope[1080][2]["parentDataProperty"]
		Scope[1080][2]["dataPathArr"] = r14
	}
	if (!r2 == undefined)
	{
		ACCU = r2 instanceof Scope[1][857]["Name"]
		if (r2 instanceof Scope[1][857]["Name"])
		{
			ACCU = r2
		}
		else
		{
			r15 = "data"
			r14 = Scope[1080][3]["gen"]
			r16 = r2
			ACCU = Scope[1080][3]["gen"]["let"](r15, r16, true)
		}
		r7 = ACCU
		ACCU = func_unknown_586926(r7)
		if (!(r4 === undefined))
		{
			Scope[1080][2]["propertyName"] = r4
			ACCU = r4
		}
	}
	if (r3)
	{
		Scope[1080][2]["dataTypes"] = r3
		ACCU = r3
	}
	return undefined
}
function func_unknown_586926(a0)
{
	Scope[1080][2]["data"] = a0
	Scope[1080][2]["dataLevel"] = (Scope[1080][3]["dataLevel"] + 1)
	Scope[1080][2]["dataTypes"] = []
	Scope[1080][3]["definedProperties"] = new Set(Scope[1080][3])
	Scope[1080][2]["parentData"] = Scope[1080][3]["data"]
	r1 = Array.from(Scope[1080][3]["dataNames"])
	r2 = r1["length"]
	r1[r2] = a0
	Scope[1080][2]["dataNames"] = r1
	return undefined
}
function func_unknown_585524(a0, a1)
{
	r0 = a0
	r1 = a1["keyword"]
	r2 = a1["schemaProp"]
	r3 = a1["schema"]
	r4 = a1["schemaPath"]
	r5 = a1["errSchemaPath"]
	r6 = a1["topSchemaRef"]
	if (!r1 == undefined)
	{
		if (!r3 == undefined)
		{
			r9 = "both \"keyword\" and \"schema\" passed, only one allowed"
			ACCU = Error
			throw new Error(r9)
		}
	}
	if (!r1 == undefined)
	{
		r8 = r0["schema"]
		r7 = r8[r1]
		ACCU = r2
		if (r2 == undefined)
		{
			{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schema"] = r7
			r11 = r0["schemaPath"]
			r12 = Scope[1][857]["getProperty"](r1)
			{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schemaPath"] = Scope[1][857]["_"](<TemplateObjectDescription, r11, r12)
			r9 = String(r0["errSchemaPath"])
			r9 = (r9 + "/")
			{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}["errSchemaPath"] = (r9 + String(r1))
			ACCU = {"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}
		}
		else
		{
			{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schema"] = r7[r2]
			r11 = r0["schemaPath"]
			r12 = Scope[1][857]["getProperty"](r1)
			r13 = Scope[1][857]["getProperty"](r2)
			{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schemaPath"] = Scope[1][857]["_"](<TemplateObjectDescription, r11, r12, r13)
			r9 = String(r0["errSchemaPath"])
			r9 = (r9 + "/")
			r9 = (r9 + String(r1))
			r9 = (r9 + "/")
			{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}["errSchemaPath"] = (r9 + String(Scope[1][858]["escapeFragment"](r2)))
			ACCU = {"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value}
		}
		return ACCU
	}
	if (!r3 == undefined)
	{
		if (r4 == undefined)
			|| (r5 == undefined)
			|| (r6 == undefined)
		{
			r9 = "\"schemaPath\", \"errSchemaPath\" and \"topSchemaRef\" are required with \"schema\""
			ACCU = Error
			throw new Error(r9)
		}
		{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schema"] = r3
		{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["schemaPath"] = r4
		{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["topSchemaRef"] = r6
		{"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}["errSchemaPath"] = r5
		return {"schema": <uninitialized_value, "schemaPath": <uninitialized_value, "topSchemaRef": <uninitialized_value, "errSchemaPath": <uninitialized_value}
	}
	r9 = "either \"keyword\" or \"schema\" must be passed"
	ACCU = Error
	throw new Error(r9)
}
function func_unknown_584800(a0, a1, a2)
{
	r7 = Scope[1]
	Scope[1081][2] = null
	Scope[1081][2] = a0["schema"]
	r0 = a0["opts"]
	r1 = a0[<undefined]
	r2 = a0["errSchemaPath"]
	r3 = a1
	r4 = a2
	r10 = a1["keyword"]
	ACCU = Array[<invalid-map:72417369](r10)
	if (Array[<invalid-map:72417369](r10))
	{
		r9 = r3["keyword"]
		r8 = r9[<invalid-map:6c636e69]
		ACCU = !(r8(r4))
	}
	else
	{
		r8 = r3["keyword"]
		ACCU = !(r8 === r4)
	}
	if (ACCU)
	{
		r9 = "ajv implementation error"
		ACCU = Error
		throw new Error(r9)
	}
	r5 = r3["dependencies"]
	if (!r3["dependencies"] == null)
	{
		r8 = r5[<invalid-map:656d6f73]
		if (r8(func_unknown_584998))
		{
			r9 = "parent schema must have dependencies of"
			r9 = (r9 + String(r4))
			r9 = (r9 + ":")
			r10 = r5[<invalid-map:6e696f6a]
			r12 = ","
			r9 = (r9 + String(r10(r12)))
			ACCU = Error
			throw new Error(r9)
		}
	}
	if (r3["validateSchema"])
	{
		r8 = r3["validateSchema"]
		if (!r8(Scope[1081][2][r4]))
		{
			r8 = "keyword \""
			r8 = (r8 + String(r4))
			r8 = (r8 + "\" value is invalid at path \"")
			r8 = (r8 + String(r2))
			r8 = (r8 + "\":")
			r9 = r1["errorsText"]
			r11 = r3["validateSchema"]
			r11 = r11["errors"]
			r6 = (r8 + r9(r11))
			r8 = r0["validateSchema"]
			if (r8 === <invalid-map:676f6c)
			{
				r9 = r1["logger"]
				r8 = r9["error"]
				ACCU = r8(r6)
			}
			else
			{
				ACCU = Error
				throw new Error(r6)
			}
		}
	}
	return undefined
}
function func_unknown_584998(a0)
{
	return !(Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](Scope[1081][2], a0))
}
function func_unknown_584616(a0, a1, a2)
{
	r1 = Scope[1]
	Scope[1082][2] = null
	Scope[1082][3] = null
	Scope[1082][2] = a0
	r0 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a2
	}
	Scope[1082][3] = ACCU
	ACCU = !(r0["length"])
	if (!!(r0["length"]))
	{
		r2 = r0[<invalid-map:656d6f73]
		ACCU = r2(func_unknown_584651)
	}
	return ACCU
}
function func_unknown_584651(a0)
{
	ACCU = a0 === "array"
	if (a0 === "array")
	{
		ACCU = Array[<invalid-map:72417369](Scope[1082][2])
	}
	else
	{
		ACCU = a0 === "object"
		if (a0 === "object")
		{
			if (Scope[1082][2])
			{
				if (typeof(Scope[1082][2]) == "object")
				{
					ACCU = !(Array[<invalid-map:72417369](Scope[1082][2]))
				}
			}
		}
		else
		{
			r0 = typeof(Scope[1082][2])
			if (!r0 == a0)
			{
				if (Scope[1082][3])
				{
					ACCU = typeof(Scope[1082][2]) == "undefined"
				}
			}
		}
	}
	return ACCU
}
function func_unknown_584438(a0, a1, a2)
{
	if (a2 == undefined)
	{
		r1 = "keyword \""
		r1 = (r1 + String(a1))
		r1 = (r1 + "\" failed to compile")
		ACCU = Error
		throw new Error(r1)
	}
	r0 = a0["scopeValue"]
	r2 = "keyword"
	ACCU = typeof(a2) == "function"
	r1 = a0
	if (typeof(a2) == "function")
	{
		{"ref": <uninitialized_value}["ref"] = a2
		ACCU = {"ref": <uninitialized_value}
	}
	else
	{
		{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = a2
		{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[1][849][<invalid-map:69727473](a2)
		ACCU = {"ref": <uninitialized_value, "code": <uninitialized_value}
	}
	r3 = ACCU
	return r0(r2, r3)
}
function func_unknown_584339(a0, a1)
{
	r0 = a0["schemaEnv"]
	r1 = a1
	if (r1["async"])
	{
		if (!r0["$async"])
		{
			r3 = "async keyword in sync schema"
			ACCU = Error
			throw new Error(r3)
		}
	}
	return undefined
}
function func_unknown_584049(a0, a1)
{
	r0 = Scope[1]
	Scope[1083][3] = a0
	Scope[1083][2] = a1
	Scope[1083][4] = null
	Scope[1083][4] = Scope[1083][3]["gen"]
	r3 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1083][2])
	ACCU = Scope[1083][4]["if"](r3, func_unknown_584105, func_unknown_584313)
	return undefined
}
function func_unknown_584313()
{
	return Scope[1083][3]["error"]()
}
function func_unknown_584105()
{
	r4 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1][850]["default"]["vErrors"], Scope[1083][2], Scope[1][850]["default"]["vErrors"], Scope[1083][2])
	r1 = Scope[1083][4][<invalid-map:69737361](Scope[1][850]["default"]["vErrors"], r4)
	r0 = r1[<invalid-map:69737361]
	r3 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1][850]["default"]["vErrors"])
	ACCU = r0(Scope[1][850]["default"]["errors"], r3)
	ACCU = Scope[1][852]["extendErrors"](Scope[1083][3])
	return undefined
}
function func_unknown_583921(a0)
{
	r0 = Scope[1]
	Scope[1084][2] = null
	Scope[1084][3] = null
	Scope[1084][4] = null
	Scope[1084][2] = a0["gen"]
	Scope[1084][3] = a0["data"]
	Scope[1084][4] = a0["it"]
	ACCU = Scope[1084][2]["if"](Scope[1084][4]["parentData"], func_unknown_583970)
	return undefined
}
function func_unknown_583970()
{
	r3 = Scope[1][849]["_"](<TemplateObjectDescription, Scope[1084][4]["parentData"], Scope[1084][4]["parentDataProperty"])
	return Scope[1084][2][<invalid-map:69737361](Scope[1084][3], r3)
}
function func_unknown_582944(a0, a1)
{
	r6 = Scope[1]
	Scope[1085][3] = a0
	Scope[1085][2] = a1
	Scope[1085][4] = null
	Scope[1085][5] = null
	Scope[1085][6] = null
	Scope[1085][7] = null
	Scope[1085][8] = null
	Scope[1085][9] = func_unknown_583320
	Scope[1085][10] = func_unknown_583526
	Scope[1085][11] = func_unknown_583605
	Scope[1085][12] = func_unknown_583822
	Scope[1085][4] = Scope[1085][3]["gen"]
	Scope[1085][5] = Scope[1085][3]["$data"]
	Scope[1085][6] = Scope[1085][3]["it"]
	ACCU = Scope[1][855](Scope[1085][6], Scope[1085][2])
	if (!Scope[1085][5])
	ACCU = Scope[1085][2][<invalid-map:706d6f63]
		&& (Scope[1085][2][<invalid-map:706d6f63])
	{
		ACCU = Scope[1085][2][<invalid-map:706d6f63][<invalid-map:6c6c6163](Scope[1085][6][<undefined], Scope[1085][3]["schema"], Scope[1085][3]["parentSchema"], Scope[1085][6])
	}
	else
	{
		ACCU = Scope[1085][2][<invalid-map:696c6176]
	}
	r4 = ACCU
	r10 = r4
	Scope[1085][7] = Scope[1][856](Scope[1085][4], Scope[1085][3]["keyword"], r10)
	r9 = "valid"
	Scope[1085][8] = Scope[1085][4]["let"](r9)
	ACCU = Scope[1085][3]["block$data"](Scope[1085][8], func_unknown_583186)
	if (!Scope[1085][2]["valid"] == null)
	ACCU = Scope[1085][2]["valid"]
		&& (!Scope[1085][2]["valid"] == undefined)
	{
		ACCU = Scope[1085][2]["valid"]
	}
	else
	{
		ACCU = Scope[1085][8]
	}
	r9 = ACCU
	ACCU = Scope[1085][3]["ok"](r9)
	return undefined
}
function func_unknown_583822(a0)
{
	if (!Scope[1085][2]["valid"] == null)
	ACCU = Scope[1085][2]["valid"]
		&& (!Scope[1085][2]["valid"] == undefined)
	{
		ACCU = Scope[1085][2]["valid"]
	}
	else
	{
		ACCU = Scope[1085][8]
	}
	r4 = ACCU
	r3 = Scope[1][849]["not"](r4)
	ACCU = Scope[1085][4]["if"](r3, a0)
	return undefined
}
