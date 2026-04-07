function func_unknown_824524(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		r0 = a0["code"]
		if (r0 === "EINVAL")
		r0 = a0["code"]
		ACCU = r0 === "UNKNOWN"
			|| (r0 === "UNKNOWN")
		{
			ACCU = Scope[1][1426]["symlink"](Scope[935][2], Scope[934][4], Scope[934][2])
		}
		else
		{
			ACCU = Scope[934][2](a0)
		}
	}
	else
	{
		if (Scope[934][3]["dereference"])
		{
			r2 = process["cwd"]()
			a1 = Scope[1][1427]["resolve"](r2, a1)
		}
		ACCU = Scope[1][1431]["isSrcSubdir"](Scope[935][2], a1)
		if (Scope[1][1431]["isSrcSubdir"](Scope[935][2], a1))
		{
			r2 = "Cannot copy '"
			r2 = (r2 + String(Scope[935][2]))
			r2 = (r2 + "' to a subdirectory of itself, '")
			r2 = (r2 + String(a1))
			r2 = (r2 + "'.")
			ACCU = Error
			r1 = new Error(r2)
			ACCU = Scope[934][2](r1)
		}
		else
		{
			if (Scope[934][5]["isDirectory"]())
				&& (Scope[1][1431]["isSrcSubdir"](a1, Scope[935][2]))
			{
				r2 = "Cannot overwrite '"
				r2 = (r2 + String(a1))
				r2 = (r2 + "' with '")
				r2 = (r2 + String(Scope[935][2]))
				r2 = (r2 + "'.")
				ACCU = Error
				r1 = new Error(r2)
				ACCU = Scope[934][2](r1)
			}
			else
			{
				ACCU = Scope[1][1451](Scope[935][2], Scope[934][4], Scope[934][2])
			}
		}
	}
	return ACCU
}
function func_unknown_824236(a0, a1, a2, a3, a4, a5)
{
	r0 = Scope[1]
	Scope[936][6] = a0
	Scope[936][5] = a2
	Scope[936][4] = a3
	Scope[936][3] = a4
	Scope[936][2] = a5
	Scope[936][7] = null
	Scope[936][8] = null
	Scope[936][7] = Scope[1][1427][<invalid-map:6e696f6a](Scope[936][5], a1)
	Scope[936][8] = Scope[1][1427][<invalid-map:6e696f6a](Scope[936][4], a1)
	r5 = "copy"
	ACCU = Scope[1][1431]["checkPaths"](Scope[936][7], Scope[936][8], r5, Scope[936][3], func_unknown_824313)
	return undefined
}
function func_unknown_824313(a0, a1)
{
	if (a0)
	{
		return Scope[936][2](a0)
	}
	r0 = a1["destStat"]
	r2 = r0
	ACCU = Scope[1][1434](r2, Scope[936][7], Scope[936][8], Scope[936][3], func_unknown_824369)
	return undefined
}
function func_unknown_824369(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[936][2](a0)
	}
	else
	{
		ACCU = Scope[1][1448](Scope[936][6], Scope[936][5], Scope[936][4], Scope[936][3], Scope[936][2])
	}
	return ACCU
}
function func_unknown_824168(a0, a1, a2, a3, a4)
{
	r1 = a0[<invalid-map:706f70]
	ACCU = r1()
	r0 = r1()
	if (r1())
	{
		r2 = a0
		r3 = r0
		r4 = a1
		r5 = a2
		r6 = a3
		r7 = a4
		ACCU = Scope[1][1449](r2, r3, r4, r5, r6, r7)
	}
	else
	{
		ACCU = a4()
	}
	return ACCU
}
function func_unknown_824105(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[937][5] = a0
	Scope[937][4] = a1
	Scope[937][3] = a2
	Scope[937][2] = a3
	ACCU = Scope[1][1426]["readdir"](Scope[937][5], func_unknown_824128)
	return undefined
}
function func_unknown_824128(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[937][2](a0)
	}
	else
	{
		r1 = a1
		ACCU = Scope[1][1448](r1, Scope[937][5], Scope[937][4], Scope[937][3], Scope[937][2])
	}
	return ACCU
}
function func_unknown_824018(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[938][6] = a0
	Scope[938][5] = a1
	Scope[938][4] = a2
	Scope[938][3] = a3
	Scope[938][2] = a4
	ACCU = Scope[1][1426]["mkdir"](Scope[938][4], func_unknown_824041)
	return undefined
}
function func_unknown_824041(a0)
{
	if (a0)
	{
		return Scope[938][2](a0)
	}
	ACCU = Scope[1][1447](Scope[938][5], Scope[938][4], Scope[938][3], func_unknown_824071)
	return undefined
}
function func_unknown_824071(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[938][2](a0)
	}
	else
	{
		ACCU = Scope[1][1443](Scope[938][4], Scope[938][6], Scope[938][2])
	}
	return ACCU
}
function func_unknown_823953(a0, a1, a2, a3, a4, a5)
{
	ACCU = a1
	if (a1)
	{
		r1 = a2
		r2 = a3
		r3 = a4
		r4 = a5
		ACCU = Scope[1][1447](r1, r2, r3, r4)
	}
	else
	{
		r1 = a0["mode"]
		r2 = a2
		r3 = a3
		r4 = a4
		r5 = a5
		ACCU = Scope[1][1446](r1, r2, r3, r4, r5)
	}
	return ACCU
}
function func_unknown_823885(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[939][3] = a1
	Scope[939][2] = a2
	ACCU = Scope[1][1426]["stat"](a0, func_unknown_823903)
	return undefined
}
function func_unknown_823903(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[939][2](a0)
	}
	else
	{
		r2 = a1["atime"]
		r3 = a1["mtime"]
		ACCU = Scope[1][1430](Scope[939][3], r2, r3, Scope[939][2])
	}
	return ACCU
}
function func_unknown_823843(a0, a1, a2)
{
	r2 = a0
	r3 = a1
	r4 = a2
	return Scope[1][1426]["chmod"](r2, r3, r4)
}
function func_unknown_823794(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[940][4] = a0
	Scope[940][3] = a2
	Scope[940][2] = a3
	r2 = a1
	ACCU = Scope[1][1444](r2, Scope[940][3], func_unknown_823811)
	return undefined
}
function func_unknown_823811(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[940][2](a0)
	}
	else
	{
		ACCU = Scope[1][1443](Scope[940][3], Scope[940][4], Scope[940][2])
	}
	return ACCU
}
function func_unknown_823754(a0, a1, a2)
{
	r2 = (a1 | 128)
	r1 = a0
	r3 = a2
	return Scope[1][1443](r1, r2, r3)
}
function func_unknown_823721(a0)
{
	r0 = (a0 & 128)
	return r0 === 0
}
function func_unknown_823645(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[941][5] = a0
	Scope[941][4] = a1
	Scope[941][3] = a2
	Scope[941][2] = a3
	ACCU = Scope[1][1440](Scope[941][5])
	if (Scope[1][1440](Scope[941][5]))
	{
		ACCU = Scope[1][1441](Scope[941][3], Scope[941][5], func_unknown_823675)
	}
	else
	{
		ACCU = Scope[1][1442](Scope[941][5], Scope[941][4], Scope[941][3], Scope[941][2])
	}
	return ACCU
}
function func_unknown_823675(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[941][2](a0)
	}
	else
	{
		ACCU = Scope[1][1442](Scope[941][5], Scope[941][4], Scope[941][3], Scope[941][2])
	}
	return ACCU
}
function func_unknown_823542(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[942][6] = a0
	Scope[942][5] = a1
	Scope[942][4] = a2
	Scope[942][3] = a3
	Scope[942][2] = a4
	ACCU = Scope[1][1426]["copyFile"](Scope[942][5], Scope[942][4], func_unknown_823570)
	return undefined
}
function func_unknown_823570(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[942][2](a0)
	}
	else
	{
		ACCU = Scope[942][3]["preserveTimestamps"]
		if (Scope[942][3]["preserveTimestamps"])
		{
			ACCU = Scope[1][1439](Scope[942][6]["mode"], Scope[942][5], Scope[942][4], Scope[942][2])
		}
		else
		{
			ACCU = Scope[1][1443](Scope[942][4], Scope[942][6]["mode"], Scope[942][2])
		}
	}
	return ACCU
}
function func_unknown_823398(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[943][6] = a0
	Scope[943][5] = a1
	Scope[943][4] = a2
	Scope[943][3] = a3
	Scope[943][2] = a4
	if (Scope[943][3]["overwrite"])
	{
		ACCU = Scope[1][1426]["unlink"](Scope[943][4], func_unknown_823437)
	}
	else
	{
		ACCU = Scope[943][3]["errorOnExist"]
		if (Scope[943][3]["errorOnExist"])
		{
			r3 = "'"
			r3 = (r3 + String(Scope[943][4]))
			r3 = (r3 + "' already exists")
			ACCU = Error
			r2 = new Error(r3)
			ACCU = Scope[943][2](r2)
		}
		else
		{
			ACCU = Scope[943][2]()
		}
		return ACCU
	}
	return undefined
}
function func_unknown_823437(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[943][2](a0)
	}
	else
	{
		ACCU = Scope[1][1438](Scope[943][6], Scope[943][5], Scope[943][4], Scope[943][3], Scope[943][2])
	}
	return ACCU
}
function func_unknown_823336(a0, a1, a2, a3, a4, a5)
{
	ACCU = a1
	if (a1)
	{
		r1 = a0
		r2 = a2
		r3 = a3
		r4 = a4
		r5 = a5
		ACCU = Scope[1][1437](r1, r2, r3, r4, r5)
	}
	else
	{
		r1 = a0
		r2 = a2
		r3 = a3
		r4 = a4
		r5 = a5
		ACCU = Scope[1][1438](r1, r2, r3, r4, r5)
	}
	return ACCU
}
function func_unknown_822976(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[944][6] = a0
	Scope[944][5] = a1
	Scope[944][4] = a2
	Scope[944][3] = a3
	Scope[944][2] = a4
	ACCU = Scope[944][3]["dereference"]
	if (Scope[944][3]["dereference"])
	{
		ACCU = Scope[1][1426]["stat"]
	}
	else
	{
		ACCU = Scope[1][1426]["lstat"]
	}
	r1 = ACCU
	ACCU = r1(Scope[944][5], func_unknown_823023)
	return undefined
}
function func_unknown_823023(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[944][2](a0)
	}
	else
	{
		r0 = a1["isDirectory"]
		ACCU = r0()
		if (r0())
		{
			r1 = a1
			ACCU = Scope[1][1445](r1, Scope[944][6], Scope[944][5], Scope[944][4], Scope[944][3], Scope[944][2])
		}
		else
		{
			r0 = a1["isFile"]
			if (r0())
			r0 = a1["isCharacterDevice"]
				|| (r0())
			r0 = a1["isBlockDevice"]
				|| (r0())
			{
				r1 = a1
				ACCU = Scope[1][1436](r1, Scope[944][6], Scope[944][5], Scope[944][4], Scope[944][3], Scope[944][2])
			}
			else
			{
				r0 = a1["isSymbolicLink"]
				if (r0())
				{
					ACCU = Scope[1][1450](Scope[944][6], Scope[944][5], Scope[944][4], Scope[944][3], Scope[944][2])
				}
				else
				{
					r0 = a1["isSocket"]
					if (r0())
					{
						r2 = "Cannot copy a socket file:"
						r2 = (r2 + String(Scope[944][5]))
						ACCU = Error
						r1 = new Error(r2)
						ACCU = Scope[944][2](r1)
					}
					else
					{
						r0 = a1["isFIFO"]
						if (r0())
						{
							r2 = "Cannot copy a FIFO pipe:"
							r2 = (r2 + String(Scope[944][5]))
							ACCU = Error
							r1 = new Error(r2)
							ACCU = Scope[944][2](r1)
						}
						else
						{
							r2 = "Unknown file:"
							r2 = (r2 + String(Scope[944][5]))
							ACCU = Error
							r1 = new Error(r2)
							ACCU = Scope[944][2](r1)
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_822906(a0, a1, a2, a3, a4)
{
	ACCU = a3[<invalid-map:746c6966]
	if (a3[<invalid-map:746c6966])
	{
		r2 = a0
		r3 = a1
		r4 = a2
		r5 = a3
		r6 = a4
		ACCU = Scope[1][1433](Scope[1][1435], r2, r3, r4, r5, r6)
	}
	else
	{
		r1 = a0
		r2 = a1
		r3 = a2
		r4 = a3
		r5 = a4
		ACCU = Scope[1][1435](r1, r2, r3, r4, r5)
	}
	return ACCU
}
function func_unknown_822814(a0, a1, a2, a3, a4, a5)
{
	r0 = Scope[1]
	Scope[945][7] = a0
	Scope[945][6] = a1
	Scope[945][5] = a2
	Scope[945][4] = a3
	Scope[945][3] = a4
	Scope[945][2] = a5
	r4 = Scope[945][3][<invalid-map:746c6966](Scope[945][5], Scope[945][4])
	r2 = Promise["resolve"](r4)
	r1 = r2["then"]
	ACCU = r1(func_unknown_822864, func_unknown_822886)
	return undefined
}
function func_unknown_822886(a0)
{
	return Scope[945][2](a0)
}
function func_unknown_822864(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[945][7](Scope[945][6], Scope[945][5], Scope[945][4], Scope[945][3], Scope[945][2])
	}
	else
	{
		ACCU = Scope[945][2]()
	}
	return ACCU
}
function func_unknown_822681(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[946][6] = a0
	Scope[946][5] = a1
	Scope[946][4] = a2
	Scope[946][3] = a3
	Scope[946][2] = a4
	Scope[946][7] = null
	Scope[946][7] = Scope[1][1427]["dirname"](Scope[946][4])
	ACCU = Scope[1][1429](Scope[946][7], func_unknown_822720)
	return undefined
}
function func_unknown_822720(a0, a1)
{
	if (a0)
	{
		return Scope[946][2](a0)
	}
	if (a1)
	{
		return Scope[1][1435](Scope[946][6], Scope[946][5], Scope[946][4], Scope[946][3], Scope[946][2])
	}
	ACCU = Scope[1][1428](Scope[946][7], func_unknown_822776)
	return undefined
}
function func_unknown_822776(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[946][2](a0)
	}
	else
	{
		ACCU = Scope[1][1435](Scope[946][6], Scope[946][5], Scope[946][4], Scope[946][3], Scope[946][2])
	}
	return ACCU
}
function func_unknown_822070(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[947][5] = a0
	Scope[947][4] = a1
	Scope[947][3] = a2
	Scope[947][2] = a3
	if (typeof(Scope[947][3]) == "function")
		&& (!Scope[947][2])
	{
		Scope[947][2] = Scope[947][3]
		Scope[947][3] = {}
	}
	else
	{
		if (typeof(Scope[947][3]) == "function")
		{
			{<invalid-map:746c6966: <uninitialized_value}[<invalid-map:746c6966] = Scope[947][3]
			Scope[947][3] = {<invalid-map:746c6966: <uninitialized_value}
		}
	}
	ACCU = Scope[947][2]
	if (!Scope[947][2])
	{
		ACCU = func_unknown_822166
	}
	Scope[947][2] = ACCU
	if (!Scope[947][3])
	{
	}
	Scope[947][3] = {}
	r2 = "clobber"
	ACCU = r2 in Scope[947][3]
	if (r2 in Scope[947][3])
	{
		ACCU = Scope[947][3]["clobber"]
		//ToBoolean
	}
	else
	{
		ACCU = true
	}
	Scope[947][3]["clobber"] = ACCU
	r2 = "overwrite"
	ACCU = r2 in Scope[947][3]
	if (r2 in Scope[947][3])
	{
		ACCU = Scope[947][3]["overwrite"]
		//ToBoolean
	}
	else
	{
		ACCU = Scope[947][3]["clobber"]
	}
	Scope[947][3]["overwrite"] = ACCU
	if (Scope[947][3]["preserveTimestamps"])
	{
		if (process["arch"] === "ia32")
		{
			r3 = "Using the preserveTimestamps option in 32-bit node is not recommended;\n\n\x09see https://github.com/jprichardson/node-fs-extra/issues/269"
			r4 = "Warning"
			r5 = "fs-extra-WARN0001"
			ACCU = process["emitWarning"](r3, r4, r5)
		}
	}
	r5 = "copy"
	ACCU = Scope[1][1431]["checkPaths"](Scope[947][5], Scope[947][4], r5, Scope[947][3], func_unknown_822529)
	return undefined
}
function func_unknown_822529(a0, a1)
{
	r1 = Scope[947]
	Scope[948][2] = null
	if (a0)
	{
		return Scope[947][2](a0)
	}
	r0 = a1["srcStat"]
	Scope[948][2] = a1["destStat"]
	r7 = "copy"
	r5 = r0
	ACCU = Scope[1][1431]["checkParentPaths"](Scope[947][5], r5, Scope[947][4], r7, func_unknown_822617)
	return undefined
}
function func_unknown_822617(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[947][2](a0)
	}
	else
	{
		ACCU = Scope[947][3][<invalid-map:746c6966]
		if (Scope[947][3][<invalid-map:746c6966])
		{
			ACCU = Scope[1][1433](Scope[1][1432], Scope[948][2], Scope[947][5], Scope[947][4], Scope[947][3], Scope[947][2])
		}
		else
		{
			ACCU = Scope[1][1432](Scope[948][2], Scope[947][5], Scope[947][4], Scope[947][3], Scope[947][2])
		}
	}
	return ACCU
}
function func_unknown_822166()
{
	return undefined
}
function func_unknown_821798(a0, a1, a2)
{
	r0 = "Cannot"
	r0 = (r0 + String(a2))
	r0 = (r0 + " '")
	r0 = (r0 + String(a0))
	r0 = (r0 + "' to a subdirectory of itself, '")
	r0 = (r0 + String(a1))
	return (r0 + "'.")
}
function func_unknown_821648(a0, a1)
{
	r1 = Scope[1]
	Scope[949][2] = null
	r4 = Scope[1][1417]["resolve"](a0)
	r3 = r4[<invalid-map:696c7073]
	r3 = r3(Scope[1][1417]["sep"])
	r2 = r3[<invalid-map:746c6966]
	r0 = r2(func_unknown_821697)
	r4 = Scope[1][1417]["resolve"](a1)
	r3 = r4[<invalid-map:696c7073]
	r3 = r3(Scope[1][1417]["sep"])
	r2 = r3[<invalid-map:746c6966]
	Scope[949][2] = r2(func_unknown_821740)
	r2 = r0[<invalid-map:75646572]
	return r2(func_unknown_821762, true)
}
function func_unknown_821762(a0, a1, a2)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[949][2][a2] === a1
	}
	return ACCU
}
function func_unknown_821740(a0)
{
	return a0
}
function func_unknown_821697(a0)
{
	return a0
}
function func_unknown_821581(a0, a1)
{
	ACCU = a1["ino"]
	if (a1["ino"])
	{
		ACCU = a1["dev"]
		if (a1["dev"])
		{
			r0 = a1["ino"]
			if (r0 === a0["ino"])
			{
				r0 = a1["dev"]
				ACCU = r0 === a0["dev"]
			}
		}
	}
	return ACCU
}
function func_unknown_821319(a0, a1, a2, a3)
{
	r5 = Scope[1][1417]["dirname"](a0)
	r0 = Scope[1][1417]["resolve"](r5)
	r5 = Scope[1][1417]["dirname"](a2)
	r1 = Scope[1][1417]["resolve"](r5)
	if (r1 === r0)
	r4 = Scope[1][1417][<invalid-map:73726170](r1)
		|| (r1 === r4["root"])
	{
		return undefined
	}
	ACCU = undefined
	r2 = undefined
	r3 = <context>
	try
	{
		ACCU = Scope[1][1416]["statSync"](r1, {"bigint": <true})
		r2 = Scope[1][1416]["statSync"](r1, {"bigint": <true})
	}
	catch
	{
		r4 = ACCU
		ACCU = null
		r4 = Scope[1]
		if (Scope[950][2]["code"] === "ENOENT")
		{
			return undefined
		}
		throw Scope[950][2]
	}
	if (Scope[1][1423](a1, r2))
	{
		r5 = a0
		r6 = a2
		r7 = a3
		r4 = Scope[1][1425](r5, r6, r7)
		ACCU = Error
		throw new Error(r4)
	}
	r4 = a0
	r5 = a1
	r6 = r1
	r7 = a3
	return Scope[1][1422](r4, r5, r6, r7)
}
function func_unknown_821087(a0, a1, a2, a3, a4)
{
	r1 = Scope[1]
	Scope[951][6] = a0
	Scope[951][5] = a1
	Scope[951][4] = a2
	Scope[951][3] = a3
	Scope[951][2] = a4
	Scope[951][7] = null
	r4 = Scope[1][1417]["dirname"](Scope[951][6])
	r0 = Scope[1][1417]["resolve"](r4)
	r4 = Scope[1][1417]["dirname"](Scope[951][4])
	Scope[951][7] = Scope[1][1417]["resolve"](r4)
	if (Scope[951][7] === r0)
	r3 = Scope[1][1417][<invalid-map:73726170](Scope[951][7])
		|| (Scope[951][7] === r3["root"])
	{
		return Scope[951][2]()
	}
	ACCU = Scope[1][1416]["stat"](Scope[951][7], {"bigint": <true}, func_unknown_821225)
	return undefined
}
function func_unknown_821225(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		r0 = a0["code"]
		ACCU = r0 === "ENOENT"
		if (r0 === "ENOENT")
		{
			ACCU = Scope[951][2]()
		}
		else
		{
			ACCU = Scope[951][2](a0)
		}
	}
	else
	{
		ACCU = Scope[1][1423](Scope[951][5], a1)
		if (Scope[1][1423](Scope[951][5], a1))
		{
			r2 = Scope[1][1425](Scope[951][6], Scope[951][4], Scope[951][3])
			ACCU = Error
			r1 = new Error(r2)
			ACCU = Scope[951][2](r1)
		}
		else
		{
			ACCU = Scope[1][1421](Scope[951][6], Scope[951][5], Scope[951][7], Scope[951][3], Scope[951][2])
		}
	}
	return ACCU
}
function func_unknown_820485(a0, a1, a2, a3)
{
	r5 = a0
	r6 = a1
	r7 = a3
	r4 = Scope[1][1420](r5, r6, r7)
	r0 = r4["srcStat"]
	r1 = r4["destStat"]
	if (r4["destStat"])
	{
		if (Scope[1][1423](r0, r1))
		{
			r2 = Scope[1][1417]["basename"](a0)
			r3 = Scope[1][1417]["basename"](a1)
			if (a2 === "move")
			{
				if (!r2 === r3)
				{
					r4 = r2[<invalid-map:6f4c6f74]
					r4 = r4()
					r5 = r3[<invalid-map:6f4c6f74]
					if (r4 === r5())
					{
						{"srcStat": <uninitialized_value, "destStat": <uninitialized_value, "isChangingCase": <true}["srcStat"] = r0
						{"srcStat": <uninitialized_value, "destStat": <uninitialized_value, "isChangingCase": <true}["destStat"] = r1
						return {"srcStat": <uninitialized_value, "destStat": <uninitialized_value, "isChangingCase": <true}
					}
				}
			}
			r5 = "Source and destination must not be the same."
			ACCU = Error
			throw new Error(r5)
		}
		r4 = r0["isDirectory"]
		if (r4())
		{
			r4 = r1["isDirectory"]
			if (!r4())
			{
				r5 = "Cannot overwrite non-directory '"
				r5 = (r5 + String(a1))
				r5 = (r5 + "' with directory '")
				r5 = (r5 + String(a0))
				r5 = (r5 + "'.")
				ACCU = Error
				throw new Error(r5)
			}
		}
		r4 = r0["isDirectory"]
		if (!r4())
		{
			r4 = r1["isDirectory"]
			if (r4())
			{
				r5 = "Cannot overwrite directory '"
				r5 = (r5 + String(a1))
				r5 = (r5 + "' with non-directory '")
				r5 = (r5 + String(a0))
				r5 = (r5 + "'.")
				ACCU = Error
				throw new Error(r5)
			}
		}
	}
	r4 = r0["isDirectory"]
	if (r4())
	{
		if (Scope[1][1424](a0, a1))
		{
			r6 = a0
			r7 = a1
			r8 = a2
			r5 = Scope[1][1425](r6, r7, r8)
			ACCU = Error
			throw new Error(r5)
		}
	}
	{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["srcStat"] = r0
	{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["destStat"] = r1
	return {"srcStat": <uninitialized_value, "destStat": <uninitialized_value}
}
function func_unknown_819823(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[952][5] = a0
	Scope[952][4] = a1
	Scope[952][3] = a2
	Scope[952][2] = a4
	r1 = Scope[1][1418]["callbackify"](Scope[1][1419])
	r4 = a3
	ACCU = r1(Scope[952][5], Scope[952][4], r4, func_unknown_819860)
	return undefined
}
function func_unknown_819860(a0, a1)
{
	if (a0)
	{
		return Scope[952][2](a0)
	}
	r0 = a1["srcStat"]
	r1 = a1["destStat"]
	if (a1["destStat"])
	{
		if (Scope[1][1423](r0, r1))
		{
			r2 = Scope[1][1417]["basename"](Scope[952][5])
			r3 = Scope[1][1417]["basename"](Scope[952][4])
			if (Scope[952][3] === "move")
				&& (!r2 === r3)
			r4 = r2[<invalid-map:6f4c6f74]
			r4 = r4()
			r5 = r3[<invalid-map:6f4c6f74]
			ACCU = r4 === r5()
				&& (r4 === r5())
			{
				{"srcStat": <uninitialized_value, "destStat": <uninitialized_value, "isChangingCase": <true}["srcStat"] = r0
				{"srcStat": <uninitialized_value, "destStat": <uninitialized_value, "isChangingCase": <true}["destStat"] = r1
				ACCU = Scope[952][2](null, {"srcStat": <uninitialized_value, "destStat": <uninitialized_value, "isChangingCase": <true})
			}
			else
			{
				r6 = "Source and destination must not be the same."
				ACCU = Error
				r5 = new Error(r6)
				ACCU = Scope[952][2](r5)
			}
			return ACCU
		}
		r4 = r0["isDirectory"]
		if (r4())
		{
			r4 = r1["isDirectory"]
			if (!r4())
			{
				r6 = "Cannot overwrite non-directory '"
				r6 = (r6 + String(Scope[952][4]))
				r6 = (r6 + "' with directory '")
				r6 = (r6 + String(Scope[952][5]))
				r6 = (r6 + "'.")
				ACCU = Error
				r5 = new Error(r6)
				return Scope[952][2](r5)
			}
		}
		r4 = r0["isDirectory"]
		if (!r4())
		{
			r4 = r1["isDirectory"]
			if (r4())
			{
				r6 = "Cannot overwrite directory '"
				r6 = (r6 + String(Scope[952][4]))
				r6 = (r6 + "' with non-directory '")
				r6 = (r6 + String(Scope[952][5]))
				r6 = (r6 + "'.")
				ACCU = Error
				r5 = new Error(r6)
				return Scope[952][2](r5)
			}
		}
	}
	r4 = r0["isDirectory"]
	if (r4())
	ACCU = Scope[1][1424](Scope[952][5], Scope[952][4])
		&& (Scope[1][1424](Scope[952][5], Scope[952][4]))
	{
		r6 = Scope[1][1425](Scope[952][5], Scope[952][4], Scope[952][3])
		ACCU = Error
		r5 = new Error(r6)
		ACCU = Scope[952][2](r5)
	}
	else
	{
		{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["srcStat"] = r0
		{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["destStat"] = r1
		ACCU = Scope[952][2](null, {"srcStat": <uninitialized_value, "destStat": <uninitialized_value})
	}
	return ACCU
}
function func_unknown_819598(a0, a1, a2)
{
	r0 = undefined
	ACCU = a2["dereference"]
	if (a2["dereference"])
	{
		ACCU = func_unknown_819634
	}
	else
	{
		ACCU = func_unknown_819664
	}
	r1 = ACCU
	ACCU = r1(a0)
	r2 = r1(a0)
	r3 = <context>
	try
	{
		ACCU = r1(a1)
		r0 = r1(a1)
	}
	catch
	{
		r4 = ACCU
		ACCU = null
		r4 = Scope[1]
		if (Scope[953][2]["code"] === "ENOENT")
		{
			{"srcStat": <uninitialized_value, "destStat": null}["srcStat"] = r2
			return {"srcStat": <uninitialized_value, "destStat": null}
		}
		throw Scope[953][2]
	}
	{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["srcStat"] = r2
	{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["destStat"] = r0
	return {"srcStat": <uninitialized_value, "destStat": <uninitialized_value}
}
function func_unknown_819664(a0)
{
	return Scope[1][1416]["lstatSync"](a0, {"bigint": <true})
}
function func_unknown_819634(a0)
{
	return Scope[1][1416]["statSync"](a0, {"bigint": <true})
}
function func_unknown_819379(a0, a1, a2)
{
	ACCU = a2["dereference"]
	if (a2["dereference"])
	{
		ACCU = func_unknown_819409
	}
	else
	{
		ACCU = func_unknown_819435
	}
	r0 = ACCU
	[0, 0][0] = r0(a0)
	r7 = r0(a1)
	r6 = r7[<invalid-map:63746163]
	[0, 0][1] = r6(func_unknown_819498)
	r2 = Promise[<invalid-map:6c6c61]([0, 0])
	r1 = r2["then"]
	return r1(func_unknown_819552)
}
function func_unknown_819552(a0)
{
	r4 = GetIterator(a0)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r8 = null
	r2 = a0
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
	{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["srcStat"] = r0
	{"srcStat": <uninitialized_value, "destStat": <uninitialized_value}["destStat"] = r1
	return {"srcStat": <uninitialized_value, "destStat": <uninitialized_value}
}
function func_unknown_819498(a0)
{
	r0 = a0["code"]
	if (r0 === "ENOENT")
	{
		return null
	}
	throw a0
}
function func_unknown_819435(a0)
{
	return Scope[1][1416]["lstat"](a0, {"bigint": <true})
}
function func_unknown_819409(a0)
{
	return Scope[1][1416]["stat"](a0, {"bigint": <true})
}
function func_unknown_819218(a0, a1, a2)
{
	r4 = "r+"
	r0 = Scope[1][1415]["openSync"](a0, r4)
	r3 = r0
	r4 = a1
	r5 = a2
	ACCU = Scope[1][1415]["futimesSync"](r3, r4, r5)
	return Scope[1][1415]["closeSync"](r0)
}
function func_unknown_819104(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[954][4] = a1
	Scope[954][3] = a2
	Scope[954][2] = a3
	r4 = "r+"
	r3 = a0
	ACCU = Scope[1][1415][<undefined](r3, r4, func_unknown_819129)
	return undefined
}
function func_unknown_819129(a0, a1)
{
	r0 = Scope[954]
	Scope[955][2] = a1
	if (a0)
	{
		return Scope[954][2](a0)
	}
	ACCU = Scope[1][1415]["futimes"](Scope[955][2], Scope[954][4], Scope[954][3], func_unknown_819171)
	return undefined
}
function func_unknown_819171(a0)
{
	r0 = Scope[955]
	Scope[956][2] = a0
	ACCU = Scope[1][1415][<undefined](Scope[955][2], func_unknown_819186)
	return undefined
}
function func_unknown_819186(a0)
{
	if (Scope[954][2])
	{
		ACCU = Scope[956][2]
		if (!Scope[956][2])
		{
			ACCU = a0
		}
		r1 = ACCU
		ACCU = Scope[954][2](r1)
	}
	return undefined
}
function func_unknown_818974(a0)
{
	r2 = Scope[1][1414]["access"](a0)
	r1 = r2["then"]
	r1 = r1(func_unknown_819003)
	r0 = r1[<invalid-map:63746163]
	return r0(func_unknown_819017)
}
function func_unknown_819017()
{
	return false
}
function func_unknown_819003()
{
	return true
}
function func_unknown_816572()
{
	ACCU = <undefined(Scope[1][1407])
	Scope[1][1407] = undefined
	if (!Scope[1][1397][Scope[1][1401]]["length"] === 0)
	{
		r0 = Scope[1][1397][Scope[1][1401]][<invalid-map:66696873]()
		r1 = r0[0]
		r2 = r0[1]
		r3 = r0[2]
		r4 = r0[3]
		r5 = r0[4]
		if (r4 == undefined)
		{
			r11 = "RETRY"
			r12 = r1["name"]
			r13 = r2
			ACCU = Scope[1][1403](r11, r12, r13)
			r10 = r1["apply"]
			ACCU = r10(null, r2)
		}
		else
		{
			r10 = Date[<invalid-map:776f6e]()
			r10 = (r10 - r4)
			if (r10 >= 60000)
			{
				r11 = "TIMEOUT"
				r12 = r1["name"]
				r13 = r2
				ACCU = Scope[1][1403](r11, r12, r13)
				r10 = r2[<invalid-map:706f70]
				r6 = r10()
				if (typeof(r10()) == "function")
				{
					r10 = r6[<invalid-map:6c6c6163]
					ACCU = r10(null, r3)
				}
			}
			else
			{
				r10 = Date[<invalid-map:776f6e]()
				r7 = (r10 - r5)
				r12 = (r5 - r4)
				r8 = <invalid-map:6874614d[<invalid-map:78616d](r12, 1)
				r12 = (r8 * 1.2)
				r9 = <invalid-map:6874614d[<invalid-map:6e696d](r12, 100)
				if (r7 >= r9)
				{
					r11 = "RETRY"
					r12 = r1["name"]
					r13 = r2
					ACCU = Scope[1][1403](r11, r12, r13)
					r10 = r1["apply"]
					r13 = r2[<invalid-map:636e6f63]
					[0][0] = r4
					r13 = r13([0])
					ACCU = r10(null, r13)
				}
				else
				{
					ACCU = Scope[1][1397][Scope[1][1401]][<invalid-map:68737570](r0)
				}
			}
		}
		if (Scope[1][1407] === undefined)
		{
			Scope[1][1407] = <undefined(Scope[1][1409], 0)
		}
	}
	return undefined
}
function func_unknown_816456()
{
	r0 = Date[<invalid-map:776f6e]()
	r1 = 0
	while (true)
	{
		if (!r1 < Scope[1][1397][Scope[1][1401]]["length"]) break
		if (!Scope[1][1397][Scope[1][1401]][r1]["length"] > 2) continue
		Scope[1][1397][Scope[1][1401]][r1][3] = r0
		Scope[1][1397][Scope[1][1401]][r1][4] = r0
		ACCU = r0
		r1++
		r1 = r1
	}
	ACCU = Scope[1][1409]()
	return undefined
}
function func_unknown_816385(a0)
{
	r1 = "ENQUEUE"
	r2 = a0[0]
	r2 = r2["name"]
	r3 = a0[1]
	ACCU = Scope[1][1403](r1, r2, r3)
	ACCU = Scope[1][1397][Scope[1][1401]][<invalid-map:68737570](a0)
	ACCU = Scope[1][1409]()
	return undefined
}
function func_unknown_813102(a0)
{
	r10 = Scope[1]
	Scope[957][2] = a0
	Scope[957][13] = func_unknown_815496
	Scope[957][14] = func_unknown_815760
	Scope[957][16] = func_unknown_816115
	ACCU = Scope[1][1398](Scope[957][2])
	Scope[957][2]["gracefulify"] = Scope[1][1405]
	Scope[957][2]["createReadStream"] = func_unknown_816002
	Scope[957][2]["createWriteStream"] = func_unknown_816047
	Scope[957][3] = Scope[957][2]["readFile"]
	Scope[957][2]["readFile"] = func_unknown_813212
	Scope[957][4] = Scope[957][2]["writeFile"]
	Scope[957][2]["writeFile"] = func_unknown_813492
	Scope[957][5] = Scope[957][2]["appendFile"]
	if (Scope[957][5])
	{
		Scope[957][2]["appendFile"] = func_unknown_813789
		ACCU = func_unknown_813789
	}
	Scope[957][6] = Scope[957][2]["copyFile"]
	if (Scope[957][6])
	{
		Scope[957][2]["copyFile"] = func_unknown_814082
		ACCU = func_unknown_814082
	}
	Scope[957][7] = Scope[957][2]["readdir"]
	Scope[957][2]["readdir"] = func_unknown_814383
	Scope[957][8] = /^v[0-5]\./
	r11 = process["version"][<invalid-map:73627573](0, 4)
	if (r11 === "v0.8")
	{
		r5 = Scope[1][1399](Scope[957][2])
		Scope[957][13] = r5["ReadStream"]
		Scope[957][14] = r5["WriteStream"]
	}
	Scope[957][9] = Scope[957][2]["ReadStream"]
	if (Scope[957][9])
	{
		Scope[957][13]["prototype"] = Object[<invalid-map:61657263](Scope[957][9]["prototype"])
		Scope[957][13]["prototype"][<undefined] = func_unknown_815614
		ACCU = func_unknown_815614
	}
	Scope[957][10] = Scope[957][2]["WriteStream"]
	if (Scope[957][10])
	{
		Scope[957][14]["prototype"] = Object[<invalid-map:61657263](Scope[957][10]["prototype"])
		Scope[957][14]["prototype"][<undefined] = func_unknown_815878
		ACCU = func_unknown_815878
	}
	r14 = "ReadStream"
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["get"] = func_unknown_815046
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["set"] = func_unknown_815071
	ACCU = Object["defineProperty"](Scope[957][2], r14, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true})
	r14 = "WriteStream"
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["get"] = func_unknown_815163
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["set"] = func_unknown_815188
	ACCU = Object["defineProperty"](Scope[957][2], r14, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true})
	Scope[957][11] = Scope[957][13]
	r14 = "FileReadStream"
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["get"] = func_unknown_815291
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["set"] = func_unknown_815316
	ACCU = Object["defineProperty"](Scope[957][2], r14, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true})
	Scope[957][12] = Scope[957][14]
	r14 = "FileWriteStream"
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["get"] = func_unknown_815420
	{"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true}["set"] = func_unknown_815445
	ACCU = Object["defineProperty"](Scope[957][2], r14, {"get": <uninitialized_value, "set": <uninitialized_value, "enumerable": <true, "configurable": <true})
	Scope[957][15] = Scope[957][2][<undefined]
	Scope[957][2][<undefined] = Scope[957][16]
	return Scope[957][2]
}
function func_unknown_815445(a0)
{
	Scope[957][12] = a0
	return undefined
}
function func_unknown_815420()
{
	return Scope[957][12]
}
function func_unknown_815316(a0)
{
	Scope[957][11] = a0
	return undefined
}
function func_unknown_815291()
{
	return Scope[957][11]
}
function func_unknown_815188(a0)
{
	Scope[957][14] = a0
	return undefined
}
function func_unknown_815163()
{
	return Scope[957][14]
}
function func_unknown_815071(a0)
{
	Scope[957][13] = a0
	return undefined
}
function func_unknown_815046()
{
	return Scope[957][13]
}
function func_unknown_816115(a0, a1, a2, a3)
{
	r0 = Scope[957]
	Scope[958][2] = func_unknown_816188
	if (typeof(a2) == "function")
	{
		a3 = a2
		a2 = null
	}
	r2 = a0
	r3 = a1
	r4 = a2
	r5 = a3
	return Scope[958][2](r2, r3, r4, r5)
}
function func_unknown_816188(a0, a1, a2, a3, a4)
{
	r0 = Scope[958]
	Scope[959][6] = a0
	Scope[959][5] = a1
	Scope[959][4] = a2
	Scope[959][3] = a3
	Scope[959][2] = a4
	return Scope[957][15](Scope[959][6], Scope[959][5], Scope[959][4], func_unknown_816223)
}
function func_unknown_816223(a0, a1)
{
	r0 = unmapped(a0)
	if (a0)
	r1 = a0["code"]
		&& (r1 === "EMFILE")
	r1 = a0["code"]
		|| (r1 === "ENFILE")
	{
		[0, 0, 0, 0, 0][0] = Scope[958][2]
		[0, 0, 0, 0][0] = Scope[959][6]
		[0, 0, 0, 0][1] = Scope[959][5]
		[0, 0, 0, 0][2] = Scope[959][4]
		[0, 0, 0, 0][3] = Scope[959][3]
		[0, 0, 0, 0, 0][1] = [0, 0, 0, 0]
		[0, 0, 0, 0, 0][2] = a0
		ACCU = Scope[959][2]
		if (!Scope[959][2])
		{
			ACCU = Date[<invalid-map:776f6e]()
		}
		[0, 0, 0, 0, 0][3] = ACCU
		[0, 0, 0, 0, 0][4] = Date[<invalid-map:776f6e]()
		ACCU = Scope[1][1406]([0, 0, 0, 0, 0])
	}
	else
	{
		if (typeof(Scope[959][3]) == "function")
		{
			ACCU = Scope[959][3]["apply"](this, r0)
		}
	}
	return undefined
}
