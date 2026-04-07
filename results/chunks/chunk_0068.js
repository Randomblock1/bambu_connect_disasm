function func_unknown_551763(a0)
{
	r1 = this["_newName"]
	r1 = r1(a0)
	ACCU = Scope[324][3]["Name"]
	return new Scope[324][3]["Name"](r1)
}
function func_unknown_551713(a0)
{
	ACCU = a0 instanceof Scope[324][3]["Name"]
	if (a0 instanceof Scope[324][3]["Name"])
	{
		ACCU = a0
	}
	else
	{
		r0 = this["name"]
		ACCU = r0(a0)
	}
	return ACCU
}
function func_unknown_551633(a0)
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
	r0 = r2["prefixes"]
	r1 = r2[<undefined]
	this["_names"] = {}
	this["_prefixes"] = r0
	this["_parent"] = r1
	return undefined
}
function func_unknown_551443(a0)
{
	a0["Started"] = 0
	a0[0] = "Started"
	a0["Completed"] = 1
	a0[1] = "Completed"
	return undefined
}
function func_unknown_551358(a0)
{
	r5 = "CodeGen: \"code\" for"
	r5 = (r5 + String(a0))
	r5 = (r5 + " not defined")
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
	this["value"] = a0["value"]
	return this
}
function func_unknown_548690(a0)
{
	r6 = Scope[1]
	Scope[329][2] = a0
	Scope[329][3] = null
	Scope[329][4] = null
	Scope[329][5] = func_unknown_549687
	Scope[329][6] = null
	Scope[329][7] = func_unknown_549812
	Scope[329][8] = func_unknown_549943
	Scope[329][9] = func_unknown_550047
	Scope[329][10] = func_unknown_550185
	Scope[329][11] = func_unknown_550560
	Scope[329][12] = func_unknown_550714
	r10 = "__esModule"
	ACCU = Object["defineProperty"](Scope[329][2], r10, {"value": <true})
	r21 = undefined
	Scope[329][2]["_CodeOrName"] = undefined
	Scope[329][2]["IDENTIFIER"] = r21
	Scope[329][2]["Name"] = r21
	Scope[329][2]["_Code"] = r21
	Scope[329][2]["nil"] = r21
	Scope[329][2]["_"] = r21
	Scope[329][2]["str"] = r21
	Scope[329][2]["addCodeArg"] = r21
	Scope[329][2]["strConcat"] = r21
	Scope[329][2][<invalid-map:69727473] = r21
	Scope[329][2]["safeStringify"] = r21
	Scope[329][2]["getProperty"] = r21
	Scope[329][2]["getEsmExportName"] = r21
	Scope[329][2]["regexpCode"] = r21
	r8 = <ClassBoilerplate
	ACCU = DefineClass(r8, func_unknown_548907, null)
	Scope[329][2]["_CodeOrName"] = func_unknown_548907
	Scope[329][2]["IDENTIFIER"] = /^[a-z$_][a-z$_0-9]*$/i
	r8 = <ClassBoilerplate
	ACCU = DefineClass(r8, func_unknown_548998, func_unknown_548907, func_unknown_549114, func_unknown_549141, func_unknown_549162)
	Scope[329][3] = func_unknown_548998
	Scope[329][2]["Name"] = Scope[329][3]
	r8 = <ClassBoilerplate
	ACCU = DefineClass(r8, func_unknown_549225, func_unknown_548907, func_unknown_549282, func_unknown_549309, func_unknown_549399, func_unknown_549509)
	Scope[329][4] = func_unknown_549225
	Scope[329][2]["_Code"] = Scope[329][4]
	r9 = ""
	ACCU = Scope[329][4]
	Scope[329][2]["nil"] = new Scope[329][4](r9)
	Scope[329][2]["_"] = Scope[329][5]
	r8 = "+"
	ACCU = Scope[329][4]
	Scope[329][6] = new Scope[329][4](r8)
	Scope[329][2]["str"] = Scope[329][7]
	Scope[329][2]["addCodeArg"] = Scope[329][8]
	Scope[329][2]["strConcat"] = func_unknown_550481
	Scope[329][2][<invalid-map:69727473] = func_unknown_550667
	Scope[329][2]["safeStringify"] = Scope[329][12]
	Scope[329][2]["getProperty"] = func_unknown_550829
	Scope[329][2]["getEsmExportName"] = func_unknown_550932
	Scope[329][2]["regexpCode"] = func_unknown_551117
	return undefined
}
function func_unknown_549509()
{
	r0 = this["_names"]
	if (!this["_names"] == null)
	ACCU = r0
		&& (!r0 == undefined)
	{
		ACCU = r0
	}
	else
	{
		r3 = this["_items"]
		r2 = r3[<invalid-map:75646572]
		r5 = {}
		ACCU = r2(func_unknown_549592, r5)
		r2 = r2(func_unknown_549592, r5)
		this["_names"] = ACCU
		ACCU = r2
	}
	return ACCU
}
function func_unknown_549592(a0, a1)
{
	if (a1 instanceof Scope[329][3])
	{
		r1 = a1["str"]
		ACCU = a0[a1["str"]]
		r0 = a0
		if (!a0[a1["str"]])
		{
			ACCU = 0
		}
		r2 = (ACCU + 1)
		r0[r1] = (ACCU + 1)
		ACCU = r2
	}
	return a0
}
function func_unknown_549399()
{
	r0 = this["_str"]
	if (!this["_str"] == null)
	ACCU = r0
		&& (!r0 == undefined)
	{
		ACCU = r0
	}
	else
	{
		r3 = this["_items"]
		r2 = r3[<invalid-map:75646572]
		r5 = ""
		ACCU = r2(func_unknown_549478, r5)
		r2 = r2(func_unknown_549478, r5)
		this["_str"] = ACCU
		ACCU = r2
	}
	return ACCU
}
function func_unknown_549478(a0, a1)
{
	r0 = String(a0)
	return (r0 + String(a1))
}
function func_unknown_549309()
{
	r1 = this["_items"]
	r1 = r1["length"]
	if (r1 > 1)
	{
		return false
	}
	r1 = this["_items"]
	r0 = r1[0]
	ACCU = r0 === ""
	if (!r0 === "")
	{
		ACCU = r0 === "\"\""
	}
	return ACCU
}
function func_unknown_549282()
{
	return this["str"]
}
function func_unknown_549225(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = r0
	r4 = r7
	if (!r6)
	{
		ACCU = r5
		r4 = new r4(r0)
	}
	ACCU = this
	this = r4
	ACCU = typeof(a0) == "string"
	r3 = this
	if (typeof(a0) == "string")
	{
		[0][0] = a0
		ACCU = [0]
	}
	else
	{
		ACCU = a0
	}
	r3["_items"] = ACCU
	return this
}
function func_unknown_549162()
{
	r1 = ToName(this["str"])
	{}[r1] = 1
	return {}
}
function func_unknown_549141()
{
	return false
}
function func_unknown_549114()
{
	return this["str"]
}
function func_unknown_548998(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = r0
	r4 = r7
	if (!r6)
	{
		ACCU = r5
		r4 = new r4(r0)
	}
	ACCU = this
	this = r4
	if (!Scope[329][2]["IDENTIFIER"][<invalid-map:74736574](a0))
	{
		r4 = "CodeGen: name must be a valid identifier"
		ACCU = Error
		throw new Error(r4)
	}
	this["str"] = a0
	return this
}
function func_unknown_548907()
{
	return undefined
}
function func_unknown_551117(a0)
{
	r1 = a0["toString"]
	r1 = r1()
	ACCU = Scope[329][4]
	return new Scope[329][4](r1)
}
function func_unknown_550932(a0)
{
	if (typeof(a0) == "string")
	{
		if (Scope[329][2]["IDENTIFIER"][<invalid-map:74736574](a0))
		{
			r1 = String(a0)
			ACCU = Scope[329][4]
			return new Scope[329][4](r1)
		}
	}
	r1 = "CodeGen: invalid export name:"
	r1 = (r1 + String(a0))
	r1 = (r1 + ", use explicit $id name mapping")
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_550829(a0)
{
	if (typeof(a0) == "string")
	ACCU = Scope[329][2]["IDENTIFIER"][<invalid-map:74736574](a0)
		&& (Scope[329][2]["IDENTIFIER"][<invalid-map:74736574](a0))
	{
		r1 = "."
		r1 = (r1 + String(a0))
		ACCU = Scope[329][4]
		ACCU = new Scope[329][4](r1)
	}
	else
	{
		ACCU = Scope[329][5](<TemplateObjectDescription, a0)
	}
	return ACCU
}
function func_unknown_550714(a0)
{
	r2 = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	r1 = r2[<invalid-map:6c706572]
	r3 = /\u2028/g
	r4 = "\\u2028"
	r1 = r1(r3, r4)
	r0 = r1[<invalid-map:6c706572]
	r2 = /\u2029/g
	r3 = "\\u2029"
	return r0(r2, r3)
}
function func_unknown_550667(a0)
{
	r1 = Scope[329][12](a0)
	ACCU = Scope[329][4]
	return new Scope[329][4](r1)
}
function func_unknown_550560(a0)
{
	if (typeof(a0) == "number")
		|| (typeof(a0) == "boolean")
	ACCU = a0
		|| (a0 == null)
	{
		ACCU = a0
	}
	else
	{
		ACCU = Array[<invalid-map:72417369](a0)
		if (Array[<invalid-map:72417369](a0))
		{
			r1 = a0[<invalid-map:6e696f6a]
			r3 = ","
			ACCU = r1(r3)
		}
		else
		{
			ACCU = a0
		}
		r1 = ACCU
		ACCU = Scope[329][12](r1)
	}
	return ACCU
}
function func_unknown_550481(a0, a1)
{
	r0 = a1["emptyStr"]
	ACCU = r0()
	if (r0())
	{
		ACCU = a0
	}
	else
	{
		r0 = a0["emptyStr"]
		ACCU = r0()
		if (r0())
		{
			ACCU = a1
		}
		else
		{
			r2 = a0
			r3 = a1
			ACCU = Scope[329][7](<TemplateObjectDescription, r2, r3)
		}
	}
	return ACCU
}
function func_unknown_550185(a0, a1)
{
	if (a1 === "\"\"")
	{
		return a0
	}
	if (a0 === "\"\"")
	{
		return a1
	}
	if (typeof(a0) == "string")
	{
		if (a1 instanceof Scope[329][3])
		r0 = a0[(a0["length"] - 1)]
		ACCU = r0 === "\""
			|| (!r0 === "\"")
		{
			ACCU = undefined
		}
		else
		{
			ACCU = typeof(a1) == "string"
			if (!typeof(a1) == "string")
			{
				r1 = a0[<invalid-map:63696c73]
				r0 = String(r1(0, -1))
				r0 = (r0 + String(a1))
				ACCU = (r0 + "\"")
			}
			else
			{
				r0 = a1[0]
				if (r0 === "\"")
				{
					r0 = a0[<invalid-map:63696c73]
					r0 = r0(0, -1)
					r1 = a1[<invalid-map:63696c73]
					ACCU = (r0 + r1(1))
				}
				else
				{
					ACCU = undefined
				}
			}
		}
		return ACCU
	}
	if (typeof(a1) == "string")
	{
		r0 = a1[0]
		if (r0 === "\"")
		{
			if (!a0 instanceof Scope[329][3])
			{
				r0 = "\""
				r0 = (r0 + String(a0))
				r1 = a1[<invalid-map:63696c73]
				return (r0 + String(r1(1)))
			}
		}
	}
	return undefined
}
function func_unknown_550047(a0)
{
	r0 = 1
	while (true)
	{
		if (!r0 < (a0["length"] - 1)) break
		r2 = a0[r0]
		if (!r2 === Scope[329][6]) continue
		r3 = a0[(r0 - 1)]
		r4 = a0[(r0 + 1)]
		r1 = Scope[329][10](r3, r4)
		if (!Scope[329][10](r3, r4) == undefined)
		{
			r2 = a0[<invalid-map:696c7073]
			r4 = (r0 - 1)
			r3 = a0
			r6 = r1
			ACCU = r2(r4, 3, r6)
			continue
		}
		r3 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		a0[r3] = "+"
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_549943(a0, a1)
{
	if (a1 instanceof Scope[329][4])
	{
		r0 = a0[<invalid-map:68737570]
		r2 = a1["_items"]
		r1 = a0
		ACCU = r0.call(r1, ...r2)
	}
	else
	{
		if (a1 instanceof Scope[329][3])
		{
			r0 = a0[<invalid-map:68737570]
			ACCU = r0(a1)
		}
		else
		{
			r0 = a0[<invalid-map:68737570]
			r2 = Scope[329][11](a1)
			ACCU = r0(r2)
		}
	}
	return undefined
}
function func_unknown_549812(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r8 = a0[0]
	[0][0] = Scope[329][12](r8)
	r4 = 0
	while (true)
	{
		if (!r4 < r1["length"]) break
		r5 = r3[<invalid-map:68737570]
		ACCU = r5(Scope[329][6])
		r7 = r1[r4]
		ACCU = Scope[329][8](r3, r7)
		r5 = r3[<invalid-map:68737570]
		ACCU = r4
		r4++
		r4 = r4
		r9 = r0[ACCU]
		r8 = Scope[329][12](r9)
		ACCU = r5(Scope[329][6], r8)
	}
	ACCU = Scope[329][9]([0])
	ACCU = Scope[329][4]
	return new Scope[329][4]([0])
}
function func_unknown_549687(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	[0][0] = a0[0]
	r4 = 0
	while (true)
	{
		if (!r4 < r1["length"]) break
		r7 = r1[r4]
		ACCU = Scope[329][8](r3, r7)
		r5 = r3[<invalid-map:68737570]
		ACCU = r4
		r4++
		r4 = r4
		r7 = r0[ACCU]
		ACCU = r5(r7)
	}
	ACCU = Scope[329][4]
	return new Scope[329][4]([0])
}
function func_unknown_547308(a0)
{
	r0 = Scope[1][36]["basename"](a0)
	r3 = r0["length"]
	if (r3 <= Scope[1][785])
	{
		return a0
	}
	r4 = /^(\.?)(.*?)((?:\.[^.]+)?(?:\.tmp-\d{10}[a-f0-9]{6})?)$/
	r3 = r4["exec"]
	r1 = r3(r0)
	if (!r3(r0))
	{
		return a0
	}
	r3 = r0["length"]
	r2 = (r3 - Scope[1][785])
	r4 = a0[<invalid-map:63696c73]
	r7 = (-r0["length"])
	r3 = String(r4(0, r7))
	r3 = (r3 + String(r1[1]))
	r5 = r1[2]
	r4 = r5[<invalid-map:63696c73]
	r7 = (-r2)
	r3 = (r3 + String(r4(0, r7)))
	return (r3 + String(r1[3]))
}
function func_unknown_547253()
{
	r3 = Scope[1][791]
	if (!Scope[1][791][<invalid-map:726f7473] == undefined)
	{
		r3 = Generator(ToObject(Scope[1][791][<invalid-map:726f7473]))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r0 = r3.next().value
			r2 = r3.next().value
			ACCU = Scope[1][791]["purgeSync"](r0)
			ACCU = GeneratorStep(r7)
		}
	}
	return undefined
}
function func_unknown_547176(a0)
{
	if (Scope[1][791][<invalid-map:726f7473][a0])
	{
		delete Scope[1][791][<invalid-map:726f7473][a0]
		ACCU = Scope[1][776]["attempt"]["unlinkSync"](a0)
	}
	return undefined
}
function func_unknown_547106(a0)
{
	if (Scope[1][791][<invalid-map:726f7473][a0])
	{
		delete Scope[1][791][<invalid-map:726f7473][a0]
		ACCU = Scope[1][776]["attempt"]["unlink"](a0)
	}
	return undefined
}
function func_unknown_546982(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r3 = Scope[1]
	Scope[330][2] = null
	r6 = r1(r0)
	Scope[330][2] = Scope[1][791]["truncate"](r6)
	ACCU = Scope[330][2] in Scope[1][791][<invalid-map:726f7473]
	if (Scope[330][2] in Scope[1][791][<invalid-map:726f7473])
	{
		r6 = r0
		r7 = r1
		r8 = r2
		ACCU = Scope[1][791]["get"](r6, r7, r8)
	}
	else
	{
		Scope[1][791][<invalid-map:726f7473][Scope[330][2]] = r2
		[0, 0][0] = Scope[330][2]
		[0, 0][1] = func_unknown_547074
		ACCU = [0, 0]
	}
	return ACCU
}
function func_unknown_547074()
{
	delete Scope[1][791][<invalid-map:726f7473][Scope[330][2]]
	return Scope[330][2]
}
function func_unknown_546830(a0)
{
	r3 = "000000"
	r7 = (<invalid-map:6874614d[<invalid-map:646e6172]() * 16777215)
	r5 = <invalid-map:6874614d["floor"](r7)
	r4 = r5["toString"]
	r3 = (r3 + String(r4(16)))
	r2 = r3[<invalid-map:63696c73]
	r0 = r2(-6)
	r2 = ".tmp-"
	r5 = Date[<invalid-map:776f6e]()
	r4 = r5["toString"]
	r4 = r4()
	r3 = r4[<invalid-map:63696c73]
	r2 = (r2 + String(r3(-10)))
	r1 = (r2 + String(r0))
	r2 = String(a0)
	return (r2 + String(r1))
}
function func_unknown_546369()
{
	Scope[331][2] = this
	Scope[331][2]["callbacks"] = new Set(Scope[1])
	Scope[331][2]["exited"] = false
	Scope[331][2]["exit"] = func_unknown_546420
	Scope[331][2]["hook"] = func_unknown_546598
	Scope[331][2][<invalid-map:69676572] = func_unknown_546708
	ACCU = Scope[331][2]["hook"]()
	return undefined
}
function func_unknown_546708(a0)
{
	r0 = Scope[331]
	Scope[332][2] = a0
	ACCU = Scope[331][2]["callbacks"]["add"](Scope[332][2])
	return func_unknown_546734
}
function func_unknown_546734()
{
	ACCU = Scope[331][2]["callbacks"][<invalid-map:656c6564](Scope[332][2])
	return undefined
}
function func_unknown_546598()
{
	r4 = "exit"
	r5 = func_unknown_546618
	ACCU = Scope[1][35]["once"](r4, func_unknown_546618)
	r3 = GetIterator(Scope[1][790])
	r2 = r3["next"]
	r4 = false
	ACCU = null
	r7 = null
	r8 = <context>
	try
	{
		while (true)
		{
			r4 = true
			r9 = r2()
			if (r9["done"]) break
			r9 = r9["value"]
			r4 = false
			r0 = r9
			r9 = Scope[331]
			Scope[333][2] = null
			Scope[333][2] = r0
			try
			{
				ACCU = Scope[1][35]["once"](Scope[333][2], func_unknown_546667)
				continue
			}
			catch {}
			ACCU = null
			ACCU = <context>
			ACCU = Scope[331]
		}
		ACCU = -1
		r6 = -1
		r5 = -1
	}
	catch
	{
		r6 = ACCU
		r5 = 0
		r7 = null
	}
	if (!r4)
	{
		r10 = <context>
		try
		{
			if (!r3["return"] == undefined)
			{
				r11 = r3["return"]
				ACCU = r11()
			}
			catch {}
		}
	}
	if (r5 === 0)
	{
		ACCU = r7
		throw r6
	}
	return undefined
}
function func_unknown_546667()
{
	return Scope[331][2]["exit"](Scope[333][2])
}
function func_unknown_546618()
{
	return Scope[331][2]["exit"]()
}
function func_unknown_546420(a0)
{
	r3 = Scope[331][2]
	if (!Scope[331][2]["exited"])
	{
		Scope[331][2]["exited"] = true
		r4 = GetIterator(Scope[331][2]["callbacks"])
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
				ACCU = r10()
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
		if (a0)
		{
			if (Scope[1][789])
				&& (!a0 === "SIGINT")
				&& (!a0 === "SIGTERM")
				&& (!a0 === "SIGKILL")
			{
				r6 = "SIGTERM"
				ACCU = Scope[1][35]["kill"](Scope[1][35]["pid"], r6)
			}
			else
			{
				ACCU = Scope[1][35]["kill"](Scope[1][35]["pid"], a0)
			}
		}
	}
	return undefined
}
function func_unknown_546075(a0)
{
	return a0 === undefined
}
function func_unknown_546050(a0)
{
	return typeof(a0) == "string"
}
function func_unknown_546013(a0)
{
	ACCU = a0 instanceof Error
	if (a0 instanceof Error)
	{
		r0 = "code"
		ACCU = r0 in a0
	}
	return ACCU
}
function func_unknown_544260(a0, a1)
{
	r0 = Scope[1]
	Scope[334][3] = a0
	Scope[334][2] = a1
	return func_unknown_544275
}
function func_unknown_544275(a0)
{
	r0 = Scope[334]
	Scope[335][2] = a0
	return func_unknown_544296
}
function func_unknown_544296()
{
	r1 = ...
	r0 = r1
	ACCU = r1
	r3 = <context>
	try
	{
		r6 = undefined
		ACCU = Scope[334][3]["apply"](r6, r0)
		return Scope[334][3]["apply"](r6, r0)
	}
	catch {}
	r4 = ACCU
	ACCU = null
	r4 = Scope[335]
	r5 = Date[<invalid-map:776f6e]()
	if (r5 > Scope[335][2])
	{
		throw Scope[336][2]
	}
	if (Scope[334][2](Scope[336][2]))
	{
		r7 = undefined
		return <closure>["apply"](r7, r0)
	}
	throw Scope[336][2]
}
function func_unknown_543968(a0, a1)
{
	r0 = Scope[1]
	Scope[337][3] = a0
	Scope[337][2] = a1
	return func_unknown_543983
}
function func_unknown_543983(a0)
{
	r0 = Scope[337]
	Scope[338][2] = a0
	return func_unknown_544004
}
function func_unknown_544004()
{
	r1 = Scope[338]
	r0 = ...
	Scope[339][3] = <closure>
	Scope[339][2] = null
	Scope[339][2] = r0
	r3 = Scope[1][775]["schedule"]()
	r2 = r3["then"]
	return r2(func_unknown_544037)
}
function func_unknown_544037(a0)
{
	r2 = Scope[339]
	Scope[340][2] = a0
	r6 = undefined
	r4 = Scope[337][3]["apply"](r6, Scope[339][2])
	r3 = r4["then"]
	return r3(func_unknown_544049, func_unknown_544062)
}
function func_unknown_544062(a0)
{
	ACCU = Scope[340][2]()
	r0 = Date[<invalid-map:776f6e]()
	if (r0 >= Scope[338][2])
	{
		throw a0
	}
	if (Scope[337][2](a0))
	{
		r0 = Scope[340]
		Scope[341][2] = null
		r3 = (<invalid-map:6874614d[<invalid-map:646e6172]() * 100)
		Scope[341][2] = <invalid-map:6874614d[<invalid-map:6e756f72](r3)
		ACCU = Promise
		r2 = new Promise(func_unknown_544161)
		r1 = r2["then"]
		return r1(func_unknown_544186)
	}
	throw a0
}
function func_unknown_544186()
{
	r2 = undefined
	return Scope[339][3]["apply"](r2, Scope[339][2])
}
function func_unknown_544161(a0)
{
	return <undefined(a0, Scope[341][2])
}
function func_unknown_544049(a0)
{
	ACCU = Scope[340][2]()
	return a0
}
function func_unknown_543167()
{
	Scope[342][2] = this
	Scope[342][2]["interval"] = 25
	Scope[342][2]["intervalId"] = undefined
	Scope[342][2]["limit"] = Scope[1][773]
	Scope[342][2]["queueActive"] = new Set(Scope[1])
	Scope[342][2]["queueWaiting"] = new Set(Scope[1])
	Scope[342][2]["init"] = func_unknown_543285
	Scope[342][2]["reset"] = func_unknown_543374
	Scope[342][2]["add"] = func_unknown_543462
	Scope[342][2]["remove"] = func_unknown_543563
	Scope[342][2]["schedule"] = func_unknown_543637
	Scope[342][2]["tick"] = func_unknown_543719
	return undefined
}
function func_unknown_543719()
{
	r3 = Scope[342][2]["queueActive"]["size"]
	r4 = Scope[342][2]
	if (!Scope[342][2]["queueActive"]["size"] >= Scope[342][2]["limit"])
	{
		if (!Scope[342][2]["queueWaiting"]["size"])
		{
			r4 = Scope[342][2]
			return Scope[342][2]["reset"]()
		}
		r4 = GetIterator(Scope[342][2]["queueWaiting"])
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
				if (Scope[342][2]["queueActive"]["size"] >= Scope[342][2]["limit"])
				{
					break
					ACCU = Scope[342][2]["queueWaiting"][<invalid-map:656c6564](r2)
					ACCU = Scope[342][2]["queueActive"]["add"](r2)
					ACCU = r2()
				}
				ACCU = -1
				r7 = -1
				r6 = -1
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
	}
	return undefined
}
function func_unknown_543637()
{
	ACCU = Promise
	return new Promise(func_unknown_543653)
}
function func_unknown_543653(a0)
{
	r0 = Scope[342]
	Scope[343][2] = a0
	Scope[343][3] = null
	Scope[343][4] = null
	Scope[343][3] = func_unknown_543665
	Scope[343][4] = func_unknown_543686
	ACCU = Scope[342][2]["add"](Scope[343][4])
	return undefined
}
function func_unknown_543686()
{
	return Scope[343][2](Scope[343][3])
}
function func_unknown_543665()
{
	return Scope[342][2]["remove"](Scope[343][4])
}
function func_unknown_543563(a0)
{
	ACCU = Scope[342][2]["queueWaiting"][<invalid-map:656c6564](a0)
	ACCU = Scope[342][2]["queueActive"][<invalid-map:656c6564](a0)
	return undefined
}
function func_unknown_543462(a0)
{
	ACCU = Scope[342][2]["queueWaiting"]["add"](a0)
	if (Scope[342][2]["queueActive"]["size"] < (Scope[342][2]["limit"] / 2))
	{
		ACCU = Scope[342][2]["tick"]()
	}
	else
	{
		ACCU = Scope[342][2]["init"]()
	}
	return undefined
}
function func_unknown_543374()
{
	if (Scope[342][2]["intervalId"])
	{
		ACCU = <undefined(Scope[342][2]["intervalId"])
		delete Scope[342][2]["intervalId"]
	}
	return undefined
}
function func_unknown_543285()
{
	if (!Scope[342][2]["intervalId"])
	{
		r1 = <undefined(Scope[342][2]["tick"], Scope[342][2]["interval"])
		Scope[342][2]["intervalId"] = <undefined(Scope[342][2]["tick"], Scope[342][2]["interval"])
		ACCU = r1
	}
	return undefined
}
function func_unknown_543077(a0)
{
	if (!Scope[1][774]["isNodeError"](a0))
	{
		throw a0
	}
	if (!Scope[1][774]["isChangeErrorOk"](a0))
	{
		throw a0
	}
	return undefined
}
function func_unknown_542895(a0)
{
	if (!Scope[1][774]["isNodeError"](a0))
	{
		return false
	}
	r0 = a0["code"]
	ACCU = r0 === "EMFILE"
	if (!r0 === "EMFILE")
	{
		ACCU = r0 === "ENFILE"
		if (!r0 === "ENFILE")
		{
			if (!r0 === "EAGAIN")
			{
				if (!r0 === "EBUSY")
				{
					if (!r0 === "EACCESS")
					{
						if (!r0 === "EACCES")
						{
							if (!r0 === "EACCS")
							{
								ACCU = r0 === "EPERM"
							}
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_542856(a0)
{
	return a0 instanceof Error
}
function func_unknown_542738(a0)
{
	if (!Scope[1][774]["isNodeError"](a0))
	{
		return false
	}
	r0 = a0["code"]
	ACCU = r0 === "ENOSYS"
	if (!r0 === "ENOSYS")
	{
		ACCU = !(Scope[1][772])
		if (!(Scope[1][772]))
		{
			if (!r0 === "EINVAL")
			{
				ACCU = r0 === "EPERM"
			}
		}
	}
	return ACCU
}
function func_unknown_542711()
{
	return undefined
}
function func_unknown_542598(a0, a1)
{
	r0 = Scope[1]
	Scope[344][3] = a0
	Scope[344][2] = a1
	return func_unknown_542613
}
function func_unknown_542613()
{
	ACCU = ...
	r1 = ...
	r0 = ...
	r2 = <context>
	try
	{
		r5 = undefined
		ACCU = Scope[344][3]["apply"](r5, r0)
		return Scope[344][3]["apply"](r5, r0)
	}
	catch {}
	r3 = ACCU
	ACCU = null
	r3 = Scope[344]
	return Scope[344][2](Scope[345][2])
}
function func_unknown_542538(a0, a1)
{
	r0 = Scope[1]
	Scope[346][3] = a0
	Scope[346][2] = a1
	return func_unknown_542553
}
function func_unknown_542553()
{
	r1 = ...
	r0 = ...
	r5 = undefined
	r3 = Scope[346][3]["apply"](r5, r1)
	r2 = r3[<invalid-map:63746163]
	return r2(Scope[346][2])
}
function func_unknown_542024(a0)
{
	r0 = Scope[1][36]["basename"](Scope[1][765])
	ACCU = Scope[1][767]["XDG_DATA_HOME"]
	if (!Scope[1][767]["XDG_DATA_HOME"])
	{
		r7 = ".local"
		r8 = "share"
		ACCU = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r7, r8)
	}
	r4 = ACCU
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["data"] = Scope[1][36][<invalid-map:6e696f6a](r4, a0)
	ACCU = Scope[1][767]["XDG_CONFIG_HOME"]
	if (!Scope[1][767]["XDG_CONFIG_HOME"])
	{
		r7 = ".config"
		ACCU = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r7)
	}
	r4 = ACCU
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["config"] = Scope[1][36][<invalid-map:6e696f6a](r4, a0)
	ACCU = Scope[1][767]["XDG_CACHE_HOME"]
	if (!Scope[1][767]["XDG_CACHE_HOME"])
	{
		r7 = ".cache"
		ACCU = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r7)
	}
	r4 = ACCU
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["cache"] = Scope[1][36][<invalid-map:6e696f6a](r4, a0)
	ACCU = Scope[1][767]["XDG_STATE_HOME"]
	if (!Scope[1][767]["XDG_STATE_HOME"])
	{
		r7 = ".local"
		r8 = "state"
		ACCU = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r7, r8)
	}
	r4 = ACCU
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}[<invalid-map:676f6c] = Scope[1][36][<invalid-map:6e696f6a](r4, a0)
	r5 = r0
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["temp"] = Scope[1][36][<invalid-map:6e696f6a](Scope[1][766], r5, r6)
	return {"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}
}
function func_unknown_541784(a0)
{
	ACCU = Scope[1][767]["APPDATA"]
	if (!Scope[1][767]["APPDATA"])
	{
		r5 = "AppData"
		r6 = "Roaming"
		ACCU = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r5, r6)
	}
	r0 = ACCU
	ACCU = Scope[1][767]["LOCALAPPDATA"]
	if (!Scope[1][767]["LOCALAPPDATA"])
	{
		r5 = "AppData"
		r6 = "Local"
		ACCU = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r5, r6)
	}
	r1 = ACCU
	r7 = "Data"
	r5 = r1
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["data"] = Scope[1][36][<invalid-map:6e696f6a](r5, r6, r7)
	r7 = "Config"
	r5 = r0
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["config"] = Scope[1][36][<invalid-map:6e696f6a](r5, r6, r7)
	r7 = "Cache"
	r5 = r1
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["cache"] = Scope[1][36][<invalid-map:6e696f6a](r5, r6, r7)
	r7 = "Log"
	r5 = r1
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}[<invalid-map:676f6c] = Scope[1][36][<invalid-map:6e696f6a](r5, r6, r7)
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["temp"] = Scope[1][36][<invalid-map:6e696f6a](Scope[1][766], a0)
	return {"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}
}
function func_unknown_541593(a0)
{
	r4 = "Library"
	r0 = Scope[1][36][<invalid-map:6e696f6a](Scope[1][765], r4)
	r5 = "Application Support"
	r4 = r0
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["data"] = Scope[1][36][<invalid-map:6e696f6a](r4, r5, r6)
	r5 = "Preferences"
	r4 = r0
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["config"] = Scope[1][36][<invalid-map:6e696f6a](r4, r5, r6)
	r5 = "Caches"
	r4 = r0
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["cache"] = Scope[1][36][<invalid-map:6e696f6a](r4, r5, r6)
	r5 = "Logs"
	r4 = r0
	r6 = a0
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}[<invalid-map:676f6c] = Scope[1][36][<invalid-map:6e696f6a](r4, r5, r6)
	{"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}["temp"] = Scope[1][36][<invalid-map:6e696f6a](Scope[1][766], a0)
	return {"data": <uninitialized_value, "config": <uninitialized_value, "cache": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value, "temp": <uninitialized_value}
}
function func_unknown_539188(a0)
{
	r0 = typeof(a0)
	ACCU = !(a0 === null)
	if (!(a0 === null))
	{
		ACCU = r0 === "object"
		if (!r0 === "object")
		{
			ACCU = r0 === "function"
		}
	}
	return ACCU
}
function func_unknown_539138()
{
	r0 = this["client"]
	if (!this["client"] == null)
	{
		r1 = r0["end"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_539104(a0)
{
	r0 = a0[<invalid-map:696c7073]
	r2 = "/"
	r0 = r0(r2)
	return r0[1]
}
function func_unknown_539055(a0)
{
	r0 = "device/"
	r0 = (r0 + String(a0))
	return (r0 + "/request")
}
function func_unknown_539009(a0)
{
	r0 = "device/"
	r0 = (r0 + String(a0))
	return (r0 + "/report")
}
function func_unknown_538806()
{
	r1 = "start"
	ACCU = Scope[1][753](r1)
	r2 = "connectCloudMqtt"
	r3 = this["connect"]
	ACCU = Scope[1][175]["on"](r2, r3)
	r2 = "subscribeCloudDevice"
	r3 = this["subscribe"]
	ACCU = Scope[1][175]["on"](r2, r3)
	r2 = "unsubscribeCloudDevice"
	r3 = this["unsubscribe"]
	ACCU = Scope[1][175]["on"](r2, r3)
	r2 = "publishMqttMessage"
	r3 = this["publish"]
	ACCU = Scope[1][175]["on"](r2, r3)
	return undefined
}
function func_unknown_537294()
{
	Scope[347][2] = this
	r3 = "client"
	ACCU = Scope[1][7](Scope[347][2], r3)
	r3 = "createTime"
	ACCU = Scope[1][7](Scope[347][2], r3)
	r3 = "connect"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_537355)
	r3 = "subscribe"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_537956)
	r3 = "unsubscribe"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538165)
	r3 = "onMessage"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538288)
	r3 = "publish"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538429)
	r3 = "onConnect"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538605)
	r3 = "onReconnect"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538678)
	r3 = "onError"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538719)
	r3 = "onClose"
	ACCU = Scope[1][7](Scope[347][2], r3, func_unknown_538757)
	Scope[347][2]["createTime"] = new Date(Scope[1])
	return undefined
}
function func_unknown_538757()
{
	r1 = <undefined
	ACCU = Scope[1][753](r1)
	return undefined
}
function func_unknown_538719(a0)
{
	r1 = "error"
	ACCU = Scope[1][753](r1, a0)
	return undefined
}
function func_unknown_538678()
{
	r1 = "reconnect"
	ACCU = Scope[1][753](r1)
	return undefined
}
function func_unknown_538605()
{
	r1 = "connect"
	ACCU = Scope[1][753](r1)
	r2 = "cloudMqttConnected"
	ACCU = Scope[1][175]["emit"](r2)
	return undefined
}
function func_unknown_538429(a0)
{
	r0 = a0["deviceId"]
	r1 = a0["message"]
	r2 = a0["mode"]
	if (!r2 === "cloud")
	{
		return undefined
	}
	r7 = Scope[1][750](r0, r1)
	r4 = <invalid-map:4e4f534a[<invalid-map:69727473](r7)
	if (!Scope[347][2]["client"] == null)
	{
		r7 = Scope[347][2]["getRequestTopic"](r0)
		ACCU = Scope[347][2]["client"]["publish"](r7, r4)
	}
	return undefined
}
function func_unknown_538288(a0, a1)
{
	r4 = a1["toString"]
	r4 = r4()
	r0 = <invalid-map:4e4f534a[<invalid-map:73726170](r4)
	r1 = Scope[347][2]["deviceIdFromTopic"](a0)
	r4 = "mqttMessage"
	{"deviceId": <uninitialized_value, "message": <uninitialized_value}["deviceId"] = r1
	{"deviceId": <uninitialized_value, "message": <uninitialized_value}["message"] = Scope[1][752](r1, r0)
	ACCU = Scope[1][175]["emit"](r4, {"deviceId": <uninitialized_value, "message": <uninitialized_value})
	return undefined
}
function func_unknown_538165(a0)
{
	r3 = <closure>
	r4 = this
	r1 = ACCU
	r3 = <context>
	try
	{
		r0 = a0["deviceId"]
		try
		{
			if (!Scope[347][2]["client"] == null)
			{
				r7 = Scope[347][2]["getReportTopic"](r0)
				ACCU = Scope[347][2]["client"]["unsubscribe"](r7)
			}
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
		r5 = undefined
		r4 = r1
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r1
	return r5
}
