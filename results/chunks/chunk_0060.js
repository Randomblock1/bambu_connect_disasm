function func_unknown_681207(a0)
{
	if (Scope[229][16][<invalid-map:74736574](a0))
	{
		return false
	}
	try
	{
		ACCU = RegExp
		ACCU = new RegExp(<context>)
		return true
	}
	catch {}
	ACCU = null
	return false
}
function func_unknown_681166()
{
	return true
}
function func_unknown_681125(a0)
{
	return Number[<invalid-map:6e497369](a0)
}
function func_unknown_681072(a0)
{
	ACCU = Number[<invalid-map:6e497369](a0)
	if (Number[<invalid-map:6e497369](a0))
	{
		ACCU = a0 <= Scope[229][15]
		if (a0 <= Scope[229][15])
		{
			ACCU = a0 >= Scope[229][14]
		}
	}
	return ACCU
}
function func_unknown_681000(a0)
{
	Scope[229][13]["lastIndex"] = 0
	return Scope[229][13][<invalid-map:74736574](a0)
}
function func_unknown_680881(a0)
{
	ACCU = Scope[229][11][<invalid-map:74736574](a0)
	if (Scope[229][11][<invalid-map:74736574](a0))
	{
		ACCU = Scope[229][12][<invalid-map:74736574](a0)
	}
	return ACCU
}
function func_unknown_679600(a0, a1)
{
	if (!a0)
		|| (!a1)
	{
		return undefined
	}
	r5 = a0[<invalid-map:696c7073]
	r5 = r5(Scope[229][10])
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
				r1 = undefined
				r10 = -1
				r9 = -1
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
	r5 = a1[<invalid-map:696c7073]
	r5 = r5(Scope[229][10])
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
			r2 = undefined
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
				r3 = undefined
				r10 = -1
				r9 = -1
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
	r4 = Scope[229][6](r0, r2)
	if (!Scope[229][6](r0, r2) == undefined)
	{
		ACCU = r4
		if (!r4)
		{
			ACCU = Scope[229][9](r1, r3)
		}
		return ACCU
	}
	return undefined
}
function func_unknown_679493(a0, a1)
{
	if (!a0)
		|| (!a1)
	{
		return undefined
	}
	ACCU = Date
	r3 = new Date(r0)
	r2 = r3["valueOf"]
	r0 = r2()
	ACCU = Date
	r3 = new Date(r1)
	r2 = r3["valueOf"]
	r1 = r2()
	if (r0)
	{
		if (r1)
		{
			return (r0 - r1)
		}
	}
	return undefined
}
function func_unknown_679389(a0)
{
	r0 = Scope[229]
	Scope[230][2] = null
	Scope[230][2] = Scope[229][8](a0)
	return func_unknown_679421
}
function func_unknown_679421(a0)
{
	r1 = a0[<invalid-map:696c7073]
	r0 = r1(Scope[229][10])
	r1 = r0["length"]
	ACCU = r1 === 2
	if (r1 === 2)
	{
		r2 = r0[0]
		ACCU = Scope[229][5](r2)
		if (Scope[229][5](r2))
		{
			r2 = r0[1]
			ACCU = Scope[230][2](r2)
		}
	}
	return ACCU
}
function func_unknown_679245(a0, a1)
{
	if (!a0)
		|| (!a1)
	{
		return undefined
	}
	r0 = Scope[229][7]["exec"](a0)
	r1 = Scope[229][7]["exec"](a1)
	if (r0)
	{
		if (r1)
		{
			r2 = r0[1]
			r2 = (r2 + r0[2])
			a0 = (r2 + r0[3])
			r2 = r1[1]
			r2 = (r2 + r1[2])
			a1 = (r2 + r1[3])
			ACCU = a0 > a1
			if (a0 > a1)
			{
				ACCU = 1
			}
			else
			{
				ACCU = a0 < a1
				if (a0 < a1)
				{
					ACCU = -1
				}
				else
				{
					ACCU = 0
				}
			}
			return ACCU
		}
	}
	return undefined
}
function func_unknown_679110(a0, a1)
{
	if (!a0)
		|| (!a1)
	{
		return undefined
	}
	r4 = "2020-01-01T"
	r4 = (r4 + a0)
	ACCU = Date
	r3 = new Date(r4)
	r2 = r3["valueOf"]
	r0 = r2()
	r4 = "2020-01-01T"
	r4 = (r4 + a1)
	ACCU = Date
	r3 = new Date(r4)
	r2 = r3["valueOf"]
	r1 = r2()
	if (r0)
	{
		if (r1)
		{
			return (r0 - r1)
		}
	}
	return undefined
}
function func_unknown_678822(a0)
{
	r0 = Scope[229]
	Scope[231][2] = a0
	return func_unknown_678841
}
function func_unknown_678841(a0)
{
	r0 = Scope[229][7]["exec"](a0)
	if (!Scope[229][7]["exec"](a0))
	{
		return false
	}
	r1 = Number(r0[1])
	r2 = Number(r0[2])
	r3 = Number(r0[3])
	r4 = r0[4]
	r10 = r0[5]
	ACCU = r10 === "-"
	if (r10 === "-")
	{
		ACCU = -1
	}
	else
	{
		ACCU = 1
	}
	r5 = ACCU
	ACCU = r0[6]
	if (!r0[6])
	{
		ACCU = 0
	}
	r6 = Number(ACCU)
	ACCU = r0[7]
	if (!r0[7])
	{
		ACCU = 0
	}
	r7 = Number(ACCU)
	if (r6 > 23)
		|| (r7 > 59)
		|| (Scope[231][2])
		&& (!r4)
	{
		return false
	}
	if (r1 <= 23)
	{
		if (r2 <= 59)
		{
			if (r3 < 60)
			{
				return true
			}
		}
	}
	r8 = (r2 - (r7 * r5))
	r10 = (r1 - (r6 * r5))
	ACCU = r8 < 0
	if (r8 < 0)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r9 = (r10 - ACCU)
	ACCU = r9 === 23
	if (!r9 === 23)
	{
		ACCU = r9 === -1
	}
	if (ACCU)
	{
		ACCU = r8 === 59
		if (!r8 === 59)
		{
			ACCU = r8 === -1
		}
		if (ACCU)
		{
			ACCU = r3 < 61
		}
	}
	return ACCU
}
function func_unknown_678702(a0, a1)
{
	if (a0)
	{
		if (a1)
		{
			ACCU = a0 > a1
			if (a0 > a1)
			{
				ACCU = 1
			}
			else
			{
				ACCU = a0 < a1
				if (a0 < a1)
				{
					ACCU = -1
				}
				else
				{
					ACCU = 0
				}
			}
			return ACCU
		}
	}
	return undefined
}
function func_unknown_678574(a0)
{
	r0 = Scope[229][3]["exec"](a0)
	if (!Scope[229][3]["exec"](a0))
	{
		return false
	}
	r1 = Number(r0[1])
	r2 = Number(r0[2])
	r3 = Number(r0[3])
	ACCU = r2 >= 1
	if (r2 >= 1)
	{
		ACCU = r2 <= 12
		if (r2 <= 12)
		{
			if (r3 >= 1)
			{
				r4 = r3
				if (r2 === 2)
				ACCU = Scope[229][2](r1)
					&& (Scope[229][2](r1))
				{
					ACCU = 29
				}
				else
				{
					ACCU = Scope[229][4][r2]
				}
				ACCU = r4 <= ACCU
			}
		}
	}
	return ACCU
}
function func_unknown_678442(a0)
{
	r0 = (a0 % 4)
	ACCU = r0 === 0
	if (r0 === 0)
	{
		r0 = (a0 % 100)
		ACCU = !(r0 === 0)
		if (!!(r0 === 0))
		{
			r0 = (a0 % 400)
			ACCU = r0 === 0
		}
	}
	return ACCU
}
function func_unknown_673741(a0, a1)
{
	{<invalid-map:696c6176: <uninitialized_value, "compare": <uninitialized_value}[<invalid-map:696c6176] = a0
	{<invalid-map:696c6176: <uninitialized_value, "compare": <uninitialized_value}["compare"] = a1
	return {<invalid-map:696c6176: <uninitialized_value, "compare": <uninitialized_value}
}
function func_unknown_671943(a0, a1)
{
	r2 = Scope[1]
	Scope[232][2] = null
	Scope[232][3] = null
	Scope[232][4] = null
	Scope[232][5] = null
	r6 = "__esModule"
	r5 = a1
	ACCU = Object["defineProperty"](r5, r6, {"value": <true})
	r13 = undefined
	a1["Ajv2020"] = undefined
	a1["KeywordCxt"] = r13
	a1["_"] = r13
	a1["str"] = r13
	a1[<invalid-map:69727473] = r13
	a1["nil"] = r13
	a1["Name"] = r13
	a1["CodeGen"] = r13
	a1["ValidationError"] = r13
	a1["MissingRefError"] = r13
	Scope[232][2] = Scope[1][969]
	Scope[232][3] = Scope[1][1075]
	Scope[232][4] = Scope[1][1081]
	Scope[232][5] = "https://json-schema.org/draft/2020-12/schema"
	r3 = Scope[232]
	r5 = <ClassBoilerplate
	Scope[233][2] = DefineClass(r5, func_unknown_672221, Scope[1][793]["default"], func_unknown_672295, func_unknown_672440, func_unknown_672589)
	Scope[233][3] = func_unknown_672221
	a1["Ajv2020"] = Scope[232]
	a0[<invalid-map:6f707865] = Scope[232]
	r3 = a0[<invalid-map:6f707865]
	r3["Ajv2020"] = Scope[232]
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[232], r6, {"value": <true})
	Scope[232]["default"] = Scope[232]
	Scope[232][6] = Scope[1][794]
	r6 = "KeywordCxt"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_672852
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[232][7] = Scope[1][795]
	r6 = "_"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_672942
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "str"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673016
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = <invalid-map:69727473
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673098
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "nil"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673180
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "Name"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673257
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	r6 = "CodeGen"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673338
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[232][8] = Scope[1][921]
	r6 = "ValidationError"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673439
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[232][9] = Scope[1][922]
	r6 = "MissingRefError"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_673540
	ACCU = Object["defineProperty"](Scope[232], r6, {"enumerable": <true, "get": <uninitialized_value})
	return undefined
}
function func_unknown_673540()
{
	return Scope[232][9]["default"]
}
function func_unknown_673439()
{
	return Scope[232][8]["default"]
}
function func_unknown_673338()
{
	return Scope[232][7]["CodeGen"]
}
function func_unknown_673257()
{
	return Scope[232][7]["Name"]
}
function func_unknown_673180()
{
	return Scope[232][7]["nil"]
}
function func_unknown_673098()
{
	return Scope[232][7][<invalid-map:69727473]
}
function func_unknown_673016()
{
	return Scope[232][7]["str"]
}
function func_unknown_672942()
{
	return Scope[232][7]["_"]
}
function func_unknown_672852()
{
	return Scope[232][6]["KeywordCxt"]
}
function func_unknown_672589()
{
	r0 = this["opts"]
	ACCU = Scope[233][2]["defaultMeta"](this)
	if (!Scope[233][2]["defaultMeta"](this))
	{
		r1 = this["getSchema"]
		ACCU = r1(Scope[232][5])
		if (r1(Scope[232][5]))
		{
			ACCU = Scope[232][5]
		}
		else
		{
			ACCU = undefined
		}
	}
	r1 = ACCU
	r0["defaultMeta"] = ACCU
	return r1
}
function func_unknown_672440()
{
	ACCU = Scope[233][2]["_addDefaultMetaSchema"](this)
	r2 = this["opts"]
	r0 = r2["$data"]
	r1 = r2["meta"]
	if (r2["meta"])
	{
		ACCU = Scope[232][4]["default"][<invalid-map:6c6c6163](this, r0)
		r2 = this["refs"]
		r2["http://json-schema.org/schema"] = Scope[232][5]
		ACCU = Scope[232][5]
	}
	return undefined
}
function func_unknown_672295()
{
	r0 = Scope[233]
	Scope[234][2] = this
	ACCU = Scope[233][2]["_addVocabularies"](Scope[234][2])
	ACCU = Scope[232][2]["default"][<invalid-map:45726f66](func_unknown_672341)
	if (Scope[234][2]["opts"]["discriminator"])
	{
		ACCU = Scope[234][2]["addKeyword"](Scope[232][3]["default"])
	}
	return undefined
}
function func_unknown_672341(a0)
{
	return Scope[234][2]["addVocabulary"](a0)
}
function func_unknown_672221(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r2 = ACCU
	r6 = { ...r2 }
	r6["dynamicRef"] = true
	r6["next"] = true
	r6["unevaluated"] = true
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r7 = r0
	r5 = r9
	if (!r8)
	{
		ACCU = r7
		r5 = new r5(r6)
	}
	ACCU = this
	this = r5
	return this
}
function func_unknown_662473(a0)
{
	r2 = Scope[1]
	Scope[235][2] = a0
	Scope[235][3] = null
	Scope[235][4] = null
	Scope[235][5] = null
	Scope[235][6] = null
	Scope[235][7] = null
	Scope[235][8] = null
	Scope[235][9] = null
	Scope[235][10] = func_unknown_663076
	Scope[235][11] = func_unknown_663263
	Scope[235][12] = func_unknown_663386
	Scope[235][3] = Scope[235][2]["gen"]
	Scope[235][4] = Scope[235][2]["parentSchema"]
	Scope[235][5] = Scope[235][2]["it"]
	Scope[235][6] = Scope[235][4]["oneOf"]
	if (!Scope[235][5]["opts"]["discriminator"])
	{
		r4 = "discriminator: requires discriminator option"
		ACCU = Error
		throw new Error(r4)
	}
	Scope[235][7] = Scope[235][2]["schema"]["propertyName"]
	if (!typeof(Scope[235][7]) == "string")
	{
		r4 = "discriminator: requires propertyName"
		ACCU = Error
		throw new Error(r4)
	}
	if (Scope[235][2]["schema"]["mapping"])
	{
		r4 = "discriminator: mapping is not supported"
		ACCU = Error
		throw new Error(r4)
	}
	if (!Scope[235][6])
	{
		r4 = "discriminator: requires oneOf keyword"
		ACCU = Error
		throw new Error(r4)
	}
	r5 = "valid"
	Scope[235][8] = Scope[235][3]["let"](r5, false)
	r5 = "tag"
	r9 = Scope[1][1076]["getProperty"](Scope[235][7])
	r6 = Scope[1][1076]["_"](<TemplateObjectDescription, Scope[235][2]["data"], r9)
	Scope[235][9] = Scope[235][3]["const"](r5, r6)
	r5 = Scope[1][1076]["_"](<TemplateObjectDescription, Scope[235][9])
	ACCU = Scope[235][3]["if"](r5, func_unknown_662986, func_unknown_662994)
	ACCU = Scope[235][2]["ok"](Scope[235][8])
	return undefined
}
function func_unknown_662994()
{
	{"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value}["discrError"] = Scope[1][1077]["DiscrError"][<invalid-map:676154]
	{"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value}["tag"] = Scope[235][9]
	{"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value}["tagName"] = Scope[235][7]
	return Scope[235][2]["error"](false, {"discrError": <uninitialized_value, "tag": <uninitialized_value, "tagName": <uninitialized_value})
}
function func_unknown_662986()
{
	return Scope[235][10]()
}
function func_unknown_663386()
{
	r9 = Scope[235]
	Scope[236][2] = null
	r3 = func_unknown_664006
	r4 = func_unknown_664070
	Scope[236][3] = func_unknown_664239
	Scope[236][2] = {}
	r1 = func_unknown_664006(Scope[235][4])
	r2 = true
	r5 = 0
	while (true)
	{
		if (!r5 < Scope[None][6]["length"]) break
		r6 = Scope[None][6][r5]
		if (!Scope[None][6][r5] == null)
		{
			if (Scope[None][6][r5]["$ref"])
			{
				if (!Scope[1][1080]["schemaHasRulesButRef"](Scope[None][6][r5], Scope[None][5][<undefined]["RULES"]))
				{
					r6 = Scope[1][1078]["resolveRef"][<invalid-map:6c6c6163](Scope[None][5][<undefined], Scope[None][5]["schemaEnv"]["root"], Scope[None][5]["baseId"], Scope[None][6][r5]["$ref"])
					if (r6 instanceof Scope[1][1078]["SchemaEnv"])
					{
						r6 = r6["schema"]
					}
					if (r6 == undefined)
					{
						ACCU = Scope[1][1079]["default"]
						throw new Scope[1][1079]["default"](Scope[None][5]["opts"]["uriResolver"], Scope[None][5]["baseId"], Scope[None][6][r5]["$ref"])
					}
				}
			}
		}
		ACCU = r6 == null
		if (r6 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r6["properties"]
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
			ACCU = r0[Scope[None][7]]
		}
		r7 = ACCU
		if (!typeof(ACCU) == "object")
		{
			r11 = "discriminator: oneOf subschemas (or referenced schemas) must have \"properties/"
			r11 = (r11 + String(Scope[None][7]))
			r11 = (r11 + "\"")
			ACCU = Error
			throw new Error(r11)
		}
		ACCU = r2
		if (r2)
		{
			ACCU = r1
			if (!r1)
			{
				ACCU = r3(r6)
			}
		}
		r2 = ACCU
		ACCU = r4(r7, r5)
		r5++
		r5 = r5
	}
	if (!r2)
	{
		r11 = "discriminator: \""
		r11 = (r11 + String(Scope[235][7]))
		r11 = (r11 + "\" must be required")
		ACCU = Error
		throw new Error(r11)
	}
	return Scope[236][2]
}
function func_unknown_664239(a0, a1)
{
	if (!typeof(a0) == "string")
		|| (a0 in Scope[236][2])
	{
		r1 = "discriminator: \""
		r1 = (r1 + String(Scope[235][7]))
		r1 = (r1 + "\" values must be unique strings")
		ACCU = Error
		throw new Error(r1)
	}
	Scope[236][2][a0] = a1
	return undefined
}
function func_unknown_664070(a0, a1)
{
	if (a0["const"])
	{
		r4 = a0["const"]
		ACCU = Scope[236][3](r4, a1)
	}
	else
	{
		if (a0["enum"])
		{
			r5 = a0["enum"]
			r4 = GetIterator(r5)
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
					ACCU = Scope[236][3](r0, a1)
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
		else
		{
			r4 = "discriminator: \"properties/"
			r4 = (r4 + String(Scope[235][7]))
			r4 = (r4 + "\" must have \"const\" or \"enum\"")
			ACCU = Error
			throw new Error(r4)
		}
	}
	return undefined
}
