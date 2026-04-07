function func_unknown_698878(a0, a1)
{
	r0 = Scope[1][1130](a0, a1)
	if (Scope[1][1130](a0, a1))
	r1 = r0["prerelease"]
	ACCU = r1["length"]
		&& (r1["length"])
	{
		ACCU = r0["prerelease"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_698828(a0, a1)
{
	ACCU = Scope[1][1129]
	r1 = a0
	r2 = a1
	r0 = new Scope[1][1129](r1, r2)
	return r0["patch"]
}
function func_unknown_698778(a0, a1)
{
	ACCU = Scope[1][1128]
	r1 = a0
	r2 = a1
	r0 = new Scope[1][1128](r1, r2)
	return r0["minor"]
}
function func_unknown_698728(a0, a1)
{
	ACCU = Scope[1][1127]
	r1 = a0
	r2 = a1
	r0 = new Scope[1][1127](r1, r2)
	return r0["major"]
}
function func_unknown_698343(a0, a1)
{
	r9 = a0
	r0 = Scope[1][1126](r9, null, true)
	r9 = a1
	r1 = Scope[1][1126](r9, null, true)
	r8 = r0["compare"]
	r2 = r8(r1)
	if (r2 === 0)
	{
		return null
	}
	ACCU = r2 > 0
	r3 = r2 > 0
	if (r2 > 0)
	{
		ACCU = r0
	}
	else
	{
		ACCU = r1
	}
	r4 = ACCU
	ACCU = r3
	if (r3)
	{
		ACCU = r1
	}
	else
	{
		ACCU = r0
	}
	r5 = ACCU
	r8 = r4["prerelease"]
	//ToBoolean
	r6 = r8["length"]
	r8 = r5["prerelease"]
	if (r8["length"])
	{
		if (!r6)
		{
			if (!r5["patch"])
			ACCU = r5["minor"]
				&& (!r5["minor"])
			{
				ACCU = "major"
			}
			else
			{
				ACCU = r4["patch"]
				if (r4["patch"])
				{
					ACCU = "patch"
				}
				else
				{
					if (r4["minor"])
					{
						ACCU = "minor"
					}
					else
					{
						ACCU = "major"
					}
				}
			}
			return ACCU
		}
	}
	ACCU = r6
	if (r6)
	{
		ACCU = "pre"
	}
	else
	{
		ACCU = ""
	}
	r7 = ACCU
	r8 = r0["major"]
	ACCU = r8 === r1["major"]
	if (!r8 === r1["major"])
	{
		ACCU = (r7 + "major")
	}
	else
	{
		r8 = r0["minor"]
		ACCU = r8 === r1["minor"]
		if (!r8 === r1["minor"])
		{
			ACCU = (r7 + "minor")
		}
		else
		{
			r8 = r0["patch"]
			if (!r8 === r1["patch"])
			{
				ACCU = (r7 + "patch")
			}
			else
			{
				ACCU = "prerelease"
			}
		}
	}
	return ACCU
}
function func_unknown_698177(a0, a1, a2, a3, a4)
{
	if (typeof(a2) == "string")
	{
		a4 = a3
		a3 = a2
		a2 = undefined
	}
	r0 = <context>
	try
	{
		ACCU = a0 instanceof Scope[1][1125]
		if (a0 instanceof Scope[1][1125])
		{
			ACCU = a0["version"]
		}
		else
		{
			ACCU = a0
		}
		r3 = ACCU
		ACCU = Scope[1][1125]
		r4 = a2
		r2 = new Scope[1][1125](r3, r4)
		r1 = r2["inc"]
		r3 = a1
		r4 = a3
		r5 = a4
		r1 = r1(r3, r4, r5)
		return r1["version"]
	}
	catch {}
	ACCU = null
	return null
}
function func_unknown_698075(a0, a1)
{
	r3 = a0[<invalid-map:6d697274]
	r3 = r3()
	r2 = r3[<invalid-map:6c706572]
	r4 = /^[=v]+/
	r5 = ""
	r2 = r2(r4, r5)
	ACCU = Scope[1][1124](r2, a1)
	r0 = Scope[1][1124](r2, a1)
	if (Scope[1][1124](r2, a1))
	{
		ACCU = r0["version"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_698001(a0, a1)
{
	ACCU = Scope[1][1123](a0, a1)
	r0 = Scope[1][1123](a0, a1)
	if (Scope[1][1123](a0, a1))
	{
		ACCU = r0["version"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_697875(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = r0 instanceof Scope[1][1122]
	if (r0 instanceof Scope[1][1122])
	{
		ACCU = r0
		return r0
	}
	r3 = <context>
	try
	{
		ACCU = Scope[1][1122]
		r5 = r0
		r6 = r1
		ACCU = new Scope[1][1122](r5, r6)
		return new Scope[1][1122](r5, r6)
	}
	catch {}
	r4 = ACCU
	ACCU = null
	r4 = Scope[1]
	if (!r2)
	{
		return null
	}
	throw Scope[217][2]
}
function func_unknown_696414(a0, a1, a2)
{
	r3 = a0
	CASE_1 = r3 === "preminor"
	CASE_2 = r3 === "prepatch"
	CASE_3 = r3 === "prerelease"
	CASE_4 = r3 === "major"
	CASE_5 = r3 === "minor"
	CASE_6 = r3 === "patch"
	CASE_7 = r3 === "pre"
	switch ()
	case a0 === "premajor":
	{
		r3 = this["prerelease"]
		r3["length"] = 0
		this["patch"] = 0
		this["minor"] = 0
		this["major"]++
		this["major"] = this["major"]
		r3 = this["inc"]
		r5 = "pre"
		r4 = this
		r6 = a1
		r7 = a2
		ACCU = r3(r5, r6, r7)
		break
	}
	case CASE_1:
	{
		r3 = this["prerelease"]
		r3["length"] = 0
		this["patch"] = 0
		this["minor"]++
		this["minor"] = this["minor"]
		r3 = this["inc"]
		r5 = "pre"
		r4 = this
		r6 = a1
		r7 = a2
		ACCU = r3(r5, r6, r7)
		break
	}
	case CASE_2:
	{
		r3 = this["prerelease"]
		r3["length"] = 0
		r3 = this["inc"]
		r5 = "patch"
		r4 = this
		r6 = a1
		r7 = a2
		ACCU = r3(r5, r6, r7)
		r3 = this["inc"]
		r5 = "pre"
		r4 = this
		r6 = a1
		r7 = a2
		ACCU = r3(r5, r6, r7)
		break
	}
	case CASE_3:
	{
		r3 = this["prerelease"]
		r3 = r3["length"]
		if (r3 === 0)
		{
			r3 = this["inc"]
			r5 = "patch"
			r4 = this
			r6 = a1
			r7 = a2
			ACCU = r3(r5, r6, r7)
		}
		r3 = this["inc"]
		r5 = "pre"
		r4 = this
		r6 = a1
		r7 = a2
		ACCU = r3(r5, r6, r7)
		break
	}
	case CASE_4:
	{
		r3 = this["minor"]
		ACCU = !(r3 === 0)
		if (!!(r3 === 0))
		{
			r3 = this["patch"]
			ACCU = !(r3 === 0)
			if (!!(r3 === 0))
			{
				r3 = this["prerelease"]
				r3 = r3["length"]
				ACCU = r3 === 0
			}
		}
		if (ACCU)
		{
			r4 = Number(this["major"])
			Number(this["major"])++
			r5 = Number(this["major"])
			this["major"] = Number(this["major"])
			ACCU = r4
		}
		this["minor"] = 0
		this["patch"] = 0
		this["prerelease"] = []
		break
	}
	case CASE_5:
	{
		r3 = this["patch"]
		ACCU = !(r3 === 0)
		if (!!(r3 === 0))
		{
			r3 = this["prerelease"]
			r3 = r3["length"]
			ACCU = r3 === 0
		}
		if (ACCU)
		{
			r4 = Number(this["minor"])
			Number(this["minor"])++
			r5 = Number(this["minor"])
			this["minor"] = Number(this["minor"])
			ACCU = r4
		}
		this["patch"] = 0
		this["prerelease"] = []
		break
	}
	case CASE_6:
	{
		r3 = this["prerelease"]
		r3 = r3["length"]
		if (r3 === 0)
		{
			r4 = Number(this["patch"])
			Number(this["patch"])++
			r5 = Number(this["patch"])
			this["patch"] = Number(this["patch"])
			ACCU = r4
		}
		this["prerelease"] = []
		break
	}
	case CASE_7:
	{
		ACCU = Number(a2)
		if (Number(a2))
		{
			ACCU = 1
		}
		else
		{
			ACCU = 0
		}
		r0 = ACCU
		if (!a1)
		{
			if (a2 === false)
			{
				r4 = "invalid increment argument: identifier is empty"
				ACCU = Error
				throw new Error(r4)
			}
		}
		r3 = this["prerelease"]
		r3 = r3["length"]
		if (r3 === 0)
		{
			[0][0] = r0
			this["prerelease"] = [0]
		}
		else
		{
			r3 = this["prerelease"]
			r2 = r3["length"]
			while (true)
			{
				r2--
				r2 = r2
				if (!r2 >= 0) break
				r3 = this["prerelease"]
				if (!typeof(r3[r2]) == "number") continue
				r3 = this["prerelease"]
				r3[r2]++
				r3[r2] = r3[r2]
				r2 = -2
			}
			if (r2 === -1)
			{
				r5 = this["prerelease"]
				r4 = r5[<invalid-map:6e696f6a]
				r6 = "."
				if (a1 === r4(r6))
				{
					if (a2 === false)
					{
						r4 = "invalid increment argument: identifier already exists"
						ACCU = Error
						throw new Error(r4)
					}
				}
				r4 = this["prerelease"]
				r3 = r4[<invalid-map:68737570]
				ACCU = r3(r0)
			}
		}
		if (a1)
		{
			[0, 0][0] = a1
			[0, 0][1] = r0
			r1 = [0, 0]
			if (a2 === false)
			{
				[0][0] = a1
				r1 = [0]
				ACCU = [0]
			}
			r4 = this["prerelease"]
			r4 = r4[0]
			r3 = Scope[1][1120](r4, a1)
			if (r3 === 0)
			{
				r4 = this["prerelease"]
				r4 = r4[1]
				if (<invalid-map:614e7369(r4))
				{
					this["prerelease"] = r1
					ACCU = r1
				}
			}
			else
			{
				this["prerelease"] = r1
				ACCU = r1
			}
		}
		break
	}
	default:
	{
		r4 = "invalid increment argument:"
		r4 = (r4 + String(a0))
		ACCU = Error
		throw new Error(r4)
	}
	r4 = this["format"]
	this["raw"] = r4()
	r3 = this["build"]
	if (r3["length"])
	{
		r4 = this["raw"]
		r5 = "+"
		r7 = this["build"]
		r6 = r7[<invalid-map:6e696f6a]
		r8 = "."
		ACCU = (r4 + (r5 + String(r6(r8))))
		r5 = (r4 + (r5 + String(r6(r8))))
		this["raw"] = ACCU
		ACCU = r5
	}
	return this
}
function func_unknown_696166(a0)
{
	if (!a0 instanceof Scope[8][2])
	{
		r5 = this["options"]
		ACCU = Scope[8][2]
		r4 = a0
		a0 = new Scope[8][2](r4, r5)
	}
	r0 = 0
	while (true)
	{
		r3 = this["build"]
		r1 = r3[r0]
		r3 = a0["build"]
		r2 = r3[r0]
		r4 = "build compare"
		r5 = r0
		r6 = r1
		r7 = r2
		ACCU = Scope[1][1114](r4, r5, r6, r7)
		if (r1 == undefined)
		{
			if (r2 == undefined)
			{
				return 0
			}
		}
		if (r2 == undefined)
		{
			return 1
		}
		if (r1 == undefined)
		{
			return -1
		}
		if (r1 === r2)
		{
			continue
		}
		return Scope[1][1120](r1, r2)
		ACCU = r0
		r0++
		r0 = r0
		if (!ACCU) break
	}
	return undefined
}
function func_unknown_695722(a0)
{
	if (!a0 instanceof Scope[8][2])
	{
		r5 = this["options"]
		ACCU = Scope[8][2]
		r4 = a0
		a0 = new Scope[8][2](r4, r5)
	}
	r3 = this["prerelease"]
	if (r3["length"])
	{
		r3 = a0["prerelease"]
		if (!r3["length"])
		{
			return -1
		}
	}
	r3 = this["prerelease"]
	if (!r3["length"])
	{
		r3 = a0["prerelease"]
		if (r3["length"])
		{
			return 1
		}
	}
	r3 = this["prerelease"]
	if (!r3["length"])
	{
		r3 = a0["prerelease"]
		if (!r3["length"])
		{
			return 0
		}
	}
	r0 = 0
	while (true)
	{
		r3 = this["prerelease"]
		r1 = r3[r0]
		r3 = a0["prerelease"]
		r2 = r3[r0]
		r4 = "prerelease compare"
		r5 = r0
		r6 = r1
		r7 = r2
		ACCU = Scope[1][1114](r4, r5, r6, r7)
		if (r1 == undefined)
		{
			if (r2 == undefined)
			{
				return 0
			}
		}
		if (r2 == undefined)
		{
			return 1
		}
		if (r1 == undefined)
		{
			return -1
		}
		if (r1 === r2)
		{
			continue
		}
		return Scope[1][1120](r1, r2)
		ACCU = r0
		r0++
		r0 = r0
		if (!ACCU) break
	}
	return undefined
}
function func_unknown_695586(a0)
{
	if (!a0 instanceof Scope[8][2])
	{
		r2 = this["options"]
		ACCU = Scope[8][2]
		r1 = a0
		a0 = new Scope[8][2](r1, r2)
	}
	r1 = this["major"]
	r2 = a0["major"]
	ACCU = Scope[1][1120](r1, r2)
	if (!Scope[1][1120](r1, r2))
	{
		r1 = this["minor"]
		r2 = a0["minor"]
		ACCU = Scope[1][1120](r1, r2)
		if (!Scope[1][1120](r1, r2))
		{
			r1 = this["patch"]
			r2 = a0["patch"]
			ACCU = Scope[1][1120](r1, r2)
		}
	}
	return ACCU
}
function func_unknown_695351(a0)
{
	r1 = "SemVer.compare"
	r2 = this["version"]
	r3 = this["options"]
	r4 = a0
	ACCU = Scope[1][1114](r1, r2, r3, r4)
	if (!a0 instanceof Scope[8][2])
	{
		if (typeof(a0) == "string")
		{
			if (a0 === this["version"])
			{
				return 0
			}
		}
		r2 = this["options"]
		ACCU = Scope[8][2]
		r1 = a0
		a0 = new Scope[8][2](r1, r2)
	}
	r0 = a0["version"]
	ACCU = r0 === this["version"]
	if (r0 === this["version"])
	{
		ACCU = 0
	}
	else
	{
		r0 = this["compareMain"]
		ACCU = r0(a0)
		if (!r0(a0))
		{
			r0 = this["comparePre"]
			ACCU = r0(a0)
		}
	}
	return ACCU
}
function func_unknown_695321()
{
	return this["version"]
}
function func_unknown_695161()
{
	r1 = String(this["major"])
	r1 = (r1 + ".")
	r1 = (r1 + String(this["minor"]))
	r1 = (r1 + ".")
	this["version"] = (r1 + String(this["patch"]))
	r0 = this["prerelease"]
	if (r0["length"])
	{
		r1 = this["version"]
		r2 = "-"
		r4 = this["prerelease"]
		r3 = r4[<invalid-map:6e696f6a]
		r5 = "."
		ACCU = (r1 + (r2 + String(r3(r5))))
		r2 = (r1 + (r2 + String(r3(r5))))
		this["version"] = ACCU
		ACCU = r2
	}
	return this["version"]
}
function func_unknown_694168(a0, a1)
{
	a1 = Scope[1][1119](a1)
	if (a0 instanceof Scope[8][2])
	{
		r1 = a0["loose"]
		//ToBoolean
		if (r1 === a1["loose"])
		{
			r1 = a0["includePrerelease"]
			//ToBoolean
			if (r1 === a1["includePrerelease"])
			{
				return a0
			}
		}
		a0 = a0["version"]
	}
	else
	{
		if (!typeof(a0) == "string")
		{
			r2 = "Invalid version. Must be a string. Got type \""
			r2 = (r2 + typeof(a0))
			r2 = (r2 + "\".")
			ACCU = TypeError
			throw new TypeError(r2)
		}
	}
	r1 = a0["length"]
	if (r1 > Scope[1][1115])
	{
		r2 = "version is longer than"
		r2 = (r2 + String(Scope[1][1115]))
		r2 = (r2 + " characters")
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r2 = "SemVer"
	r3 = a0
	r4 = a1
	ACCU = Scope[1][1114](r2, r3, r4)
	this["options"] = a1
	//ToBoolean
	this["loose"] = a1["loose"]
	//ToBoolean
	this["includePrerelease"] = a1["includePrerelease"]
	r2 = a0[<invalid-map:6d697274]
	r2 = r2()
	r1 = r2[<invalid-map:6374616d]
	ACCU = a1["loose"]
	if (a1["loose"])
	{
		ACCU = Scope[1][1117][Scope[1][1118]["LOOSE"]]
	}
	else
	{
		ACCU = Scope[1][1117][Scope[1][1118]["FULL"]]
	}
	r3 = ACCU
	r0 = r1(r3)
	if (!r1(r3))
	{
		r2 = "Invalid Version:"
		r2 = (r2 + String(a0))
		ACCU = TypeError
		throw new TypeError(r2)
	}
	this["raw"] = a0
	this["major"] = Number(r0[1])
	this["minor"] = Number(r0[2])
	this["patch"] = Number(r0[3])
	r1 = this["major"]
	if (r1 > Scope[1][1116])
	r1 = this["major"]
		|| (r1 < 0)
	{
		r2 = "Invalid major version"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r1 = this["minor"]
	if (r1 > Scope[1][1116])
	r1 = this["minor"]
		|| (r1 < 0)
	{
		r2 = "Invalid minor version"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	r1 = this["patch"]
	if (r1 > Scope[1][1116])
	r1 = this["patch"]
		|| (r1 < 0)
	{
		r2 = "Invalid patch version"
		ACCU = TypeError
		throw new TypeError(r2)
	}
	if (r0[4])
	{
		r4 = r0[4]
		r3 = r4[<invalid-map:696c7073]
		r5 = "."
		r3 = r3(r5)
		r2 = r3[<invalid-map:70616d]
		ACCU = r2(func_unknown_695015)
		r2 = r2(func_unknown_695015)
		this["prerelease"] = ACCU
		ACCU = r2
	}
	else
	{
		r2 = []
		this["prerelease"] = []
		ACCU = r2
	}
	ACCU = r0[5]
	r1 = this
	if (r0[5])
	{
		r3 = r0[5]
		r2 = r3[<invalid-map:696c7073]
		r4 = "."
		ACCU = r2(r4)
	}
	else
	{
		ACCU = []
	}
	r1["build"] = ACCU
	r1 = this["format"]
	ACCU = r1()
	return undefined
}
function func_unknown_695015(a0)
{
	r2 = /^[0-9]+$/
	r1 = r2[<invalid-map:74736574]
	if (r1(a0))
	{
		r0 = Number(a0)
		if (r0 >= 0)
		{
			if (r0 < Scope[1][1116])
			{
				return r0
			}
		}
	}
	return a0
}
function func_unknown_693968(a0, a1)
{
	return Scope[1][1113](a1, a0)
}
function func_unknown_693865(a0, a1)
{
	r0 = Scope[1][1112][<invalid-map:74736574](a0)
	r1 = Scope[1][1112][<invalid-map:74736574](a1)
	if (r0)
	{
		if (r1)
		{
			a0 = Number(a0)
			a1 = Number(a1)
		}
	}
	ACCU = a0 === a1
	if (a0 === a1)
	{
		ACCU = 0
	}
	else
	{
		if (r0)
		ACCU = r1
			&& (!r1)
		{
			ACCU = -1
		}
		else
		{
			if (r1)
				&& (!r0)
			{
				ACCU = 1
			}
			else
			{
				if (a0 < a1)
				{
					ACCU = -1
				}
				else
				{
					ACCU = 1
				}
			}
		}
	}
	return ACCU
}
function func_unknown_693800(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = typeof(a0) == "object"
		if (!typeof(a0) == "object")
		{
			ACCU = Scope[1][1109]
		}
		else
		{
			ACCU = a0
		}
	}
	else
	{
		ACCU = Scope[1][1110]
	}
	return ACCU
}
function func_unknown_690347(a0, a1)
{
	r5 = Scope[1]
	Scope[218][2] = null
	Scope[218][3] = null
	Scope[218][4] = null
	Scope[218][5] = null
	Scope[218][6] = null
	Scope[218][7] = null
	Scope[218][8] = null
	Scope[218][9] = null
	Scope[218][2] = Scope[1][1107]
	r7 = {}
	a0[<invalid-map:6f707865] = {}
	a1 = r7
	r7 = []
	a1["re"] = []
	Scope[218][3] = r7
	r7 = []
	a1["safeRe"] = []
	Scope[218][4] = r7
	r7 = []
	a1["src"] = []
	Scope[218][5] = r7
	r7 = {}
	a1["t"] = {}
	Scope[218][6] = r7
	Scope[218][7] = 0
	r3 = "[a-zA-Z0-9-]"
	["\\d", 0][1] = Scope[1][1106]["MAX_LENGTH"]
	[["\\s", 1], 0, 0][1] = ["\\d", 0]
	[0, 0][0] = r3
	[0, 0][1] = Scope[1][1106]["MAX_SAFE_BUILD_LENGTH"]
	[["\\s", 1], 0, 0][2] = [0, 0]
	Scope[218][8] = [["\\s", 1], 0, 0]
	Scope[218][9] = func_unknown_690561
	r7 = "NUMERICIDENTIFIER"
	r8 = "0|[1-9]\\d*"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "NUMERICIDENTIFIERLOOSE"
	r8 = "\\d+"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "NONNUMERICIDENTIFIER"
	r8 = "\\d*[a-zA-Z-]"
	r8 = (r8 + String(r3))
	r8 = (r8 + "*")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "MAINVERSION"
	r8 = "("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIER"]]))
	r8 = (r8 + ")\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIER"]]))
	r8 = (r8 + ")\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIER"]]))
	r8 = (r8 + ")")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "MAINVERSIONLOOSE"
	r8 = "("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "PRERELEASEIDENTIFIER"
	r8 = "(?:"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIER"]]))
	r8 = (r8 + "|")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NONNUMERICIDENTIFIER"]]))
	r8 = (r8 + ")")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "PRERELEASEIDENTIFIERLOOSE"
	r8 = "(?:"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIERLOOSE"]]))
	r8 = (r8 + "|")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["NONNUMERICIDENTIFIER"]]))
	r8 = (r8 + ")")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "PRERELEASE"
	r8 = "(?:-("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASEIDENTIFIER"]]))
	r8 = (r8 + "(?:\\.")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASEIDENTIFIER"]]))
	r8 = (r8 + ")*))")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "PRERELEASELOOSE"
	r8 = "(?:-?("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASEIDENTIFIERLOOSE"]]))
	r8 = (r8 + "(?:\\.")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASEIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")*))")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "BUILDIDENTIFIER"
	r8 = String(r3)
	r8 = (r8 + "+")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "BUILD"
	r8 = "(?:\\+("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["BUILDIDENTIFIER"]]))
	r8 = (r8 + "(?:\\.")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["BUILDIDENTIFIER"]]))
	r8 = (r8 + ")*))")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "FULLPLAIN"
	r8 = "v?"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["MAINVERSION"]]))
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASE"]]))
	r8 = (r8 + "?")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["BUILD"]]))
	r8 = (r8 + "?")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "FULL"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["FULLPLAIN"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "LOOSEPLAIN"
	r8 = "[v=\\s]*"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["MAINVERSIONLOOSE"]]))
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASELOOSE"]]))
	r8 = (r8 + "?")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["BUILD"]]))
	r8 = (r8 + "?")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "LOOSE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LOOSEPLAIN"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "GTLT"
	r8 = "((?:<|>)?=?)"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "XRANGEIDENTIFIERLOOSE"
	r8 = String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIERLOOSE"]])
	r8 = (r8 + "|x|X|\\*")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "XRANGEIDENTIFIER"
	r8 = String(Scope[218][5][Scope[218][6]["NUMERICIDENTIFIER"]])
	r8 = (r8 + "|x|X|\\*")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "XRANGEPLAIN"
	r8 = "[v=\\s]*("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEIDENTIFIER"]]))
	r8 = (r8 + ")(?:\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEIDENTIFIER"]]))
	r8 = (r8 + ")(?:\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEIDENTIFIER"]]))
	r8 = (r8 + ")(?:")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASE"]]))
	r8 = (r8 + ")?")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["BUILD"]]))
	r8 = (r8 + "?)?)?")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "XRANGEPLAINLOOSE"
	r8 = "[v=\\s]*("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")(?:\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")(?:\\.(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEIDENTIFIERLOOSE"]]))
	r8 = (r8 + ")(?:")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["PRERELEASELOOSE"]]))
	r8 = (r8 + ")?")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["BUILD"]]))
	r8 = (r8 + "?)?)?")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "XRANGE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["GTLT"]]))
	r8 = (r8 + "\\s*")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAIN"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "XRANGELOOSE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["GTLT"]]))
	r8 = (r8 + "\\s*")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAINLOOSE"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "COERCEPLAIN"
	r8 = "(^|[^\\d])(\\d{1,"
	r8 = (r8 + String(Scope[1][1106]["MAX_SAFE_COMPONENT_LENGTH"]))
	r8 = (r8 + "})(?:\\.(\\d{1,")
	r8 = (r8 + String(Scope[1][1106]["MAX_SAFE_COMPONENT_LENGTH"]))
	r8 = (r8 + "}))?(?:\\.(\\d{1,")
	r8 = (r8 + String(Scope[1][1106]["MAX_SAFE_COMPONENT_LENGTH"]))
	r8 = (r8 + "}))?")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "COERCE"
	r8 = String(Scope[218][5][Scope[218][6]["COERCEPLAIN"]])
	r8 = (r8 + "(?:$|[^\\d])")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "COERCEFULL"
	r9 = "(?:"
	r9 = (r9 + String(Scope[218][5][Scope[218][6]["PRERELEASE"]]))
	r9 = (r9 + ")?(?:")
	r9 = (r9 + String(Scope[218][5][Scope[218][6]["BUILD"]]))
	ACCU = func_unknown_690672(r7, (Scope[218][5][Scope[218][6]["COERCEPLAIN"]] + (r9 + ")?(?:$|[^\\d])")))
	r7 = "COERCERTL"
	ACCU = func_unknown_690672(r7, Scope[218][5][Scope[218][6]["COERCE"]], true)
	r7 = "COERCERTLFULL"
	ACCU = func_unknown_690672(r7, Scope[218][5][Scope[218][6]["COERCEFULL"]], true)
	r7 = "LONETILDE"
	r8 = "(?:~>?)"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "TILDETRIM"
	r8 = "(\\s*)"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LONETILDE"]]))
	r8 = (r8 + "\\s+")
	ACCU = func_unknown_690672(r7, r8, true)
	a1["tildeTrimReplace"] = "$1~"
	r7 = "TILDE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LONETILDE"]]))
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAIN"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "TILDELOOSE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LONETILDE"]]))
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAINLOOSE"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "LONECARET"
	r8 = "(?:\\^)"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "CARETTRIM"
	r8 = "(\\s*)"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LONECARET"]]))
	r8 = (r8 + "\\s+")
	ACCU = func_unknown_690672(r7, r8, true)
	a1["caretTrimReplace"] = "$1^"
	r7 = "CARET"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LONECARET"]]))
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAIN"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "CARETLOOSE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LONECARET"]]))
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAINLOOSE"]]))
	r8 = (r8 + "$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "COMPARATORLOOSE"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["GTLT"]]))
	r8 = (r8 + "\\s*(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LOOSEPLAIN"]]))
	r8 = (r8 + ")$|^$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "COMPARATOR"
	r8 = "^"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["GTLT"]]))
	r8 = (r8 + "\\s*(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["FULLPLAIN"]]))
	r8 = (r8 + ")$|^$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "COMPARATORTRIM"
	r8 = "(\\s*)"
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["GTLT"]]))
	r8 = (r8 + "\\s*(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["LOOSEPLAIN"]]))
	r8 = (r8 + "|")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAIN"]]))
	r8 = (r8 + ")")
	ACCU = func_unknown_690672(r7, r8, true)
	a1["comparatorTrimReplace"] = "$1$2$3"
	r7 = "HYPHENRANGE"
	r8 = "^\\s*("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAIN"]]))
	r8 = (r8 + ")\\s+-\\s+(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAIN"]]))
	r8 = (r8 + ")\\s*$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "HYPHENRANGELOOSE"
	r8 = "^\\s*("
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAINLOOSE"]]))
	r8 = (r8 + ")\\s+-\\s+(")
	r8 = (r8 + String(Scope[218][5][Scope[218][6]["XRANGEPLAINLOOSE"]]))
	r8 = (r8 + ")\\s*$")
	ACCU = func_unknown_690672(r7, r8)
	r7 = "STAR"
	r8 = "(<|>)?=?\\s*\\*"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "GTE0"
	r8 = "^\\s*>=\\s*0\\.0\\.0\\s*$"
	ACCU = func_unknown_690672(r7, r8)
	r7 = "GTE0PRE"
	r8 = "^\\s*>=\\s*0\\.0\\.0-0\\s*$"
	ACCU = func_unknown_690672(r7, r8)
	return undefined
}
function func_unknown_690672(a0, a1, a2)
{
	r0 = Scope[218][9](a1)
	r2 = Number(Scope[218][7])
	Number(Scope[218][7])++
	Scope[218][7] = Number(Scope[218][7])
	r1 = r2
	r3 = a0
	r4 = r1
	r5 = a1
	ACCU = Scope[218][2](r3, r4, r5)
	Scope[218][6][a0] = r1
	Scope[218][5][r1] = a1
	ACCU = a2
	r3 = r1
	r5 = a1
	if (a2)
	{
		ACCU = "g"
	}
	else
	{
		ACCU = undefined
	}
	r6 = ACCU
	ACCU = RegExp
	Scope[218][3][r3] = new RegExp(r5, r6)
	ACCU = a2
	r3 = r1
	r5 = r0
	if (a2)
	{
		ACCU = "g"
	}
	else
	{
		ACCU = undefined
	}
	r6 = ACCU
	ACCU = RegExp
	Scope[218][4][r3] = new RegExp(r5, r6)
	return undefined
}
function func_unknown_690561(a0)
{
	r6 = GetIterator(Scope[218][8])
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
			r14 = GetIterator(r0)
			r13 = r14["next"]
			r15 = false
			ACCU = null
			r18 = null
			r19 = <context>
			try
			{
				if (!false)
				r15 = true
				r20 = r13()
				ACCU = r20["done"]
					&& (!r20["done"])
				{
					r20 = r20["value"]
					r15 = false
					ACCU = r20
				}
				else
				{
					r3 = undefined
					if (!r15)
					r15 = true
					r20 = r13()
						&& (!r20["done"])
					{
						r20 = r20["value"]
						r15 = false
						ACCU = r20
					}
					else
					{
						r4 = undefined
						r17 = -1
						r16 = -1
					}
				}
			}
			catch
			{
				r17 = ACCU
				r16 = 0
				r18 = null
			}
			ACCU = r15
			if (!r15)
			{
				r21 = <context>
				try
				{
					if (!r14["return"] == undefined)
					{
						r22 = r14["return"]
						ACCU = r22()
					}
					catch {}
					if (r16 === 0)
					{
						ACCU = r18
						r8 = 0
						r10 = null
						r9 = r17
						break
						r15 = a0[<invalid-map:696c7073]
						r17 = String(r3)
						r17 = (r17 + "*")
						r15 = r15(r17)
						r14 = r15[<invalid-map:6e696f6a]
						r16 = String(r3)
						r16 = (r16 + "{0,")
						r16 = (r16 + String(r4))
						r16 = (r16 + "}")
						r14 = r14(r16)
						r13 = r14[<invalid-map:696c7073]
						r15 = String(r3)
						r15 = (r15 + "+")
						r13 = r13(r15)
						r12 = r13[<invalid-map:6e696f6a]
						r14 = String(r3)
						r14 = (r14 + "{1,")
						r14 = (r14 + String(r4))
						r14 = (r14 + "}")
						a0 = r12(r14)
					}
					r9 = -1
					r8 = -1
				}
			}
		}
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
	return a0
}
function func_unknown_690321()
{
	return undefined
}
function func_unknown_690310()
{
	r1 = ...
	r0 = ...
	return undefined
}
function func_unknown_689063(a0, a1)
{
	r2 = Scope[1]
	Scope[219][2] = null
	Scope[219][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	r3 = Scope[219]
	Scope[220][2] = null
	Scope[220][3] = null
	Scope[220][4] = null
	Scope[220][5] = null
	Scope[220][6] = null
	Scope[220][7] = null
	Scope[220][8] = null
	if (!typeof(Scope[219][2]) == "function")
	{
		r5 = "Expected the first argument to be a function, got `"
		r5 = (r5 + typeof(Scope[219][2]))
		r5 = (r5 + "`")
		ACCU = TypeError
		throw new TypeError(r5)
	}
	ACCU = r0[<invalid-map:74696177]
	r4 = r0
	if (r0[<invalid-map:74696177] == undefined)
	{
		ACCU = 0
	}
	Scope[220][2] = ACCU
	ACCU = r4["maxWait"]
	if (r4["maxWait"] == undefined)
	{
		ACCU = Number[<invalid-map:49534f50]
	}
	Scope[220][3] = ACCU
	ACCU = r4["before"]
	if (r4["before"] == undefined)
	{
		ACCU = false
	}
	Scope[220][4] = ACCU
	ACCU = r4["after"]
	if (r4["after"] == undefined)
	{
		ACCU = true
	}
	Scope[220][5] = ACCU
	if (Scope[220][2] < 0)
		|| (Scope[220][3] < 0)
	{
		r5 = "`wait` and `maxWait` must not be negative."
		ACCU = RangeError
		throw new RangeError(r5)
	}
	if (!Scope[220][4])
	{
		if (!Scope[220][5])
		{
			r5 = "Both `before` and `after` are false, function wouldn't be called."
			ACCU = Error
			throw new Error(r5)
		}
	}
	Scope[220][6] = undefined
	Scope[220][7] = undefined
	Scope[220][8] = undefined
	ACCU = Scope[1][1104](func_unknown_689463, Scope[219][2])
	func_unknown_689463["cancel"] = func_unknown_689772
	return func_unknown_689463
}
function func_unknown_689772()
{
	if (Scope[220][6])
	{
		ACCU = <undefined(Scope[220][6])
		Scope[220][6] = undefined
	}
	if (Scope[220][7])
	{
		ACCU = <undefined(Scope[220][7])
		Scope[220][7] = undefined
	}
	return undefined
}
function func_unknown_689463()
{
	r4 = Scope[220]
	r0 = ...
	Scope[221][2] = null
	Scope[221][2] = r0
	r5 = Scope[221]
	Scope[222][2] = null
	Scope[222][2] = this
	ACCU = Scope[220][4]
	if (Scope[220][4])
	{
		ACCU = !(Scope[220][6])
	}
	r3 = ACCU
	ACCU = <undefined(Scope[220][6])
	Scope[220][6] = <undefined(func_unknown_689485, Scope[220][2])
	if (Scope[220][3] > 0)
	{
		if (!(Scope[220][3] === Number[<invalid-map:49534f50]))
		{
			if (!(Scope[220][7]))
			{
				Scope[220][7] = <undefined(func_unknown_689552, Scope[220][3])
			}
		}
	}
	if (r3)
	{
		r6 = Scope[219][2]["apply"](Scope[222][2], Scope[221][2])
		ACCU = Scope[220][8]
		Scope[220][8] = r6
	}
	return Scope[220][8]
}
function func_unknown_689552()
{
	r0 = undefined
	ACCU = Scope[220][7]
	Scope[220][7] = r0
	if (Scope[220][6])
	{
		ACCU = <undefined(Scope[220][6])
		Scope[220][6] = undefined
	}
	if (Scope[220][5])
	{
		r0 = Scope[219][2]["apply"](Scope[222][2], Scope[221][2])
		ACCU = Scope[220][8]
		Scope[220][8] = r0
	}
	return undefined
}
function func_unknown_689485()
{
	r0 = undefined
	ACCU = Scope[220][6]
	Scope[220][6] = r0
	if (Scope[220][7])
	{
		ACCU = <undefined(Scope[220][7])
		Scope[220][7] = undefined
	}
	if (Scope[220][5])
	{
		r0 = Scope[219][2]["apply"](Scope[222][2], Scope[221][2])
		ACCU = Scope[220][8]
		Scope[220][8] = r0
	}
	return undefined
}
function func_unknown_688665(a0, a1, a2)
{
	ACCU = a2 === ""
	if (a2 === "")
	{
		ACCU = ""
	}
	else
	{
		r5 = "with"
		r6 = a2[<invalid-map:6d697274]
		r5 = (r5 + String(r6()))
		ACCU = (r5 + "()")
	}
	r0 = ACCU
	r9 = a1["toString"]
	r9 = r9()
	r8 = r0
	r1 = Scope[1][1100]["bind"](null, r8, r9)
	r8 = "name"
	r7 = r1
	ACCU = Object["defineProperty"](r7, r8, Scope[1][1102])
	r8 = "toString"
	{"value": <uninitialized_value, "writable": <uninitialized_value, "enumerable": <uninitialized_value, "configurable": <uninitialized_value}["value"] = r1
	{"value": <uninitialized_value, "writable": <uninitialized_value, "enumerable": <uninitialized_value, "configurable": <uninitialized_value}["writable"] = Scope[1][1101]["writable"]
	{"value": <uninitialized_value, "writable": <uninitialized_value, "enumerable": <uninitialized_value, "configurable": <uninitialized_value}["enumerable"] = Scope[1][1101]["enumerable"]
	{"value": <uninitialized_value, "writable": <uninitialized_value, "enumerable": <uninitialized_value, "configurable": <uninitialized_value}["configurable"] = Scope[1][1101]["configurable"]
	r7 = a0
	ACCU = Object["defineProperty"](r7, r8, {"value": <uninitialized_value, "writable": <uninitialized_value, "enumerable": <uninitialized_value, "configurable": <uninitialized_value})
	return undefined
}
function func_unknown_688493(a0, a1)
{
	r0 = "/* Wrapped"
	r0 = (r0 + String(a0))
	r0 = (r0 + "*/\n")
	return (r0 + String(a1))
}
function func_unknown_688391(a0, a1)
{
	r0 = Object["getPrototypeOf"](a1)
	if (!(r0 === Object["getPrototypeOf"](a0)))
	{
		ACCU = Object["setPrototypeOf"](a0, r0)
	}
	return undefined
}
function func_unknown_688227(a0, a1)
{
	ACCU = a0 === undefined
	if (!a0 === undefined)
	{
		ACCU = a0["configurable"]
		if (!a0["configurable"])
		{
			r0 = a0["writable"]
			if (r0 === a1["writable"])
			{
				r0 = a0["enumerable"]
				if (r0 === a1["enumerable"])
				{
					r0 = a0["configurable"]
					if (r0 === a1["configurable"])
					{
						if (!a0["writable"])
						{
							r0 = a0["value"]
							ACCU = r0 === a1["value"]
						}
					}
				}
			}
		}
	}
	return ACCU
}
