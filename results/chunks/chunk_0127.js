function func_unknown_858718(a0, a1)
{
	r0 = true
	r4 = a0["tag"]
	r6 = a0[<invalid-map:68636e61]
	r12 = Object[<invalid-map:61657263](null)
	r18 = a0["input"]
	r17 = r18[<invalid-map:72616863]
	r19 = a0["position"]
	r16 = r17(r19)
	if (r16 === 91)
	{
		r8 = 93
		r11 = false
		r5 = []
	}
	else
	{
		if (r16 === 123)
		{
			r8 = 125
			r11 = true
			r5 = {}
		}
		else
		{
			return false
		}
	}
	if (!(a0[<invalid-map:68636e61] === null))
	{
		r17 = a0["anchorMap"]
		r18 = a0[<invalid-map:68636e61]
		r17[r18] = r5
		ACCU = r5
	}
	r18 = a0["input"]
	r17 = r18[<invalid-map:72616863]
	a0["position"]++
	r20 = a0["position"]
	a0["position"] = a0["position"]
	r16 = r17(r20)
	while (true)
	{
		if (r16 === 0) break
		r18 = a0
		r20 = a1
		ACCU = Scope[1][1619](r18, true, r20)
		r18 = a0["input"]
		r17 = r18[<invalid-map:72616863]
		r19 = a0["position"]
		r16 = r17(r19)
		if (r16 === r8)
		{
			a0["position"]++
			a0["position"] = a0["position"]
			a0["tag"] = r4
			a0[<invalid-map:68636e61] = r6
			ACCU = r11
			r17 = a0
			if (r11)
			{
				ACCU = "mapping"
			}
			else
			{
				ACCU = "sequence"
			}
			r17["kind"] = ACCU
			a0["result"] = r5
			return true
		}
		if (r0)
		{
			if (r16 === 44)
			{
				r19 = "expected the node content, but found ','"
				ACCU = Scope[1][1612](a0, r19)
			}
		}
		else
		{
			r19 = "missed comma between flow collection entries"
			ACCU = Scope[1][1612](a0, r19)
		}
		r15 = null
		r13 = null
		r14 = null
		r10 = false
		r9 = false
		if (r16 === 63)
		{
			r18 = a0["input"]
			r17 = r18[<invalid-map:72616863]
			r19 = (a0["position"] + 1)
			r7 = r17(r19)
			if (Scope[1][1602](r7))
			{
				r10 = true
				r9 = true
				a0["position"]++
				a0["position"] = a0["position"]
				r18 = a0
				r20 = a1
				ACCU = Scope[1][1619](r18, true, r20)
			}
		}
		r1 = a0["line"]
		r2 = a0["lineStart"]
		r3 = a0["position"]
		r18 = a0
		r19 = a1
		ACCU = Scope[1][1632](r18, r19, Scope[1][1587], false, true)
		r14 = a0["tag"]
		r13 = a0["result"]
		r18 = a0
		r20 = a1
		ACCU = Scope[1][1619](r18, true, r20)
		r18 = a0["input"]
		r17 = r18[<invalid-map:72616863]
		r19 = a0["position"]
		r16 = r17(r19)
		ACCU = r10
		if (!r10)
		{
			r17 = a0["line"]
			ACCU = r17 === r1
		}
		if (ACCU)
		{
			if (r16 === 58)
			{
				r9 = true
				r18 = a0["input"]
				r17 = r18[<invalid-map:72616863]
				a0["position"]++
				r20 = a0["position"]
				a0["position"] = a0["position"]
				r16 = r17(r20)
				r18 = a0
				r20 = a1
				ACCU = Scope[1][1619](r18, true, r20)
				r18 = a0
				r19 = a1
				ACCU = Scope[1][1632](r18, r19, Scope[1][1587], false, true)
				r15 = a0["result"]
			}
		}
		if (r11)
		{
			r18 = a0
			r19 = r5
			r20 = r12
			r21 = r14
			r22 = r13
			r23 = r15
			r24 = r1
			r25 = r2
			r26 = r3
			ACCU = Scope[1][1617](r18, r19, r20, r21, r22, r23, r24, r25, r26)
		}
		else
		{
			if (r9)
			{
				r17 = r5[<invalid-map:68737570]
				r20 = a0
				r22 = r12
				r23 = r14
				r24 = r13
				r25 = r15
				r26 = r1
				r27 = r2
				r28 = r3
				r19 = Scope[1][1617](r20, null, r22, r23, r24, r25, r26, r27, r28)
				ACCU = r17(r19)
			}
			else
			{
				r17 = r5[<invalid-map:68737570]
				ACCU = r17(r13)
			}
		}
		r18 = a0
		r20 = a1
		ACCU = Scope[1][1619](r18, true, r20)
		r18 = a0["input"]
		r17 = r18[<invalid-map:72616863]
		r19 = a0["position"]
		r16 = r17(r19)
		if (r16 === 44)
		{
			r0 = true
			r18 = a0["input"]
			r17 = r18[<invalid-map:72616863]
			a0["position"]++
			r20 = a0["position"]
			a0["position"] = a0["position"]
			r16 = r17(r20)
			continue
		}
		r0 = false
	}
	r19 = "unexpected end of the stream within a flow collection"
	ACCU = Scope[1][1612](a0, r19)
	return undefined
}
function func_unknown_857865(a0, a1)
{
	r7 = a0["input"]
	r6 = r7[<invalid-map:72616863]
	r8 = a0["position"]
	r5 = r6(r8)
	if (!r5 === 34)
	{
		return false
	}
	a0["kind"] = "scalar"
	a0["result"] = ""
	a0["position"]++
	a0["position"] = a0["position"]
	r1 = a0["position"]
	r0 = a0["position"]
	while (true)
	{
		r7 = a0["input"]
		r6 = r7[<invalid-map:72616863]
		r8 = a0["position"]
		r5 = r6(r8)
		if (r5 === 0) break
		if (r5 === 34)
		{
			r9 = a0["position"]
			r7 = a0
			r8 = r0
			ACCU = Scope[1][1615](r7, r8, r9, true)
			a0["position"]++
			a0["position"] = a0["position"]
			return true
		}
		if (r5 === 92)
		{
			r9 = a0["position"]
			r7 = a0
			r8 = r0
			ACCU = Scope[1][1615](r7, r8, r9, true)
			r7 = a0["input"]
			r6 = r7[<invalid-map:72616863]
			a0["position"]++
			r9 = a0["position"]
			a0["position"] = a0["position"]
			r5 = r6(r9)
			if (Scope[1][1600](r5))
			{
				r7 = a0
				r9 = a1
				ACCU = Scope[1][1619](r7, false, r9)
			}
			else
			{
				if (r5 < 256)
					&& (Scope[1][1608][r5])
				{
					r7 = a0["result"]
					a0["result"] = (r7 + Scope[1][1609][r5])
					a0["position"]++
					a0["position"] = a0["position"]
				}
				else
				{
					r4 = Scope[1][1605](r5)
					if (r4 > 0)
					{
						r2 = r4
						r3 = 0
						while (true)
						{
							if (!r2 > 0) break
							r7 = a0["input"]
							r6 = r7[<invalid-map:72616863]
							a0["position"]++
							r9 = a0["position"]
							a0["position"] = a0["position"]
							r5 = r6(r9)
							r4 = Scope[1][1604](r5)
							if (r4 >= 0)
							{
								r6 = (r3 << 4)
								r3 = (r6 + r4)
								continue
							}
							r8 = "expected hexadecimal character"
							ACCU = Scope[1][1612](a0, r8)
							r2--
							r2 = r2
						}
						r7 = a0["result"]
						a0["result"] = (r7 + Scope[1][1607](r3))
						a0["position"]++
						a0["position"] = a0["position"]
					}
					else
					{
						r8 = "unknown escape sequence"
						ACCU = Scope[1][1612](a0, r8)
					}
				}
			}
			r1 = a0["position"]
			r0 = a0["position"]
			continue
		}
		if (Scope[1][1600](r5))
		{
			r7 = a0
			r8 = r0
			r9 = r1
			ACCU = Scope[1][1615](r7, r8, r9, true)
			r9 = a0
			r11 = a1
			r8 = Scope[1][1619](r9, false, r11)
			ACCU = Scope[1][1621](a0, r8)
			r1 = a0["position"]
			r0 = a0["position"]
			continue
		}
		r6 = a0["position"]
		if (r6 === a0["lineStart"])
		{
			if (Scope[1][1620](a0))
			{
				r8 = "unexpected end of the document within a double quoted scalar"
				ACCU = Scope[1][1612](a0, r8)
				continue
			}
		}
		a0["position"]++
		a0["position"] = a0["position"]
		r1 = a0["position"]
	}
	r8 = "unexpected end of the stream within a double quoted scalar"
	ACCU = Scope[1][1612](a0, r8)
	return undefined
}
function func_unknown_857302(a0, a1)
{
	r4 = a0["input"]
	r3 = r4[<invalid-map:72616863]
	r5 = a0["position"]
	r0 = r3(r5)
	if (!r0 === 39)
	{
		return false
	}
	a0["kind"] = "scalar"
	a0["result"] = ""
	a0["position"]++
	a0["position"] = a0["position"]
	r2 = a0["position"]
	r1 = a0["position"]
	while (true)
	{
		r4 = a0["input"]
		r3 = r4[<invalid-map:72616863]
		r5 = a0["position"]
		r0 = r3(r5)
		if (r0 === 0) break
		if (r0 === 39)
		{
			r6 = a0["position"]
			r4 = a0
			r5 = r1
			ACCU = Scope[1][1615](r4, r5, r6, true)
			r4 = a0["input"]
			r3 = r4[<invalid-map:72616863]
			a0["position"]++
			r6 = a0["position"]
			a0["position"] = a0["position"]
			r0 = r3(r6)
			if (r0 === 39)
			{
				r1 = a0["position"]
				a0["position"]++
				a0["position"] = a0["position"]
				r2 = a0["position"]
			}
			else
			{
				return true
			}
			continue
		}
		if (Scope[1][1600](r0))
		{
			r4 = a0
			r5 = r1
			r6 = r2
			ACCU = Scope[1][1615](r4, r5, r6, true)
			r6 = a0
			r8 = a1
			r5 = Scope[1][1619](r6, false, r8)
			ACCU = Scope[1][1621](a0, r5)
			r2 = a0["position"]
			r1 = a0["position"]
			continue
		}
		r3 = a0["position"]
		if (r3 === a0["lineStart"])
		{
			if (Scope[1][1620](a0))
			{
				r5 = "unexpected end of the document within a single quoted scalar"
				ACCU = Scope[1][1612](a0, r5)
				continue
			}
		}
		a0["position"]++
		a0["position"] = a0["position"]
		r2 = a0["position"]
	}
	r5 = "unexpected end of the stream within a single quoted scalar"
	ACCU = Scope[1][1612](a0, r5)
	return undefined
}
function func_unknown_856411(a0, a1, a2)
{
	r8 = a0["kind"]
	r9 = a0["result"]
	r12 = a0["input"]
	r11 = r12[<invalid-map:72616863]
	r13 = a0["position"]
	r10 = r11(r13)
	if (Scope[1][1602](r10))
		|| (Scope[1][1603](r10))
		|| (r10 === 35)
		|| (r10 === 38)
		|| (r10 === 42)
		|| (r10 === 33)
		|| (r10 === 124)
		|| (r10 === 62)
		|| (r10 === 39)
		|| (r10 === 34)
		|| (r10 === 37)
		|| (r10 === 64)
		|| (r10 === 96)
		|| (r10 === 63)
		|| (r10 === 45)
	r12 = a0["input"]
	r11 = r12[<invalid-map:72616863]
	r13 = (a0["position"] + 1)
	r1 = r11(r13)
		&& (Scope[1][1602](r1))
		|| (a2)
		&& (Scope[1][1603](r1))
	{
		return false
	}
	a0["kind"] = "scalar"
	a0["result"] = ""
	r3 = a0["position"]
	r2 = a0["position"]
	r4 = false
	while (true)
	{
		if (r10 === 0) break
		if (r10 === 58)
		{
			r12 = a0["input"]
			r11 = r12[<invalid-map:72616863]
			r13 = (a0["position"] + 1)
			r1 = r11(r13)
			if (!Scope[1][1602](r1))
				&& (a2)
				&& (Scope[1][1603](r1))
			{
				break
			}
		}
		else
		{
			if (r10 === 35)
			{
				r12 = a0["input"]
				r11 = r12[<invalid-map:72616863]
				r13 = (a0["position"] - 1)
				r0 = r11(r13)
				if (Scope[1][1602](r0))
				{
					break
				}
			}
			else
			{
				r11 = a0["position"]
				if (!r11 === a0["lineStart"])
					|| (!Scope[1][1620](a0))
					&& (a2)
					&& (Scope[1][1603](r10))
				{
					break
				}
				if (Scope[1][1600](r10))
				{
					r5 = a0["line"]
					r6 = a0["lineStart"]
					r7 = a0["lineIndent"]
					r12 = a0
					ACCU = Scope[1][1619](r12, false, -1)
					r11 = a0["lineIndent"]
					if (r11 >= a1)
					{
						r4 = true
						r12 = a0["input"]
						r11 = r12[<invalid-map:72616863]
						r13 = a0["position"]
						r10 = r11(r13)
						continue
					}
					a0["position"] = r3
					a0["line"] = r5
					a0["lineStart"] = r6
					a0["lineIndent"] = r7
					break
				}
			}
		}
		if (r4)
		{
			r12 = a0
			r13 = r2
			r14 = r3
			ACCU = Scope[1][1615](r12, r13, r14, false)
			r13 = a0["line"]
			r13 = (r13 - r5)
			ACCU = Scope[1][1621](a0, r13)
			r3 = a0["position"]
			r2 = a0["position"]
			r4 = false
		}
		if (!Scope[1][1601](r10))
		{
			r3 = (a0["position"] + 1)
		}
		r12 = a0["input"]
		r11 = r12[<invalid-map:72616863]
		a0["position"]++
		r14 = a0["position"]
		a0["position"] = a0["position"]
		r10 = r11(r14)
	}
	r12 = a0
	r13 = r2
	r14 = r3
	ACCU = Scope[1][1615](r12, r13, r14, false)
	ACCU = a0["result"]
	if (a0["result"])
	{
		ACCU = true
	}
	else
	{
		a0["kind"] = r8
		a0["result"] = r9
		ACCU = false
	}
	return ACCU
}
function func_unknown_856338(a0, a1)
{
	if (a1 === 1)
	{
		r1 = a0["result"]
		r2 = (r1 + "")
		a0["result"] = (r1 + "")
		ACCU = r2
	}
	else
	{
		if (a1 > 1)
		{
			r1 = a0["result"]
			r4 = "\n"
			r5 = (a1 - 1)
			r2 = (r1 + Scope[1][1582][<invalid-map:65706572](r4, r5))
			a0["result"] = (r1 + Scope[1][1582][<invalid-map:65706572](r4, r5))
			ACCU = r2
		}
	}
	return undefined
}
function func_unknown_856149(a0)
{
	r0 = a0["position"]
	r3 = a0["input"]
	r2 = r3[<invalid-map:72616863]
	r1 = r2(r0)
	ACCU = r1 === 45
	if (!r1 === 45)
	{
		ACCU = r1 === 46
	}
	if (ACCU)
	{
		r4 = a0["input"]
		r3 = r4[<invalid-map:72616863]
		r5 = (r0 + 1)
		ACCU = r1 === r3(r5)
		if (r1 === r3(r5))
		{
			r4 = a0["input"]
			r3 = r4[<invalid-map:72616863]
			r5 = (r0 + 2)
			if (r1 === r3(r5))
			{
				r0 = (r0 + 3)
				r3 = a0["input"]
				r2 = r3[<invalid-map:72616863]
				r1 = r2(r0)
				if (!r1 === 0)
				{
					ACCU = Scope[1][1602](r1)
				}
			}
		}
	}
	//ToBoolean
	return ACCU
}
function func_unknown_855680(a0, a1, a2)
{
	r0 = 0
	r3 = a0["input"]
	r2 = r3[<invalid-map:72616863]
	r4 = a0["position"]
	r1 = r2(r4)
	while (true)
	{
		if (r1 === 0) break
		while (true)
		{
			if (!Scope[1][1601](r1)) break
			if (r1 === 9)
			{
				r2 = a0["firstTabInLine"]
				if (r2 === -1)
				{
					r3 = a0["position"]
					a0["firstTabInLine"] = a0["position"]
					ACCU = r3
				}
			}
			r3 = a0["input"]
			r2 = r3[<invalid-map:72616863]
			a0["position"]++
			r5 = a0["position"]
			a0["position"] = a0["position"]
			r1 = r2(r5)
		}
		if (a1)
		{
			if (r1 === 35)
			{
				while (true)
				{
					r3 = a0["input"]
					r2 = r3[<invalid-map:72616863]
					a0["position"]++
					r5 = a0["position"]
					a0["position"] = a0["position"]
					r1 = r2(r5)
					if (r1 === 10) break
					if (r1 === 13) break
					if (r1 === 0) break
				}
			}
		}
		if (Scope[1][1600](r1))
		{
			ACCU = Scope[1][1618](a0)
			r3 = a0["input"]
			r2 = r3[<invalid-map:72616863]
			r4 = a0["position"]
			r1 = r2(r4)
			r0++
			r0 = r0
			a0["lineIndent"] = 0
			while (true)
			{
				if (!r1 === 32) continue
				a0["lineIndent"]++
				a0["lineIndent"] = a0["lineIndent"]
				r3 = a0["input"]
				r2 = r3[<invalid-map:72616863]
				a0["position"]++
				r5 = a0["position"]
				a0["position"] = a0["position"]
				r1 = r2(r5)
			}
			continue
		}
		break
	}
	if (!(a2 === -1))
	{
		if (!(r0 === 0))
		{
			r2 = a0["lineIndent"]
			if (r2 < a2)
			{
				r4 = "deficient indentation"
				ACCU = Scope[1][1613](a0, r4)
			}
		}
	}
	return r0
}
function func_unknown_855448(a0)
{
	r2 = a0["input"]
	r1 = r2[<invalid-map:72616863]
	r3 = a0["position"]
	r0 = r1(r3)
	if (r0 === 10)
	{
		r2 = Number(a0["position"])
		Number(a0["position"])++
		r3 = Number(a0["position"])
		a0["position"] = Number(a0["position"])
		ACCU = r2
	}
	else
	{
		if (r0 === 13)
		{
			a0["position"]++
			a0["position"] = a0["position"]
			r2 = a0["input"]
			r1 = r2[<invalid-map:72616863]
			r3 = a0["position"]
			r1 = r1(r3)
			if (r1 === 10)
			{
				r2 = Number(a0["position"])
				Number(a0["position"])++
				r3 = Number(a0["position"])
				a0["position"] = Number(a0["position"])
				ACCU = r2
			}
		}
		else
		{
			r3 = "a line break is expected"
			ACCU = Scope[1][1612](a0, r3)
		}
	}
	a0["line"] = (a0["line"] + 1)
	a0["lineStart"] = a0["position"]
	a0["firstTabInLine"] = -1
	return undefined
}
function func_unknown_854703(a0, a1, a2, a3, a4, a5, a6, a7, a8)
{
	if (Array[<invalid-map:72417369](a4))
	{
		a4 = Array["prototype"][<invalid-map:63696c73][<invalid-map:6c6c6163](a4)
		r0 = 0
		r1 = a4["length"]
		while (true)
		{
			if (!r0 < r1) break
			r4 = a4[r0]
			if (Array[<invalid-map:72417369](r4))
			{
				r4 = "nested arrays are not supported inside keys"
				ACCU = Scope[1][1612](a0, r4)
			}
			if (!typeof(a4) == "object") continue
			r3 = a4[r0]
			r2 = Scope[1][1599](r3)
			if (!r2 === "[object Object]") continue
			r4 = "[object Object]"
			a4[r0] = "[object Object]"
			ACCU = r4
			r0 = (r0 + 1)
		}
	}
	if (typeof(a4) == "object")
	{
		r2 = Scope[1][1599](a4)
		if (r2 === "[object Object]")
		{
			a4 = "[object Object]"
		}
	}
	a4 = String(a4)
	if (a1 === null)
	{
		a1 = {}
	}
	if (a3 === "tag:yaml.org,2002:merge")
	{
		if (Array[<invalid-map:72417369](a5))
		{
			r0 = 0
			r1 = a5["length"]
			while (true)
			{
				if (!r0 < r1) break
				r5 = a5[r0]
				r3 = a0
				r4 = a1
				r6 = a2
				ACCU = Scope[1][1616](r3, r4, r5, r6)
				r0 = (r0 + 1)
			}
		}
		else
		{
			r3 = a0
			r4 = a1
			r5 = a5
			r6 = a2
			ACCU = Scope[1][1616](r3, r4, r5, r6)
		}
	}
	else
	{
		if (!(a0["json"]))
		{
			if (!(Scope[1][1586][<invalid-map:6c6c6163](a2, a4)))
			{
				if (Scope[1][1586][<invalid-map:6c6c6163](a1, a4))
				{
					ACCU = a6
					r2 = a0
					if (!a6)
					{
						ACCU = a0["line"]
					}
					r2["line"] = ACCU
					ACCU = a7
					r2 = a0
					if (!a7)
					{
						ACCU = a0["lineStart"]
					}
					r2["lineStart"] = ACCU
					ACCU = a8
					r2 = a0
					if (!a8)
					{
						ACCU = a0["position"]
					}
					r2["position"] = ACCU
					r4 = "duplicated mapping key"
					ACCU = Scope[1][1612](a0, r4)
				}
			}
		}
		if (a4 === "__proto__")
		{
			{"configurable": <true, "enumerable": <true, "writable": <true, "value": <uninitialized_value}["value"] = a5
			r4 = a1
			r5 = a4
			ACCU = Object["defineProperty"](r4, r5, {"configurable": <true, "enumerable": <true, "writable": <true, "value": <uninitialized_value})
		}
		else
		{
			a1[a4] = a5
			ACCU = a5
		}
		delete a2[a4]
	}
	return a1
}
function func_unknown_854494(a0, a1, a2, a3)
{
	if (!Scope[1][1582]["isObject"](a2))
	{
		r6 = "cannot merge mappings; the provided source object is unacceptable"
		ACCU = Scope[1][1612](a0, r6)
	}
	r0 = Object["keys"](a2)
	r2 = 0
	r3 = r0["length"]
	while (true)
	{
		if (!r2 < r3) break
		r1 = r0[r2]
		if (Scope[1][1586][<invalid-map:6c6c6163](a1, r1)) continue
		a1[r1] = a2[r1]
		a3[r1] = true
		ACCU = true
		r2 = (r2 + 1)
	}
	return undefined
}
function func_unknown_854234(a0, a1, a2, a3)
{
	if (a1 < a2)
	{
		r5 = a0["input"]
		r4 = r5[<invalid-map:63696c73]
		r3 = r4(a1, a2)
		if (a3)
		{
			r0 = 0
			r1 = r3["length"]
			while (true)
			{
				if (!r0 < r1) break
				r4 = r3[<invalid-map:72616863]
				r2 = r4(r0)
				if (r2 === 9) continue
				ACCU = 32 <= r2
				if (32 <= r2)
				{
					ACCU = r2 <= 1114111
				}
				if (ACCU) continue
				r6 = "expected valid JSON character"
				ACCU = Scope[1][1612](a0, r6)
				r0 = (r0 + 1)
			}
		}
		else
		{
			if (Scope[1][1594][<invalid-map:74736574](r3))
			{
				r6 = "the stream contains non-printable characters"
				ACCU = Scope[1][1612](a0, r6)
			}
		}
		r5 = a0["result"]
		a0["result"] = (r5 + r3)
	}
	return undefined
}
function func_unknown_853272(a0, a1)
{
	if (a0["onWarning"])
	{
		r1 = a0["onWarning"]
		r0 = r1[<invalid-map:6c6c6163]
		r3 = Scope[1][1611](a0, a1)
		ACCU = r0(null, r3)
	}
	return undefined
}
function func_unknown_853241(a0, a1)
{
	throw Scope[1][1611](a0, a1)
}
function func_unknown_853076(a0, a1)
{
	{"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value}["name"] = a0["filename"]
	r3 = a0["input"]
	r2 = r3[<invalid-map:63696c73]
	{"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value}["buffer"] = r2(0, -1)
	{"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value}["position"] = a0["position"]
	{"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value}["line"] = a0["line"]
	r2 = a0["position"]
	{"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value}["column"] = (r2 - a0["lineStart"])
	{"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value}["snippet"] = Scope[1][1584]({"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value})
	ACCU = Scope[1][1583]
	r2 = a1
	return new Scope[1][1583](r2, {"name": <uninitialized_value, "buffer": <uninitialized_value, "position": <uninitialized_value, "line": <uninitialized_value, "column": <uninitialized_value})
}
function func_unknown_852666(a0, a1)
{
	this["input"] = a0
	ACCU = a1["filename"]
	r0 = this
	if (!a1["filename"])
	{
		ACCU = null
	}
	r0["filename"] = ACCU
	ACCU = a1["schema"]
	r0 = this
	if (!a1["schema"])
	{
		ACCU = Scope[1][1585]
	}
	r0["schema"] = ACCU
	ACCU = a1["onWarning"]
	r0 = this
	if (!a1["onWarning"])
	{
		ACCU = null
	}
	r0["onWarning"] = ACCU
	ACCU = a1["legacy"]
	r0 = this
	if (!a1["legacy"])
	{
		ACCU = false
	}
	r0["legacy"] = ACCU
	ACCU = a1["json"]
	r0 = this
	if (!a1["json"])
	{
		ACCU = false
	}
	r0["json"] = ACCU
	ACCU = a1["listener"]
	r0 = this
	if (!a1["listener"])
	{
		ACCU = null
	}
	r0["listener"] = ACCU
	r1 = this["schema"]
	this["implicitTypes"] = r1["compiledImplicit"]
	r1 = this["schema"]
	this["typeMap"] = r1["compiledTypeMap"]
	this["length"] = a0["length"]
	this["position"] = 0
	this["line"] = 0
	this["lineStart"] = 0
	this["lineIndent"] = 0
	this["firstTabInLine"] = -1
	this["documents"] = []
	return undefined
}
function func_unknown_852453(a0)
{
	ACCU = a0 <= 65535
	if (a0 <= 65535)
	{
		ACCU = String[<invalid-map:6d6f7266](a0)
	}
	else
	{
		r2 = (((a0 - 65536) >> 10) + 55296)
		r3 = (((a0 - 65536) & 1023) + 56320)
		ACCU = String[<invalid-map:6d6f7266](r2, r3)
	}
	return ACCU
}
function func_unknown_852206(a0)
{
	ACCU = a0 === 48
	if (a0 === 48)
	{
		ACCU = "\x00"
	}
	else
	{
		ACCU = a0 === 97
		if (a0 === 97)
		{
			ACCU = "\x07"
		}
		else
		{
			if (a0 === 98)
			{
				ACCU = "\x08"
			}
			else
			{
				if (a0 === 116)
					|| (a0 === 9)
				{
					ACCU = "\x09"
				}
				else
				{
					if (a0 === 110)
					{
						ACCU = "\n"
					}
					else
					{
						if (a0 === 118)
						{
							ACCU = "\x0b"
						}
						else
						{
							if (a0 === 102)
							{
								ACCU = "\x0c"
							}
							else
							{
								if (a0 === 114)
								{
									ACCU = "\r"
								}
								else
								{
									if (a0 === 101)
									{
										ACCU = "\x1b"
									}
									else
									{
										if (a0 === 32)
										{
											ACCU = ""
										}
										else
										{
											if (a0 === 34)
											{
												ACCU = "\""
											}
											else
											{
												if (a0 === 47)
												{
													ACCU = "/"
												}
												else
												{
													if (a0 === 92)
													{
														ACCU = "\\"
													}
													else
													{
														if (a0 === 78)
														{
															ACCU = "\x85"
														}
														else
														{
															if (a0 === 95)
															{
																ACCU = "\xa0"
															}
															else
															{
																if (a0 === 76)
																{
																	ACCU = "\x2028"
																}
																else
																{
																	if (a0 === 80)
																	{
																		ACCU = "\x2029"
																	}
																	else
																	{
																		ACCU = ""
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
function func_unknown_852163(a0)
{
	if (48 <= a0)
	ACCU = a0 <= 57
		&& (a0 <= 57)
	{
		ACCU = (a0 - 48)
	}
	else
	{
		ACCU = -1
	}
	return ACCU
}
function func_unknown_852110(a0)
{
	ACCU = a0 === 120
	if (a0 === 120)
	{
		ACCU = 2
	}
	else
	{
		ACCU = a0 === 117
		if (a0 === 117)
		{
			ACCU = 4
		}
		else
		{
			if (a0 === 85)
			{
				ACCU = 8
			}
			else
			{
				ACCU = 0
			}
		}
	}
	return ACCU
}
function func_unknown_852030(a0)
{
	if (48 <= a0)
	ACCU = a0 <= 57
		&& (a0 <= 57)
	{
		ACCU = (a0 - 48)
	}
	else
	{
		r0 = (a0 | 32)
		if (97 <= r0)
		ACCU = r0 <= 102
			&& (r0 <= 102)
		{
			ACCU = ((r0 - 97) + 10)
		}
		else
		{
			ACCU = -1
		}
	}
	return ACCU
}
function func_unknown_851967(a0)
{
	ACCU = a0 === 44
	if (!a0 === 44)
	{
		ACCU = a0 === 91
		if (!a0 === 91)
		{
			if (!a0 === 93)
			{
				if (!a0 === 123)
				{
					ACCU = a0 === 125
				}
			}
		}
	}
	return ACCU
}
function func_unknown_851915(a0)
{
	ACCU = a0 === 9
	if (!a0 === 9)
	{
		ACCU = a0 === 32
		if (!a0 === 32)
		{
			if (!a0 === 10)
			{
				ACCU = a0 === 13
			}
		}
	}
	return ACCU
}
function func_unknown_851879(a0)
{
	ACCU = a0 === 9
	if (!a0 === 9)
	{
		ACCU = a0 === 32
	}
	return ACCU
}
function func_unknown_851842(a0)
{
	ACCU = a0 === 10
	if (!a0 === 10)
	{
		ACCU = a0 === 13
	}
	return ACCU
}
function func_unknown_851786(a0)
{
	return Object["prototype"]["toString"][<invalid-map:6c6c6163](a0)
}
function func_unknown_851228(a0)
{
	if (!a0 == null)
	{
		ACCU = a0
	}
	else
	{
	}
	return {}
}
function func_unknown_851124(a0)
{
	if (a0 == null)
	{
		return true
	}
	r1 = a0
	if (!r1 == undefined)
	{
		r2 = Generator(ToObject(r1))
		r6 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r2.next().value == undefined) continue
			r0 = r2.next().value
			if (!Scope[1][1581][<invalid-map:6c6c6163](r1, r0)) continue
			//GetEnumeratedKeyedProperty
			if (r0 == null) continue
			return false
			ACCU = GeneratorStep(r6)
		}
	}
	return true
}
function func_unknown_850843(a0)
{
	if (a0 == null)
	{
		return []
	}
	r5 = a0
	r7 = a0["length"]
	ACCU = Array
	r4 = new Array(r7)
	r0 = 0
	r1 = a0["length"]
	while (true)
	{
		if (!r0 < r1) break
		r2 = r5[r0]
		r3 = Object["keys"](r2)
		[0, 0][0] = r3[0]
		[0, 0][1] = r2[r3[0]]
		r4[r0] = [0, 0]
		r0 = (r0 + 1)
	}
	return r4
}
function func_unknown_850626(a0)
{
	if (a0 == null)
	{
		return true
	}
	r5 = a0
	r7 = a0["length"]
	ACCU = Array
	r4 = new Array(r7)
	r0 = 0
	r1 = a0["length"]
	while (true)
	{
		if (!r0 < r1) break
		r2 = r5[r0]
		r6 = Scope[1][1580][<invalid-map:6c6c6163](r2)
		if (!r6 === "[object Object]")
		r3 = Object["keys"](r2)
		r6 = r3["length"]
			|| (!r6 === 1)
		{
			return false
		}
		[0, 0][0] = r3[0]
		[0, 0][1] = r2[r3[0]]
		r4[r0] = [0, 0]
		r0 = (r0 + 1)
	}
	return true
}
function func_unknown_850473(a0)
{
	ACCU = a0
	if (!a0 == null)
	{
		ACCU = a0
	}
	else
	{
		ACCU = []
	}
	return ACCU
}
function func_unknown_850209(a0)
{
	if (a0 == null)
	{
		return true
	}
	r0 = []
	r6 = a0
	r1 = 0
	r2 = a0["length"]
	while (true)
	{
		if (!r1 < r2) break
		r3 = r6[r1]
		r5 = false
		r7 = Scope[1][1579][<invalid-map:6c6c6163](r3)
		if (!r7 === "[object Object]")
		{
			return false
		}
		if (!r3 == undefined)
		{
			r7 = Generator(ToObject(r3))
			r11 = 0
			while (true)
			{
				//JumpIfForInDone
				if (r7.next().value == undefined) continue
				r4 = r7.next().value
				if (!Scope[1][1578][<invalid-map:6c6c6163](r3, r4)) continue
				if (!r5)
				{
					r5 = true
					continue
				}
				return false
				ACCU = GeneratorStep(r11)
			}
		}
		if (!r5)
		{
			return false
		}
		r7 = r0[<invalid-map:65646e69]
		r7 = r7(r4)
		if (r7 === -1)
		{
			r7 = r0[<invalid-map:68737570]
			ACCU = r7(r4)
			continue
		}
		return false
		r1 = (r1 + 1)
	}
	return true
}
function func_unknown_849951(a0)
{
	r0 = Object["prototype"]["toString"][<invalid-map:6c6c6163](a0)
	return r0 === "[object Uint8Array]"
}
function func_unknown_849611(a0)
{
	r0 = ""
	r1 = 0
	r4 = a0["length"]
	r2 = 0
	while (true)
	{
		if (!r2 < r4) break
		r6 = (r2 % 3)
		if (r6 === 0)
		{
			if (r2)
			{
				r6 = r0
				r0 = (r0 + r5[((r1 >> 18) & 63)])
				r6 = r0
				r0 = (r0 + r5[((r1 >> 12) & 63)])
				r6 = r0
				r0 = (r0 + r5[((r1 >> 6) & 63)])
				r6 = r0
				r0 = (r0 + r5[(r1 & 63)])
			}
		}
		r6 = (r1 << 8)
		r1 = (r6 + a0[r2])
		r2++
		r2 = r2
	}
	r3 = (r4 % 3)
	if (r3 === 0)
	{
		r6 = r0
		r0 = (r0 + Scope[1][1577][((r1 >> 18) & 63)])
		r6 = r0
		r0 = (r0 + Scope[1][1577][((r1 >> 12) & 63)])
		r6 = r0
		r0 = (r0 + Scope[1][1577][((r1 >> 6) & 63)])
		r6 = r0
		r0 = (r0 + Scope[1][1577][(r1 & 63)])
	}
	else
	{
		if (r3 === 2)
		{
			r6 = r0
			r0 = (r0 + Scope[1][1577][((r1 >> 10) & 63)])
			r6 = r0
			r0 = (r0 + Scope[1][1577][((r1 >> 4) & 63)])
			r6 = r0
			r0 = (r0 + Scope[1][1577][((r1 << 2) & 63)])
			r6 = r0
			r0 = (r0 + Scope[1][1577][64])
		}
		else
		{
			if (r3 === 1)
			{
				r6 = r0
				r0 = (r0 + Scope[1][1577][((r1 >> 2) & 63)])
				r6 = r0
				r0 = (r0 + Scope[1][1577][((r1 << 4) & 63)])
				r6 = r0
				r0 = (r0 + Scope[1][1577][64])
				r6 = r0
				r0 = (r0 + Scope[1][1577][64])
			}
		}
	}
	return r0
}
function func_unknown_849268(a0)
{
	r7 = a0[<invalid-map:6c706572]
	r9 = /[\r\n=]/g
	r10 = ""
	r2 = r7(r9, r10)
	r3 = r2["length"]
	r4 = Scope[1][1577]
	r5 = 0
	r6 = []
	r0 = 0
	while (true)
	{
		if (!r0 < r3) break
		r7 = (r0 % 4)
		if (r7 === 0)
		{
			if (r0)
			{
				r7 = r6[<invalid-map:68737570]
				r9 = ((r5 >> 16) & 255)
				ACCU = r7(r9)
				r7 = r6[<invalid-map:68737570]
				r9 = ((r5 >> 8) & 255)
				ACCU = r7(r9)
				r7 = r6[<invalid-map:68737570]
				r9 = (r5 & 255)
				ACCU = r7(r9)
			}
		}
		r7 = (r5 << 6)
		r8 = r4[<invalid-map:65646e69]
		r10 = r2[<invalid-map:72616863]
		r10 = r10(r0)
		r5 = (r7 | r8(r10))
		r0++
		r0 = r0
	}
	r1 = ((r3 % 4) * 6)
	if (r1 === 0)
	{
		r7 = r6[<invalid-map:68737570]
		r9 = ((r5 >> 16) & 255)
		ACCU = r7(r9)
		r7 = r6[<invalid-map:68737570]
		r9 = ((r5 >> 8) & 255)
		ACCU = r7(r9)
		r7 = r6[<invalid-map:68737570]
		r9 = (r5 & 255)
		ACCU = r7(r9)
	}
	else
	{
		if (r1 === 18)
		{
			r7 = r6[<invalid-map:68737570]
			r9 = ((r5 >> 10) & 255)
			ACCU = r7(r9)
			r7 = r6[<invalid-map:68737570]
			r9 = ((r5 >> 2) & 255)
			ACCU = r7(r9)
		}
		else
		{
			if (r1 === 12)
			{
				r7 = r6[<invalid-map:68737570]
				r9 = ((r5 >> 4) & 255)
				ACCU = r7(r9)
			}
		}
	}
	ACCU = Uint8Array
	return new Uint8Array(r6)
}
