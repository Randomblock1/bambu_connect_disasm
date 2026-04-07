function func_unknown_570659(a0)
{
	r1 = Scope[294]
	Scope[296][2] = null
	Scope[296][3] = null
	Scope[296][4] = null
	Scope[296][5] = null
	Scope[296][6] = null
	Scope[296][2] = a0["gen"]
	Scope[296][3] = a0["keyword"]
	Scope[296][4] = a0["schemaValue"]
	Scope[296][5] = a0["data"]
	r0 = a0["errsCount"]
	Scope[296][6] = a0["it"]
	r2 = Scope[296]
	Scope[297][2] = null
	if (r0 == undefined)
	{
		r4 = "ajv implementation error"
		ACCU = Error
		throw new Error(r4)
	}
	r5 = "err"
	Scope[297][2] = Scope[296][2]["name"](r5)
	r5 = "i"
	r6 = r0
	ACCU = Scope[296][2]["forRange"](r5, r6, Scope[294][5]["default"]["errors"], func_unknown_570831)
	ACCU = Scope[296]
	return undefined
}
function func_unknown_570831(a0)
{
	r6 = a0
	r3 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[294][5]["default"]["vErrors"], r6)
	ACCU = Scope[296][2]["const"](Scope[297][2], r3)
	r2 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[297][2])
	ACCU = Scope[296][2]["if"](r2, func_unknown_570928)
	r2 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[297][2])
	r3 = Scope[294][3]["str"](<TemplateObjectDescription, Scope[296][6]["errSchemaPath"], Scope[296][3])
	ACCU = Scope[296][2][<invalid-map:69737361](r2, r3)
	if (Scope[296][6]["opts"]["verbose"])
	{
		r2 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[297][2])
		ACCU = Scope[296][2][<invalid-map:69737361](r2, Scope[296][4])
		r2 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[297][2])
		ACCU = Scope[296][2][<invalid-map:69737361](r2, Scope[296][5])
	}
	return undefined
}
function func_unknown_570928()
{
	r2 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[297][2])
	r3 = Scope[294][3]["strConcat"](Scope[294][5]["default"]["instancePath"], Scope[296][6]["errorPath"])
	return Scope[296][2][<invalid-map:69737361](r2, r3)
}
function func_unknown_570446(a0, a1)
{
	r0 = Scope[294]
	Scope[298][3] = a0
	Scope[298][2] = a1
	ACCU = Scope[298][3][<invalid-map:69737361](Scope[294][5]["default"]["errors"], Scope[298][2])
	r3 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[294][5]["default"]["vErrors"])
	ACCU = Scope[298][3]["if"](r3, func_unknown_570525)
	return undefined
}
function func_unknown_570525()
{
	return Scope[298][3]["if"](Scope[298][2], func_unknown_570536, func_unknown_570589)
}
function func_unknown_570589()
{
	return Scope[298][3][<invalid-map:69737361](Scope[294][5]["default"]["vErrors"], null)
}
function func_unknown_570536()
{
	r2 = Scope[294][3]["_"](<TemplateObjectDescription, Scope[294][5]["default"]["vErrors"])
	return Scope[298][3][<invalid-map:69737361](r2, Scope[298][2])
}
function func_unknown_570293(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[294][2]["keywordError"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r2 = a2
	r3 = r0["it"]
	r4 = r3["gen"]
	r5 = r3["compositeRule"]
	r6 = r3["allErrors"]
	r9 = r0
	r10 = r1
	r11 = a2
	r7 = Scope[294][9](r9, r10, r11)
	ACCU = Scope[294][6](r4, r7)
	if (!r5)
	{
		if (!r6)
		{
			ACCU = Scope[294][7](r3, Scope[294][5]["default"]["vErrors"])
		}
	}
	return undefined
}
function func_unknown_570141(a0, a1, a2, a3)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[294][2]["keywordError"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r2 = a2
	r3 = a3
	r4 = r0["it"]
	r5 = r4["gen"]
	r6 = r4["compositeRule"]
	r7 = r4["allErrors"]
	r10 = r0
	r11 = r1
	r12 = a2
	r8 = Scope[294][9](r10, r11, r12)
	switch ()
	case a3:
	{
		ACCU = r6
		if (!r6)
		{
			ACCU = r7
		}
		if (!ACCU) break
	}
	case a3:
	{
		ACCU = Scope[294][6](r5, r8)
		break
	}
	default:
	{
		r11 = Scope[294][3]["_"](<TemplateObjectDescription, r8)
		ACCU = Scope[294][7](r4, r11)
	}
	return undefined
}
function func_unknown_568600(a0)
{
	a0["Num"] = 0
	a0[0] = "Num"
	a0["Str"] = 1
	a0[1] = "Str"
	return undefined
}
function func_unknown_568164(a0, a1)
{
	r0 = a0["var"]
	r2 = "items"
	return r0(r2, a1)
}
function func_unknown_568120(a0, a1)
{
	ACCU = a0 === true
	if (a0 === true)
	{
		ACCU = true
	}
	else
	{
		ACCU = <invalid-map:6874614d[<invalid-map:78616d](a0, a1)
	}
	return ACCU
}
function func_unknown_568007(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[299][4] = a0
	Scope[299][3] = a1
	Scope[299][2] = a2
	r3 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[299][2])
	return Scope[299][4]["if"](r3, func_unknown_568045)
}
function func_unknown_568045()
{
	ACCU = Scope[299][3] === true
	if (Scope[299][3] === true)
	{
		ACCU = true
	}
	else
	{
		ACCU = Scope[1][799]["_"](<TemplateObjectDescription, Scope[299][2], Scope[299][3], Scope[299][2], Scope[299][3])
	}
	r3 = ACCU
	return Scope[299][4][<invalid-map:69737361](Scope[299][2], r3)
}
function func_unknown_567859(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[300][4] = a0
	Scope[300][3] = a1
	Scope[300][2] = a2
	r3 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[300][2], Scope[300][3])
	return Scope[300][4]["if"](r3, func_unknown_567919)
}
function func_unknown_567919()
{
	r3 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[300][3], Scope[300][2], Scope[300][3], Scope[300][2], Scope[300][3])
	return Scope[300][4][<invalid-map:69737361](Scope[300][2], r3)
}
function func_unknown_567791(a0, a1)
{
	ACCU = a0 === true
	if (a0 === true)
	{
		ACCU = true
	}
	else
	{
		r0 = { ...a0 }
		r1 = r0
		r2 = a1
		ACCU = _CopyDataProperties(r1, r2)
		ACCU = r1
	}
	return ACCU
}
function func_unknown_567667(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[301][4] = a0
	Scope[301][3] = a1
	Scope[301][2] = a2
	r3 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[301][2])
	return Scope[301][4]["if"](r3, func_unknown_567705)
}
function func_unknown_567705()
{
	if (Scope[301][3] === true)
	{
		ACCU = Scope[301][4][<invalid-map:69737361](Scope[301][2], true)
	}
	else
	{
		r3 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[301][2])
		ACCU = Scope[301][4][<invalid-map:69737361](Scope[301][2], r3)
		ACCU = Scope[1][805](Scope[301][4], Scope[301][2], Scope[301][3])
	}
	return undefined
}
function func_unknown_567460(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[302][4] = a0
	Scope[302][3] = a1
	Scope[302][2] = a2
	r3 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[302][2], Scope[302][3])
	return Scope[302][4]["if"](r3, func_unknown_567520)
}
function func_unknown_567520()
{
	r2 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[302][3])
	ACCU = Scope[302][4]["if"](r2, func_unknown_567554, func_unknown_567573)
	return undefined
}
function func_unknown_567573()
{
	r4 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[302][2])
	r1 = Scope[302][4][<invalid-map:69737361](Scope[302][2], r4)
	r0 = r1["code"]
	r2 = Scope[1][799]["_"](<TemplateObjectDescription, Scope[302][2], Scope[302][3])
	return r0(r2)
}
function func_unknown_567554()
{
	return Scope[302][4][<invalid-map:69737361](Scope[302][2], true)
}
function func_unknown_553747(a0)
{
	r7 = Scope[1]
	Scope[303][2] = a0
	Scope[303][3] = null
	Scope[303][4] = null
	Scope[303][7] = null
	Scope[303][8] = null
	Scope[303][9] = null
	Scope[303][10] = null
	Scope[303][11] = null
	Scope[303][12] = null
	Scope[303][13] = null
	Scope[303][14] = null
	Scope[303][15] = null
	Scope[303][16] = null
	Scope[303][17] = null
	Scope[303][18] = null
	Scope[303][19] = null
	Scope[303][20] = null
	Scope[303][21] = null
	Scope[303][22] = null
	Scope[303][23] = null
	Scope[303][24] = null
	Scope[303][25] = null
	Scope[303][26] = func_unknown_564475
	Scope[303][27] = func_unknown_564542
	Scope[303][28] = func_unknown_564607
	Scope[303][29] = func_unknown_565013
	Scope[303][30] = func_unknown_565071
	Scope[303][31] = null
	Scope[303][32] = null
	Scope[303][33] = func_unknown_565392
	r11 = "__esModule"
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"value": <true})
	r25 = undefined
	Scope[303][2]["_"] = undefined
	Scope[303][2]["str"] = r25
	Scope[303][2]["strConcat"] = r25
	Scope[303][2]["nil"] = r25
	Scope[303][2]["getProperty"] = r25
	Scope[303][2][<invalid-map:69727473] = r25
	Scope[303][2]["regexpCode"] = r25
	Scope[303][2]["Name"] = r25
	Scope[303][2]["Scope"] = r25
	Scope[303][2]["ValueScope"] = r25
	Scope[303][2]["ValueScopeName"] = r25
	Scope[303][2]["varKinds"] = r25
	Scope[303][2]["operators"] = r25
	Scope[303][2]["CodeGen"] = r25
	Scope[303][2]["not"] = r25
	Scope[303][2][<invalid-map:646e61] = r25
	Scope[303][2][<invalid-map:726f] = r25
	Scope[303][3] = Scope[1][796]
	Scope[303][4] = Scope[1][797]
	Scope[303][5] = Scope[1][796]
	r11 = "_"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554049
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "str"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554123
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "strConcat"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554205
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "nil"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554287
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "getProperty"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554371
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = <invalid-map:69727473
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554461
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "regexpCode"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554550
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "Name"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554634
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	Scope[303][6] = Scope[1][797]
	r11 = "Scope"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554722
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "ValueScope"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554807
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "ValueScopeName"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554901
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = "varKinds"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_554993
	ACCU = Object["defineProperty"](Scope[303][2], r11, {"enumerable": <true, "get": <uninitialized_value})
	r11 = ""
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["GT"] = new Scope[303][3]["_Code"](r11)
	r11 = ">="
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["GTE"] = new Scope[303][3]["_Code"](r11)
	r11 = "<"
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["LT"] = new Scope[303][3]["_Code"](r11)
	r11 = "<="
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["LTE"] = new Scope[303][3]["_Code"](r11)
	r11 = "==="
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["EQ"] = new Scope[303][3]["_Code"](r11)
	r11 = "!=="
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["NEQ"] = new Scope[303][3]["_Code"](r11)
	r11 = "!"
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["NOT"] = new Scope[303][3]["_Code"](r11)
	r11 = "||"
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["OR"] = new Scope[303][3]["_Code"](r11)
	r11 = "&&"
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["AND"] = new Scope[303][3]["_Code"](r11)
	r11 = "+"
	ACCU = Scope[303][3]["_Code"]
	{"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}["ADD"] = new Scope[303][3]["_Code"](r11)
	Scope[303][2]["operators"] = {"GT": <uninitialized_value, "GTE": <uninitialized_value, "LT": <uninitialized_value, "LTE": <uninitialized_value, "EQ": <uninitialized_value, "NEQ": <uninitialized_value, "NOT": <uninitialized_value, "OR": <uninitialized_value, "AND": <uninitialized_value, "ADD": <uninitialized_value}
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_555245, null, func_unknown_555266, func_unknown_555294)
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_555342, func_unknown_555245, func_unknown_555404, func_unknown_555545, func_unknown_555629)
	Scope[303][7] = func_unknown_555342
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_555721, func_unknown_555245, func_unknown_555786, func_unknown_555845, func_unknown_555967)
	Scope[303][8] = func_unknown_555721
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_556079, Scope[303][8], func_unknown_556120)
	Scope[303][9] = func_unknown_556079
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_556206, func_unknown_555245, func_unknown_556251)
	Scope[303][10] = func_unknown_556206
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_556315, func_unknown_555245, func_unknown_556360)
	Scope[303][11] = func_unknown_556315
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_556449, func_unknown_555245, func_unknown_556480, func_unknown_556529)
	Scope[303][12] = func_unknown_556449
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_556586, func_unknown_555245, func_unknown_556616, func_unknown_556662, func_unknown_556711, func_unknown_556765)
	Scope[303][13] = func_unknown_556586
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_556859, func_unknown_555245, func_unknown_556893, func_unknown_556962, func_unknown_557147, func_unknown_557307)
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[304][2] = DefineClass(r10, func_unknown_557360, func_unknown_556859, func_unknown_557384)
	Scope[304][3] = func_unknown_557360
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_557429, func_unknown_556859)
	Scope[303][14] = func_unknown_557429
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_557448, Scope[303])
	Scope[303][15] = func_unknown_557448
	Scope[303][15]["kind"] = "else"
	r8 = Scope[303]
	Scope[305][4] = null
	r10 = <ClassBoilerplate
	Scope[305][2] = DefineClass(r10, func_unknown_557510, Scope[303], func_unknown_557548, func_unknown_557664, func_unknown_557996, func_unknown_558184)
	Scope[305][3] = func_unknown_557510
	Scope[305][4] = func_unknown_557510
	Scope[303][16] = Scope[303]
	Scope[303][16]["kind"] = "if"
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_558281, Scope[303])
	Scope[303][17] = func_unknown_558281
	Scope[303][17]["kind"] = <invalid-map:726f66
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[306][2] = DefineClass(r10, func_unknown_558342, Scope[303][17], func_unknown_558377, func_unknown_558441, func_unknown_558533)
	Scope[306][3] = func_unknown_558342
	Scope[303][18] = Scope[303]
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[307][2] = DefineClass(r10, func_unknown_558609, Scope[303][17], func_unknown_558684, func_unknown_558832)
	Scope[307][3] = func_unknown_558609
	Scope[303][19] = Scope[303]
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[308][2] = DefineClass(r10, func_unknown_558918, Scope[303][17], func_unknown_558999, func_unknown_559104, func_unknown_559194)
	Scope[308][3] = func_unknown_558918
	Scope[303][20] = Scope[303]
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[309][2] = DefineClass(r10, func_unknown_559269, Scope[303], func_unknown_559330)
	Scope[309][3] = func_unknown_559269
	Scope[303][21] = Scope[303]
	Scope[303][21]["kind"] = "func"
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[310][2] = DefineClass(r10, func_unknown_559434, func_unknown_556859, func_unknown_559458)
	Scope[310][3] = func_unknown_559434
	Scope[303][22] = Scope[303]
	Scope[303][22]["kind"] = "return"
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[311][2] = DefineClass(r10, func_unknown_559511, Scope[303], func_unknown_559535, func_unknown_559669, func_unknown_559835, func_unknown_560013)
	Scope[311][3] = func_unknown_559511
	Scope[303][23] = Scope[303]
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[312][2] = DefineClass(r10, func_unknown_560147, Scope[303], func_unknown_560178)
	Scope[312][3] = func_unknown_560147
	Scope[303][24] = Scope[303]
	Scope[303][24]["kind"] = <invalid-map:63746163
	r8 = Scope[303]
	r10 = <ClassBoilerplate
	Scope[313][2] = DefineClass(r10, func_unknown_560243, Scope[303], func_unknown_560267)
	Scope[313][3] = func_unknown_560243
	Scope[303][25] = Scope[303]
	Scope[303][25]["kind"] = <invalid-map:616e6966
	r9 = <ClassBoilerplate
	ACCU = DefineClass(r9, func_unknown_560340, null, func_unknown_560521, func_unknown_560564, func_unknown_560604, func_unknown_560648, func_unknown_560780, func_unknown_560831, func_unknown_560892, func_unknown_560945, func_unknown_561074, func_unknown_561128, func_unknown_561180, func_unknown_561235, func_unknown_561284, func_unknown_561344, func_unknown_561427, func_unknown_561600, func_unknown_561801, func_unknown_561841, func_unknown_561878, func_unknown_561916, func_unknown_561981, func_unknown_562024, func_unknown_562159, func_unknown_562428, func_unknown_562645, func_unknown_562682, func_unknown_562723, func_unknown_562765, func_unknown_562927, func_unknown_563210, func_unknown_563251, func_unknown_563348, func_unknown_563623, func_unknown_563716, func_unknown_563756, func_unknown_563870, func_unknown_563925, func_unknown_563991, func_unknown_564176, func_unknown_564317, func_unknown_564355, func_unknown_564412)
	Scope[303][2]["CodeGen"] = func_unknown_560340
	Scope[303][2]["not"] = Scope[303][30]
	Scope[303][31] = func_unknown_565311(Scope[303][2]["operators"]["AND"])
	Scope[303][2][<invalid-map:646e61] = func_unknown_565198
	Scope[303][32] = func_unknown_565311(Scope[303][2]["operators"]["OR"])
	Scope[303][2][<invalid-map:726f] = func_unknown_565268
	return undefined
}
function func_unknown_564412(a0)
{
	r0 = this["_nodes"]
	r2 = (r0["length"] - 1)
	r0[r2] = a0
	return undefined
}
function func_unknown_564355()
{
	r0 = this["_nodes"]
	return r0[(r0["length"] - 1)]
}
function func_unknown_564317()
{
	r0 = this["_nodes"]
	return r0[0]
}
function func_unknown_564176(a0)
{
	r0 = this["_currNode"]
	if (!r0 instanceof Scope[303][16])
	{
		r2 = "CodeGen: \"else\" without \"if\""
		ACCU = Error
		throw new Error(r2)
	}
	r0["else"] = a0
	this["_currNode"] = a0
	return this
}
function func_unknown_563991(a0, a1)
{
	r0 = this["_currNode"]
	if (r0 instanceof a0)
		|| (a1)
		&& (r0 instanceof a1)
	{
		r2 = this["_nodes"]
		r1 = r2[<invalid-map:706f70]
		ACCU = r1()
		return this
	}
	r2 = "CodeGen: not in block \""
	ACCU = a1
	if (a1)
	{
		r3 = String(a0["kind"])
		r3 = (r3 + "/")
		ACCU = (r3 + String(a1["kind"]))
	}
	else
	{
		ACCU = a0["kind"]
	}
	r2 = (r2 + String(ACCU))
	r2 = (r2 + "\"")
	ACCU = Error
	throw new Error(r2)
}
function func_unknown_563925(a0)
{
	r1 = this["_currNode"]
	r1 = r1["nodes"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r1 = this["_nodes"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_563870(a0)
{
	r1 = this["_currNode"]
	r1 = r1["nodes"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	return this
}
function func_unknown_563756(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = 1
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	while (true)
	{
		r1 = Number(r0)
		Number(r0)--
		r0 = Number(r0)
		if (!r1 > 0) break
		r2 = this["_root"]
		r1 = r2["optimizeNodes"]
		ACCU = r1()
		r2 = this["_root"]
		r1 = r2["optimizeNames"]
		r3 = this["_root"]
		r3 = r3["names"]
		r4 = this["_constants"]
		ACCU = r1(r3, r4)
	}
	return undefined
}
function func_unknown_563716()
{
	r0 = this["_endBlockNode"]
	return r0(Scope[303][21])
}
function func_unknown_563623(a0, a1, a2, a3)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[303][3]["nil"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r2 = a2
	r3 = a3
	r4 = this["_blockNode"]
	ACCU = Scope[303][21]
	r7 = r0
	r8 = r1
	r9 = a2
	r6 = new Scope[303][21](r7, r8, r9)
	ACCU = r4(r6)
	if (a3)
	{
		r5 = this["code"]
		r5 = r5(r3)
		r4 = r5["endFunc"]
		ACCU = r4()
	}
	return this
}
function func_unknown_563348(a0)
{
	r3 = this["_blockStarts"]
	r2 = r3[<invalid-map:706f70]
	r0 = r2()
	if (r2() == undefined)
	{
		r3 = "CodeGen: not in self-balancing block"
		ACCU = Error
		throw new Error(r3)
	}
	r2 = this["_nodes"]
	r2 = r2["length"]
	r1 = (r2 - r0)
	if (r1 < 0)
		|| (!a0 == undefined)
		&& (!r1 === a0)
	{
		r3 = "CodeGen: wrong number of nodes:"
		r3 = (r3 + String(r1))
		r3 = (r3 + " vs")
		r3 = (r3 + String(a0))
		r3 = (r3 + " expected")
		ACCU = Error
		throw new Error(r3)
	}
	r2 = this["_nodes"]
	r2["length"] = r0
	return this
}
function func_unknown_563251(a0, a1)
{
	r1 = this["_blockStarts"]
	r0 = r1[<invalid-map:68737570]
	r2 = this["_nodes"]
	r2 = r2["length"]
	ACCU = r0(r2)
	if (a0)
	{
		r1 = this["code"]
		r1 = r1(a0)
		r0 = r1["endBlock"]
		ACCU = r0(a1)
	}
	return this
}
function func_unknown_563210(a0)
{
	r0 = this["_leafNode"]
	ACCU = Scope[303][12]
	r2 = new Scope[303][12](r0)
	return r0(r2)
}
function func_unknown_562927(a0, a1, a2)
{
	if (!a1)
	{
		if (!a2)
		{
			r3 = "CodeGen: \"try\" without \"catch\" and \"finally\""
			ACCU = Error
			throw new Error(r3)
		}
	}
	r0 = new Scope[303][23](r0)
	r2 = this["_blockNode"]
	ACCU = r2(r0)
	r2 = this["code"]
	ACCU = r2(a0)
	if (a1)
	{
		r2 = this["name"]
		r4 = "e"
		r1 = r2(r4)
		ACCU = Scope[303][24]
		r4 = new Scope[303][24](r1)
		r0[<invalid-map:63746163] = new Scope[303][24](r1)
		this["_currNode"] = r4
		ACCU = a1(r1)
	}
	if (a2)
	{
		r4 = new Scope[303][25](r0)
		r0[<invalid-map:616e6966] = new Scope[303][25](r0)
		this["_currNode"] = r4
		r2 = this["code"]
		ACCU = r2(a2)
	}
	r2 = this["_endBlockNode"]
	return r2(Scope[303][24], Scope[303][25])
}
function func_unknown_562765(a0)
{
	r0 = new Scope[303][22](r0)
	r1 = this["_blockNode"]
	ACCU = r1(r0)
	r1 = this["code"]
	ACCU = r1(a0)
	r1 = r0["nodes"]
	r1 = r1["length"]
	if (!r1 === 1)
	{
		r2 = "CodeGen: \"return\" should have one node"
		ACCU = Error
		throw new Error(r2)
	}
	r1 = this["_endBlockNode"]
	return r1(Scope[303][22])
}
function func_unknown_562723(a0)
{
	r0 = this["_leafNode"]
	ACCU = Scope[303][11]
	r2 = new Scope[303][11](r0)
	return r0(r2)
}
function func_unknown_562682(a0)
{
	r0 = this["_leafNode"]
	ACCU = Scope[303][10]
	r2 = new Scope[303][10](r0)
	return r0(r2)
}
function func_unknown_562645()
{
	r0 = this["_endBlockNode"]
	return r0(Scope[303][17])
}
function func_unknown_562428(a0, a1, a2, a3)
{
	r3 = Scope[303]
	Scope[314][2] = null
	r0 = a0
	r1 = a1
	Scope[314][2] = a2
	ACCU = a3
	if (a3 == undefined)
	{
		r4 = this["opts"]
		ACCU = r4["es5"]
		if (r4["es5"])
		{
			ACCU = Scope[303][4]["varKinds"]["var"]
		}
		else
		{
			ACCU = Scope[303][4]["varKinds"]["const"]
		}
	}
	else
	{
		ACCU = a3
	}
	r2 = ACCU
	r4 = Scope[314]
	Scope[315][2] = null
	r5 = this["opts"]
	if (r5["ownProperties"])
	{
		r5 = this["forOf"]
		r8 = Scope[303][3]["_"](<TemplateObjectDescription, r1)
		r6 = this
		r7 = r0
		return r5(r7, r8, Scope[314][2])
	}
	r6 = this["_scope"]
	r5 = r6["toName"]
	Scope[315][2] = r5(r0)
	r5 = this["_for"]
	r8 = "in"
	ACCU = Scope[303][20]
	r9 = r2
	r11 = r1
	r7 = new Scope[303][20](r8, r9, Scope[315][2], r11)
	return r5(r7, func_unknown_562628)
}
function func_unknown_562628()
{
	return Scope[314][2](Scope[315][2])
}
function func_unknown_562159(a0, a1, a2, a3)
{
	r3 = Scope[303]
	Scope[316][2] = this
	Scope[316][3] = null
	r0 = a0
	r1 = a1
	Scope[316][3] = a2
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = Scope[303][4]["varKinds"]["const"]
	}
	else
	{
		ACCU = a3
	}
	r2 = ACCU
	r4 = Scope[316]
	Scope[317][2] = null
	Scope[317][2] = Scope[316][2]["_scope"]["toName"](r0)
	if (Scope[316][2]["opts"]["es5"])
	{
		r5 = Scope[317]
		Scope[318][2] = null
		ACCU = r1 instanceof Scope[303][3]["Name"]
		if (r1 instanceof Scope[303][3]["Name"])
		{
			ACCU = r1
		}
		else
		{
			r8 = "_arr"
			ACCU = Scope[316][2]["var"](r8, r1)
		}
		Scope[318][2] = ACCU
		r8 = "_i"
		r10 = Scope[303][3]["_"](<TemplateObjectDescription, Scope[318][2])
		return Scope[316][2]["forRange"](r8, 0, r10, func_unknown_562333)
	}
	r8 = <invalid-map:666f
	ACCU = Scope[303][20]
	r9 = r2
	r11 = r1
	r7 = new Scope[303][20](r8, r9, Scope[317][2], r11)
	return Scope[316][2]["_for"](r7, func_unknown_562412)
}
function func_unknown_562412()
{
	return Scope[316][3](Scope[317][2])
}
function func_unknown_562333(a0)
{
	r6 = a0
	r3 = Scope[303][3]["_"](<TemplateObjectDescription, Scope[318][2], r6)
	ACCU = Scope[316][2]["var"](Scope[317][2], r3)
	ACCU = Scope[316][3](Scope[317][2])
	return undefined
}
function func_unknown_562024(a0, a1, a2, a3, a4)
{
	r4 = Scope[303]
	Scope[319][2] = null
	r0 = a0
	r1 = a1
	r2 = a2
	Scope[319][2] = a3
	ACCU = a4
	if (a4 == undefined)
	{
		r5 = this["opts"]
		ACCU = r5["es5"]
		if (r5["es5"])
		{
			ACCU = Scope[303][4]["varKinds"]["var"]
		}
		else
		{
			ACCU = Scope[303][4]["varKinds"]["let"]
		}
	}
	else
	{
		ACCU = a4
	}
	r3 = ACCU
	r5 = Scope[319]
	Scope[320][2] = null
	r7 = this["_scope"]
	r6 = r7["toName"]
	Scope[320][2] = r6(r0)
	r6 = this["_for"]
	ACCU = Scope[303][19]
	r9 = r3
	r11 = r1
	r12 = r2
	r8 = new Scope[303][19](r9, Scope[320][2], r11, r12)
	return r6(r8, func_unknown_562144)
}
function func_unknown_562144()
{
	return Scope[319][2](Scope[320][2])
}
function func_unknown_561981(a0, a1)
{
	r0 = this["_for"]
	ACCU = Scope[303][18]
	r2 = new Scope[303][18](r0)
	return r0(r2, a1)
}
function func_unknown_561916(a0, a1)
{
	r0 = this["_blockNode"]
	ACCU = r0(a0)
	if (a1)
	{
		r1 = this["code"]
		r1 = r1(a1)
		r0 = r1["endFor"]
		ACCU = r0()
	}
	return this
}
function func_unknown_561878()
{
	r0 = this["_endBlockNode"]
	return r0(Scope[303][16], Scope[303][15])
}
function func_unknown_561841()
{
	r0 = this["_elseNode"]
	r2 = new Scope[303][15](r0)
	return r0(r2)
}
function func_unknown_561801(a0)
{
	r0 = this["_elseNode"]
	ACCU = Scope[303][16]
	r2 = new Scope[303][16](r0)
	return r0(r2)
}
function func_unknown_561600(a0, a1, a2)
{
	r0 = this["_blockNode"]
	ACCU = Scope[303][16]
	r2 = new Scope[303][16](r0)
	ACCU = r0(r2)
	if (a1)
		&& (a2)
	{
		r3 = this["code"]
		r3 = r3(a1)
		r2 = r3["else"]
		r2 = r2()
		r1 = r2["code"]
		r1 = r1(a2)
		r0 = r1["endIf"]
		ACCU = r0()
	}
	else
	{
		if (a1)
		{
			r1 = this["code"]
			r1 = r1(a1)
			r0 = r1["endIf"]
			ACCU = r0()
		}
		else
		{
			if (a2)
			{
				r1 = "CodeGen: \"else\" body without \"then\" body"
				ACCU = Error
				throw new Error(r1)
			}
		}
	}
	return this
}
function func_unknown_561427()
{
	r1 = ...
	r0 = ...
	r9 = GetIterator(r1)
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
			r2 = r15
			r17 = GetIterator(r2)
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
					r6 = undefined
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
						r7 = undefined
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
					if (r19 === 0)
					{
						ACCU = r21
						r11 = 0
						r13 = null
						r12 = r20
						break
						r15 = r3["length"]
						if (r15 > 1)
						{
							r15 = r3[<invalid-map:68737570]
							r17 = ","
							ACCU = r15(r17)
							r15 = r3[<invalid-map:68737570]
							ACCU = r15(r6)
							if (!!(r6 === r7))
							{
								r15 = this["opts"]
								if (!r15["es5"]) continue
								r15 = r3[<invalid-map:68737570]
								r17 = ":"
								ACCU = r15(r17)
								ACCU = Scope[303][3]["addCodeArg"](r3, r7)
							}
							r12 = -1
							r11 = -1
						}
					}
				}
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
	r10 = "}"
	ACCU = ["{"][<invalid-map:68737570](r10)
	ACCU = Scope[303][3]["_Code"]
	return new Scope[303][3]["_Code"](["{"])
}
function func_unknown_561344(a0)
{
	if (typeof(a0) == "function")
	{
		ACCU = a0()
	}
	else
	{
		if (!(a0 === Scope[303][3]["nil"]))
		{
			r0 = this["_leafNode"]
			ACCU = Scope[303][13]
			r2 = new Scope[303][13](r0)
			ACCU = r0(r2)
		}
	}
	return this
}
function func_unknown_561284(a0, a1)
{
	r0 = this["_leafNode"]
	ACCU = Scope[303][9]
	r3 = a0
	r5 = a1
	r2 = new Scope[303][9](r3, Scope[303][2]["operators"]["ADD"], r5)
	return r0(r2)
}
