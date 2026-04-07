function func_unknown_624237(a0, a1)
{
	r1 = Scope[281]
	Scope[284][2] = this
	Scope[284][3] = null
	r0 = undefined
	if (typeof(a0) == "string")
	{
		r0 = a0
		if (typeof(a1) == "object")
		{
			r4 = "these parameters are deprecated, see docs for addKeyword"
			ACCU = Scope[284][2]["logger"][<invalid-map:6e726177](r4)
			a1["keyword"] = r0
			ACCU = r0
		}
	}
	else
	{
		if (typeof(a0) == "object")
			&& (a1 == undefined)
		{
			a1 = a0
			r0 = a1["keyword"]
			if (Array[<invalid-map:72417369](r0))
			{
				if (!r0["length"])
				{
					r3 = "addKeywords: keyword must be string or non-empty array"
					ACCU = Error
					throw new Error(r3)
				}
			}
		}
		else
		{
			r3 = "invalid addKeywords parameters"
			ACCU = Error
			throw new Error(r3)
		}
	}
	r5 = r0
	r6 = a1
	ACCU = Scope[281][29][<invalid-map:6c6c6163](Scope[284][2], r5, r6)
	if (!a1)
	{
		ACCU = Scope[281][10]["eachItem"](r0, func_unknown_624648)
		return Scope[284][2]
	}
	ACCU = Scope[281][32][<invalid-map:6c6c6163](Scope[284][2], a1)
	r2 = { ...a1 }
	r4 = a1["type"]
	r2["type"] = Scope[281][9]["getJSONTypes"](r4)
	r4 = a1["schemaType"]
	r2["schemaType"] = Scope[281][9]["getJSONTypes"](r4)
	Scope[284][3] = r2
	ACCU = Scope[284][3]["type"]["length"] === 0
	r3 = r0
	if (Scope[284][3]["type"]["length"] === 0)
	{
		ACCU = func_unknown_624819
	}
	else
	{
		ACCU = func_unknown_624839
	}
	r4 = ACCU
	ACCU = Scope[281][10]["eachItem"](r3, r4)
	return Scope[284][2]
}
function func_unknown_624839(a0)
{
	r0 = Scope[284]
	Scope[285][2] = a0
	return Scope[284][3]["type"][<invalid-map:45726f66](func_unknown_624857)
}
function func_unknown_624857(a0)
{
	r5 = a0
	return Scope[281][30][<invalid-map:6c6c6163](Scope[284][2], Scope[285][2], Scope[284][3], r5)
}
function func_unknown_624819(a0)
{
	r3 = a0
	return Scope[281][30][<invalid-map:6c6c6163](Scope[284][2], r3, Scope[284][3])
}
function func_unknown_624648(a0)
{
	return Scope[281][30][<invalid-map:6c6c6163](Scope[284][2], a0)
}
function func_unknown_624175(a0)
{
	r4 = GetIterator(a0)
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
			r10 = this["addKeyword"]
			ACCU = r10(r0)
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
	return this
}
function func_unknown_623550(a0)
{
	if (a0 instanceof RegExp)
	{
		r3 = this["_removeAllSchemas"]
		r5 = this["schemas"]
		ACCU = r3(r5, a0)
		r3 = this["_removeAllSchemas"]
		r5 = this["refs"]
		ACCU = r3(r5, a0)
		return this
	}
	r3 = typeof(a0)
	CASE_1 = r3 === "string"
	CASE_2 = r3 === "object"
	switch ()
	case r3 === "undefined":
	{
		r3 = this["_removeAllSchemas"]
		r5 = this["schemas"]
		ACCU = r3(r5)
		r3 = this["_removeAllSchemas"]
		r5 = this["refs"]
		ACCU = r3(r5)
		r4 = this["_cache"]
		r3 = r4[<invalid-map:61656c63]
		ACCU = r3()
		return this
	}
	case CASE_1:
	{
		r2 = Scope[281][21][<invalid-map:6c6c6163](this, a0)
		if (typeof(Scope[281][21][<invalid-map:6c6c6163](this, a0)) == "object")
		{
			r4 = this["_cache"]
			r3 = r4[<invalid-map:656c6564]
			r5 = r2["schema"]
			ACCU = r3(r5)
		}
		r3 = this["schemas"]
		delete r3[a0]
		r3 = this["refs"]
		delete r3[a0]
		return this
	}
	case CASE_2:
	{
		r0 = a0
		r4 = this["_cache"]
		r3 = r4[<invalid-map:656c6564]
		ACCU = r3(a0)
		r4 = this["opts"]
		r1 = r0[r4["schemaId"]]
		if (r0[r4["schemaId"]])
		{
			r1 = Scope[281][8]["normalizeId"](r1)
			r3 = this["schemas"]
			delete r3[r1]
			r3 = this["refs"]
			delete r3[r1]
		}
		return this
	}
	default:
	{}
	r4 = "ajv.removeSchema: invalid parameter"
	ACCU = Error
	throw new Error(r4)
}
function func_unknown_623292(a0)
{
	r0 = undefined
	while (true)
	{
		r0 = Scope[281][21][<invalid-map:6c6c6163](this, a0)
		if (!typeof(Scope[281][21][<invalid-map:6c6c6163](this, a0)) == "string") break
		a0 = r0
		ACCU = a0
	}
	if (r0 == undefined)
	{
		r3 = this["opts"]
		r1 = r3["schemaId"]
		{"schema": {}, "schemaId": <uninitialized_value}["schemaId"] = r1
		ACCU = Scope[281][6]["SchemaEnv"]
		r2 = new Scope[281][6]["SchemaEnv"]({"schema": {}, "schemaId": <uninitialized_value})
		r5 = this
		r6 = r2
		r7 = a0
		r0 = Scope[281][6]["resolveSchema"][<invalid-map:6c6c6163](r5, r6, r7)
		if (!Scope[281][6]["resolveSchema"][<invalid-map:6c6c6163](r5, r6, r7))
		{
			return undefined
		}
		r3 = this["refs"]
		r3[a0] = r0
	}
	ACCU = r0[<invalid-map:696c6176]
	if (!r0[<invalid-map:696c6176])
	{
		r3 = this["_compileSchemaEnv"]
		ACCU = r3(r0)
	}
	return ACCU
}
function func_unknown_622848(a0, a1)
{
	if (typeof(a0) == "boolean")
	{
		return true
	}
	r0 = undefined
	r0 = a0["$schema"]
	if (!a0["$schema"] == undefined)
	{
		if (!typeof(r0) == "string")
		{
			r4 = "$schema must be a string"
			ACCU = Error
			throw new Error(r4)
		}
	}
	ACCU = r0
	if (!r0)
	{
		r3 = this["opts"]
		ACCU = r3["defaultMeta"]
		if (!r3["defaultMeta"])
		{
			r3 = this["defaultMeta"]
			ACCU = r3()
		}
	}
	r0 = ACCU
	if (!ACCU)
	{
		r4 = this["logger"]
		r3 = r4[<invalid-map:6e726177]
		r5 = "meta-schema not available"
		ACCU = r3(r5)
		this["errors"] = null
		return true
	}
	r3 = this[<invalid-map:696c6176]
	r1 = r3(r0, a0)
	if (!r3(r0, a0))
	{
		if (a1)
		{
			r3 = "schema is invalid:"
			r4 = this["errorsText"]
			r2 = (r3 + r4())
			r3 = this["opts"]
			r3 = r3["validateSchema"]
			if (r3 === <invalid-map:676f6c)
			{
				r4 = this["logger"]
				r3 = r4["error"]
				ACCU = r3(r2)
			}
			else
			{
				ACCU = Error
				throw new Error(r2)
			}
		}
	}
	return r1
}
function func_unknown_622764(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		r3 = this["opts"]
		ACCU = r3["validateSchema"]
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r3 = this["addSchema"]
	r4 = this
	r5 = r0
	r6 = r1
	r8 = r2
	ACCU = r3(r5, r6, true, r8)
	return this
}
function func_unknown_622385(a0, a1, a2, a3)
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
	r10 = Array
	r9 = Array[<invalid-map:72417369]
	if (Array[<invalid-map:72417369](r0))
	{
		r10 = GetIterator(r0)
		r9 = r10["next"]
		r11 = false
		ACCU = null
		r14 = null
		r15 = <context>
		try
		{
			while (true)
			{
				r11 = true
				r16 = r9()
				if (r16["done"]) break
				r16 = r16["value"]
				r11 = false
				r4 = r16
				r8 = r4
				r16 = this["addSchema"]
				r19 = undefined
				r17 = this
				r18 = r4
				r20 = r2
				r21 = r3
				ACCU = r16(r18, r19, r20, r21)
			}
			ACCU = -1
			r13 = -1
			r12 = -1
		}
		catch
		{
			r13 = ACCU
			r12 = 0
			r14 = null
		}
		if (!r11)
		{
			r16 = <context>
			try
			{
				if (!r10["return"] == undefined)
				{
					r17 = r10["return"]
					ACCU = r17()
				}
				catch {}
			}
		}
		if (r12 === 0)
		{
			ACCU = r14
			throw r13
		}
		return this
	}
	r5 = undefined
	if (typeof(r0) == "object")
	{
		r9 = this["opts"]
		r6 = r9["schemaId"]
		r5 = r0[r6]
		if (!r0[r6] == undefined)
		{
			if (!typeof(r5) == "string")
			{
				r10 = "schema"
				r10 = (r10 + String(r6))
				r10 = (r10 + " must be string")
				ACCU = Error
				throw new Error(r10)
			}
		}
	}
	ACCU = r1
	if (!r1)
	{
		ACCU = r5
	}
	r10 = ACCU
	r1 = Scope[281][8]["normalizeId"](r10)
	r9 = this["_checkUnique"]
	ACCU = r9(r1)
	r9 = this["schemas"]
	r11 = this["_addSchema"]
	r12 = this
	r13 = r0
	r14 = r2
	r15 = r1
	r16 = r3
	r9[r1] = r11(r13, r14, r15, r16, true)
	return this
}
function func_unknown_621437(a0, a1)
{
	r0 = Scope[281]
	Scope[286][2] = a1
	Scope[286][3] = null
	Scope[286][4] = func_unknown_621615
	Scope[286][5] = func_unknown_621735
	Scope[286][6] = func_unknown_621810
	Scope[286][7] = func_unknown_621986
	Scope[286][8] = func_unknown_622125
	Scope[286][9] = func_unknown_622256
	r1 = this["opts"]
	if (!typeof(r1["loadSchema"]) == "function")
	{
		r2 = "options.loadSchema should be a function"
		ACCU = Error
		throw new Error(r2)
	}
	r1 = this["opts"]
	Scope[286][3] = r1["loadSchema"]
	r3 = this
	r4 = a0
	return Scope[286][4][<invalid-map:6c6c6163](r3, r4, Scope[286][2])
}
async function func_unknown_622256(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r3 = this["_loading"]
		r1 = r3[a0]
		if (r3[a0])
		{
			r3 = r0
			r4 = r1
			return r4
		}
		ACCU = null
		r5 = null
		r6 = <context>
		try
		{
			r7 = this["_loading"]
			r9 = Scope[286][3](a0)
			r7[a0] = Scope[286][3](a0)
			r7 = r0
			r8 = r9
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			ACCU = r8 === 0
			if (!r8 === 0)
			{
				throw r7
				r3 = 1
				r4 = r7
			}
		}
		catch
		{
			r4 = ACCU
			r3 = 0
			r5 = null
		}
		r7 = this["_loading"]
		delete r7[a0]
		if (r3 === 0)
		{
			ACCU = r5
			throw r4
		}
		r7 = r0
		r8 = r4
		return r8
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
async function func_unknown_622125(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r4 = Scope[286][9][<invalid-map:6c6c6163](this, a0)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r1 = r3
		r3 = this["refs"]
		if (!r3[a0])
		{
			r6 = r1["$schema"]
			r4 = Scope[286][5][<invalid-map:6c6c6163](this, r6)
			r3 = r0
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		r3 = this["refs"]
		if (!r3[a0])
		{
			r3 = this["addSchema"]
			r4 = this
			r5 = r1
			r6 = a0
			ACCU = r3(r5, r6, Scope[286][2])
		}
		r4 = undefined
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_621986(a0)
{
	r0 = a0["missingSchema"]
	r1 = a0["missingRef"]
	r2 = this["refs"]
	if (r2[r0])
	{
		r3 = "AnySchema"
		r3 = (r3 + String(r0))
		r3 = (r3 + " is loaded but")
		r3 = (r3 + String(r1))
		r3 = (r3 + " cannot be resolved")
		ACCU = Error
		throw new Error(r3)
	}
	return undefined
}
async function func_unknown_621810(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = <context>
		try
		{
			r3 = this["_compileSchemaEnv"]
			r4 = r3(a0)
			r3 = r0
			return r4
		}
		catch {}
		r3 = ACCU
		ACCU = null
		r3 = Scope[286]
		if (!Scope[287][2] instanceof Scope[281][4]["default"])
		{
			throw Scope[287][2]
		}
		ACCU = Scope[286][7][<invalid-map:6c6c6163](this, Scope[287][2])
		r5 = Scope[286][8][<invalid-map:6c6c6163](this, Scope[287][2]["missingSchema"])
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = Scope[286][6][<invalid-map:6c6c6163](this, a0)
		r4 = r0
		return r5
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
async function func_unknown_621735(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		if (a0)
		{
			r2 = this["getSchema"]
			if (!(r2(a0)))
			{
				{"$ref": <uninitialized_value}["$ref"] = a0
				r4 = this
				r3 = Scope[286][4][<invalid-map:6c6c6163](r4, {"$ref": <uninitialized_value}, true)
				r2 = r0
				r2 = await r3
				r3 = _GeneratorGetResumeMode(r0)
				if (!r3 === 0)
				{
					throw r2
				}
				ACCU = r2
			}
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
async function func_unknown_621615(a0, a1)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r6 = a0["$schema"]
		r4 = Scope[286][5][<invalid-map:6c6c6163](this, r6)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r3 = this["_addSchema"]
		r1 = r3(a0, a1)
		ACCU = r1[<invalid-map:696c6176]
		if (!r1[<invalid-map:696c6176])
		{
			ACCU = Scope[286][6][<invalid-map:6c6c6163](this, r1)
		}
		r4 = ACCU
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_621345(a0, a1)
{
	r1 = this["_addSchema"]
	r0 = r1(a0, a1)
	ACCU = r0[<invalid-map:696c6176]
	if (!r0[<invalid-map:696c6176])
	{
		r1 = this["_compileSchemaEnv"]
		ACCU = r1(r0)
	}
	return ACCU
}
function func_unknown_621144(a0, a1)
{
	r0 = undefined
	if (typeof(a0) == "string")
	{
		r2 = this["getSchema"]
		r0 = r2(a0)
		if (!r2(a0))
		{
			r3 = "no schema with key or ref \""
			r3 = (r3 + String(a0))
			r3 = (r3 + "\"")
			ACCU = Error
			throw new Error(r3)
		}
	}
	else
	{
		r2 = this[<invalid-map:706d6f63]
		r0 = r2(a0)
	}
	r1 = r0(a1)
	r2 = "$async"
	if (!r2 in r0)
	{
		r3 = r0["errors"]
		this["errors"] = r0["errors"]
		ACCU = r3
	}
	return r1
}
function func_unknown_621035()
{
	r2 = this["opts"]
	r0 = r2["meta"]
	r1 = r2["schemaId"]
	r2 = this["opts"]
	ACCU = typeof(r0) == "object"
	if (typeof(r0) == "object")
	{
		ACCU = r0[r1]
		if (!r0[r1])
		{
			ACCU = r0
		}
	}
	else
	{
		ACCU = undefined
	}
	r3 = ACCU
	r2["defaultMeta"] = ACCU
	return r3
}
function func_unknown_620889()
{
	r4 = this["opts"]
	r0 = r4["$data"]
	r1 = r4["meta"]
	r2 = r4["schemaId"]
	r3 = Scope[281][11]
	if (r2 === "id")
	{
		r3 = { ...Scope[281][11] }
		r3["id"] = r3["$id"]
		delete r3["$id"]
	}
	if (r1)
	{
		if (r0)
		{
			r4 = this["addMetaSchema"]
			r7 = r3[r2]
			r5 = this
			r6 = r3
			ACCU = r4(r6, r7, false)
		}
	}
	return undefined
}
function func_unknown_620839()
{
	r0 = this["addKeyword"]
	r2 = "$async"
	ACCU = r0(r2)
	return undefined
}
function func_unknown_620184(a0)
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
	r0 = ACCU
	this["schemas"] = {}
	this["refs"] = {}
	this["formats"] = {}
	this["_compilations"] = new Set(r0)
	this["_loading"] = {}
	this["_cache"] = new Map(r0)
	r5 = { ...r0 }
	r7 = Scope[281][19](r0)
	r6 = r5
	ACCU = _CopyDataProperties(r6, r7)
	this["opts"] = r6
	r0 = r6
	r4 = this["opts"]
	r4 = r4["code"]
	r1 = r4["es5"]
	r2 = r4["lines"]
	{"scope": {}, "prefixes": <uninitialized_value, "es5": <uninitialized_value, "lines": <uninitialized_value}["prefixes"] = Scope[281][15]
	{"scope": {}, "prefixes": <uninitialized_value, "es5": <uninitialized_value, "lines": <uninitialized_value}["es5"] = r1
	{"scope": {}, "prefixes": <uninitialized_value, "es5": <uninitialized_value, "lines": <uninitialized_value}["lines"] = r2
	ACCU = Scope[281][7]["ValueScope"]
	this["scope"] = new Scope[281][7]["ValueScope"]({"scope": {}, "prefixes": <uninitialized_value, "es5": <uninitialized_value, "lines": <uninitialized_value})
	r6 = r0["logger"]
	this["logger"] = Scope[281][27](r6)
	r3 = r0["validateFormats"]
	r0["validateFormats"] = false
	this["RULES"] = Scope[281][5]["getRules"]()
	r9 = "NOT SUPPORTED"
	r6 = this
	r8 = r0
	ACCU = Scope[281][20][<invalid-map:6c6c6163](r6, Scope[281][16], r8, r9)
	r9 = "DEPRECATED"
	r10 = <invalid-map:6e726177
	r6 = this
	r8 = r0
	ACCU = Scope[281][20][<invalid-map:6c6c6163](r6, Scope[281][17], r8, r9, r10)
	this["_metaOpts"] = Scope[281][25][<invalid-map:6c6c6163](this)
	if (r0["formats"])
	{
		ACCU = Scope[281][23][<invalid-map:6c6c6163](this)
	}
	r4 = this["_addVocabularies"]
	ACCU = r4()
	r4 = this["_addDefaultMetaSchema"]
	ACCU = r4()
	if (r0["keywords"])
	{
		r7 = r0["keywords"]
		ACCU = Scope[281][24][<invalid-map:6c6c6163](this, r7)
	}
	if (typeof(r0["meta"]) == "object")
	{
		r4 = this["addMetaSchema"]
		r6 = r0["meta"]
		ACCU = r4(r6)
	}
	ACCU = Scope[281][22][<invalid-map:6c6c6163](this)
	r0["validateFormats"] = r3
	return undefined
}
function func_unknown_617470(a0, a1)
{
	ACCU = RegExp
	r1 = a0
	r2 = a1
	return new RegExp(r1, r2)
}
function func_unknown_617389()
{
	return Scope[281][3]["CodeGen"]
}
function func_unknown_617308()
{
	return Scope[281][3]["Name"]
}
function func_unknown_617231()
{
	return Scope[281][3]["nil"]
}
function func_unknown_617149()
{
	return Scope[281][3][<invalid-map:69727473]
}
function func_unknown_617067()
{
	return Scope[281][3]["str"]
}
function func_unknown_616993()
{
	return Scope[281][3]["_"]
}
function func_unknown_616903()
{
	return Scope[281][2]["KeywordCxt"]
}
function func_unknown_629029(a0)
{
	[0, 0][0] = a0
	[0, 0][1] = Scope[281][33]
	{"anyOf": <uninitialized_value}["anyOf"] = [0, 0]
	return {"anyOf": <uninitialized_value}
}
function func_unknown_628814(a0)
{
	r0 = a0["metaSchema"]
	if (!(a0["metaSchema"] === undefined))
	{
		if (a0["$data"])
		{
			r1 = this["opts"]
			if (r1["$data"])
			{
				r0 = Scope[281][34](r0)
			}
		}
		r2 = this[<invalid-map:706d6f63]
		ACCU = r2(r0, true)
		r2 = r2(r0, true)
		a0["validateSchema"] = ACCU
		ACCU = r2
	}
	return undefined
}
function func_unknown_628662(a0, a1, a2)
{
	r1 = Scope[281]
	Scope[288][2] = a2
	r3 = a0["rules"]
	r2 = r3[<invalid-map:646e6966]
	r0 = r2(func_unknown_628696)
	if (r0 >= 0)
	{
		r3 = a0["rules"]
		r2 = r3[<invalid-map:696c7073]
		r4 = r0
		r6 = a1
		ACCU = r2(r4, 0, r6)
	}
	else
	{
		r3 = a0["rules"]
		r2 = r3[<invalid-map:68737570]
		ACCU = r2(a1)
		r3 = this["logger"]
		r2 = r3[<invalid-map:6e726177]
		r4 = "rule"
		r4 = (r4 + String(Scope[288][2]))
		r4 = (r4 + " is not defined")
		ACCU = r2(r4)
	}
	return undefined
}
function func_unknown_628696(a0)
{
	r0 = a0["keyword"]
	return r0 === Scope[288][2]
}
function func_unknown_628147(a0, a1, a2)
{
	r5 = Scope[281]
	Scope[289][2] = this
	Scope[289][3] = a2
	ACCU = a1 == null
	if (a1 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1["post"]
	}
	r1 = ACCU
	if (Scope[289][3])
	{
		if (r1)
		{
			r7 = "keyword with \"post\" flag cannot have \"type\""
			ACCU = Error
			throw new Error(r7)
		}
	}
	ACCU = r1
	if (r1)
	{
		ACCU = Scope[289][2]["RULES"]["post"]
	}
	else
	{
		ACCU = Scope[289][2]["RULES"]["rules"][<invalid-map:646e6966](func_unknown_628311)
	}
	r3 = ACCU
	if (!ACCU)
	{
		{"type": <uninitialized_value, "rules": []}["type"] = Scope[289][3]
		ACCU = Scope[289][2]["RULES"]["rules"][<invalid-map:68737570]({"type": <uninitialized_value, "rules": []})
	}
	Scope[289][2]["RULES"]["keywords"][a0] = true
	if (!a1)
	{
		return undefined
	}
	{"keyword": <uninitialized_value, "definition": <uninitialized_value}["keyword"] = a0
	r7 = { ...a1 }
	r9 = a1["type"]
	r7["type"] = Scope[281][9]["getJSONTypes"](r9)
	r9 = a1["schemaType"]
	r7["schemaType"] = Scope[281][9]["getJSONTypes"](r9)
	{"keyword": <uninitialized_value, "definition": <uninitialized_value}["definition"] = r7
	if (a1["before"])
	{
		r11 = a1["before"]
		r9 = r3
		ACCU = Scope[281][31][<invalid-map:6c6c6163](Scope[289][2], r9, {"keyword": <uninitialized_value, "definition": <uninitialized_value}, r11)
	}
	else
	{
		r7 = r3["rules"]
		r6 = r7[<invalid-map:68737570]
		ACCU = r6({"keyword": <uninitialized_value, "definition": <uninitialized_value})
	}
	Scope[289][2]["RULES"][<invalid-map:6c6c61][a0] = {"keyword": <uninitialized_value, "definition": <uninitialized_value}
	r0 = a1["implements"]
	if (!a1["implements"] === null)
	{
		if (!r0 === undefined)
		{
			r6 = r0[<invalid-map:45726f66]
			ACCU = r6(func_unknown_628629)
		}
	}
	return undefined
}
function func_unknown_628629(a0)
{
	return Scope[289][2]["addKeyword"](a0)
}
function func_unknown_628311(a0)
{
	r0 = a0["type"]
	return r0 === Scope[289][3]
}
function func_unknown_627837(a0, a1)
{
	r0 = Scope[281]
	Scope[290][2] = null
	Scope[290][2] = this["RULES"]
	ACCU = Scope[281][10]["eachItem"](a0, func_unknown_627883)
	if (a1)
	{
		if (a1["$data"])
		{
			r1 = "code"
			if (!r1 in a1)
			{
				r1 = <invalid-map:696c6176
				if (!r1 in a1)
				{
					r2 = "$data keyword must have \"code\" or \"validate\" function"
					ACCU = Error
					throw new Error(r2)
				}
			}
		}
	}
	return undefined
}
function func_unknown_627883(a0)
{
	if (Scope[290][2]["keywords"][a0])
	{
		r1 = "Keyword"
		r1 = (r1 + String(a0))
		r1 = (r1 + " is already defined")
		ACCU = Error
		throw new Error(r1)
	}
	if (!Scope[281][28][<invalid-map:74736574](a0))
	{
		r1 = "Keyword"
		r1 = (r1 + String(a0))
		r1 = (r1 + " has invalid name")
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_627637(a0)
{
	if (a0 === false)
	{
		return Scope[281][26]
	}
	if (a0 == undefined)
	{
		return console
	}
	if (a0[<invalid-map:676f6c])
	{
		if (a0[<invalid-map:6e726177])
		{
			if (a0["error"])
			{
				return a0
			}
		}
	}
	r1 = "logger must implement log, warn and error methods"
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_627526()
{
	r5 = this["opts"]
	r0 = { ...r5 }
	r5 = GetIterator(Scope[281][14])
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
			ACCU = r1
			delete r0[r1]
		}
		ACCU = -1
		r8 = -1
		r7 = -1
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
	return r0
}
function func_unknown_627317(a0)
{
	if (Array[<invalid-map:72417369](a0))
	{
		r4 = this["addVocabulary"]
		ACCU = r4(a0)
		return undefined
	}
	r5 = this["logger"]
	r4 = r5[<invalid-map:6e726177]
	r6 = "keywords option as map is deprecated, pass array"
	ACCU = r4(r6)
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
			if (r3["keyword"]) continue
			r3["keyword"] = r2
			ACCU = r2
			r9 = this["addKeyword"]
			ACCU = r9(r3)
			ACCU = GeneratorStep(r8)
		}
	}
	return undefined
}
function func_unknown_627217()
{
	r4 = this["opts"]
	if (!r4["formats"] == undefined)
	{
		r4 = Generator(ToObject(r4["formats"]))
		r8 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r4.next().value == undefined) continue
			r0 = r4.next().value
			r2 = r4.next().value
			r9 = this["opts"]
			r9 = r9["formats"]
			//GetEnumeratedKeyedProperty
			r3 = r0
			if (!r0) continue
			r9 = this["addFormat"]
			ACCU = r9(r2, r3)
			ACCU = GeneratorStep(r8)
		}
	}
	return undefined
}
function func_unknown_627090()
{
	r4 = this["opts"]
	r0 = r4["schemas"]
	if (r4["schemas"])
	{
		r4 = Array[<invalid-map:72417369]
		if (Array[<invalid-map:72417369](r0))
		{
			r4 = this["addSchema"]
			ACCU = r4(r0)
		}
		else
		{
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
					r9 = this["addSchema"]
					//GetEnumeratedKeyedProperty
					r11 = r1
					ACCU = r9(r11, r1)
					ACCU = GeneratorStep(r8)
				}
			}
		}
	}
	return undefined
}
function func_unknown_627016(a0)
{
	a0 = Scope[281][8]["normalizeId"](a0)
	r0 = this["schemas"]
	ACCU = r0[a0]
	if (!r0[a0])
	{
		r0 = this["refs"]
		ACCU = r0[a0]
	}
	return ACCU
}
function func_unknown_626906(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	r2 = a2
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = "error"
	}
	else
	{
		ACCU = a3
	}
	r3 = ACCU
	if (!r0 == undefined)
	{
		r8 = Generator(ToObject(r0))
		r12 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r8.next().value == undefined) continue
			r4 = r8.next().value
			r6 = r8.next().value
			r7 = r8.next().value
			if (!r7 in r1) continue
			r14 = this["logger"]
			r13 = r14[r3]
			r15 = String(r2)
			r15 = (r15 + ": option")
			r15 = (r15 + String(r6))
			r15 = (r15 + ".")
			//GetEnumeratedKeyedProperty
			r15 = (r15 + String(r7))
			ACCU = r13(r15)
			ACCU = GeneratorStep(r12)
		}
	}
	return undefined
}
function func_unknown_618724(a0)
{
	r25 = a0["strict"]
	r0 = a0["code"]
	if (a0["code"] == null)
	ACCU = r0
		|| (r0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["optimize"]
	}
	r26 = ACCU
	if (r26 === true)
	ACCU = r26
		|| (r26 == undefined)
	{
		ACCU = 1
	}
	else
	{
		ACCU = r26
		if (!r26)
		{
			ACCU = 0
		}
	}
	r27 = ACCU
	r1 = a0["code"]
	if (a0["code"] == null)
	ACCU = r1
		|| (r1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r1["regExp"]
	}
	r2 = ACCU
	if (!ACCU == null)
	ACCU = r2
		&& (!r2 == undefined)
	{
		ACCU = r2
	}
	else
	{
		ACCU = Scope[281][13]
	}
	r28 = ACCU
	r3 = a0["uriResolver"]
	if (!a0["uriResolver"] == null)
	ACCU = r3
		&& (!r3 == undefined)
	{
		ACCU = r3
	}
	else
	{
		ACCU = Scope[281][12]["default"]
	}
	r29 = ACCU
	r4 = a0["strictSchema"]
	if (!a0["strictSchema"] == null)
	ACCU = r4
		&& (!r4 == undefined)
	{
		ACCU = r4
	}
	else
	{
		ACCU = r25
	}
	r5 = ACCU
	if (!ACCU == null)
	ACCU = r5
		&& (!r5 == undefined)
	{
		ACCU = r5
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["strictSchema"] = ACCU
	r6 = a0["strictNumbers"]
	if (!a0["strictNumbers"] == null)
	ACCU = r6
		&& (!r6 == undefined)
	{
		ACCU = r6
	}
	else
	{
		ACCU = r25
	}
	r7 = ACCU
	if (!ACCU == null)
	ACCU = r7
		&& (!r7 == undefined)
	{
		ACCU = r7
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["strictNumbers"] = ACCU
	r8 = a0["strictTypes"]
	if (!a0["strictTypes"] == null)
	ACCU = r8
		&& (!r8 == undefined)
	{
		ACCU = r8
	}
	else
	{
		ACCU = r25
	}
	r9 = ACCU
	if (!ACCU == null)
	ACCU = r9
		&& (!r9 == undefined)
	{
		ACCU = r9
	}
	else
	{
		ACCU = <invalid-map:676f6c
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["strictTypes"] = ACCU
	r10 = a0["strictTuples"]
	if (!a0["strictTuples"] == null)
	ACCU = r10
		&& (!r10 == undefined)
	{
		ACCU = r10
	}
	else
	{
		ACCU = r25
	}
	r11 = ACCU
	if (!ACCU == null)
	ACCU = r11
		&& (!r11 == undefined)
	{
		ACCU = r11
	}
	else
	{
		ACCU = <invalid-map:676f6c
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["strictTuples"] = ACCU
	r12 = a0["strictRequired"]
	if (!a0["strictRequired"] == null)
	ACCU = r12
		&& (!r12 == undefined)
	{
		ACCU = r12
	}
	else
	{
		ACCU = r25
	}
	r13 = ACCU
	if (!ACCU == null)
	ACCU = r13
		&& (!r13 == undefined)
	{
		ACCU = r13
	}
	else
	{
		ACCU = false
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["strictRequired"] = ACCU
	ACCU = a0["code"]
	if (a0["code"])
	{
		r32 = a0["code"]
		r31 = { ...r32 }
		r31["optimize"] = r27
		r31["regExp"] = r28
		ACCU = r31
	}
	else
	{
		{"optimize": <uninitialized_value, "regExp": <uninitialized_value}["optimize"] = r27
		{"optimize": <uninitialized_value, "regExp": <uninitialized_value}["regExp"] = r28
		ACCU = {"optimize": <uninitialized_value, "regExp": <uninitialized_value}
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["code"] = ACCU
	r14 = a0["loopRequired"]
	if (!a0["loopRequired"] == null)
	ACCU = r14
		&& (!r14 == undefined)
	{
		ACCU = r14
	}
	else
	{
		ACCU = Scope[281][18]
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["loopRequired"] = ACCU
	r15 = a0["loopEnum"]
	if (!a0["loopEnum"] == null)
	ACCU = r15
		&& (!r15 == undefined)
	{
		ACCU = r15
	}
	else
	{
		ACCU = Scope[281][18]
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["loopEnum"] = ACCU
	r16 = a0["meta"]
	if (!a0["meta"] == null)
	ACCU = r16
		&& (!r16 == undefined)
	{
		ACCU = r16
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["meta"] = ACCU
	r17 = a0["messages"]
	if (!a0["messages"] == null)
	ACCU = r17
		&& (!r17 == undefined)
	{
		ACCU = r17
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["messages"] = ACCU
	r18 = a0["inlineRefs"]
	if (!a0["inlineRefs"] == null)
	ACCU = r18
		&& (!r18 == undefined)
	{
		ACCU = r18
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["inlineRefs"] = ACCU
	r19 = a0["schemaId"]
	if (!a0["schemaId"] == null)
	ACCU = r19
		&& (!r19 == undefined)
	{
		ACCU = r19
	}
	else
	{
		ACCU = "$id"
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["schemaId"] = ACCU
	r20 = a0["addUsedSchema"]
	if (!a0["addUsedSchema"] == null)
	ACCU = r20
		&& (!r20 == undefined)
	{
		ACCU = r20
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["addUsedSchema"] = ACCU
	r21 = a0["validateSchema"]
	if (!a0["validateSchema"] == null)
	ACCU = r21
		&& (!r21 == undefined)
	{
		ACCU = r21
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["validateSchema"] = ACCU
	r22 = a0["validateFormats"]
	if (!a0["validateFormats"] == null)
	ACCU = r22
		&& (!r22 == undefined)
	{
		ACCU = r22
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["validateFormats"] = ACCU
	r23 = a0["unicodeRegExp"]
	if (!a0["unicodeRegExp"] == null)
	ACCU = r23
		&& (!r23 == undefined)
	{
		ACCU = r23
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["unicodeRegExp"] = ACCU
	r24 = a0["int32range"]
	if (!a0["int32range"] == null)
	ACCU = r24
		&& (!r24 == undefined)
	{
		ACCU = r24
	}
	else
	{
		ACCU = true
	}
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["int32range"] = ACCU
	{"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}["uriResolver"] = r29
	return {"strictSchema": <uninitialized_value, "strictNumbers": <uninitialized_value, "strictTypes": <uninitialized_value, "strictTuples": <uninitialized_value, "strictRequired": <uninitialized_value, "code": <uninitialized_value, "loopRequired": <uninitialized_value, "loopEnum": <uninitialized_value, "meta": <uninitialized_value, "messages": <uninitialized_value, "inlineRefs": <uninitialized_value, "schemaId": <uninitialized_value, "addUsedSchema": <uninitialized_value, "validateSchema": <uninitialized_value, "validateFormats": <uninitialized_value, "unicodeRegExp": <uninitialized_value, "int32range": <uninitialized_value, "uriResolver": <uninitialized_value}
}
