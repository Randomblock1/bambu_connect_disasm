function func_unknown_614543(a0, a1)
{
	r1 = /[^!\"$&'()*+,\-.;=_`a-z{}~]/u
	r0 = r1[<invalid-map:74736574]
	r2 = String[<invalid-map:6d6f7266](a1)
	return r0(r2)
}
function func_unknown_602369(a0)
{
	this["refs"] = {}
	this["dynamicAnchors"] = {}
	r1 = undefined
	if (typeof(a0["schema"]) == "object")
	{
		r1 = a0["schema"]
	}
	this["schema"] = a0["schema"]
	this["schemaId"] = a0["schemaId"]
	ACCU = a0["root"]
	r2 = this
	if (!a0["root"])
	{
		ACCU = this
	}
	r2["root"] = ACCU
	r0 = a0["baseId"]
	r2 = this
	if (!a0["baseId"] == null)
	ACCU = r0
		&& (!r0 == undefined)
	{
		ACCU = r0
	}
	else
	{
		ACCU = r1 == null
		if (r1 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["schemaId"]
			r4 = r1
			if (!a0["schemaId"])
			{
				ACCU = "$id"
			}
			ACCU = r4[ACCU]
		}
		r4 = ACCU
		ACCU = Scope[1][928]["normalizeId"](r4)
	}
	r2["baseId"] = ACCU
	this["schemaPath"] = a0["schemaPath"]
	this["localRefs"] = a0["localRefs"]
	this["meta"] = a0["meta"]
	ACCU = r1 == null
	r2 = this
	if (r1 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r1["$async"]
	}
	r2["$async"] = ACCU
	this["refs"] = {}
	return undefined
}
function func_unknown_601960(a0, a1, a2, a3)
{
	ACCU = a3
	r3 = <closure>
	if (!a3)
	{
		r5 = "can't resolve reference"
		r5 = (r5 + String(a2))
		r5 = (r5 + " from id")
		ACCU = (r5 + String(a1))
	}
	r5 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	r5 = a0
	r6 = a1
	r7 = a2
	this["missingRef"] = Scope[1][923]["resolveUrl"](r5, r6, r7)
	r7 = this["missingRef"]
	r5 = Scope[1][923]["getFullPath"](a0, r7)
	this["missingSchema"] = Scope[1][923]["normalizeId"](r5)
	return this
}
function func_unknown_601766(a0)
{
	r5 = "validation failed"
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["errors"] = a0
	this["validation"] = true
	this["ajv"] = true
	return this
}
function func_unknown_600561(a0, a1)
{
	r2 = Scope[1]
	Scope[291][2] = this
	Scope[291][3] = a0
	if (Scope[291][2]["it"]["opts"]["unevaluated"])
	{
		if (!Scope[291][2]["it"]["props"] === true)
			|| (!Scope[291][2]["it"]["items"] === true)
		{
			ACCU = Scope[291][2]["gen"]["if"](a1, func_unknown_600656)
			return true
		}
	}
	return undefined
}
function func_unknown_600656()
{
	return Scope[291][2]["mergeEvaluated"](Scope[291][3], Scope[1][882]["Name"])
}
function func_unknown_600317(a0, a1)
{
	r0 = this["it"]
	r1 = this["gen"]
	r2 = r0["opts"]
	if (r2["unevaluated"])
	{
		r2 = r0["props"]
		if (!(r2 === true))
		{
			if (!(a0["props"] === undefined))
			{
				r6 = a0["props"]
				r7 = r0["props"]
				r5 = r1
				r8 = a1
				r3 = Scope[1][885]["mergeEvaluated"]["props"](r5, r6, r7, r8)
				r0["props"] = Scope[1][885]["mergeEvaluated"]["props"](r5, r6, r7, r8)
				ACCU = r3
			}
		}
		r2 = r0["items"]
		if (!(r2 === true))
		{
			if (!(a0["items"] === undefined))
			{
				r6 = a0["items"]
				r7 = r0["items"]
				r5 = r1
				r8 = a1
				r3 = Scope[1][885]["mergeEvaluated"]["items"](r5, r6, r7, r8)
				r0["items"] = Scope[1][885]["mergeEvaluated"]["items"](r5, r6, r7, r8)
				ACCU = r3
			}
		}
	}
	return undefined
}
function func_unknown_600117(a0, a1)
{
	r3 = this["it"]
	r0 = Scope[1][881]["getSubschema"](r3, a0)
	r4 = this["it"]
	r3 = r0
	r5 = a0
	ACCU = Scope[1][881]["extendSubschemaData"](r3, r4, r5)
	ACCU = Scope[1][881]["extendSubschemaMode"](r0, a0)
	r3 = this["it"]
	r2 = { ...r3 }
	r3 = r2
	r4 = r0
	ACCU = _CopyDataProperties(r3, r4)
	r3 = "items"
	r2[r3] = undefined
	r3 = "props"
	r2[r3] = undefined
	r1 = r2
	ACCU = Scope[1][893](r1, a1)
	return r1
}
function func_unknown_599660()
{
	r2 = Scope[1]
	Scope[292][2] = null
	Scope[292][3] = null
	Scope[292][4] = null
	Scope[292][5] = null
	Scope[292][6] = null
	Scope[292][2] = this["gen"]
	Scope[292][3] = this["schemaCode"]
	Scope[292][4] = this["schemaType"]
	Scope[292][5] = this["def"]
	Scope[292][6] = this["it"]
	r4 = func_unknown_599753()
	r5 = func_unknown_599980()
	return Scope[1][882][<invalid-map:726f](r4, r5)
}
function func_unknown_599980()
{
	if (Scope[292][5]["validateSchema"])
	{
		r3 = "validate$data"
		{"ref": <uninitialized_value}["ref"] = Scope[292][5]["validateSchema"]
		r0 = Scope[292][2]["scopeValue"](r3, {"ref": <uninitialized_value})
		r3 = r0
		return Scope[1][882]["_"](<TemplateObjectDescription, r3, Scope[292][3])
	}
	return Scope[1][882]["nil"]
}
function func_unknown_599753()
{
	if (Scope[292][4]["length"])
	{
		if (!Scope[292][3] instanceof Scope[1][882]["Name"])
		{
			r2 = "ajv implementation error"
			ACCU = Error
			throw new Error(r2)
		}
		ACCU = Array[<invalid-map:72417369](Scope[292][4])
		if (Array[<invalid-map:72417369](Scope[292][4]))
		{
			ACCU = Scope[292][4]
		}
		else
		{
			[0][0] = Scope[292][4]
			ACCU = [0]
		}
		r0 = ACCU
		r4 = r0
		r3 = Scope[1][878]["checkDataTypes"](r4, Scope[292][3], Scope[292][6]["opts"]["strictNumbers"], Scope[1][878]["DataType"]["Wrong"])
		return Scope[1][882]["_"](<TemplateObjectDescription, r3)
	}
	return Scope[1][882]["nil"]
}
function func_unknown_599365(a0, a1)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = Scope[1][882]["nil"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[1][882]["nil"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	if (!this["$data"])
	{
		return undefined
	}
	r2 = this["gen"]
	r3 = this["schemaCode"]
	r4 = this["schemaType"]
	r5 = this["def"]
	r6 = r2["if"]
	r9 = Scope[1][882]["_"](<TemplateObjectDescription, r3)
	r8 = Scope[1][882][<invalid-map:726f](r9, r1)
	ACCU = r6(r8)
	if (!(r0 === Scope[1][882]["nil"]))
	{
		r6 = r2[<invalid-map:69737361]
		ACCU = r6(r0, true)
	}
	ACCU = r4["length"]
	if (!r4["length"])
	{
		ACCU = r5["validateSchema"]
	}
	if (ACCU)
	{
		r6 = r2["elseIf"]
		r8 = this["invalid$data"]
		r8 = r8()
		ACCU = r6(r8)
		r6 = this["$dataError"]
		ACCU = r6()
		if (!(r0 === Scope[1][882]["nil"]))
		{
			r6 = r2[<invalid-map:69737361]
			ACCU = r6(r0, false)
		}
	}
	r6 = r2["else"]
	ACCU = r6()
	return undefined
}
function func_unknown_599293(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[293][2] = this
	Scope[293][3] = null
	Scope[293][4] = null
	Scope[293][5] = null
	Scope[293][3] = a0
	Scope[293][4] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = Scope[1][882]["nil"]
	}
	else
	{
		ACCU = a2
	}
	Scope[293][5] = ACCU
	ACCU = Scope[293][2]["gen"]["block"](func_unknown_599323)
	return undefined
}
function func_unknown_599323()
{
	ACCU = Scope[293][2]["check$data"](Scope[293][3], Scope[293][5])
	ACCU = Scope[293][4]()
	return undefined
}
function func_unknown_599232(a0, a1)
{
	if (a1)
	{
		r2 = this["params"]
		ACCU = Object[<invalid-map:69737361](r2, a0)
	}
	else
	{
		this["params"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_599188(a0)
{
	if (!this["allErrors"])
	{
		r1 = this["gen"]
		r0 = r1["if"]
		ACCU = r0(a0)
	}
	return undefined
}
function func_unknown_599048()
{
	if (this["errsCount"] == undefined)
	{
		r1 = "add \"trackErrors\" to keyword definition"
		ACCU = Error
		throw new Error(r1)
	}
	r1 = this["gen"]
	r2 = this["errsCount"]
	ACCU = Scope[1][886]["resetErrorsCount"](r1, r2)
	return undefined
}
function func_unknown_598973()
{
	r2 = this["def"]
	ACCU = r2["$dataError"]
	r1 = this
	if (!r2["$dataError"])
	{
		ACCU = Scope[1][886]["keyword$DataError"]
	}
	r2 = ACCU
	ACCU = Scope[1][886][<undefined](r1, r2)
	return undefined
}
function func_unknown_598895(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[1][886]["reportExtraError"]
	}
	else
	{
		ACCU = Scope[1][886][<undefined]
	}
	r0 = ACCU
	r2 = this["def"]
	r2 = r2["error"]
	r1 = this
	r3 = a1
	ACCU = r0(r1, r2, r3)
	return undefined
}
function func_unknown_598797(a0, a1, a2)
{
	if (a1)
	{
		r0 = this["setParams"]
		ACCU = r0(a1)
		r0 = this["_error"]
		ACCU = r0(a0, a2)
		r0 = this["setParams"]
		r2 = {}
		ACCU = r0(r2)
		return undefined
	}
	r0 = this["_error"]
	ACCU = r0(a0, a2)
	return undefined
}
function func_unknown_598647(a0)
{
	if (!this["$data"])
	{
		r1 = this["fail"]
		return r1(a0)
	}
	r0 = this["schemaCode"]
	r1 = this["fail"]
	r7 = this["invalid$data"]
	r7 = r7()
	r6 = Scope[1][882][<invalid-map:726f](r7, a0)
	r5 = r0
	r3 = Scope[1][882]["_"](<TemplateObjectDescription, r5, r6)
	ACCU = r1(r3)
	return undefined
}
function func_unknown_598491(a0)
{
	if (a0 == undefined)
	{
		r0 = this["error"]
		ACCU = r0()
		if (!this["allErrors"])
		{
			r1 = this["gen"]
			r0 = r1["if"]
			ACCU = r0(false)
		}
		return undefined
	}
	r1 = this["gen"]
	r0 = r1["if"]
	ACCU = r0(a0)
	r0 = this["error"]
	ACCU = r0()
	if (this["allErrors"])
	{
		r1 = this["gen"]
		r0 = r1["endIf"]
		ACCU = r0()
	}
	else
	{
		r1 = this["gen"]
		r0 = r1["else"]
		ACCU = r0()
	}
	return undefined
}
function func_unknown_598441(a0, a1)
{
	r0 = this["failResult"]
	r2 = Scope[1][882]["not"](a0)
	r3 = undefined
	r1 = this
	r4 = a1
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_598290(a0, a1, a2)
{
	r1 = this["gen"]
	r0 = r1["if"]
	ACCU = r0(a0)
	if (a2)
	{
		ACCU = a2()
	}
	else
	{
		r0 = this["error"]
		ACCU = r0()
	}
	if (a1)
	{
		r1 = this["gen"]
		r0 = r1["else"]
		ACCU = r0()
		ACCU = a1()
		if (this["allErrors"])
		{
			r1 = this["gen"]
			r0 = r1["endIf"]
			ACCU = r0()
		}
	}
	else
	{
		if (this["allErrors"])
		{
			r1 = this["gen"]
			r0 = r1["endIf"]
			ACCU = r0()
		}
		else
		{
			r1 = this["gen"]
			r0 = r1["else"]
			ACCU = r0()
		}
	}
	return undefined
}
function func_unknown_598237(a0, a1, a2)
{
	r0 = this["failResult"]
	r2 = Scope[1][882]["not"](a0)
	r1 = this
	r3 = a1
	r4 = a2
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_597520(a0, a1, a2)
{
	r1 = a0
	r2 = a1
	r3 = a2
	ACCU = Scope[1][880]["validateKeywordUsage"](r1, r2, r3)
	this["gen"] = a0["gen"]
	this["allErrors"] = a0["allErrors"]
	this["keyword"] = a2
	this["data"] = a0["data"]
	r1 = a0["schema"]
	this["schema"] = r1[a2]
	ACCU = a1["$data"]
	r0 = this
	if (a1["$data"])
	{
		r1 = a0["opts"]
		ACCU = r1["$data"]
		if (r1["$data"])
		{
			if (this["schema"])
			{
				r1 = this["schema"]
				ACCU = r1["$data"]
			}
		}
	}
	r0["$data"] = ACCU
	r3 = this["schema"]
	r5 = this["$data"]
	r2 = a0
	r4 = a2
	this["schemaValue"] = Scope[1][885]["schemaRefOrVal"](r2, r3, r4, r5)
	this["schemaType"] = a1["schemaType"]
	this["parentSchema"] = a0["schema"]
	this["params"] = {}
	this["it"] = a0
	this["def"] = a1
	if (this["$data"])
	{
		r2 = a0["gen"]
		r1 = r2["const"]
		r3 = "vSchema"
		r5 = this["$data"]
		r4 = Scope[1][920](r5, a0)
		this["schemaCode"] = r1(r3, r4)
	}
	else
	{
		this["schemaCode"] = this["schemaValue"]
		r1 = this["schema"]
		r2 = a1["schemaType"]
		r3 = a1["allowUndefined"]
		if (!Scope[1][880]["validSchemaType"](r1, r2, r3))
		{
			r1 = String(a2)
			r1 = (r1 + " value must be")
			r4 = a1["schemaType"]
			r1 = (r1 + String(<invalid-map:4e4f534a[<invalid-map:69727473](r4)))
			ACCU = Error
			throw new Error(r1)
		}
	}
	r0 = "code"
	ACCU = r0 in a1
	if (r0 in a1)
	{
		ACCU = a1["trackErrors"]
	}
	else
	{
		r0 = a1["errors"]
		ACCU = !(r0 === false)
	}
	if (ACCU)
	{
		r2 = a0["gen"]
		r1 = r2["const"]
		r3 = "_errs"
		ACCU = r1(r3, Scope[1][883]["default"]["errors"])
		r1 = r1(r3, Scope[1][883]["default"]["errors"])
		this["errsCount"] = ACCU
		ACCU = r1
	}
	return undefined
}
function func_unknown_588075(a0, a1, a2)
{
	if (typeof(a1) == "function")
	{
		a2 = a1
		a1 = {}
	}
	ACCU = a1["cb"]
	if (!a1["cb"])
	{
		ACCU = a2
	}
	a2 = ACCU
	ACCU = typeof(ACCU) == "function"
	if (typeof(ACCU) == "function")
	{
		ACCU = a2
	}
	else
	{
		ACCU = a2["pre"]
		if (!a2["pre"])
		{
			ACCU = func_unknown_588170
		}
	}
	r0 = ACCU
	ACCU = a2["post"]
	if (!a2["post"])
	{
		ACCU = func_unknown_588193
	}
	r1 = ACCU
	r7 = ""
	r3 = a1
	r4 = r0
	r5 = r1
	r6 = a0
	r8 = r6
	ACCU = Scope[1][861](r3, r4, r5, r6, r7, r8)
	return undefined
}
function func_unknown_588193()
{
	return undefined
}
function func_unknown_588170()
{
	return undefined
}
function func_unknown_587356(a0, a1)
{
	r4 = <closure>
	if (a0 === a1)
	{
		return true
	}
	if (a0)
	{
		if (a1)
		{
			if (typeof(a0) == "object")
			{
				if (typeof(a1) == "object")
				{
					r5 = a0["constructor"]
					if (!r5 === a1["constructor"])
					{
						return false
					}
					if (Array[<invalid-map:72417369](a0))
					{
						r0 = a0["length"]
						if (!r0 == a1["length"])
						{
							return false
						}
						r1 = r0
						ACCU = r1
						while (true)
						{
							r5 = Number(r1)
							Number(r1)--
							r1 = Number(r1)
							if (r5 === 0) break
							r6 = a0[r1]
							r7 = a1[r1]
							if (r4(r6, r7)) continue
							return false
						}
						return true
					}
					r5 = a0["constructor"]
					if (r5 === RegExp)
					{
						r5 = a0["source"]
						ACCU = r5 === a1["source"]
						if (r5 === a1["source"])
						{
							r5 = a0["flags"]
							ACCU = r5 === a1["flags"]
						}
						return ACCU
					}
					r5 = a0["valueOf"]
					if (!r5 === Object["prototype"]["valueOf"])
					{
						r5 = a0["valueOf"]
						r5 = r5()
						r6 = a1["valueOf"]
						return r5 === r6()
					}
					r5 = a0["toString"]
					if (!r5 === Object["prototype"]["toString"])
					{
						r5 = a0["toString"]
						r5 = r5()
						r6 = a1["toString"]
						return r5 === r6()
					}
					r2 = Object["keys"](a0)
					r0 = r2["length"]
					r6 = Object["keys"](a1)
					if (!r0 === r6["length"])
					{
						return false
					}
					r1 = r0
					ACCU = r1
					while (true)
					{
						r5 = Number(r1)
						Number(r1)--
						r1 = Number(r1)
						if (r5 === 0) break
						r8 = r2[r1]
						if (Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a1, r8)) continue
						return false
					}
					r1 = r0
					ACCU = r1
					while (true)
					{
						r5 = Number(r1)
						Number(r1)--
						r1 = Number(r1)
						if (r5 === 0) break
						r3 = r2[r1]
						r6 = a0[r3]
						r7 = a1[r3]
						if (r4(r6, r7)) continue
						return false
					}
					return true
				}
			}
		}
	}
	ACCU = !(a0 === a0)
	if (!(a0 === a0))
	{
		ACCU = !(a1 === a1)
	}
	return ACCU
}
function func_unknown_578210(a0)
{
	r0 = a0["schema"]
	r1 = a0["schemaValue"]
	ACCU = typeof(r0) == "string"
	if (typeof(r0) == "string")
	{
		ACCU = Scope[1][823]["_"](<TemplateObjectDescription, r0)
	}
	else
	{
		ACCU = Scope[1][823]["_"](<TemplateObjectDescription, r1)
	}
	return ACCU
}
function func_unknown_578174(a0)
{
	r0 = a0["schema"]
	r1 = "must be"
	return (r1 + String(r0))
}
function func_unknown_574647(a0)
{
	a0["Correct"] = 0
	a0[0] = "Correct"
	a0["Wrong"] = 1
	a0[1] = "Wrong"
	return undefined
}
function func_unknown_569709(a0)
{
	r4 = Scope[1]
	Scope[294][2] = a0
	Scope[294][3] = null
	Scope[294][4] = null
	Scope[294][5] = null
	Scope[294][6] = func_unknown_571203
	Scope[294][7] = func_unknown_571417
	Scope[294][8] = null
	Scope[294][9] = func_unknown_571823
	Scope[294][10] = func_unknown_571903
	Scope[294][11] = func_unknown_571993
	Scope[294][12] = func_unknown_572172
	Scope[294][13] = func_unknown_572360
	r8 = "__esModule"
	ACCU = Object["defineProperty"](Scope[294][2], r8, {"value": <true})
	r11 = undefined
	Scope[294][2]["keywordError"] = undefined
	Scope[294][2]["keyword$DataError"] = r11
	Scope[294][2][<undefined] = r11
	Scope[294][2]["reportExtraError"] = r11
	Scope[294][2]["resetErrorsCount"] = r11
	Scope[294][2]["extendErrors"] = r11
	Scope[294][3] = Scope[1][795]
	Scope[294][4] = Scope[1][798]
	Scope[294][5] = Scope[1][809]
	{"message": <uninitialized_value}["message"] = func_unknown_569916
	Scope[294][2]["keywordError"] = {"message": <uninitialized_value}
	{"message": <uninitialized_value}["message"] = func_unknown_570008
	Scope[294][2]["keyword$DataError"] = {"message": <uninitialized_value}
	Scope[294][2][<undefined] = func_unknown_570141
	Scope[294][2]["reportExtraError"] = func_unknown_570293
	Scope[294][2]["resetErrorsCount"] = func_unknown_570446
	Scope[294][2]["extendErrors"] = func_unknown_570659
	r7 = "keyword"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["keyword"] = new Scope[294][3]["Name"](r7)
	r7 = "schemaPath"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["schemaPath"] = new Scope[294][3]["Name"](r7)
	r7 = "params"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["params"] = new Scope[294][3]["Name"](r7)
	r7 = "propertyName"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["propertyName"] = new Scope[294][3]["Name"](r7)
	r7 = "message"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["message"] = new Scope[294][3]["Name"](r7)
	r7 = "schema"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["schema"] = new Scope[294][3]["Name"](r7)
	r7 = "parentSchema"
	ACCU = Scope[294][3]["Name"]
	{"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}["parentSchema"] = new Scope[294][3]["Name"](r7)
	Scope[294][8] = {"keyword": <uninitialized_value, "schemaPath": <uninitialized_value, "params": <uninitialized_value, "propertyName": <uninitialized_value, "message": <uninitialized_value, "schema": <uninitialized_value, "parentSchema": <uninitialized_value}
	return undefined
}
function func_unknown_570008(a0)
{
	r0 = a0["keyword"]
	ACCU = a0["schemaType"]
	r1 = a0["schemaType"]
	if (a0["schemaType"])
	{
		r4 = r0
		r5 = r1
		ACCU = Scope[294][3]["str"](<TemplateObjectDescription, r4, r5)
	}
	else
	{
		ACCU = Scope[294][3]["str"](<TemplateObjectDescription, r0)
	}
	return ACCU
}
function func_unknown_569916(a0)
{
	r0 = a0["keyword"]
	return Scope[294][3]["str"](<TemplateObjectDescription, r0)
}
function func_unknown_572360(a0, a1, a2)
{
	r0 = a0
	r1 = a1["params"]
	r2 = a1["message"]
	r3 = a2
	r4 = a0["keyword"]
	r5 = a0["data"]
	r6 = a0["schemaValue"]
	r7 = a0["it"]
	r8 = r7["opts"]
	r9 = r7["propertyName"]
	r10 = r7["topSchemaRef"]
	r11 = r7["schemaPath"]
	r12 = a2[<invalid-map:68737570]
	[0, 0][0] = Scope[294][8]["keyword"]
	[0, 0][1] = r4
	[0, 0][0] = Scope[294][8]["params"]
	ACCU = typeof(r1) == "function"
	r13 = r3
	if (typeof(r1) == "function")
	{
		ACCU = r1(r0)
	}
	else
	{
		ACCU = r1
		if (!r1)
		{
			ACCU = Scope[294][3]["_"](<TemplateObjectDescription)
		}
	}
	[0, 0][1] = ACCU
	ACCU = r12([0, 0], [0, 0])
	if (r8["messages"])
	{
		r12 = r3[<invalid-map:68737570]
		[0, 0][0] = Scope[294][8]["message"]
		ACCU = typeof(r2) == "function"
		r13 = r3
		if (typeof(r2) == "function")
		{
			ACCU = r2(r0)
		}
		else
		{
			ACCU = r2
		}
		[0, 0][1] = ACCU
		ACCU = r12([0, 0])
	}
	if (r8["verbose"])
	{
		r12 = r3[<invalid-map:68737570]
		[0, 0][0] = Scope[294][8]["schema"]
		[0, 0][1] = r6
		[0, 0][0] = Scope[294][8]["parentSchema"]
		r19 = r10
		r20 = r11
		[0, 0][1] = Scope[294][3]["_"](<TemplateObjectDescription, r19, r20)
		[0, 0][0] = Scope[294][5]["default"]["data"]
		[0, 0][1] = r5
		r13 = r3
		ACCU = r12([0, 0], [0, 0], [0, 0])
	}
	if (r9)
	{
		r12 = r3[<invalid-map:68737570]
		[0, 0][0] = Scope[294][8]["propertyName"]
		[0, 0][1] = r9
		ACCU = r12([0, 0])
	}
	return undefined
}
function func_unknown_572172(a0, a1)
{
	r0 = a0["keyword"]
	r6 = a0["it"]
	r1 = r6["errSchemaPath"]
	r2 = a1["schemaPath"]
	ACCU = a1["parentSchema"]
	r3 = a1["parentSchema"]
	if (a1["parentSchema"])
	{
		ACCU = r1
	}
	else
	{
		r7 = r1
		r8 = r0
		ACCU = Scope[294][3]["str"](<TemplateObjectDescription, r7, r8)
	}
	r4 = ACCU
	if (r2)
	{
		r8 = Scope[294][4]["getErrorPath"](r2, Scope[294][4]["Type"]["Str"])
		r7 = r4
		r4 = Scope[294][3]["str"](<TemplateObjectDescription, r7, r8)
	}
	[0, 0][0] = Scope[294][8]["schemaPath"]
	[0, 0][1] = r4
	return [0, 0]
}
function func_unknown_571993(a0, a1)
{
	r0 = a0["errorPath"]
	ACCU = a1["instancePath"]
	r1 = a1["instancePath"]
	if (a1["instancePath"])
	{
		r6 = Scope[294][4]["getErrorPath"](r1, Scope[294][4]["Type"]["Str"])
		r5 = r0
		ACCU = Scope[294][3]["str"](<TemplateObjectDescription, r5, r6)
	}
	else
	{
		ACCU = r0
	}
	r2 = ACCU
	[0, 0][0] = Scope[294][5]["default"]["instancePath"]
	[0, 0][1] = Scope[294][3]["strConcat"](Scope[294][5]["default"]["instancePath"], r2)
	return [0, 0]
}
function func_unknown_571903(a0, a1, a2)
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
	r3 = r0["gen"]
	r4 = r0["it"]
	[0, 0][0] = Scope[294][11](r4, r2)
	[0, 0][1] = Scope[294][12](r0, r2)
	r7 = r0
	r8 = r1
	ACCU = Scope[294][13](r7, r8, [0, 0])
	r6 = r3["object"]
	r7 = r3
	return r6.call(r7, ...[0, 0])
}
function func_unknown_571823(a0, a1, a2)
{
	r1 = a0["it"]
	r0 = r1["createErrors"]
	ACCU = r0 === false
	if (r0 === false)
	{
		ACCU = Scope[294][3]["_"](<TemplateObjectDescription)
	}
	else
	{
		r2 = a0
		r3 = a1
		r4 = a2
		ACCU = Scope[294][10](r2, r3, r4)
	}
	return ACCU
}
function func_unknown_571417(a0, a1)
{
	r0 = a0["gen"]
	r1 = a0["validateName"]
	r2 = a0["schemaEnv"]
	if (r2["$async"])
	{
		r3 = r0["throw"]
		r7 = a0["ValidationError"]
		r8 = a1
		r5 = Scope[294][3]["_"](<TemplateObjectDescription, r7, r8)
		ACCU = r3(r5)
	}
	else
	{
		r3 = r0[<invalid-map:69737361]
		r5 = Scope[294][3]["_"](<TemplateObjectDescription, r1)
		ACCU = r3(r5, a1)
		r3 = r0["return"]
		ACCU = r3(false)
	}
	return undefined
}
function func_unknown_571203(a0, a1)
{
	r0 = Scope[294]
	Scope[295][2] = a0
	Scope[295][3] = null
	r3 = "err"
	Scope[295][3] = Scope[295][2]["const"](r3, a1)
	r3 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[294][5]["default"]["vErrors"])
	r5 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[294][5]["default"]["vErrors"], Scope[295][3])
	ACCU = Scope[295][2]["if"](r3, func_unknown_571278, r5)
	r3 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[294][5]["default"]["errors"])
	ACCU = Scope[295][2]["code"](r3)
	return undefined
}
function func_unknown_571278()
{
	r3 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[295][3])
	return Scope[295][2][<invalid-map:69737361](Scope[294][5]["default"]["vErrors"], r3)
}
