function func_unknown_494126(a0, a1)
{
	r1 = this["binaryZeroPad"]
	r1 = r1()
	r0 = r1[<invalid-map:63696c73]
	return r0(a0, a1)
}
function func_unknown_494063(a0, a1)
{
	r1 = "0b"
	r2 = this["getBitsBase2"]
	r1 = (r1 + String(r2(a0, a1)))
	return BigInt(r1)
}
function func_unknown_493947()
{
	r5 = Object["keys"](Scope[1156][6]["TYPES"])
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
			r10 = this["isInSubnet"]
			ACCU = Scope[1157][2]
			r12 = new Scope[1157][2](r0)
			if (!r10(r12)) continue
			r7 = Scope[1156][6]["TYPES"][r2]
			ACCU = 1
			r6 = 1
			break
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
	switch (r6)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r8
		throw r7
	}
	case (1):
	{
		return r7
	}
	return "Global unicast"
}
function func_unknown_493789()
{
	r4 = this["getBits"]
	r4 = r4(12, 16)
	r3 = r4["toString"]
	r3 = r3(10)
	r0 = Scope[1156][6]["SCOPES"][<invalid-map:73726170(r3, 10)]
	r1 = this["getType"]
	r1 = r1()
	if (r1 === "Global unicast")
	{
		if (!(r0 === "Link local"))
		{
			r0 = <invalid-map:626f6c47
		}
	}
	ACCU = r0
	if (!r0)
	{
		ACCU = "Unknown"
	}
	return ACCU
}
function func_unknown_493716()
{
	r2 = "1"
	r0 = BigInt(r2)
	r3 = this["_endAddress"]
	r3 = r3()
	r3 = (r3 - r0)
	return Scope[1157][2]["fromBigInt"](r3)
}
function func_unknown_493654()
{
	r2 = this["_endAddress"]
	r2 = r2()
	return Scope[1157][2]["fromBigInt"](r2)
}
function func_unknown_493572()
{
	r1 = "0b"
	r2 = this["mask"]
	r2 = r2()
	r4 = "1"
	r3 = r4[<invalid-map:65706572]
	r1 = (r1 + String((r2 + r3((Scope[1156][6]["BITS"] - this["subnetMask"])))))
	return BigInt(r1)
}
function func_unknown_493494()
{
	r2 = "1"
	r0 = BigInt(r2)
	r3 = this["_startAddress"]
	r3 = r3()
	r3 = (r3 + r0)
	return Scope[1157][2]["fromBigInt"](r3)
}
function func_unknown_493428()
{
	r2 = this["_startAddress"]
	r2 = r2()
	return Scope[1157][2]["fromBigInt"](r2)
}
function func_unknown_493344()
{
	r1 = "0b"
	r2 = this["mask"]
	r2 = r2()
	r4 = "0"
	r3 = r4[<invalid-map:65706572]
	r1 = (r1 + String((r2 + r3((Scope[1156][6]["BITS"] - this["subnetMask"])))))
	return BigInt(r1)
}
function func_unknown_493209(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = 128
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r6 = (r0 - Scope[1156][6]["BITS"])
	r2 = <invalid-map:6874614d[<invalid-map:736261](r6)
	ACCU = ((Scope[1156][6]["BITS"] - this["subnetMask"]) - r2) < 0
	if (((Scope[1156][6]["BITS"] - this["subnetMask"]) - r2) < 0)
	{
		ACCU = "0"
	}
	else
	{
		r7 = "2"
		r6 = BigInt(r7)
		r6 = (r6 ** BigInt(((Scope[1156][6]["BITS"] - this["subnetMask"]) - r2)))
		r5 = r6["toString"]
		r5 = r5(10)
		ACCU = Scope[1156][13](r5)
	}
	return ACCU
}
function func_unknown_493144(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = this["subnetMask"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r1 = this["getBitsBase2"]
	return r1(0, r0)
}
function func_unknown_493072()
{
	r2 = this["correctForm"]
	r2 = r2()
	r1 = r2[<invalid-map:6c706572]
	r3 = /:/g
	r4 = "-"
	r0 = String(r1(r3, r4))
	return (r0 + ".ipv6-literal.net")
}
function func_unknown_492815(a0)
{
	r5 = a0[<invalid-map:6c706572]
	r7 = /(\.ip6\.arpa)?\.$/
	r8 = ""
	r0 = r5(r7, r8)
	r5 = r0["length"]
	if (!r5 === 63)
	{
		r6 = "Invalid 'ip6.arpa' form."
		ACCU = Scope[1156][10]["AddressError"]
		throw new Scope[1156][10]["AddressError"](r6)
	}
	r6 = r0[<invalid-map:696c7073]
	r8 = "."
	r6 = r6(r8)
	r5 = r6[<invalid-map:65766572]
	r2 = r5()
	r3 = 7
	ACCU = 7
	while (true)
	{
		if (!r3 > 0) break
		r4 = (r3 * 4)
		r5 = r2[<invalid-map:696c7073]
		r9 = ":"
		r6 = r2
		r7 = r4
		ACCU = r5(r7, 0, r9)
		r3--
		r3 = r3
	}
	r5 = r2[<invalid-map:6e696f6a]
	r7 = ""
	r0 = r5(r7)
	ACCU = Scope[1157][2]
	return new Scope[1157][2](r0)
}
function func_unknown_492692(a0)
{
	ACCU = Scope[1156][8]["Address4"]
	r0 = new Scope[1156][8]["Address4"](r0)
	r3 = "::ffff:"
	r4 = r0["correctForm"]
	r3 = (r3 + String(r4()))
	r3 = (r3 + "/")
	r3 = (r3 + String((Scope[1156][6]["BITS"] - (Scope[1156][5]["BITS"] - r0["subnetMask"]))))
	ACCU = Scope[1157][2]
	return new Scope[1157][2](r3)
}
function func_unknown_492212(a0)
{
	r0 = undefined
	r1 = null
	r2 = undefined
	r3 = a0[<invalid-map:65646e69]
	r5 = "["
	r3 = r3(r5)
	if (!r3 === -1)
	r3 = a0[<invalid-map:65646e69]
	r5 = "]:"
	r3 = r3(r5)
		&& (!r3 === -1)
	{
		r2 = Scope[1156][6]["RE_URL_WITH_PORT"]["exec"](a0)
		if (Scope[1156][6]["RE_URL_WITH_PORT"]["exec"](a0) == null)
		{
			return {"error": "failed to parse address with port", "address": null, "port": null}
		}
		r0 = r2[1]
		r1 = r2[2]
	}
	else
	{
		r3 = a0[<invalid-map:65646e69]
		r5 = "/"
		r3 = r3(r5)
		if (!r3 === -1)
		{
			r3 = a0[<invalid-map:6c706572]
			r5 = /^[a-z0-9]+:\/\//
			r6 = ""
			a0 = r3(r5, r6)
			r2 = Scope[1156][6]["RE_URL"]["exec"](a0)
			if (Scope[1156][6]["RE_URL"]["exec"](a0) == null)
			{
				return {"error": "failed to parse address from URL", "address": null, "port": null}
			}
			r0 = r2[1]
		}
		else
		{
			r0 = a0
			ACCU = r0
		}
	}
	if (r1)
	{
		r1 = <invalid-map:73726170(r1, 10)
		ACCU = r1 < 0
		if (!r1 < 0)
		{
			ACCU = r1 > 65536
		}
		if (ACCU)
		{
			r1 = null
		}
	}
	else
	{
		r1 = null
	}
	ACCU = Scope[1157][2]
	{"address": <uninitialized_value, "port": <uninitialized_value}["address"] = new Scope[1157][2](r0)
	{"address": <uninitialized_value, "port": <uninitialized_value}["port"] = r1
	return {"address": <uninitialized_value, "port": <uninitialized_value}
}
function func_unknown_492065(a0)
{
	r4 = a0["toString"]
	r4 = r4(16)
	r3 = r4[<invalid-map:53646170]
	r6 = "0"
	r0 = r3(32, r6)
	r1 = []
	r2 = undefined
	r2 = 0
	while (true)
	{
		if (!r2 < Scope[1156][6]["GROUPS"]) break
		r3 = r1[<invalid-map:68737570]
		r5 = r0[<invalid-map:63696c73]
		r7 = (r2 * 4)
		r8 = ((r2 + 1) * 4)
		r5 = r5(r7, r8)
		ACCU = r3(r5)
		r2++
		r2 = r2
	}
	r4 = r1[<invalid-map:6e696f6a]
	r6 = ":"
	r4 = r4(r6)
	ACCU = Scope[1157][2]
	return new Scope[1157][2](r4)
}
function func_unknown_492005(a0)
{
	try
	{
		ACCU = Scope[1157][2]
		ACCU = new Scope[1157][2](<context>)
		return true
	}
	catch {}
	ACCU = null
	return false
}
function func_unknown_491191(a0, a1)
{
	this["addressMinusSuffix"] = ""
	this["parsedSubnet"] = ""
	this["subnet"] = "/128"
	this["subnetMask"] = 128
	this["v4"] = false
	this["zone"] = ""
	this["isInSubnet"] = Scope[1156][4]["isInSubnet"]
	this["isCorrect"] = Scope[1156][4]["isCorrect"](Scope[1156][6]["BITS"])
	if (a1 == undefined)
	{
		this["groups"] = Scope[1156][6]["GROUPS"]
		ACCU = Scope[1156][6]["GROUPS"]
	}
	else
	{
		this["groups"] = a1
		ACCU = a1
	}
	this["address"] = a0
	r0 = Scope[1156][6]["RE_SUBNET_STRING"]["exec"](a0)
	if (Scope[1156][6]["RE_SUBNET_STRING"]["exec"](a0))
	{
		r4 = r0[0]
		r3 = r4[<invalid-map:6c706572]
		r5 = "/"
		r6 = ""
		this["parsedSubnet"] = r3(r5, r6)
		r4 = this["parsedSubnet"]
		this["subnetMask"] = <invalid-map:73726170(r4, 10)
		r3 = "/"
		this["subnet"] = (r3 + String(this["subnetMask"]))
		r4 = this["subnetMask"]
		if (Number[<invalid-map:614e7369](r4))
		r2 = this["subnetMask"]
			|| (r2 < 0)
		r2 = this["subnetMask"]
			|| (r2 > Scope[1156][6]["BITS"])
		{
			r3 = "Invalid subnet mask."
			ACCU = Scope[1156][10]["AddressError"]
			throw new Scope[1156][10]["AddressError"](r3)
		}
		r2 = a0[<invalid-map:6c706572]
		r5 = ""
		a0 = r2(Scope[1156][6]["RE_SUBNET_STRING"], r5)
	}
	else
	{
		r3 = /\//
		r2 = r3[<invalid-map:74736574]
		if (r2(a0))
		{
			r3 = "Invalid subnet mask."
			ACCU = Scope[1156][10]["AddressError"]
			throw new Scope[1156][10]["AddressError"](r3)
		}
	}
	r1 = Scope[1156][6]["RE_ZONE_STRING"]["exec"](a0)
	if (Scope[1156][6]["RE_ZONE_STRING"]["exec"](a0))
	{
		this["zone"] = r1[0]
		r2 = a0[<invalid-map:6c706572]
		r5 = ""
		a0 = r2(Scope[1156][6]["RE_ZONE_STRING"], r5)
	}
	this["addressMinusSuffix"] = a0
	r3 = this[<invalid-map:73726170]
	r5 = this["addressMinusSuffix"]
	this["parsedAddress"] = r3(r5)
	return undefined
}
function func_unknown_490339(a0)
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
				ACCU = Scope[1156][2](r9, r10, r11)
				ACCU = GeneratorStep(r7)
			}
		}
	}
	ACCU = Scope[1156][3](r0, a0)
	return r0
}
function func_unknown_490288(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_490214(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_490122(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_489905(a0, a1, a2, a3)
{
	r1 = Scope[1156]
	Scope[1158][3] = a1
	Scope[1158][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[1158][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[1158][3], Scope[1158][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[1158][3], Scope[1158][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[1158][3], Scope[1158][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[1158][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_490066
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_490066()
{
	return Scope[1158][3][Scope[1158][2]]
}
function func_unknown_491155(a0)
{
	return (a0 & 255)
}
function func_unknown_491090(a0)
{
	r2 = <invalid-map:73726170(a0, 16)
	r1 = r2["toString"]
	r1 = r1(16)
	r0 = r1[<invalid-map:53646170]
	r3 = "0"
	return r0(4, r3)
}
function func_unknown_490949(a0, a1)
{
	r0 = []
	r1 = []
	r2 = undefined
	r2 = 0
	while (true)
	{
		if (!r2 < a0["length"]) break
		if (r2 < a1[0])
		{
			r3 = r0[<invalid-map:68737570]
			r5 = a0[r2]
			ACCU = r3(r5)
			continue
		}
		if (!r2 > a1[1]) continue
		r3 = r1[<invalid-map:68737570]
		r5 = a0[r2]
		ACCU = r3(r5)
		r2++
		r2 = r2
	}
	r4 = r0[<invalid-map:636e6f63]
	r4 = r4(["compact"])
	r3 = r4[<invalid-map:636e6f63]
	return r3(r1)
}
function func_unknown_490785(a0)
{
	r0 = a0[<invalid-map:6c706572]
	r2 = /^(0{1,})([1-9]+)$/
	r3 = "<span class=\"parse-error\">$1</span>$2"
	a0 = r0(r2, r3)
	r0 = a0[<invalid-map:6c706572]
	r2 = /^(0{1,})(0)$/
	r3 = "<span class=\"parse-error\">$1</span>$2"
	a0 = r0(r2, r3)
	return r0(r2, r3)
}
function func_unknown_490700(a0)
{
	r0 = /(\d+)(\d{3})/
	while (true)
	{
		r1 = r0[<invalid-map:74736574]
		if (!r1(a0)) break
		r1 = a0[<invalid-map:6c706572]
		r4 = "$1,$2"
		a0 = r1(r0, r4)
	}
	return a0
}
function func_unknown_490643(a0)
{
	if (!a0)
	{
		r1 = "Assertion failed."
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_488257()
{
	r3 = Scope[1]
	Scope[1159][4] = null
	Scope[1159][5] = func_unknown_489111
	Scope[1159][6] = func_unknown_489150
	if (Scope[1][710])
	{
		return Scope[1][709]
	}
	Scope[1][710] = 1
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
			ACCU = func_unknown_488334
		}
		else
		{
			ACCU = func_unknown_488551
		}
	}
	Scope[1159][2] = ACCU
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
			ACCU = func_unknown_488643
		}
		else
		{
			ACCU = func_unknown_488717
		}
	}
	Scope[1159][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_488768
	}
	r0 = ACCU
	r7 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][709], r7, {"value": <true})
	Scope[1][709]["ADDRESS_BOUNDARY"] = undefined
	Scope[1][709]["groupPossibilities"] = Scope[1159][5]
	Scope[1][709]["padGroup"] = Scope[1159][6]
	Scope[1][709]["simpleRegularExpression"] = func_unknown_489245
	Scope[1][709]["possibleElisions"] = func_unknown_489481
	r5 = Scope[1][705]()
	Scope[1159][4] = r0(r5)
	Scope[1][709]["ADDRESS_BOUNDARY"] = "[^A-Fa-f0-9:]"
	return Scope[1][709]
}
function func_unknown_488768(a0)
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
				ACCU = Scope[1159][2](r9, r10, r11)
				ACCU = GeneratorStep(r7)
			}
		}
	}
	ACCU = Scope[1159][3](r0, a0)
	return r0
}
function func_unknown_488717(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_488643(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_488551(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_488334(a0, a1, a2, a3)
{
	r1 = Scope[1159]
	Scope[1160][3] = a1
	Scope[1160][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[1160][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[1160][3], Scope[1160][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[1160][3], Scope[1160][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[1160][3], Scope[1160][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[1160][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_488495
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_488495()
{
	return Scope[1160][3][Scope[1160][2]]
}
function func_unknown_489481(a0, a1, a2)
{
	ACCU = a1
	if (a1)
	{
		ACCU = ""
	}
	else
	{
		ACCU = ":"
	}
	r0 = ACCU
	ACCU = a2
	if (a2)
	{
		ACCU = ""
	}
	else
	{
		ACCU = ":"
	}
	r1 = ACCU
	r2 = []
	if (!(a1))
	{
		if (!(a2))
		{
			r5 = r2[<invalid-map:68737570]
			r7 = "::"
			ACCU = r5(r7)
		}
	}
	if (a1)
	{
		if (a2)
		{
			r5 = r2[<invalid-map:68737570]
			r7 = ""
			ACCU = r5(r7)
		}
	}
	ACCU = a2
	if (a2)
	{
		ACCU = !(a1)
	}
	if (!ACCU)
	{
		ACCU = !(a2)
		if (!(a2))
		{
			ACCU = a1
		}
	}
	if (ACCU)
	{
		r5 = r2[<invalid-map:68737570]
		r7 = ":"
		ACCU = r5(r7)
	}
	r5 = r2[<invalid-map:68737570]
	r7 = String(r0)
	r7 = (r7 + "(:0{1,4}){1,")
	r7 = (r7 + String((a0 - 1)))
	r7 = (r7 + "}")
	ACCU = r5(r7)
	r5 = r2[<invalid-map:68737570]
	r7 = "(0{1,4}:){1,"
	r7 = (r7 + String((a0 - 1)))
	r7 = (r7 + "}")
	r7 = (r7 + String(r1))
	ACCU = r5(r7)
	r5 = r2[<invalid-map:68737570]
	r7 = "(0{1,4}:){"
	r7 = (r7 + String((a0 - 1)))
	r7 = (r7 + "}0{1,4}")
	ACCU = r5(r7)
	r3 = 1
	while (true)
	{
		if (!r3 < (a0 - 1)) break
		r4 = 1
		while (true)
		{
			if (!r4 < (a0 - r3)) continue
			r5 = r2[<invalid-map:68737570]
			r7 = "(0{1,4}:){"
			r7 = (r7 + String(r4))
			r7 = (r7 + "}:(0{1,4}:){")
			r8 = (a0 - r4)
			r7 = (r7 + String(((r8 - r3) - 1)))
			r7 = (r7 + "}0{1,4}")
			ACCU = r5(r7)
			r4++
			r4 = r4
		}
		r3++
		r3 = r3
	}
	return Scope[1159][5](r2)
}
function func_unknown_489245(a0)
{
	r1 = Scope[1159]
	Scope[1161][2] = a0
	Scope[1161][3] = null
	Scope[1161][3] = []
	ACCU = Scope[1161][2][<invalid-map:45726f66](func_unknown_489270)
	r0 = Scope[1161][3][<invalid-map:70616d](func_unknown_489324)
	r2 = r0[<invalid-map:68737570]
	r5 = Scope[1161][2][<invalid-map:70616d](Scope[1159][6])
	r4 = r5[<invalid-map:6e696f6a]
	r6 = ":"
	r4 = r4(r6)
	ACCU = r2(r4)
	return Scope[1159][5](r0)
}
function func_unknown_489324(a0)
{
	r0 = Scope[1161]
	Scope[1162][2] = a0
	r2 = Scope[1161][2][<invalid-map:70616d](func_unknown_489333)
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ":"
	return r1(r3)
}
function func_unknown_489333(a0, a1)
{
	if (a1 === Scope[1162][2])
	{
		if (a1 === 0)
		ACCU = a1 === (Scope[1159][4]["GROUPS"] - 1)
			|| (a1 === (Scope[1159][4]["GROUPS"] - 1))
		{
			ACCU = ":"
		}
		else
		{
			ACCU = ""
		}
		r0 = ACCU
		[0, 0][0] = Scope[1159][6](a0)
		[0, 0][1] = r0
		return Scope[1159][5]([0, 0])
	}
	return Scope[1159][6](a0)
}
function func_unknown_489270(a0, a1)
{
	r0 = <invalid-map:73726170(a0, 16)
	if (r0 === 0)
	{
		ACCU = Scope[1161][3][<invalid-map:68737570](a1)
	}
	return undefined
}
function func_unknown_489150(a0)
{
	r0 = a0["length"]
	ACCU = r0 < 4
	if (r0 < 4)
	{
		r0 = "0{0,"
		r0 = (r0 + String((4 - a0["length"])))
		r0 = (r0 + "}")
		ACCU = (r0 + String(a0))
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_489111(a0)
{
	r0 = "("
	r1 = a0[<invalid-map:6e696f6a]
	r3 = "|"
	r0 = (r0 + String(r1(r3)))
	return (r0 + ")")
}
function func_unknown_487629()
{
	r3 = Scope[1]
	Scope[1163][2] = func_unknown_487785
	Scope[1163][3] = func_unknown_487978
	if (Scope[1][707])
	{
		return Scope[1][706]
	}
	Scope[1][707] = 1
	r7 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][706], r7, {"value": <true})
	Scope[1][706]["spanAllZeroes"] = Scope[1163][2]
	Scope[1][706]["spanAll"] = func_unknown_487856
	Scope[1][706]["spanLeadingZeroes"] = func_unknown_488049
	Scope[1][706]["simpleGroup"] = func_unknown_488106
	return Scope[1][706]
}
function func_unknown_488106(a0, a1)
{
	r1 = Scope[1163]
	Scope[1164][2] = null
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a1
	}
	Scope[1164][2] = ACCU
	r3 = r0[<invalid-map:696c7073]
	r5 = ":"
	r3 = r3(r5)
	r2 = r3[<invalid-map:70616d]
	return r2(func_unknown_488138)
}
function func_unknown_488138(a0, a1)
{
	r1 = /group-v4/
	r0 = r1[<invalid-map:74736574]
	ACCU = r0(a0)
	if (r0(a0))
	{
		ACCU = a0
	}
	else
	{
		r0 = "<span class=\"hover-group group-"
		r0 = (r0 + String((a1 + Scope[1164][2])))
		r0 = (r0 + "\"")
		r0 = (r0 + String(Scope[1163][3](a0)))
		ACCU = (r0 + "</span")
	}
	return ACCU
}
function func_unknown_488049(a0)
{
	r2 = a0[<invalid-map:696c7073]
	r4 = ":"
	r2 = r2(r4)
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_488077)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ":"
	return r0(r2)
}
function func_unknown_488077(a0)
{
	return Scope[1163][3](a0)
}
function func_unknown_487978(a0)
{
	r0 = a0[<invalid-map:6c706572]
	r2 = /^(0+)/
	r3 = "<span class=\"zero\">$1</span"
	return r0(r2, r3)
}
function func_unknown_487856(a0, a1)
{
	r1 = Scope[1163]
	Scope[1165][2] = null
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a1
	}
	Scope[1165][2] = ACCU
	r4 = r0[<invalid-map:696c7073]
	r6 = ""
	r4 = r4(r6)
	r3 = r4[<invalid-map:70616d]
	r3 = r3(func_unknown_487887)
	r2 = r3[<invalid-map:6e696f6a]
	r4 = ""
	return r2(r4)
}
function func_unknown_487887(a0, a1)
{
	r0 = "<span class=\"digit value-"
	r0 = (r0 + String(a0))
	r0 = (r0 + " position-")
	r0 = (r0 + String((a1 + Scope[1165][2])))
	r0 = (r0 + "\"")
	r0 = (r0 + String(Scope[1163][2](a0)))
	return (r0 + "</span")
}
function func_unknown_487785(a0)
{
	r0 = a0[<invalid-map:6c706572]
	r2 = /(0+)/g
	r3 = "<span class=\"zero\">$1</span"
	return r0(r2, r3)
}
function func_unknown_485931()
{
	if (!Scope[1][704])
	{
		Scope[1][704] = 1
		r3 = "__esModule"
		ACCU = Object["defineProperty"](Scope[1][703], r3, {"value": <true})
		r10 = undefined
		Scope[1][703]["BITS"] = undefined
		Scope[1][703]["GROUPS"] = r10
		Scope[1][703]["SCOPES"] = r10
		Scope[1][703]["TYPES"] = r10
		Scope[1][703]["RE_BAD_CHARACTERS"] = r10
		Scope[1][703]["RE_BAD_ADDRESS"] = r10
		Scope[1][703]["RE_SUBNET_STRING"] = r10
		Scope[1][703]["RE_ZONE_STRING"] = r10
		Scope[1][703]["RE_URL"] = r10
		Scope[1][703]["RE_URL_WITH_PORT"] = r10
		Scope[1][703]["BITS"] = 128
		Scope[1][703]["GROUPS"] = 8
		Scope[1][703]["SCOPES"] = {0: "Reserved", 1: "Interface local", 2: "Link local", 4: "Admin local", 5: "Site local", 8: "Organization local", 14: <invalid-map:626f6c47, 15: "Reserved"}
		Scope[1][703]["TYPES"] = {"ff01::1/128": "Multicast (All nodes on this interface)", "ff01::2/128": "Multicast (All routers on this interface)", "ff02::1/128": "Multicast (All nodes on this link)", "ff02::2/128": "Multicast (All routers on this link)", "ff05::2/128": "Multicast (All routers in this site)", "ff02::5/128": "Multicast (OSPFv3 AllSPF routers)", "ff02::6/128": "Multicast (OSPFv3 AllDR routers)", "ff02::9/128": "Multicast (RIP routers)", "ff02::a/128": "Multicast (EIGRP routers)", "ff02::d/128": "Multicast (PIM routers)", "ff02::16/128": "Multicast (MLDv2 reports)", "ff01::fb/128": "Multicast (mDNSv6)", "ff02::fb/128": "Multicast (mDNSv6)", "ff05::fb/128": "Multicast (mDNSv6)", "ff02::1:2/128": "Multicast (All DHCP servers and relay agents on this link)", "ff05::1:2/128": "Multicast (All DHCP servers and relay agents in this site)", "ff02::1:3/128": "Multicast (All DHCP servers on this link)", "ff05::1:3/128": "Multicast (All DHCP servers in this site)", "::/128": "Unspecified", "::1/128": "Loopback", "ff00::/8": "Multicast", "fe80::/10": "Link-local unicast"}
		Scope[1][703]["RE_BAD_CHARACTERS"] = /([^0-9a-f:/%])/gi
		Scope[1][703]["RE_BAD_ADDRESS"] = /([0-9a-f]{5,}|:{3,}|[^:]:$|^:[^:]|\/$)/gi
		Scope[1][703]["RE_SUBNET_STRING"] = /\/\d{1,3}(?=%|$)/
		Scope[1][703]["RE_ZONE_STRING"] = /%.*$/
		Scope[1][703]["RE_URL"] = /^\[{0,1}([0-9a-f:]+)\]{0,1}/
		r1 = /\[([0-9a-f:]+)\]:([0-9]{1,5})/
		Scope[1][703]["RE_URL_WITH_PORT"] = /\[([0-9a-f:]+)\]:([0-9]{1,5})/
		ACCU = r1
	}
	return Scope[1][703]
}
function func_unknown_482455()
{
	r2 = Scope[1]
	Scope[1166][4] = null
	Scope[1166][5] = null
	Scope[1166][6] = null
	if (Scope[1][700])
	{
		return Scope[1][690]
	}
	Scope[1][700] = 1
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
			ACCU = func_unknown_482532
		}
		else
		{
			ACCU = func_unknown_482749
		}
	}
	Scope[1166][2] = ACCU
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
			ACCU = func_unknown_482841
		}
		else
		{
			ACCU = func_unknown_482915
		}
	}
	Scope[1166][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_482966
	}
	r0 = ACCU
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][690], r6, {"value": <true})
	Scope[1][690]["Address4"] = undefined
	r4 = Scope[1][693]()
	Scope[1166][4] = r0(r4)
	r4 = Scope[1][696]()
	Scope[1166][5] = r0(r4)
	Scope[1166][6] = Scope[1][699]()
	r3 = Scope[1166]
	Scope[1167][2] = null
	r5 = <ClassBoilerplate
	ACCU = DefineClass(r5, func_unknown_483238, null, func_unknown_483796, func_unknown_483844, func_unknown_483965, func_unknown_484041, func_unknown_484207, func_unknown_484259, func_unknown_484361, func_unknown_484438, func_unknown_484498, func_unknown_484670, func_unknown_484767, func_unknown_484851, func_unknown_484917, func_unknown_484995, func_unknown_485077, func_unknown_485139, func_unknown_485221, func_unknown_485262, func_unknown_485340, func_unknown_485396, func_unknown_485522, func_unknown_485583, func_unknown_485650)
	Scope[1167][2] = func_unknown_483238
	Scope[1][690]["Address4"] = Scope[1166]
	return Scope[1][690]
}
function func_unknown_485650()
{
	r0 = this["parsedAddress"]
	r2 = this["address"]
	r1 = r2[<invalid-map:6c706572]
	r4 = "<span class=\"hover-group group-v4 group-6\""
	r6 = r0[<invalid-map:63696c73]
	r6 = r6(0, 2)
	r5 = r6[<invalid-map:6e696f6a]
	r7 = "."
	r4 = (r4 + String(r5(r7)))
	r4 = (r4 + "</span>.<span class=\"hover-group group-v4 group-7\"")
	r6 = r0[<invalid-map:63696c73]
	r6 = r6(2, 4)
	r5 = r6[<invalid-map:6e696f6a]
	r7 = "."
	r4 = (r4 + String(r5(r7)))
	r4 = (r4 + "</span")
	return r1(Scope[1166][5]["RE_ADDRESS"], r4)
}
function func_unknown_485583()
{
	r2 = this["bigInt"]
	r2 = r2()
	r1 = r2["toString"]
	r1 = r1(2)
	r0 = r1[<invalid-map:53646170]
	r3 = "0"
	return r0(Scope[1166][5]["BITS"], r3)
}
function func_unknown_485522()
{
	r0 = this["isInSubnet"]
	r3 = "224.0.0.0/4"
	ACCU = Scope[1167][2]
	r2 = new Scope[1167][2](r3)
	return r0(r2)
}
function func_unknown_485396(a0)
{
	if (!a0)
	{
		a0 = {}
	}
	r4 = this["correctForm"]
	r4 = r4()
	r3 = r4[<invalid-map:696c7073]
	r5 = "."
	r3 = r3(r5)
	r2 = r3[<invalid-map:65766572]
	r2 = r2()
	r1 = r2[<invalid-map:6e696f6a]
	r3 = "."
	r0 = r1(r3)
	ACCU = a0["omitSuffix"]
	if (a0["omitSuffix"])
	{
		ACCU = r0
	}
	else
	{
		r1 = String(r0)
		ACCU = (r1 + ".in-addr.arpa.")
	}
	return ACCU
}
function func_unknown_485340(a0, a1)
{
	r1 = this["binaryZeroPad"]
	r1 = r1()
	r0 = r1[<invalid-map:63696c73]
	return r0(a0, a1)
}
function func_unknown_485262(a0)
{
	if (a0 === undefined)
	{
		a0 = this["subnetMask"]
	}
	r0 = this["getBitsBase2"]
	return r0(0, a0)
}
function func_unknown_485221(a0)
{
	r2 = a0["toString"]
	r2 = r2(16)
	return Scope[1167][2]["fromHex"](r2)
}
function func_unknown_485139()
{
	r2 = "1"
	r0 = BigInt(r2)
	r3 = this["_endAddress"]
	r3 = r3()
	r3 = (r3 - r0)
	return Scope[1167][2]["fromBigInt"](r3)
}
function func_unknown_485077()
{
	r2 = this["_endAddress"]
	r2 = r2()
	return Scope[1167][2]["fromBigInt"](r2)
}
function func_unknown_484995()
{
	r1 = "0b"
	r2 = this["mask"]
	r2 = r2()
	r4 = "1"
	r3 = r4[<invalid-map:65706572]
	r1 = (r1 + String((r2 + r3((Scope[1166][5]["BITS"] - this["subnetMask"])))))
	return BigInt(r1)
}
function func_unknown_484917()
{
	r2 = "1"
	r0 = BigInt(r2)
	r3 = this["_startAddress"]
	r3 = r3()
	r3 = (r3 + r0)
	return Scope[1167][2]["fromBigInt"](r3)
}
function func_unknown_484851()
{
	r2 = this["_startAddress"]
	r2 = r2()
	return Scope[1167][2]["fromBigInt"](r2)
}
function func_unknown_484767()
{
	r1 = "0b"
	r2 = this["mask"]
	r2 = r2()
	r4 = "0"
	r3 = r4[<invalid-map:65706572]
	r1 = (r1 + String((r2 + r3((Scope[1166][5]["BITS"] - this["subnetMask"])))))
	return BigInt(r1)
}
function func_unknown_484670()
{
	r1 = "0x"
	r4 = this["parsedAddress"]
	r3 = r4[<invalid-map:70616d]
	r3 = r3(func_unknown_484715)
	r2 = r3[<invalid-map:6e696f6a]
	r4 = ""
	r1 = (r1 + String(r2(r4)))
	return BigInt(r1)
}
function func_unknown_484715(a0)
{
	return Scope[1166][4]["stringToPaddedHex"](a0)
}
function func_unknown_484498()
{
	r0 = []
	r1 = undefined
	r1 = 0
	while (true)
	{
		if (!r1 < Scope[1166][5]["GROUPS"]) break
		r2 = r0[<invalid-map:68737570]
		r7 = this["parsedAddress"]
		r7 = r7[r1]
		r4 = String(Scope[1166][4]["stringToPaddedHex"](r7))
		r7 = this["parsedAddress"]
		r7 = r7[(r1 + 1)]
		r4 = (r4 + String(Scope[1166][4]["stringToPaddedHex"](r7)))
		ACCU = r2(r4)
		r1 = (r1 + 2)
	}
	r2 = r0[<invalid-map:6e696f6a]
	r4 = ":"
	return r2(r4)
}
function func_unknown_484438()
{
	r1 = this["parsedAddress"]
	r0 = r1[<invalid-map:70616d]
	return r0(func_unknown_484471)
}
function func_unknown_484471(a0)
{
	return <invalid-map:73726170(a0, 10)
}
function func_unknown_484361()
{
	r2 = this["parsedAddress"]
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_484394)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ":"
	return r0(r2)
}
function func_unknown_484394(a0)
{
	return Scope[1166][4]["stringToPaddedHex"](a0)
}
function func_unknown_484259(a0)
{
	r4 = a0[<invalid-map:6c706572]
	r6 = /(\.in-addr\.arpa)?\.$/
	r7 = ""
	r4 = r4(r6, r7)
	r3 = r4[<invalid-map:696c7073]
	r5 = "."
	r3 = r3(r5)
	r2 = r3[<invalid-map:65766572]
	r2 = r2()
	r1 = r2[<invalid-map:6e696f6a]
	r3 = "."
	r0 = r1(r3)
	ACCU = Scope[1167][2]
	return new Scope[1167][2](r0)
}
function func_unknown_484207(a0)
{
	r2 = a0["toString"]
	r2 = r2(16)
	return Scope[1167][2]["fromHex"](r2)
}
function func_unknown_484041(a0)
{
	r5 = a0[<invalid-map:6c706572]
	r7 = /:/g
	r8 = ""
	r5 = r5(r7, r8)
	r4 = r5[<invalid-map:53646170]
	r7 = "0"
	r0 = r4(8, r7)
	r1 = []
	r2 = undefined
	r2 = 0
	while (true)
	{
		if (!r2 < 8) break
		r4 = r0[<invalid-map:63696c73]
		r7 = (r2 + 2)
		r3 = r4(r2, r7)
		r4 = r1[<invalid-map:68737570]
		r6 = <invalid-map:73726170(r3, 16)
		ACCU = r4(r6)
		r2 = (r2 + 2)
	}
	r5 = r1[<invalid-map:6e696f6a]
	r7 = "."
	r5 = r5(r7)
	ACCU = Scope[1167][2]
	return new Scope[1167][2](r5)
}
function func_unknown_483965()
{
	r2 = this["parsedAddress"]
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_483998)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = "."
	return r0(r2)
}
function func_unknown_483998(a0)
{
	return <invalid-map:73726170(a0, 10)
}
function func_unknown_483844(a0)
{
	r1 = a0[<invalid-map:696c7073]
	r3 = "."
	r0 = r1(r3)
	r1 = a0[<invalid-map:6374616d]
	if (!r1(Scope[1166][5]["RE_ADDRESS"]))
	{
		r2 = "Invalid IPv4 address."
		ACCU = Scope[1166][6]["AddressError"]
		throw new Scope[1166][6]["AddressError"](r2)
	}
	return r0
}
function func_unknown_483796(a0)
{
	try
	{
		ACCU = Scope[1167][2]
		ACCU = new Scope[1167][2](<context>)
		return true
	}
	catch {}
	ACCU = null
	return false
}
function func_unknown_483238(a0)
{
	this["groups"] = Scope[1166][5]["GROUPS"]
	this["parsedAddress"] = []
	this["parsedSubnet"] = ""
	this["subnet"] = "/32"
	this["subnetMask"] = 32
	this["v4"] = true
	this["isCorrect"] = Scope[1166][4]["isCorrect"](Scope[1166][5]["BITS"])
	this["isInSubnet"] = Scope[1166][4]["isInSubnet"]
	this["address"] = a0
	r0 = Scope[1166][5]["RE_SUBNET_STRING"]["exec"](a0)
	if (Scope[1166][5]["RE_SUBNET_STRING"]["exec"](a0))
	{
		r3 = r0[0]
		r2 = r3[<invalid-map:6c706572]
		r4 = "/"
		r5 = ""
		this["parsedSubnet"] = r2(r4, r5)
		r3 = this["parsedSubnet"]
		this["subnetMask"] = <invalid-map:73726170(r3, 10)
		r2 = "/"
		this["subnet"] = (r2 + String(this["subnetMask"]))
		r1 = this["subnetMask"]
		if (r1 < 0)
		r1 = this["subnetMask"]
			|| (r1 > Scope[1166][5]["BITS"])
		{
			r2 = "Invalid subnet mask."
			ACCU = Scope[1166][6]["AddressError"]
			throw new Scope[1166][6]["AddressError"](r2)
		}
		r1 = a0[<invalid-map:6c706572]
		r4 = ""
		a0 = r1(Scope[1166][5]["RE_SUBNET_STRING"], r4)
	}
	this["addressMinusSuffix"] = a0
	r2 = this[<invalid-map:73726170]
	this["parsedAddress"] = r2(a0)
	return undefined
}
function func_unknown_482966(a0)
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
				ACCU = Scope[1166][2](r9, r10, r11)
				ACCU = GeneratorStep(r7)
			}
		}
	}
	ACCU = Scope[1166][3](r0, a0)
	return r0
}
