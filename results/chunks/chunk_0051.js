function func_unknown_793210(a0)
{
	r3 = "onclosenamespace"
	{"prefix": <uninitialized_value, "uri": <uninitialized_value}["prefix"] = a0
	{"prefix": <uninitialized_value, "uri": <uninitialized_value}["uri"] = Scope[134][3]["ns"][a0]
	ACCU = Scope[131][27](Scope[134][2], r3, {"prefix": <uninitialized_value, "uri": <uninitialized_value})
	return undefined
}
function func_unknown_791527(a0, a1)
{
	r12 = Scope[131]
	Scope[135][2] = a0
	if (Scope[135][2]["opt"]["xmlns"])
	{
		Scope[135][3] = Scope[135][2]["tag"]
		r0 = Scope[131][34](Scope[135][2]["tagName"])
		Scope[135][3]["prefix"] = r0["prefix"]
		Scope[135][3]["local"] = r0["local"]
		ACCU = Scope[135][3]["ns"][r0["prefix"]]
		if (!Scope[135][3]["ns"][r0["prefix"]])
		{
			ACCU = ""
		}
		Scope[135][3]["uri"] = ACCU
		if (Scope[135][3]["prefix"])
		{
			if (!(Scope[135][3]["uri"]))
			{
				r15 = "Unbound namespace prefix:"
				r15 = (r15 + <invalid-map:4e4f534a[<invalid-map:69727473](Scope[135][2]["tagName"]))
				ACCU = Scope[131][32](Scope[135][2], r15)
				r14 = r0["prefix"]
				Scope[135][3]["uri"] = r0["prefix"]
				ACCU = r14
			}
		}
		ACCU = Scope[135][2]["tags"][(Scope[135][2]["tags"]["length"] - 1)]
		if (!Scope[135][2]["tags"][(Scope[135][2]["tags"]["length"] - 1)])
		{
			ACCU = Scope[135][2]
		}
		r1 = ACCU
		if (Scope[135][3]["ns"])
		{
			r13 = r1["ns"]
			if (!(r13 === Scope[135][3]["ns"]))
			{
				r14 = Object["keys"](Scope[135][3]["ns"])
				r13 = r14[<invalid-map:45726f66]
				ACCU = r13(func_unknown_791818)
			}
		}
		r2 = 0
		r3 = Scope[135][2]["attribList"]["length"]
		while (true)
		{
			if (!r2 < r3) break
			r7 = Scope[None][34](Scope[135][2]["attribList"][r2][0], true)
			r8 = r7["prefix"]
			r9 = r7["local"]
			ACCU = r8 === ""
			if (r8 === "")
			{
				ACCU = ""
			}
			else
			{
				ACCU = Scope[135][3]["ns"][r8]
				if (!Scope[135][3]["ns"][r8])
				{
					ACCU = ""
				}
			}
			r10 = ACCU
			{"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}["name"] = Scope[135][2]["attribList"][r2][0]
			{"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}["value"] = Scope[135][2]["attribList"][r2][1]
			{"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}["prefix"] = r8
			{"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}["local"] = r9
			{"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}["uri"] = r10
			if (r8)
			{
				if (!(r8 === "xmlns"))
				{
					if (!(r10))
					{
						r15 = "Unbound namespace prefix:"
						r15 = (r15 + <invalid-map:4e4f534a[<invalid-map:69727473](r8))
						ACCU = Scope[None][32](Scope[135][2], r15)
						{"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}["uri"] = r8
						ACCU = r8
					}
				}
			}
			Scope[135][2]["tag"]["attributes"][Scope[135][2]["attribList"][r2][0]] = {"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value}
			r15 = "onattribute"
			ACCU = Scope[None][27](Scope[135][2], r15, {"name": <uninitialized_value, "value": <uninitialized_value, "prefix": <uninitialized_value, "local": <uninitialized_value, "uri": <uninitialized_value})
			r2++
			r2 = r2
		}
		Scope[135][2]["attribList"]["length"] = 0
	}
	//ToBoolean
	Scope[135][2]["tag"]["isSelfClosing"] = a1
	Scope[135][2]["sawRoot"] = true
	ACCU = Scope[135][2]["tags"][<invalid-map:68737570](Scope[135][2]["tag"])
	r15 = "onopentag"
	ACCU = Scope[131][27](Scope[135][2], r15, Scope[135][2]["tag"])
	if (!a1)
	{
		if (!Scope[135][2]["noscript"])
		r13 = Scope[135][2]["tagName"][<invalid-map:6f4c6f74]()
			&& (r13 === "script")
		{
			Scope[135][2]["state"] = Scope[131][25]["SCRIPT"]
			ACCU = Scope[131][25]["SCRIPT"]
		}
		else
		{
			Scope[135][2]["state"] = Scope[131][25]["TEXT"]
			ACCU = Scope[131][25]["TEXT"]
		}
		Scope[135][2]["tag"] = null
		r14 = ""
		Scope[135][2]["tagName"] = ""
		ACCU = r14
	}
	r15 = ""
	Scope[135][2]["attribValue"] = ""
	Scope[135][2]["attribName"] = r15
	Scope[135][2]["attribList"]["length"] = 0
	return undefined
}
function func_unknown_791818(a0)
{
	r2 = "onopennamespace"
	{"prefix": <uninitialized_value, "uri": <uninitialized_value}["prefix"] = a0
	{"prefix": <uninitialized_value, "uri": <uninitialized_value}["uri"] = Scope[135][3]["ns"][a0]
	ACCU = Scope[131][27](Scope[135][2], r2, {"prefix": <uninitialized_value, "uri": <uninitialized_value})
	return undefined
}
function func_unknown_790750(a0)
{
	if (!a0["strict"])
	{
		r7 = a0["attribName"]
		r6 = r7[a0["looseCase"]]
		ACCU = r6()
		r6 = r6()
		a0["attribName"] = ACCU
		ACCU = r6
	}
	r6 = a0["attribList"]
	r5 = r6[<invalid-map:65646e69]
	r7 = a0["attribName"]
	r5 = r5(r7)
	if (!r5 === -1)
	r6 = a0["tag"]
	r6 = r6["attributes"]
	r5 = r6[<invalid-map:4f736168]
	r7 = a0["attribName"]
		|| (r5(r7))
	{
		r7 = ""
		a0["attribValue"] = ""
		a0["attribName"] = r7
		return undefined
	}
	r5 = a0["opt"]
	if (r5["xmlns"])
	{
		r6 = a0["attribName"]
		r0 = Scope[131][34](r6, true)
		r1 = r0["prefix"]
		r2 = r0["local"]
		if (r1 === "xmlns")
		{
			if (r2 === "xml")
			r5 = a0["attribValue"]
				&& (!r5 === Scope[131][13])
			{
				r7 = "xml: prefix must be bound to"
				r7 = (r7 + Scope[131][13])
				r7 = (r7 + "\nActual:")
				r7 = (r7 + a0["attribValue"])
				ACCU = Scope[131][32](a0, r7)
			}
			else
			{
				if (r2 === "xmlns")
				r5 = a0["attribValue"]
					&& (!r5 === Scope[131][14])
				{
					r7 = "xmlns: prefix must be bound to"
					r7 = (r7 + Scope[131][14])
					r7 = (r7 + "\nActual:")
					r7 = (r7 + a0["attribValue"])
					ACCU = Scope[131][32](a0, r7)
				}
				else
				{
					r3 = a0["tag"]
					r5 = a0["tags"]
					r6 = a0["tags"]
					ACCU = r5[(r6["length"] - 1)]
					if (!r5[(r6["length"] - 1)])
					{
						ACCU = a0
					}
					r4 = ACCU
					r5 = r3["ns"]
					if (r5 === r4["ns"])
					{
						r8 = r4["ns"]
						r6 = Object[<invalid-map:61657263](r8)
						r3["ns"] = Object[<invalid-map:61657263](r8)
						ACCU = r6
					}
					r5 = r3["ns"]
					r5[r2] = a0["attribValue"]
				}
			}
		}
		r6 = a0["attribList"]
		r5 = r6[<invalid-map:68737570]
		[0, 0][0] = a0["attribName"]
		[0, 0][1] = a0["attribValue"]
		ACCU = r5([0, 0])
	}
	else
	{
		r5 = a0["tag"]
		r5 = r5["attributes"]
		r6 = a0["attribName"]
		r5[r6] = a0["attribValue"]
		r7 = "onattribute"
		{"name": <uninitialized_value, "value": <uninitialized_value}["name"] = a0["attribName"]
		{"name": <uninitialized_value, "value": <uninitialized_value}["value"] = a0["attribValue"]
		r6 = a0
		ACCU = Scope[131][27](r6, r7, {"name": <uninitialized_value, "value": <uninitialized_value})
	}
	r7 = ""
	a0["attribValue"] = ""
	a0["attribName"] = r7
	return undefined
}
function func_unknown_790608(a0, a1)
{
	r4 = a0[<invalid-map:65646e69]
	r6 = ":"
	r0 = r4(r6)
	ACCU = r0 < 0
	if (r0 < 0)
	{
		["", 0][1] = a0
		ACCU = ["", 0]
	}
	else
	{
		r4 = a0[<invalid-map:696c7073]
		r6 = ":"
		ACCU = r4(r6)
	}
	r1 = ACCU
	r2 = r1[0]
	r3 = r1[1]
	if (a1)
	{
		if (a0 === "xmlns")
		{
			r2 = "xmlns"
			r3 = ""
		}
	}
	{"prefix": <uninitialized_value, "local": <uninitialized_value}["prefix"] = r2
	{"prefix": <uninitialized_value, "local": <uninitialized_value}["local"] = r3
	return {"prefix": <uninitialized_value, "local": <uninitialized_value}
}
function func_unknown_790404(a0)
{
	if (!a0["strict"])
	{
		r4 = a0["tagName"]
		r3 = r4[a0["looseCase"]]
		ACCU = r3()
		r3 = r3()
		a0["tagName"] = ACCU
		ACCU = r3
	}
	r2 = a0["tags"]
	r3 = a0["tags"]
	ACCU = r2[(r3["length"] - 1)]
	if (!r2[(r3["length"] - 1)])
	{
		ACCU = a0
	}
	r0 = ACCU
	{"name": <uninitialized_value, "attributes": {}}["name"] = a0["tagName"]
	a0["tag"] = {"name": <uninitialized_value, "attributes": {}}
	r2 = a0["opt"]
	if (r2["xmlns"])
	{
		r3 = r0["ns"]
		{"name": <uninitialized_value, "attributes": {}}["ns"] = r0["ns"]
		ACCU = r3
	}
	r2 = a0["attribList"]
	r2["length"] = 0
	r4 = "onopentagstart"
	r3 = a0
	ACCU = Scope[131][27](r3, r4, {"name": <uninitialized_value, "attributes": {}})
	return undefined
}
function func_unknown_790288(a0, a1)
{
	if (!typeof(a0) == "object")
		|| (!a0 instanceof Scope[131][4])
	{
		r1 = "bad call to strictFail"
		ACCU = Error
		throw new Error(r1)
	}
	if (a0["strict"])
	{
		ACCU = Scope[131][30](a0, a1)
	}
	return undefined
}
function func_unknown_790063(a0)
{
	if (a0["sawRoot"])
	{
		if (!(a0["closedRoot"]))
		{
			r2 = "Unclosed root tag"
			ACCU = Scope[131][32](a0, r2)
		}
	}
	r0 = a0["state"]
	if (!(r0 === Scope[131][25]["BEGIN"]))
	{
		r0 = a0["state"]
		if (!(r0 === Scope[131][25]["BEGIN_WHITESPACE"]))
		{
			r0 = a0["state"]
			if (!(r0 === Scope[131][25]["TEXT"]))
			{
				r2 = "Unexpected end"
				ACCU = Scope[131][30](a0, r2)
			}
		}
	}
	ACCU = Scope[131][28](a0)
	a0["c"] = ""
	a0[<undefined] = true
	r2 = "onend"
	ACCU = Scope[131][26](a0, r2)
	r3 = a0["strict"]
	r4 = a0["opt"]
	r2 = a0
	ACCU = Scope[131][4][<invalid-map:6c6c6163](r2, r3, r4)
	return a0
}
function func_unknown_789917(a0, a1)
{
	ACCU = Scope[131][28](a0)
	if (a0["trackPosition"])
	{
		r1 = "\nLine:"
		r1 = (r1 + a0["line"])
		r1 = (r1 + "\nColumn:")
		r1 = (r1 + a0["column"])
		r1 = (r1 + "\nChar:")
		r0 = a1
		a1 = (a1 + (r1 + a0["c"]))
	}
	ACCU = Error
	a1 = new Error(r1)
	a0["error"] = a1
	r2 = <undefined
	r1 = a0
	r3 = a1
	ACCU = Scope[131][26](r1, r2, r3)
	return a0
}
function func_unknown_789832(a0, a1)
{
	if (a0[<invalid-map:6d697274])
	{
		r0 = a1[<invalid-map:6d697274]
		a1 = r0()
	}
	if (a0[<invalid-map:6d726f6e])
	{
		r0 = a1[<invalid-map:6c706572]
		r2 = /\s+/g
		r3 = ""
		a1 = r0(r2, r3)
	}
	return a1
}
function func_unknown_789736(a0)
{
	r2 = a0["opt"]
	r3 = a0["textNode"]
	a0["textNode"] = Scope[131][29](r2, r3)
	if (a0["textNode"])
	{
		r2 = "ontext"
		r3 = a0["textNode"]
		r1 = a0
		ACCU = Scope[131][26](r1, r2, r3)
	}
	a0["textNode"] = ""
	return undefined
}
function func_unknown_789692(a0, a1, a2)
{
	if (a0["textNode"])
	{
		ACCU = Scope[131][28](a0)
	}
	r1 = a0
	r2 = a1
	r3 = a2
	ACCU = Scope[131][26](r1, r2, r3)
	return undefined
}
function func_unknown_789660(a0, a1, a2)
{
	if (a0[a1])
	{
		r0 = a0[a1]
		ACCU = r0(a2)
	}
	return undefined
}
function func_unknown_786196(a0, a1)
{
	return !(Scope[131][23](a0, a1))
}
function func_unknown_786163(a0, a1)
{
	r0 = a0[<invalid-map:74736574]
	return r0(a1)
}
function func_unknown_786128(a0)
{
	ACCU = a0 === ""
	if (!a0 === "")
	{
		ACCU = Scope[131][20](a0)
	}
	return ACCU
}
function func_unknown_786090(a0)
{
	ACCU = a0 === "\""
	if (!a0 === "\"")
	{
		ACCU = a0 === "'"
	}
	return ACCU
}
function func_unknown_786033(a0)
{
	ACCU = a0 === ""
	if (!a0 === "")
	{
		ACCU = a0 === "\n"
		if (!a0 === "\n")
		{
			if (!a0 === "\r")
			{
				ACCU = a0 === "\x09"
			}
		}
	}
	return ACCU
}
function func_unknown_784036(a0, a1)
{
	r0 = Scope[131]
	if (!this instanceof Scope[131][10])
	{
		ACCU = Scope[131][10]
		r2 = a0
		r3 = a1
		return new Scope[131][10](r2, r3)
	}
	ACCU = Scope[131][8]["apply"](this)
	ACCU = Scope[131][4]
	r3 = a0
	r4 = a1
	this["_parser"] = new Scope[131][4](r3, r4)
	this["writable"] = true
	this["readable"] = true
	Scope[136][2] = this
	r1 = this["_parser"]
	r1["onend"] = func_unknown_784194
	r1 = this["_parser"]
	r1[<undefined] = func_unknown_784241
	this["_decoder"] = null
	ACCU = Scope[131][9][<invalid-map:45726f66](func_unknown_784322)
	return undefined
}
function func_unknown_784322(a0)
{
	r0 = Scope[136]
	Scope[137][2] = a0
	r4 = "on"
	r4 = (r4 + Scope[137][2])
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <false}["get"] = func_unknown_784370
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <false}["set"] = func_unknown_784411
	ACCU = Object["defineProperty"](Scope[136][2], r4, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <false})
	return undefined
}
function func_unknown_784411(a0)
{
	if (!a0)
	{
		ACCU = Scope[136][2]["removeAllListeners"](Scope[137][2])
		r1 = "on"
		r1 = (r1 + Scope[137][2])
		Scope[136][2]["_parser"][r1] = a0
		return a0
	}
	ACCU = Scope[136][2]["on"](Scope[137][2], a0)
	return undefined
}
function func_unknown_784370()
{
	r1 = "on"
	return Scope[136][2]["_parser"][(r1 + Scope[137][2])]
}
function func_unknown_784241(a0)
{
	r2 = "error"
	ACCU = Scope[136][2]["emit"](r2, a0)
	Scope[136][2]["_parser"]["error"] = null
	return undefined
}
function func_unknown_784194()
{
	r2 = "end"
	ACCU = Scope[136][2]["emit"](r2)
	return undefined
}
function func_unknown_784002(a0, a1)
{
	ACCU = Scope[131][10]
	r1 = a0
	r2 = a1
	return new Scope[131][10](r1, r2)
}
function func_unknown_783573(a0)
{
	ACCU = Scope[131][28](a0)
	r0 = a0["cdata"]
	if (!(r0 === ""))
	{
		r2 = "oncdata"
		r3 = a0["cdata"]
		r1 = a0
		ACCU = Scope[131][27](r1, r2, r3)
		r1 = ""
		a0["cdata"] = ""
		ACCU = r1
	}
	r0 = a0["script"]
	if (!(r0 === ""))
	{
		r2 = "onscript"
		r3 = a0["script"]
		r1 = a0
		ACCU = Scope[131][27](r1, r2, r3)
		r1 = ""
		a0["script"] = ""
		ACCU = r1
	}
	return undefined
}
function func_unknown_783517(a0)
{
	r0 = 0
	r1 = Scope[131][3]["length"]
	while (true)
	{
		if (!r0 < r1) break
		a0[Scope[131][3][r0]] = ""
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_783124(a0)
{
	r0 = <invalid-map:6874614d[<invalid-map:78616d](Scope[131][2]["MAX_BUFFER_LENGTH"], 10)
	r1 = 0
	r2 = 0
	r3 = Scope[131][3]["length"]
	while (true)
	{
		if (!r2 < r3) break
		r6 = a0[Scope[131][3][r2]]
		r4 = r6["length"]
		if (r4 > r0)
		{
			switch ()
			case Scope[131][3][r2] === "textNode":
			{
				ACCU = Scope[131][28](a0)
				break
			}
			case Scope[131][3][r2] === "cdata":
			{
				r8 = "oncdata"
				r9 = a0["cdata"]
				r7 = a0
				ACCU = Scope[131][27](r7, r8, r9)
				a0["cdata"] = ""
				break
			}
			case Scope[131][3][r2] === "script":
			{
				r8 = "onscript"
				r9 = a0["script"]
				r7 = a0
				ACCU = Scope[131][27](r7, r8, r9)
				a0["script"] = ""
				break
			}
			default:
			{
				r8 = "Max buffer length exceeded:"
				r8 = (r8 + Scope[131][3][r2])
				ACCU = Scope[131][30](a0, r8)
			}
		}
		r1 = <invalid-map:6874614d[<invalid-map:78616d](r1, r4)
		r2++
		r2 = r2
	}
	a0["bufferCheckPosition"] = ((Scope[131][2]["MAX_BUFFER_LENGTH"] - r1) + a0["position"])
	return undefined
}
function func_unknown_782204(a0, a1)
{
	if (!this instanceof Scope[131][4])
	{
		ACCU = Scope[131][4]
		r2 = a0
		r3 = a1
		return new Scope[131][4](r2, r3)
	}
	r0 = this
	ACCU = Scope[131][6](this)
	r3 = ""
	this["c"] = ""
	this["q"] = r3
	this["bufferCheckPosition"] = Scope[131][2]["MAX_BUFFER_LENGTH"]
	r1 = r0
	if (!a1)
	{
	}
	r1["opt"] = {}
	r1 = r0["opt"]
	r2 = r0["opt"]
	ACCU = r2["lowercase"]
	if (!r2["lowercase"])
	{
		r2 = r0["opt"]
		ACCU = r2["lowercasetags"]
	}
	r1["lowercase"] = ACCU
	r2 = r0["opt"]
	ACCU = r2["lowercase"]
	r1 = r0
	if (r2["lowercase"])
	{
		ACCU = <invalid-map:6f4c6f74
	}
	else
	{
		ACCU = <invalid-map:70556f74
	}
	r1["looseCase"] = ACCU
	r0["tags"] = []
	r0["sawRoot"] = false
	r0["closedRoot"] = false
	r0[<undefined] = false
	r0["error"] = null
	r0["tag"] = null
	//ToBoolean
	r0["strict"] = a0
	ACCU = a0
	r1 = r0
	if (!a0)
	{
		r2 = r0["opt"]
		ACCU = r2["noscript"]
	}
	//ToBoolean
	r1["noscript"] = ACCU
	r0["state"] = Scope[131][25]["BEGIN"]
	r2 = r0["opt"]
	r0["strictEntities"] = r2["strictEntities"]
	ACCU = r0["strictEntities"]
	r1 = r0
	if (r0["strictEntities"])
	{
		ACCU = Object[<invalid-map:61657263](Scope[131][2]["XML_ENTITIES"])
	}
	else
	{
		ACCU = Object[<invalid-map:61657263](Scope[131][2]["ENTITIES"])
	}
	r1["ENTITIES"] = ACCU
	r0["attribList"] = []
	r1 = r0["opt"]
	if (r1["xmlns"])
	{
		r2 = Object[<invalid-map:61657263](Scope[131][15])
		r0["ns"] = Object[<invalid-map:61657263](Scope[131][15])
		ACCU = r2
	}
	r1 = r0["opt"]
	if (r1["unquotedAttributeValues"] === undefined)
	{
		r1 = r0["opt"]
		r2 = !(a0)
		r1["unquotedAttributeValues"] = !(a0)
		ACCU = r2
	}
	r2 = r0["opt"]
	r2 = r2["position"]
	r0["trackPosition"] = !(r2 === false)
	if (r0["trackPosition"])
	{
		r0["column"] = 0
		r0["line"] = 0
		r0["position"] = 0
		ACCU = 0
	}
	r3 = "onready"
	ACCU = Scope[131][26](r0, r3)
	return undefined
}
function func_unknown_780804(a0)
{
	a0["ASCII"] = 0
	a0[0] = "ASCII"
	a0["BINARY"] = 1
	a0[1] = "BINARY"
	a0["OBJECT"] = 2
	a0[2] = "OBJECT"
	return undefined
}
function func_unknown_780450(a0)
{
	r0 = Buffer["allocUnsafe"](16)
	r1 = 0
	r2 = 0
	while (true)
	{
		if (!r2 < 16) break
		r7 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		r6 = a0[r7]
		r8 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		r0[r2] = Scope[1][1375][(r6 + a0[r8])]
		ACCU = r2 === 3
		if (!r2 === 3)
		{
			ACCU = r2 === 5
			if (!r2 === 5)
			{
				if (!r2 === 7)
				{
					ACCU = r2 === 9
				}
			}
		}
		if (!ACCU) continue
		r1 = (r1 + 1)
		r2++
		r2 = r2
	}
	return r0
}
function func_unknown_779864(a0, a1)
{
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
	r1 = ACCU
	if (typeof(r0) == "string")
	{
		r3 = r0[<invalid-map:6f4c6f74]
		r0 = r3()
		r4 = /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-([a-f0-9]{12})$/
		r3 = r4[<invalid-map:74736574]
		ACCU = r3(r0)
		if (r3(r0))
		{
			ACCU = r0 === "00000000-0000-0000-0000-000000000000"
			if (r0 === "00000000-0000-0000-0000-000000000000")
			{
				{"version": <uninitialized_value, "variant": "nil", "format": "ascii"}["version"] = undefined
				ACCU = {"version": <uninitialized_value, "variant": "nil", "format": "ascii"}
			}
			else
			{
				r5 = r0[14]
				{"version": <uninitialized_value, "variant": <uninitialized_value, "format": "ascii"}["version"] = ((Scope[1][1375][(r5 + r0[15])] & 240) >> 4)
				r6 = r0[19]
				{"version": <uninitialized_value, "variant": <uninitialized_value, "format": "ascii"}["variant"] = Scope[1][1378](((Scope[1][1375][(r6 + r0[20])] & 224) >> 5))
				ACCU = {"version": <uninitialized_value, "variant": <uninitialized_value, "format": "ascii"}
			}
		}
		else
		{
			ACCU = false
		}
		return ACCU
	}
	if (Buffer["isBuffer"](r0))
	{
		r3 = r0["length"]
		if (r3 < (r1 + 16))
		{
			return false
		}
		r2 = 0
		while (true)
		{
			if (!r2 < 16) break
			r3 = r0[(r1 + r2)]
			if (!r3 === 0) break
			r2++
			r2 = r2
		}
		ACCU = r2 === 16
		if (r2 === 16)
		{
			{"version": <uninitialized_value, "variant": "nil", "format": "binary"}["version"] = undefined
			ACCU = {"version": <uninitialized_value, "variant": "nil", "format": "binary"}
		}
		else
		{
			{"version": <uninitialized_value, "variant": <uninitialized_value, "format": "binary"}["version"] = ((r0[(r1 + 6)] & 240) >> 4)
			r5 = ((r0[(r1 + 8)] & 224) >> 5)
			{"version": <uninitialized_value, "variant": <uninitialized_value, "format": "binary"}["variant"] = Scope[1][1378](r5)
			ACCU = {"version": <uninitialized_value, "variant": <uninitialized_value, "format": "binary"}
		}
		return ACCU
	}
	r4 = "Unknown type of uuid"
	r5 = "ERR_UNKNOWN_UUID_TYPE"
	throw Scope[1][1373]["newError"](r4, r5)
}
function func_unknown_779800()
{
	r0 = "UUID v"
	r0 = (r0 + String(this["version"]))
	r0 = (r0 + "")
	r1 = this["toString"]
	return (r0 + String(r1()))
}
function func_unknown_779725()
{
	if (this["ascii"] == null)
	{
		r2 = this["binary"]
		r1 = Scope[1][1381](r2)
		this["ascii"] = Scope[1][1381](r2)
		ACCU = r1
	}
	return this["ascii"]
}
function func_unknown_779686(a0, a1)
{
	r2 = "sha1"
	r1 = a0
	r4 = a1
	return Scope[1][1380](r1, r2, 80, r4)
}
function func_unknown_779515(a0)
{
	this["ascii"] = null
	this["binary"] = null
	r0 = Scope[10][2]["check"](a0)
	if (!Scope[10][2]["check"](a0))
	{
		r2 = "not a UUID"
		ACCU = Error
		throw new Error(r2)
	}
	this["version"] = r0["version"]
	r1 = r0["format"]
	if (r1 === "ascii")
	{
		this["ascii"] = a0
		ACCU = a0
	}
	else
	{
		this["binary"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_776777(a0)
{
	this["_value"] = a0
	return undefined
}
function func_unknown_776615()
{
	r2 = this["selector"]
	r0 = r2()
	if (!this["_value"] == undefined)
	{
		r3 = this["selected"]
		if (Scope[1][1362](r3, r0))
		{
			return this["_value"]
		}
	}
	this["selected"] = r0
	r2 = this["creator"]
	r1 = r2(r0)
	this["value"] = r1
	return r1
}
function func_unknown_776575()
{
	return !(this["_value"] === undefined)
}
function func_unknown_776486(a0, a1)
{
	this["selector"] = a0
	this["creator"] = a1
	this["selected"] = undefined
	this["_value"] = undefined
	return undefined
}
function func_unknown_774477()
{
	if (this["_actual"] == null)
	{
		r1 = "Not finished yet"
		r2 = "ERR_STREAM_NOT_FINISHED"
		throw Scope[1][1347]["newError"](r1, r2)
	}
	r0 = this["_actual"]
	if (!r0 === this["expected"])
	{
		r1 = String(this["algorithm"])
		r1 = (r1 + " checksum mismatch, expected")
		r1 = (r1 + String(this["expected"]))
		r1 = (r1 + ", got")
		r1 = (r1 + String(this["_actual"]))
		r2 = "ERR_CHECKSUM_MISMATCH"
		throw Scope[1][1347]["newError"](r1, r2)
	}
	return null
}
function func_unknown_774343(a0)
{
	r2 = this["digester"]
	r1 = r2["digest"]
	r3 = this["encoding"]
	this["_actual"] = r1(r3)
	ACCU = this["isValidateOnEnd"]
	if (this["isValidateOnEnd"])
	{
		r0 = <context>
		try
		{
			r1 = this[<invalid-map:696c6176]
			ACCU = r1()
		}
		catch
		{
			r1 = ACCU
			ACCU = null
			r1 = Scope[1]
			ACCU = a0(Scope[138][2])
			return undefined
		}
	}
	ACCU = a0(null)
	return undefined
}
function func_unknown_774295(a0, a1, a2)
{
	r1 = this["digester"]
	r0 = r1["update"]
	ACCU = r0(a0)
	ACCU = a2(null, a0)
	return undefined
}
function func_unknown_774091()
{
	return this["_actual"]
}
function func_unknown_774125(a0, a1, a2)
{
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "sha512"
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = "base64"
	}
	else
	{
		ACCU = a2
	}
	r4 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r8 = r0
	r7 = r10
	if (!r9)
	{
		ACCU = r8
		r7 = new r7(r0)
	}
	ACCU = this
	this = r7
	this["expected"] = r2
	this["algorithm"] = r3
	this["encoding"] = r4
	this["_actual"] = null
	this["isValidateOnEnd"] = true
	this["digester"] = Scope[1][1343]["createHash"](r3)
	return this
}
function func_unknown_773710(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = 3
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = 0
	r2 = 0
	while (true)
	{
		r3 = <context>
		try
		{
			ACCU = r0()
			return r0()
		}
		catch {}
		r4 = ACCU
		ACCU = null
		r4 = Scope[9]
		if (r2 < r1)
		{
			if (Scope[139][2] instanceof Scope[1][1352])
				&& (Scope[139][2]["isServerError"]())
				|| (Scope[139][2]["code"] === "EPIPE")
			{
				ACCU = Scope[9]
				continue
			}
		}
		throw Scope[139][2]
		r2++
		r2 = r2
	}
}
function func_unknown_773482(a0, a1)
{
	r5 = { ...a1 }
	r0 = Scope[1][1353](a0, r5)
	r1 = r0["headers"]
	if (!r0["headers"] == null)
	{
		if (r1["authorization"])
		{
			ACCU = Scope[1][1345][<undefined]
			r2 = new Scope[1][1345][<undefined](r0)
			r4 = r2["hostname"]
			r3 = r4[<invalid-map:73646e65]
			r5 = ".amazonaws.com"
			ACCU = r3(r5)
			if (!r3(r5))
			{
				r4 = r2["searchParams"]
				r3 = r4["has"]
				r5 = "X-Amz-Credential"
				ACCU = r3(r5)
			}
			if (ACCU)
			{
				delete r1["authorization"]
			}
		}
	}
	return r0
}
function func_unknown_773356(a0, a1, a2)
{
	r0 = Scope[9]
	Scope[140][4] = a0
	Scope[140][3] = a1
	Scope[140][2] = a2
	r3 = "socket"
	ACCU = Scope[140][4]["on"](r3, func_unknown_773378)
	return undefined
}
function func_unknown_773378(a0)
{
	r0 = a0[<undefined]
	ACCU = r0(Scope[140][2], func_unknown_773397)
	return undefined
}
function func_unknown_773397()
{
	ACCU = Scope[140][4]["abort"]()
	r2 = "Request timed out"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[140][3](r1)
	return undefined
}
function func_unknown_773272()
{
	r1 = "Too many redirects ("
	r1 = (r1 + String(this["maxRedirects"]))
	r1 = (r1 + ")")
	ACCU = Error
	return new Error(r1)
}
function func_unknown_772654(a0, a1, a2)
{
	r1 = Scope[9]
	Scope[141][2] = this
	Scope[141][5] = a0
	Scope[141][4] = a1
	Scope[141][3] = a2
	r0 = Scope[141][2]["createRequest"](Scope[141][5], func_unknown_772691)
	r4 = r0
	ACCU = Scope[141][2]["addErrorAndTimeoutHandlers"](r4, Scope[141][4]["callback"], Scope[141][5]["timeout"])
	r4 = r0
	ACCU = Scope[141][2]["addRedirectHandlers"](r4, Scope[141][5], Scope[141][4]["callback"], Scope[141][3], func_unknown_773211)
	r2 = r0["end"]
	ACCU = r2()
	return undefined
}
function func_unknown_773211(a0)
{
	r4 = Number(Scope[141][3])
	Number(Scope[141][3])++
	Scope[141][3] = Number(Scope[141][3])
	r2 = a0
	ACCU = Scope[141][2]["doDownload"](r2, Scope[141][4], r4)
	return undefined
}
function func_unknown_772691(a0)
{
	r1 = a0["statusCode"]
	if (r1 >= 400)
	{
		r4 = "Cannot download \""
		ACCU = Scope[141][5]["protocol"]
		if (!Scope[141][5]["protocol"])
		{
			ACCU = "https:"
		}
		r4 = (r4 + String(ACCU))
		r4 = (r4 + "//")
		r4 = (r4 + String(Scope[141][5]["hostname"]))
		r4 = (r4 + String(Scope[141][5]["path"]))
		r4 = (r4 + "\", status")
		r4 = (r4 + String(a0["statusCode"]))
		r4 = (r4 + ":")
		r4 = (r4 + String(a0["statusMessage"]))
		ACCU = Error
		r3 = new Error(r4)
		ACCU = Scope[141][4]["callback"](r3)
		return undefined
	}
	r1 = a0["on"]
	r3 = "error"
	ACCU = r1(r3, Scope[141][4]["callback"])
	r3 = <undefined
	r0 = Scope[1][1357](a0, r3)
	if (!Scope[1][1357](a0, r3) == null)
	{
		if (Scope[141][3] < Scope[141][2]["maxRedirects"])
		{
			r3 = Scope[9][2]["prepareRedirectUrlOptions"](r0, Scope[141][5])
			r5 = Number(Scope[141][3])
			Number(Scope[141][3])++
			Scope[141][3] = Number(Scope[141][3])
			ACCU = Scope[141][2]["doDownload"](r3, Scope[141][4], r5)
		}
		else
		{
			r3 = Scope[141][2]["createMaxRedirectError"]()
			ACCU = Scope[141][4]["callback"](r3)
		}
		return undefined
	}
	if (Scope[141][4]["responseHandler"] == null)
	{
		ACCU = Scope[1][1358](Scope[141][4], a0)
	}
	else
	{
		ACCU = Scope[141][4]["responseHandler"](a0, Scope[141][4]["callback"])
	}
	return undefined
}
function func_unknown_772230(a0, a1)
{
	r1 = Scope[9]
	Scope[142][2] = this
	Scope[142][4] = a0
	ACCU = a1
	Scope[142][3] = a1
	r2 = <closure>
	r3 = this
	r0 = a1
	r2 = <context>
	try
	{
		r4 = Scope[142][3]["cancellationToken"]["createPromise"](func_unknown_772283)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r4 = r3
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_772283(a0, a1, a2)
{
	r1 = Scope[142]
	Scope[143][3] = a0
	Scope[143][2] = a1
	Scope[143][4] = null
	Scope[143][4] = []
	ACCU = Scope[142][3]["headers"]
	if (!Scope[142][3]["headers"])
	{
		ACCU = undefined
	}
	{"headers": <uninitialized_value, "redirect": "manual"}["headers"] = ACCU
	ACCU = Scope[1][1354](Scope[142][4], {"headers": <uninitialized_value, "redirect": "manual"})
	ACCU = Scope[1][1359]({"headers": <uninitialized_value, "redirect": "manual"})
	{"destination": null, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": <uninitialized_value}["options"] = Scope[142][3]
	{"destination": null, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": <uninitialized_value}["onCancel"] = a2
	{"destination": null, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": <uninitialized_value}["callback"] = func_unknown_772432
	{"destination": null, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": <uninitialized_value}["responseHandler"] = func_unknown_772486
	ACCU = Scope[142][2]["doDownload"]({"headers": <uninitialized_value, "redirect": "manual"}, {"destination": null, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": <uninitialized_value}, 0)
	return undefined
}
function func_unknown_772486(a0, a1)
{
	r0 = Scope[143]
	Scope[144][2] = a1
	Scope[144][3] = null
	Scope[144][3] = 0
	r1 = a0["on"]
	r3 = "data"
	ACCU = r1(r3, func_unknown_772514)
	r1 = a0["on"]
	r3 = "end"
	ACCU = r1(r3, func_unknown_772622)
	return undefined
}
function func_unknown_772622()
{
	ACCU = Scope[144][2](null)
	return undefined
}
function func_unknown_772514(a0)
{
	Scope[144][3] = (Scope[144][3] + a0["length"])
	if (Scope[144][3] > 524288000)
	{
		r2 = "Maximum allowed size is 500 MB"
		ACCU = Error
		r1 = new Error(r2)
		ACCU = Scope[144][2](r1)
		return undefined
	}
	ACCU = Scope[143][4][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_772432(a0)
{
	if (a0 == null)
	{
		r1 = Buffer[<invalid-map:636e6f63](Scope[143][4])
		ACCU = Scope[143][3](r1)
	}
	else
	{
		ACCU = Scope[143][2](a0)
	}
	return undefined
}
function func_unknown_771053(a0, a1, a2, a3, a4, a5, a6)
{
	r4 = Scope[9]
	Scope[145][5] = a0
	Scope[145][4] = a1
	Scope[145][3] = a3
	Scope[145][2] = a4
	Scope[145][6] = null
	if (Scope[1][1349]["enabled"])
	{
		r6 = "Response:"
		r6 = (r6 + String(Scope[145][5]["statusCode"]))
		r6 = (r6 + "")
		r6 = (r6 + String(Scope[145][5]["statusMessage"]))
		r6 = (r6 + ", request options:")
		r6 = (r6 + String(Scope[1][1360](Scope[145][4])))
		ACCU = Scope[1][1349](r6)
	}
	if (Scope[145][5]["statusCode"] === 404)
	{
		r8 = "method:"
		ACCU = Scope[145][4]["method"]
		if (!Scope[145][4]["method"])
		{
			ACCU = "GET"
		}
		r8 = (r8 + String(ACCU))
		r8 = (r8 + " url:")
		ACCU = Scope[145][4]["protocol"]
		if (!Scope[145][4]["protocol"])
		{
			ACCU = "https:"
		}
		r8 = (r8 + String(ACCU))
		r8 = (r8 + "//")
		r8 = (r8 + String(Scope[145][4]["hostname"]))
		ACCU = Scope[145][4]["port"]
		if (Scope[145][4]["port"])
		{
			r9 = ":"
			ACCU = (r9 + String(Scope[145][4]["port"]))
		}
		else
		{
			ACCU = ""
		}
		r8 = (r8 + String(ACCU))
		r8 = (r8 + String(Scope[145][4]["path"]))
		r8 = (r8 + "\n\nPlease double check that your authentication token is correct. Due to security reasons, actual status maybe not reported, but 404.\n")
		r6 = Scope[1][1350](Scope[145][5], r8)
		ACCU = Scope[145][2](r6)
		return undefined
	}
	if (Scope[145][5]["statusCode"] === 204)
	{
		ACCU = Scope[145][3]()
		return undefined
	}
	if (!Scope[145][5]["statusCode"] == null)
	ACCU = Scope[145][5]["statusCode"]
		&& (!Scope[145][5]["statusCode"] == undefined)
	{
		ACCU = Scope[145][5]["statusCode"]
	}
	else
	{
		ACCU = 0
	}
	r1 = ACCU
	ACCU = r1 >= 300
	if (r1 >= 300)
	{
		ACCU = r1 < 400
	}
	r2 = ACCU
	r7 = <undefined
	r3 = Scope[1][1357](Scope[145][5], r7)
	if (r2)
	{
		if (!r3 == null)
		{
			if (a5 > this["maxRedirects"])
			{
				r6 = this["createMaxRedirectError"]
				r6 = r6()
				ACCU = Scope[145][2](r6)
				return undefined
			}
			r7 = this["doApiRequest"]
			r9 = Scope[9][2]["prepareRedirectUrlOptions"](r3, Scope[145][4])
			r8 = this
			r10 = a2
			r11 = a6
			r12 = a5
			r7 = r7(r9, r10, r11, r12)
			r6 = r7["then"]
			r6 = r6(Scope[145][3])
			r5 = r6[<invalid-map:63746163]
			ACCU = r5(Scope[145][2])
			return undefined
		}
	}
	r7 = "utf8"
	ACCU = Scope[145][5]["setEncoding"](r7)
	Scope[145][6] = ""
	r7 = "error"
	ACCU = Scope[145][5]["on"](r7, Scope[145][2])
	r7 = "data"
	ACCU = Scope[145][5]["on"](r7, func_unknown_771787)
	r7 = "end"
	ACCU = Scope[145][5]["on"](r7, func_unknown_771807)
	return undefined
}
