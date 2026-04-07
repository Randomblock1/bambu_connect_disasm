function func_unknown_871682(a0)
{
	ACCU = Scope[1][1677](a0)
	if (Scope[1][1677](a0))
	{
		ACCU = !(a0 === Scope[1][1640])
		if (!(a0 === Scope[1][1640]))
		{
			if (!(a0 === Scope[1][1643]))
			{
				ACCU = !(a0 === Scope[1][1642])
			}
		}
	}
	return ACCU
}
function func_unknown_871558(a0)
{
	ACCU = 32 <= a0
	if (32 <= a0)
	{
		ACCU = a0 <= 126
	}
	if (!ACCU)
	{
		ACCU = 161 <= a0
		if (161 <= a0)
		{
			ACCU = a0 <= 55295
			if (a0 <= 55295)
			{
				if (!(a0 === 8232))
				{
					ACCU = !(a0 === 8233)
				}
			}
		}
		if (!ACCU)
		{
			ACCU = 57344 <= a0
			if (57344 <= a0)
			{
				ACCU = a0 <= 65533
				if (a0 <= 65533)
				{
					ACCU = !(a0 === Scope[1][1640])
				}
			}
			if (!ACCU)
			{
				if (65536 <= a0)
				{
					ACCU = a0 <= 1114111
				}
			}
		}
	}
	return ACCU
}
function func_unknown_871521(a0)
{
	ACCU = a0 === Scope[1][1644]
	if (!a0 === Scope[1][1644])
	{
		ACCU = a0 === Scope[1][1641]
	}
	return ACCU
}
function func_unknown_871397(a0, a1)
{
	r0 = 0
	r3 = a0["implicitTypes"]
	r1 = r3["length"]
	while (true)
	{
		if (!r0 < r1) break
		r3 = a0["implicitTypes"]
		r2 = r3[r0]
		r3 = r2["resolve"]
		if (!r3(a1)) continue
		return true
		r0 = (r0 + 1)
	}
	return false
}
function func_unknown_871344(a0, a1)
{
	r0 = "\n"
	r3 = ""
	r4 = a0["indent"]
	r4 = (r4 * a1)
	return (r0 + Scope[1][1635][<invalid-map:65706572](r3, r4))
}
function func_unknown_871158(a0, a1)
{
	r8 = ""
	r0 = Scope[1][1635][<invalid-map:65706572](r8, a1)
	r1 = 0
	r2 = -1
	r3 = ""
	r5 = a0["length"]
	while (true)
	{
		if (!r1 < r5) break
		r6 = a0[<invalid-map:65646e69]
		r8 = "\n"
		r2 = r6(r8, r1)
		if (r2 === -1)
		{
			r6 = a0[<invalid-map:63696c73]
			r4 = r6(r1)
			r1 = r5
			ACCU = r1
		}
		else
		{
			r6 = a0[<invalid-map:63696c73]
			r9 = (r2 + 1)
			r4 = r6(r1, r9)
			r1 = (r2 + 1)
		}
		if (!r4["length"]) continue
		if (!!(r4 === "\n")) continue
		r6 = r3
		r3 = (r3 + r0)
		r6 = r3
		r3 = (r3 + r4)
	}
	return r3
}
function func_unknown_870441(a0)
{
	ACCU = a0["schema"]
	r0 = this
	if (!a0["schema"])
	{
		ACCU = Scope[1][1637]
	}
	r0["schema"] = ACCU
	ACCU = a0["indent"]
	r0 = this
	if (!a0["indent"])
	{
		ACCU = 2
	}
	r4 = ACCU
	r0["indent"] = <invalid-map:6874614d[<invalid-map:78616d](1, r4)
	ACCU = a0["noArrayIndent"]
	r0 = this
	if (!a0["noArrayIndent"])
	{
		ACCU = false
	}
	r0["noArrayIndent"] = ACCU
	ACCU = a0["skipInvalid"]
	r0 = this
	if (!a0["skipInvalid"])
	{
		ACCU = false
	}
	r0["skipInvalid"] = ACCU
	r3 = a0["flowLevel"]
	ACCU = Scope[1][1635]["isNothing"](r3)
	r0 = this
	if (Scope[1][1635]["isNothing"](r3))
	{
		ACCU = -1
	}
	else
	{
		ACCU = a0["flowLevel"]
	}
	r0["flowLevel"] = ACCU
	r2 = this["schema"]
	ACCU = a0["styles"]
	r0 = this
	if (!a0["styles"])
	{
		ACCU = null
	}
	r3 = ACCU
	r0["styleMap"] = Scope[1][1668](r2, r3)
	ACCU = a0["sortKeys"]
	r0 = this
	if (!a0["sortKeys"])
	{
		ACCU = false
	}
	r0["sortKeys"] = ACCU
	ACCU = a0["lineWidth"]
	r0 = this
	if (!a0["lineWidth"])
	{
		ACCU = 80
	}
	r0["lineWidth"] = ACCU
	ACCU = a0["noRefs"]
	r0 = this
	if (!a0["noRefs"])
	{
		ACCU = false
	}
	r0["noRefs"] = ACCU
	ACCU = a0["noCompatMode"]
	r0 = this
	if (!a0["noCompatMode"])
	{
		ACCU = false
	}
	r0["noCompatMode"] = ACCU
	ACCU = a0["condenseFlow"]
	r0 = this
	if (!a0["condenseFlow"])
	{
		ACCU = false
	}
	r0["condenseFlow"] = ACCU
	r1 = a0["quotingType"]
	ACCU = r1 === "\""
	r0 = this
	if (r1 === "\"")
	{
		ACCU = Scope[1][1671]
	}
	else
	{
		ACCU = Scope[1][1670]
	}
	r0["quotingType"] = ACCU
	ACCU = a0["forceQuotes"]
	r0 = this
	if (!a0["forceQuotes"])
	{
		ACCU = false
	}
	r0["forceQuotes"] = ACCU
	ACCU = typeof(a0["replacer"]) == "function"
	r0 = this
	if (typeof(a0["replacer"]) == "function")
	{
		ACCU = a0["replacer"]
	}
	else
	{
		ACCU = null
	}
	r0["replacer"] = ACCU
	r1 = this["schema"]
	this["implicitTypes"] = r1["compiledImplicit"]
	r1 = this["schema"]
	this["explicitTypes"] = r1["compiledExplicit"]
	this["tag"] = null
	this["result"] = ""
	this["duplicates"] = []
	this["usedDuplicates"] = null
	return undefined
}
function func_unknown_870168(a0)
{
	r4 = a0["toString"]
	r4 = r4(16)
	r3 = r4[<invalid-map:70556f74]
	r0 = r3()
	if (a0 <= 255)
	{
		r1 = "x"
		r2 = 2
	}
	else
	{
		if (a0 <= 65535)
		{
			r1 = "u"
			r2 = 4
		}
		else
		{
			if (a0 <= 4294967295.0)
			{
				r1 = "U"
				r2 = 8
			}
			else
			{
				r4 = "code point within a string may not be greater than 0xFFFFFFFF"
				ACCU = Scope[1][1636]
				throw new Scope[1][1636](r4)
			}
		}
	}
	r3 = "\\"
	r3 = (r3 + r1)
	r6 = "0"
	r7 = (r2 - r0["length"])
	r3 = (r3 + Scope[1][1635][<invalid-map:65706572](r6, r7))
	return (r3 + r0)
}
function func_unknown_869883(a0, a1)
{
	if (a1 == null)
	{
		return {}
	}
	r0 = {}
	r1 = Object["keys"](a1)
	r2 = 0
	r3 = r1["length"]
	while (true)
	{
		if (!r2 < r3) break
		r4 = r1[r2]
		r8 = a1[r4]
		r5 = String(r8)
		r7 = r4[<invalid-map:63696c73]
		r7 = r7(0, 2)
		if (r7 === "!!")
		{
			r7 = "tag:yaml.org,2002:"
			r8 = r4[<invalid-map:63696c73]
			r4 = (r7 + r8(2))
		}
		r7 = a0["compiledTypeMap"]
		r7 = r7["fallback"]
		r6 = r7[r4]
		if (r7[r4])
		{
			r9 = r6["styleAliases"]
			if (Scope[1][1639][<invalid-map:6c6c6163](r9, r5))
			{
				r7 = r6["styleAliases"]
				r5 = r7[r5]
			}
		}
		r0[r4] = r5
		r2 = (r2 + 1)
	}
	return r0
}
function func_unknown_869119(a0, a1)
{
	r0 = Scope[1][1634](a0, a1)
	r1 = r0["length"]
	if (!r1 === 0)
	{
		r1 = r0["length"]
		if (r1 === 1)
		{
			return r0[0]
		}
		r2 = "expected a single document in the stream, but found more"
		ACCU = Scope[1][1583]
		throw new Scope[1][1583](r2)
	}
	return undefined
}
function func_unknown_868956(a0, a1, a2)
{
	if (!(a1 === null))
	{
		if (typeof(a1) == "object")
		{
			if (typeof(a2) == "undefined")
			{
				a2 = a1
				a1 = null
			}
		}
	}
	r0 = Scope[1][1634](a0, a2)
	if (!typeof(a1) == "function")
	{
		return r0
	}
	r1 = 0
	r2 = r0["length"]
	while (true)
	{
		if (!r1 < r2) break
		r4 = r0[r1]
		ACCU = a1(r4)
		r1 = (r1 + 1)
	}
	return undefined
}
function func_unknown_868553(a0, a1)
{
	a0 = String(a0)
	if (!a1)
	{
	}
	a1 = {}
	r2 = a0["length"]
	if (!(r2 === 0))
	{
		r2 = a0[<invalid-map:72616863]
		r4 = (a0["length"] - 1)
		r2 = r2(r4)
		if (!(r2 === 10))
		{
			r2 = a0[<invalid-map:72616863]
			r4 = (a0["length"] - 1)
			r2 = r2(r4)
			if (!(r2 === 13))
			{
				r2 = a0
				a0 = (a0 + "\n")
			}
		}
		r2 = a0[<invalid-map:72616863]
		r2 = r2(0)
		if (r2 === 65279)
		{
			r2 = a0[<invalid-map:63696c73]
			a0 = r2(1)
		}
	}
	ACCU = Scope[1][1610]
	r3 = a0
	r4 = a1
	r0 = new Scope[1][1610](r3, r4)
	r2 = a0[<invalid-map:65646e69]
	r4 = "\x00"
	r1 = r2(r4)
	if (!(r1 === -1))
	{
		r0["position"] = r1
		r4 = "null byte is not allowed in input"
		ACCU = Scope[1][1612](r0, r4)
	}
	r3 = r0["input"]
	r0["input"] = (r3 + "\x00")
	while (true)
	{
		r3 = r0["input"]
		r2 = r3[<invalid-map:72616863]
		r4 = r0["position"]
		r2 = r2(r4)
		if (!r2 === 32) break
		r0["lineIndent"] = (r0["lineIndent"] + 1)
		r0["position"] = (r0["position"] + 1)
	}
	while (true)
	{
		r2 = r0["position"]
		if (!r2 < (r0["length"] - 1)) break
		ACCU = Scope[1][1633](r0)
	}
	return r0["documents"]
}
function func_unknown_867122(a0)
{
	r0 = a0["position"]
	r4 = false
	a0["version"] = null
	a0["checkLineBreaks"] = a0["legacy"]
	a0["tagMap"] = Object[<invalid-map:61657263](null)
	a0["anchorMap"] = Object[<invalid-map:61657263](null)
	while (true)
	{
		r7 = a0["input"]
		r6 = r7[<invalid-map:72616863]
		r8 = a0["position"]
		r5 = r6(r8)
		if (r5 === 0) break
		r7 = a0
		ACCU = Scope[1][1619](r7, true, -1)
		r7 = a0["input"]
		r6 = r7[<invalid-map:72616863]
		r8 = a0["position"]
		r5 = r6(r8)
		r6 = a0["lineIndent"]
		if (r6 > 0) break
		if (!r5 === 37) break
		r4 = true
		r7 = a0["input"]
		r6 = r7[<invalid-map:72616863]
		a0["position"]++
		r9 = a0["position"]
		a0["position"] = a0["position"]
		r5 = r6(r9)
		r1 = a0["position"]
		while (true)
		{
			if (r5 === 0) break
			if (Scope[1][1602](r5)) break
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			a0["position"]++
			r9 = a0["position"]
			a0["position"] = a0["position"]
			r5 = r6(r9)
		}
		r7 = a0["input"]
		r6 = r7[<invalid-map:63696c73]
		r9 = a0["position"]
		r2 = r6(r1, r9)
		r3 = []
		r6 = r2["length"]
		if (r6 < 1)
		{
			r8 = "directive name must not be less than one character in length"
			ACCU = Scope[1][1612](a0, r8)
		}
		while (true)
		{
			if (r5 === 0) break
			while (true)
			{
				if (!Scope[1][1601](r5)) break
				r7 = a0["input"]
				r6 = r7[<invalid-map:72616863]
				a0["position"]++
				r9 = a0["position"]
				a0["position"] = a0["position"]
				r5 = r6(r9)
			}
			if (r5 === 35)
			{
				while (true)
				{
					r7 = a0["input"]
					r6 = r7[<invalid-map:72616863]
					a0["position"]++
					r9 = a0["position"]
					a0["position"] = a0["position"]
					r5 = r6(r9)
					if (r5 === 0) break
					if (Scope[1][1600](r5)) break
				}
				break
			}
			if (Scope[1][1600](r5))
			{
				break
			}
			r1 = a0["position"]
			while (true)
			{
				if (r5 === 0) break
				if (Scope[1][1602](r5)) break
				r7 = a0["input"]
				r6 = r7[<invalid-map:72616863]
				a0["position"]++
				r9 = a0["position"]
				a0["position"] = a0["position"]
				r5 = r6(r9)
			}
			r6 = r3[<invalid-map:68737570]
			r9 = a0["input"]
			r8 = r9[<invalid-map:63696c73]
			r11 = a0["position"]
			r8 = r8(r1, r11)
			ACCU = r6(r8)
		}
		if (!(r5 === 0))
		{
			ACCU = Scope[1][1618](a0)
		}
		if (Scope[1][1586][<invalid-map:6c6c6163](Scope[1][1614], r2))
		{
			r8 = a0
			r9 = r2
			r10 = r3
			ACCU = Scope[1][1614][r2](r8, r9, r10)
			continue
		}
		r8 = "unknown document directive \""
		r8 = (r8 + r2)
		r8 = (r8 + "\"")
		ACCU = Scope[1][1613](a0, r8)
	}
	r7 = a0
	ACCU = Scope[1][1619](r7, true, -1)
	r6 = a0["lineIndent"]
	if (r6 === 0)
	r7 = a0["input"]
	r6 = r7[<invalid-map:72616863]
	r8 = a0["position"]
	r6 = r6(r8)
		&& (r6 === 45)
	r7 = a0["input"]
	r6 = r7[<invalid-map:72616863]
	r8 = (a0["position"] + 1)
	r6 = r6(r8)
		&& (r6 === 45)
	r7 = a0["input"]
	r6 = r7[<invalid-map:72616863]
	r8 = (a0["position"] + 2)
	r6 = r6(r8)
		&& (r6 === 45)
	{
		a0["position"] = (a0["position"] + 3)
		r7 = a0
		ACCU = Scope[1][1619](r7, true, -1)
	}
	else
	{
		if (r4)
		{
			r8 = "directives end mark is expected"
			ACCU = Scope[1][1612](a0, r8)
		}
	}
	r8 = (a0["lineIndent"] - 1)
	r7 = a0
	ACCU = Scope[1][1632](r7, r8, Scope[1][1590], false, true)
	r7 = a0
	ACCU = Scope[1][1619](r7, true, -1)
	if (a0["checkLineBreaks"])
	{
		r9 = a0["input"]
		r8 = r9[<invalid-map:63696c73]
		r11 = a0["position"]
		r8 = r8(r0, r11)
		if (Scope[1][1595][<invalid-map:74736574](r8))
		{
			r8 = "non-ASCII line breaks are interpreted as content"
			ACCU = Scope[1][1613](a0, r8)
		}
	}
	r7 = a0["documents"]
	r6 = r7[<invalid-map:68737570]
	r8 = a0["result"]
	ACCU = r6(r8)
	r6 = a0["position"]
	if (r6 === a0["lineStart"])
	{
		if (Scope[1][1620](a0))
		{
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			r8 = a0["position"]
			r6 = r6(r8)
			if (r6 === 46)
			{
				a0["position"] = (a0["position"] + 3)
				r7 = a0
				ACCU = Scope[1][1619](r7, true, -1)
			}
			return undefined
		}
	}
	r6 = a0["position"]
	if (r6 < (a0["length"] - 1))
	{
		r8 = "end of the stream or a document separator is expected"
		ACCU = Scope[1][1612](a0, r8)
	}
	else
	{
		return undefined
	}
	return undefined
}
function func_unknown_865304(a0, a1, a2, a3, a4)
{
	r3 = 1
	r4 = false
	r5 = false
	if (!(a0["listener"] === null))
	{
		r12 = a0["listener"]
		r14 = <undefined
		ACCU = r12(r14, a0)
	}
	a0["tag"] = null
	a0[<invalid-map:68636e61] = null
	a0["kind"] = null
	a0["result"] = null
	ACCU = Scope[1][1590] === a2
	if (!Scope[1][1590] === a2)
	{
		ACCU = Scope[1][1589] === a2
	}
	r2 = ACCU
	r1 = ACCU
	r0 = ACCU
	if (a3)
	{
		r13 = a0
		if (Scope[1][1619](r13, true, -1))
		{
			r4 = true
			r12 = a0["lineIndent"]
			if (r12 > a1)
			{
				r3 = 1
			}
			else
			{
				r12 = a0["lineIndent"]
				if (r12 === a1)
				{
					r3 = 0
				}
				else
				{
					r12 = a0["lineIndent"]
					if (r12 < a1)
					{
						r3 = -1
					}
				}
			}
		}
	}
	if (r3 === 1)
	{
		while (true)
		{
			if (!Scope[1][1629](a0))
			{
				if (!Scope[1][1630](a0)) break
			}
			r13 = a0
			if (Scope[1][1619](r13, true, -1))
			{
				r4 = true
				r2 = r0
				r12 = a0["lineIndent"]
				if (r12 > a1)
				{
					r3 = 1
					continue
				}
				r12 = a0["lineIndent"]
				if (r12 === a1)
				{
					r3 = 0
					continue
				}
				r12 = a0["lineIndent"]
				if (!r12 < a1) continue
				r3 = -1
				continue
			}
			r2 = false
		}
	}
	if (r2)
	{
		ACCU = r4
		if (!r4)
		{
			ACCU = a4
		}
		r2 = ACCU
	}
	ACCU = r3 === 1
	if (!r3 === 1)
	{
		ACCU = Scope[1][1590] === a2
	}
	if (ACCU)
	{
		if (Scope[1][1587] === a2)
			|| (Scope[1][1588] === a2)
		{
			r10 = a1
			ACCU = r10
		}
		else
		{
			r10 = (a1 + 1)
		}
		r12 = a0["position"]
		r11 = (r12 - a0["lineStart"])
		if (r3 === 1)
		{
			if (r2)
				&& (Scope[1][1627](a0, r11))
			r13 = a0
			r14 = r11
			r15 = r10
				|| (Scope[1][1628](r13, r14, r15))
				|| (Scope[1][1625](a0, r10))
			{
				r5 = true
			}
			else
			{
				if (r1)
					&& (Scope[1][1626](a0, r10))
					|| (Scope[1][1623](a0, r10))
					|| (Scope[1][1624](a0, r10))
				{
					r5 = true
				}
				else
				{
					if (Scope[1][1631](a0))
					{
						r5 = true
						ACCU = !(a0["tag"] === null)
						if (!!(a0["tag"] === null))
						{
							ACCU = !(a0[<invalid-map:68636e61] === null)
						}
						if (ACCU)
						{
							r14 = "alias node should not have any properties"
							ACCU = Scope[1][1612](a0, r14)
						}
					}
					else
					{
						r13 = a0
						r14 = r10
						if (Scope[1][1622](r13, r14, Scope[1][1587] === a2))
						{
							r5 = true
							if (a0["tag"] === null)
							{
								r13 = "?"
								a0["tag"] = "?"
								ACCU = r13
							}
						}
					}
				}
				if (!(a0[<invalid-map:68636e61] === null))
				{
					r12 = a0["anchorMap"]
					r13 = a0[<invalid-map:68636e61]
					r14 = a0["result"]
					r12[r13] = a0["result"]
					ACCU = r14
				}
			}
		}
		else
		{
			if (r3 === 0)
			{
				ACCU = r2
				if (r2)
				{
					ACCU = Scope[1][1627](a0, r11)
				}
				r5 = ACCU
			}
		}
	}
	if (a0["tag"] == null)
	{
		if (!(a0[<invalid-map:68636e61] === null))
		{
			r12 = a0["anchorMap"]
			r13 = a0[<invalid-map:68636e61]
			r14 = a0["result"]
			r12[r13] = a0["result"]
			ACCU = r14
		}
	}
	else
	{
		r12 = a0["tag"]
		if (r12 === "?")
		{
			if (!(a0["result"] === null))
			{
				r12 = a0["kind"]
				if (!(r12 === "scalar"))
				{
					r14 = "unacceptable node kind for !<?> tag; it should be \"scalar\", not \""
					r14 = (r14 + a0["kind"])
					r14 = (r14 + "\"")
					ACCU = Scope[1][1612](a0, r14)
				}
			}
			r6 = 0
			r12 = a0["implicitTypes"]
			r7 = r12["length"]
			while (true)
			{
				if (!r6 < r7) break
				r12 = a0["implicitTypes"]
				r9 = r12[r6]
				r12 = r9["resolve"]
				r14 = a0["result"]
				if (!r12(r14)) continue
				r13 = r9["construct"]
				r15 = a0["result"]
				a0["result"] = r13(r15)
				a0["tag"] = r9["tag"]
				if (!!(a0[<invalid-map:68636e61] === null)) continue
				r12 = a0["anchorMap"]
				r13 = a0[<invalid-map:68636e61]
				r14 = a0["result"]
				r12[r13] = a0["result"]
				ACCU = r14
				break
				r6 = (r6 + 1)
			}
		}
		else
		{
			r12 = a0["tag"]
			if (!r12 === "!")
			{
				r14 = a0["typeMap"]
				ACCU = a0["kind"]
				if (!a0["kind"])
				{
					ACCU = "fallback"
				}
				r14 = r14[ACCU]
				r15 = a0["tag"]
				if (Scope[1][1586][<invalid-map:6c6c6163](r14, r15))
				{
					r12 = a0["typeMap"]
					ACCU = a0["kind"]
					if (!a0["kind"])
					{
						ACCU = "fallback"
					}
					r12 = r12[ACCU]
					r9 = r12[a0["tag"]]
				}
				else
				{
					r9 = null
					r12 = a0["typeMap"]
					r12 = r12["multi"]
					ACCU = a0["kind"]
					if (!a0["kind"])
					{
						ACCU = "fallback"
					}
					r8 = r12[ACCU]
					r6 = 0
					r7 = r8["length"]
					while (true)
					{
						if (!r6 < r7) break
						r13 = a0["tag"]
						r12 = r13[<invalid-map:63696c73]
						r15 = r8[r6]
						r15 = r15["tag"]
						r15 = r15["length"]
						r12 = r12(0, r15)
						r13 = r8[r6]
						if (!r12 === r13["tag"]) continue
						r9 = r8[r6]
						break
						r6 = (r6 + 1)
					}
				}
				if (!r9)
				{
					r14 = "unknown tag !<"
					r14 = (r14 + a0["tag"])
					r14 = (r14 + "")
					ACCU = Scope[1][1612](a0, r14)
				}
				if (!(a0["result"] === null))
				{
					r12 = r9["kind"]
					if (!(r12 === a0["kind"]))
					{
						r14 = "unacceptable node kind for !<"
						r14 = (r14 + a0["tag"])
						r14 = (r14 + "> tag; it should be \"")
						r14 = (r14 + r9["kind"])
						r14 = (r14 + "\", not \"")
						r14 = (r14 + a0["kind"])
						r14 = (r14 + "\"")
						ACCU = Scope[1][1612](a0, r14)
					}
				}
				r12 = r9["resolve"]
				r14 = a0["result"]
				r15 = a0["tag"]
				if (r12(r14, r15))
				{
					r13 = r9["construct"]
					r15 = a0["result"]
					r16 = a0["tag"]
					a0["result"] = r13(r15, r16)
					if (!(a0[<invalid-map:68636e61] === null))
					{
						r12 = a0["anchorMap"]
						r13 = a0[<invalid-map:68636e61]
						r14 = a0["result"]
						r12[r13] = a0["result"]
						ACCU = r14
					}
				}
				else
				{
					r14 = "cannot resolve a node with !<"
					r14 = (r14 + a0["tag"])
					r14 = (r14 + "> explicit tag")
					ACCU = Scope[1][1612](a0, r14)
				}
			}
		}
	}
	if (!(a0["listener"] === null))
	{
		r12 = a0["listener"]
		r14 = <undefined
		ACCU = r12(r14, a0)
	}
	ACCU = !(a0["tag"] === null)
	if (!!(a0["tag"] === null))
	{
		ACCU = !(a0[<invalid-map:68636e61] === null)
		if (!!(a0[<invalid-map:68636e61] === null))
		{
			ACCU = r5
		}
	}
	return ACCU
}
function func_unknown_864900(a0)
{
	r4 = a0["input"]
	r3 = r4[<invalid-map:72616863]
	r5 = a0["position"]
	r2 = r3(r5)
	if (!r2 === 42)
	{
		return false
	}
	r4 = a0["input"]
	r3 = r4[<invalid-map:72616863]
	a0["position"]++
	r6 = a0["position"]
	a0["position"] = a0["position"]
	r2 = r3(r6)
	r0 = a0["position"]
	while (true)
	{
		if (r2 === 0) break
		if (Scope[1][1602](r2)) break
		if (Scope[1][1603](r2)) break
		r4 = a0["input"]
		r3 = r4[<invalid-map:72616863]
		a0["position"]++
		r6 = a0["position"]
		a0["position"] = a0["position"]
		r2 = r3(r6)
	}
	r3 = a0["position"]
	if (r3 === r0)
	{
		r5 = "name of an alias node must contain at least one character"
		ACCU = Scope[1][1612](a0, r5)
	}
	r4 = a0["input"]
	r3 = r4[<invalid-map:63696c73]
	r6 = a0["position"]
	r1 = r3(r0, r6)
	r5 = a0["anchorMap"]
	if (!Scope[1][1586][<invalid-map:6c6c6163](r5, r1))
	{
		r5 = "unidentified alias \""
		r5 = (r5 + r1)
		r5 = (r5 + "\"")
		ACCU = Scope[1][1612](a0, r5)
	}
	r4 = a0["anchorMap"]
	a0["result"] = r4[r1]
	r4 = a0
	ACCU = Scope[1][1619](r4, true, -1)
	return true
}
function func_unknown_864526(a0)
{
	r3 = a0["input"]
	r2 = r3[<invalid-map:72616863]
	r4 = a0["position"]
	r1 = r2(r4)
	if (!r1 === 38)
	{
		return false
	}
	if (!(a0[<invalid-map:68636e61] === null))
	{
		r4 = "duplication of an anchor property"
		ACCU = Scope[1][1612](a0, r4)
	}
	r3 = a0["input"]
	r2 = r3[<invalid-map:72616863]
	a0["position"]++
	r5 = a0["position"]
	a0["position"] = a0["position"]
	r1 = r2(r5)
	r0 = a0["position"]
	while (true)
	{
		if (r1 === 0) break
		if (Scope[1][1602](r1)) break
		if (Scope[1][1603](r1)) break
		r3 = a0["input"]
		r2 = r3[<invalid-map:72616863]
		a0["position"]++
		r5 = a0["position"]
		a0["position"] = a0["position"]
		r1 = r2(r5)
	}
	r2 = a0["position"]
	if (r2 === r0)
	{
		r4 = "name of an anchor node must contain at least one character"
		ACCU = Scope[1][1612](a0, r4)
	}
	r4 = a0["input"]
	r3 = r4[<invalid-map:63696c73]
	r6 = a0["position"]
	a0[<invalid-map:68636e61] = r3(r0, r6)
	return true
}
function func_unknown_863373(a0)
{
	r1 = false
	r2 = false
	r7 = a0["input"]
	r6 = r7[<invalid-map:72616863]
	r8 = a0["position"]
	r5 = r6(r8)
	if (!r5 === 33)
	{
		return false
	}
	if (!(a0["tag"] === null))
	{
		r8 = "duplication of a tag property"
		ACCU = Scope[1][1612](a0, r8)
	}
	r7 = a0["input"]
	r6 = r7[<invalid-map:72616863]
	a0["position"]++
	r9 = a0["position"]
	a0["position"] = a0["position"]
	r5 = r6(r9)
	if (r5 === 60)
	{
		r1 = true
		r7 = a0["input"]
		r6 = r7[<invalid-map:72616863]
		a0["position"]++
		r9 = a0["position"]
		a0["position"] = a0["position"]
		r5 = r6(r9)
	}
	else
	{
		if (r5 === 33)
		{
			r2 = true
			r3 = "!!"
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			a0["position"]++
			r9 = a0["position"]
			a0["position"] = a0["position"]
			r5 = r6(r9)
		}
		else
		{
			r3 = "!"
		}
	}
	r0 = a0["position"]
	if (r1)
	{
		while (true)
		{
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			a0["position"]++
			r9 = a0["position"]
			a0["position"] = a0["position"]
			r5 = r6(r9)
			if (r5 === 0) break
			if (r5 === 62) break
		}
		r6 = a0["position"]
		if (r6 < a0["length"])
		{
			r7 = a0["input"]
			r6 = r7[<invalid-map:63696c73]
			r9 = a0["position"]
			r4 = r6(r0, r9)
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			a0["position"]++
			r9 = a0["position"]
			a0["position"] = a0["position"]
			r5 = r6(r9)
		}
		else
		{
			r8 = "unexpected end of the stream within a verbatim tag"
			ACCU = Scope[1][1612](a0, r8)
		}
	}
	else
	{
		while (true)
		{
			if (r5 === 0) break
			if (Scope[1][1602](r5)) break
			if (r5 === 33)
			{
				if (r2)
				{
					r8 = "tag suffix cannot contain exclamation marks"
					ACCU = Scope[1][1612](a0, r8)
				}
				else
				{
					r7 = a0["input"]
					r6 = r7[<invalid-map:63696c73]
					r8 = (r0 - 1)
					r9 = (a0["position"] + 1)
					r3 = r6(r8, r9)
					if (!Scope[1][1597][<invalid-map:74736574](r3))
					{
						r8 = "named tag handle cannot contain such characters"
						ACCU = Scope[1][1612](a0, r8)
					}
					r2 = true
					r0 = (a0["position"] + 1)
				}
			}
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			a0["position"]++
			r9 = a0["position"]
			a0["position"] = a0["position"]
			r5 = r6(r9)
		}
		r7 = a0["input"]
		r6 = r7[<invalid-map:63696c73]
		r9 = a0["position"]
		r4 = r6(r0, r9)
		if (Scope[1][1596][<invalid-map:74736574](r4))
		{
			r8 = "tag suffix cannot contain flow indicator characters"
			ACCU = Scope[1][1612](a0, r8)
		}
	}
	if (r4)
	{
		if (!(Scope[1][1598][<invalid-map:74736574](r4)))
		{
			r8 = "tag name cannot contain such characters:"
			r8 = (r8 + r4)
			ACCU = Scope[1][1612](a0, r8)
		}
	}
	r6 = <context>
	try
	{
		r4 = <invalid-map:6f636564(r4)
	}
	catch
	{
		ACCU = null
		r9 = "tag name is malformed:"
		r9 = (r9 + r4)
		ACCU = Scope[1][1612](a0, r9)
	}
	if (r1)
	{
		a0["tag"] = r4
		ACCU = r4
	}
	else
	{
		r8 = a0["tagMap"]
		if (Scope[1][1586][<invalid-map:6c6c6163](r8, r3))
		{
			r7 = a0["tagMap"]
			r7 = r7[r3]
			ACCU = (r7 + r4)
			r7 = (r7 + r4)
			a0["tag"] = ACCU
			ACCU = r7
		}
		else
		{
			if (r3 === "!")
			{
				r7 = "!"
				ACCU = (r7 + r4)
				r7 = (r7 + r4)
				a0["tag"] = ACCU
				ACCU = r7
			}
			else
			{
				if (r3 === "!!")
				{
					r7 = "tag:yaml.org,2002:"
					ACCU = (r7 + r4)
					r7 = (r7 + r4)
					a0["tag"] = ACCU
					ACCU = r7
				}
				else
				{
					r8 = "undeclared tag handle \""
					r8 = (r8 + r3)
					r8 = (r8 + "\"")
					ACCU = Scope[1][1612](a0, r8)
				}
			}
		}
	}
	return true
}
function func_unknown_861727(a0, a1, a2)
{
	r6 = a0["tag"]
	r7 = a0[<invalid-map:68636e61]
	r8 = {}
	r9 = Object[<invalid-map:61657263](null)
	r10 = null
	r11 = null
	r12 = null
	r13 = false
	r14 = false
	r16 = a0["firstTabInLine"]
	if (!r16 === -1)
	{
		return false
	}
	if (!(a0[<invalid-map:68636e61] === null))
	{
		r16 = a0["anchorMap"]
		r17 = a0[<invalid-map:68636e61]
		r16[r17] = r8
		ACCU = r8
	}
	r17 = a0["input"]
	r16 = r17[<invalid-map:72616863]
	r18 = a0["position"]
	r15 = r16(r18)
	while (true)
	{
		if (r15 === 0) break
		if (!(r13))
		{
			r16 = a0["firstTabInLine"]
			if (!(r16 === -1))
			{
				a0["position"] = a0["firstTabInLine"]
				r18 = "tab characters must not be used in indentation"
				ACCU = Scope[1][1612](a0, r18)
			}
		}
		r17 = a0["input"]
		r16 = r17[<invalid-map:72616863]
		r18 = (a0["position"] + 1)
		r0 = r16(r18)
		r2 = a0["line"]
		if (r15 === 63)
			|| (r15 === 58)
			&& (Scope[1][1602](r0))
		{
			if (r15 === 63)
			{
				if (r13)
				{
					r17 = a0
					r18 = r8
					r19 = r9
					r20 = r10
					r21 = r11
					r23 = r3
					r24 = r4
					r25 = r5
					ACCU = Scope[1][1617](r17, r18, r19, r20, r21, null, r23, r24, r25)
					r12 = null
					r11 = null
					r10 = null
				}
				r14 = true
				r13 = true
				r1 = true
			}
			else
			{
				if (r13)
				{
					r13 = false
					r1 = true
				}
				else
				{
					r18 = "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"
					ACCU = Scope[1][1612](a0, r18)
				}
			}
			a0["position"] = (a0["position"] + 1)
			r15 = r0
			ACCU = r15
		}
		else
		{
			r3 = a0["line"]
			r4 = a0["lineStart"]
			r5 = a0["position"]
			r17 = a0
			r18 = a2
			if (!Scope[1][1632](r17, r18, Scope[1][1588], false, true))
			{
				break
			}
			r16 = a0["line"]
			if (r16 === r2)
			{
				r17 = a0["input"]
				r16 = r17[<invalid-map:72616863]
				r18 = a0["position"]
				r15 = r16(r18)
				while (true)
				{
					if (!Scope[1][1601](r15)) break
					r17 = a0["input"]
					r16 = r17[<invalid-map:72616863]
					a0["position"]++
					r19 = a0["position"]
					a0["position"] = a0["position"]
					r15 = r16(r19)
				}
				if (r15 === 58)
				{
					r17 = a0["input"]
					r16 = r17[<invalid-map:72616863]
					a0["position"]++
					r19 = a0["position"]
					a0["position"] = a0["position"]
					r15 = r16(r19)
					if (!Scope[1][1602](r15))
					{
						r18 = "a whitespace character is expected after the key-value separator within a block mapping"
						ACCU = Scope[1][1612](a0, r18)
					}
					if (r13)
					{
						r17 = a0
						r18 = r8
						r19 = r9
						r20 = r10
						r21 = r11
						r23 = r3
						r24 = r4
						r25 = r5
						ACCU = Scope[1][1617](r17, r18, r19, r20, r21, null, r23, r24, r25)
						r12 = null
						r11 = null
						r10 = null
					}
					r14 = true
					r13 = false
					r1 = false
					r10 = a0["tag"]
					r11 = a0["result"]
				}
				else
				{
					if (r14)
					{
						r18 = "can not read an implicit mapping pair; a colon is missed"
						ACCU = Scope[1][1612](a0, r18)
					}
					else
					{
						a0["tag"] = r6
						a0[<invalid-map:68636e61] = r7
						return true
					}
				}
			}
			else
			{
				if (r14)
				{
					r18 = "can not read a block mapping entry; a multiline key may not be an implicit key"
					ACCU = Scope[1][1612](a0, r18)
				}
				else
				{
					a0["tag"] = r6
					a0[<invalid-map:68636e61] = r7
					return true
				}
			}
		}
		r16 = a0["line"]
		ACCU = r16 === r2
		if (!r16 === r2)
		{
			r16 = a0["lineIndent"]
			ACCU = r16 > a1
		}
		if (ACCU)
		{
			if (r13)
			{
				r3 = a0["line"]
				r4 = a0["lineStart"]
				r5 = a0["position"]
			}
			r17 = a0
			r18 = a1
			r21 = r1
			if (Scope[1][1632](r17, r18, Scope[1][1590], true, r21))
			{
				if (r13)
				{
					r11 = a0["result"]
				}
				else
				{
					r12 = a0["result"]
				}
			}
			if (!r13)
			{
				r17 = a0
				r18 = r8
				r19 = r9
				r20 = r10
				r21 = r11
				r22 = r12
				r23 = r3
				r24 = r4
				r25 = r5
				ACCU = Scope[1][1617](r17, r18, r19, r20, r21, r22, r23, r24, r25)
				r12 = null
				r11 = null
				r10 = null
			}
			r17 = a0
			ACCU = Scope[1][1619](r17, true, -1)
			r17 = a0["input"]
			r16 = r17[<invalid-map:72616863]
			r18 = a0["position"]
			r15 = r16(r18)
		}
		r16 = a0["line"]
		if (r16 === r2)
		r16 = a0["lineIndent"]
			|| (r16 > a1)
		{
			if (!r15 === 0)
			{
				r18 = "bad indentation of a mapping entry"
				ACCU = Scope[1][1612](a0, r18)
				continue
			}
		}
		r16 = a0["lineIndent"]
		if (!r16 < a1) continue
		break
	}
	if (r13)
	{
		r17 = a0
		r18 = r8
		r19 = r9
		r20 = r10
		r21 = r11
		r23 = r3
		r24 = r4
		r25 = r5
		ACCU = Scope[1][1617](r17, r18, r19, r20, r21, null, r23, r24, r25)
	}
	if (r14)
	{
		a0["tag"] = r6
		a0[<invalid-map:68636e61] = r7
		a0["kind"] = "mapping"
		a0["result"] = r8
		ACCU = r8
	}
	return r14
}
function func_unknown_861012(a0, a1)
{
	r1 = a0["tag"]
	r2 = a0[<invalid-map:68636e61]
	r3 = []
	r5 = false
	r7 = a0["firstTabInLine"]
	if (!r7 === -1)
	{
		return false
	}
	if (!(a0[<invalid-map:68636e61] === null))
	{
		r7 = a0["anchorMap"]
		r8 = a0[<invalid-map:68636e61]
		r7[r8] = r3
		ACCU = r3
	}
	r8 = a0["input"]
	r7 = r8[<invalid-map:72616863]
	r9 = a0["position"]
	r6 = r7(r9)
	while (true)
	{
		if (r6 === 0) break
		r7 = a0["firstTabInLine"]
		if (!(r7 === -1))
		{
			a0["position"] = a0["firstTabInLine"]
			r9 = "tab characters must not be used in indentation"
			ACCU = Scope[1][1612](a0, r9)
		}
		if (!r6 === 45) break
		r8 = a0["input"]
		r7 = r8[<invalid-map:72616863]
		r9 = (a0["position"] + 1)
		r4 = r7(r9)
		if (!Scope[1][1602](r4)) break
		r5 = true
		a0["position"]++
		a0["position"] = a0["position"]
		r8 = a0
		if (Scope[1][1619](r8, true, -1))
		{
			r7 = a0["lineIndent"]
			if (r7 <= a1)
			{
				r7 = r3[<invalid-map:68737570]
				ACCU = r7(null)
				r8 = a0["input"]
				r7 = r8[<invalid-map:72616863]
				r9 = a0["position"]
				r6 = r7(r9)
				continue
			}
		}
		r0 = a0["line"]
		r8 = a0
		r9 = a1
		ACCU = Scope[1][1632](r8, r9, Scope[1][1589], false, true)
		r7 = r3[<invalid-map:68737570]
		r9 = a0["result"]
		ACCU = r7(r9)
		r8 = a0
		ACCU = Scope[1][1619](r8, true, -1)
		r8 = a0["input"]
		r7 = r8[<invalid-map:72616863]
		r9 = a0["position"]
		r6 = r7(r9)
		r7 = a0["line"]
		if (r7 === r0)
		r7 = a0["lineIndent"]
			|| (r7 > a1)
		{
			if (!r6 === 0)
			{
				r9 = "bad indentation of a sequence entry"
				ACCU = Scope[1][1612](a0, r9)
				continue
			}
		}
		r7 = a0["lineIndent"]
		if (!r7 < a1) continue
		break
	}
	ACCU = r5
	if (r5)
	{
		a0["tag"] = r1
		a0[<invalid-map:68636e61] = r2
		a0["kind"] = "sequence"
		a0["result"] = r3
		ACCU = true
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_859807(a0, a1)
{
	r2 = Scope[1][1591]
	r3 = false
	r4 = false
	r5 = a1
	r6 = 0
	r7 = false
	r11 = a0["input"]
	r10 = r11[<invalid-map:72616863]
	r12 = a0["position"]
	r9 = r10(r12)
	if (r9 === 124)
	{
		r1 = false
	}
	else
	{
		if (r9 === 62)
		{
			r1 = true
		}
		else
		{
			return false
		}
	}
	a0["kind"] = "scalar"
	a0["result"] = ""
	while (true)
	{
		if (r9 === 0) break
		r11 = a0["input"]
		r10 = r11[<invalid-map:72616863]
		a0["position"]++
		r13 = a0["position"]
		a0["position"] = a0["position"]
		r9 = r10(r13)
		if (r9 === 43)
			|| (r9 === 45)
		{
			if (Scope[1][1591] === r2)
			{
				ACCU = r9 === 43
				if (r9 === 43)
				{
					ACCU = Scope[1][1593]
				}
				else
				{
					ACCU = Scope[1][1592]
				}
				r2 = ACCU
			}
			else
			{
				r12 = "repeat of a chomping mode identifier"
				ACCU = Scope[1][1612](a0, r12)
			}
			continue
		}
		r8 = Scope[1][1606](r9)
		if (r8 >= 0)
		{
			if (r8 === 0)
			{
				r12 = "bad explicit indentation width of a block scalar; it cannot be less than one"
				ACCU = Scope[1][1612](a0, r12)
				continue
			}
			if (r4)
			{
				r12 = "repeat of an indentation width identifier"
				ACCU = Scope[1][1612](a0, r12)
				continue
			}
			r5 = ((a1 + r8) - 1)
			r4 = true
			continue
		}
		break
	}
	if (Scope[1][1601](r9))
	{
		while (true)
		{
			r11 = a0["input"]
			r10 = r11[<invalid-map:72616863]
			a0["position"]++
			r13 = a0["position"]
			a0["position"] = a0["position"]
			r9 = r10(r13)
			if (!Scope[1][1601](r9)) break
		}
		if (r9 === 35)
		{
			while (true)
			{
				r11 = a0["input"]
				r10 = r11[<invalid-map:72616863]
				a0["position"]++
				r13 = a0["position"]
				a0["position"] = a0["position"]
				r9 = r10(r13)
				if (Scope[1][1600](r9)) break
				if (r9 === 0) break
			}
		}
	}
	while (true)
	{
		if (r9 === 0) break
		ACCU = Scope[1][1618](a0)
		a0["lineIndent"] = 0
		r11 = a0["input"]
		r10 = r11[<invalid-map:72616863]
		r12 = a0["position"]
		r9 = r10(r12)
		while (true)
		{
			if (r4)
			{
				r10 = a0["lineIndent"]
				if (!r10 < r5) break
			}
			if (!r9 === 32) break
			a0["lineIndent"]++
			a0["lineIndent"] = a0["lineIndent"]
			r11 = a0["input"]
			r10 = r11[<invalid-map:72616863]
			a0["position"]++
			r13 = a0["position"]
			a0["position"] = a0["position"]
			r9 = r10(r13)
		}
		if (!(r4))
		{
			r10 = a0["lineIndent"]
			if (r10 > r5)
			{
				r5 = a0["lineIndent"]
			}
		}
		if (Scope[1][1600](r9))
		{
			r6++
			r6 = r6
			continue
		}
		r10 = a0["lineIndent"]
		if (r10 < r5)
		{
			if (r2 === Scope[1][1593])
			{
				r11 = a0["result"]
				r14 = "\n"
				ACCU = r3
				r10 = a0
				if (r3)
				{
					ACCU = (1 + r6)
				}
				else
				{
					ACCU = r6
				}
				r15 = ACCU
				r12 = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
				r10["result"] = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
				ACCU = r12
			}
			else
			{
				if (r2 === Scope[1][1591])
				{
					if (r3)
					{
						r11 = a0["result"]
						r12 = (r11 + "\n")
						a0["result"] = (r11 + "\n")
						ACCU = r12
					}
				}
			}
			break
		}
		if (r1)
		{
			if (Scope[1][1601](r9))
			{
				r7 = true
				r11 = a0["result"]
				r14 = "\n"
				ACCU = r3
				r10 = a0
				if (r3)
				{
					ACCU = (1 + r6)
				}
				else
				{
					ACCU = r6
				}
				r15 = ACCU
				r12 = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
				r10["result"] = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
				ACCU = r12
			}
			else
			{
				if (r7)
				{
					r7 = false
					r11 = a0["result"]
					r14 = "\n"
					r15 = (r6 + 1)
					r12 = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
					a0["result"] = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
					ACCU = r12
				}
				else
				{
					if (r6 === 0)
					{
						if (r3)
						{
							r11 = a0["result"]
							r12 = (r11 + "")
							a0["result"] = (r11 + "")
							ACCU = r12
						}
					}
					else
					{
						r11 = a0["result"]
						r14 = "\n"
						r12 = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r6))
						a0["result"] = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r6))
						ACCU = r12
					}
				}
			}
		}
		else
		{
			r11 = a0["result"]
			r14 = "\n"
			ACCU = r3
			r10 = a0
			if (r3)
			{
				ACCU = (1 + r6)
			}
			else
			{
				ACCU = r6
			}
			r15 = ACCU
			r12 = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
			r10["result"] = (r11 + Scope[1][1582][<invalid-map:65706572](r14, r15))
			ACCU = r12
		}
		r3 = true
		r4 = true
		r6 = 0
		r0 = a0["position"]
		while (true)
		{
			if (Scope[1][1600](r9)) break
			if (r9 === 0) break
			r11 = a0["input"]
			r10 = r11[<invalid-map:72616863]
			a0["position"]++
			r13 = a0["position"]
			a0["position"] = a0["position"]
			r9 = r10(r13)
		}
		r13 = a0["position"]
		r11 = a0
		r12 = r0
		ACCU = Scope[1][1615](r11, r12, r13, false)
	}
	return true
}
