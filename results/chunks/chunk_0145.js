function func_unknown_502833(a0)
{
	r0 = Scope[1152]
	Scope[1153][2] = a0
	if (!Scope[1153][2]["command"] === "connect")
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksCommandChain"], Scope[1153][2])
	}
	if (!Scope[1152][8](Scope[1153][2]["destination"]))
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsDestination"], Scope[1153][2])
	}
	if (!Scope[1153][2]["proxies"])
		|| (!Array[<invalid-map:72417369](Scope[1153][2]["proxies"]))
		|| (!Scope[1153][2]["proxies"]["length"] >= 2)
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsProxiesLength"], Scope[1153][2])
	}
	ACCU = Scope[1153][2]["proxies"][<invalid-map:45726f66](func_unknown_503191)
	if (Scope[1153][2]["timeout"])
	{
		if (!Scope[1152][10](Scope[1153][2]["timeout"]))
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsTimeout"], Scope[1153][2])
		}
	}
	return undefined
}
function func_unknown_503191(a0)
{
	if (!Scope[1152][9](a0))
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsProxy"], Scope[1153][2])
	}
	ACCU = Scope[1152][7](a0, Scope[1153][2])
	return undefined
}
function func_unknown_502116(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = ["connect", "bind", "associate"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	if (!Scope[1152][3]["SocksCommand"][r0["command"]])
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		r4 = r0
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksCommand"], r4)
	}
	r2 = r1[<invalid-map:65646e69]
	r4 = r0["command"]
	r2 = r2(r4)
	if (r2 === -1)
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		r4 = r0
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksCommandForOperation"], r4)
	}
	r3 = r0["destination"]
	if (!Scope[1152][8](r3))
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		r4 = r0
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsDestination"], r4)
	}
	r3 = r0["proxy"]
	if (!Scope[1152][9](r3))
	{
		ACCU = Scope[1152][2]["SocksClientError"]
		r4 = r0
		throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsProxy"], r4)
	}
	r3 = r0["proxy"]
	ACCU = Scope[1152][7](r3, r0)
	if (r0["timeout"])
	{
		r3 = r0["timeout"]
		if (!Scope[1152][10](r3))
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			r4 = r0
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsTimeout"], r4)
		}
	}
	if (r0["existing_socket"])
	{
		r2 = r0["existing_socket"]
		if (!r2 instanceof Scope[1152][4]["Duplex"])
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			r4 = r0
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsExistingSocket"], r4)
		}
	}
	return undefined
}
function func_unknown_500752()
{
	if (!Scope[1][714])
	{
		Scope[1][714] = 1
		ACCU = func_unknown_500780(Scope[1][689])
	}
	return Scope[1][689]
}
function func_unknown_500780(a0)
{
	r2 = Scope[1]
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__createBinding"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_500837
		}
		else
		{
			ACCU = func_unknown_501054
		}
	}
	Scope[1154][2] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__setModuleDefault"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_501146
		}
		else
		{
			ACCU = func_unknown_501220
		}
	}
	Scope[1154][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_501271
	}
	r0 = ACCU
	r6 = "__esModule"
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"value": <true})
	r7 = undefined
	a0["Address4"] = undefined
	a0["Address6"] = r7
	a0["AddressError"] = r7
	a0["v6"] = r7
	Scope[1154][4] = Scope[1][701]()
	r6 = "Address4"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_501593
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[1154][5] = Scope[1][713]()
	r6 = "Address6"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_501690
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[1154][6] = Scope[1][699]()
	r6 = "AddressError"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_501791
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	r4 = Scope[1][708]()
	r1 = r0(r4)
	{"helpers": <uninitialized_value}["helpers"] = r1
	a0["v6"] = {"helpers": <uninitialized_value}
	return undefined
}
function func_unknown_501791()
{
	return Scope[1154][6]["AddressError"]
}
function func_unknown_501690()
{
	return Scope[1154][5]["Address6"]
}
function func_unknown_501593()
{
	return Scope[1154][4]["Address4"]
}
function func_unknown_501271(a0)
{
	if (a0)
	{
		if (a0["__esModule"])
		{
			return a0
		}
	}
	r0 = {}
	if (!a0 == null)
	{
		if (!a0 == undefined)
		{
			r3 = Generator(ToObject(a0))
			r7 = 0
			while (true)
			{
				//JumpIfForInDone
				if (r3.next().value == undefined) continue
				r2 = r3.next().value
				r1 = r3.next().value
				if (!!(r1 === "default")) continue
				if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r1)) continue
				r9 = r0
				r10 = a0
				r11 = r1
				ACCU = Scope[1154][2](r9, r10, r11)
				ACCU = GeneratorStep(r7)
			}
		}
	}
	ACCU = Scope[1154][3](r0, a0)
	return r0
}
function func_unknown_501220(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_501146(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_501054(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_500837(a0, a1, a2, a3)
{
	r1 = Scope[1154]
	Scope[1155][3] = a1
	Scope[1155][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[1155][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[1155][3], Scope[1155][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[1155][3], Scope[1155][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[1155][3], Scope[1155][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[1155][3]["__esModule"])
		}
		else
		{
			if (!r0["writable"])
			{
				ACCU = r0["configurable"]
			}
		}
	}
	if (ACCU)
	{
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_500998
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_500998()
{
	return Scope[1155][3][Scope[1155][2]]
}
function func_unknown_489828()
{
	r2 = Scope[1]
	Scope[1156][4] = null
	Scope[1156][5] = null
	Scope[1156][6] = null
	Scope[1156][7] = null
	Scope[1156][8] = null
	Scope[1156][9] = null
	Scope[1156][10] = null
	Scope[1156][11] = null
	Scope[1156][12] = func_unknown_490643
	Scope[1156][13] = func_unknown_490700
	Scope[1156][14] = func_unknown_490785
	Scope[1156][15] = func_unknown_490949
	Scope[1156][16] = func_unknown_491090
	Scope[1156][17] = func_unknown_491155
	if (Scope[1][712])
	{
		return Scope[1][702]
	}
	Scope[1][712] = 1
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__createBinding"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_489905
		}
		else
		{
			ACCU = func_unknown_490122
		}
	}
	Scope[1156][2] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__setModuleDefault"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_490214
		}
		else
		{
			ACCU = func_unknown_490288
		}
	}
	Scope[1156][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_490339
	}
	r0 = ACCU
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][702], r6, {"value": <true})
	Scope[1][702]["Address6"] = undefined
	r4 = Scope[1][693]()
	Scope[1156][4] = r0(r4)
	r4 = Scope[1][696]()
	Scope[1156][5] = r0(r4)
	r4 = Scope[1][705]()
	Scope[1156][6] = r0(r4)
	r4 = Scope[1][708]()
	Scope[1156][7] = r0(r4)
	Scope[1156][8] = Scope[1][701]()
	Scope[1156][9] = Scope[1][711]()
	Scope[1156][10] = Scope[1][699]()
	Scope[1156][11] = Scope[1][693]()
	r3 = Scope[1156]
	Scope[1157][2] = null
	r5 = <ClassBoilerplate
	ACCU = DefineClass(r5, func_unknown_491191, null, func_unknown_492005, func_unknown_492065, func_unknown_492212, func_unknown_492692, func_unknown_492815, func_unknown_493072, func_unknown_493144, func_unknown_493209, func_unknown_493344, func_unknown_493428, func_unknown_493494, func_unknown_493572, func_unknown_493654, func_unknown_493716, func_unknown_493789, func_unknown_493947, func_unknown_494063, func_unknown_494126, func_unknown_494184, func_unknown_494358, func_unknown_494421, func_unknown_494636, func_unknown_495222, func_unknown_495288, func_unknown_495738, func_unknown_496799, func_unknown_496852, func_unknown_496949, func_unknown_497012, func_unknown_497140, func_unknown_497291, func_unknown_497870, func_unknown_498006, func_unknown_498154, func_unknown_498331, func_unknown_498387, func_unknown_498463, func_unknown_498621, func_unknown_498689, func_unknown_498803, func_unknown_498845, func_unknown_498871, func_unknown_498923, func_unknown_498979, func_unknown_499021, func_unknown_499100, func_unknown_499408, func_unknown_500011, func_unknown_500647)
	Scope[1157][2] = func_unknown_491191
	Scope[1][702]["Address6"] = Scope[1156]
	return Scope[1][702]
}
function func_unknown_500647(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r2 = this["regularExpressionString"]
	r2 = r2(r0)
	r3 = "i"
	ACCU = RegExp
	return new RegExp(r2, r3)
}
function func_unknown_500011(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r1 = []
	r5 = this["correctForm"]
	r5 = r5()
	ACCU = Scope[1157][2]
	r2 = new Scope[1157][2](r5)
	r4 = r2["elidedGroups"]
	if (r4 === 0)
	{
		r4 = r1[<invalid-map:68737570]
		r7 = r2["parsedAddress"]
		r6 = Scope[1156][9]["simpleRegularExpression"](r7)
		ACCU = r4(r6)
	}
	else
	{
		r4 = r2["elidedGroups"]
		if (r4 === Scope[1156][6]["GROUPS"])
		{
			r4 = r1[<invalid-map:68737570]
			r6 = Scope[1156][9]["possibleElisions"](Scope[1156][6]["GROUPS"])
			ACCU = r4(r6)
		}
		else
		{
			r5 = r2["address"]
			r4 = r5[<invalid-map:696c7073]
			r6 = "::"
			r3 = r4(r6)
			r4 = r3[0]
			if (r4["length"])
			{
				r4 = r1[<invalid-map:68737570]
				r8 = r3[0]
				r7 = r8[<invalid-map:696c7073]
				r9 = ":"
				r7 = r7(r9)
				r6 = Scope[1156][9]["simpleRegularExpression"](r7)
				ACCU = r4(r6)
			}
			r5 = typeof(r2["elidedGroups"]) == "number"
			ACCU = Scope[1156][12](r5)
			r4 = r1[<invalid-map:68737570]
			r7 = r2["elidedGroups"]
			r8 = r3[0]
			r8 = r8["length"]
			r8 = !(r8 === 0)
			r9 = r3[1]
			r9 = r9["length"]
			r9 = !(r9 === 0)
			r6 = Scope[1156][9]["possibleElisions"](r7, r8, r9)
			ACCU = r4(r6)
			r4 = r3[1]
			if (r4["length"])
			{
				r4 = r1[<invalid-map:68737570]
				r8 = r3[1]
				r7 = r8[<invalid-map:696c7073]
				r9 = ":"
				r7 = r7(r9)
				r6 = Scope[1156][9]["simpleRegularExpression"](r7)
				ACCU = r4(r6)
			}
			r6 = r1[<invalid-map:6e696f6a]
			r8 = ":"
			[0][0] = r6(r8)
			r1 = [0]
			ACCU = [0]
		}
	}
	if (!r0)
	{
		["(?=^|", 0, "|[^\\w\\:])("][1] = Scope[1156][9]["ADDRESS_BOUNDARY"]
		r5 = 3
		r7 = GetIterator(r1)
		r6 = r7["next"]
		while (true)
		{
			r8 = r6()
			if (r8["done"]) break
			r4[r5] = r8["value"]
			r5++
			r5 = r5
		}
		["(?=^|", 0, "|[^\\w\\:])("][r5] = ")(?=[^\\w\\:]|"
		r5++
		r5 = r5
		["(?=^|", 0, "|[^\\w\\:])("][r5] = Scope[1156][9]["ADDRESS_BOUNDARY"]
		r5++
		r5 = r5
		["(?=^|", 0, "|[^\\w\\:])("][r5] = "|$)"
		ACCU = ["(?=^|", 0, "|[^\\w\\:])("]
	}
	r4 = r1[<invalid-map:6e696f6a]
	r6 = ""
	return r4(r6)
}
function func_unknown_499408()
{
	r5 = this["elidedGroups"]
	if (r5 === 0)
	{
		r8 = this["address"]
		r6 = Scope[1156][7]["simpleGroup"](r8)
		r5 = r6[<invalid-map:6e696f6a]
		r7 = ":"
		return r5(r7)
	}
	r6 = typeof(this["elidedGroups"]) == "number"
	ACCU = Scope[1156][12](r6)
	r6 = typeof(this["elisionBegin"]) == "number"
	ACCU = Scope[1156][12](r6)
	r0 = []
	r6 = this["address"]
	r5 = r6[<invalid-map:696c7073]
	r7 = "::"
	r5 = r5(r7)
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
			r1 = undefined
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
				r2 = undefined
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
	if (r1["length"])
	{
		r5 = r0[<invalid-map:68737570]
		r7 = Scope[1156][7]["simpleGroup"](r1)
		r6 = r0
		ACCU = r5.call(r6, ...r7)
	}
	else
	{
		r5 = r0[<invalid-map:68737570]
		r7 = ""
		ACCU = r5(r7)
	}
	r4 = this["elisionBegin"]
	while (true)
	{
		r6 = this["elisionBegin"]
		if (!r4 < (r6 + this["elidedGroups"])) break
		r5 = r3[<invalid-map:68737570]
		r7 = "group-"
		r7 = (r7 + String(r4))
		ACCU = r5(r7)
		r4++
		r4 = r4
	}
	r5 = r0[<invalid-map:68737570]
	r7 = "<span class=\""
	r10 = ""
	r7 = (r7 + String(["hover-group"][<invalid-map:6e696f6a](r10)))
	r7 = (r7 + "\"></span")
	ACCU = r5(r7)
	if (r2["length"])
	{
		r5 = r0[<invalid-map:68737570]
		r10 = this["elisionEnd"]
		r7 = Scope[1156][7]["simpleGroup"](r2, r10)
		r6 = r0
		ACCU = r5.call(r6, ...r7)
	}
	else
	{
		r5 = r0[<invalid-map:68737570]
		r7 = ""
		ACCU = r5(r7)
	}
	r5 = this["is4"]
	if (r5())
	{
		r6 = this["address4"]
		r6 = r6 instanceof Scope[1156][8]["Address4"]
		ACCU = Scope[1156][12](r6)
		r5 = r0[<invalid-map:706f70]
		ACCU = r5()
		r5 = r0[<invalid-map:68737570]
		r8 = this["address4"]
		r7 = r8["groupForV6"]
		r7 = r7()
		ACCU = r5(r7)
	}
	r5 = r0[<invalid-map:6e696f6a]
	r7 = ":"
	return r5(r7)
}
function func_unknown_499100(a0)
{
	if (!a0)
	{
		a0 = {}
	}
	if (a0["className"] === undefined)
	{
		r3 = ""
		a0["className"] = ""
		ACCU = r3
	}
	if (a0["prefix"] === undefined)
	{
		r3 = "/#address="
		a0["prefix"] = "/#address="
		ACCU = r3
	}
	if (a0["v4"] === undefined)
	{
		a0["v4"] = false
		ACCU = false
	}
	r0 = this["correctForm"]
	if (a0["v4"])
	{
		r0 = this["to4in6"]
	}
	r2 = r0[<invalid-map:6c6c6163]
	r1 = r2(this)
	ACCU = a0["className"]
	if (a0["className"])
	{
		r2 = "<a href=\""
		r2 = (r2 + String(a0["prefix"]))
		r2 = (r2 + String(r1))
		r2 = (r2 + "\" class=\"")
		r2 = (r2 + String(a0["className"]))
		r2 = (r2 + "\"")
		r2 = (r2 + String(r1))
		ACCU = (r2 + "</a")
	}
	else
	{
		r2 = "<a href=\""
		r2 = (r2 + String(a0["prefix"]))
		r2 = (r2 + String(r1))
		r2 = (r2 + "\"")
		r2 = (r2 + String(r1))
		ACCU = (r2 + "</a")
	}
	return ACCU
}
function func_unknown_499021(a0)
{
	if (a0 == undefined)
	{
		a0 = ""
	}
	else
	{
		r0 = ":"
		a0 = (r0 + String(a0))
	}
	r0 = "http://["
	r1 = this["correctForm"]
	r0 = (r0 + String(r1()))
	r0 = (r0 + "]")
	r0 = (r0 + String(a0))
	return (r0 + "/")
}
function func_unknown_498979()
{
	r0 = this["getType"]
	r0 = r0()
	return r0 === "Loopback"
}
function func_unknown_498923()
{
	r0 = this["isInSubnet"]
	r3 = "2002::/16"
	ACCU = Scope[1157][2]
	r2 = new Scope[1157][2](r3)
	return r0(r2)
}
function func_unknown_498871()
{
	r0 = this["isInSubnet"]
	r3 = "2001::/32"
	ACCU = Scope[1157][2]
	r2 = new Scope[1157][2](r3)
	return r0(r2)
}
function func_unknown_498845()
{
	return this["v4"]
}
function func_unknown_498803()
{
	r0 = this["getType"]
	r0 = r0()
	return r0 === "Multicast"
}
function func_unknown_498689()
{
	r0 = this["getBitsBase2"]
	r0 = r0(0, 64)
	return r0 === "1111111010000000000000000000000000000000000000000000000000000000"
}
function func_unknown_498621()
{
	r0 = this["addressMinusSuffix"]
	r1 = this["canonicalForm"]
	return r0 === r1()
}
function func_unknown_498463(a0)
{
	r5 = "256"
	r0 = BigInt(r5)
	r5 = "0"
	r1 = BigInt(r5)
	r5 = "1"
	r2 = BigInt(r5)
	r3 = (a0["length"] - 1)
	while (true)
	{
		if (!r3 >= 0) break
		r8 = a0[r3]
		r7 = r8["toString"]
		r7 = r7(10)
		r4 = r1
		r1 = (r1 + (r2 * BigInt(r7)))
		r4 = r2
		r2 = (r2 * r0)
		r3--
		r3 = r3
	}
	return Scope[1157][2]["fromBigInt"](r1)
}
function func_unknown_498387(a0)
{
	r0 = this["fromUnsignedByteArray"]
	r2 = a0[<invalid-map:70616d]
	r2 = r2(Scope[1156][17])
	return r0(r2)
}
function func_unknown_498331()
{
	r1 = this["toByteArray"]
	r1 = r1()
	r0 = r1[<invalid-map:70616d]
	return r0(Scope[1156][17])
}
function func_unknown_498154()
{
	r6 = this["bigInt"]
	r6 = r6()
	r5 = r6["toString"]
	r0 = r5(16)
	r7 = "0"
	r6 = r7[<invalid-map:65706572]
	r8 = (r0["length"] % 2)
	r5 = String(r6(r8))
	r1 = (r5 + String(r0))
	r2 = []
	r3 = 0
	r4 = r1["length"]
	while (true)
	{
		if (!r3 < r4) break
		r5 = r2[<invalid-map:68737570]
		r8 = r1[<invalid-map:73627573]
		r11 = (r3 + 2)
		r8 = r8(r3, r11)
		r7 = <invalid-map:73726170(r8, 16)
		ACCU = r5(r7)
		r3 = (r3 + 2)
	}
	return r2
}
function func_unknown_498006()
{
	r1 = this["is4"]
	if (!r1())
	{
		return null
	}
	r4 = this["getBitsBase16"]
	["2002", 0, 0, "", "/16"][1] = r4(96, 112)
	r4 = this["getBitsBase16"]
	["2002", 0, 0, "", "/16"][2] = r4(112, 128)
	r3 = ":"
	r0 = ["2002", 0, 0, "", "/16"][<invalid-map:6e696f6a](r3)
	ACCU = Scope[1157][2]
	return new Scope[1157][2](r0)
}
function func_unknown_497870()
{
	r2 = this["getBitsBase16"]
	r0 = r2(0, 16)
	r4 = this["getBitsBase16"]
	r4 = r4(16, 48)
	r1 = Scope[1156][8]["Address4"]["fromHex"](r4)
	r3 = r0[<invalid-map:63696c73]
	{"prefix": <uninitialized_value, "gateway": <uninitialized_value}["prefix"] = r3(0, 4)
	{"prefix": <uninitialized_value, "gateway": <uninitialized_value}["gateway"] = r1["address"]
	return {"prefix": <uninitialized_value, "gateway": <uninitialized_value}
}
function func_unknown_497291()
{
	r11 = this["getBitsBase16"]
	r0 = r11(0, 32)
	r12 = this["getBits"]
	r12 = r12(80, 96)
	r14 = "0xffff"
	r12 = (r12 ^ BigInt(r14))
	r11 = r12["toString"]
	r1 = r11()
	r13 = this["getBitsBase16"]
	r13 = r13(32, 64)
	r2 = Scope[1156][8]["Address4"]["fromHex"](r13)
	r11 = this["getBits"]
	r3 = r11(96, 128)
	r16 = "0xffffffff"
	r14 = (r3 ^ BigInt(r16))
	r13 = r14["toString"]
	r13 = r13(16)
	r4 = Scope[1156][8]["Address4"]["fromHex"](r13)
	r11 = this["getBitsBase2"]
	r5 = r11(64, 80)
	r6 = Scope[1156][11]["testBit"](r5, 15)
	r7 = Scope[1156][11]["testBit"](r5, 14)
	r8 = Scope[1156][11]["testBit"](r5, 8)
	r9 = Scope[1156][11]["testBit"](r5, 9)
	r13 = "0b"
	r14 = r5[<invalid-map:63696c73]
	r14 = r14(2, 6)
	r15 = r5[<invalid-map:63696c73]
	r13 = (r13 + String((r14 + r15(8, 16))))
	r12 = BigInt(r13)
	r11 = r12["toString"]
	r10 = r11(10)
	r13 = r0[<invalid-map:63696c73]
	r12 = String(r13(0, 4))
	r12 = (r12 + ":")
	r13 = r0[<invalid-map:63696c73]
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["prefix"] = (r12 + String(r13(4, 8)))
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["server4"] = r2["address"]
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["client4"] = r4["address"]
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["flags"] = r5
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["coneNat"] = r6
	{"reserved": <uninitialized_value, "universalLocal": <uninitialized_value, "groupIndividual": <uninitialized_value, "nonce": <uninitialized_value}["reserved"] = r7
	{"reserved": <uninitialized_value, "universalLocal": <uninitialized_value, "groupIndividual": <uninitialized_value, "nonce": <uninitialized_value}["universalLocal"] = r9
	{"reserved": <uninitialized_value, "universalLocal": <uninitialized_value, "groupIndividual": <uninitialized_value, "nonce": <uninitialized_value}["groupIndividual"] = r8
	{"reserved": <uninitialized_value, "universalLocal": <uninitialized_value, "groupIndividual": <uninitialized_value, "nonce": <uninitialized_value}["nonce"] = r10
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["microsoft"] = {"reserved": <uninitialized_value, "universalLocal": <uninitialized_value, "groupIndividual": <uninitialized_value, "nonce": <uninitialized_value}
	{"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}["udpPort"] = r1
	return {"prefix": <uninitialized_value, "server4": <uninitialized_value, "client4": <uninitialized_value, "flags": <uninitialized_value, "coneNat": <uninitialized_value, "microsoft": <uninitialized_value, "udpPort": <uninitialized_value}
}
function func_unknown_497140()
{
	r3 = this["to4"]
	r0 = r3()
	r7 = this["parsedAddress"]
	r6 = r7[<invalid-map:63696c73]
	r6 = r6(0, 6)
	r5 = r6[<invalid-map:6e696f6a]
	r7 = ":"
	r5 = r5(r7)
	ACCU = Scope[1157][2]
	r4 = new Scope[1157][2](r5, 6)
	r3 = r4["correctForm"]
	r1 = r3()
	r2 = ""
	r4 = /:$/
	r3 = r4[<invalid-map:74736574]
	if (!r3(r1))
	{
		r2 = ":"
	}
	r3 = (r1 + r2)
	return (r3 + r0["address"])
}
function func_unknown_497012()
{
	r2 = this["binaryZeroPad"]
	r2 = r2()
	r1 = r2[<invalid-map:696c7073]
	r3 = ""
	r0 = r1(r3)
	r5 = "0b"
	r7 = r0[<invalid-map:63696c73]
	r7 = r7(96, 128)
	r6 = r7[<invalid-map:6e696f6a]
	r8 = ""
	r5 = (r5 + String(r6(r8)))
	r4 = BigInt(r5)
	r3 = r4["toString"]
	r3 = r3(16)
	return Scope[1156][8]["Address4"]["fromHex"](r3)
}
function func_unknown_496949()
{
	r1 = "0x"
	r4 = this["parsedAddress"]
	r3 = r4[<invalid-map:70616d]
	r3 = r3(Scope[1156][16])
	r2 = r3[<invalid-map:6e696f6a]
	r4 = ""
	r1 = (r1 + String(r2(r4)))
	return BigInt(r1)
}
function func_unknown_496852()
{
	r2 = this["parsedAddress"]
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_496885)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ":"
	return r0(r2)
}
function func_unknown_496885(a0)
{
	r2 = <invalid-map:73726170(a0, 16)
	r1 = r2["toString"]
	r1 = r1(10)
	r0 = r1[<invalid-map:53646170]
	r3 = "0"
	return r0(5, r3)
}
function func_unknown_496799()
{
	r2 = this["parsedAddress"]
	r1 = r2[<invalid-map:70616d]
	r1 = r1(Scope[1156][16])
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ":"
	return r0(r2)
}
function func_unknown_495738(a0)
{
	r8 = this["parse4in6"]
	a0 = r8(a0)
	r8 = a0[<invalid-map:6374616d]
	r0 = r8(Scope[1156][6]["RE_BAD_CHARACTERS"])
	if (r8(Scope[1156][6]["RE_BAD_CHARACTERS"]))
	{
		r9 = "Bad character"
		r10 = r0["length"]
		ACCU = r10 > 1
		if (r10 > 1)
		{
			ACCU = "s"
		}
		else
		{
			ACCU = ""
		}
		r9 = (r9 + String(ACCU))
		r9 = (r9 + " detected in address:")
		r10 = r0[<invalid-map:6e696f6a]
		r12 = ""
		r9 = (r9 + String(r10(r12)))
		r10 = a0[<invalid-map:6c706572]
		r13 = "<span class=\"parse-error\">$1</span"
		r10 = r10(Scope[1156][6]["RE_BAD_CHARACTERS"], r13)
		ACCU = Scope[1156][10]["AddressError"]
		throw new Scope[1156][10]["AddressError"](r9, r10)
	}
	r8 = a0[<invalid-map:6374616d]
	r1 = r8(Scope[1156][6]["RE_BAD_ADDRESS"])
	if (r8(Scope[1156][6]["RE_BAD_ADDRESS"]))
	{
		r9 = "Address failed regex:"
		r10 = r1[<invalid-map:6e696f6a]
		r12 = ""
		r9 = (r9 + String(r10(r12)))
		r10 = a0[<invalid-map:6c706572]
		r13 = "<span class=\"parse-error\">$1</span"
		r10 = r10(Scope[1156][6]["RE_BAD_ADDRESS"], r13)
		ACCU = Scope[1156][10]["AddressError"]
		throw new Scope[1156][10]["AddressError"](r9, r10)
	}
	r2 = []
	r8 = a0[<invalid-map:696c7073]
	r10 = "::"
	r3 = r8(r10)
	r8 = r3["length"]
	if (r8 === 2)
	{
		r9 = r3[0]
		r8 = r9[<invalid-map:696c7073]
		r10 = ":"
		r4 = r8(r10)
		r9 = r3[1]
		r8 = r9[<invalid-map:696c7073]
		r10 = ":"
		r5 = r8(r10)
		r8 = r4["length"]
		if (r8 === 1)
		{
			r8 = r4[0]
			if (r8 === "")
			{
				r4 = []
			}
		}
		r8 = r5["length"]
		if (r8 === 1)
		{
			r8 = r5[0]
			if (r8 === "")
			{
				r5 = []
			}
		}
		r8 = this["groups"]
		r9 = r4["length"]
		r6 = (r8 - (r9 + r5["length"]))
		if (!(r8 - (r9 + r5["length"])))
		{
			r9 = "Error parsing groups"
			ACCU = Scope[1156][10]["AddressError"]
			throw new Scope[1156][10]["AddressError"](r9)
		}
		this["elidedGroups"] = r6
		this["elisionBegin"] = r4["length"]
		r9 = r4["length"]
		this["elisionEnd"] = (r9 + this["elidedGroups"])
		r8 = r2[<invalid-map:636e6f63]
		r2 = r8(r4)
		r7 = 0
		while (true)
		{
			if (!r7 < r6) break
			r8 = r2[<invalid-map:68737570]
			r10 = "0"
			ACCU = r8(r10)
			r7++
			r7 = r7
		}
		r8 = r2[<invalid-map:636e6f63]
		r2 = r8(r5)
	}
	else
	{
		r8 = r3["length"]
		if (r8 === 1)
		{
			r8 = a0[<invalid-map:696c7073]
			r10 = ":"
			r2 = r8(r10)
			this["elidedGroups"] = 0
		}
		else
		{
			r9 = "Too many :: groups found"
			ACCU = Scope[1156][10]["AddressError"]
			throw new Scope[1156][10]["AddressError"](r9)
		}
	}
	r8 = r2[<invalid-map:70616d]
	r2 = r8(func_unknown_496661)
	r8 = r2["length"]
	if (!r8 === this["groups"])
	{
		r9 = "Incorrect number of groups found"
		ACCU = Scope[1156][10]["AddressError"]
		throw new Scope[1156][10]["AddressError"](r9)
	}
	return r2
}
function func_unknown_496661(a0)
{
	r1 = <invalid-map:73726170(a0, 16)
	r0 = r1["toString"]
	return r0(16)
}
function func_unknown_495288(a0)
{
	r3 = a0[<invalid-map:696c7073]
	r5 = ":"
	r0 = r3(r5)
	r4 = r0[<invalid-map:63696c73]
	r4 = r4(-1)
	r4 = r4[0]
	r3 = r4[<invalid-map:6374616d]
	r1 = r3(Scope[1156][5]["RE_ADDRESS"])
	if (r3(Scope[1156][5]["RE_ADDRESS"]))
	{
		this["parsedAddress4"] = r1[0]
		r5 = this["parsedAddress4"]
		ACCU = Scope[1156][8]["Address4"]
		this["address4"] = new Scope[1156][8]["Address4"](r5)
		r2 = 0
		while (true)
		{
			r4 = this["address4"]
			if (!r2 < r4["groups"]) break
			r4 = /^0[0-9]+/
			r3 = r4[<invalid-map:74736574]
			r5 = this["address4"]
			r5 = r5["parsedAddress"]
			r5 = r5[r2]
			if (!r3(r5)) continue
			r4 = "IPv4 addresses can't have leading zeroes."
			r5 = a0[<invalid-map:6c706572]
			r10 = this["address4"]
			r10 = r10["parsedAddress"]
			r9 = r10[<invalid-map:70616d]
			r9 = r9(Scope[1156][14])
			r8 = r9[<invalid-map:6e696f6a]
			r10 = "."
			r8 = r8(r10)
			r5 = r5(Scope[1156][5]["RE_ADDRESS"], r8)
			ACCU = Scope[1156][10]["AddressError"]
			throw new Scope[1156][10]["AddressError"](r4, r5)
			r2++
			r2 = r2
		}
		this["v4"] = true
		r4 = (r0["length"] - 1)
		r6 = this["address4"]
		r5 = r6["toGroup6"]
		r0[r4] = r5()
		r3 = r0[<invalid-map:6e696f6a]
		r5 = ":"
		a0 = r3(r5)
	}
	return a0
}
function func_unknown_495222()
{
	r2 = this["bigInt"]
	r2 = r2()
	r1 = r2["toString"]
	r1 = r1(2)
	r0 = r1[<invalid-map:53646170]
	r3 = "0"
	return r0(Scope[1156][6]["BITS"], r3)
}
function func_unknown_494636()
{
	r0 = undefined
	r1 = []
	r2 = 0
	r3 = []
	r0 = 0
	while (true)
	{
		r9 = this["parsedAddress"]
		if (!r0 < r9["length"]) break
		r9 = this["parsedAddress"]
		r9 = r9[r0]
		r7 = <invalid-map:73726170(r9, 16)
		if (r7 === 0)
		{
			r8 = Number(r2)
			Number(r2)++
			r2 = Number(r2)
			ACCU = r8
		}
		if (!!(r7 === 0)) continue
		if (!r2 > 0) continue
		if (r2 > 1)
		{
			r8 = r3[<invalid-map:68737570]
			[0, 0][0] = (r0 - r2)
			[0, 0][1] = (r0 - 1)
			ACCU = r8([0, 0])
		}
		r2 = 0
		r0++
		r0 = r0
	}
	if (r2 > 1)
	{
		r8 = r3[<invalid-map:68737570]
		r12 = this["parsedAddress"]
		r12 = r12["length"]
		[0, 0][0] = (r12 - r2)
		r12 = this["parsedAddress"]
		[0, 0][1] = (r12["length"] - 1)
		ACCU = r8([0, 0])
	}
	r8 = r3[<invalid-map:70616d]
	r4 = r8(func_unknown_494886)
	r8 = r3["length"]
	if (r8 > 0)
	{
		r8 = r4[<invalid-map:65646e69]
		r12 = r4
		r10 = <invalid-map:6874614d[<invalid-map:78616d].call(<invalid-map:6874614d, ...r12)
		r6 = r8(r10)
		r9 = this["parsedAddress"]
		r10 = r3[r6]
		r1 = Scope[1156][15](r9, r10)
	}
	else
	{
		r1 = this["parsedAddress"]
	}
	r0 = 0
	while (true)
	{
		if (!r0 < r1["length"]) break
		r8 = r1[r0]
		if (!!(r8 === "compact")) continue
		r12 = r1[r0]
		r11 = <invalid-map:73726170(r12, 16)
		r10 = r11["toString"]
		ACCU = r10(16)
		r10 = r10(16)
		r1[r0] = ACCU
		ACCU = r10
		r0++
		r0 = r0
	}
	r8 = r1[<invalid-map:6e696f6a]
	r10 = ":"
	r5 = r8(r10)
	r8 = r5[<invalid-map:6c706572]
	r10 = /^compact$/
	r11 = "::"
	r5 = r8(r10, r11)
	r8 = r5[<invalid-map:6c706572]
	r10 = /(^compact)|(compact$)/
	r11 = ":"
	r5 = r8(r10, r11)
	r8 = r5[<invalid-map:6c706572]
	r10 = /compact/
	r11 = ""
	r5 = r8(r10, r11)
	return r8(r10, r11)
}
function func_unknown_494886(a0)
{
	r0 = a0[1]
	return ((r0 - a0[0]) + 1)
}
function func_unknown_494421(a0)
{
	if (!a0)
	{
		a0 = {}
	}
	r4 = (this["subnetMask"] / 4)
	r0 = <invalid-map:6874614d["floor"](r4)
	r7 = this["canonicalForm"]
	r7 = r7()
	r6 = r7[<invalid-map:6c706572]
	r8 = /:/g
	r9 = ""
	r6 = r6(r8, r9)
	r5 = r6[<invalid-map:696c7073]
	r7 = ""
	r5 = r5(r7)
	r4 = r5[<invalid-map:63696c73]
	r4 = r4(0, r0)
	r3 = r4[<invalid-map:65766572]
	r3 = r3()
	r2 = r3[<invalid-map:6e696f6a]
	r4 = "."
	r1 = r2(r4)
	ACCU = r0 > 0
	if (r0 > 0)
	{
		ACCU = a0["omitSuffix"]
		if (a0["omitSuffix"])
		{
			ACCU = r1
		}
		else
		{
			r2 = String(r1)
			ACCU = (r2 + ".ip6.arpa.")
		}
	}
	else
	{
		ACCU = a0["omitSuffix"]
		if (a0["omitSuffix"])
		{
			ACCU = ""
		}
		else
		{
			ACCU = "ip6.arpa."
		}
	}
	return ACCU
}
function func_unknown_494358()
{
	r0 = this["getBitsBase2"]
	r2 = this["subnetMask"]
	return r0(r2, Scope[1156][6]["BITS"])
}
function func_unknown_494184(a0, a1)
{
	r0 = (a1 - a0)
	r1 = ((a1 - a0) % 4)
	if (!r1 === 0)
	{
		r2 = "Length of bits to retrieve must be divisible by four"
		ACCU = Error
		throw new Error(r2)
	}
	r3 = this["getBits"]
	r3 = r3(a0, a1)
	r2 = r3["toString"]
	r2 = r2(16)
	r1 = r2[<invalid-map:53646170]
	r3 = (r0 / 4)
	r4 = "0"
	return r1(r3, r4)
}
