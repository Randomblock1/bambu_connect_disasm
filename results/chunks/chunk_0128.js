function func_unknown_849115(a0)
{
	if (a0 == null)
	{
		return false
	}
	r2 = 0
	r3 = a0["length"]
	r4 = Scope[1][1577]
	r1 = 0
	while (true)
	{
		if (!r1 < r3) break
		r5 = r4[<invalid-map:65646e69]
		r7 = a0[<invalid-map:72616863]
		r7 = r7(r1)
		r0 = r5(r7)
		if (r0 > 64) continue
		if (r0 < 0)
		{
			return false
		}
		r2 = (r2 + 6)
		r1++
		r1 = r1
	}
	r5 = (r2 % 8)
	return r5 === 0
}
function func_unknown_848926(a0)
{
	ACCU = a0 === "<<"
	if (!a0 === "<<")
	{
		ACCU = a0 === null
	}
	return ACCU
}
function func_unknown_848768(a0)
{
	r0 = a0[<invalid-map:53496f74]
	return r0()
}
function func_unknown_848345(a0)
{
	r7 = 0
	r8 = null
	r0 = Scope[1][1575]["exec"](a0)
	if (Scope[1][1575]["exec"](a0) === null)
	{
		r0 = Scope[1][1576]["exec"](a0)
	}
	if (r0 == null)
	{
		r13 = "Date resolve error"
		ACCU = Error
		throw new Error(r13)
	}
	r1 = Number(r0[1])
	r2 = (Number(r0[2]) - 1)
	r3 = Number(r0[3])
	if (!r0[4])
	{
		r15 = r1
		r16 = r2
		r17 = r3
		r13 = Date["UTC"](r15, r16, r17)
		ACCU = Date
		return new Date(r13)
	}
	r4 = Number(r0[4])
	r5 = Number(r0[5])
	r6 = Number(r0[6])
	if (r0[7])
	{
		r13 = r0[7]
		r12 = r13[<invalid-map:63696c73]
		r7 = r12(0, 3)
		while (true)
		{
			r12 = r7["length"]
			if (!r12 < 3) break
			r12 = r7
			r7 = (r7 + "0")
		}
		r7 = Number(r7)
	}
	if (r0[9])
	{
		r9 = Number(r0[10])
		ACCU = r0[11]
		if (!r0[11])
		{
			ACCU = 0
		}
		r10 = Number(ACCU)
		r12 = (r9 * 60)
		r8 = ((r12 + r10) * 60000)
		r12 = r0[9]
		if (r12 === "-")
		{
			r8 = (-r8)
		}
	}
	r15 = r1
	r16 = r2
	r17 = r3
	r18 = r4
	r19 = r5
	r20 = r6
	r21 = r7
	r13 = Date["UTC"](r15, r16, r17, r18, r19, r20, r21)
	ACCU = Date
	r11 = new Date(r13)
	if (r8)
	{
		r12 = r11[<invalid-map:54746573]
		r14 = r11[<invalid-map:54746567]
		r14 = r14()
		r14 = (r14 - r8)
		ACCU = r12(r14)
	}
	return r11
}
function func_unknown_848274(a0)
{
	ACCU = a0
	if (a0 == null)
	{
		ACCU = false
	}
	else
	{
		ACCU = !(Scope[1][1575]["exec"](a0) === null)
		if (!!(Scope[1][1575]["exec"](a0) === null))
		{
			ACCU = !(Scope[1][1576]["exec"](a0) === null)
		}
	}
	return ACCU
}
function func_unknown_847720(a0)
{
	r0 = Object["prototype"]["toString"][<invalid-map:6c6c6163](a0)
	ACCU = r0 === "[object Number]"
	if (r0 === "[object Number]")
	{
		r0 = (a0 % 1)
		ACCU = !(r0 === 0)
		if (!!(r0 === 0))
		{
			ACCU = Scope[1][1572]["isNegativeZero"](a0)
		}
	}
	return ACCU
}
function func_unknown_847218(a0, a1)
{
	if (<invalid-map:614e7369(a0))
	{
		r1 = a1
		switch ()
		case a1 === "lowercase":
		{
			return ".nan"
		}
		case r1 === "uppercase":
		{
			return ".NAN"
		}
		case r1 === "camelcase":
		{
			return ".NaN"
		}
		default:
		{}
	}
	else
	{
		if (Number[<invalid-map:49534f50] === a0)
		{
			r1 = a1
			switch ()
			case a1 === "lowercase":
			{
				return ".inf"
			}
			case r1 === "uppercase":
			{
				return ".INF"
			}
			case r1 === "camelcase":
			{
				return ".Inf"
			}
			default:
			{}
		}
		else
		{
			if (Number[<invalid-map:4147454e] === a0)
			{
				r1 = a1
				switch ()
				case a1 === "lowercase":
				{
					return "-.inf"
				}
				case r1 === "uppercase":
				{
					return "-.INF"
				}
				case r1 === "camelcase":
				{
					return "-.Inf"
				}
				default:
				{}
			}
			else
			{
				if (Scope[1][1572]["isNegativeZero"](a0))
				{
					return "-0.0"
				}
			}
		}
	}
	r1 = a0["toString"]
	r0 = r1(10)
	ACCU = Scope[1][1574][<invalid-map:74736574](r0)
	if (Scope[1][1574][<invalid-map:74736574](r0))
	{
		r1 = r0[<invalid-map:6c706572]
		r3 = "e"
		r4 = ".e"
		ACCU = r1(r3, r4)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_846973(a0)
{
	r3 = a0[<invalid-map:6c706572]
	r5 = /_/g
	r6 = ""
	r3 = r3(r5, r6)
	r2 = r3[<invalid-map:6f4c6f74]
	r0 = r2()
	r2 = r0[0]
	ACCU = r2 === "-"
	if (r2 === "-")
	{
		ACCU = -1
	}
	else
	{
		ACCU = 1
	}
	r1 = ACCU
	r3 = "+-"
	r2 = r3[<invalid-map:65646e69]
	r4 = r0[0]
	r2 = r2(r4)
	if (r2 >= 0)
	{
		r2 = r0[<invalid-map:63696c73]
		r0 = r2(1)
	}
	ACCU = r0 === ".inf"
	if (r0 === ".inf")
	{
		ACCU = r1 === 1
		if (r1 === 1)
		{
			ACCU = Number[<invalid-map:49534f50]
		}
		else
		{
			ACCU = Number[<invalid-map:4147454e]
		}
	}
	else
	{
		ACCU = r0 === ".nan"
		if (r0 === ".nan")
		{
			ACCU = NaN
		}
		else
		{
			ACCU = (r1 * <invalid-map:73726170(r0, 10))
		}
	}
	return ACCU
}
function func_unknown_846906(a0)
{
	ACCU = a0 === null
	if (!a0 === null)
	{
		ACCU = !(Scope[1][1573][<invalid-map:74736574](a0))
		if (!!(Scope[1][1573][<invalid-map:74736574](a0)))
		{
			r0 = a0[(a0["length"] - 1)]
			ACCU = r0 === "_"
		}
	}
	return !(ACCU)
}
function func_unknown_846098(a0)
{
	r0 = Object["prototype"]["toString"][<invalid-map:6c6c6163](a0)
	ACCU = r0 === "[object Number]"
	if (r0 === "[object Number]")
	{
		r0 = (a0 % 1)
		ACCU = r0 === 0
		if (r0 === 0)
		{
			ACCU = !(Scope[1][1568]["isNegativeZero"](a0))
		}
	}
	return ACCU
}
function func_unknown_845765(a0)
{
	r0 = a0
	r1 = 1
	r3 = a0[<invalid-map:65646e69]
	r5 = "_"
	r3 = r3(r5)
	if (!(r3 === -1))
	{
		r3 = r0[<invalid-map:6c706572]
		r5 = /_/g
		r6 = ""
		r0 = r3(r5, r6)
	}
	r2 = r0[0]
	ACCU = r2 === "-"
	if (!r2 === "-")
	{
		ACCU = r2 === "+"
	}
	if (ACCU)
	{
		if (r2 === "-")
		{
			r1 = -1
		}
		r3 = r0[<invalid-map:63696c73]
		r0 = r3(1)
		r2 = r0[0]
	}
	if (r0 === "0")
	{
		return 0
	}
	if (r2 === "0")
	{
		r3 = r0[1]
		if (r3 === "b")
		{
			r5 = r0[<invalid-map:63696c73]
			r5 = r5(2)
			return (r1 * <invalid-map:73726170(r5, 2))
		}
		r3 = r0[1]
		if (r3 === "x")
		{
			r5 = r0[<invalid-map:63696c73]
			r5 = r5(2)
			return (r1 * <invalid-map:73726170(r5, 16))
		}
		r3 = r0[1]
		if (r3 === "o")
		{
			r5 = r0[<invalid-map:63696c73]
			r5 = r5(2)
			return (r1 * <invalid-map:73726170(r5, 8))
		}
	}
	return (r1 * <invalid-map:73726170(r0, 10))
}
function func_unknown_845192(a0)
{
	if (a0 == null)
	{
		return false
	}
	r0 = a0["length"]
	r1 = 0
	r2 = false
	if (!r0)
	{
		return false
	}
	r3 = a0[0]
	ACCU = r3 === "-"
	if (!r3 === "-")
	{
		ACCU = r3 === "+"
	}
	if (ACCU)
	{
		0++
		r1 = 0
		r3 = a0[0]
	}
	if (r3 === "0")
	{
		r4 = (r1 + 1)
		if (r4 === r0)
		{
			return true
		}
		ACCU = r1
		r1++
		r1 = r1
		r3 = a0[ACCU]
		if (r3 === "b")
		{
			r1++
			r1 = r1
			while (true)
			{
				if (!r1 < r0) break
				r3 = a0[r1]
				if (r3 === "_") continue
				if (!r3 === "0")
				{
					if (!r3 === "1")
					{
						return false
					}
				}
				r2 = true
				r1++
				r1 = r1
			}
			ACCU = r2
			if (r2)
			{
				ACCU = !(r3 === "_")
			}
			return ACCU
		}
		if (r3 === "x")
		{
			r1++
			r1 = r1
			while (true)
			{
				if (!r1 < r0) break
				r3 = a0[r1]
				if (r3 === "_") continue
				r5 = a0[<invalid-map:72616863]
				r5 = r5(r1)
				if (!Scope[1][1569](r5))
				{
					return false
				}
				r2 = true
				r1++
				r1 = r1
			}
			ACCU = r2
			if (r2)
			{
				ACCU = !(r3 === "_")
			}
			return ACCU
		}
		if (r3 === "o")
		{
			r1++
			r1 = r1
			while (true)
			{
				if (!r1 < r0) break
				r3 = a0[r1]
				if (r3 === "_") continue
				r5 = a0[<invalid-map:72616863]
				r5 = r5(r1)
				if (!Scope[1][1570](r5))
				{
					return false
				}
				r2 = true
				r1++
				r1 = r1
			}
			ACCU = r2
			if (r2)
			{
				ACCU = !(r3 === "_")
			}
			return ACCU
		}
	}
	if (r3 === "_")
	{
		return false
	}
	while (true)
	{
		if (!r1 < r0) break
		r3 = a0[r1]
		if (r3 === "_") continue
		r5 = a0[<invalid-map:72616863]
		r5 = r5(r1)
		if (!Scope[1][1571](r5))
		{
			return false
		}
		r2 = true
		r1++
		r1 = r1
	}
	ACCU = !(r2)
	if (!!(r2))
	{
		ACCU = r3 === "_"
	}
	return !(ACCU)
}
function func_unknown_845157(a0)
{
	ACCU = 48 <= a0
	if (48 <= a0)
	{
		ACCU = a0 <= 57
	}
	return ACCU
}
function func_unknown_845122(a0)
{
	ACCU = 48 <= a0
	if (48 <= a0)
	{
		ACCU = a0 <= 55
	}
	return ACCU
}
function func_unknown_845058(a0)
{
	ACCU = 48 <= a0
	if (48 <= a0)
	{
		ACCU = a0 <= 57
	}
	if (!ACCU)
	{
		ACCU = 65 <= a0
		if (65 <= a0)
		{
			ACCU = a0 <= 70
		}
		if (!ACCU)
		{
			if (97 <= a0)
			{
				ACCU = a0 <= 102
			}
		}
	}
	return ACCU
}
function func_unknown_844698(a0)
{
	r0 = Object["prototype"]["toString"][<invalid-map:6c6c6163](a0)
	return r0 === "[object Boolean]"
}
function func_unknown_844641(a0)
{
	ACCU = a0 === "true"
	if (!a0 === "true")
	{
		ACCU = a0 === "True"
		if (!a0 === "True")
		{
			ACCU = a0 === "TRUE"
		}
	}
	return ACCU
}
function func_unknown_844491(a0)
{
	if (a0 == null)
	{
		return false
	}
	r0 = a0["length"]
	ACCU = r0 === 4
	if (r0 === 4)
	{
		ACCU = a0 === "true"
		if (!a0 === "true")
		{
			if (!a0 === "True")
			{
				ACCU = a0 === "TRUE"
			}
		}
	}
	if (!ACCU)
	{
		ACCU = r0 === 5
		if (r0 === 5)
		{
			if (!a0 === "false")
			{
				if (!a0 === "False")
				{
					ACCU = a0 === "FALSE"
				}
			}
		}
	}
	return ACCU
}
function func_unknown_844160(a0)
{
	return a0 === null
}
function func_unknown_844134()
{
	return null
}
function func_unknown_844016(a0)
{
	if (a0 == null)
	{
		return true
	}
	r0 = a0["length"]
	ACCU = r0 === 1
	if (r0 === 1)
	{
		ACCU = a0 === "~"
	}
	if (!ACCU)
	{
		ACCU = r0 === 4
		if (r0 === 4)
		{
			if (!a0 === "null")
			{
				if (!a0 === "Null")
				{
					ACCU = a0 === "NULL"
				}
			}
		}
	}
	return ACCU
}
function func_unknown_842391(a0)
{
	r0 = this["extend"]
	return r0(a0)
}
function func_unknown_842088()
{
	r4 = Scope[1]
	r3 = unmapped(a0)
	r2 = func_unknown_842211
	Scope[888][2] = {"scalar": {}, "sequence": {}, "mapping": {}, "fallback": {}, "multi": {"scalar": [], "sequence": [], "mapping": [], "fallback": []}}
	r0 = 0
	r1 = r3["length"]
	while (true)
	{
		if (!r0 < r1) break
		r6 = r3[r0]
		r5 = r6[<invalid-map:45726f66]
		ACCU = r5(r2)
		r0 = (r0 + 1)
	}
	return Scope[888][2]
}
function func_unknown_842211(a0)
{
	if (a0["multi"])
	{
		ACCU = Scope[888][2]["multi"][a0["kind"]][<invalid-map:68737570](a0)
		ACCU = Scope[888][2]["multi"]["fallback"][<invalid-map:68737570](a0)
	}
	else
	{
		r1 = a0["tag"]
		r3 = a0["tag"]
		Scope[888][2]["fallback"][r3] = a0
		Scope[888][2][a0["kind"]][r1] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_841921(a0, a1)
{
	r0 = Scope[1]
	Scope[889][2] = []
	r2 = a0[a1]
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_841964)
	return Scope[889][2]
}
function func_unknown_841964(a0)
{
	r0 = Scope[889]
	Scope[890][2] = a0
	Scope[890][3] = Scope[889][2]["length"]
	ACCU = Scope[889][2][<invalid-map:45726f66](func_unknown_842001)
	Scope[889][2][Scope[890][3]] = Scope[890][2]
	return undefined
}
function func_unknown_842001(a0, a1)
{
	r0 = a0["tag"]
	if (r0 === Scope[890][2]["tag"])
	{
		r0 = a0["kind"]
		if (r0 === Scope[890][2]["kind"])
		{
			r0 = a0["multi"]
			if (r0 === Scope[890][2]["multi"])
			{
				Scope[890][3] = a1
			}
		}
	}
	return undefined
}
function func_unknown_841231(a0, a1)
{
	r0 = Scope[1]
	Scope[891][2] = a0
	if (!a1)
	{
	}
	a1 = {}
	r2 = Object["keys"](a1)
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_841279)
	this["options"] = a1
	this["tag"] = Scope[891][2]
	ACCU = a1["kind"]
	r1 = this
	if (!a1["kind"])
	{
		ACCU = null
	}
	r1["kind"] = ACCU
	ACCU = a1["resolve"]
	r1 = this
	if (!a1["resolve"])
	{
		ACCU = func_unknown_841470
	}
	r1["resolve"] = ACCU
	ACCU = a1["construct"]
	r1 = this
	if (!a1["construct"])
	{
		ACCU = func_unknown_841519
	}
	r1["construct"] = ACCU
	ACCU = a1["instanceOf"]
	r1 = this
	if (!a1["instanceOf"])
	{
		ACCU = null
	}
	r1["instanceOf"] = ACCU
	ACCU = a1["predicate"]
	r1 = this
	if (!a1["predicate"])
	{
		ACCU = null
	}
	r1["predicate"] = ACCU
	ACCU = a1["represent"]
	r1 = this
	if (!a1["represent"])
	{
		ACCU = null
	}
	r1["represent"] = ACCU
	ACCU = a1["representName"]
	r1 = this
	if (!a1["representName"])
	{
		ACCU = null
	}
	r1["representName"] = ACCU
	ACCU = a1["defaultStyle"]
	r1 = this
	if (!a1["defaultStyle"])
	{
		ACCU = null
	}
	r1["defaultStyle"] = ACCU
	ACCU = a1["multi"]
	r1 = this
	if (!a1["multi"])
	{
		ACCU = false
	}
	r1["multi"] = ACCU
	ACCU = a1["styleAliases"]
	r1 = this
	if (!a1["styleAliases"])
	{
		ACCU = null
	}
	r3 = ACCU
	r1["styleAliases"] = Scope[1][1562](r3)
	r3 = this["kind"]
	r1 = Scope[1][1561][<invalid-map:65646e69](r3)
	if (r1 === -1)
	{
		r2 = "Unknown kind \""
		r2 = (r2 + this["kind"])
		r2 = (r2 + "\" is specified for \"")
		r2 = (r2 + Scope[891][2])
		r2 = (r2 + "\" YAML type.")
		ACCU = Scope[1][1559]
		throw new Scope[1][1559](r2)
	}
	return undefined
}
function func_unknown_841519(a0)
{
	return a0
}
function func_unknown_841470()
{
	return true
}
function func_unknown_841279(a0)
{
	r0 = Scope[1][1560][<invalid-map:65646e69](a0)
	if (r0 === -1)
	{
		r1 = "Unknown option \""
		r1 = (r1 + a0)
		r1 = (r1 + "\" is met in definition of \"")
		r1 = (r1 + Scope[891][2])
		r1 = (r1 + "\" YAML type.")
		ACCU = Scope[1][1559]
		throw new Scope[1][1559](r1)
	}
	return undefined
}
function func_unknown_841109(a0)
{
	r0 = Scope[1]
	Scope[892][2] = a0
	Scope[892][3] = {}
	if (!(Scope[892][2] === null))
	{
		r2 = Object["keys"](Scope[892][2])
		r1 = r2[<invalid-map:45726f66]
		ACCU = r1(func_unknown_841170)
	}
	return Scope[892][3]
}
function func_unknown_841170(a0)
{
	r0 = Scope[892]
	Scope[893][2] = a0
	ACCU = Scope[892][2][Scope[893][2]][<invalid-map:45726f66](func_unknown_841195)
	return undefined
}
function func_unknown_841195(a0)
{
	r1 = String(a0)
	Scope[892][3][r1] = Scope[893][2]
	return undefined
}
function func_unknown_839907(a0, a1)
{
	ACCU = a1
	if (!a1)
	{
		ACCU = null
	}
	r12 = ACCU
	a1 = Object[<invalid-map:61657263](r12)
	if (!a0["buffer"])
	{
		return null
	}
	if (!a1["maxLength"])
	{
		a1["maxLength"] = 79
		ACCU = 79
	}
	if (!(typeof(a1["indent"]) == "number"))
	{
		a1["indent"] = 1
		ACCU = 1
	}
	if (!(typeof(a1["linesBefore"]) == "number"))
	{
		a1["linesBefore"] = 3
		ACCU = 3
	}
	if (!(typeof(a1["linesAfter"]) == "number"))
	{
		a1["linesAfter"] = 2
		ACCU = 2
	}
	r0 = /\r?\n|\r|\0/g
	r1 = [0]
	r2 = []
	r4 = -1
	while (true)
	{
		r10 = r0["exec"]
		r12 = a0["buffer"]
		r3 = r10(r12)
		if (!r10(r12)) break
		r10 = r2[<invalid-map:68737570]
		r12 = r3["index"]
		ACCU = r10(r12)
		r10 = r1[<invalid-map:68737570]
		r12 = r3["index"]
		r13 = r3[0]
		r12 = (r12 + r13["length"])
		ACCU = r10(r12)
		r10 = a0["position"]
		if (!r10 <= r3["index"]) continue
		if (!r4 < 0) continue
		r4 = (r1["length"] - 2)
	}
	if (r4 < 0)
	{
		r4 = ([0]["length"] - 1)
	}
	r5 = ""
	r13 = a0["line"]
	r13 = (r13 + a1["linesAfter"])
	r14 = r2["length"]
	r11 = <invalid-map:6874614d[<invalid-map:6e696d](r13, r14)
	r10 = r11["toString"]
	r10 = r10()
	r8 = r10["length"]
	r10 = a1["maxLength"]
	r11 = a1["indent"]
	r9 = (r10 - ((r11 + r8) + 3))
	r6 = 1
	while (true)
	{
		if (!r6 <= a1["linesBefore"]) break
		r10 = (r4 - r6)
		if (r10 < 0) break
		r11 = a0["buffer"]
		r12 = r1[(r4 - r6)]
		r13 = r2[(r4 - r6)]
		r14 = a0["position"]
		r15 = r1[r4]
		r14 = (r14 - (r15 - r1[(r4 - r6)]))
		r15 = r9
		r7 = Scope[1][1557](r11, r12, r13, r14, r15)
		r12 = ""
		r13 = a1["indent"]
		r10 = Scope[1][1556][<invalid-map:65706572](r12, r13)
		r13 = a0["line"]
		r13 = ((r13 - r6) + 1)
		r12 = r13["toString"]
		r12 = r12()
		r10 = (r10 + Scope[1][1558](r12, r8))
		r10 = (r10 + " |")
		r10 = (r10 + r7["str"])
		r10 = (r10 + "\n")
		r5 = (r10 + r5)
		r6++
		r6 = r6
	}
	r11 = a0["buffer"]
	r13 = r2[r4]
	r14 = a0["position"]
	r15 = r9
	r7 = Scope[1][1557](r11, [0][r4], r13, r14, r15)
	r13 = ""
	r14 = a1["indent"]
	r11 = Scope[1][1556][<invalid-map:65706572](r13, r14)
	r14 = (a0["line"] + 1)
	r13 = r14["toString"]
	r13 = r13()
	r11 = (r11 + Scope[1][1558](r13, r8))
	r11 = (r11 + " |")
	r11 = (r11 + r7["str"])
	r10 = r5
	r5 = (r5 + (r11 + "\n"))
	r13 = "-"
	r14 = a1["indent"]
	r14 = ((r14 + r8) + 3)
	r14 = (r14 + r7["pos"])
	r11 = Scope[1][1556][<invalid-map:65706572](r13, r14)
	r10 = r5
	r5 = (r5 + (r11 + "^\n"))
	r6 = 1
	while (true)
	{
		if (!r6 <= a1["linesAfter"]) break
		r10 = (r4 + r6)
		if (r10 >= r2["length"]) break
		r11 = a0["buffer"]
		r12 = r1[(r4 + r6)]
		r13 = r2[(r4 + r6)]
		r14 = a0["position"]
		r15 = r1[r4]
		r14 = (r14 - (r15 - r1[(r4 + r6)]))
		r15 = r9
		r7 = Scope[1][1557](r11, r12, r13, r14, r15)
		r13 = ""
		r14 = a1["indent"]
		r11 = Scope[1][1556][<invalid-map:65706572](r13, r14)
		r14 = a0["line"]
		r14 = ((r14 + r6) + 1)
		r13 = r14["toString"]
		r13 = r13()
		r11 = (r11 + Scope[1][1558](r13, r8))
		r11 = (r11 + " |")
		r11 = (r11 + r7["str"])
		r10 = r5
		r5 = (r5 + (r11 + "\n"))
		r6++
		r6 = r6
	}
	r10 = r5[<invalid-map:6c706572]
	r12 = /\n$/
	r13 = ""
	return r10(r12, r13)
}
function func_unknown_839855(a0, a1)
{
	r2 = ""
	r3 = (a1 - a0["length"])
	r0 = Scope[1][1556][<invalid-map:65706572](r2, r3)
	return (r0 + a0)
}
function func_unknown_839665(a0, a1, a2, a3, a4)
{
	r0 = ""
	r1 = ""
	r5 = (a4 / 2)
	r2 = (<invalid-map:6874614d["floor"](r5) - 1)
	r3 = (a3 - a1)
	if (r3 > r2)
	{
		r0 = " ..."
		r3 = (a3 - r2)
		a1 = (r3 + r0["length"])
	}
	r3 = (a2 - a3)
	if (r3 > r2)
	{
		r1 = " ..."
		r3 = (a3 + r2)
		a2 = (r3 - r1["length"])
	}
	r6 = a0[<invalid-map:63696c73]
	r6 = r6(a1, a2)
	r5 = r6[<invalid-map:6c706572]
	r7 = /\t/g
	r8 = "\x2192"
	r4 = (r0 + r5(r7, r8))
	{"str": <uninitialized_value, "pos": <uninitialized_value}["str"] = (r4 + r1)
	r4 = (a3 - a1)
	{"str": <uninitialized_value, "pos": <uninitialized_value}["pos"] = (r4 + r0["length"])
	return {"str": <uninitialized_value, "pos": <uninitialized_value}
}
function func_unknown_839294(a0, a1)
{
	ACCU = Error[<invalid-map:6c6c6163](this)
	this["name"] = "YAMLException"
	this[<invalid-map:73616572] = a0
	this["mark"] = a1
	this["message"] = Scope[1][1555](this, false)
	r0 = Error
	if (Error[<invalid-map:74706163])
	{
		r0 = Error[<invalid-map:74706163]
		r3 = this["constructor"]
		ACCU = Error[<invalid-map:74706163](this, r3)
	}
	else
	{
		r1 = new Error(r0)
		ACCU = r1["stack"]
		r0 = this
		if (!r1["stack"])
		{
			ACCU = ""
		}
		r1 = ACCU
		r0["stack"] = ACCU
		ACCU = r1
	}
	return undefined
}
function func_unknown_839075(a0, a1)
{
	r0 = ""
	ACCU = a0[<invalid-map:73616572]
	if (!a0[<invalid-map:73616572])
	{
		ACCU = "(unknown reason)"
	}
	r1 = ACCU
	ACCU = a0["mark"]
	if (a0["mark"])
	{
		r2 = a0["mark"]
		if (r2["name"])
		{
			r3 = "in \""
			r4 = a0["mark"]
			r3 = (r3 + r4["name"])
			r2 = r0
			r0 = (r0 + (r3 + "\""))
		}
		r3 = "("
		r4 = a0["mark"]
		r3 = (r3 + (r4["line"] + 1))
		r3 = (r3 + ":")
		r4 = a0["mark"]
		r3 = (r3 + (r4["column"] + 1))
		r2 = r0
		r0 = (r0 + (r3 + ")"))
		if (!(a1))
		{
			r2 = a0["mark"]
			if (r2["snippet"])
			{
				r3 = "\n\n"
				r4 = a0["mark"]
				r2 = r0
				r0 = (r0 + (r3 + r4["snippet"]))
			}
		}
		r2 = (r1 + "")
		ACCU = (r2 + r0)
	}
	else
	{
		ACCU = r1
	}
	return ACCU
}
function func_unknown_838923(a0)
{
	ACCU = a0 === 0
	if (a0 === 0)
	{
		ACCU = Number[<invalid-map:4147454e] === (1 / a0)
	}
	return ACCU
}
function func_unknown_838864(a0, a1)
{
	r0 = ""
	r1 = 0
	while (true)
	{
		if (!r1 < a1) break
		r2 = r0
		r0 = (r0 + a0)
		r1 = (r1 + 1)
	}
	return r0
}
function func_unknown_838759(a0, a1)
{
	if (a1)
	{
		r3 = Object["keys"](a1)
		r0 = 0
		r1 = r3["length"]
		while (true)
		{
			if (!r0 < r1) break
			r2 = r3[r0]
			a0[r2] = a1[r2]
			r0 = (r0 + 1)
		}
	}
	return a0
}
function func_unknown_838705(a0)
{
	ACCU = Array[<invalid-map:72417369](a0)
	if (Array[<invalid-map:72417369](a0))
	{
		ACCU = a0
	}
	else
	{
		ACCU = Scope[1][1554](a0)
		if (Scope[1][1554](a0))
		{
			ACCU = []
		}
		else
		{
			[0][0] = a0
			ACCU = [0]
		}
	}
	return ACCU
}
function func_unknown_838654(a0)
{
	ACCU = typeof(a0) == "object"
	if (typeof(a0) == "object")
	{
		ACCU = !(a0 === null)
	}
	return ACCU
}
function func_unknown_838609(a0)
{
	ACCU = typeof(a0) == "undefined"
	if (!typeof(a0) == "undefined")
	{
		ACCU = a0 === null
	}
	return ACCU
}
function func_unknown_838376(a0, a1, a2)
{
	{"overwrite": <uninitialized_value, "errorOnExist": <true}["overwrite"] = a2
	r1 = a0
	r2 = a1
	ACCU = Scope[1][1542](r1, r2, {"overwrite": <uninitialized_value, "errorOnExist": <true})
	return Scope[1][1543](a0)
}
function func_unknown_838279(a0, a1, a2)
{
	r0 = <context>
	try
	{
		ACCU = Scope[1][1540]["renameSync"](a0, a1)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		if (!Scope[894][2]["code"] === "EXDEV")
		{
			throw Scope[894][2]
		}
		r3 = a0
		r4 = a1
		r5 = a2
		return Scope[1][1549](r3, r4, r5)
	}
	return undefined
}
function func_unknown_838131(a0, a1, a2, a3)
{
	if (a3)
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][1548](r1, r2, r3)
	}
	if (a2)
	{
		ACCU = Scope[1][1543](a1)
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][1548](r1, r2, r3)
	}
	if (Scope[1][1540]["existsSync"](a1))
	{
		r1 = "dest already exists."
		ACCU = Error
		throw new Error(r1)
	}
	r1 = a0
	r2 = a1
	r3 = a2
	return Scope[1][1548](r1, r2, r3)
}
function func_unknown_838066(a0)
{
	r0 = Scope[1][1541]["dirname"](a0)
	r1 = Scope[1][1541][<invalid-map:73726170](r0)
	r1 = r1["root"]
	return r1 === r0
}
function func_unknown_837858(a0, a1, a2)
{
	if (!a2)
	{
	}
	a2 = {}
	ACCU = a2["overwrite"]
	if (!a2["overwrite"])
	{
		ACCU = a2["clobber"]
		if (!a2["clobber"])
		{
			ACCU = false
		}
	}
	r0 = ACCU
	r7 = "move"
	r5 = a0
	r6 = a1
	r8 = a2
	r3 = Scope[1][1545]["checkPathsSync"](r5, r6, r7, r8)
	r1 = r3["srcStat"]
	ACCU = r3["isChangingCase"]
	if (r3["isChangingCase"] == undefined)
	{
		ACCU = false
	}
	r2 = ACCU
	r8 = "move"
	r5 = a0
	r6 = r1
	r7 = a1
	ACCU = Scope[1][1545]["checkParentPathsSync"](r5, r6, r7, r8)
	if (!Scope[1][1546](a1))
	{
		r4 = Scope[1][1541]["dirname"](a1)
		ACCU = Scope[1][1544](r4)
	}
	r4 = a0
	r5 = a1
	r6 = r0
	r7 = r2
	return Scope[1][1547](r4, r5, r6, r7)
}
function func_unknown_837698(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[895][3] = a0
	Scope[895][2] = a3
	{"overwrite": <uninitialized_value, "errorOnExist": <true}["overwrite"] = a2
	r3 = a1
	ACCU = Scope[1][1531](Scope[895][3], r3, {"overwrite": <uninitialized_value, "errorOnExist": <true}, func_unknown_837745)
	return undefined
}
function func_unknown_837745(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[895][2](a0)
	}
	else
	{
		ACCU = Scope[1][1532](Scope[895][3], Scope[895][2])
	}
	return ACCU
}
function func_unknown_837619(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[896][5] = a0
	Scope[896][4] = a1
	Scope[896][3] = a2
	Scope[896][2] = a3
	ACCU = Scope[1][1529]["rename"](Scope[896][5], Scope[896][4], func_unknown_837643)
	return undefined
}
function func_unknown_837643(a0)
{
	ACCU = a0
	if (a0)
	{
		r0 = a0["code"]
		ACCU = r0 === "EXDEV"
		if (!r0 === "EXDEV")
		{
			ACCU = Scope[896][2](a0)
		}
		else
		{
			ACCU = Scope[1][1539](Scope[896][5], Scope[896][4], Scope[896][3], Scope[896][2])
		}
	}
	else
	{
		ACCU = Scope[896][2]()
	}
	return ACCU
}
function func_unknown_837461(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[897][5] = a0
	Scope[897][4] = a1
	Scope[897][3] = a2
	Scope[897][2] = a4
	if (a3)
	{
		return Scope[1][1538](Scope[897][5], Scope[897][4], Scope[897][3], Scope[897][2])
	}
	if (Scope[897][3])
	{
		return Scope[1][1532](Scope[897][4], func_unknown_837514)
	}
	ACCU = Scope[1][1534](Scope[897][4], func_unknown_837542)
	return undefined
}
function func_unknown_837542(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[897][2](a0)
	}
	else
	{
		ACCU = a1
		if (a1)
		{
			r2 = "dest already exists."
			ACCU = Error
			r1 = new Error(r2)
			ACCU = Scope[897][2](r1)
		}
		else
		{
			ACCU = Scope[1][1538](Scope[897][5], Scope[897][4], Scope[897][3], Scope[897][2])
		}
	}
	return ACCU
}
function func_unknown_837514(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[897][2](a0)
	}
	else
	{
		ACCU = Scope[1][1538](Scope[897][5], Scope[897][4], Scope[897][3], Scope[897][2])
	}
	return ACCU
}
function func_unknown_837396(a0)
{
	r0 = Scope[1][1530]["dirname"](a0)
	r1 = Scope[1][1530][<invalid-map:73726170](r0)
	r1 = r1["root"]
	return r1 === r0
}
function func_unknown_837078(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[898][4] = a0
	Scope[898][3] = a1
	Scope[898][2] = a3
	Scope[898][5] = null
	if (typeof(a2) == "function")
	{
		Scope[898][2] = a2
		a2 = {}
	}
	if (!a2)
	{
	}
	a2 = {}
	ACCU = a2["overwrite"]
	if (!a2["overwrite"])
	{
		ACCU = a2["clobber"]
		if (!a2["clobber"])
		{
			ACCU = false
		}
	}
	Scope[898][5] = ACCU
	r5 = "move"
	r6 = a2
	ACCU = Scope[1][1535]["checkPaths"](Scope[898][4], Scope[898][3], r5, r6, func_unknown_837191)
	return undefined
}
function func_unknown_837191(a0, a1)
{
	r1 = Scope[898]
	Scope[899][2] = null
	if (a0)
	{
		return Scope[898][2](a0)
	}
	r0 = a1["srcStat"]
	ACCU = a1["isChangingCase"]
	r2 = a1
	if (a1["isChangingCase"] == undefined)
	{
		ACCU = false
	}
	Scope[899][2] = ACCU
	r7 = "move"
	r5 = r0
	ACCU = Scope[1][1535]["checkParentPaths"](Scope[898][4], r5, Scope[898][3], r7, func_unknown_837288)
	return undefined
}
function func_unknown_837288(a0)
{
	if (a0)
	{
		return Scope[898][2](a0)
	}
	if (Scope[1][1536](Scope[898][3]))
	{
		return Scope[1][1537](Scope[898][4], Scope[898][3], Scope[898][5], Scope[899][2], Scope[898][2])
	}
	r1 = Scope[1][1530]["dirname"](Scope[898][3])
	ACCU = Scope[1][1533](r1, func_unknown_837356)
	return undefined
}
function func_unknown_837356(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[898][2](a0)
	}
	else
	{
		ACCU = Scope[1][1537](Scope[898][4], Scope[898][3], Scope[898][5], Scope[899][2], Scope[898][2])
	}
	return ACCU
}
function func_unknown_836683(a0, a1, a2)
{
	r0 = Scope[1][1527](a1, a2)
	r2 = a0
	r3 = r0
	r4 = a2
	ACCU = Scope[1][1528](r2, r3, r4)
	return undefined
}
async function func_unknown_836573(a0, a1, a2)
{
	r5 = <closure>
	r6 = this
	r3 = ACCU
	r5 = <context>
	try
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
		r4 = Scope[1][1525](r1, r2)
		r7 = r0
		r8 = r4
		r9 = r2
		r7 = Scope[1][1526](r7, r8, r9)
		r6 = r3
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r3)
		if (!r7 === 0)
		{
			throw r6
		}
		r7 = undefined
		r6 = r3
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r3
	return r7
}
function func_unknown_836344(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r3 = Scope[1][1522]["dirname"](a0)
	if (Scope[1][1521]["existsSync"](r3))
	{
		r6 = r0
		r7 = r1
		return Scope[1][1521]["writeFileSync"].call(Scope[1][1521], r6, ...r7)
	}
	ACCU = Scope[1][1523]["mkdirsSync"](r3)
	r6 = r0
	r7 = r1
	ACCU = Scope[1][1521]["writeFileSync"].call(Scope[1][1521], r6, ...r7)
	return undefined
}
function func_unknown_836141(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[900][5] = a0
	Scope[900][4] = a1
	Scope[900][3] = a2
	Scope[900][2] = a3
	Scope[900][6] = null
	if (typeof(Scope[900][3]) == "function")
	{
		Scope[900][2] = Scope[900][3]
		Scope[900][3] = "utf8"
	}
	Scope[900][6] = Scope[1][1522]["dirname"](Scope[900][5])
	ACCU = Scope[1][1524](Scope[900][6], func_unknown_836215)
	return undefined
}
function func_unknown_836215(a0, a1)
{
	if (a0)
	{
		return Scope[900][2](a0)
	}
	if (a1)
	{
		return Scope[1][1521]["writeFile"](Scope[900][5], Scope[900][4], Scope[900][3], Scope[900][2])
	}
	ACCU = Scope[1][1523]["mkdirs"](Scope[900][6], func_unknown_836286)
	return undefined
}
function func_unknown_836286(a0)
{
	if (a0)
	{
		return Scope[900][2](a0)
	}
	ACCU = Scope[1][1521]["writeFile"](Scope[900][5], Scope[900][4], Scope[900][3], Scope[900][2])
	return undefined
}
function func_unknown_835798(a0, a1, a2)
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
	ACCU = r2["fs"]
	if (!r2["fs"])
	{
		ACCU = Scope[1][1517]
	}
	r3 = ACCU
	r4 = Scope[1][1519](r1, r2)
	r5 = r3["writeFileSync"]
	r6 = r3
	r7 = r0
	r8 = r4
	r9 = r2
	return r5(r7, r8, r9)
}
async function func_unknown_835679(a0, a1, a2)
{
	r6 = <closure>
	r7 = this
	r3 = ACCU
	r6 = <context>
	try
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
		ACCU = r2["fs"]
		if (!r2["fs"])
		{
			ACCU = Scope[1][1517]
		}
		r4 = ACCU
		r5 = Scope[1][1519](r1, r2)
		r10 = r4["writeFile"]
		r7 = Scope[1][1518]["fromCallback"](r10)
		r8 = r0
		r9 = r5
		r10 = r2
		r8 = r7(r8, r9, r10)
		r7 = r3
		r7 = await r8
		r8 = _GeneratorGetResumeMode(r3)
		if (!r8 === 0)
		{
			throw r7
		}
		r8 = undefined
		r7 = r3
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r3
	return r8
}
function func_unknown_835437(a0, a1)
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
	if (typeof(ACCU) == "string")
	{
		{"encoding": <uninitialized_value}["encoding"] = r1
		r1 = {"encoding": <uninitialized_value}
		ACCU = {"encoding": <uninitialized_value}
	}
	ACCU = r1["fs"]
	if (!r1["fs"])
	{
		ACCU = Scope[1][1517]
	}
	r2 = ACCU
	r5 = "throws"
	ACCU = r5 in r1
	if (r5 in r1)
	{
		ACCU = r1["throws"]
	}
	else
	{
		ACCU = true
	}
	r3 = ACCU
	r5 = <context>
	try
	{
		r6 = r2["readFileSync"]
		r4 = r6(r0, r1)
		r4 = Scope[1][1520](r4)
		r9 = r1["reviver"]
		ACCU = <invalid-map:4e4f534a[<invalid-map:73726170](r4, r9)
		return <invalid-map:4e4f534a[<invalid-map:73726170](r4, r9)
	}
	catch {}
	r6 = ACCU
	ACCU = null
	r6 = Scope[1]
	if (r3)
	{
		r8 = String(r0)
		r8 = (r8 + ":")
		Scope[901][2]["message"] = (r8 + String(Scope[901][2]["message"]))
		throw Scope[901][2]
	}
	return null
}
async function func_unknown_835138(a0, a1)
{
	r7 = <closure>
	r8 = this
	r2 = ACCU
	r7 = <context>
	try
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
		if (typeof(ACCU) == "string")
		{
			{"encoding": <uninitialized_value}["encoding"] = r1
			r1 = {"encoding": <uninitialized_value}
			ACCU = {"encoding": <uninitialized_value}
		}
		ACCU = r1["fs"]
		if (!r1["fs"])
		{
			ACCU = Scope[1][1517]
		}
		r3 = ACCU
		r8 = "throws"
		ACCU = r8 in r1
		if (r8 in r1)
		{
			ACCU = r1["throws"]
		}
		else
		{
			ACCU = true
		}
		r4 = ACCU
		r11 = r3["readFile"]
		r8 = Scope[1][1518]["fromCallback"](r11)
		r9 = r8(r0, r1)
		r8 = r2
		r8 = await r9
		r9 = _GeneratorGetResumeMode(r2)
		if (!r9 === 0)
		{
			throw r8
		}
		r5 = r8
		r5 = Scope[1][1520](r5)
		ACCU = undefined
		r6 = undefined
		r8 = <context>
		try
		{
			ACCU = r1
			r11 = r5
			if (r1)
			{
				ACCU = r1["reviver"]
			}
			else
			{
				r6 = <invalid-map:4e4f534a[<invalid-map:73726170](r11, null)
			}
		}
		catch
		{
			r9 = ACCU
			ACCU = null
			r9 = Scope[1]
			if (r4)
			{
				r11 = String(r0)
				r11 = (r11 + ":")
				Scope[902][2]["message"] = (r11 + String(Scope[902][2]["message"]))
				throw Scope[902][2]
			}
			r10 = r2
			return null
		}
		r8 = r2
		r9 = r6
		return r9
	}
	catch {}
	r9 = ACCU
	r8 = r2
	return r9
}
function func_unknown_834938(a0)
{
	if (Buffer["isBuffer"](a0))
	{
		r0 = a0["toString"]
		r2 = "utf8"
		a0 = r0(r2)
	}
	r0 = a0[<invalid-map:6c706572]
	r2 = /^\uFEFF/
	r3 = ""
	return r0(r2, r3)
}
function func_unknown_834806(a0, a1)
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
	r6 = ACCU
	ACCU = r6["EOL"]
	if (r6["EOL"] == undefined)
	{
		ACCU = "\n"
	}
	r1 = ACCU
	ACCU = r6["finalEOL"]
	if (r6["finalEOL"] == undefined)
	{
		ACCU = true
	}
	r2 = ACCU
	ACCU = r6["replacer"]
	if (r6["replacer"] == undefined)
	{
		ACCU = null
	}
	r3 = ACCU
	r4 = r6["spaces"]
	ACCU = r2
	if (r2)
	{
		ACCU = r1
	}
	else
	{
		ACCU = ""
	}
	r5 = ACCU
	r9 = r0
	r10 = r3
	r11 = r4
	r7 = <invalid-map:4e4f534a[<invalid-map:69727473](r9, r10, r11)
	r6 = r7[<invalid-map:6c706572]
	r8 = /\n/g
	r6 = r6(r8, r1)
	return (r6 + r5)
}
function func_unknown_834165(a0, a1, a2)
{
	r0 = undefined
	try
	{
		r0 = Scope[1][1507]["lstatSync"](a1)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (r0)
	{
		r5 = r0["isSymbolicLink"]
		if (r5())
		{
			r3 = Scope[1][1507]["statSync"](a0)
			r4 = Scope[1][1507]["statSync"](a1)
			if (Scope[1][1515](r3, r4))
			{
				return undefined
			}
		}
	}
	r1 = Scope[1][1511](a0, a1)
	a0 = r1["toDst"]
	r6 = r1["toCwd"]
	a2 = Scope[1][1513](r6, a2)
	r2 = Scope[1][1506]["dirname"](a1)
	if (!Scope[1][1507]["existsSync"](r2))
	{
		ACCU = Scope[1][1509](r2)
	}
	r7 = a0
	r8 = a1
	r9 = a2
	return Scope[1][1507]["symlinkSync"](r7, r8, r9)
}
