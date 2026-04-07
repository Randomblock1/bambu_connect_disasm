function func_unknown_721434(a0)
{
	a0["returnValue"] = Scope[199][2]
	return undefined
}
function func_unknown_721052(a0, a1)
{
	r0 = this[<invalid-map:726f7473]
	r2 = r0
	r3 = a0
	r4 = a1
	ACCU = Scope[1][762](r2, r3, r4)
	this[<invalid-map:726f7473] = r0
	return undefined
}
function func_unknown_721016(a0, a1)
{
	r1 = this[<invalid-map:726f7473]
	r2 = a0
	r3 = a1
	return Scope[1][761](r1, r2, r3)
}
function func_unknown_720886(a0, a1, a2)
{
	r0 = this["_isVersionInRangeFormat"]
	ACCU = r0(a0)
	if (r0(a0))
	{
		if (!a1 === "0.0.0")
		ACCU = Scope[1][1195]["satisfies"](a1, a0)
			&& (Scope[1][1195]["satisfies"](a1, a0))
		{
			ACCU = false
		}
		else
		{
			ACCU = Scope[1][1195]["satisfies"](a2, a0)
		}
	}
	else
	{
		ACCU = Scope[1][1195]["lte"](a0, a1)
		if (!Scope[1][1195]["lte"](a0, a1))
		{
			ACCU = Scope[1][1195]["gt"](a0, a2)
		}
		ACCU = !(ACCU)
	}
	return ACCU
}
function func_unknown_720833(a0)
{
	return Scope[1][1195]["clean"](a0) === null
}
function func_unknown_720662(a0)
{
	if (typeof(a0) == "object")
	r0 = Object["keys"](a0)
	r0 = r0[0]
	ACCU = r0 === Scope[1][1216]
		&& (r0 === Scope[1][1216])
	{
		ACCU = true
	}
	else
	{
		ACCU = typeof(a0) == "string"
		if (!typeof(a0) == "string")
		{
			ACCU = false
		}
		else
		{
			r0 = Scope[1][10](this, Scope[1][1220])
			if (r0["accessPropertiesByDotNotation"])
			{
				r0 = a0[<invalid-map:72617473]
				r2 = String(Scope[1][1216])
				r2 = (r2 + ".")
				ACCU = r0(r2)
				//ToBoolean
			}
			else
			{
				ACCU = false
			}
		}
	}
	return ACCU
}
function func_unknown_720132(a0, a1, a2)
{
	r6 = Scope[1]
	Scope[200][2] = this
	Scope[200][3] = a1
	Scope[200][4] = null
	r10 = "0.0.0"
	Scope[200][4] = Scope[200][2]["_get"](Scope[1][1217], r10)
	r8 = Object["keys"](a0)
	r7 = r8[<invalid-map:746c6966]
	r0 = r7(func_unknown_720198)
	r1 = { ...Scope[200][2][<invalid-map:726f7473] }
	r8 = GetIterator(r0)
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
			r2 = r14
			r4 = r2
			r14 = <context>
			ACCU = r4
			try
			{
				if (a2)
				{
					{"fromVersion": <uninitialized_value, "toVersion": <uninitialized_value, "finalVersion": <uninitialized_value, "versions": <uninitialized_value}["fromVersion"] = Scope[200][4]
					{"fromVersion": <uninitialized_value, "toVersion": <uninitialized_value, "finalVersion": <uninitialized_value, "versions": <uninitialized_value}["toVersion"] = r4
					{"fromVersion": <uninitialized_value, "toVersion": <uninitialized_value, "finalVersion": <uninitialized_value, "versions": <uninitialized_value}["finalVersion"] = Scope[200][3]
					{"fromVersion": <uninitialized_value, "toVersion": <uninitialized_value, "finalVersion": <uninitialized_value, "versions": <uninitialized_value}["versions"] = r0
					ACCU = a2(Scope[200][2], {"fromVersion": <uninitialized_value, "toVersion": <uninitialized_value, "finalVersion": <uninitialized_value, "versions": <uninitialized_value})
					r5 = a0[r4]
					ACCU = a0[r4] == null
					if (!a0[r4] == null)
					{
						ACCU = r5(Scope[200][2])
						ACCU = Scope[200][2]["_set"](Scope[None][1217], r4)
						Scope[200][4] = r4
						ACCU = { ...Scope[200][2][<invalid-map:726f7473] }
						r1 = { ...Scope[200][2][<invalid-map:726f7473] }
						continue
					}
					catch {}
					r15 = ACCU
					ACCU = null
					r15 = Scope[200]
					Scope[200][2][<invalid-map:726f7473] = r1
					r17 = "Something went wrong during the migration! Changes applied to the store until this failed migration will be restored."
					r17 = (r17 + String(Scope[201][2]))
					ACCU = Error
					throw new Error(r17)
				}
				r11 = -1
				r10 = -1
			}
		}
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
	ACCU = Scope[200][2]["_isVersionInRangeFormat"](Scope[200][4])
	if (!Scope[200][2]["_isVersionInRangeFormat"](Scope[200][4]))
	{
		ACCU = !(Scope[1][1195]["eq"](Scope[200][4], Scope[200][3]))
	}
	if (ACCU)
	{
		ACCU = Scope[200][2]["_set"](Scope[1][1217], Scope[200][3])
	}
	return undefined
}
function func_unknown_720198(a0)
{
	r2 = a0
	return Scope[200][2]["_shouldPerformMigration"](r2, Scope[200][4], Scope[200][3])
}
function func_unknown_719819()
{
	r0 = Scope[1]
	Scope[202][2] = this
	ACCU = Scope[202][2]["_ensureDirectory"]()
	if (!Scope[1][38]["existsSync"](Scope[202][2]["path"]))
	{
		r3 = Scope[1][1213]()
		ACCU = Scope[202][2]["_write"](r3)
	}
	if (Scope[1][35]["platform"] === "win32")
	{
		r5 = Scope[1][1105](func_unknown_719950, {<invalid-map:74696177: 100})
		ACCU = Scope[1][38]["watch"](Scope[202][2]["path"], {"persistent": <false}, r5)
	}
	else
	{
		r5 = Scope[1][1105](func_unknown_720058, {<invalid-map:74696177: 5000})
		ACCU = Scope[1][38]["watchFile"](Scope[202][2]["path"], {"persistent": <false}, r5)
	}
	return undefined
}
function func_unknown_720058()
{
	r3 = "change"
	ACCU = <undefined
	r2 = new <undefined(r3)
	ACCU = Scope[202][2]["events"][<undefined](r2)
	return undefined
}
function func_unknown_719950()
{
	r3 = "change"
	ACCU = <undefined
	r2 = new <undefined(r3)
	ACCU = Scope[202][2]["events"][<undefined](r2)
	return undefined
}
function func_unknown_719351(a0)
{
	r4 = this["_serialize"]
	r0 = r4(a0)
	if (Scope[1][10](this, Scope[1][1219]))
	{
		r1 = Scope[1][39]["randomBytes"](16)
		r6 = Scope[1][10](this, Scope[1][1219])
		r7 = r1["toString"]
		r7 = r7()
		r10 = "sha512"
		r2 = Scope[1][39]["pbkdf2Sync"](r6, r7, 10000, 32, r10)
		r7 = r2
		r8 = r1
		r3 = Scope[1][39]["createCipheriv"](Scope[1][1212], r7, r8)
		[0, 0, 0, 0][0] = r1
		r8 = ":"
		[0, 0, 0, 0][1] = Scope[1][1210](r8)
		r7 = r3["update"]
		r9 = Scope[1][1210](r0)
		[0, 0, 0, 0][2] = r7(r9)
		r7 = r3["final"]
		[0, 0, 0, 0][3] = r7()
		r0 = Scope[1][1205]([0, 0, 0, 0])
	}
	ACCU = Scope[1][35]["env"]["SNAP"]
	if (Scope[1][35]["env"]["SNAP"])
	{
		r6 = this["path"]
		r9 = Scope[1][10](this, Scope[1][1220])
		{"mode": <uninitialized_value}["mode"] = r9["configFileMode"]
		r7 = r0
		ACCU = Scope[1][38]["writeFileSync"](r6, r7, {"mode": <uninitialized_value})
	}
	else
	{
		r4 = <context>
		try
		{
			r6 = this["path"]
			r9 = Scope[1][10](this, Scope[1][1220])
			{"mode": <uninitialized_value}["mode"] = r9["configFileMode"]
			r7 = r0
			ACCU = Scope[1][792](r6, r7, {"mode": <uninitialized_value})
		}
		catch
		{
			r5 = ACCU
			ACCU = null
			r5 = Scope[1]
			ACCU = Scope[203][2] == null
			if (Scope[203][2] == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = Scope[203][2]["code"]
			}
			r6 = ACCU
			if (r6 === "EXDEV")
			{
				r8 = this["path"]
				r11 = Scope[1][10](this, Scope[1][1220])
				{"mode": <uninitialized_value}["mode"] = r11["configFileMode"]
				r9 = r0
				ACCU = Scope[1][38]["writeFileSync"](r8, r9, {"mode": <uninitialized_value})
				return undefined
			}
			throw Scope[203][2]
		}
	}
	return undefined
}
function func_unknown_719291()
{
	r4 = this["path"]
	r2 = Scope[1][36]["dirname"](r4)
	ACCU = Scope[1][38]["mkdirSync"](r2, {"recursive": <true})
	return undefined
}
function func_unknown_719057(a0)
{
	if (!Scope[1][10](this, Scope[1][1218]))
	r2 = Scope[1][10](this, Scope[1][1218])
	r1 = r2[<invalid-map:6c6c6163]
		|| (r1(this, a0))
	r1 = Scope[1][10](this, Scope[1][1218])
		|| (!r1["errors"])
	{
		return undefined
	}
	r2 = Scope[1][10](this, Scope[1][1218])
	r2 = r2["errors"]
	r1 = r2[<invalid-map:70616d]
	r0 = r1(func_unknown_719158)
	r2 = "Config schema violation:"
	r3 = r0[<invalid-map:6e696f6a]
	r5 = ";"
	r2 = (r2 + r3(r5))
	ACCU = Error
	throw new Error(r2)
}
function func_unknown_719158(a0)
{
	r0 = a0["instancePath"]
	ACCU = a0["message"]
	r2 = a0
	if (a0["message"] == undefined)
	{
		ACCU = ""
	}
	r1 = ACCU
	r2 = "`"
	r3 = r0[<invalid-map:63696c73]
	r2 = (r2 + String(r3(1)))
	r2 = (r2 + "`")
	return (r2 + String(r1))
}
function func_unknown_718854(a0, a1)
{
	r0 = Scope[1]
	Scope[204][2] = this
	Scope[204][4] = a0
	Scope[204][3] = a1
	Scope[204][5] = null
	Scope[204][6] = null
	Scope[204][5] = Scope[204][4]()
	Scope[204][6] = func_unknown_718878
	r3 = "change"
	ACCU = Scope[204][2]["events"][<undefined](r3, Scope[204][6])
	return func_unknown_718998
}
function func_unknown_718998()
{
	r2 = "change"
	ACCU = Scope[204][2]["events"][<undefined](r2, Scope[204][6])
	return undefined
}
function func_unknown_718878()
{
	r1 = Scope[204][4]()
	if (!Scope[1][37]["isDeepStrictEqual"](r1, Scope[204][5]))
	{
		Scope[204][5] = r1
		r5 = r1
		ACCU = Scope[204][3][<invalid-map:6c6c6163](Scope[204][2], r5, Scope[204][5])
	}
	return undefined
}
function func_unknown_718566(a0)
{
	if (!Scope[1][10](this, Scope[1][1219]))
	{
		ACCU = typeof(a0) == "string"
		if (typeof(a0) == "string")
		{
			ACCU = a0
		}
		else
		{
			ACCU = Scope[1][1207](a0)
		}
		return ACCU
	}
	r5 = <context>
	try
	{
		r6 = a0[<invalid-map:63696c73]
		r0 = r6(0, 16)
		r8 = Scope[1][10](this, Scope[1][1219])
		r9 = r0["toString"]
		r9 = r9()
		r12 = "sha512"
		r1 = Scope[1][39]["pbkdf2Sync"](r8, r9, 10000, 32, r12)
		r9 = r1
		r10 = r0
		r2 = Scope[1][39]["createDecipheriv"](Scope[1][1212], r9, r10)
		r6 = a0[<invalid-map:63696c73]
		r3 = r6(17)
		ACCU = typeof(r6(17)) == "string"
		if (typeof(r6(17)) == "string")
		{
			ACCU = Scope[1][1210](r3)
		}
		else
		{
			ACCU = r3
		}
		r4 = ACCU
		r10 = r2["update"]
		[0, 0][0] = r10(r4)
		r10 = r2["final"]
		[0, 0][1] = r10()
		r7 = Scope[1][1205]([0, 0])
		return Scope[1][1207](r7)
	}
	catch {}
	ACCU = null
	r5 = a0["toString"]
	return r5()
}
function func_unknown_718496()
{
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	r6 = _CreateJSGeneratorObject(<closure>, r7)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r6
	}
	case (1):
	{
		return r6
	}
	case (0):
	{}
	r8 = this[<invalid-map:726f7473]
	r8 = Object[<invalid-map:72746e65](r8)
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
			r15 = GetIterator(r1)
			r14 = r15["next"]
			r16 = false
			ACCU = null
			r19 = null
			r20 = <context>
			try
			{
				if (!false)
				r16 = true
				r21 = r14()
				ACCU = r21["done"]
					&& (!r21["done"])
				{
					r21 = r21["value"]
					r16 = false
					ACCU = r21
				}
				else
				{
					r4 = undefined
					if (!r16)
					r16 = true
					r21 = r14()
						&& (!r21["done"])
					{
						r21 = r21["value"]
						r16 = false
						ACCU = r21
					}
					else
					{
						r5 = undefined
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
			ACCU = r16
			if (!r16)
			{
				r22 = <context>
				try
				{
					if (!r15["return"] == undefined)
					{
						r23 = r15["return"]
						ACCU = r23()
					}
					catch {}
					if (r17 === 0)
					{
						ACCU = r19
						r9 = 0
						r11 = null
						r10 = r18
						break
						[0, 0][0] = r4
						[0, 0][1] = r5
						r13 = _CreateIterResultObject([0, 0], false)
						switch (_GeneratorGetResumeMode(r0))
						default:
						{
							throw r13
						}
						case (1):
						{
							r9 = 1
							r10 = r13
							break
						}
						case (0):
						{}
						ACCU = r13
					}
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
	switch (r9)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r11
		throw r10
	}
	case (1):
	{
		return r10
	}
	return undefined
}
function func_unknown_718370(a0)
{
	r0 = this["_ensureDirectory"]
	ACCU = r0()
	r0 = this["_validate"]
	ACCU = r0(a0)
	r0 = this["_write"]
	ACCU = r0(a0)
	r1 = this["events"]
	r0 = r1[<undefined]
	r3 = "change"
	ACCU = <undefined
	r2 = new <undefined(r3)
	ACCU = r0(r2)
	return undefined
}
function func_unknown_718042()
{
	r3 = <context>
	try
	{
		r6 = this["path"]
		ACCU = Scope[1][10](this, Scope[1][1219])
		if (Scope[1][10](this, Scope[1][1219]))
		{
			ACCU = null
		}
		else
		{
			ACCU = "utf8"
		}
		r7 = ACCU
		r0 = Scope[1][38]["readFileSync"](r6, r7)
		r4 = this["_encryptData"]
		r1 = r4(r0)
		r4 = this["_deserialize"]
		r2 = r4(r1)
		r4 = this["_validate"]
		ACCU = r4(r2)
		r6 = Scope[1][1213]()
		return Object[<invalid-map:69737361](r6, r2)
	}
	catch {}
	r4 = ACCU
	ACCU = null
	r4 = Scope[1]
	ACCU = Scope[205][2] == null
	if (Scope[205][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[205][2]["code"]
	}
	r5 = ACCU
	if (r5 === "ENOENT")
	{
		r5 = this["_ensureDirectory"]
		ACCU = r5()
		return Scope[1][1213]()
	}
	r5 = Scope[1][10](this, Scope[1][1220])
	if (r5["clearInvalidConfig"])
	{
		if (Scope[205][2]["name"] === "SyntaxError")
		{
			return Scope[1][1213]()
		}
	}
	throw Scope[205][2]
}
function func_unknown_717992()
{
	r2 = this[<invalid-map:726f7473]
	r0 = Object["keys"](r2)
	return r0["length"]
}
function func_unknown_717823(a0)
{
	r0 = Scope[1]
	Scope[206][2] = this
	if (!typeof(a0) == "function")
	{
		r2 = "Expected `callback` to be of type `function`, got"
		r2 = (r2 + typeof(a0))
		ACCU = TypeError
		throw new TypeError(r2)
	}
	return Scope[206][2]["_handleChange"](func_unknown_717966, a0)
}
function func_unknown_717966()
{
	return Scope[206][2][<invalid-map:726f7473]
}
function func_unknown_717541(a0, a1)
{
	r0 = Scope[1]
	Scope[207][2] = this
	Scope[207][3] = a0
	if (!typeof(Scope[207][3]) == "string")
	{
		r2 = "Expected `key` to be of type `string`, got"
		r2 = (r2 + typeof(Scope[207][3]))
		ACCU = TypeError
		throw new TypeError(r2)
	}
	if (!typeof(a1) == "function")
	{
		r2 = "Expected `callback` to be of type `function`, got"
		r2 = (r2 + typeof(a1))
		ACCU = TypeError
		throw new TypeError(r2)
	}
	return Scope[207][2]["_handleChange"](func_unknown_717790, a1)
}
function func_unknown_717790()
{
	return Scope[207][2]["get"](Scope[207][3])
}
function func_unknown_717458()
{
	this[<invalid-map:726f7473] = Scope[1][1213]()
	r7 = Scope[1][1221]
	r5 = Scope[1][10](this, Scope[1][1221])
	r5 = Object["keys"](r5)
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
			r10 = this["reset"]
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
	return undefined
}
function func_unknown_717355(a0)
{
	r0 = this[<invalid-map:726f7473]
	r1 = Scope[1][10](this, Scope[1][1220])
	if (r1["accessPropertiesByDotNotation"])
	{
		ACCU = Scope[1][763](r0, a0)
	}
	else
	{
		delete r0[a0]
	}
	this[<invalid-map:726f7473] = r0
	return undefined
}
function func_unknown_717280()
{
	r1 = ...
	r0 = ...
	r6 = GetIterator(r0)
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
			r2 = r12
			r4 = r2
			r13 = Scope[1][10](this, Scope[1][1221])
			r13 = r13[r2]
			if (!Scope[1][1214](r13)) continue
			r12 = this["set"]
			r15 = Scope[1][10](this, Scope[1][1221])
			r15 = r15[r4]
			ACCU = r12(r4, r15)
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
	return undefined
}
function func_unknown_717190(a0)
{
	r0 = Scope[1][10](this, Scope[1][1220])
	ACCU = r0["accessPropertiesByDotNotation"]
	if (r0["accessPropertiesByDotNotation"])
	{
		r1 = this[<invalid-map:726f7473]
		ACCU = Scope[1][764](r1, a0)
	}
	else
	{
		ACCU = a0 in this[<invalid-map:726f7473]
	}
	return ACCU
}
function func_unknown_716615(a0, a1)
{
	r7 = Scope[1]
	Scope[208][2] = this
	Scope[208][3] = null
	if (!typeof(a0) == "string")
	{
		if (!typeof(a0) == "object")
		{
			r9 = "Expected `key` to be of type `string` or `object`, got"
			r9 = (r9 + typeof(a0))
			ACCU = TypeError
			throw new TypeError(r9)
		}
	}
	if (!typeof(a0) == "object")
	{
		if (a1 == undefined)
		{
			r9 = "Use `delete()` to clear values"
			ACCU = TypeError
			throw new TypeError(r9)
		}
	}
	r9 = Scope[208][2]
	if (Scope[208][2]["_containsReservedKey"](a0))
	{
		r9 = "Please don't use the"
		r9 = (r9 + String(Scope[1][1216]))
		r9 = (r9 + " key, as it's used to manage this module internal operations.")
		ACCU = TypeError
		throw new TypeError(r9)
	}
	r8 = Scope[208][2]
	Scope[208][3] = Scope[208][2][<invalid-map:726f7473]
	if (typeof(a0) == "object")
	{
		r2 = a0
		r10 = Object[<invalid-map:72746e65](a0)
		r9 = GetIterator(r10)
		r8 = r9["next"]
		r10 = false
		ACCU = null
		r13 = null
		r14 = <context>
		try
		{
			while (true)
			{
				r10 = true
				r15 = r8()
				if (r15["done"]) break
				r15 = r15["value"]
				r10 = false
				r1 = r15
				r17 = GetIterator(r1)
				r16 = r17["next"]
				r18 = false
				ACCU = null
				r21 = null
				r22 = <context>
				try
				{
					if (!false)
					r18 = true
					r23 = r16()
					ACCU = r23["done"]
						&& (!r23["done"])
					{
						r23 = r23["value"]
						r18 = false
						ACCU = r23
					}
					else
					{
						r5 = undefined
						if (!r18)
						r18 = true
						r23 = r16()
							&& (!r23["done"])
						{
							r23 = r23["value"]
							r18 = false
							ACCU = r23
						}
						else
						{
							r6 = undefined
							r20 = -1
							r19 = -1
						}
					}
				}
				catch
				{
					r20 = ACCU
					r19 = 0
					r21 = null
				}
				ACCU = r18
				if (!r18)
				{
					r24 = <context>
					try
					{
						if (!r17["return"] == undefined)
						{
							r25 = r17["return"]
							ACCU = r25()
						}
						catch {}
						if (!r19 === 0) continue
						ACCU = r21
						r11 = 0
						r13 = null
						r12 = r20
						break
						ACCU = r0(r5, r6)
					}
					r12 = -1
					r11 = -1
				}
			}
		}
		catch
		{
			r12 = ACCU
			r11 = 0
			r13 = null
		}
		if (!r10)
		{
			r15 = <context>
			try
			{
				if (!r9["return"] == undefined)
				{
					r16 = r9["return"]
					ACCU = r16()
				}
				catch {}
			}
		}
		if (r11 === 0)
		{
			ACCU = r13
			throw r12
		}
	}
	else
	{
		ACCU = func_unknown_717012(a0, a1)
	}
	Scope[208][2][<invalid-map:726f7473] = Scope[208][3]
	return undefined
}
function func_unknown_717012(a0, a1)
{
	ACCU = Scope[1][1215](a0, a1)
	r0 = Scope[1][10](Scope[208][2], Scope[1][1220])
	if (r0["accessPropertiesByDotNotation"])
	{
		r2 = a0
		r3 = a1
		ACCU = Scope[1][762](Scope[208][3], r2, r3)
	}
	else
	{
		Scope[208][3][a0] = a1
		ACCU = a1
	}
	return undefined
}
function func_unknown_716499(a0, a1)
{
	r1 = Scope[1][10](this, Scope[1][1220])
	if (r1["accessPropertiesByDotNotation"])
	{
		r1 = this["_get"]
		return r1(a0, a1)
	}
	r0 = this[<invalid-map:726f7473]
	ACCU = a0 in r0
	if (a0 in r0)
	{
		ACCU = r0[a0]
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_714987(a0)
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
	r14 = "path"
	ACCU = Scope[1][7](this, r14)
	r14 = "events"
	ACCU = Scope[1][7](this, r14)
	ACCU = Scope[1][11](this, Scope[1][1218])
	ACCU = Scope[1][11](this, Scope[1][1219])
	ACCU = Scope[1][11](this, Scope[1][1220])
	r15 = {}
	r13 = this
	ACCU = Scope[1][11](r13, Scope[1][1221], r15)
	r14 = "_deserialize"
	r13 = this
	ACCU = Scope[1][7](r13, r14, func_unknown_715102)
	r14 = "_serialize"
	r13 = this
	ACCU = Scope[1][7](r13, r14, func_unknown_715141)
	r14 = r0
	ACCU = _CopyDataProperties({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}, r14)
	if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["cwd"])
	{
		if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["projectName"])
		{
			r13 = "Please specify the `projectName` option."
			ACCU = Error
			throw new Error(r13)
		}
		{"suffix": <uninitialized_value}["suffix"] = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["projectSuffix"]
		r13 = Scope[1][771]({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["projectName"], {"suffix": <uninitialized_value})
		{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["cwd"] = r13["config"]
	}
	r12 = Scope[1][12]
	r13 = this
	ACCU = Scope[1][12](r13, Scope[1][1220], {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438})
	switch ()
	case {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["schema"]:
	{
		ACCU = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["ajvOptions"]
		if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["ajvOptions"] == undefined)
		{
			if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["ajvOptions"])
			{
				break
			}
			ACCU = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["rootSchema"]
		}
		if (!ACCU) break
	}
	case {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["schema"]:
	{
		if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["schema"])
		{
			if (!typeof({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["schema"]) == "object")
			{
				r13 = "The `schema` option must be an object."
				ACCU = TypeError
				throw new TypeError(r13)
			}
		}
		ACCU = _CopyDataProperties({"allErrors": <true, "useDefaults": <true}, {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["ajvOptions"])
		ACCU = Scope[1][1091]["Ajv2020"]
		r6 = new Scope[1][1091]["Ajv2020"]({"allErrors": <true, "useDefaults": <true})
		ACCU = Scope[1][1211](r6)
		r12 = { ...{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["rootSchema"] }
		r12["type"] = "object"
		r12["properties"] = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["schema"]
		r7 = r12
		r15 = r6[<invalid-map:706d6f63]
		r15 = r15(r7)
		r13 = this
		ACCU = Scope[1][12](r13, Scope[1][1218], r15)
		if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["schema"] == undefined)
		{
		}
		r14 = {}
		r14 = Object[<invalid-map:72746e65](r14)
		r13 = GetIterator(r14)
		r12 = r13["next"]
		r14 = false
		ACCU = null
		r17 = null
		r18 = <context>
		try
		{
			while (true)
			{
				r14 = true
				r19 = r12()
				if (r19["done"]) break
				r19 = r19["value"]
				r14 = false
				r1 = r19
				r21 = GetIterator(r1)
				r20 = r21["next"]
				r22 = false
				ACCU = null
				r25 = null
				r26 = <context>
				try
				{
					if (!false)
					r22 = true
					r27 = r20()
					ACCU = r27["done"]
						&& (!r27["done"])
					{
						r27 = r27["value"]
						r22 = false
						ACCU = r27
					}
					else
					{
						r10 = undefined
						if (!r22)
						r22 = true
						r27 = r20()
							&& (!r27["done"])
						{
							r27 = r27["value"]
							r22 = false
							ACCU = r27
						}
						else
						{
							r11 = undefined
							r24 = -1
							r23 = -1
						}
					}
				}
				catch
				{
					r24 = ACCU
					r23 = 0
					r25 = null
				}
				ACCU = r22
				if (!r22)
				{
					r28 = <context>
					try
					{
						if (!r21["return"] == undefined)
						{
							r29 = r21["return"]
							ACCU = r29()
						}
						catch {}
						if (r23 === 0)
						{
							ACCU = r25
							r15 = 0
							r17 = null
							r16 = r24
							break
							if (!!(r11 == null)) continue
							if (!r11["default"]) continue
							r19 = Scope[1][10](this, Scope[1][1221])
							r21 = r11["default"]
							r19[r10] = r11["default"]
							ACCU = r21
						}
						r16 = -1
						r15 = -1
					}
				}
			}
		}
		catch
		{
			r16 = ACCU
			r15 = 0
			r17 = null
		}
		if (!r14)
		{
			r19 = <context>
			try
			{
				if (!r13["return"] == undefined)
				{
					r20 = r13["return"]
					ACCU = r20()
				}
				catch {}
			}
		}
		ACCU = r15 === 0
		if (r15 === 0)
		{
			ACCU = r17
			ACCU = r16
		}
		throw ACCU
	}
	default:
	{}
	if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["defaults"])
	{
		r16 = Scope[1][10](this, Scope[1][1221])
		r15 = { ...r16 }
		r16 = r15
		ACCU = _CopyDataProperties(r16, {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["defaults"])
		r13 = this
		ACCU = Scope[1][12](r13, Scope[1][1221], r15)
	}
	if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["serialize"])
	{
		this["_serialize"] = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["serialize"]
		ACCU = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["serialize"]
	}
	if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["deserialize"])
	{
		this["_deserialize"] = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["deserialize"]
		ACCU = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["deserialize"]
	}
	this["events"] = new <undefined(r0)
	r13 = this
	ACCU = Scope[1][12](r13, Scope[1][1219], {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["encryptionKey"])
	ACCU = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["fileExtension"]
	if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["fileExtension"])
	{
		r12 = "."
		ACCU = (r12 + String({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["fileExtension"]))
	}
	else
	{
		ACCU = ""
	}
	r3 = ACCU
	ACCU = {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["configName"]
	r12 = this
	if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["configName"] == undefined)
	{
		ACCU = "config"
	}
	r16 = String(ACCU)
	r16 = (r16 + String(r3))
	r12["path"] = Scope[1][36]["resolve"]({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["cwd"], r16)
	r4 = this[<invalid-map:726f7473]
	r14 = Scope[1][1213]()
	r16 = r4
	r5 = Object[<invalid-map:69737361](r14, {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["defaults"], r16)
	if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["migrations"])
	{
		if (!{"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["projectVersion"])
		{
			r13 = "Please specify the `projectVersion` option."
			ACCU = Error
			throw new Error(r13)
		}
		r12 = this["_migrate"]
		r13 = this
		ACCU = r12({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["migrations"], {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["projectVersion"], {"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["beforeEachMigration"])
	}
	r12 = this["_validate"]
	ACCU = r12(r5)
	r12 = <context>
	try
	{
		ACCU = Scope[1][40]["deepEqual"](r4, r5)
	}
	catch
	{
		ACCU = null
		this[<invalid-map:726f7473] = r5
	}
	if ({"configName": "config", "fileExtension": "json", "projectSuffix": "nodejs", "clearInvalidConfig": <false, "accessPropertiesByDotNotation": <true, "configFileMode": 438}["watch"])
	{
		r12 = this["_watch"]
		ACCU = r12()
	}
	return undefined
}
function func_unknown_715141(a0)
{
	r3 = undefined
	r4 = "\x09"
	r2 = a0
	return <invalid-map:4e4f534a[<invalid-map:69727473](r2, r3, r4)
}
