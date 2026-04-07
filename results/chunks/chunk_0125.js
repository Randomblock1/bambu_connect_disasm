function func_unknown_897815(a0, a1, a2)
{
	r1 = Scope[1]
	Scope[880][3] = a1
	Scope[880][2] = a2
	r2 = a0["length"]
	if (r2 === 0)
	{
		r3 = "No files provided"
		r4 = "ERR_UPDATER_NO_FILES_PROVIDED"
		throw Scope[1][1734]["newError"](r3, r4)
	}
	r2 = a0[<invalid-map:646e6966]
	ACCU = r2(func_unknown_897928)
	r0 = r2(func_unknown_897928)
	if (!r2(func_unknown_897928) == undefined)
	{
		ACCU = Scope[880][2] == null
		if (Scope[880][2] == null)
		{
			ACCU = a0[0]
		}
		else
		{
			r2 = a0[<invalid-map:646e6966]
			ACCU = r2(func_unknown_898010)
		}
	}
	return ACCU
}
function func_unknown_898010(a0)
{
	r0 = Scope[880]
	Scope[881][2] = a0
	return !(Scope[880][2][<invalid-map:656d6f73](func_unknown_898021))
}
function func_unknown_898021(a0)
{
	r1 = Scope[881][2]["url"]["pathname"][<invalid-map:6f4c6f74]()
	r0 = r1[<invalid-map:73646e65]
	r2 = "."
	r2 = (r2 + String(a0))
	return r0(r2)
}
function func_unknown_897928(a0)
{
	r2 = a0["url"]
	r2 = r2["pathname"]
	r1 = r2[<invalid-map:6f4c6f74]
	r1 = r1()
	r0 = r1[<invalid-map:73646e65]
	r2 = "."
	r2 = (r2 + String(Scope[880][3]))
	return r0(r2)
}
function func_unknown_896589(a0, a1, a2)
{
	r2 = String(a0["pathname"])
	r2 = (r2 + ".blockmap")
	r0 = Scope[1][1732](r2, a0)
	r6 = a0["pathname"]
	r5 = r6[<invalid-map:6c706572]
	r8 = Scope[1][1731](a2)
	r9 = "g"
	ACCU = RegExp
	r7 = new RegExp(r8, r9)
	r4 = String(r5(r7, a1))
	r4 = (r4 + ".blockmap")
	[0, 0][0] = Scope[1][1732](r4, a0)
	[0, 0][1] = r0
	return [0, 0]
}
function func_unknown_896557(a0)
{
	r0 = String(a0)
	return (r0 + ".yml")
}
function func_unknown_896407(a0, a1, a2)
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
	ACCU = Scope[1][1730][<undefined]
	r6 = r0
	r7 = r1
	r3 = new Scope[1][1730][<undefined](r6, r7)
	r4 = r1[<invalid-map:72616573]
	if (!r1[<invalid-map:72616573] == null)
	r5 = r4["length"]
		&& (!r5 === 0)
	{
		r3[<invalid-map:72616573] = r4
		ACCU = r4
	}
	else
	{
		if (r2)
		{
			r6 = "noCache="
			r8 = Date[<invalid-map:776f6e]()
			r7 = r8["toString"]
			ACCU = (r6 + String(r7(32)))
			r6 = (r6 + String(r7(32)))
			r3[<invalid-map:72616573] = ACCU
			ACCU = r6
		}
	}
	return r3
}
function func_unknown_896317(a0)
{
	ACCU = Scope[1][1730][<undefined]
	r0 = new Scope[1][1730][<undefined](r0)
	r2 = r0["pathname"]
	r1 = r2[<invalid-map:73646e65]
	r3 = "/"
	if (!r1(r3))
	{
		r2 = r0["pathname"]
		r3 = (r2 + "/")
		r0["pathname"] = (r2 + "/")
		ACCU = r3
	}
	return r0
}
function func_unknown_896089(a0)
{
	ACCU = Scope[1][1729](a0)
	a0 = Scope[1][1729](a0)
	if (ACCU)
	ACCU = Scope[1][1723][<invalid-map:74736574](a0)
		&& (Scope[1][1723][<invalid-map:74736574](a0))
	{
		r0 = a0[<invalid-map:6c706572]
		r3 = "\\$&"
		ACCU = r0(Scope[1][1722], r3)
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_896050(a0)
{
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = ""
	}
	else
	{
		ACCU = Scope[1][1726](a0)
	}
	return ACCU
}
function func_unknown_895986(a0)
{
	ACCU = typeof(a0) == "symbol"
	if (!typeof(a0) == "symbol")
	{
		ACCU = Scope[1][1727](a0)
		if (Scope[1][1727](a0))
		{
			r0 = Scope[1][1724][<invalid-map:6c6c6163](a0)
			ACCU = r0 == Scope[1][1721]
		}
	}
	return ACCU
}
function func_unknown_895941(a0)
{
	ACCU = a0
	//ToBoolean
	if (a0)
	{
		ACCU = typeof(a0) == "object"
	}
	return ACCU
}
function func_unknown_895820(a0)
{
	if (typeof(a0) == "string")
	{
		return a0
	}
	if (Scope[1][1728](a0))
	{
		ACCU = Scope[1][1725]
		if (Scope[1][1725])
		{
			ACCU = Scope[1][1725][<invalid-map:6c6c6163](a0)
		}
		else
		{
			ACCU = ""
		}
		return ACCU
	}
	r0 = (a0 + "")
	if (r0 == "0")
	ACCU = (1 / a0) == (-Scope[1][1720])
		&& ((1 / a0) == (-Scope[1][1720]))
	{
		ACCU = "-0"
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_893371()
{
	r0 = Scope[1][1714]["homedir"]()
	r1 = undefined
	if (process["platform"] === "win32")
	{
		ACCU = process["env"]["LOCALAPPDATA"]
		if (!process["env"]["LOCALAPPDATA"])
		{
			r5 = "AppData"
			r6 = "Local"
			r4 = r0
			ACCU = Scope[1][1713][<invalid-map:6e696f6a](r4, r5, r6)
		}
		r1 = ACCU
	}
	else
	{
		if (process["platform"] === "darwin")
		{
			r5 = "Library"
			r6 = "Caches"
			r4 = r0
			r1 = Scope[1][1713][<invalid-map:6e696f6a](r4, r5, r6)
		}
		else
		{
			ACCU = process["env"]["XDG_CACHE_HOME"]
			if (!process["env"]["XDG_CACHE_HOME"])
			{
				r5 = ".cache"
				ACCU = Scope[1][1713][<invalid-map:6e696f6a](r0, r5)
			}
			r1 = ACCU
		}
	}
	return r1
}
async function func_unknown_893045(a0, a1, a2)
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r1 = 0
		r6 = Scope[1][1710]
		r2 = Scope[1][1710][<invalid-map:6e696f6a](a1, a0)
		r3 = 0
		while (true)
		{
			ACCU = r3 < 3
			if (!r3 < 3) break
			r5 = <context>
			try
			{
				r7 = Scope[1][1709]["unlink"](r2)
				r6 = r0
				r6 = await r7
				r7 = _GeneratorGetResumeMode(r0)
				if (!r7 === 0)
				{
					throw r6
				}
				r6 = r0
				r7 = r2
				ACCU = r7
				return r7
			}
			catch {}
			r6 = ACCU
			ACCU = null
			r6 = Scope[1]
			if (Scope[882][2]["code"] === "ENOENT")
			{
				r7 = r0
				r8 = r2
				return r8
			}
			r7 = a2[<invalid-map:6e726177]
			r9 = "Error on remove temp update file:"
			r9 = (r9 + String(Scope[882][2]))
			ACCU = r7(r9)
			r11 = Number(r1)
			Number(r1)++
			r1 = Number(r1)
			r10 = String(r11)
			r10 = (r10 + "-")
			r10 = (r10 + String(a0))
			r2 = Scope[1][1710][<invalid-map:6e696f6a](a1, r10)
			ACCU = Scope[1]
			r3++
			r3 = r3
		}
		r5 = r0
		r6 = r2
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_892786(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[883][2] = null
	Scope[883][3] = null
	Scope[883][4] = null
	Scope[883][5] = null
	Scope[883][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "sha512"
	}
	else
	{
		ACCU = a1
	}
	Scope[883][3] = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = "base64"
	}
	else
	{
		ACCU = a2
	}
	Scope[883][4] = ACCU
	Scope[883][5] = a3
	ACCU = Promise
	return new Promise(func_unknown_892833)
}
function func_unknown_892833(a0, a1)
{
	r0 = Scope[883]
	Scope[884][2] = a0
	Scope[884][3] = null
	Scope[884][3] = Scope[1][1706]["createHash"](Scope[883][3])
	r4 = "error"
	r2 = Scope[884][3]["on"](r4, a1)
	r1 = r2["setEncoding"]
	ACCU = r1(Scope[883][4])
	r6 = { ...Scope[883][5] }
	r6["highWaterMark"] = 1048576
	r4 = Scope[1][1707]["createReadStream"](Scope[883][2], r6)
	r3 = r4["on"]
	r5 = "error"
	r3 = r3(r5, a1)
	r2 = r3["on"]
	r4 = "end"
	r2 = r2(r4, func_unknown_892982)
	r1 = r2["pipe"]
	ACCU = r1(Scope[884][3], {"end": <false})
	return undefined
}
function func_unknown_892982()
{
	ACCU = Scope[884][3]["end"]()
	r1 = Scope[884][3]["read"]()
	ACCU = Scope[884][2](r1)
	return undefined
}
function func_unknown_878154(a0, a1)
{
	r0 = Scope[1]
	Scope[885][3] = a0
	Scope[885][2] = a1
	return func_unknown_878175
}
function func_unknown_878175()
{
	r1 = "Function yaml."
	r1 = (r1 + Scope[885][3])
	r1 = (r1 + " is removed in js-yaml 4. Use yaml.")
	r1 = (r1 + Scope[885][2])
	r1 = (r1 + " instead, which is now safe by default.")
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_877978(a0, a1)
{
	if (!a1)
	{
	}
	a1 = {}
	ACCU = Scope[1][1672]
	r0 = new Scope[1][1672](r1)
	if (!r0["noRefs"])
	{
		ACCU = Scope[1][1702](a0, r0)
	}
	r1 = a0
	if (r0["replacer"])
	{
		r3 = r0["replacer"]
		r2 = r3[<invalid-map:6c6c6163]
		{"": <uninitialized_value}[""] = r1
		r5 = ""
		r6 = r1
		r1 = r2({"": <uninitialized_value}, r5, r6)
	}
	r3 = r0
	r5 = r1
	ACCU = Scope[1][1701](r3, 0, r5, true, true)
	if (Scope[1][1701](r3, 0, r5, true, true))
	{
		r2 = r0["dump"]
		ACCU = (r2 + "\n")
	}
	else
	{
		ACCU = ""
	}
	return ACCU
}
function func_unknown_877721(a0, a1, a2)
{
	if (!a0 == null)
	{
		if (typeof(a0) == "object")
		{
			r3 = a1[<invalid-map:65646e69]
			r1 = r3(a0)
			if (!r1 === -1)
			{
				r3 = a2[<invalid-map:65646e69]
				r3 = r3(r1)
				if (r3 === -1)
				{
					r3 = a2[<invalid-map:68737570]
					ACCU = r3(r1)
				}
			}
			else
			{
				r3 = a1[<invalid-map:68737570]
				ACCU = r3(a0)
				if (Array[<invalid-map:72417369](a0))
				{
					r1 = 0
					r2 = a0["length"]
					while (true)
					{
						if (!r1 < r2) break
						r4 = a0[r1]
						r5 = a1
						r6 = a2
						ACCU = Scope[1][1703](r4, r5, r6)
						r1 = (r1 + 1)
					}
				}
				else
				{
					r0 = Object["keys"](a0)
					r1 = 0
					r2 = r0["length"]
					while (true)
					{
						if (!r1 < r2) break
						r4 = a0[r0[r1]]
						r5 = a1
						r6 = a2
						ACCU = Scope[1][1703](r4, r5, r6)
						r1 = (r1 + 1)
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_877591(a0, a1)
{
	r0 = []
	r1 = []
	r5 = a0
	r6 = r0
	r7 = r1
	ACCU = Scope[1][1703](r5, r6, r7)
	r2 = 0
	r3 = r1["length"]
	while (true)
	{
		if (!r2 < r3) break
		r5 = a1["duplicates"]
		r4 = r5[<invalid-map:68737570]
		r6 = r0[r1[r2]]
		ACCU = r4(r6)
		r2 = (r2 + 1)
	}
	ACCU = Array
	a1["usedDuplicates"] = new Array(r3)
	return undefined
}
function func_unknown_876448(a0, a1, a2, a3, a4, a5, a6)
{
	a0["tag"] = null
	a0["dump"] = a2
	r7 = a0
	r8 = a2
	if (!Scope[1][1700](r7, r8, false))
	{
		r7 = a0
		r8 = a2
		ACCU = Scope[1][1700](r7, r8, true)
	}
	r8 = a0["dump"]
	r0 = Scope[1][1638][<invalid-map:6c6c6163](r8)
	r1 = a3
	if (r1)
	{
		r6 = a0["flowLevel"]
		ACCU = r6 < 0
		if (!r6 < 0)
		{
			r6 = a0["flowLevel"]
			ACCU = r6 > a1
		}
		a3 = ACCU
	}
	ACCU = r0 === "[object Object]"
	if (!r0 === "[object Object]")
	{
		ACCU = r0 === "[object Array]"
	}
	r3 = ACCU
	if (ACCU)
	{
		r7 = a0["duplicates"]
		r6 = r7[<invalid-map:65646e69]
		r4 = r6(a2)
		r5 = !(r4 === -1)
	}
	ACCU = !(a0["tag"] === null)
	if (!(a0["tag"] === null))
	{
		r6 = a0["tag"]
		ACCU = !(r6 === "?")
	}
	if (!ACCU)
	{
		ACCU = r5
		if (!r5)
		{
			r6 = a0["indent"]
			if (!(r6 === 2))
			{
				ACCU = a1 > 0
			}
		}
	}
	if (ACCU)
	{
		a4 = false
	}
	if (r5)
	r6 = a0["usedDuplicates"]
		&& (r6[r4])
	{
		r7 = "*ref_"
		a0["dump"] = (r7 + r4)
	}
	else
	{
		if (r3)
		{
			if (r5)
			{
				r6 = a0["usedDuplicates"]
				if (!(r6[r4]))
				{
					r6 = a0["usedDuplicates"]
					r6[r4] = true
					ACCU = true
				}
			}
		}
		if (r0 === "[object Object]")
		{
			if (a3)
			r8 = a0["dump"]
			r6 = Object["keys"](r8)
			r6 = r6["length"]
				&& (!r6 === 0)
			{
				r9 = a0["dump"]
				r7 = a0
				r8 = a1
				r10 = a4
				ACCU = Scope[1][1699](r7, r8, r9, r10)
				if (r5)
				{
					r7 = "&ref_"
					r7 = (r7 + r4)
					ACCU = (r7 + a0["dump"])
					r7 = (r7 + a0["dump"])
					a0["dump"] = ACCU
					ACCU = r7
				}
			}
			else
			{
				r9 = a0["dump"]
				r7 = a0
				r8 = a1
				ACCU = Scope[1][1698](r7, r8, r9)
				if (r5)
				{
					r7 = "&ref_"
					r7 = (r7 + r4)
					r7 = (r7 + "")
					ACCU = (r7 + a0["dump"])
					r7 = (r7 + a0["dump"])
					a0["dump"] = ACCU
					ACCU = r7
				}
			}
		}
		else
		{
			if (r0 === "[object Array]")
			{
				if (a3)
				r6 = a0["dump"]
				r6 = r6["length"]
					&& (!r6 === 0)
				{
					if (a0["noArrayIndent"])
						&& (!a6)
						&& (a1 > 0)
					{
						r8 = (a1 - 1)
						r9 = a0["dump"]
						r7 = a0
						r10 = a4
						ACCU = Scope[1][1697](r7, r8, r9, r10)
					}
					else
					{
						r9 = a0["dump"]
						r7 = a0
						r8 = a1
						r10 = a4
						ACCU = Scope[1][1697](r7, r8, r9, r10)
					}
					if (r5)
					{
						r7 = "&ref_"
						r7 = (r7 + r4)
						ACCU = (r7 + a0["dump"])
						r7 = (r7 + a0["dump"])
						a0["dump"] = ACCU
						ACCU = r7
					}
				}
				else
				{
					r9 = a0["dump"]
					r7 = a0
					r8 = a1
					ACCU = Scope[1][1696](r7, r8, r9)
					if (r5)
					{
						r7 = "&ref_"
						r7 = (r7 + r4)
						r7 = (r7 + "")
						ACCU = (r7 + a0["dump"])
						r7 = (r7 + a0["dump"])
						a0["dump"] = ACCU
						ACCU = r7
					}
				}
			}
			else
			{
				if (r0 === "[object String]")
				{
					r6 = a0["tag"]
					if (!(r6 === "?"))
					{
						r8 = a0["dump"]
						r7 = a0
						r9 = a1
						r10 = a5
						r11 = r1
						ACCU = Scope[1][1690](r7, r8, r9, r10, r11)
					}
				}
				else
				{
					if (r0 === "[object Undefined]")
					{
						return false
					}
					if (a0["skipInvalid"])
					{
						return false
					}
					r7 = "unacceptable kind of an object to dump"
					r7 = (r7 + r0)
					ACCU = Scope[1][1636]
					throw new Scope[1][1636](r7)
				}
			}
		}
		if (!(a0["tag"] === null))
		{
			r6 = a0["tag"]
			if (!(r6 === "?"))
			{
				r8 = a0["tag"]
				r8 = r8[0]
				ACCU = r8 === "!"
				if (r8 === "!")
				{
					r9 = a0["tag"]
					r8 = r9[<invalid-map:63696c73]
					ACCU = r8(1)
				}
				else
				{
					ACCU = a0["tag"]
				}
				r8 = ACCU
				r7 = <invalid-map:6f636e65(r8)
				r6 = r7[<invalid-map:6c706572]
				r8 = /!/g
				r9 = "%21"
				r2 = r6(r8, r9)
				r6 = a0["tag"]
				r6 = r6[0]
				if (r6 === "!")
				{
					r6 = "!"
					r2 = (r6 + r2)
				}
				else
				{
					r6 = r2[<invalid-map:63696c73]
					r6 = r6(0, 18)
					if (r6 === "tag:yaml.org,2002:")
					{
						r6 = "!!"
						r7 = r2[<invalid-map:63696c73]
						r2 = (r6 + r7(18))
					}
					else
					{
						r6 = "!<"
						r6 = (r6 + r2)
						r2 = (r6 + "")
					}
				}
				r7 = (r2 + "")
				ACCU = (r7 + a0["dump"])
				r7 = (r7 + a0["dump"])
				a0["dump"] = ACCU
				ACCU = r7
			}
		}
	}
	return true
}
function func_unknown_875870(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a0["explicitTypes"]
	}
	else
	{
		ACCU = a0["implicitTypes"]
	}
	r1 = ACCU
	r2 = 0
	r3 = r1["length"]
	while (true)
	{
		if (!r2 < r3) break
		r4 = r1[r2]
		if (!r4["instanceOf"])
		{
			if (!r4["predicate"]) continue
		}
		if (r4["instanceOf"])
		{
			if (!typeof(a1) == "object") continue
			if (!a1 instanceof r4["instanceOf"]) continue
		}
		if (r4["predicate"])
		{
			r6 = r4["predicate"]
			if (!r6(a1)) continue
		}
		if (a2)
		{
			if (r4["multi"])
				&& (r4["representName"])
			{
				r7 = r4["representName"]
				ACCU = r7(a1)
				r7 = r7(a1)
				a0["tag"] = ACCU
				ACCU = r7
			}
			else
			{
				r7 = r4["tag"]
				a0["tag"] = r4["tag"]
				ACCU = r7
			}
		}
		else
		{
			r7 = "?"
			a0["tag"] = "?"
			ACCU = r7
		}
		if (r4["represent"])
		{
			r6 = a0["styleMap"]
			ACCU = r6[r4["tag"]]
			if (!r6[r4["tag"]])
			{
				ACCU = r4["defaultStyle"]
			}
			r5 = ACCU
			r8 = r4["represent"]
			r6 = Scope[1][1638][<invalid-map:6c6c6163](r8)
			if (r6 === "[object Function]")
			{
				r6 = r4["represent"]
				r0 = r6(a1, r5)
			}
			else
			{
				r8 = r4["represent"]
				if (Scope[1][1639][<invalid-map:6c6c6163](r8, r5))
				{
					r7 = r4["represent"]
					r6 = r7[r5]
					r0 = r6(a1, r5)
				}
				else
				{
					r7 = "!<"
					r7 = (r7 + r4["tag"])
					r7 = (r7 + "> tag resolver accepts not \"")
					r7 = (r7 + r5)
					r7 = (r7 + "\" style")
					ACCU = Scope[1][1636]
					throw new Scope[1][1636](r7)
				}
			}
			a0["dump"] = r0
		}
		return true
		r2 = (r2 + 1)
	}
	return false
}
function func_unknown_875262(a0, a1, a2, a3)
{
	r0 = ""
	r1 = a0["tag"]
	r2 = Object["keys"](a2)
	r9 = a0["sortKeys"]
	if (r9 === true)
	{
		r9 = r2[<invalid-map:74726f73]
		ACCU = r9()
	}
	else
	{
		if (typeof(a0["sortKeys"]) == "function")
		{
			r9 = r2[<invalid-map:74726f73]
			r11 = a0["sortKeys"]
			ACCU = r9(r11)
		}
		else
		{
			if (a0["sortKeys"])
			{
				r10 = "sortKeys must be a boolean or a function"
				ACCU = Scope[1][1636]
				throw new Scope[1][1636](r10)
			}
		}
	}
	r3 = 0
	r4 = r2["length"]
	while (true)
	{
		if (!r3 < r4) break
		r8 = ""
		ACCU = !(a3)
		if (!!(a3))
		{
			ACCU = !(r0 === "")
		}
		if (ACCU)
		{
			r9 = r8
			r8 = (r8 + Scope[1][1674](a0, a1))
		}
		r5 = r2[r3]
		r6 = a2[r5]
		if (a0["replacer"])
		{
			r10 = a0["replacer"]
			r9 = r10[<invalid-map:6c6c6163]
			r11 = a2
			r12 = r5
			r13 = r6
			r6 = r9(r11, r12, r13)
		}
		r11 = (a1 + 1)
		r10 = a0
		r12 = r5
		if (!Scope[1][1701](r10, r11, r12, true, true, true)) continue
		ACCU = !(a0["tag"] === null)
		if (!(a0["tag"] === null))
		{
			r9 = a0["tag"]
			ACCU = !(r9 === "?")
		}
		if (!ACCU)
		{
			ACCU = a0["dump"]
			if (a0["dump"])
			{
				r9 = a0["dump"]
				r9 = r9["length"]
				ACCU = r9 > 1024
			}
		}
		r7 = ACCU
		if (ACCU)
		{
			if (a0["dump"])
			r11 = a0["dump"]
			r10 = r11[<invalid-map:72616863]
				&& (Scope[1][1642] === r10(0))
			{
				r9 = r8
				r8 = (r8 + "?")
			}
			else
			{
				r9 = r8
				r8 = (r8 + "?")
			}
		}
		r9 = r8
		r8 = (r8 + a0["dump"])
		if (r7)
		{
			r9 = r8
			r8 = (r8 + Scope[1][1674](a0, a1))
		}
		r11 = (a1 + 1)
		r10 = a0
		r12 = r6
		r14 = r7
		if (!Scope[1][1701](r10, r11, r12, true, r14)) continue
		if (a0["dump"])
		r11 = a0["dump"]
		r10 = r11[<invalid-map:72616863]
			&& (Scope[1][1642] === r10(0))
		{
			r9 = r8
			r8 = (r8 + ":")
		}
		else
		{
			r9 = r8
			r8 = (r8 + ":")
		}
		r9 = r8
		r8 = (r8 + a0["dump"])
		r9 = r0
		r0 = (r0 + r8)
		r3 = (r3 + 1)
	}
	a0["tag"] = r1
	ACCU = r0
	r9 = a0
	if (!r0)
	{
		ACCU = "{}"
	}
	r9["dump"] = ACCU
	return undefined
}
function func_unknown_874900(a0, a1, a2)
{
	r0 = ""
	r1 = a0["tag"]
	r2 = Object["keys"](a2)
	r3 = 0
	r4 = r2["length"]
	while (true)
	{
		if (!r3 < r4) break
		r7 = ""
		if (!(r0 === ""))
		{
			r8 = r7
			r7 = (r7 + ",")
		}
		if (a0["condenseFlow"])
		{
			r8 = r7
			r7 = (r7 + "\"")
		}
		r5 = r2[r3]
		r6 = a2[r5]
		if (a0["replacer"])
		{
			r9 = a0["replacer"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = a2
			r11 = r5
			r12 = r6
			r6 = r8(r10, r11, r12)
		}
		r9 = a0
		r10 = a1
		r11 = r5
		if (!Scope[1][1701](r9, r10, r11, false, false)) continue
		r8 = a0["dump"]
		r8 = r8["length"]
		if (r8 > 1024)
		{
			r8 = r7
			r7 = (r7 + "?")
		}
		r9 = a0["dump"]
		ACCU = a0["condenseFlow"]
		r8 = r7
		if (a0["condenseFlow"])
		{
			ACCU = "\""
		}
		else
		{
			ACCU = ""
		}
		r9 = (r9 + ACCU)
		r9 = (r9 + ":")
		ACCU = a0["condenseFlow"]
		if (a0["condenseFlow"])
		{
			ACCU = ""
		}
		else
		{
			ACCU = ""
		}
		r7 = (r8 + (r9 + ACCU))
		r9 = a0
		r10 = a1
		r11 = r6
		if (!Scope[1][1701](r9, r10, r11, false, false)) continue
		r8 = r7
		r7 = (r7 + a0["dump"])
		r8 = r0
		r0 = (r0 + r7)
		r3 = (r3 + 1)
	}
	a0["tag"] = r1
	r9 = "{"
	r9 = (r9 + r0)
	a0["dump"] = (r9 + "}")
	return undefined
}
function func_unknown_874594(a0, a1, a2, a3)
{
	r0 = ""
	r1 = a0["tag"]
	r2 = 0
	r3 = a2["length"]
	while (true)
	{
		if (!r2 < r3) break
		r4 = a2[r2]
		if (a0["replacer"])
		{
			r6 = a0["replacer"]
			r5 = r6[<invalid-map:6c6c6163]
			r8 = String(r2)
			r7 = a2
			r9 = r4
			r4 = r5(r7, r8, r9)
		}
		r7 = (a1 + 1)
		r6 = a0
		r8 = r4
		ACCU = Scope[1][1701](r6, r7, r8, true, true, false, true)
		if (!Scope[1][1701](r6, r7, r8, true, true, false, true))
		{
			ACCU = typeof(r4) == "undefined"
			if (typeof(r4) == "undefined")
			{
				r7 = (a1 + 1)
				r6 = a0
				ACCU = Scope[1][1701](r6, r7, null, true, true, false, true)
			}
		}
		if (!ACCU) continue
		ACCU = !(a3)
		if (!!(a3))
		{
			ACCU = !(r0 === "")
		}
		if (ACCU)
		{
			r5 = r0
			r0 = (r0 + Scope[1][1674](a0, a1))
		}
		if (a0["dump"])
		r7 = a0["dump"]
		r6 = r7[<invalid-map:72616863]
			&& (Scope[1][1642] === r6(0))
		{
			r5 = r0
			r0 = (r0 + "-")
		}
		else
		{
			r5 = r0
			r0 = (r0 + "-")
		}
		r5 = r0
		r0 = (r0 + a0["dump"])
		r2 = (r2 + 1)
	}
	a0["tag"] = r1
	ACCU = r0
	r5 = a0
	if (!r0)
	{
		ACCU = "[]"
	}
	r5["dump"] = ACCU
	return undefined
}
function func_unknown_874339(a0, a1, a2)
{
	r0 = ""
	r1 = a0["tag"]
	r2 = 0
	r3 = a2["length"]
	while (true)
	{
		if (!r2 < r3) break
		r4 = a2[r2]
		if (a0["replacer"])
		{
			r6 = a0["replacer"]
			r5 = r6[<invalid-map:6c6c6163]
			r8 = String(r2)
			r7 = a2
			r9 = r4
			r4 = r5(r7, r8, r9)
		}
		r6 = a0
		r7 = a1
		r8 = r4
		ACCU = Scope[1][1701](r6, r7, r8, false, false)
		if (!Scope[1][1701](r6, r7, r8, false, false))
		{
			ACCU = typeof(r4) == "undefined"
			if (typeof(r4) == "undefined")
			{
				r6 = a0
				r7 = a1
				ACCU = Scope[1][1701](r6, r7, null, false, false)
			}
		}
		if (!ACCU) continue
		if (!(r0 === ""))
		{
			r6 = ","
			ACCU = a0["condenseFlow"]
			r5 = r0
			if (a0["condenseFlow"])
			{
				ACCU = ""
			}
			else
			{
				ACCU = ""
			}
			r0 = (r5 + (r6 + ACCU))
		}
		r5 = r0
		r0 = (r0 + a0["dump"])
		r2 = (r2 + 1)
	}
	a0["tag"] = r1
	r6 = "["
	r6 = (r6 + r0)
	a0["dump"] = (r6 + "]")
	return undefined
}
function func_unknown_874191(a0)
{
	r0 = ""
	r1 = 0
	r3 = 0
	while (true)
	{
		if (!r3 < a0["length"]) break
		r1 = Scope[1][1682](a0, r3)
		if (!Scope[1][1665][r1])
			&& (Scope[1][1677](r1))
		{
			r4 = r0
			r0 = (r0 + a0[r3])
			if (r1 >= 65536)
			{
				r4 = r0
				r0 = (r0 + a0[(r3 + 1)])
			}
		}
		else
		{
			ACCU = Scope[1][1665][r1]
			r4 = r0
			if (!Scope[1][1665][r1])
			{
				ACCU = Scope[1][1669](r1)
			}
			r0 = (r4 + ACCU)
		}
		if (r1 >= 65536)
		{
			r3 = (r3 + 2)
			continue
		}
		r4 = Number(r3)
		Number(r3)++
		r3 = Number(r3)
		ACCU = r4
	}
	return r0
}
function func_unknown_873941(a0, a1)
{
	if (a0 === "")
	r7 = a0[0]
		|| (r7 === "")
	{
		return a0
	}
	r0 = / [^ ]/g
	r2 = 0
	r4 = 0
	r5 = 0
	r6 = ""
	while (true)
	{
		r7 = r0["exec"]
		r1 = r7(a0)
		if (!r7(a0)) break
		r5 = r1["index"]
		r7 = (r5 - r2)
		if (!r7 > a1) continue
		ACCU = r4 > r2
		if (r4 > r2)
		{
			ACCU = r4
		}
		else
		{
			ACCU = r5
		}
		r3 = ACCU
		r8 = "\n"
		r9 = a0[<invalid-map:63696c73]
		r7 = r6
		r6 = (r6 + (r8 + r9(r2, r3)))
		r2 = (r3 + 1)
		r4 = r5
		ACCU = r4
	}
	r7 = r6
	r6 = (r6 + "\n")
	r7 = a0["length"]
	r7 = (r7 - r2)
	if (r7 > a1)
		&& (r4 > r2)
	{
		r8 = a0[<invalid-map:63696c73]
		r8 = r8(r2, r4)
		r8 = (r8 + "\n")
		r9 = a0[<invalid-map:63696c73]
		r11 = (r4 + 1)
		r7 = r6
		r6 = (r6 + (r8 + r9(r11)))
	}
	else
	{
		r8 = a0[<invalid-map:63696c73]
		r7 = r6
		r6 = (r6 + r8(r2))
	}
	r7 = r6[<invalid-map:63696c73]
	return r7(1)
}
function func_unknown_873676(a0, a1)
{
	r6 = Scope[1]
	Scope[886][3] = a0
	Scope[886][2] = a1
	Scope[886][4] = /(\n+)([^\n]*)/g
	r0 = func_unknown_873719()
	ACCU = Scope[886][3][0] === "\n"
	if (!Scope[886][3][0] === "\n")
	{
		ACCU = Scope[886][3][0] === ""
	}
	r1 = ACCU
	while (true)
	{
		r3 = Scope[886][4]["exec"](Scope[886][3])
		if (!Scope[886][4]["exec"](Scope[886][3])) break
		r4 = r3[1]
		r5 = r3[2]
		r7 = r5[0]
		r2 = r7 === ""
		r7 = r0
		r8 = r4
		if (!r1)
			&& (!r2)
		ACCU = r5 === ""
			&& (!r5 === "")
		{
			ACCU = "\n"
		}
		else
		{
			ACCU = ""
		}
		r8 = (r8 + ACCU)
		r0 = (r7 + (r8 + Scope[None][1694](r5, Scope[886][2])))
		r1 = r2
		ACCU = r1
	}
	return r0
}
function func_unknown_873719()
{
	r3 = "\n"
	r0 = Scope[886][3][<invalid-map:65646e69](r3)
	ACCU = r0 === -1
	if (!r0 === -1)
	{
		ACCU = r0
	}
	else
	{
		ACCU = Scope[886][3]["length"]
	}
	r0 = ACCU
	Scope[886][4]["lastIndex"] = r0
	r2 = Scope[886][3][<invalid-map:63696c73](0, r0)
	return Scope[1][1694](r2, Scope[886][2])
}
function func_unknown_873618(a0)
{
	r0 = a0[(a0["length"] - 1)]
	ACCU = r0 === "\n"
	if (r0 === "\n")
	{
		r0 = a0[<invalid-map:63696c73]
		ACCU = r0(0, -1)
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_873486(a0, a1)
{
	ACCU = Scope[1][1683](a0)
	if (Scope[1][1683](a0))
	{
		ACCU = String(a1)
	}
	else
	{
		ACCU = ""
	}
	r0 = ACCU
	r4 = a0[(a0["length"] - 1)]
	ACCU = r4 === "\n"
	r1 = r4 === "\n"
	if (r4 === "\n")
	{
		r4 = a0[(a0["length"] - 2)]
		ACCU = r4 === "\n"
		if (!r4 === "\n")
		{
			ACCU = a0 === "\n"
		}
	}
	r2 = ACCU
	if (ACCU)
	{
		ACCU = "+"
	}
	else
	{
		ACCU = r1
		if (r1)
		{
			ACCU = ""
		}
		else
		{
			ACCU = "-"
		}
	}
	r3 = ACCU
	r4 = (r0 + r3)
	return (r4 + "\n")
}
function func_unknown_872815(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[887][6] = a0
	Scope[887][5] = a1
	Scope[887][4] = a2
	Scope[887][3] = a3
	Scope[887][2] = a4
	Scope[887][6]["dump"] = func_unknown_872842()
	return undefined
}
function func_unknown_872842()
{
	if (Scope[887][5]["length"] === 0)
	{
		ACCU = Scope[887][6]["quotingType"] === Scope[1][1671]
		if (Scope[887][6]["quotingType"] === Scope[1][1671])
		{
			ACCU = "\"\""
		}
		else
		{
			ACCU = "''"
		}
		return ACCU
	}
	if (!Scope[887][6]["noCompatMode"])
	{
		r4 = Scope[1][1666][<invalid-map:65646e69](Scope[887][5])
		if (!r4 === -1)
			|| (Scope[1][1667][<invalid-map:74736574](Scope[887][5]))
		{
			ACCU = Scope[887][6]["quotingType"] === Scope[1][1671]
			if (Scope[887][6]["quotingType"] === Scope[1][1671])
			{
				r4 = "\""
				r4 = (r4 + Scope[887][5])
				ACCU = (r4 + "\"")
			}
			else
			{
				r4 = "'"
				r4 = (r4 + Scope[887][5])
				ACCU = (r4 + "'")
			}
			return ACCU
		}
	}
	r0 = (Scope[887][6]["indent"] * <invalid-map:6874614d[<invalid-map:78616d](1, Scope[887][4]))
	ACCU = Scope[887][6]["lineWidth"] === -1
	if (Scope[887][6]["lineWidth"] === -1)
	{
		ACCU = -1
	}
	else
	{
		r6 = <invalid-map:6874614d[<invalid-map:6e696d](Scope[887][6]["lineWidth"], 40)
		ACCU = <invalid-map:6874614d[<invalid-map:78616d](r6, (Scope[887][6]["lineWidth"] - r0))
	}
	r1 = ACCU
	ACCU = Scope[887][3]
	if (!Scope[887][3])
	{
		ACCU = Scope[887][6]["flowLevel"] > -1
		if (Scope[887][6]["flowLevel"] > -1)
		{
			ACCU = Scope[887][4] >= Scope[887][6]["flowLevel"]
		}
	}
	r2 = ACCU
	ACCU = Scope[887][6]["forceQuotes"]
	r6 = r2
	r8 = r1
	if (Scope[887][6]["forceQuotes"])
	{
		ACCU = !(Scope[887][3])
	}
	r11 = ACCU
	r4 = Scope[1][1689](Scope[887][5], r6, Scope[887][6]["indent"], r8, func_unknown_873142, Scope[887][6]["quotingType"], r11, Scope[887][2])
	CASE_2 = r4 === Scope[1][1686]
	CASE_3 = r4 === Scope[1][1687]
	CASE_4 = r4 === Scope[1][1688]
	switch ()
	case r4 === Scope[1][1684]:
	{
		return Scope[887][5]
	}
	case r4 === Scope[1][1685]:
	{
		r4 = "'"
		r7 = /'/g
		r8 = "''"
		r4 = (r4 + Scope[887][5][<invalid-map:6c706572](r7, r8))
		return (r4 + "'")
	}
	case CASE_2:
	{
		r4 = "|"
		r4 = (r4 + Scope[1][1691](Scope[887][5], Scope[887][6]["indent"]))
		r6 = Scope[1][1673](Scope[887][5], r0)
		return (r4 + Scope[1][1692](r6))
	}
	case CASE_3:
	{
		r4 = ""
		r4 = (r4 + Scope[1][1691](Scope[887][5], Scope[887][6]["indent"]))
		r7 = Scope[1][1693](Scope[887][5], r1)
		r6 = Scope[1][1673](r7, r0)
		return (r4 + Scope[1][1692](r6))
	}
	case CASE_4:
	{
		r4 = "\""
		r4 = (r4 + Scope[1][1695](Scope[887][5]))
		return (r4 + "\"")
	}
	default:
	{}
	r5 = "impossible error: invalid scalar style"
	ACCU = Scope[1][1636]
	throw new Scope[1][1636](r5)
}
function func_unknown_873142(a0)
{
	return Scope[1][1675](Scope[887][6], a0)
}
function func_unknown_872357(a0, a1, a2, a3, a4, a5, a6, a7)
{
	r1 = 0
	r2 = null
	r3 = false
	r4 = false
	r5 = !(a3 === -1)
	r6 = -1
	r9 = Scope[1][1682](a0, 0)
	ACCU = Scope[1][1680](r9)
	if (Scope[1][1680](r9))
	{
		r11 = (a0["length"] - 1)
		r9 = Scope[1][1682](a0, r11)
		ACCU = Scope[1][1681](r9)
	}
	r7 = ACCU
	if (a1)
		|| (a6)
	{
		r0 = 0
		while (true)
		{
			if (!r0 < a0["length"]) break
			r1 = Scope[1][1682](a0, r0)
			if (!Scope[1][1677](r1))
			{
				return Scope[1][1688]
			}
			ACCU = r7
			if (r7)
			{
				r9 = r1
				r10 = r2
				r11 = a7
				ACCU = Scope[1][1679](r9, r10, r11)
			}
			r7 = ACCU
			r2 = r1
			if (r2 >= 65536)
			{
				r0 = (r0 + 2)
				continue
			}
			r8 = Number(r0)
			Number(r0)++
			r0 = Number(r0)
			ACCU = r8
		}
	}
	else
	{
		r0 = 0
		while (true)
		{
			if (!r0 < a0["length"]) break
			r1 = Scope[1][1682](a0, r0)
			if (r1 === Scope[1][1642])
			{
				r3 = true
				if (r5)
				{
					ACCU = r4
					if (!r4)
					{
						r8 = ((r0 - r6) - 1)
						ACCU = r8 > a3
						if (r8 > a3)
						{
							r8 = a0[(r6 + 1)]
							ACCU = !(r8 === "")
						}
					}
					r4 = ACCU
					r6 = r0
					ACCU = r6
				}
			}
			else
			{
				if (!Scope[1][1677](r1))
				{
					return Scope[1][1688]
				}
			}
			ACCU = r7
			if (r7)
			{
				r9 = r1
				r10 = r2
				r11 = a7
				ACCU = Scope[1][1679](r9, r10, r11)
			}
			r7 = ACCU
			r2 = r1
			if (r2 >= 65536)
			{
				r0 = (r0 + 2)
				continue
			}
			r8 = Number(r0)
			Number(r0)++
			r0 = Number(r0)
			ACCU = r8
		}
		ACCU = r4
		if (!r4)
		{
			ACCU = r5
			if (r5)
			{
				r8 = ((r0 - r6) - 1)
				if (r8 > a3)
				{
					r8 = a0[(r6 + 1)]
					ACCU = !(r8 === "")
				}
			}
		}
		r4 = ACCU
	}
	if (!r3)
	ACCU = r4
		&& (!r4)
	{
		if (r7)
			&& (!a6)
		ACCU = a4(a0)
			&& (!a4(a0))
		{
			ACCU = Scope[1][1684]
		}
		else
		{
			if (a5 === Scope[1][1671])
			{
				ACCU = Scope[1][1688]
			}
			else
			{
				ACCU = Scope[1][1685]
			}
		}
	}
	else
	{
		if (a2 > 9)
		ACCU = Scope[1][1683](a0)
			&& (Scope[1][1683](a0))
		{
			ACCU = Scope[1][1688]
		}
		else
		{
			if (a6)
			{
				if (a5 === Scope[1][1671])
				{
					ACCU = Scope[1][1688]
				}
				else
				{
					ACCU = Scope[1][1685]
				}
			}
			else
			{
				if (r4)
				{
					ACCU = Scope[1][1687]
				}
				else
				{
					ACCU = Scope[1][1686]
				}
			}
		}
	}
	return ACCU
}
function func_unknown_872282(a0)
{
	r0 = /^\n*/
	r1 = r0[<invalid-map:74736574]
	return r1(a0)
}
function func_unknown_872128(a0, a1)
{
	r2 = a0[<invalid-map:72616863]
	r0 = r2(a1)
	if (r0 >= 55296)
		&& (r0 <= 56319)
	r2 = (a1 + 1)
		&& (r2 < a0["length"])
	r2 = a0[<invalid-map:72616863]
	r4 = (a1 + 1)
	r1 = r2(r4)
		&& (r1 >= 56320)
	ACCU = r1 <= 57343
		&& (r1 <= 57343)
	{
		r2 = ((r0 - 55296) * 1024)
		ACCU = (((r2 + r1) - 56320) + 65536)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_872092(a0)
{
	ACCU = !(Scope[1][1676](a0))
	if (!(Scope[1][1676](a0)))
	{
		ACCU = !(a0 === Scope[1][1654])
	}
	return ACCU
}
function func_unknown_871888(a0)
{
	ACCU = Scope[1][1677](a0)
	if (Scope[1][1677](a0))
	{
		ACCU = !(a0 === Scope[1][1640])
		if (!(a0 === Scope[1][1640]))
		{
			if (!(Scope[1][1676](a0)))
			{
				if (!(a0 === Scope[1][1653]))
				{
					if (!(a0 === Scope[1][1657]))
					{
						if (!(a0 === Scope[1][1654]))
						{
							if (!(a0 === Scope[1][1652]))
							{
								if (!(a0 === Scope[1][1659]))
								{
									if (!(a0 === Scope[1][1660]))
									{
										if (!(a0 === Scope[1][1662]))
										{
											if (!(a0 === Scope[1][1664]))
											{
												if (!(a0 === Scope[1][1647]))
												{
													if (!(a0 === Scope[1][1649]))
													{
														if (!(a0 === Scope[1][1651]))
														{
															if (!(a0 === Scope[1][1645]))
															{
																if (!(a0 === Scope[1][1663]))
																{
																	if (!(a0 === Scope[1][1655]))
																	{
																		if (!(a0 === Scope[1][1656]))
																		{
																			if (!(a0 === Scope[1][1650]))
																			{
																				if (!(a0 === Scope[1][1646]))
																				{
																					if (!(a0 === Scope[1][1648]))
																					{
																						if (!(a0 === Scope[1][1658]))
																						{
																							ACCU = !(a0 === Scope[1][1661])
																						}
																					}
																				}
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_871734(a0, a1, a2)
{
	ACCU = Scope[1][1678](a0)
	r0 = Scope[1][1678](a0)
	if (Scope[1][1678](a0))
	{
		ACCU = !(Scope[1][1676](a0))
	}
	r1 = ACCU
	ACCU = a2
	if (a2)
	{
		ACCU = r0
	}
	else
	{
		ACCU = r0
		if (r0)
		{
			if (!(a0 === Scope[1][1652]))
			{
				if (!(a0 === Scope[1][1659]))
				{
					if (!(a0 === Scope[1][1660]))
					{
						if (!(a0 === Scope[1][1662]))
						{
							ACCU = !(a0 === Scope[1][1664])
						}
					}
				}
			}
		}
	}
	if (ACCU)
	{
		ACCU = !(a0 === Scope[1][1647])
		if (!(a0 === Scope[1][1647]))
		{
			ACCU = a1 === Scope[1][1654]
			if (a1 === Scope[1][1654])
			{
				ACCU = !(r1)
			}
			ACCU = !(ACCU)
		}
	}
	if (!ACCU)
	{
		ACCU = Scope[1][1678](a1)
		if (Scope[1][1678](a1))
		{
			ACCU = !(Scope[1][1676](a1))
			if (!(Scope[1][1676](a1)))
			{
				ACCU = a0 === Scope[1][1647]
			}
		}
		if (!ACCU)
		{
			if (a1 === Scope[1][1654])
			{
				ACCU = r1
			}
		}
	}
	return ACCU
}
