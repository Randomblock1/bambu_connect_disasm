function func_unknown_561235(a0, a1, a2)
{
	r0 = this["_leafNode"]
	ACCU = Scope[303][8]
	r3 = a0
	r4 = a1
	r5 = a2
	r2 = new Scope[303][8](r3, r4, r5)
	return r0(r2)
}
function func_unknown_561180(a0, a1, a2)
{
	r0 = this["_def"]
	r1 = this
	r3 = a0
	r4 = a1
	r5 = a2
	return r0(Scope[303][4]["varKinds"]["var"], r3, r4, r5)
}
function func_unknown_561128(a0, a1, a2)
{
	r0 = this["_def"]
	r1 = this
	r3 = a0
	r4 = a1
	r5 = a2
	return r0(Scope[303][4]["varKinds"]["let"], r3, r4, r5)
}
function func_unknown_561074(a0, a1, a2)
{
	r0 = this["_def"]
	r1 = this
	r3 = a0
	r4 = a1
	r5 = a2
	return r0(Scope[303][4]["varKinds"]["const"], r3, r4, r5)
}
function func_unknown_560945(a0, a1, a2, a3)
{
	r2 = this["_scope"]
	r1 = r2["toName"]
	r0 = r1(a1)
	if (!(a2 === undefined))
	{
		if (a3)
		{
			r1 = this["_constants"]
			r2 = r0["str"]
			r1[r2] = a2
			ACCU = a2
		}
	}
	r1 = this["_leafNode"]
	ACCU = Scope[303][7]
	r4 = a0
	r5 = r0
	r6 = a2
	r3 = new Scope[303][7](r4, r5, r6)
	ACCU = r1(r3)
	return r0
}
function func_unknown_560892()
{
	r1 = this["_extScope"]
	r0 = r1["scopeCode"]
	r2 = this["_values"]
	return r0(r2)
}
function func_unknown_560831(a0)
{
	r1 = this["_extScope"]
	r0 = r1["scopeRefs"]
	r3 = this["_values"]
	return r0(a0, r3)
}
function func_unknown_560780(a0, a1)
{
	r1 = this["_extScope"]
	r0 = r1["getValue"]
	return r0(a0, a1)
}
function func_unknown_560648(a0, a1)
{
	r2 = this["_extScope"]
	r1 = r2["value"]
	r0 = r1(a0, a1)
	r2 = this["_values"]
	ACCU = r2[r0["prefix"]]
	if (!r2[r0["prefix"]])
	{
		r2 = this["_values"]
		r3 = r0["prefix"]
		r4 = new Set(r0)
		r2[r3] = new Set(r0)
		ACCU = r4
	}
	r2 = ACCU
	r1 = r2["add"]
	ACCU = r1(r0)
	return r0
}
function func_unknown_560604(a0)
{
	r1 = this["_extScope"]
	r0 = r1["name"]
	return r0(a0)
}
function func_unknown_560564(a0)
{
	r1 = this["_scope"]
	r0 = r1["name"]
	return r0(a0)
}
function func_unknown_560521()
{
	r1 = this["_root"]
	r0 = r1["render"]
	r2 = this["opts"]
	return r0(r2)
}
function func_unknown_560340(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	this["_values"] = {}
	this["_blockStarts"] = []
	this["_constants"] = {}
	r3 = { ...r1 }
	ACCU = r1["lines"]
	r2 = this
	if (r1["lines"])
	{
		ACCU = "\n"
	}
	else
	{
		ACCU = ""
	}
	r3["_n"] = ACCU
	r2["opts"] = r3
	this["_extScope"] = r0
	{<undefined: <uninitialized_value}[<undefined] = r0
	ACCU = Scope[303][4]["Scope"]
	this["_scope"] = new Scope[303][4]["Scope"]({<undefined: <uninitialized_value})
	[0][0] = new Scope[303][14](r0)
	this["_nodes"] = [0]
	return undefined
}
function func_unknown_560267(a0)
{
	r0 = <invalid-map:616e6966
	r2 = this
	r3 = a0
	return (r0 + Scope[313][2]["render"](r2, r3))
}
function func_unknown_560243()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_560178(a0)
{
	r0 = "catch("
	r0 = (r0 + String(this["error"]))
	r0 = (r0 + ")")
	r2 = this
	r3 = a0
	return (r0 + Scope[312][2]["render"](r2, r3))
}
function func_unknown_560147(a0)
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
	this["error"] = a0
	return this
}
function func_unknown_560013()
{
	if (this[<invalid-map:63746163])
	{
		r3 = this[<invalid-map:63746163]
		r3 = r3["names"]
		ACCU = Scope[303][26](Scope[311][2]["names"], r3)
	}
	if (this[<invalid-map:616e6966])
	{
		r3 = this[<invalid-map:616e6966]
		r3 = r3["names"]
		ACCU = Scope[303][26](Scope[311][2]["names"], r3)
	}
	return Scope[311][2]["names"]
}
function func_unknown_559835(a0, a1)
{
	r3 = this
	r4 = a0
	r5 = a1
	ACCU = Scope[311][2]["optimizeNames"](r3, r4, r5)
	r0 = this[<invalid-map:63746163]
	if (!this[<invalid-map:63746163] === null)
	{
		if (!r0 === undefined)
		{
			r2 = r0["optimizeNames"]
			ACCU = r2(a0, a1)
		}
	}
	r1 = this[<invalid-map:616e6966]
	if (!this[<invalid-map:616e6966] === null)
	{
		if (!r1 === undefined)
		{
			r2 = r1["optimizeNames"]
			ACCU = r2(a0, a1)
		}
	}
	return this
}
function func_unknown_559669()
{
	ACCU = Scope[311][2]["optimizeNodes"](this)
	r0 = this[<invalid-map:63746163]
	if (!this[<invalid-map:63746163] === null)
	{
		if (!r0 === undefined)
		{
			r2 = r0["optimizeNodes"]
			ACCU = r2()
		}
	}
	r1 = this[<invalid-map:616e6966]
	if (!this[<invalid-map:616e6966] === null)
	{
		if (!r1 === undefined)
		{
			r2 = r1["optimizeNodes"]
			ACCU = r2()
		}
	}
	return this
}
function func_unknown_559535(a0)
{
	r1 = "try"
	r3 = this
	r4 = a0
	r0 = (r1 + Scope[311][2]["render"](r3, r4))
	if (this[<invalid-map:63746163])
	{
		r3 = this[<invalid-map:63746163]
		r2 = r3["render"]
		r1 = r0
		r0 = (r0 + r2(a0))
	}
	if (this[<invalid-map:616e6966])
	{
		r3 = this[<invalid-map:616e6966]
		r2 = r3["render"]
		r1 = r0
		r0 = (r0 + r2(a0))
	}
	return r0
}
function func_unknown_559511()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_559458(a0)
{
	r0 = "return"
	r2 = this
	r3 = a0
	return (r0 + Scope[310][2]["render"](r2, r3))
}
function func_unknown_559434()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_559330(a0)
{
	ACCU = this["async"]
	if (this["async"])
	{
		ACCU = "async"
	}
	else
	{
		ACCU = ""
	}
	r0 = String(ACCU)
	r0 = (r0 + "function")
	r0 = (r0 + String(this["name"]))
	r0 = (r0 + "(")
	r0 = (r0 + String(this["args"]))
	r0 = (r0 + ")")
	r2 = this
	r3 = a0
	return (r0 + Scope[309][2]["render"](r2, r3))
}
function func_unknown_559269(a0, a1, a2)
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
	this["name"] = a0
	this["args"] = a1
	this["async"] = a2
	return this
}
function func_unknown_559194()
{
	r2 = this["iterable"]
	r2 = r2["names"]
	return Scope[303][26](Scope[308][2]["names"], r2)
}
function func_unknown_559104(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	if (Scope[308][2]["optimizeNames"](r1, r2, r3))
	{
		r2 = this["iterable"]
		r3 = a0
		r4 = a1
		this["iterable"] = Scope[303][28](r2, r3, r4)
		return this
	}
	return undefined
}
function func_unknown_558999(a0)
{
	r0 = "for("
	r0 = (r0 + String(this["varKind"]))
	r0 = (r0 + "")
	r0 = (r0 + String(this["name"]))
	r0 = (r0 + "")
	r0 = (r0 + String(this["loop"]))
	r0 = (r0 + "")
	r0 = (r0 + String(this["iterable"]))
	r0 = (r0 + ")")
	r2 = this
	r3 = a0
	return (r0 + Scope[308][2]["render"](r2, r3))
}
function func_unknown_558918(a0, a1, a2, a3)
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
	this["loop"] = a0
	this["varKind"] = a1
	this["name"] = a2
	this["iterable"] = a3
	return this
}
function func_unknown_558832()
{
	r3 = this["from"]
	r0 = Scope[303][27](Scope[307][2]["names"], r3)
	r3 = this["to"]
	return Scope[303][27](r0, r3)
}
function func_unknown_558684(a0)
{
	ACCU = a0["es5"]
	if (a0["es5"])
	{
		ACCU = Scope[303][4]["varKinds"]["var"]
	}
	else
	{
		ACCU = this["varKind"]
	}
	r0 = ACCU
	r1 = this["name"]
	r2 = this["from"]
	r3 = this["to"]
	r4 = "for("
	r4 = (r4 + String(r0))
	r4 = (r4 + "")
	r4 = (r4 + String(r1))
	r4 = (r4 + "=")
	r4 = (r4 + String(r2))
	r4 = (r4 + ";")
	r4 = (r4 + String(r1))
	r4 = (r4 + "<")
	r4 = (r4 + String(r3))
	r4 = (r4 + ";")
	r4 = (r4 + String(r1))
	r4 = (r4 + "++)")
	r6 = this
	r7 = a0
	return (r4 + Scope[307][2]["render"](r6, r7))
}
function func_unknown_558609(a0, a1, a2, a3)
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
	this["varKind"] = a0
	this["name"] = a1
	this["from"] = a2
	this["to"] = a3
	return this
}
function func_unknown_558533()
{
	r2 = this["iteration"]
	r2 = r2["names"]
	return Scope[303][26](Scope[306][2]["names"], r2)
}
function func_unknown_558441(a0, a1)
{
	r1 = this
	r2 = a0
	r3 = a1
	if (Scope[306][2]["optimizeNames"](r1, r2, r3))
	{
		r2 = this["iteration"]
		r3 = a0
		r4 = a1
		this["iteration"] = Scope[303][28](r2, r3, r4)
		return this
	}
	return undefined
}
function func_unknown_558377(a0)
{
	r0 = "for("
	r0 = (r0 + String(this["iteration"]))
	r0 = (r0 + ")")
	r2 = this
	r3 = a0
	return (r0 + Scope[306][2]["render"](r2, r3))
}
function func_unknown_558342(a0)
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
	this["iteration"] = a0
	return this
}
function func_unknown_558281()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_558184()
{
	r3 = this["condition"]
	ACCU = Scope[303][27](Scope[305][2]["names"], r3)
	if (this["else"])
	{
		r3 = this["else"]
		r3 = r3["names"]
		ACCU = Scope[303][26](Scope[305][2]["names"], r3)
	}
	return Scope[305][2]["names"]
}
function func_unknown_557996(a0, a1)
{
	r0 = this["else"]
	r1 = this
	if (this["else"] == null)
	ACCU = r0
		|| (r0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r0["optimizeNames"]
		ACCU = r2(a0, a1)
	}
	r1["else"] = ACCU
	r2 = this
	r3 = a0
	r4 = a1
	if (Scope[305][2]["optimizeNames"](r2, r3, r4))
		|| (this["else"])
	{
		r3 = this["condition"]
		r4 = a0
		r5 = a1
		this["condition"] = Scope[303][28](r3, r4, r5)
		return this
	}
	return undefined
}
function func_unknown_557664()
{
	ACCU = Scope[305][2]["optimizeNodes"](this)
	r0 = this["condition"]
	if (r0 === true)
	{
		return this["nodes"]
	}
	r1 = this["else"]
	if (this["else"])
	{
		r3 = r1["optimizeNodes"]
		r2 = r3()
		ACCU = Array[<invalid-map:72417369](r2)
		r3 = this
		if (Array[<invalid-map:72417369](r2))
		{
			ACCU = Scope[303][15]
			ACCU = new Scope[303][15](r2)
		}
		else
		{
			ACCU = r2
		}
		r4 = ACCU
		r3["else"] = ACCU
		r1 = r4
		ACCU = r4
	}
	if (r1)
	{
		ACCU = r0 === false
		if (r0 === false)
		{
			ACCU = r1 instanceof Scope[305][4]
			if (r1 instanceof Scope[305][4])
			{
				ACCU = r1
			}
			else
			{
				ACCU = r1["nodes"]
			}
		}
		else
		{
			r3 = this["nodes"]
			ACCU = r3["length"]
			if (r3["length"])
			{
				ACCU = this
			}
			else
			{
				r4 = Scope[303][30](r0)
				ACCU = r1 instanceof Scope[305][4]
				if (r1 instanceof Scope[305][4])
				{
					[0][0] = r1
					ACCU = [0]
				}
				else
				{
					ACCU = r1["nodes"]
				}
				r5 = ACCU
				ACCU = Scope[305][4]
				ACCU = new Scope[305][4](r4, r5)
			}
		}
		return ACCU
	}
	if (!r0 === false)
	{
		r3 = this["nodes"]
		if (r3["length"])
		{
			return this
		}
	}
	return undefined
}
function func_unknown_557548(a0)
{
	r1 = "if("
	r1 = (r1 + String(this["condition"]))
	r1 = (r1 + ")")
	r3 = this
	r4 = a0
	r0 = (r1 + Scope[305][2]["render"](r3, r4))
	if (this["else"])
	{
		r2 = "else"
		r4 = this["else"]
		r3 = r4["render"]
		r1 = r0
		r0 = (r0 + (r2 + r3(a0)))
	}
	return r0
}
function func_unknown_557510(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a1
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["condition"] = a0
	return this
}
function func_unknown_557448()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_557429()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_557384(a0)
{
	r0 = "{"
	r0 = (r0 + a0["_n"])
	r2 = this
	r3 = a0
	r0 = (r0 + Scope[304][2]["render"](r2, r3))
	r0 = (r0 + "}")
	return (r0 + a0["_n"])
}
function func_unknown_557360()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_557307()
{
	r1 = this["nodes"]
	r0 = r1[<invalid-map:75646572]
	r3 = {}
	return r0(func_unknown_557335, r3)
}
function func_unknown_557335(a0, a1)
{
	r2 = a1["names"]
	return Scope[303][26](a0, r2)
}
function func_unknown_557147(a0, a1)
{
	r0 = this["nodes"]
	r1 = r0["length"]
	while (true)
	{
		r3 = Number(r1)
		Number(r1)--
		r1 = Number(r1)
		if (!r3) break
		r2 = r0[r1]
		r3 = r2["optimizeNames"]
		if (r3(a0, a1)) continue
		r5 = r2["names"]
		ACCU = Scope[303][29](a0, r5)
		r3 = r0[<invalid-map:696c7073]
		ACCU = r3(r1, 1)
	}
	r3 = r0["length"]
	ACCU = r3 > 0
	if (r3 > 0)
	{
		ACCU = this
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_556962()
{
	r0 = this["nodes"]
	r1 = r0["length"]
	while (true)
	{
		r3 = Number(r1)
		Number(r1)--
		r1 = Number(r1)
		if (!r3) break
		r4 = r0[r1]
		r3 = r4["optimizeNodes"]
		r2 = r3()
		if (Array[<invalid-map:72417369](r2))
		{
			r3 = r0[<invalid-map:696c7073]
			r4 = r0
			r5 = r1
			r7 = r2
			ACCU = r3.call(r4, r5, 1, ...r7)
			continue
		}
		if (r2)
		{
			r0[r1] = r2
			ACCU = r2
			continue
		}
		r3 = r0[<invalid-map:696c7073]
		ACCU = r3(r1, 1)
	}
	r3 = r0["length"]
	ACCU = r3 > 0
	if (r3 > 0)
	{
		ACCU = this
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_556893(a0)
{
	r0 = Scope[303]
	Scope[321][2] = a0
	r2 = this["nodes"]
	r1 = r2[<invalid-map:75646572]
	r4 = ""
	return r1(func_unknown_556922, r4)
}
function func_unknown_556922(a0, a1)
{
	r1 = a1["render"]
	return (a0 + r1(Scope[321][2]))
}
function func_unknown_556859(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = []
	}
	else
	{
		ACCU = a0
	}
	r2 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = r0
	r5 = r8
	if (!r7)
	{
		ACCU = r6
		r5 = new r5(r0)
	}
	ACCU = this
	this = r5
	this["nodes"] = r2
	return this
}
function func_unknown_556765()
{
	r0 = this["code"]
	if (r0 instanceof Scope[303][3]["_CodeOrName"])
	{
		r0 = this["code"]
		ACCU = r0["names"]
	}
	else
	{
	}
	return {}
}
function func_unknown_556711(a0, a1)
{
	r2 = this["code"]
	r3 = a0
	r4 = a1
	this["code"] = Scope[303][28](r2, r3, r4)
	return this
}
function func_unknown_556662()
{
	ACCU = String(this["code"])
	if (String(this["code"]))
	{
		ACCU = this
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_556616(a0)
{
	r0 = a0["_n"]
	r1 = String(this["code"])
	r1 = (r1 + ";")
	return (r1 + r0)
}
function func_unknown_556586(a0)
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
	this["code"] = a0
	return this
}
function func_unknown_556529()
{
	r0 = this["error"]
	return r0["names"]
}
function func_unknown_556480(a0)
{
	r0 = a0["_n"]
	r1 = "throw"
	r1 = (r1 + String(this["error"]))
	r1 = (r1 + ";")
	return (r1 + r0)
}
function func_unknown_556449(a0)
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
	this["error"] = a0
	return this
}
function func_unknown_556360(a0)
{
	r0 = a0["_n"]
	r1 = "break"
	ACCU = this["label"]
	if (this["label"])
	{
		r2 = ""
		ACCU = (r2 + String(this["label"]))
	}
	else
	{
		ACCU = ""
	}
	r1 = (r1 + String(ACCU))
	r1 = (r1 + ";")
	return (r1 + r0)
}
function func_unknown_556315(a0)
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
	this["label"] = a0
	this["names"] = {}
	return this
}
function func_unknown_556251(a0)
{
	r0 = a0["_n"]
	r1 = String(this["label"])
	r1 = (r1 + ":")
	return (r1 + r0)
}
function func_unknown_556206(a0)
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
	this["label"] = a0
	this["names"] = {}
	return this
}
function func_unknown_556120(a0)
{
	r0 = a0["_n"]
	r1 = String(this["lhs"])
	r1 = (r1 + "")
	r1 = (r1 + String(this["op"]))
	r1 = (r1 + "=")
	r1 = (r1 + String(this["rhs"]))
	r1 = (r1 + ";")
	return (r1 + r0)
}
function func_unknown_556079(a0, a1, a2, a3)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = a2
	r7 = a3
	r8 = r0
	r4 = r10
	if (!r9)
	{
		ACCU = r8
		r4 = new r4(r5, r6, r7)
	}
	ACCU = this
	this = r4
	this["op"] = a1
	return this
}
function func_unknown_555967()
{
	r1 = this["lhs"]
	r2 = Scope[303][3]
	if (r1 instanceof Scope[303][3]["Name"])
	{
		ACCU = {}
	}
	else
	{
		r2 = this["lhs"]
		r2 = r2["names"]
	}
	r0 = { ...r2 }
	r3 = this["rhs"]
	return Scope[303][27](r0, r3)
}
function func_unknown_555845(a0, a1)
{
	r0 = this["lhs"]
	if (!r0 instanceof Scope[303][3]["Name"])
	r1 = this["lhs"]
		|| (a0[r1["str"]])
		|| (this["sideEffects"])
	{
		r2 = this["rhs"]
		r3 = a0
		r4 = a1
		this["rhs"] = Scope[303][28](r2, r3, r4)
		return this
	}
	return undefined
}
function func_unknown_555786(a0)
{
	r0 = a0["_n"]
	r1 = String(this["lhs"])
	r1 = (r1 + " =")
	r1 = (r1 + String(this["rhs"]))
	r1 = (r1 + ";")
	return (r1 + r0)
}
function func_unknown_555721(a0, a1, a2)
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
	this["lhs"] = a0
	this["rhs"] = a1
	this["sideEffects"] = a2
	return this
}
function func_unknown_555629()
{
	r0 = this["rhs"]
	if (r0 instanceof Scope[303][3]["_CodeOrName"])
	{
		r0 = this["rhs"]
		ACCU = r0["names"]
	}
	else
	{
	}
	return {}
}
function func_unknown_555545(a0, a1)
{
	r1 = this["name"]
	if (a0[r1["str"]])
	{
		if (this["rhs"])
		{
			r2 = this["rhs"]
			r3 = a0
			r4 = a1
			r1 = Scope[303][28](r2, r3, r4)
			this["rhs"] = Scope[303][28](r2, r3, r4)
			ACCU = r1
		}
		return this
	}
	return undefined
}
function func_unknown_555404(a0)
{
	r0 = a0["es5"]
	r1 = a0["_n"]
	ACCU = r0
	if (r0)
	{
		ACCU = Scope[303][4]["varKinds"]["var"]
	}
	else
	{
		ACCU = this["varKind"]
	}
	r2 = ACCU
	ACCU = this["rhs"]
	if (this["rhs"] == undefined)
	{
		ACCU = ""
	}
	else
	{
		r4 = " ="
		ACCU = (r4 + String(this["rhs"]))
	}
	r3 = ACCU
	r4 = String(r2)
	r4 = (r4 + "")
	r4 = (r4 + String(this["name"]))
	r4 = (r4 + String(r3))
	r4 = (r4 + ";")
	return (r4 + r1)
}
function func_unknown_555342(a0, a1, a2)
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
	this["varKind"] = a0
	this["name"] = a1
	this["rhs"] = a2
	return this
}
function func_unknown_555294(a0, a1)
{
	return this
}
function func_unknown_555266()
{
	return this
}
function func_unknown_555245()
{
	return undefined
}
function func_unknown_554993()
{
	return Scope[303][6]["varKinds"]
}
function func_unknown_554901()
{
	return Scope[303][6]["ValueScopeName"]
}
function func_unknown_554807()
{
	return Scope[303][6]["ValueScope"]
}
function func_unknown_554722()
{
	return Scope[303][6]["Scope"]
}
function func_unknown_554634()
{
	return Scope[303][5]["Name"]
}
function func_unknown_554550()
{
	return Scope[303][5]["regexpCode"]
}
function func_unknown_554461()
{
	return Scope[303][5][<invalid-map:69727473]
}
function func_unknown_554371()
{
	return Scope[303][5]["getProperty"]
}
function func_unknown_554287()
{
	return Scope[303][5]["nil"]
}
function func_unknown_554205()
{
	return Scope[303][5]["strConcat"]
}
function func_unknown_554123()
{
	return Scope[303][5]["str"]
}
function func_unknown_554049()
{
	return Scope[303][5]["_"]
}
function func_unknown_565392(a0)
{
	ACCU = a0 instanceof Scope[303][3]["Name"]
	if (a0 instanceof Scope[303][3]["Name"])
	{
		ACCU = a0
	}
	else
	{
		ACCU = Scope[303][3]["_"](<TemplateObjectDescription, a0)
	}
	return ACCU
}
function func_unknown_565311(a0)
{
	r0 = Scope[303]
	Scope[322][2] = a0
	return func_unknown_565321
}
function func_unknown_565321(a0, a1)
{
	ACCU = a0 === Scope[303][3]["nil"]
	if (a0 === Scope[303][3]["nil"])
	{
		ACCU = a1
	}
	else
	{
		ACCU = a1 === Scope[303][3]["nil"]
		if (a1 === Scope[303][3]["nil"])
		{
			ACCU = a0
		}
		else
		{
			r2 = Scope[303][33](a0)
			r4 = Scope[303][33](a1)
			ACCU = Scope[303][3]["_"](<TemplateObjectDescription, r2, Scope[322][2], r4)
		}
	}
	return ACCU
}
function func_unknown_565268()
{
	r1 = ...
	r0 = ...
	r2 = r0[<invalid-map:75646572]
	return r2(Scope[303][32])
}
function func_unknown_565198()
{
	r1 = ...
	r0 = ...
	r2 = r0[<invalid-map:75646572]
	return r2(Scope[303][31])
}
function func_unknown_565071(a0)
{
	if (typeof(a0) == "boolean")
		|| (typeof(a0) == "number")
	ACCU = a0
		|| (a0 == null)
	{
		ACCU = !(a0)
	}
	else
	{
		r2 = Scope[303][33](a0)
		ACCU = Scope[303][3]["_"](<TemplateObjectDescription, r2)
	}
	return ACCU
}
function func_unknown_565013(a0, a1)
{
	if (!a1 == undefined)
	{
		r3 = Generator(ToObject(a1))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r0 = r3.next().value
			r2 = r3.next().value
			ACCU = r0
			//GetEnumeratedKeyedProperty
			r9 = r0
			r8 = a0
			if (!r0)
			{
				ACCU = 0
			}
			r10 = ACCU
			//GetEnumeratedKeyedProperty
			if (r2) continue
			r8[r9] = (r10 - 0)
			ACCU = GeneratorStep(r7)
		}
	}
	return undefined
}
function func_unknown_564607(a0, a1, a2)
{
	r1 = Scope[303]
	Scope[323][3] = a1
	Scope[323][2] = a2
	Scope[323][4] = func_unknown_564813
	if (a0 instanceof Scope[303][3]["Name"])
	{
		return Scope[323][4](a0)
	}
	if (!func_unknown_564898(a0))
	{
		return a0
	}
	r4 = a0["_items"]
	r3 = r4[<invalid-map:75646572]
	r6 = []
	r3 = r3(func_unknown_564704, r6)
	ACCU = Scope[303][3]["_Code"]
	return new Scope[303][3]["_Code"](r3)
}
function func_unknown_564704(a0, a1)
{
	if (a1 instanceof Scope[303][3]["Name"])
	{
		a1 = Scope[323][4](a1)
	}
	if (a1 instanceof Scope[303][3]["_Code"])
	{
		r0 = a0[<invalid-map:68737570]
		r2 = a1["_items"]
		r1 = a0
		ACCU = r0.call(r1, ...r2)
	}
	else
	{
		r0 = a0[<invalid-map:68737570]
		ACCU = r0(a1)
	}
	return a0
}
function func_unknown_564898(a0)
{
	ACCU = a0 instanceof Scope[303][3]["_Code"]
	if (a0 instanceof Scope[303][3]["_Code"])
	{
		r1 = a0["_items"]
		r0 = r1[<invalid-map:656d6f73]
		ACCU = r0(func_unknown_564945)
	}
	return ACCU
}
function func_unknown_564945(a0)
{
	ACCU = a0 instanceof Scope[303][3]["Name"]
	if (a0 instanceof Scope[303][3]["Name"])
	{
		ACCU = Scope[323][3][a0["str"]] === 1
		if (Scope[323][3][a0["str"]] === 1)
		{
			ACCU = !(Scope[323][2][a0["str"]] === undefined)
		}
	}
	return ACCU
}
function func_unknown_564813(a0)
{
	if (Scope[323][2][a0["str"]] == undefined)
	ACCU = Scope[323][3][a0["str"]] === 1
		|| (!Scope[323][3][a0["str"]] === 1)
	{
		ACCU = a0
	}
	else
	{
		delete Scope[323][3][a0["str"]]
		ACCU = Scope[323][2][a0["str"]]
	}
	return ACCU
}
function func_unknown_564542(a0, a1)
{
	ACCU = a1 instanceof Scope[303][3]["_CodeOrName"]
	if (a1 instanceof Scope[303][3]["_CodeOrName"])
	{
		r2 = a1["names"]
		ACCU = Scope[303][26](a0, r2)
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_564475(a0, a1)
{
	if (!a1 == undefined)
	{
		r3 = Generator(ToObject(a1))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r0 = r3.next().value
			r2 = r3.next().value
			ACCU = r0
			//GetEnumeratedKeyedProperty
			r9 = r0
			r8 = a0
			if (!r0)
			{
				ACCU = 0
			}
			r10 = ACCU
			//GetEnumeratedKeyedProperty
			if (r2) continue
			r8[r9] = (r10 + 0)
			ACCU = GeneratorStep(r7)
		}
	}
	return a0
}
function func_unknown_551188(a0)
{
	r2 = Scope[1]
	Scope[324][2] = a0
	Scope[324][3] = null
	Scope[324][4] = null
	Scope[324][6] = null
	Scope[324][7] = null
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[324][2], r6, {"value": <true})
	r8 = undefined
	Scope[324][2]["UsedValueState"] = undefined
	Scope[324][2]["varKinds"] = r8
	Scope[324][2]["Scope"] = r8
	Scope[324][2]["ValueScopeName"] = r8
	Scope[324][2]["ValueScope"] = r8
	Scope[324][3] = Scope[1][796]
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_551358, Error)
	Scope[324][4] = func_unknown_551358
	ACCU = Scope[324][5]
	if (!Scope[324][5])
	{
		Scope[324][5] = {}
		r5 = {}
		Scope[324][2]["UsedValueState"] = {}
		ACCU = r5
	}
	r4 = ACCU
	ACCU = func_unknown_551443(r4)
	r6 = "const"
	ACCU = Scope[324][3]["Name"]
	{"const": <uninitialized_value, "let": <uninitialized_value, "var": <uninitialized_value}["const"] = new Scope[324][3]["Name"](r6)
	r6 = "let"
	ACCU = Scope[324][3]["Name"]
	{"const": <uninitialized_value, "let": <uninitialized_value, "var": <uninitialized_value}["let"] = new Scope[324][3]["Name"](r6)
	r6 = "var"
	ACCU = Scope[324][3]["Name"]
	{"const": <uninitialized_value, "let": <uninitialized_value, "var": <uninitialized_value}["var"] = new Scope[324][3]["Name"](r6)
	Scope[324][2]["varKinds"] = {"const": <uninitialized_value, "let": <uninitialized_value, "var": <uninitialized_value}
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_551633, null, func_unknown_551713, func_unknown_551763, func_unknown_551811, func_unknown_551893)
	Scope[324][2]["Scope"] = func_unknown_551633
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_552196, Scope[324][3]["Name"], func_unknown_552233)
	Scope[324][6] = func_unknown_552196
	Scope[324][2]["ValueScopeName"] = Scope[324][6]
	Scope[324][7] = Scope[324][3]["_"](<TemplateObjectDescription)
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_552392, func_unknown_551633, func_unknown_552480, func_unknown_552506, func_unknown_552548, func_unknown_552932, func_unknown_552992, func_unknown_553165, func_unknown_553330)
	Scope[324][2]["ValueScope"] = func_unknown_552392
	return undefined
}
function func_unknown_553330(a0, a1, a2, a3)
{
	r6 = Scope[324]
	Scope[325][2] = this
	Scope[325][3] = null
	Scope[325][4] = null
	r0 = a0
	Scope[325][3] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a2
	}
	r1 = ACCU
	Scope[325][4] = a3
	r7 = Scope[325]
	Scope[326][2] = null
	r8 = Scope[324][3]
	Scope[326][2] = Scope[324][3]["nil"]
	if (!r0 == undefined)
	{
		r8 = Generator(ToObject(r0))
		r12 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r8.next().value == undefined) continue
			r2 = r8.next().value
			r4 = r8.next().value
			r13 = Scope[326]
			Scope[327][2] = null
			//GetEnumeratedKeyedProperty
			r5 = r2
			if (!r2)
			{
				ACCU = Scope[326]
				continue
			}
			ACCU = r4
			//GetEnumeratedKeyedProperty
			r14 = r1
			r15 = r4
			if (!r4)
			{
				ACCU = new Map(r0)
			}
			r16 = ACCU
			r14[r15] = ACCU
			Scope[327][2] = r16
			r14 = r5[<invalid-map:45726f66]
			ACCU = r14(func_unknown_553438)
			ACCU = Scope[326]
			ACCU = GeneratorStep(r12)
		}
	}
	return Scope[326][2]
}
function func_unknown_553438(a0)
{
	if (Scope[327][2]["has"](a0))
	{
		return undefined
	}
	ACCU = Scope[327][2]["set"](a0, Scope[324][5]["Started"])
	r0 = Scope[325][3](a0)
	if (Scope[325][3](a0))
	{
		ACCU = Scope[325][2]["opts"]["es5"]
		if (Scope[325][2]["opts"]["es5"])
		{
			ACCU = Scope[324][2]["varKinds"]["var"]
		}
		else
		{
			ACCU = Scope[324][2]["varKinds"]["const"]
		}
		r1 = ACCU
		r5 = r1
		r6 = a0
		r7 = r0
		Scope[326][2] = Scope[324][3]["_"](<TemplateObjectDescription, Scope[326][2], r5, r6, r7, Scope[325][2]["opts"]["_n"])
	}
	else
	{
		ACCU = Scope[325][4] == null
		if (Scope[325][4] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[325][4](a0)
		}
		r0 = ACCU
		if (ACCU)
		{
			r5 = r0
			Scope[326][2] = Scope[324][3]["_"](<TemplateObjectDescription, Scope[326][2], r5, Scope[325][2]["opts"]["_n"])
		}
		else
		{
			ACCU = Scope[324][4]
			throw new Scope[324][4](r0)
		}
	}
	ACCU = Scope[327][2]["set"](a0, Scope[324][5]["Completed"])
	return undefined
}
function func_unknown_553165(a0, a1, a2)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = this["_values"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r1 = a1
	r2 = a2
	r3 = this["_reduceValues"]
	r4 = this
	r5 = r0
	r7 = a1
	r8 = a2
	return r3(r5, func_unknown_553214, r7, r8)
}
function func_unknown_553214(a0)
{
	if (a0["value"] == undefined)
	{
		r1 = "CodeGen: name \""
		r1 = (r1 + String(a0))
		r1 = (r1 + "\" has no value")
		ACCU = Error
		throw new Error(r1)
	}
	r0 = a0["value"]
	return r0["code"]
}
function func_unknown_552992(a0, a1)
{
	r1 = Scope[324]
	Scope[328][2] = null
	Scope[328][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = this["_values"]
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	r2 = this["_reduceValues"]
	return r2(r0, func_unknown_553039)
}
function func_unknown_553039(a0)
{
	if (a0["scopePath"] == undefined)
	{
		r1 = "CodeGen: name \""
		r1 = (r1 + String(a0))
		r1 = (r1 + "\" has no value")
		ACCU = Error
		throw new Error(r1)
	}
	r3 = a0["scopePath"]
	return Scope[324][3]["_"](<TemplateObjectDescription, Scope[328][2], r3)
}
function func_unknown_552932(a0, a1)
{
	r1 = this["_values"]
	r0 = r1[a0]
	if (r1[a0])
	{
		r1 = r0["get"]
		return r1(a1)
	}
	return undefined
}
function func_unknown_552548(a0, a1)
{
	if (a1["ref"] == undefined)
	{
		r9 = "CodeGen: ref must be passed in value"
		ACCU = Error
		throw new Error(r9)
	}
	r8 = this["toName"]
	r1 = r8(a0)
	r2 = r1["prefix"]
	r0 = a1["key"]
	if (!a1["key"] == null)
	ACCU = r0
		&& (!r0 == undefined)
	{
		ACCU = r0
	}
	else
	{
		ACCU = a1["ref"]
	}
	r3 = ACCU
	r8 = this["_values"]
	r4 = r8[r2]
	if (r8[r2])
	{
		r8 = r4["get"]
		r7 = r8(r3)
		if (r8(r3))
		{
			return r7
		}
	}
	else
	{
		r8 = this["_values"]
		r10 = new Map(r0)
		r8[r2] = new Map(r0)
		r4 = r10
		ACCU = r4
	}
	r8 = r4["set"]
	ACCU = r8(r3, r1)
	r8 = this["_scope"]
	ACCU = r8[r2]
	if (!r8[r2])
	{
		r8 = this["_scope"]
		r10 = []
		r8[r2] = []
		ACCU = r10
	}
	r5 = ACCU
	r6 = r5["length"]
	r5[r6] = a1["ref"]
	r8 = r1["setValue"]
	{"property": <uninitialized_value, "itemIndex": <uninitialized_value}["property"] = r2
	{"property": <uninitialized_value, "itemIndex": <uninitialized_value}["itemIndex"] = r6
	ACCU = r8(a1, {"property": <uninitialized_value, "itemIndex": <uninitialized_value})
	return r1
}
function func_unknown_552506(a0)
{
	r2 = this["_newName"]
	r2 = r2(a0)
	ACCU = Scope[324][6]
	r1 = a0
	return new Scope[324][6](r1, r2)
}
function func_unknown_552480()
{
	return this["_scope"]
}
function func_unknown_552392(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["_values"] = {}
	this["_scope"] = a0["scope"]
	r4 = { ...a0 }
	ACCU = a0["lines"]
	r3 = this
	if (a0["lines"])
	{
		ACCU = Scope[324][7]
	}
	else
	{
		ACCU = Scope[324][3]["nil"]
	}
	r4["_n"] = ACCU
	r3["opts"] = r4
	return this
}
function func_unknown_552233(a0, a1)
{
	r0 = a0
	r1 = a1["property"]
	r2 = a1["itemIndex"]
	this["value"] = a0
	ACCU = Scope[324][3]["Name"]
	r6 = new Scope[324][3]["Name"](r1)
	r7 = r2
	this["scopePath"] = Scope[324][3]["_"](<TemplateObjectDescription, r6, r7)
	return undefined
}
function func_unknown_552196(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a1
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["prefix"] = a0
	return this
}
function func_unknown_551893(a0)
{
	r0 = this["_parent"]
	if (this["_parent"] == null)
	ACCU = r0
		|| (r0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["_prefixes"]
	}
	r1 = ACCU
	if (!ACCU == null)
		&& (!r1 == undefined)
	r2 = r1["has"]
		&& (r2(a0))
		|| (this["_prefixes"])
	r3 = this["_prefixes"]
	r2 = r3["has"]
		&& (!r2(a0))
	{
		r3 = "CodeGen: prefix \""
		r3 = (r3 + String(a0))
		r3 = (r3 + "\" is not allowed in this scope")
		ACCU = Error
		throw new Error(r3)
	}
	r2 = this["_names"]
	{"prefix": <uninitialized_value, "index": 0}["prefix"] = a0
	r2[a0] = {"prefix": <uninitialized_value, "index": 0}
	return {"prefix": <uninitialized_value, "index": 0}
}
function func_unknown_551811(a0)
{
	r1 = this["_names"]
	ACCU = r1[a0]
	if (!r1[a0])
	{
		r1 = this["_nameGroup"]
		ACCU = r1(a0)
	}
	r0 = ACCU
	r1 = String(a0)
	r3 = Number(r0["index"])
	Number(r0["index"])++
	r4 = Number(r0["index"])
	r0["index"] = Number(r0["index"])
	return (r1 + String(r3))
}
