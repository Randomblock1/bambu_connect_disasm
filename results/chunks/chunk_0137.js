function func_unknown_612410(a0, a1, a2)
{
	r0 = Object[<invalid-map:69737361]({"scheme": "null"}, a2)
	r3 = Scope[1][968](a0, r0)
	r4 = Scope[1][968](a1, r0)
	r5 = r0
	r1 = Scope[1][963](r3, r4, r5, true)
	r4 = { ...r0 }
	r4["skipEscape"] = true
	return Scope[1][964](r1, r4)
}
function func_unknown_612311(a0, a1)
{
	if (typeof(a0) == "string")
	{
		r1 = Scope[1][968](a0, a1)
		a0 = Scope[1][964](r1, a1)
	}
	else
	{
		if (typeof(a0) == "object")
		{
			r1 = Scope[1][964](a0, a1)
			a0 = Scope[1][968](r1, a1)
		}
	}
	return a0
}
function func_unknown_611674(a0)
{
	r0 = a0
	ACCU = r0["uuid"]
	r1 = r0
	if (!r0["uuid"])
	{
		ACCU = ""
	}
	r3 = ACCU
	r2 = r3[<invalid-map:6f4c6f74]
	r1["nss"] = r2()
	return r0
}
function func_unknown_611530(a0, a1)
{
	r0 = a0
	r0["uuid"] = r0["nss"]
	a0["nss"] = undefined
	if (!(a1["tolerant"]))
	{
		ACCU = !(r0["uuid"])
		if (!!(r0["uuid"]))
		{
			r3 = r0["uuid"]
			ACCU = !(Scope[1][953][<invalid-map:74736574](r3))
		}
		if (ACCU)
		{
			ACCU = r0["error"]
			r1 = r0
			if (!r0["error"])
			{
				ACCU = "UUID is not valid."
			}
			r2 = ACCU
			r1["error"] = ACCU
			ACCU = r2
		}
	}
	return r0
}
function func_unknown_611335(a0, a1)
{
	ACCU = a1["scheme"]
	if (!a1["scheme"])
	{
		ACCU = a0["scheme"]
		if (!a0["scheme"])
		{
			ACCU = "urn"
		}
	}
	r0 = ACCU
	r7 = a0["nid"]
	r6 = r7[<invalid-map:6f4c6f74]
	r1 = r6()
	r6 = String(r0)
	r6 = (r6 + ":")
	ACCU = a1["nid"]
	if (!a1["nid"])
	{
		ACCU = r1
	}
	r2 = (r6 + String(ACCU))
	if (Scope[1][956][r2])
	{
		a0 = Scope[1][956][r2]["serialize"](a0, a1)
	}
	r4 = a0
	r5 = r4["nss"]
	ACCU = r1
	r6 = r4
	if (!r1)
	{
		ACCU = a1["nid"]
	}
	r7 = String(ACCU)
	r7 = (r7 + ":")
	r6["path"] = (r7 + String(r5))
	a1["skipEscape"] = true
	return r4
}
function func_unknown_611036(a0, a1)
{
	if (!a0["path"])
	{
		a0["error"] = "URN can not be parsed"
		return a0
	}
	r5 = a0["path"]
	r4 = r5[<invalid-map:6374616d]
	r0 = r4(Scope[1][954])
	if (r4(Scope[1][954]))
	{
		ACCU = a1["scheme"]
		if (!a1["scheme"])
		{
			ACCU = a0["scheme"]
			if (!a0["scheme"])
			{
				ACCU = "urn"
			}
		}
		r1 = ACCU
		r6 = r0[1]
		r5 = r6[<invalid-map:6f4c6f74]
		a0["nid"] = r5()
		a0["nss"] = r0[2]
		r4 = String(r1)
		r4 = (r4 + ":")
		ACCU = a1["nid"]
		if (!a1["nid"])
		{
			ACCU = a0["nid"]
		}
		r2 = (r4 + String(ACCU))
		a0["path"] = undefined
		if (Scope[1][956][r2])
		{
			a0 = Scope[1][956][r2][<invalid-map:73726170](a0, a1)
		}
	}
	else
	{
		ACCU = a0["error"]
		r4 = a0
		if (!a0["error"])
		{
			ACCU = "URN can not be parsed."
		}
		r4["error"] = ACCU
	}
	return a0
}
function func_unknown_610748(a0)
{
	r2 = a0["port"]
	r3 = Scope[1][955]
	ACCU = Scope[1][955](a0)
	if (Scope[1][955](a0))
	{
		ACCU = 443
	}
	else
	{
		ACCU = 80
	}
	ACCU = r2 === ACCU
	if (!r2 === ACCU)
	{
		r2 = a0["port"]
		ACCU = r2 === ""
	}
	if (ACCU)
	{
		r3 = undefined
		a0["port"] = undefined
		ACCU = r3
	}
	if (typeof(a0["secure"]) == "boolean")
	{
		ACCU = a0["secure"]
		r2 = a0
		if (a0["secure"])
		{
			ACCU = "wss"
		}
		else
		{
			ACCU = "ws"
		}
		r2["scheme"] = ACCU
		r3 = undefined
		a0["secure"] = undefined
		ACCU = r3
	}
	if (a0["resourceName"])
	{
		r3 = a0["resourceName"]
		r2 = r3[<invalid-map:696c7073]
		r4 = "?"
		r2 = r2(r4)
		r4 = GetIterator(r2)
		r3 = r4["next"]
		r5 = false
		ACCU = null
		r8 = null
		r9 = <context>
		try
		{
			if (!false)
			r5 = true
			r10 = r3()
			ACCU = r10["done"]
				&& (!r10["done"])
			{
				r10 = r10["value"]
				r5 = false
				ACCU = r10
			}
			else
			{
				r0 = undefined
				if (!r5)
				r5 = true
				r10 = r3()
					&& (!r10["done"])
				{
					r10 = r10["value"]
					r5 = false
					ACCU = r10
				}
				else
				{
					r1 = undefined
					r7 = -1
					r6 = -1
				}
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
			r11 = <context>
			try
			{
				if (!r4["return"] == undefined)
				{
					r12 = r4["return"]
					ACCU = r12()
				}
				catch {}
			}
		}
		if (r6 === 0)
		{
			ACCU = r8
			throw r7
		}
		r2 = a0
		if (r0)
		ACCU = r0 === "/"
			&& (!r0 === "/")
		{
			ACCU = r0
		}
		else
		{
			ACCU = undefined
		}
		r2["path"] = ACCU
		a0["query"] = r1
		a0["resourceName"] = undefined
	}
	a0["fragment"] = undefined
	return a0
}
function func_unknown_610626(a0)
{
	a0["secure"] = Scope[1][955](a0)
	ACCU = a0["path"]
	r0 = a0
	if (!a0["path"])
	{
		ACCU = "/"
	}
	r1 = ACCU
	ACCU = a0["query"]
	if (a0["query"])
	{
		r2 = "?"
		ACCU = (r2 + a0["query"])
	}
	else
	{
		ACCU = ""
	}
	r0["resourceName"] = (r1 + ACCU)
	a0["path"] = undefined
	a0["query"] = undefined
	return a0
}
function func_unknown_610481(a0)
{
	r3 = a0["scheme"]
	r2 = String(r3)
	r1 = r2[<invalid-map:6f4c6f74]
	r1 = r1()
	r0 = r1 === "https"
	r1 = a0["port"]
	ACCU = r0
	if (r0)
	{
		ACCU = 443
	}
	else
	{
		ACCU = 80
	}
	ACCU = r1 === ACCU
	if (!r1 === ACCU)
	{
		r1 = a0["port"]
		ACCU = r1 === ""
	}
	if (ACCU)
	{
		r2 = undefined
		a0["port"] = undefined
		ACCU = r2
	}
	if (!a0["path"])
	{
		r2 = "/"
		a0["path"] = "/"
		ACCU = r2
	}
	return a0
}
function func_unknown_610400(a0)
{
	if (!a0["host"])
	{
		ACCU = a0["error"]
		r0 = a0
		if (!a0["error"])
		{
			ACCU = "HTTP URIs must have a host."
		}
		r1 = ACCU
		r0["error"] = ACCU
		ACCU = r1
	}
	return a0
}
function func_unknown_610303(a0)
{
	ACCU = typeof(a0["secure"]) == "boolean"
	if (typeof(a0["secure"]) == "boolean")
	{
		ACCU = a0["secure"]
	}
	else
	{
		r2 = a0["scheme"]
		r1 = String(r2)
		r0 = r1[<invalid-map:6f4c6f74]
		r0 = r0()
		ACCU = r0 === "wss"
	}
	return ACCU
}
function func_unknown_609635(a0, a1)
{
	r0 = []
	if (!(a0["userinfo"] === undefined))
	{
		r4 = r0[<invalid-map:68737570]
		r6 = a0["userinfo"]
		ACCU = r4(r6)
		r4 = r0[<invalid-map:68737570]
		r6 = "@"
		ACCU = r4(r6)
	}
	if (!a0["host"] == undefined)
	{
		r5 = a0["host"]
		r1 = <invalid-map:73656e75(r5)
		r2 = Scope[1][943](r1)
		if (r2["isIPV4"])
		{
			r1 = r2["host"]
		}
		else
		{
			r5 = r2["host"]
			r3 = Scope[1][946](r5, {"isIPV4": <false})
			r4 = r3["isIPV6"]
			if (r4 === true)
			{
				r4 = "["
				r4 = (r4 + String(r3["escapedHost"]))
				r1 = (r4 + "]")
			}
			else
			{
				r1 = a0["host"]
			}
		}
		r4 = r0[<invalid-map:68737570]
		ACCU = r4(r1)
	}
	ACCU = typeof(a0["port"]) == "number"
	if (!typeof(a0["port"]) == "number")
	{
		ACCU = typeof(a0["port"]) == "string"
	}
	if (ACCU)
	{
		r4 = r0[<invalid-map:68737570]
		r6 = ":"
		ACCU = r4(r6)
		r4 = r0[<invalid-map:68737570]
		r7 = a0["port"]
		r6 = String(r7)
		ACCU = r4(r6)
	}
	ACCU = r0["length"]
	if (r0["length"])
	{
		r4 = r0[<invalid-map:6e696f6a]
		r6 = ""
		ACCU = r4(r6)
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_609329(a0, a1)
{
	ACCU = a1 === true
	if (!a1 === true)
	{
		ACCU = <invalid-map:61637365
	}
	else
	{
		ACCU = <invalid-map:73656e75
	}
	r0 = ACCU
	if (!(a0["scheme"] === undefined))
	{
		r3 = a0["scheme"]
		r2 = r0(r3)
		a0["scheme"] = r0(r3)
		ACCU = r2
	}
	if (!(a0["userinfo"] === undefined))
	{
		r3 = a0["userinfo"]
		r2 = r0(r3)
		a0["userinfo"] = r0(r3)
		ACCU = r2
	}
	if (!(a0["host"] === undefined))
	{
		r3 = a0["host"]
		r2 = r0(r3)
		a0["host"] = r0(r3)
		ACCU = r2
	}
	if (!(a0["path"] === undefined))
	{
		r3 = a0["path"]
		r2 = r0(r3)
		a0["path"] = r0(r3)
		ACCU = r2
	}
	if (!(a0["query"] === undefined))
	{
		r3 = a0["query"]
		r2 = r0(r3)
		a0["query"] = r0(r3)
		ACCU = r2
	}
	if (!(a0["fragment"] === undefined))
	{
		r3 = a0["fragment"]
		r2 = r0(r3)
		a0["fragment"] = r0(r3)
		ACCU = r2
	}
	return a0
}
function func_unknown_608986(a0)
{
	r0 = []
	while (true)
	{
		if (!a0["length"]) break
		r3 = a0[<invalid-map:6374616d]
		if (r3(Scope[1][949]))
		{
			r3 = a0[<invalid-map:6c706572]
			r6 = ""
			a0 = r3(Scope[1][949], r6)
			continue
		}
		r3 = a0[<invalid-map:6374616d]
		if (r3(Scope[1][950]))
		{
			r3 = a0[<invalid-map:6c706572]
			r6 = "/"
			a0 = r3(Scope[1][950], r6)
			continue
		}
		r3 = a0[<invalid-map:6374616d]
		if (r3(Scope[1][951]))
		{
			r3 = a0[<invalid-map:6c706572]
			r6 = "/"
			a0 = r3(Scope[1][951], r6)
			r3 = r0[<invalid-map:706f70]
			ACCU = r3()
			continue
		}
		if (a0 === ".")
			|| (a0 === "..")
		{
			a0 = ""
			continue
		}
		r3 = a0[<invalid-map:6374616d]
		r1 = r3(Scope[1][952])
		if (r3(Scope[1][952]))
		{
			r2 = r1[0]
			r3 = a0[<invalid-map:63696c73]
			r5 = r2["length"]
			a0 = r3(r5)
			r3 = r0[<invalid-map:68737570]
			ACCU = r3(r2)
			continue
		}
		r4 = "Unexpected dot segment condition"
		ACCU = Error
		throw new Error(r4)
	}
	r3 = r0[<invalid-map:6e696f6a]
	r5 = ""
	return r3(r5)
}
function func_unknown_608819(a0, a1)
{
	r0 = 0
	r1 = 0
	while (true)
	{
		if (!r1 < a0["length"]) break
		r2 = a0[r1]
		if (!r2 === a1) continue
		r2 = Number(r0)
		Number(r0)++
		r0 = Number(r0)
		ACCU = r2
		r1++
		r1 = r1
	}
	return r0
}
function func_unknown_608651(a0, a1)
{
	r0 = ""
	r1 = true
	r2 = a0["length"]
	r3 = 0
	while (true)
	{
		if (!r3 < r2) break
		r4 = a0[r3]
		if (r4 === "0")
		{
			if (r1)
			{
				r5 = (r3 + 1)
				ACCU = r5 <= r2
				if (r5 <= r2)
				{
					r5 = a0[(r3 + 1)]
					ACCU = r5 === a1
				}
				if (!ACCU)
				{
					r5 = (r3 + 1)
					ACCU = r5 === r2
				}
				if (ACCU)
				{
					r5 = r0
					r0 = (r0 + r4)
					r1 = false
				}
				continue
			}
		}
		if (r4 === a1)
		{
			r1 = true
		}
		else
		{
			r1 = false
		}
		r5 = r0
		r0 = (r0 + r4)
		r3++
		r3 = r3
	}
	return r0
}
function func_unknown_608431(a0, a1)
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
	r7 = ":"
	r5 = Scope[1][948](r0, r7)
	if (r5 < 2)
	{
		{"host": <uninitialized_value, "isIPV6": <false}["host"] = r0
		return {"host": <uninitialized_value, "isIPV6": <false}
	}
	r2 = Scope[1][945](r0)
	if (r2["error"])
	{
		{"host": <uninitialized_value, "isIPV6": <false}["host"] = r0
		return {"host": <uninitialized_value, "isIPV6": <false}
	}
	r3 = r2["address"]
	r4 = r2["address"]
	if (r2["zone"])
	{
		r6 = "%"
		r5 = r3
		r3 = (r3 + (r6 + r2["zone"]))
		r6 = "%25"
		r5 = r4
		r4 = (r4 + (r6 + r2["zone"]))
	}
	{"host": <uninitialized_value, "escapedHost": <uninitialized_value, "isIPV6": <true}["host"] = r3
	{"host": <uninitialized_value, "escapedHost": <uninitialized_value, "isIPV6": <true}["escapedHost"] = r4
	return {"host": <uninitialized_value, "escapedHost": <uninitialized_value, "isIPV6": <true}
}
function func_unknown_607878(a0)
{
	r6 = Scope[1]
	Scope[1064][2] = null
	Scope[1064][3] = null
	Scope[1064][4] = null
	Scope[1064][5] = null
	r3 = func_unknown_607967
	r0 = 0
	Scope[1064][2] = {"error": <false, "address": "", "zone": ""}
	Scope[1064][3] = []
	Scope[1064][4] = []
	Scope[1064][5] = false
	r1 = false
	r2 = false
	r4 = 0
	while (true)
	{
		if (!r4 < a0["length"]) break
		r5 = a0[r4]
		if (!r5 === "[")
		{
			if (!r5 === "]")
			{
				if (r5 === ":")
				{
					if (r1 === true)
					{
						r2 = true
					}
					if (!r3())
					{
						break
					}
					r0++
					r0 = r0
					r9 = ":"
					ACCU = Scope[1064][3][<invalid-map:68737570](r9)
					if (r0 > 7)
					{
						Scope[1064][2]["error"] = true
						break
					}
					r7 = (r4 - 1)
					if (r7 >= 0)
					{
						r7 = a0[(r4 - 1)]
						if (r7 === ":")
						{
							r1 = true
						}
					}
					continue
				}
				if (r5 === "%")
				{
					if (!r3())
					{
						break
					}
					Scope[1064][5] = true
					continue
				}
				ACCU = Scope[1064][4][<invalid-map:68737570](r5)
				continue
			}
		}
		r4++
		r4 = r4
	}
	if (Scope[1064][4]["length"])
	{
		if (Scope[1064][5])
		{
			r10 = ""
			r8 = Scope[1064][4][<invalid-map:6e696f6a](r10)
			Scope[1064][2]["zone"] = Scope[1064][4][<invalid-map:6e696f6a](r10)
			ACCU = r8
		}
		else
		{
			if (r2)
			{
				r11 = ""
				r9 = Scope[1064][4][<invalid-map:6e696f6a](r11)
				ACCU = Scope[1064][3][<invalid-map:68737570](r9)
			}
			else
			{
				r9 = Scope[1][944](Scope[1064][4])
				ACCU = Scope[1064][3][<invalid-map:68737570](r9)
			}
		}
	}
	r10 = ""
	Scope[1064][2]["address"] = Scope[1064][3][<invalid-map:6e696f6a](r10)
	return Scope[1064][2]
}
function func_unknown_607967()
{
	if (Scope[1064][4]["length"])
	{
		if (Scope[1064][5] === false)
		{
			r0 = Scope[1][944](Scope[1064][4])
			if (!Scope[1][944](Scope[1064][4]) == undefined)
			{
				ACCU = Scope[1064][3][<invalid-map:68737570](r0)
			}
			else
			{
				Scope[1064][2]["error"] = true
				return false
			}
		}
		Scope[1064][4]["length"] = 0
	}
	return true
}
function func_unknown_607733(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r3 = ""
	r4 = true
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
			r6 = r2
			ACCU = Scope[1][942][r2]
			if (Scope[1][942][r2] == undefined)
			{
				r11 = undefined
				r10 = 1
				break
				if (!(r6 === "0"))
				{
					if (r4 === true)
					{
						if (false) continue
						r14 = r3
						r3 = (r3 + r6)
					}
					r11 = -1
					r10 = -1
				}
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
	switch (r10)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r12
		throw r11
	}
	case (1):
	{
		return r11
	}
	if (r1)
	{
		r7 = r3["length"]
		if (r7 === 0)
		{
			r3 = "0"
		}
	}
	return r3
}
function func_unknown_607477(a0)
{
	r4 = "."
	r2 = Scope[1][948](a0, r4)
	if (r2 < 3)
	{
		{"host": <uninitialized_value, "isIPV4": <false}["host"] = a0
		return {"host": <uninitialized_value, "isIPV4": <false}
	}
	r2 = a0[<invalid-map:6374616d]
	r4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/u
	ACCU = r2(r4)
	if (!r2(r4))
	{
		ACCU = []
	}
	r0 = ACCU
	r4 = GetIterator(r0)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r2 = r0
	r8 = null
	r9 = <context>
	try
	{
		if (!false)
		r5 = true
		r10 = r3()
		ACCU = r10["done"]
			&& (!r10["done"])
		{
			r10 = r10["value"]
			r5 = false
			ACCU = r10
		}
		else
		{
			r1 = undefined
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
		r11 = <context>
		try
		{
			if (!r4["return"] == undefined)
			{
				r12 = r4["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r6 === 0)
	{
		ACCU = r8
		throw r7
	}
	ACCU = r1
	if (r1)
	{
		r5 = "."
		{"host": <uninitialized_value, "isIPV4": <true}["host"] = Scope[1][947](r1, r5)
		ACCU = {"host": <uninitialized_value, "isIPV4": <true}
	}
	else
	{
		{"host": <uninitialized_value, "isIPV4": <false}["host"] = a0
		ACCU = {"host": <uninitialized_value, "isIPV4": <false}
	}
	return ACCU
}
function func_unknown_606294(a0, a1)
{
	r0 = a0
	r1 = a1["baseId"]
	r2 = a1["schema"]
	r3 = a1["root"]
	r5 = a0["fragment"]
	if (a0["fragment"] == null)
	ACCU = r5
		|| (r5 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r5[0]
	}
	r13 = ACCU
	if (!r13 === "/")
	{
		return undefined
	}
	r15 = r0["fragment"]
	r14 = r15[<invalid-map:63696c73]
	r16 = 1
	r14 = r14(1)
	r13 = r14[<invalid-map:696c7073]
	r15 = "/"
	r15 = r13(r15)
	r14 = GetIterator(r15)
	r13 = r14["next"]
	r15 = false
	ACCU = null
	r18 = null
	r19 = <context>
	try
	{
		while (true)
		{
			r15 = true
			r20 = r13()
			if (r20["done"]) break
			r20 = r20["value"]
			r15 = false
			r4 = r20
			r10 = r4
			ACCU = typeof(r2) == "boolean"
			if (typeof(r2) == "boolean")
			{
				r17 = undefined
				r16 = 1
				break
				r11 = r2[Scope[1][929]["unescapeFragment"](r10)]
				if (r2[Scope[1][929]["unescapeFragment"](r10)] == undefined)
				{
					r17 = undefined
					r16 = 1
					break
					r2 = r11
					if (typeof(r2) == "object")
					{
						r21 = this["opts"]
						r12 = r2[r21["schemaId"]]
						if (!!(Scope[1][938]["has"](r10))) continue
						if (!r12) continue
						r21 = this["opts"]
						r21 = r21["uriResolver"]
						r22 = r1
						r23 = r12
						r1 = Scope[1][928]["resolveUrl"](r21, r22, r23)
					}
					r17 = -1
					r16 = -1
				}
			}
		}
	}
	catch
	{
		r17 = ACCU
		r16 = 0
		r18 = null
	}
	if (!r15)
	{
		r20 = <context>
		try
		{
			if (!r14["return"] == undefined)
			{
				r21 = r14["return"]
				ACCU = r21()
			}
			catch {}
		}
	}
	switch (r16)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r18
		throw r17
	}
	case (1):
	{
		return r17
	}
	r6 = undefined
	if (!typeof(r2) == "boolean")
	{
		if (r2["$ref"])
		{
			r15 = this["RULES"]
			if (!Scope[1][929]["schemaHasRulesButRef"](r2, r15))
			{
				r14 = this["opts"]
				r14 = r14["uriResolver"]
				r16 = r2["$ref"]
				r15 = r1
				r8 = Scope[1][928]["resolveUrl"](r14, r15, r16)
				r15 = this
				r16 = r3
				r17 = r8
				r6 = Scope[1][937][<invalid-map:6c6c6163](r15, r16, r17)
			}
		}
	}
	r13 = this["opts"]
	r7 = r13["schemaId"]
	ACCU = r6
	if (!r6)
	{
		{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["schema"] = r2
		{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["schemaId"] = r7
		{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["root"] = r3
		{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["baseId"] = r1
		ACCU = Scope[1][931]
		ACCU = new Scope[1][931]({"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value})
	}
	r6 = ACCU
	r13 = r6["schema"]
	r14 = r6["root"]
	if (!r13 === r14["schema"])
	{
		return r6
	}
	return undefined
}
function func_unknown_605484(a0, a1)
{
	r10 = this["opts"]
	r10 = r10["uriResolver"]
	r9 = r10[<invalid-map:73726170]
	r0 = r9(a1)
	r10 = this["opts"]
	r10 = r10["uriResolver"]
	r1 = Scope[1][928]["_getFullPath"](r10, r0)
	r10 = this["opts"]
	r10 = r10["uriResolver"]
	r11 = a0["baseId"]
	r12 = undefined
	r2 = Scope[1][928]["getFullPath"](r10, r11, r12)
	r11 = a0["schema"]
	r9 = Object["keys"](r11)
	r9 = r9["length"]
	if (r9 > 0)
	{
		if (r1 === r2)
		{
			r11 = this
			r12 = r0
			r13 = a0
			return Scope[1][939][<invalid-map:6c6c6163](r11, r12, r13)
		}
	}
	r3 = Scope[1][928]["normalizeId"](r1)
	r9 = this["refs"]
	ACCU = r9[r3]
	if (!r9[r3])
	{
		r9 = this["schemas"]
		ACCU = r9[r3]
	}
	r4 = ACCU
	if (typeof(ACCU) == "string")
	{
		r11 = this
		r12 = a0
		r13 = r4
		r8 = Scope[1][937][<invalid-map:6c6c6163](r11, r12, r13)
		ACCU = Scope[1][937][<invalid-map:6c6c6163](r11, r12, r13) == null
		if (Scope[1][937][<invalid-map:6c6c6163](r11, r12, r13) == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r8["schema"]
		}
		ACCU = typeof(ACCU) == "object"
		if (!typeof(ACCU) == "object")
		{
			ACCU = undefined
		}
		else
		{
			r11 = this
			r12 = r0
			r13 = r8
			ACCU = Scope[1][939][<invalid-map:6c6c6163](r11, r12, r13)
		}
		return ACCU
	}
	ACCU = r4 == null
	if (r4 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r4["schema"]
	}
	if (typeof(ACCU) == "object")
	{
		if (!r4[<invalid-map:696c6176])
		{
			ACCU = Scope[1][932][<invalid-map:6c6c6163](this, r4)
		}
		if (r3 === Scope[1][928]["normalizeId"](a1))
		{
			r5 = r4["schema"]
			r9 = this["opts"]
			r6 = r9["schemaId"]
			r7 = r5[r6]
			if (r5[r6])
			{
				r10 = this["opts"]
				r10 = r10["uriResolver"]
				r11 = r2
				r12 = r7
				r2 = Scope[1][928]["resolveUrl"](r10, r11, r12)
			}
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["schema"] = r5
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["schemaId"] = r6
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["root"] = a0
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["baseId"] = r2
			ACCU = Scope[1][931]
			return new Scope[1][931]({"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value})
		}
		r11 = this
		r12 = r0
		r13 = r4
		return Scope[1][939][<invalid-map:6c6c6163](r11, r12, r13)
	}
	return undefined
}
function func_unknown_605373(a0, a1)
{
	r0 = undefined
	while (true)
	{
		r1 = this["refs"]
		r0 = r1[a1]
		if (!typeof(r1[a1]) == "string") break
		a1 = r0
		ACCU = a1
	}
	ACCU = r0
	if (!r0)
	{
		r1 = this["schemas"]
		ACCU = r1[a1]
		if (!r1[a1])
		{
			r3 = this
			r4 = a0
			r5 = a1
			ACCU = Scope[1][937][<invalid-map:6c6c6163](r3, r4, r5)
		}
	}
	return ACCU
}
function func_unknown_605291(a0, a1)
{
	r0 = a0["schema"]
	ACCU = r0 === a1["schema"]
	if (r0 === a1["schema"])
	{
		r0 = a0["root"]
		ACCU = r0 === a1["root"]
		if (r0 === a1["root"])
		{
			r0 = a0["baseId"]
			ACCU = r0 === a1["baseId"]
		}
	}
	return ACCU
}
function func_unknown_605197(a0)
{
	r5 = this["_compilations"]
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
			if (!Scope[1][935](r0, a0)) continue
			ACCU = 1
			r6 = 1
			r7 = r2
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
	return undefined
}
function func_unknown_605090(a0)
{
	r1 = a0["schema"]
	r2 = this["opts"]
	r2 = r2["inlineRefs"]
	ACCU = Scope[1][928]["inlineRef"](r1, r2)
	if (Scope[1][928]["inlineRef"](r1, r2))
	{
		ACCU = a0["schema"]
	}
	else
	{
		ACCU = a0[<invalid-map:696c6176]
		if (a0[<invalid-map:696c6176])
		{
			ACCU = a0
		}
		else
		{
			ACCU = Scope[1][932][<invalid-map:6c6c6163](this, a0)
		}
	}
	return ACCU
}
function func_unknown_604752(a0, a1, a2)
{
	r6 = this["opts"]
	r6 = r6["uriResolver"]
	r7 = a1
	r8 = a2
	a2 = Scope[1][928]["resolveUrl"](r6, r7, r8)
	r5 = a0["refs"]
	r1 = r5[a2]
	if (r5[a2])
	{
		return r1
	}
	r7 = this
	r8 = a0
	r9 = a2
	r2 = Scope[1][936][<invalid-map:6c6c6163](r7, r8, r9)
	if (Scope[1][936][<invalid-map:6c6c6163](r7, r8, r9) == undefined)
	{
		r0 = a0["localRefs"]
		if (a0["localRefs"] == null)
		ACCU = r0
			|| (r0 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0[a2]
		}
		r3 = ACCU
		r5 = this["opts"]
		r4 = r5["schemaId"]
		if (r3)
		{
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["schema"] = r3
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["schemaId"] = r4
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["root"] = a0
			{"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value}["baseId"] = a1
			ACCU = Scope[1][931]
			r2 = new Scope[1][931]({"schema": <uninitialized_value, "schemaId": <uninitialized_value, "root": <uninitialized_value, "baseId": <uninitialized_value})
		}
	}
	if (!r2 == undefined)
	{
		r5 = a0["refs"]
		r7 = Scope[1][933][<invalid-map:6c6c6163](this, r2)
		r5[a2] = Scope[1][933][<invalid-map:6c6c6163](this, r2)
		return r7
	}
	return undefined
}
function func_unknown_602782(a0)
{
	r0 = Scope[1][934][<invalid-map:6c6c6163](this, a0)
	if (Scope[1][934][<invalid-map:6c6c6163](this, a0))
	{
		return r0
	}
	r15 = this["opts"]
	r15 = r15["uriResolver"]
	r16 = a0["root"]
	r16 = r16["baseId"]
	r1 = Scope[1][928]["getFullPath"](r15, r16)
	r14 = this["opts"]
	r14 = r14["code"]
	r2 = r14["es5"]
	r3 = r14["lines"]
	r14 = this["opts"]
	r4 = r14["ownProperties"]
	r15 = this["scope"]
	{"es5": <uninitialized_value, "lines": <uninitialized_value, "ownProperties": <uninitialized_value}["es5"] = r2
	{"es5": <uninitialized_value, "lines": <uninitialized_value, "ownProperties": <uninitialized_value}["lines"] = r3
	{"es5": <uninitialized_value, "lines": <uninitialized_value, "ownProperties": <uninitialized_value}["ownProperties"] = r4
	ACCU = Scope[1][925]["CodeGen"]
	r5 = new Scope[1][925]["CodeGen"](r15, {"es5": <uninitialized_value, "lines": <uninitialized_value, "ownProperties": <uninitialized_value})
	r6 = undefined
	if (a0["$async"])
	{
		r14 = r5["scopeValue"]
		r16 = "Error"
		{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = Scope[1][926]["default"]
		{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[1][925]["_"](<TemplateObjectDescription)
		r6 = r14(r16, {"ref": <uninitialized_value, "code": <uninitialized_value})
	}
	r14 = r5["scopeName"]
	r16 = <invalid-map:696c6176
	r7 = r14(r16)
	a0["validateName"] = r7
	r14 = {"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["gen"] = r5
	r15 = this["opts"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["allErrors"] = r15["allErrors"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["data"] = Scope[1][927]["default"]["data"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["parentData"] = Scope[1][927]["default"]["parentData"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["parentDataProperty"] = Scope[1][927]["default"]["parentDataProperty"]
	[0][0] = Scope[1][927]["default"]["data"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["dataNames"] = [0]
	[0][0] = Scope[1][925]["nil"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["dataPathArr"] = [0]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["definedProperties"] = new Set(r0)
	r15 = r5["scopeValue"]
	r17 = "schema"
	r18 = this["opts"]
	r18 = r18["code"]
	r18 = r18["source"]
	ACCU = r18 === true
	r16 = r5
	if (r18 === true)
	{
		{"ref": <uninitialized_value, "code": <uninitialized_value}["ref"] = a0["schema"]
		r20 = a0["schema"]
		{"ref": <uninitialized_value, "code": <uninitialized_value}["code"] = Scope[1][925][<invalid-map:69727473](r20)
		ACCU = {"ref": <uninitialized_value, "code": <uninitialized_value}
	}
	else
	{
		{"ref": <uninitialized_value}["ref"] = a0["schema"]
		ACCU = {"ref": <uninitialized_value}
	}
	r18 = ACCU
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["topSchemaRef"] = r15(r17, r18)
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["validateName"] = r7
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["ValidationError"] = r6
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["schema"] = a0["schema"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["schemaEnv"] = a0
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["rootId"] = r1
	ACCU = a0["baseId"]
	if (!a0["baseId"])
	{
		ACCU = r1
	}
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["baseId"] = ACCU
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["schemaPath"] = Scope[1][925]["nil"]
	ACCU = a0["schemaPath"]
	if (!a0["schemaPath"])
	{
		r15 = this["opts"]
		ACCU = r15["jtd"]
		if (r15["jtd"])
		{
			ACCU = ""
		}
		else
		{
			ACCU = "#"
		}
	}
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["errSchemaPath"] = ACCU
	r15 = Scope[1][925]["_"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["errorPath"] = Scope[1][925]["_"](<TemplateObjectDescription)
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["opts"] = this["opts"]
	{"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = this
	r9 = undefined
	ACCU = null
	r16 = null
	r17 = <context>
	try
	{
		r18 = <context>
		try
		{
			r20 = this["_compilations"]
			r19 = r20["add"]
			ACCU = r19(a0)
			ACCU = Scope[1][930]["validateFunctionCode"]({"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value})
			r19 = r5["optimize"]
			r21 = this["opts"]
			r21 = r21["code"]
			r21 = r21["optimize"]
			ACCU = r19(r21)
			r19 = r5["toString"]
			r10 = r19()
			r20 = r5["scopeRefs"]
			r19 = String(r20(Scope[1][927]["default"]["scope"]))
			r19 = (r19 + "return")
			r9 = (r19 + String(r10))
			r19 = this["opts"]
			r19 = r19["code"]
			ACCU = r19["process"]
			if (r19["process"])
			{
				r20 = this["opts"]
				r20 = r20["code"]
				r19 = r20["process"]
				r9 = r19(r9, a0)
				r21 = String(Scope[1][927]["default"][<undefined])
				r22 = String(Scope[1][927]["default"]["scope"])
				ACCU = Function
				r23 = r9
				r19 = new Function(r21, r22, r23)
				r22 = this["scope"]
				r21 = r22["get"]
				r21 = r21()
				r11 = r19(this, r21)
				r20 = this["scope"]
				r19 = r20["value"]
				{"ref": <uninitialized_value}["ref"] = r11
				ACCU = r19(r7, {"ref": <uninitialized_value})
				r11["errors"] = null
				r11["schema"] = a0["schema"]
				r11["schemaEnv"] = a0
				if (a0["$async"])
				{
					r11["$async"] = true
					ACCU = true
					r19 = this["opts"]
					r19 = r19["code"]
					r19 = r19["source"]
					if (r19 === true)
					{
						{"validateName": <uninitialized_value, "validateCode": <uninitialized_value, "scopeValues": <uninitialized_value}["validateName"] = r7
						{"validateName": <uninitialized_value, "validateCode": <uninitialized_value, "scopeValues": <uninitialized_value}["validateCode"] = r10
						{"validateName": <uninitialized_value, "validateCode": <uninitialized_value, "scopeValues": <uninitialized_value}["scopeValues"] = r5["_values"]
						r11["source"] = {"validateName": <uninitialized_value, "validateCode": <uninitialized_value, "scopeValues": <uninitialized_value}
						ACCU = {"validateName": <uninitialized_value, "validateCode": <uninitialized_value, "scopeValues": <uninitialized_value}
						r19 = this["opts"]
						if (r19["unevaluated"])
						{
							r19 = r11
							if ({"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["props"] instanceof Scope[1][925]["Name"])
							{
								ACCU = undefined
							}
							else
							{
								{"props": <uninitialized_value, "items": <uninitialized_value, "dynamicProps": <uninitialized_value, "dynamicItems": <uninitialized_value}["props"] = {"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["props"]
								if ({"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["items"] instanceof Scope[1][925]["Name"])
								{
									ACCU = undefined
								}
								else
								{
									{"props": <uninitialized_value, "items": <uninitialized_value, "dynamicProps": <uninitialized_value, "dynamicItems": <uninitialized_value}["items"] = {"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["items"]
									{"props": <uninitialized_value, "items": <uninitialized_value, "dynamicProps": <uninitialized_value, "dynamicItems": <uninitialized_value}["dynamicProps"] = {"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["props"] instanceof Scope[1][925]["Name"]
									{"props": <uninitialized_value, "items": <uninitialized_value, "dynamicProps": <uninitialized_value, "dynamicItems": <uninitialized_value}["dynamicItems"] = {"gen": <uninitialized_value, "allErrors": <uninitialized_value, "data": <uninitialized_value, "parentData": <uninitialized_value, "parentDataProperty": <uninitialized_value, "dataNames": <uninitialized_value, "dataPathArr": <uninitialized_value, "dataLevel": 0, "dataTypes": [], "definedProperties": <uninitialized_value, "topSchemaRef": <uninitialized_value, "validateName": <uninitialized_value, "ValidationError": <uninitialized_value, "schema": <uninitialized_value, "schemaEnv": <uninitialized_value, "rootId": <uninitialized_value, "baseId": <uninitialized_value, "schemaPath": <uninitialized_value, "errSchemaPath": <uninitialized_value, "errorPath": <uninitialized_value, "opts": <uninitialized_value, <undefined: <uninitialized_value}["items"] instanceof Scope[1][925]["Name"]
									r19["evaluated"] = {"props": <uninitialized_value, "items": <uninitialized_value, "dynamicProps": <uninitialized_value, "dynamicItems": <uninitialized_value}
									if (r11["source"])
									{
										r19 = r11["source"]
										r21 = r11["evaluated"]
										r20 = Scope[1][925][<invalid-map:69727473](r21)
										r19["evaluated"] = Scope[1][925][<invalid-map:69727473](r21)
										ACCU = r20
										a0[<invalid-map:696c6176] = r11
										r14 = 1
										r15 = a0
									}
								}
							}
						}
					}
				}
			}
		}
		catch
		{
			r19 = ACCU
			ACCU = null
			r19 = Scope[1]
			delete a0[<invalid-map:696c6176]
			delete a0["validateName"]
			if (r9)
			{
				r21 = this["logger"]
				r20 = r21["error"]
				r22 = "Error compiling schema, function code:"
				ACCU = r20(r22, r9)
			}
			ACCU = Scope[1065][2]
			throw Scope[1065][2]
		}
		catch {}
		r15 = ACCU
		r14 = 0
		r16 = null
	}
	r19 = this["_compilations"]
	r18 = r19[<invalid-map:656c6564]
	ACCU = r18(a0)
	if (r14 === 0)
	{
		ACCU = r16
		throw r15
	}
	return r15
}
