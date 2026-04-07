function func_unknown_800874()
{
	r8 = unmapped(a0)
	r0 = 16384
	r1 = []
	r4 = -1
	r5 = r8["length"]
	if (!r8["length"])
	{
		return ""
	}
	r6 = ""
	while (true)
	{
		r4++
		r4 = r4
		if (!r4 < r5) break
		r10 = r8[r4]
		r7 = Number(r10)
		if (!<invalid-map:69467369(r7))
			|| (r7 < 0)
			|| (r7 > 1114111)
		r9 = Scope[132][3](r7)
			|| (!r9 === r7)
		{
			r10 = "Invalid code point:"
			r10 = (r10 + r7)
			throw RangeError(r10)
		}
		if (r7 <= 65535)
		{
			r9 = r1[<invalid-map:68737570]
			ACCU = r9(r7)
		}
		else
		{
			ACCU = (r7 - 65536)
			r7 = (r7 - 65536)
			r2 = ((ACCU >> 10) + 55296)
			r3 = ((r7 % 1024) + 56320)
			r9 = r1[<invalid-map:68737570]
			ACCU = r9(r2, r3)
		}
		r9 = (r4 + 1)
		ACCU = r9 === r5
		if (!r9 === r5)
		{
			r9 = r1["length"]
			ACCU = r9 > r0
		}
		if (!ACCU) continue
		r9 = r6
		r6 = (r6 + Scope[132][2]["apply"](null, r1))
		r1["length"] = 0
		ACCU = 0
	}
	return r6
}
function func_unknown_789509(a0)
{
	ACCU = typeof(Scope[131][2]["ENTITIES"][a0]) == "number"
	if (typeof(Scope[131][2]["ENTITIES"][a0]) == "number")
	{
		ACCU = String[<invalid-map:6d6f7266](Scope[131][2]["ENTITIES"][a0])
	}
	else
	{
		ACCU = Scope[131][2]["ENTITIES"][a0]
	}
	r1 = ACCU
	Scope[131][2]["ENTITIES"][a0] = r1
	return undefined
}
function func_unknown_784970(a0, a1)
{
	r0 = Scope[131]
	Scope[133][2] = a0
	Scope[133][3] = this
	r2 = "on"
	if (!(Scope[133][3]["_parser"][(r2 + Scope[133][2])]))
	{
		r1 = Scope[131][9][<invalid-map:65646e69](Scope[133][2])
		if (!(r1 === -1))
		{
			r2 = "on"
			r2 = (r2 + Scope[133][2])
			Scope[133][3]["_parser"][r2] = func_unknown_785059
			ACCU = func_unknown_785059
		}
	}
	r5 = a1
	return Scope[131][8]["prototype"]["on"][<invalid-map:6c6c6163](Scope[133][3], Scope[133][2], r5)
}
function func_unknown_785059()
{
	r1 = unmapped(a0)
	r2 = r1["length"]
	ACCU = r2 === 1
	if (r2 === 1)
	{
		[0][0] = r1[0]
		ACCU = [0]
	}
	else
	{
		ACCU = Array["apply"](null, r1)
	}
	r0 = ACCU
	r2 = r0[<invalid-map:696c7073]
	r3 = r0
	ACCU = r2(0, 0, Scope[133][2])
	ACCU = Scope[133][3]["emit"]["apply"](Scope[133][3], r0)
	return undefined
}
function func_unknown_784886(a0)
{
	if (a0)
	{
		if (a0["length"])
		{
			r0 = this[<undefined]
			ACCU = r0(a0)
		}
	}
	r1 = this["_parser"]
	r0 = r1["end"]
	ACCU = r0()
	return true
}
function func_unknown_784613(a0)
{
	if (typeof(Buffer) == "function")
	{
		if (typeof(Buffer["isBuffer"]) == "function")
		{
			if (Buffer["isBuffer"](a0))
			{
				if (!this["_decoder"])
				{
					r3 = "utf8"
					ACCU = Scope[1][27]["StringDecoder"]
					this["_decoder"] = new Scope[1][27]["StringDecoder"](r3)
				}
				r2 = this["_decoder"]
				r1 = r2[<undefined]
				a0 = r1(a0)
			}
		}
	}
	r2 = this["_parser"]
	r1 = r2[<undefined]
	r3 = a0["toString"]
	r3 = r3()
	ACCU = r1(r3)
	r1 = this["emit"]
	r3 = "data"
	ACCU = r1(r3, a0)
	return true
}
function func_unknown_783956(a0)
{
	ACCU = !(a0 === "error")
	if (!(a0 === "error"))
	{
		ACCU = !(a0 === "end")
	}
	return ACCU
}
function func_unknown_783920()
{
	return undefined
}
function func_unknown_783901()
{
	return undefined
}
function func_unknown_783835()
{
	ACCU = Scope[131][7](this)
	return undefined
}
function func_unknown_783793()
{
	r0 = this[<undefined]
	return r0(null)
}
function func_unknown_783747()
{
	this["error"] = null
	return this
}
function func_unknown_783711()
{
	ACCU = Scope[131][31](this)
	return undefined
}
function func_unknown_783044(a0)
{
	r0 = []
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
			r8 = a0[<invalid-map:4f736168]
			if (!r8(r2)) continue
			r8 = r0[<invalid-map:68737570]
			ACCU = r8(r1)
			ACCU = GeneratorStep(r7)
		}
	}
	return r0
}
function func_unknown_782955(a0)
{
	func_unknown_782969["prototype"] = a0
	ACCU = func_unknown_782969
	r1 = new func_unknown_782969(func_unknown_782969)
	return new func_unknown_782969(func_unknown_782969)
}
function func_unknown_782969()
{
	return undefined
}
function func_unknown_781728(a0, a1)
{
	ACCU = Scope[131][4]
	r1 = a0
	r2 = a1
	return new Scope[131][4](r1, r2)
}
function func_unknown_793994(a0)
{
	r0 = this
	if (r0["error"])
	{
		throw this["error"]
	}
	if (r0[<undefined])
	{
		r10 = "Cannot write after close. Assign an onready handler."
		return Scope[131][30](r0, r10)
	}
	if (a0 == null)
	{
		return Scope[131][31](r0)
	}
	if (typeof(a0) == "object")
	{
		r8 = a0["toString"]
		a0 = r8()
	}
	r1 = 0
	r2 = ""
	while (true)
	{
		r10 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		r2 = Scope[131][40](a0, r10)
		r0["c"] = r2
		if (!r2) break
		if (r0["trackPosition"])
		{
			r0["position"]++
			r0["position"] = r0["position"]
			if (r2 === "\n")
			{
				r0["line"]++
				r0["line"] = r0["line"]
				r0["column"] = 0
				ACCU = 0
			}
			else
			{
				r9 = Number(r0["column"])
				Number(r0["column"])++
				r10 = Number(r0["column"])
				r0["column"] = Number(r0["column"])
				ACCU = r9
			}
		}
		r8 = r0["state"]
		CASE_1 = r8 === Scope[131][25]["BEGIN_WHITESPACE"]
		CASE_2 = r8 === Scope[131][25]["TEXT"]
		CASE_3 = r8 === Scope[131][25]["SCRIPT"]
		CASE_4 = r8 === Scope[131][25]["SCRIPT_ENDING"]
		CASE_5 = r8 === Scope[131][25]["OPEN_WAKA"]
		CASE_6 = r8 === Scope[131][25]["SGML_DECL"]
		CASE_7 = r8 === Scope[131][25]["SGML_DECL_QUOTED"]
		CASE_8 = r8 === Scope[131][25]["DOCTYPE"]
		CASE_9 = r8 === Scope[131][25]["DOCTYPE_QUOTED"]
		CASE_10 = r8 === Scope[131][25]["DOCTYPE_DTD"]
		CASE_11 = r8 === Scope[131][25]["DOCTYPE_DTD_QUOTED"]
		CASE_12 = r8 === Scope[131][25]["COMMENT"]
		CASE_13 = r8 === Scope[131][25]["COMMENT_ENDING"]
		CASE_14 = r8 === Scope[131][25]["COMMENT_ENDED"]
		CASE_15 = r8 === Scope[131][25]["CDATA"]
		CASE_16 = r8 === Scope[131][25]["CDATA_ENDING"]
		CASE_17 = r8 === Scope[131][25]["CDATA_ENDING_2"]
		CASE_18 = r8 === Scope[131][25]["PROC_INST"]
		CASE_19 = r8 === Scope[131][25]["PROC_INST_BODY"]
		CASE_20 = r8 === Scope[131][25]["PROC_INST_ENDING"]
		CASE_21 = r8 === Scope[131][25]["OPEN_TAG"]
		CASE_22 = r8 === Scope[131][25]["OPEN_TAG_SLASH"]
		CASE_23 = r8 === Scope[131][25]["ATTRIB"]
		CASE_24 = r8 === Scope[131][25]["ATTRIB_NAME"]
		CASE_25 = r8 === Scope[131][25]["ATTRIB_NAME_SAW_WHITE"]
		CASE_26 = r8 === Scope[131][25]["ATTRIB_VALUE"]
		CASE_27 = r8 === Scope[131][25]["ATTRIB_VALUE_QUOTED"]
		CASE_28 = r8 === Scope[131][25]["ATTRIB_VALUE_CLOSED"]
		CASE_29 = r8 === Scope[131][25]["ATTRIB_VALUE_UNQUOTED"]
		CASE_30 = r8 === Scope[131][25]["CLOSE_TAG"]
		CASE_31 = r8 === Scope[131][25]["CLOSE_TAG_SAW_WHITE"]
		CASE_32 = r8 === Scope[131][25]["TEXT_ENTITY"]
		CASE_33 = r8 === Scope[131][25]["ATTRIB_VALUE_ENTITY_Q"]
		CASE_34 = r8 === Scope[131][25]["ATTRIB_VALUE_ENTITY_U"]
		switch ()
		case r8 === Scope[131][25]["BEGIN"]:
		{
			r0["state"] = Scope[131][25]["BEGIN_WHITESPACE"]
			if (r2 === "�")
			{
				continue
			}
			ACCU = Scope[131][39](r0, r2)
			continue
		}
		case CASE_1:
		{
			ACCU = Scope[131][39](r0, r2)
			continue
		}
		case CASE_2:
		{
			if (r0["sawRoot"])
			{
				if (!r0["closedRoot"])
				{
					r3 = (r1 - 1)
					while (true)
					{
						if (!r2) break
						if (r2 === "<") break
						if (r2 === "&") break
						r10 = Number(r1)
						Number(r1)++
						r1 = Number(r1)
						r2 = Scope[131][40](a0, r10)
						if (!Scope[131][40](a0, r10)) continue
						if (!r0["trackPosition"]) continue
						r0["position"]++
						r0["position"] = r0["position"]
						if (r2 === "\n")
						{
							r0["line"]++
							r0["line"] = r0["line"]
							r0["column"] = 0
							ACCU = 0
							continue
						}
						r9 = Number(r0["column"])
						Number(r0["column"])++
						r10 = Number(r0["column"])
						r0["column"] = Number(r0["column"])
						ACCU = r9
					}
					r9 = r0["textNode"]
					r10 = a0[<invalid-map:73627573]
					r13 = (r1 - 1)
					r0["textNode"] = (r9 + r10(r3, r13))
				}
			}
			if (r2 === "<")
				&& (!r0["sawRoot"])
				|| (!r0["closedRoot"])
				|| (r0["strict"])
			{
				r0["state"] = Scope[131][25]["OPEN_WAKA"]
				r9 = r0["position"]
				r0["startTagPosition"] = r0["position"]
				ACCU = r9
			}
			else
			{
				if (!(Scope[131][20](r2)))
				{
					ACCU = !(r0["sawRoot"])
					if (!!(r0["sawRoot"]))
					{
						ACCU = r0["closedRoot"]
					}
					if (ACCU)
					{
						r10 = "Text data outside of root node."
						ACCU = Scope[131][32](r0, r10)
					}
				}
				if (r2 === "&")
				{
					r0["state"] = Scope[131][25]["TEXT_ENTITY"]
					ACCU = Scope[131][25]["TEXT_ENTITY"]
				}
				else
				{
					r9 = r0["textNode"]
					r10 = (r9 + r2)
					r0["textNode"] = (r9 + r2)
					ACCU = r10
				}
			}
			continue
		}
		case CASE_3:
		{
			if (r2 === "<")
			{
				r0["state"] = Scope[131][25]["SCRIPT_ENDING"]
				ACCU = Scope[131][25]["SCRIPT_ENDING"]
			}
			else
			{
				r9 = r0["script"]
				r10 = (r9 + r2)
				r0["script"] = (r9 + r2)
				ACCU = r10
			}
			continue
		}
		case CASE_4:
		{
			if (r2 === "/")
			{
				r0["state"] = Scope[131][25]["CLOSE_TAG"]
				ACCU = Scope[131][25]["CLOSE_TAG"]
			}
			else
			{
				r9 = r0["script"]
				r10 = "<"
				r0["script"] = (r9 + (r10 + r2))
				r0["state"] = Scope[131][25]["SCRIPT"]
				ACCU = Scope[131][25]["SCRIPT"]
			}
			continue
		}
		case CASE_5:
		{
			if (r2 === "!")
			{
				r0["state"] = Scope[131][25]["SGML_DECL"]
				r0["sgmlDecl"] = ""
			}
			else
			{
				if (!Scope[131][20](r2))
				{
					if (Scope[131][23](Scope[131][16], r2))
					{
						r0["state"] = Scope[131][25]["OPEN_TAG"]
						r0["tagName"] = r2
					}
					else
					{
						if (r2 === "/")
						{
							r0["state"] = Scope[131][25]["CLOSE_TAG"]
							r0["tagName"] = ""
						}
						else
						{
							if (r2 === "?")
							{
								r0["state"] = Scope[131][25]["PROC_INST"]
								r10 = ""
								r0["procInstBody"] = ""
								r0["procInstName"] = r10
							}
							else
							{
								r10 = "Unencoded <"
								ACCU = Scope[131][32](r0, r10)
								r8 = (r0["startTagPosition"] + 1)
								if (r8 < r0["position"])
								{
									r8 = r0["position"]
									r4 = (r8 - r0["startTagPosition"])
									ACCU = Array
									r9 = new Array(r4)
									r8 = r9[<invalid-map:6e696f6a]
									r10 = ""
									r8 = r8(r10)
									r2 = (r8 + r2)
								}
								r9 = r0["textNode"]
								r10 = "<"
								r0["textNode"] = (r9 + (r10 + r2))
								r0["state"] = Scope[131][25]["TEXT"]
							}
						}
					}
				}
			}
			continue
		}
		case CASE_6:
		{
			r8 = r0["sgmlDecl"]
			r8 = (r8 + r2)
			if (r8 === "--")
			{
				r0["state"] = Scope[131][25]["COMMENT"]
				r0["comment"] = ""
				r0["sgmlDecl"] = ""
				continue
			}
			if (r0[<undefined])
			r8 = r0[<undefined]
				&& (!r8 === true)
				&& (r0["sgmlDecl"])
			{
				r0["state"] = Scope[131][25]["DOCTYPE_DTD"]
				r9 = r0[<undefined]
				r10 = "<!"
				r10 = (r10 + r0["sgmlDecl"])
				r0[<undefined] = (r9 + (r10 + r2))
				r9 = ""
				r0["sgmlDecl"] = ""
				ACCU = r9
			}
			else
			{
				r9 = r0["sgmlDecl"]
				r9 = (r9 + r2)
				r8 = r9[<invalid-map:70556f74]
				r8 = r8()
				if (r8 === Scope[131][11])
				{
					r10 = "onopencdata"
					ACCU = Scope[131][27](r0, r10)
					r0["state"] = Scope[131][25]["CDATA"]
					r0["sgmlDecl"] = ""
					r9 = ""
					r0["cdata"] = ""
					ACCU = r9
				}
				else
				{
					r9 = r0["sgmlDecl"]
					r9 = (r9 + r2)
					r8 = r9[<invalid-map:70556f74]
					r8 = r8()
					if (r8 === Scope[131][12])
					{
						r0["state"] = Scope[131][25]["DOCTYPE"]
						ACCU = r0[<undefined]
						if (!r0[<undefined])
						{
							ACCU = r0["sawRoot"]
						}
						if (ACCU)
						{
							r10 = "Inappropriately located doctype declaration"
							ACCU = Scope[131][32](r0, r10)
						}
						r0[<undefined] = ""
						r9 = ""
						r0["sgmlDecl"] = ""
						ACCU = r9
					}
					else
					{
						if (r2 === "")
						{
							r10 = "onsgmldeclaration"
							r11 = r0["sgmlDecl"]
							r9 = r0
							ACCU = Scope[131][27](r9, r10, r11)
							r0["sgmlDecl"] = ""
							r0["state"] = Scope[131][25]["TEXT"]
							ACCU = Scope[131][25]["TEXT"]
						}
						else
						{
							if (Scope[131][21](r2))
							{
								r0["state"] = Scope[131][25]["SGML_DECL_QUOTED"]
								ACCU = Scope[131][25]["SGML_DECL_QUOTED"]
							}
							r9 = r0["sgmlDecl"]
							r10 = (r9 + r2)
							r0["sgmlDecl"] = (r9 + r2)
							ACCU = r10
						}
					}
				}
			}
			continue
		}
		case CASE_7:
		{
			if (r2 === r0["q"])
			{
				r0["state"] = Scope[131][25]["SGML_DECL"]
				r9 = ""
				r0["q"] = ""
				ACCU = r9
			}
			r9 = r0["sgmlDecl"]
			r0["sgmlDecl"] = (r9 + r2)
			continue
		}
		case CASE_8:
		{
			if (r2 === "")
			{
				r0["state"] = Scope[131][25]["TEXT"]
				r10 = "ondoctype"
				r11 = r0[<undefined]
				r9 = r0
				ACCU = Scope[131][27](r9, r10, r11)
				r0[<undefined] = true
				ACCU = true
			}
			else
			{
				r9 = r0[<undefined]
				r0[<undefined] = (r9 + r2)
				if (r2 === "[")
				{
					r0["state"] = Scope[131][25]["DOCTYPE_DTD"]
					ACCU = Scope[131][25]["DOCTYPE_DTD"]
				}
				else
				{
					if (Scope[131][21](r2))
					{
						r0["state"] = Scope[131][25]["DOCTYPE_QUOTED"]
						r0["q"] = r2
						ACCU = r2
					}
				}
			}
			continue
		}
		case CASE_9:
		{
			r9 = r0[<undefined]
			r0[<undefined] = (r9 + r2)
			if (r2 === r0["q"])
			{
				r0["q"] = ""
				r0["state"] = Scope[131][25]["DOCTYPE"]
				ACCU = Scope[131][25]["DOCTYPE"]
			}
			continue
		}
		case CASE_10:
		{
			if (r2 === "]")
			{
				r9 = r0[<undefined]
				r0[<undefined] = (r9 + r2)
				r0["state"] = Scope[131][25]["DOCTYPE"]
				ACCU = Scope[131][25]["DOCTYPE"]
			}
			else
			{
				if (r2 === "<")
				{
					r0["state"] = Scope[131][25]["OPEN_WAKA"]
					r9 = r0["position"]
					r0["startTagPosition"] = r0["position"]
					ACCU = r9
				}
				else
				{
					if (Scope[131][21](r2))
					{
						r9 = r0[<undefined]
						r0[<undefined] = (r9 + r2)
						r0["state"] = Scope[131][25]["DOCTYPE_DTD_QUOTED"]
						r0["q"] = r2
						ACCU = r2
					}
					else
					{
						r9 = r0[<undefined]
						r10 = (r9 + r2)
						r0[<undefined] = (r9 + r2)
						ACCU = r10
					}
				}
			}
			continue
		}
		case CASE_11:
		{
			r9 = r0[<undefined]
			r0[<undefined] = (r9 + r2)
			if (r2 === r0["q"])
			{
				r0["state"] = Scope[131][25]["DOCTYPE_DTD"]
				r9 = ""
				r0["q"] = ""
				ACCU = r9
			}
			continue
		}
		case CASE_12:
		{
			if (r2 === "-")
			{
				r0["state"] = Scope[131][25]["COMMENT_ENDING"]
				ACCU = Scope[131][25]["COMMENT_ENDING"]
			}
			else
			{
				r9 = r0["comment"]
				r10 = (r9 + r2)
				r0["comment"] = (r9 + r2)
				ACCU = r10
			}
			continue
		}
		case CASE_13:
		{
			if (r2 === "-")
			{
				r0["state"] = Scope[131][25]["COMMENT_ENDED"]
				r10 = r0["opt"]
				r11 = r0["comment"]
				r0["comment"] = Scope[131][29](r10, r11)
				if (r0["comment"])
				{
					r10 = "oncomment"
					r11 = r0["comment"]
					r9 = r0
					ACCU = Scope[131][27](r9, r10, r11)
				}
				r9 = ""
				r0["comment"] = ""
				ACCU = r9
			}
			else
			{
				r9 = r0["comment"]
				r10 = "-"
				r0["comment"] = (r9 + (r10 + r2))
				r0["state"] = Scope[131][25]["COMMENT"]
				ACCU = Scope[131][25]["COMMENT"]
			}
			continue
		}
		case CASE_14:
		{
			if (!r2 === "")
			{
				r10 = "Malformed comment"
				ACCU = Scope[131][32](r0, r10)
				r9 = r0["comment"]
				r10 = "--"
				r0["comment"] = (r9 + (r10 + r2))
				r0["state"] = Scope[131][25]["COMMENT"]
				ACCU = Scope[131][25]["COMMENT"]
			}
			else
			{
				if (r0[<undefined])
				r8 = r0[<undefined]
					&& (!r8 === true)
				{
					r0["state"] = Scope[131][25]["DOCTYPE_DTD"]
					ACCU = Scope[131][25]["DOCTYPE_DTD"]
				}
				else
				{
					r0["state"] = Scope[131][25]["TEXT"]
					ACCU = Scope[131][25]["TEXT"]
				}
			}
			continue
		}
		case CASE_15:
		{
			if (r2 === "]")
			{
				r0["state"] = Scope[131][25]["CDATA_ENDING"]
				ACCU = Scope[131][25]["CDATA_ENDING"]
			}
			else
			{
				r9 = r0["cdata"]
				r10 = (r9 + r2)
				r0["cdata"] = (r9 + r2)
				ACCU = r10
			}
			continue
		}
		case CASE_16:
		{
			if (r2 === "]")
			{
				r0["state"] = Scope[131][25]["CDATA_ENDING_2"]
				ACCU = Scope[131][25]["CDATA_ENDING_2"]
			}
			else
			{
				r9 = r0["cdata"]
				r10 = "]"
				r0["cdata"] = (r9 + (r10 + r2))
				r0["state"] = Scope[131][25]["CDATA"]
				ACCU = Scope[131][25]["CDATA"]
			}
			continue
		}
		case CASE_17:
		{
			if (r2 === "")
			{
				if (r0["cdata"])
				{
					r10 = "oncdata"
					r11 = r0["cdata"]
					r9 = r0
					ACCU = Scope[131][27](r9, r10, r11)
				}
				r10 = "onclosecdata"
				ACCU = Scope[131][27](r0, r10)
				r0["cdata"] = ""
				r0["state"] = Scope[131][25]["TEXT"]
				ACCU = Scope[131][25]["TEXT"]
			}
			else
			{
				if (r2 === "]")
				{
					r9 = r0["cdata"]
					r10 = (r9 + "]")
					r0["cdata"] = (r9 + "]")
					ACCU = r10
				}
				else
				{
					r9 = r0["cdata"]
					r10 = "]]"
					r0["cdata"] = (r9 + (r10 + r2))
					r0["state"] = Scope[131][25]["CDATA"]
					ACCU = Scope[131][25]["CDATA"]
				}
			}
			continue
		}
		case CASE_18:
		{
			if (r2 === "?")
			{
				r0["state"] = Scope[131][25]["PROC_INST_ENDING"]
				ACCU = Scope[131][25]["PROC_INST_ENDING"]
			}
			else
			{
				if (Scope[131][20](r2))
				{
					r0["state"] = Scope[131][25]["PROC_INST_BODY"]
					ACCU = Scope[131][25]["PROC_INST_BODY"]
				}
				else
				{
					r9 = r0["procInstName"]
					r10 = (r9 + r2)
					r0["procInstName"] = (r9 + r2)
					ACCU = r10
				}
			}
			continue
		}
		case CASE_19:
		{
			if (!r0["procInstBody"])
			{
				if (Scope[131][20](r2))
				{
					continue
				}
			}
			if (r2 === "?")
			{
				r0["state"] = Scope[131][25]["PROC_INST_ENDING"]
				ACCU = Scope[131][25]["PROC_INST_ENDING"]
			}
			else
			{
				r9 = r0["procInstBody"]
				r10 = (r9 + r2)
				r0["procInstBody"] = (r9 + r2)
				ACCU = r10
			}
			continue
		}
		case CASE_20:
		{
			if (r2 === "")
			{
				r10 = "onprocessinginstruction"
				{"name": <uninitialized_value, <undefined: <uninitialized_value}["name"] = r0["procInstName"]
				{"name": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r0["procInstBody"]
				r9 = r0
				ACCU = Scope[131][27](r9, r10, {"name": <uninitialized_value, <undefined: <uninitialized_value})
				r10 = ""
				r0["procInstBody"] = ""
				r0["procInstName"] = r10
				r0["state"] = Scope[131][25]["TEXT"]
				ACCU = Scope[131][25]["TEXT"]
			}
			else
			{
				r9 = r0["procInstBody"]
				r10 = "?"
				r0["procInstBody"] = (r9 + (r10 + r2))
				r0["state"] = Scope[131][25]["PROC_INST_BODY"]
				ACCU = Scope[131][25]["PROC_INST_BODY"]
			}
			continue
		}
		case CASE_21:
		{
			if (Scope[131][23](Scope[131][17], r2))
			{
				r9 = r0["tagName"]
				r10 = (r9 + r2)
				r0["tagName"] = (r9 + r2)
				ACCU = r10
			}
			else
			{
				ACCU = Scope[131][33](r0)
				if (r2 === "")
				{
					ACCU = Scope[131][36](r0)
				}
				else
				{
					if (r2 === "/")
					{
						r0["state"] = Scope[131][25]["OPEN_TAG_SLASH"]
						ACCU = Scope[131][25]["OPEN_TAG_SLASH"]
					}
					else
					{
						if (!Scope[131][20](r2))
						{
							r10 = "Invalid character in tag name"
							ACCU = Scope[131][32](r0, r10)
						}
						r0["state"] = Scope[131][25]["ATTRIB"]
						ACCU = Scope[131][25]["ATTRIB"]
					}
				}
			}
			continue
		}
		case CASE_22:
		{
			if (r2 === "")
			{
				ACCU = Scope[131][36](r0, true)
				ACCU = Scope[131][37](r0)
			}
			else
			{
				r10 = "Forward-slash in opening tag not followed by"
				ACCU = Scope[131][32](r0, r10)
				r0["state"] = Scope[131][25]["ATTRIB"]
				ACCU = Scope[131][25]["ATTRIB"]
			}
			continue
		}
		case CASE_23:
		{
			if (Scope[131][20](r2))
			{
				continue
			}
			if (r2 === "")
			{
				ACCU = Scope[131][36](r0)
			}
			else
			{
				if (r2 === "/")
				{
					r0["state"] = Scope[131][25]["OPEN_TAG_SLASH"]
					ACCU = Scope[131][25]["OPEN_TAG_SLASH"]
				}
				else
				{
					if (Scope[131][23](Scope[131][16], r2))
					{
						r0["attribName"] = r2
						r0["attribValue"] = ""
						r0["state"] = Scope[131][25]["ATTRIB_NAME"]
						ACCU = Scope[131][25]["ATTRIB_NAME"]
					}
					else
					{
						r10 = "Invalid attribute name"
						ACCU = Scope[131][32](r0, r10)
					}
				}
			}
			continue
		}
		case CASE_24:
		{
			if (r2 === "=")
			{
				r0["state"] = Scope[131][25]["ATTRIB_VALUE"]
				ACCU = Scope[131][25]["ATTRIB_VALUE"]
			}
			else
			{
				if (r2 === "")
				{
					r10 = "Attribute without value"
					ACCU = Scope[131][32](r0, r10)
					r0["attribValue"] = r0["attribName"]
					ACCU = Scope[131][35](r0)
					ACCU = Scope[131][36](r0)
				}
				else
				{
					if (Scope[131][20](r2))
					{
						r0["state"] = Scope[131][25]["ATTRIB_NAME_SAW_WHITE"]
						ACCU = Scope[131][25]["ATTRIB_NAME_SAW_WHITE"]
					}
					else
					{
						if (Scope[131][23](Scope[131][17], r2))
						{
							r9 = r0["attribName"]
							r10 = (r9 + r2)
							r0["attribName"] = (r9 + r2)
							ACCU = r10
						}
						else
						{
							r10 = "Invalid attribute name"
							ACCU = Scope[131][32](r0, r10)
						}
					}
				}
			}
			continue
		}
		case CASE_25:
		{
			if (r2 === "=")
			{
				r0["state"] = Scope[131][25]["ATTRIB_VALUE"]
			}
			else
			{
				if (Scope[131][20](r2))
				{
					continue
				}
				r10 = "Attribute without value"
				ACCU = Scope[131][32](r0, r10)
				r8 = r0["tag"]
				r8 = r8["attributes"]
				r9 = r0["attribName"]
				r8[r9] = ""
				r0["attribValue"] = ""
				r10 = "onattribute"
				{"name": <uninitialized_value, "value": ""}["name"] = r0["attribName"]
				r9 = r0
				ACCU = Scope[131][27](r9, r10, {"name": <uninitialized_value, "value": ""})
				r0["attribName"] = ""
				if (r2 === "")
				{
					ACCU = Scope[131][36](r0)
				}
				else
				{
					if (Scope[131][23](Scope[131][16], r2))
					{
						r0["attribName"] = r2
						r0["state"] = Scope[131][25]["ATTRIB_NAME"]
						ACCU = Scope[131][25]["ATTRIB_NAME"]
					}
					else
					{
						r10 = "Invalid attribute name"
						ACCU = Scope[131][32](r0, r10)
						r0["state"] = Scope[131][25]["ATTRIB"]
						ACCU = Scope[131][25]["ATTRIB"]
					}
				}
			}
			continue
		}
		case CASE_26:
		{
			if (Scope[131][20](r2))
			{
				continue
			}
			if (Scope[131][21](r2))
			{
				r0["q"] = r2
				r0["state"] = Scope[131][25]["ATTRIB_VALUE_QUOTED"]
				ACCU = Scope[131][25]["ATTRIB_VALUE_QUOTED"]
			}
			else
			{
				r8 = r0["opt"]
				if (!r8["unquotedAttributeValues"])
				{
					r10 = "Unquoted attribute value"
					ACCU = Scope[131][30](r0, r10)
				}
				r0["state"] = Scope[131][25]["ATTRIB_VALUE_UNQUOTED"]
				r0["attribValue"] = r2
				ACCU = r2
			}
			continue
		}
		case CASE_27:
		{
			if (!r2 === r0["q"])
			{
				if (r2 === "&")
				{
					r0["state"] = Scope[131][25]["ATTRIB_VALUE_ENTITY_Q"]
					ACCU = Scope[131][25]["ATTRIB_VALUE_ENTITY_Q"]
				}
				else
				{
					r9 = r0["attribValue"]
					r10 = (r9 + r2)
					r0["attribValue"] = (r9 + r2)
					ACCU = r10
				}
				continue
			}
			ACCU = Scope[131][35](r0)
			r0["q"] = ""
			r0["state"] = Scope[131][25]["ATTRIB_VALUE_CLOSED"]
			continue
		}
		case CASE_28:
		{
			if (Scope[131][20](r2))
			{
				r0["state"] = Scope[131][25]["ATTRIB"]
				ACCU = Scope[131][25]["ATTRIB"]
			}
			else
			{
				if (r2 === "")
				{
					ACCU = Scope[131][36](r0)
				}
				else
				{
					if (r2 === "/")
					{
						r0["state"] = Scope[131][25]["OPEN_TAG_SLASH"]
						ACCU = Scope[131][25]["OPEN_TAG_SLASH"]
					}
					else
					{
						if (Scope[131][23](Scope[131][16], r2))
						{
							r10 = "No whitespace between attributes"
							ACCU = Scope[131][32](r0, r10)
							r0["attribName"] = r2
							r0["attribValue"] = ""
							r0["state"] = Scope[131][25]["ATTRIB_NAME"]
							ACCU = Scope[131][25]["ATTRIB_NAME"]
						}
						else
						{
							r10 = "Invalid attribute name"
							ACCU = Scope[131][32](r0, r10)
						}
					}
				}
			}
			continue
		}
		case CASE_29:
		{
			if (!Scope[131][22](r2))
			{
				if (r2 === "&")
				{
					r0["state"] = Scope[131][25]["ATTRIB_VALUE_ENTITY_U"]
					ACCU = Scope[131][25]["ATTRIB_VALUE_ENTITY_U"]
				}
				else
				{
					r9 = r0["attribValue"]
					r10 = (r9 + r2)
					r0["attribValue"] = (r9 + r2)
					ACCU = r10
				}
				continue
			}
			ACCU = Scope[131][35](r0)
			if (r2 === "")
			{
				ACCU = Scope[131][36](r0)
			}
			else
			{
				r0["state"] = Scope[131][25]["ATTRIB"]
				ACCU = Scope[131][25]["ATTRIB"]
			}
			continue
		}
		case CASE_30:
		{
			if (r0["tagName"])
			{
				if (r2 === "")
				{
					ACCU = Scope[131][37](r0)
				}
				else
				{
					if (Scope[131][23](Scope[131][17], r2))
					{
						r9 = r0["tagName"]
						r10 = (r9 + r2)
						r0["tagName"] = (r9 + r2)
						ACCU = r10
					}
					else
					{
						if (r0["script"])
						{
							r9 = r0["script"]
							r10 = <invalid-map:2f3c
							r0["script"] = (r9 + (r10 + r0["tagName"]))
							r0["tagName"] = ""
							r0["state"] = Scope[131][25]["SCRIPT"]
							ACCU = Scope[131][25]["SCRIPT"]
						}
						else
						{
							if (!Scope[131][20](r2))
							{
								r10 = "Invalid tagname in closing tag"
								ACCU = Scope[131][32](r0, r10)
							}
							r0["state"] = Scope[131][25]["CLOSE_TAG_SAW_WHITE"]
							ACCU = Scope[131][25]["CLOSE_TAG_SAW_WHITE"]
						}
					}
				}
			}
			else
			{
				if (Scope[131][20](r2))
				{
					continue
				}
				if (Scope[131][24](Scope[131][16], r2))
				{
					if (r0["script"])
					{
						r9 = r0["script"]
						r10 = <invalid-map:2f3c
						r0["script"] = (r9 + (r10 + r2))
						r0["state"] = Scope[131][25]["SCRIPT"]
						ACCU = Scope[131][25]["SCRIPT"]
					}
					else
					{
						r10 = "Invalid tagname in closing tag."
						ACCU = Scope[131][32](r0, r10)
					}
				}
				else
				{
					r0["tagName"] = r2
					ACCU = r2
				}
			}
			continue
		}
		case CASE_31:
		{
			if (Scope[131][20](r2))
			{
				continue
			}
			if (r2 === "")
			{
				ACCU = Scope[131][37](r0)
			}
			else
			{
				r10 = "Invalid characters in closing tag"
				ACCU = Scope[131][32](r0, r10)
			}
			continue
		}
		case CASE_32:
		case CASE_33:
		case CASE_34:
		{
			r8 = r0["state"]
			CASE_1 = r8 === Scope[131][25]["ATTRIB_VALUE_ENTITY_Q"]
			CASE_2 = r8 === Scope[131][25]["ATTRIB_VALUE_ENTITY_U"]
			switch ()
			case r8 === Scope[131][25]["TEXT_ENTITY"]:
			{
				r5 = Scope[131][25]["TEXT"]
				r6 = "textNode"
				break
			}
			case CASE_1:
			{
				r5 = Scope[131][25]["ATTRIB_VALUE_QUOTED"]
				r6 = "attribValue"
				break
			}
			case CASE_2:
			{
				r5 = Scope[131][25]["ATTRIB_VALUE_UNQUOTED"]
				r6 = "attribValue"
			}
			default:
			{}
			if (r2 === ";")
			{
				r7 = Scope[131][38](r0)
				r8 = r0["opt"]
				if (r8["unparsedEntities"])
				r9 = Object[<invalid-map:756c6176](Scope[131][2]["XML_ENTITIES"])
				r8 = r9[<invalid-map:6c636e69]
					&& (!r8(r7))
				{
					r0["entity"] = ""
					r0["state"] = r5
					r8 = r0[<undefined]
					ACCU = r8(r7)
				}
				else
				{
					r10 = r0[r6]
					r0[r6] = (r10 + r7)
					r0["entity"] = ""
					r0["state"] = r5
					ACCU = r5
				}
			}
			else
			{
				r9 = r0["entity"]
				ACCU = r9["length"]
				if (r9["length"])
				{
					ACCU = Scope[131][19]
				}
				else
				{
					ACCU = Scope[131][18]
				}
				r9 = ACCU
				if (Scope[131][23](r9, r2))
				{
					r9 = r0["entity"]
					r10 = (r9 + r2)
					r0["entity"] = (r9 + r2)
					ACCU = r10
				}
				else
				{
					r10 = "Invalid character in entity name"
					ACCU = Scope[131][32](r0, r10)
					r10 = r0[r6]
					r11 = "&"
					r11 = (r11 + r0["entity"])
					r0[r6] = (r10 + (r11 + r2))
					r0["entity"] = ""
					r0["state"] = r5
					ACCU = r5
				}
			}
			continue
		}
		default:
		{}
		r10 = "Unknown state:"
		r10 = (r10 + r0["state"])
		ACCU = Error
		r9 = r0
		throw new Error(r9, r10)
	}
	r8 = r0["position"]
	if (r8 >= r0["bufferCheckPosition"])
	{
		ACCU = Scope[131][5](r0)
	}
	return r0
}
function func_unknown_793931(a0, a1)
{
	r0 = ""
	if (a1 < a0["length"])
	{
		r1 = a0[<invalid-map:72616863]
		r0 = r1(a1)
	}
	return r0
}
function func_unknown_793779(a0, a1)
{
	if (a1 === "<")
	{
		a0["state"] = Scope[131][25]["OPEN_WAKA"]
		r1 = a0["position"]
		a0["startTagPosition"] = a0["position"]
		ACCU = r1
	}
	else
	{
		if (!Scope[131][20](a1))
		{
			r2 = "Non-whitespace before first tag."
			ACCU = Scope[131][32](a0, r2)
			a0["textNode"] = a1
			a0["state"] = Scope[131][25]["TEXT"]
			ACCU = Scope[131][25]["TEXT"]
		}
	}
	return undefined
}
function func_unknown_793388(a0)
{
	r0 = a0["entity"]
	r4 = r0[<invalid-map:6f4c6f74]
	r1 = r4()
	r3 = ""
	r4 = a0["ENTITIES"]
	ACCU = r4[r0]
	if (r4[r0])
	{
		r4 = a0["ENTITIES"]
		ACCU = r4[r0]
	}
	else
	{
		r4 = a0["ENTITIES"]
		ACCU = r4[r1]
		if (r4[r1])
		{
			r4 = a0["ENTITIES"]
			ACCU = r4[r1]
		}
		else
		{
			r0 = r1
			r4 = r0[<invalid-map:72616863]
			r4 = r4(0)
			if (r4 === "#")
			{
				r4 = r0[<invalid-map:72616863]
				r4 = r4(1)
				if (r4 === "x")
				{
					r4 = r0[<invalid-map:63696c73]
					r0 = r4(2)
					r2 = <invalid-map:73726170(r0, 16)
					r4 = r2["toString"]
					r3 = r4(16)
				}
				else
				{
					r4 = r0[<invalid-map:63696c73]
					r0 = r4(1)
					r2 = <invalid-map:73726170(r0, 10)
					r4 = r2["toString"]
					r3 = r4(10)
				}
			}
			r4 = r0[<invalid-map:6c706572]
			r6 = /^0+/
			r7 = ""
			r0 = r4(r6, r7)
			if (<invalid-map:614e7369(r2))
			r4 = r3[<invalid-map:6f4c6f74]
			r4 = r4()
				|| (!r4 === r0)
			{
				r6 = "Invalid character entity"
				ACCU = Scope[131][32](a0, r6)
				r4 = "&"
				r4 = (r4 + a0["entity"])
				ACCU = (r4 + ";")
			}
			else
			{
				ACCU = String[<invalid-map:6d6f7266](r2)
			}
		}
	}
	return ACCU
}
function func_unknown_792470(a0)
{
	r9 = Scope[131]
	Scope[134][2] = a0
	if (!Scope[134][2]["tagName"])
	{
		r12 = "Weird empty close tag."
		ACCU = Scope[131][32](Scope[134][2], r12)
		Scope[134][2]["textNode"] = (Scope[134][2]["textNode"] + "</")
		Scope[134][2]["state"] = Scope[131][25]["TEXT"]
		return undefined
	}
	if (Scope[134][2]["script"])
	{
		if (!Scope[134][2]["tagName"] === "script")
		{
			r12 = <invalid-map:2f3c
			r12 = (r12 + Scope[134][2]["tagName"])
			Scope[134][2]["script"] = (Scope[134][2]["script"] + (r12 + ""))
			Scope[134][2]["tagName"] = ""
			Scope[134][2]["state"] = Scope[131][25]["SCRIPT"]
			return undefined
		}
		r12 = "onscript"
		ACCU = Scope[131][27](Scope[134][2], r12, Scope[134][2]["script"])
		Scope[134][2]["script"] = ""
	}
	r0 = Scope[134][2]["tags"]["length"]
	r1 = Scope[134][2]["tagName"]
	if (!Scope[134][2]["strict"])
	{
		r1 = Scope[134][2]["tagName"][Scope[134][2]["looseCase"]]()
	}
	r2 = r1
	ACCU = r2
	while (true)
	{
		r10 = Number(r0)
		Number(r0)--
		r0 = Number(r0)
		if (!r10) break
		if (!Scope[134][2]["tags"][r0]["name"] === r2)
		{
			r12 = "Unexpected close tag"
			ACCU = Scope[None][32](Scope[134][2], r12)
			continue
		}
		break
	}
	if (r0 < 0)
	{
		r12 = "Unmatched closing tag:"
		r12 = (r12 + Scope[134][2]["tagName"])
		ACCU = Scope[131][32](Scope[134][2], r12)
		r12 = <invalid-map:2f3c
		r12 = (r12 + Scope[134][2]["tagName"])
		Scope[134][2]["textNode"] = (Scope[134][2]["textNode"] + (r12 + ""))
		Scope[134][2]["state"] = Scope[131][25]["TEXT"]
		return undefined
	}
	Scope[134][2]["tagName"] = r1
	r4 = Scope[134][2]["tags"]["length"]
	while (true)
	{
		r10 = Number(r4)
		Number(r4)--
		r4 = Number(r4)
		if (!r10 > r0) break
		r11 = Scope[134][2]["tags"][<invalid-map:706f70]()
		Scope[134][2]["tag"] = Scope[134][2]["tags"][<invalid-map:706f70]()
		Scope[134][3] = r11
		Scope[134][2]["tagName"] = Scope[134][2]["tag"]["name"]
		r12 = "onclosetag"
		ACCU = Scope[None][27](Scope[134][2], r12, Scope[134][2]["tagName"])
		r5 = {}
		r10 = Scope[134][3]
		if (!Scope[134][3]["ns"] == undefined)
		{
			r10 = Generator(ToObject(Scope[134][3]["ns"]))
			r14 = 0
			while (true)
			{
				//JumpIfForInDone
				if (r10.next().value == undefined) continue
				r7 = r10.next().value
				r6 = r10.next().value
				r17 = Scope[134][3]["ns"]
				//GetEnumeratedKeyedProperty
				r5[r7] = r7
				ACCU = GeneratorStep(r14)
			}
		}
		ACCU = Scope[134][2]["tags"][(Scope[134][2]["tags"]["length"] - 1)]
		if (!Scope[134][2]["tags"][(Scope[134][2]["tags"]["length"] - 1)])
		{
			ACCU = Scope[134][2]
		}
		r8 = ACCU
		if (!Scope[134][2]["opt"]["xmlns"]) continue
		if (!!(Scope[134][3]["ns"] === r8["ns"])) continue
		r11 = Object["keys"](Scope[134][3]["ns"])
		r10 = r11[<invalid-map:45726f66]
		ACCU = r10(func_unknown_793210)
	}
	if (r0 === 0)
	{
		Scope[134][2]["closedRoot"] = true
		ACCU = true
	}
	r13 = ""
	Scope[134][2]["attribName"] = ""
	Scope[134][2]["attribValue"] = r13
	Scope[134][2]["tagName"] = r13
	Scope[134][2]["attribList"]["length"] = 0
	Scope[134][2]["state"] = Scope[131][25]["TEXT"]
	return undefined
}
