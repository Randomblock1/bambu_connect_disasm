function func_unknown_833926(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[903][5] = a0
	Scope[903][4] = a1
	Scope[903][3] = a2
	Scope[903][2] = a3
	ACCU = Scope[1][1510](Scope[903][5], Scope[903][4], func_unknown_833943)
	return undefined
}
function func_unknown_833943(a0, a1)
{
	if (a0)
	{
		return Scope[903][2](a0)
	}
	Scope[903][5] = a1["toDst"]
	r1 = a1["toCwd"]
	ACCU = Scope[1][1512](r1, Scope[903][3], func_unknown_833991)
	return undefined
}
function func_unknown_833991(a0, a1)
{
	r0 = Scope[903]
	Scope[904][2] = a1
	Scope[904][3] = null
	if (a0)
	{
		return Scope[903][2](a0)
	}
	Scope[904][3] = Scope[1][1506]["dirname"](Scope[903][4])
	ACCU = Scope[1][1514](Scope[904][3], func_unknown_834043)
	return undefined
}
function func_unknown_834043(a0, a1)
{
	if (a0)
	{
		return Scope[903][2](a0)
	}
	if (a1)
	{
		return Scope[1][1507]["symlink"](Scope[903][5], Scope[903][4], Scope[904][2], Scope[903][2])
	}
	ACCU = Scope[1][1508](Scope[904][3], func_unknown_834105)
	return undefined
}
function func_unknown_834105(a0)
{
	if (a0)
	{
		return Scope[903][2](a0)
	}
	ACCU = Scope[1][1507]["symlink"](Scope[903][5], Scope[903][4], Scope[904][2], Scope[903][2])
	return undefined
}
function func_unknown_833702(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[905][5] = a0
	Scope[905][4] = a1
	Scope[905][3] = a2
	Scope[905][2] = a3
	ACCU = typeof(Scope[905][3]) == "function"
	if (typeof(Scope[905][3]) == "function")
	{
		ACCU = Scope[905][3]
	}
	else
	{
		ACCU = Scope[905][2]
	}
	Scope[905][2] = ACCU
	ACCU = typeof(Scope[905][3]) == "function"
	if (typeof(Scope[905][3]) == "function")
	{
		ACCU = false
	}
	else
	{
		ACCU = Scope[905][3]
	}
	Scope[905][3] = ACCU
	ACCU = Scope[1][1507]["lstat"](Scope[905][4], func_unknown_833778)
	return undefined
}
function func_unknown_833778(a0, a1)
{
	if (!a0)
	r0 = a1["isSymbolicLink"]
		&& (r0())
	{
		[0, 0][0] = Scope[1][1507]["stat"](Scope[905][5])
		[0, 0][1] = Scope[1][1507]["stat"](Scope[905][4])
		r1 = Promise[<invalid-map:6c6c61]([0, 0])
		r0 = r1["then"]
		ACCU = r0(func_unknown_833851)
	}
	else
	{
		ACCU = Scope[1][1516](Scope[905][5], Scope[905][4], Scope[905][3], Scope[905][2])
	}
	return undefined
}
function func_unknown_833851(a0)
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
	if (Scope[1][1515](r0, r1))
	{
		return Scope[905][2](null)
	}
	ACCU = Scope[1][1516](Scope[905][5], Scope[905][4], Scope[905][3], Scope[905][2])
	return undefined
}
function func_unknown_833337(a0, a1)
{
	r0 = undefined
	if (a1)
	{
		return a1
	}
	r1 = <context>
	try
	{
		r0 = Scope[1][1505]["lstatSync"](a0)
	}
	catch
	{
		ACCU = null
		return "file"
	}
	if (r0)
	r1 = r0["isDirectory"]
	ACCU = r1()
		&& (r1())
	{
		ACCU = <invalid-map:726964
	}
	else
	{
		ACCU = "file"
	}
	return ACCU
}
function func_unknown_833149(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[906][3] = a1
	Scope[906][2] = a2
	ACCU = typeof(Scope[906][3]) == "function"
	if (typeof(Scope[906][3]) == "function")
	{
		ACCU = Scope[906][3]
	}
	else
	{
		ACCU = Scope[906][2]
	}
	Scope[906][2] = ACCU
	ACCU = typeof(Scope[906][3]) == "function"
	if (typeof(Scope[906][3]) == "function")
	{
		ACCU = false
	}
	else
	{
		ACCU = Scope[906][3]
	}
	Scope[906][3] = ACCU
	if (Scope[906][3])
	{
		return Scope[906][2](null, Scope[906][3])
	}
	ACCU = Scope[1][1505]["lstat"](a0, func_unknown_833245)
	return undefined
}
function func_unknown_833245(a0, a1)
{
	if (a0)
	{
		r2 = "file"
		return Scope[906][2](null, r2)
	}
	if (a1)
	r0 = a1["isDirectory"]
	ACCU = r0()
		&& (r0())
	{
		ACCU = <invalid-map:726964
	}
	else
	{
		ACCU = "file"
	}
	Scope[906][3] = ACCU
	ACCU = Scope[906][2](null, Scope[906][3])
	return undefined
}
function func_unknown_832742(a0, a1)
{
	r0 = undefined
	if (Scope[1][1502]["isAbsolute"](a0))
	{
		r0 = Scope[1][1503]["existsSync"](a0)
		if (!Scope[1][1503]["existsSync"](a0))
		{
			r4 = "absolute srcpath does not exist"
			ACCU = Error
			throw new Error(r4)
		}
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toCwd"] = a0
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toDst"] = a0
		return {"toCwd": <uninitialized_value, "toDst": <uninitialized_value}
	}
	r1 = Scope[1][1502]["dirname"](a1)
	r2 = Scope[1][1502][<invalid-map:6e696f6a](r1, a0)
	r0 = Scope[1][1503]["existsSync"](r2)
	if (Scope[1][1503]["existsSync"](r2))
	{
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toCwd"] = r2
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toDst"] = a0
		return {"toCwd": <uninitialized_value, "toDst": <uninitialized_value}
	}
	r0 = Scope[1][1503]["existsSync"](a0)
	if (!Scope[1][1503]["existsSync"](a0))
	{
		r4 = "relative srcpath does not exist"
		ACCU = Error
		throw new Error(r4)
	}
	{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toCwd"] = a0
	{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toDst"] = Scope[1][1502]["relative"](r1, a0)
	return {"toCwd": <uninitialized_value, "toDst": <uninitialized_value}
}
function func_unknown_832381(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[907][3] = a0
	Scope[907][2] = a2
	if (Scope[1][1502]["isAbsolute"](Scope[907][3]))
	{
		return Scope[1][1503]["lstat"](Scope[907][3], func_unknown_832427)
	}
	r1 = Scope[907]
	Scope[908][2] = null
	Scope[908][3] = null
	Scope[908][2] = Scope[1][1502]["dirname"](a1)
	Scope[908][3] = Scope[1][1502][<invalid-map:6e696f6a](Scope[908][2], Scope[907][3])
	return Scope[1][1504](Scope[908][3], func_unknown_832569)
}
function func_unknown_832569(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[907][2](a0)
	}
	else
	{
		ACCU = a1
		if (a1)
		{
			{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toCwd"] = Scope[908][3]
			{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toDst"] = Scope[907][3]
			ACCU = Scope[907][2](null, {"toCwd": <uninitialized_value, "toDst": <uninitialized_value})
		}
		else
		{
			ACCU = Scope[1][1503]["lstat"](Scope[907][3], func_unknown_832622)
		}
	}
	return ACCU
}
function func_unknown_832622(a0)
{
	ACCU = a0
	if (a0)
	{
		r2 = a0["message"]
		r1 = r2[<invalid-map:6c706572]
		r3 = "lstat"
		r4 = "ensureSymlink"
		a0["message"] = r1(r3, r4)
		ACCU = Scope[907][2](a0)
	}
	else
	{
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toCwd"] = Scope[907][3]
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toDst"] = Scope[1][1502]["relative"](Scope[908][2], Scope[907][3])
		ACCU = Scope[907][2](null, {"toCwd": <uninitialized_value, "toDst": <uninitialized_value})
	}
	return ACCU
}
function func_unknown_832427(a0)
{
	ACCU = a0
	if (a0)
	{
		r2 = a0["message"]
		r1 = r2[<invalid-map:6c706572]
		r3 = "lstat"
		r4 = "ensureSymlink"
		a0["message"] = r1(r3, r4)
		ACCU = Scope[907][2](a0)
	}
	else
	{
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toCwd"] = Scope[907][3]
		{"toCwd": <uninitialized_value, "toDst": <uninitialized_value}["toDst"] = Scope[907][3]
		ACCU = Scope[907][2](null, {"toCwd": <uninitialized_value, "toDst": <uninitialized_value})
	}
	return ACCU
}
function func_unknown_832052(a0, a1)
{
	ACCU = undefined
	r0 = undefined
	try
	{
		ACCU = Scope[1][1498]["lstatSync"](a1)
		r0 = Scope[1][1498]["lstatSync"](a1)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	r3 = <context>
	try
	{
		r2 = Scope[1][1498]["lstatSync"](a0)
		ACCU = r0
		if (r0)
		{
			if (Scope[1][1501](r2, r0))
			{
				return undefined
			}
		}
	}
	catch
	{
		r4 = ACCU
		ACCU = null
		r4 = Scope[1]
		r8 = "lstat"
		r9 = "ensureLink"
		Scope[909][2]["message"] = Scope[909][2]["message"][<invalid-map:6c706572](r8, r9)
		throw Scope[909][2]
	}
	r1 = Scope[1][1497]["dirname"](a1)
	if (!Scope[1][1498]["existsSync"](r1))
	{
		ACCU = Scope[1][1499]["mkdirsSync"](r1)
	}
	return Scope[1][1498]["linkSync"](a0, a1)
}
function func_unknown_831721(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[910][4] = a0
	Scope[910][3] = a1
	Scope[910][2] = a2
	Scope[910][5] = func_unknown_831739
	ACCU = Scope[1][1498]["lstat"](Scope[910][3], func_unknown_831799)
	return undefined
}
function func_unknown_831799(a0, a1)
{
	r0 = Scope[910]
	Scope[911][2] = a1
	ACCU = Scope[1][1498]["lstat"](Scope[910][4], func_unknown_831818)
	return undefined
}
function func_unknown_831818(a0, a1)
{
	r0 = Scope[911]
	Scope[912][2] = null
	if (a0)
	{
		r3 = a0["message"]
		r2 = r3[<invalid-map:6c706572]
		r4 = "lstat"
		r5 = "ensureLink"
		a0["message"] = r2(r4, r5)
		return Scope[910][2](a0)
	}
	if (Scope[911][2])
	{
		if (Scope[1][1501](a1, Scope[911][2]))
		{
			return Scope[910][2](null)
		}
	}
	Scope[912][2] = Scope[1][1497]["dirname"](Scope[910][3])
	ACCU = Scope[1][1500](Scope[912][2], func_unknown_831949)
	return undefined
}
function func_unknown_831949(a0, a1)
{
	if (a0)
	{
		return Scope[910][2](a0)
	}
	if (a1)
	{
		return Scope[910][5](Scope[910][4], Scope[910][3])
	}
	ACCU = Scope[1][1499]["mkdirs"](Scope[912][2], func_unknown_832005)
	return undefined
}
function func_unknown_832005(a0)
{
	if (a0)
	{
		return Scope[910][2](a0)
	}
	ACCU = Scope[910][5](Scope[910][4], Scope[910][3])
	return undefined
}
function func_unknown_831739(a0, a1)
{
	r2 = a0
	r3 = a1
	ACCU = Scope[1][1498][<invalid-map:6b6e696c](r2, r3, func_unknown_831757)
	return undefined
}
function func_unknown_831757(a0)
{
	if (a0)
	{
		return Scope[910][2](a0)
	}
	ACCU = Scope[910][2](null)
	return undefined
}
function func_unknown_831362(a0)
{
	r0 = undefined
	try
	{
		r0 = Scope[1][1495]["statSync"](a0)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (r0)
	{
		r2 = r0["isFile"]
		if (r2())
		{
			return undefined
		}
	}
	ACCU = Scope[1][1494]["dirname"](a0)
	r1 = Scope[1][1494]["dirname"](a0)
	r2 = <context>
	try
	{
		r4 = Scope[1][1495]["statSync"](r1)
		r3 = r4["isDirectory"]
		ACCU = r3()
		if (!r3())
		{
			ACCU = Scope[1][1495]["readdirSync"](r1)
		}
	}
	catch
	{
		r3 = ACCU
		ACCU = null
		r3 = Scope[1]
		if (Scope[913][2])
			&& (Scope[913][2]["code"] === "ENOENT")
		{
			ACCU = Scope[1][1496]["mkdirsSync"](r1)
		}
		else
		{
			throw Scope[913][2]
		}
		ACCU = Scope[1]
	}
	r5 = ""
	ACCU = Scope[1][1495]["writeFileSync"](a0, r5)
	return undefined
}
function func_unknown_831066(a0, a1)
{
	r0 = Scope[1]
	Scope[914][3] = a0
	Scope[914][2] = a1
	Scope[914][4] = func_unknown_831082
	ACCU = Scope[1][1495]["stat"](Scope[914][3], func_unknown_831140)
	return undefined
}
function func_unknown_831140(a0, a1)
{
	r0 = Scope[914]
	Scope[915][2] = null
	if (!a0)
	{
		r1 = a1["isFile"]
		if (r1())
		{
			return Scope[914][2]()
		}
	}
	Scope[915][2] = Scope[1][1494]["dirname"](Scope[914][3])
	ACCU = Scope[1][1495]["stat"](Scope[915][2], func_unknown_831209)
	return undefined
}
function func_unknown_831209(a0, a1)
{
	if (a0)
	{
		r0 = a0["code"]
		ACCU = r0 === "ENOENT"
		if (r0 === "ENOENT")
		{
			ACCU = Scope[1][1496]["mkdirs"](Scope[915][2], func_unknown_831259)
		}
		else
		{
			ACCU = Scope[914][2](a0)
		}
		return ACCU
	}
	r0 = a1["isDirectory"]
	if (r0())
	{
		ACCU = Scope[914][4]()
	}
	else
	{
		ACCU = Scope[1][1495]["readdir"](Scope[915][2], func_unknown_831324)
	}
	return undefined
}
function func_unknown_831324(a0)
{
	if (a0)
	{
		return Scope[914][2](a0)
	}
	return undefined
}
function func_unknown_831259(a0)
{
	if (a0)
	{
		return Scope[914][2](a0)
	}
	ACCU = Scope[914][4]()
	return undefined
}
function func_unknown_831082()
{
	r3 = ""
	ACCU = Scope[1][1495]["writeFile"](Scope[914][3], r3, func_unknown_831103)
	return undefined
}
function func_unknown_831103(a0)
{
	if (a0)
	{
		return Scope[914][2](a0)
	}
	ACCU = Scope[914][2]()
	return undefined
}
function func_unknown_830835(a0)
{
	r1 = Scope[1]
	Scope[916][2] = a0
	r0 = undefined
	r2 = <context>
	try
	{
		r0 = Scope[1][1490]["readdirSync"](Scope[916][2])
	}
	catch
	{
		ACCU = null
		return Scope[1][1492]["mkdirsSync"](Scope[916][2])
	}
	r2 = r0[<invalid-map:45726f66]
	ACCU = r2(func_unknown_830909)
	return undefined
}
function func_unknown_830909(a0)
{
	a0 = Scope[1][1491][<invalid-map:6e696f6a](Scope[916][2], a0)
	ACCU = Scope[1][1493]["removeSync"](a0)
	return undefined
}
function func_unknown_830529(a0)
{
	if (Scope[1][1488]["rmSync"])
	{
		return Scope[1][1488]["rmSync"](a0, {"recursive": <true, "force": <true})
	}
	ACCU = Scope[1][1489]["sync"](a0)
	return undefined
}
function func_unknown_830453(a0, a1)
{
	if (Scope[1][1488]["rm"])
	{
		r2 = a0
		r4 = a1
		return Scope[1][1488]["rm"](r2, {"recursive": <true, "force": <true}, r4)
	}
	ACCU = Scope[1][1489](a0, a1)
	return undefined
}
function func_unknown_830201(a0, a1)
{
	r1 = Scope[1]
	Scope[917][3] = a0
	Scope[917][2] = a1
	ACCU = Scope[1][1476](Scope[917][3])
	ACCU = Scope[1][1476](Scope[917][2])
	r3 = Scope[917][2]["readdirSync"](Scope[917][3])
	r2 = r3[<invalid-map:45726f66]
	ACCU = r2(func_unknown_830247)
	if (Scope[1][1477])
	{
		r0 = Date[<invalid-map:776f6e]()
		while (true)
		{
			r2 = <context>
			try
			{
				return Scope[917][2]["rmdirSync"](Scope[917][3], Scope[917][2])
			}
			catch {}
			ACCU = null
			r3 = Date[<invalid-map:776f6e]()
			r3 = (r3 - r0)
			if (!r3 < 500) break
		}
	}
	else
	{
		return Scope[917][2]["rmdirSync"](Scope[917][3], Scope[917][2])
	}
	return undefined
}
function func_unknown_830247(a0)
{
	r1 = Scope[1][1475][<invalid-map:6e696f6a](Scope[917][3], a0)
	return Scope[1][1485](r1, Scope[917][2])
}
function func_unknown_830008(a0, a1, a2)
{
	ACCU = Scope[1][1476](a0)
	ACCU = Scope[1][1476](a1)
	r0 = <context>
	try
	{
		r1 = a1["rmdirSync"]
		ACCU = r1(a0)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		if (Scope[918][2]["code"] === "ENOTDIR")
		{
			throw a2
		}
		if (Scope[918][2]["code"] === "ENOTEMPTY")
			|| (Scope[918][2]["code"] === "EEXIST")
			|| (Scope[918][2]["code"] === "EPERM")
		{
			ACCU = Scope[1][1487](a0, a1)
		}
		else
		{
			if (!Scope[918][2]["code"] === "ENOENT")
			{
				throw Scope[918][2]
			}
		}
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_829504(a0, a1)
{
	r0 = undefined
	if (!a1)
	{
	}
	a1 = {}
	ACCU = Scope[1][1478](a1)
	r3 = "rimraf: missing path"
	ACCU = Scope[1][1476](a0, r3)
	r3 = typeof(a0)
	r4 = "string"
	r5 = "rimraf: path should be a string"
	ACCU = Scope[1][1476]["strictEqual"](r3, r4, r5)
	r3 = "rimraf: missing options"
	ACCU = Scope[1][1476](a1, r3)
	r3 = typeof(a1)
	r4 = "object"
	r5 = "rimraf: options should be object"
	ACCU = Scope[1][1476]["strictEqual"](r3, r4, r5)
	r1 = <context>
	try
	{
		r2 = a1["lstatSync"]
		ACCU = r2(a0)
		r0 = r2(a0)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1]
		if (Scope[919][2]["code"] === "ENOENT")
		{
			return undefined
		}
		if (Scope[919][2]["code"] === "EPERM")
		{
			if (Scope[1][1477])
			{
				r4 = a0
				r5 = a1
				ACCU = Scope[1][1482](r4, r5, Scope[919][2])
			}
		}
		ACCU = Scope[1]
	}
	r1 = <context>
	try
	{
		if (r0)
		r2 = r0["isDirectory"]
		ACCU = r2()
			&& (r2())
		{
			r3 = a0
			r4 = a1
			ACCU = Scope[1][1486](r3, r4, null)
		}
		else
		{
			r2 = a1["unlinkSync"]
			ACCU = r2(a0)
		}
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1]
		if (Scope[920][2]["code"] === "ENOENT")
		{
			return undefined
		}
		if (Scope[920][2]["code"] === "EPERM")
		{
			ACCU = Scope[1][1477]
			if (Scope[1][1477])
			{
				r4 = a0
				r5 = a1
				ACCU = Scope[1][1482](r4, r5, Scope[920][2])
			}
			else
			{
				r4 = a0
				r5 = a1
				ACCU = Scope[1][1486](r4, r5, Scope[920][2])
			}
			return ACCU
		}
		if (!Scope[920][2]["code"] === "EISDIR")
		{
			throw Scope[920][2]
		}
		r4 = a0
		r5 = a1
		ACCU = Scope[1][1486](r4, r5, Scope[920][2])
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_829274(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[921][4] = a0
	Scope[921][3] = a1
	Scope[921][2] = a2
	ACCU = Scope[1][1476](Scope[921][4])
	ACCU = Scope[1][1476](Scope[921][3])
	r2 = typeof(Scope[921][2]) == "function"
	ACCU = Scope[1][1476](r2)
	ACCU = Scope[921][3]["readdir"](Scope[921][4], func_unknown_829331)
	return undefined
}
function func_unknown_829331(a0, a1)
{
	r0 = Scope[921]
	Scope[922][2] = null
	Scope[922][3] = null
	if (a0)
	{
		return Scope[921][2](a0)
	}
	Scope[922][2] = a1["length"]
	Scope[922][3] = undefined
	if (Scope[922][2] === 0)
	{
		return Scope[921][3]["rmdir"](Scope[921][4], Scope[921][2])
	}
	r1 = a1[<invalid-map:45726f66]
	ACCU = r1(func_unknown_829412)
	return undefined
}
function func_unknown_829412(a0)
{
	r1 = Scope[1][1475][<invalid-map:6e696f6a](Scope[921][4], a0)
	ACCU = Scope[1][1479](r1, Scope[921][3], func_unknown_829434)
	return undefined
}
function func_unknown_829434(a0)
{
	if (!Scope[922][3])
	{
		if (a0)
		{
			Scope[922][3] = a0
			return Scope[921][2](a0)
		}
		Scope[922][2]--
		Scope[922][2] = Scope[922][2]
		if (Scope[922][2] === 0)
		{
			ACCU = Scope[921][3]["rmdir"](Scope[921][4], Scope[921][2])
		}
	}
	return undefined
}
function func_unknown_829095(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[923][5] = a0
	Scope[923][4] = a1
	Scope[923][3] = a2
	Scope[923][2] = a3
	ACCU = Scope[1][1476](Scope[923][5])
	ACCU = Scope[1][1476](Scope[923][4])
	r2 = typeof(Scope[923][2]) == "function"
	ACCU = Scope[1][1476](r2)
	ACCU = Scope[923][4]["rmdir"](Scope[923][5], func_unknown_829152)
	return undefined
}
function func_unknown_829152(a0)
{
	if (a0)
	r0 = a0["code"]
		&& (r0 === "ENOTEMPTY")
	r0 = a0["code"]
		|| (r0 === "EEXIST")
	r0 = a0["code"]
		|| (r0 === "EPERM")
	{
		ACCU = Scope[1][1484](Scope[923][5], Scope[923][4], Scope[923][2])
	}
	else
	{
		if (a0)
		r0 = a0["code"]
			&& (r0 === "ENOTDIR")
		{
			ACCU = Scope[923][2](Scope[923][3])
		}
		else
		{
			ACCU = Scope[923][2](a0)
		}
	}
	return undefined
}
function func_unknown_828883(a0, a1, a2)
{
	r0 = undefined
	ACCU = Scope[1][1476](a0)
	ACCU = Scope[1][1476](a1)
	r1 = <context>
	try
	{
		r2 = a1["chmodSync"]
		ACCU = r2(a0, 438)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1]
		if (Scope[924][2]["code"] === "ENOENT")
		{
			return undefined
		}
		ACCU = a2
		throw a2
	}
	r1 = <context>
	try
	{
		r2 = a1["statSync"]
		ACCU = r2(a0)
		r0 = r2(a0)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1]
		if (Scope[925][2]["code"] === "ENOENT")
		{
			return undefined
		}
		throw a2
	}
	r1 = r0["isDirectory"]
	if (r1())
	{
		r2 = a0
		r3 = a1
		r4 = a2
		ACCU = Scope[1][1486](r2, r3, r4)
	}
	else
	{
		r1 = a1["unlinkSync"]
		ACCU = r1(a0)
	}
	return undefined
}
function func_unknown_828684(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[926][5] = a0
	Scope[926][4] = a1
	Scope[926][3] = a2
	Scope[926][2] = a3
	ACCU = Scope[1][1476](Scope[926][5])
	ACCU = Scope[1][1476](Scope[926][4])
	r2 = typeof(Scope[926][2]) == "function"
	ACCU = Scope[1][1476](r2)
	ACCU = Scope[926][4]["chmod"](Scope[926][5], 438, func_unknown_828745)
	return undefined
}
function func_unknown_828745(a0)
{
	if (a0)
	{
		r1 = a0["code"]
		ACCU = r1 === "ENOENT"
		if (r1 === "ENOENT")
		{
			ACCU = null
		}
		else
		{
			ACCU = Scope[926][3]
		}
		r1 = ACCU
		ACCU = Scope[926][2](r1)
	}
	else
	{
		ACCU = Scope[926][4]["stat"](Scope[926][5], func_unknown_828788)
	}
	return undefined
}
function func_unknown_828788(a0, a1)
{
	if (a0)
	{
		r1 = a0["code"]
		ACCU = r1 === "ENOENT"
		if (r1 === "ENOENT")
		{
			ACCU = null
		}
		else
		{
			ACCU = Scope[926][3]
		}
		r1 = ACCU
		ACCU = Scope[926][2](r1)
	}
	else
	{
		r0 = a1["isDirectory"]
		if (r0())
		{
			ACCU = Scope[1][1483](Scope[926][5], Scope[926][4], Scope[926][3], Scope[926][2])
		}
		else
		{
			ACCU = Scope[926][4]["unlink"](Scope[926][5], Scope[926][2])
		}
	}
	return undefined
}
function func_unknown_828317(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[927][4] = a0
	Scope[927][3] = a1
	Scope[927][2] = a2
	ACCU = Scope[1][1476](Scope[927][4])
	ACCU = Scope[1][1476](Scope[927][3])
	r2 = typeof(Scope[927][2]) == "function"
	ACCU = Scope[1][1476](r2)
	ACCU = Scope[927][3]["lstat"](Scope[927][4], func_unknown_828372)
	return undefined
}
function func_unknown_828372(a0, a1)
{
	if (a0)
	{
		r0 = a0["code"]
		if (r0 === "ENOENT")
		{
			return Scope[927][2](null)
		}
	}
	if (a0)
	{
		r0 = a0["code"]
		if (r0 === "EPERM")
		{
			if (Scope[1][1477])
			{
				r3 = a0
				return Scope[1][1481](Scope[927][4], Scope[927][3], r3, Scope[927][2])
			}
		}
	}
	if (a1)
	{
		r0 = a1["isDirectory"]
		if (r0())
		{
			r3 = a0
			return Scope[1][1483](Scope[927][4], Scope[927][3], r3, Scope[927][2])
		}
	}
	ACCU = Scope[927][3]["unlink"](Scope[927][4], func_unknown_828517)
	return undefined
}
function func_unknown_828517(a0)
{
	if (a0)
	{
		r0 = a0["code"]
		if (r0 === "ENOENT")
		{
			return Scope[927][2](null)
		}
		r0 = a0["code"]
		if (r0 === "EPERM")
		{
			ACCU = Scope[1][1477]
			if (Scope[1][1477])
			{
				r3 = a0
				ACCU = Scope[1][1481](Scope[927][4], Scope[927][3], r3, Scope[927][2])
			}
			else
			{
				r3 = a0
				ACCU = Scope[1][1483](Scope[927][4], Scope[927][3], r3, Scope[927][2])
			}
			return ACCU
		}
		r0 = a0["code"]
		if (r0 === "EISDIR")
		{
			r3 = a0
			return Scope[1][1483](Scope[927][4], Scope[927][3], r3, Scope[927][2])
		}
	}
	return Scope[927][2](a0)
}
function func_unknown_827766(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[928][4] = a0
	Scope[928][3] = a1
	Scope[928][2] = a2
	Scope[928][5] = null
	Scope[928][5] = 0
	if (typeof(Scope[928][3]) == "function")
	{
		Scope[928][2] = Scope[928][3]
		Scope[928][3] = {}
	}
	r3 = "rimraf: missing path"
	ACCU = Scope[1][1476](Scope[928][4], r3)
	r3 = typeof(Scope[928][4])
	r4 = "string"
	r5 = "rimraf: path should be a string"
	ACCU = Scope[1][1476]["strictEqual"](r3, r4, r5)
	r3 = typeof(Scope[928][2])
	r4 = "function"
	r5 = "rimraf: callback function required"
	ACCU = Scope[1][1476]["strictEqual"](r3, r4, r5)
	r3 = "rimraf: invalid options argument provided"
	ACCU = Scope[1][1476](Scope[928][3], r3)
	r3 = typeof(Scope[928][3])
	r4 = "object"
	r5 = "rimraf: options should be object"
	ACCU = Scope[1][1476]["strictEqual"](r3, r4, r5)
	ACCU = Scope[1][1478](Scope[928][3])
	ACCU = Scope[1][1480](Scope[928][4], Scope[928][3], func_unknown_828127)
	return undefined
}
function func_unknown_828127(a0)
{
	r1 = Scope[928]
	Scope[929][2] = <closure>
	if (a0)
	{
		r2 = a0["code"]
		if (r2 === "EBUSY")
		r2 = a0["code"]
			|| (r2 === "ENOTEMPTY")
		r2 = a0["code"]
			|| (r2 === "EPERM")
		{
			if (Scope[928][5] < Scope[928][3]["maxBusyTries"])
			{
				Scope[928][5]++
				Scope[928][5] = Scope[928][5]
				return <undefined(func_unknown_828254, (Scope[928][5] * 100))
			}
		}
		r2 = a0["code"]
		if (r2 === "ENOENT")
		{
			a0 = null
		}
	}
	ACCU = Scope[928][2](a0)
	return undefined
}
function func_unknown_828254()
{
	return Scope[1][1480](Scope[928][4], Scope[928][3], Scope[929][2])
}
function func_unknown_827607(a0)
{
	r0 = Scope[1]
	Scope[930][2] = a0
	ACCU = ["unlink", "chmod", "stat", "lstat", "rmdir", "readdir"][<invalid-map:45726f66](func_unknown_827671)
	ACCU = Scope[930][2]["maxBusyTries"]
	if (!Scope[930][2]["maxBusyTries"])
	{
		ACCU = 3
	}
	Scope[930][2]["maxBusyTries"] = ACCU
	return undefined
}
function func_unknown_827671(a0)
{
	ACCU = Scope[930][2][a0]
	r1 = a0
	if (!Scope[930][2][a0])
	{
		ACCU = Scope[1][1474][a0]
	}
	Scope[930][2][r1] = ACCU
	a0 = (a0 + "Sync")
	ACCU = Scope[930][2][a0]
	r1 = a0
	if (!Scope[930][2][a0])
	{
		ACCU = Scope[1][1474][a0]
	}
	Scope[930][2][r1] = ACCU
	return undefined
}
function func_unknown_827424(a0, a1)
{
	ACCU = Scope[1][1452]["unlinkSync"](a1)
	return Scope[1][1452]["symlinkSync"](a0, a1)
}
function func_unknown_826908(a0, a1, a2, a3)
{
	r0 = Scope[1][1452]["readlinkSync"](a1)
	if (a3["dereference"])
	{
		r4 = process["cwd"]()
		r0 = Scope[1][1453]["resolve"](r4, r0)
	}
	if (a0)
	{
		ACCU = undefined
		r1 = undefined
		r2 = <context>
		try
		{
			ACCU = Scope[1][1452]["readlinkSync"](a2)
			r1 = Scope[1][1452]["readlinkSync"](a2)
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[1]
			if (Scope[931][2]["code"] === "EINVAL")
				|| (Scope[931][2]["code"] === "UNKNOWN")
			{
				return Scope[1][1452]["symlinkSync"](r0, a2)
			}
			throw Scope[931][2]
		}
		if (a3["dereference"])
		{
			r4 = process["cwd"]()
			r1 = Scope[1][1453]["resolve"](r4, r1)
		}
		if (Scope[1][1456]["isSrcSubdir"](r0, r1))
		{
			r3 = "Cannot copy '"
			r3 = (r3 + String(r0))
			r3 = (r3 + "' to a subdirectory of itself, '")
			r3 = (r3 + String(r1))
			r3 = (r3 + "'.")
			ACCU = Error
			throw new Error(r3)
		}
		r3 = Scope[1][1452]["statSync"](a2)
		r2 = r3["isDirectory"]
		if (r2())
		{
			if (Scope[1][1456]["isSrcSubdir"](r1, r0))
			{
				r3 = "Cannot overwrite '"
				r3 = (r3 + String(r1))
				r3 = (r3 + "' with '")
				r3 = (r3 + String(r0))
				r3 = (r3 + "'.")
				ACCU = Error
				throw new Error(r3)
			}
		}
		return Scope[1][1473](r0, a2)
	}
	return Scope[1][1452]["symlinkSync"](r0, a2)
}
function func_unknown_826787(a0, a1, a2, a3)
{
	r0 = Scope[1][1453][<invalid-map:6e696f6a](a1, a0)
	r1 = Scope[1][1453][<invalid-map:6e696f6a](a2, a0)
	r7 = "copy"
	r5 = r0
	r6 = r1
	r8 = a3
	r3 = Scope[1][1456]["checkPathsSync"](r5, r6, r7, r8)
	r2 = r3["destStat"]
	r4 = r2
	r5 = r0
	r6 = r1
	r7 = a3
	return Scope[1][1458](r4, r5, r6, r7)
}
function func_unknown_826726(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[932][4] = a0
	Scope[932][3] = a1
	Scope[932][2] = a2
	r2 = Scope[1][1452]["readdirSync"](Scope[932][4])
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_826760)
	return undefined
}
function func_unknown_826760(a0)
{
	r1 = a0
	return Scope[1][1471](r1, Scope[932][4], Scope[932][3], Scope[932][2])
}
function func_unknown_826664(a0, a1, a2, a3)
{
	ACCU = Scope[1][1452]["mkdirSync"](a2)
	r1 = a1
	r2 = a2
	r3 = a3
	ACCU = Scope[1][1470](r1, r2, r3)
	return Scope[1][1466](a2, a0)
}
function func_unknown_826605(a0, a1, a2, a3, a4)
{
	ACCU = a1
	if (a1)
	{
		r1 = a2
		r2 = a3
		r3 = a4
		ACCU = Scope[1][1470](r1, r2, r3)
	}
	else
	{
		r1 = a0["mode"]
		r2 = a2
		r3 = a3
		r4 = a4
		ACCU = Scope[1][1469](r1, r2, r3, r4)
	}
	return ACCU
}
function func_unknown_826536(a0, a1)
{
	r0 = Scope[1][1452]["statSync"](a0)
	r3 = r0["atime"]
	r4 = r0["mtime"]
	r2 = a1
	return Scope[1][1455](r2, r3, r4)
}
function func_unknown_826494(a0, a1)
{
	return Scope[1][1452]["chmodSync"](a0, a1)
}
function func_unknown_826458(a0, a1)
{
	r2 = (a1 | 128)
	return Scope[1][1466](a0, r2)
}
function func_unknown_826425(a0)
{
	r0 = (a0 & 128)
	return r0 === 0
}
function func_unknown_826376(a0, a1, a2)
{
	if (Scope[1][1464](a0))
	{
		ACCU = Scope[1][1465](a2, a0)
	}
	return Scope[1][1467](a1, a2)
}
function func_unknown_826277(a0, a1, a2, a3)
{
	ACCU = Scope[1][1452]["copyFileSync"](a1, a2)
	if (a3["preserveTimestamps"])
	{
		r1 = a0["mode"]
		r2 = a1
		r3 = a2
		ACCU = Scope[1][1463](r1, r2, r3)
	}
	r2 = a0["mode"]
	return Scope[1][1466](a2, r2)
}
function func_unknown_826146(a0, a1, a2, a3)
{
	if (a3["overwrite"])
	{
		ACCU = Scope[1][1452]["unlinkSync"](a2)
		r1 = a0
		r2 = a1
		r3 = a2
		r4 = a3
		return Scope[1][1462](r1, r2, r3, r4)
	}
	if (a3["errorOnExist"])
	{
		r1 = "'"
		r1 = (r1 + String(a2))
		r1 = (r1 + "' already exists")
		ACCU = Error
		throw new Error(r1)
	}
	return undefined
}
function func_unknown_826090(a0, a1, a2, a3, a4)
{
	ACCU = a1
	if (a1)
	{
		r1 = a0
		r2 = a2
		r3 = a3
		r4 = a4
		ACCU = Scope[1][1461](r1, r2, r3, r4)
	}
	else
	{
		r1 = a0
		r2 = a2
		r3 = a3
		r4 = a4
		ACCU = Scope[1][1462](r1, r2, r3, r4)
	}
	return ACCU
}
function func_unknown_825709(a0, a1, a2, a3)
{
	ACCU = a3["dereference"]
	if (a3["dereference"])
	{
		ACCU = Scope[1][1452]["statSync"]
	}
	else
	{
		ACCU = Scope[1][1452]["lstatSync"]
	}
	r1 = ACCU
	r0 = r1(a1)
	r1 = r0["isDirectory"]
	if (r1())
	{
		r2 = r0
		r3 = a0
		r4 = a1
		r5 = a2
		r6 = a3
		return Scope[1][1468](r2, r3, r4, r5, r6)
	}
	r1 = r0["isFile"]
	if (r1())
	r1 = r0["isCharacterDevice"]
		|| (r1())
	r1 = r0["isBlockDevice"]
		|| (r1())
	{
		r2 = r0
		r3 = a0
		r4 = a1
		r5 = a2
		r6 = a3
		return Scope[1][1460](r2, r3, r4, r5, r6)
	}
	r1 = r0["isSymbolicLink"]
	if (r1())
	{
		r2 = a0
		r3 = a1
		r4 = a2
		r5 = a3
		return Scope[1][1472](r2, r3, r4, r5)
	}
	r1 = r0["isSocket"]
	ACCU = r1()
	if (r1())
	{
		r2 = "Cannot copy a socket file:"
		r2 = (r2 + String(a1))
		ACCU = Error
		ACCU = new Error(r2)
	}
	else
	{
		r1 = r0["isFIFO"]
		ACCU = r1()
		if (r1())
		{
			r2 = "Cannot copy a FIFO pipe:"
			r2 = (r2 + String(a1))
			ACCU = Error
			ACCU = new Error(r2)
		}
		else
		{
			r2 = "Unknown file:"
			r2 = (r2 + String(a1))
			ACCU = Error
			ACCU = new Error(r2)
		}
	}
	throw ACCU
}
function func_unknown_825638(a0, a1, a2, a3)
{
	if (!a3[<invalid-map:746c6966])
	r0 = a3[<invalid-map:746c6966]
		|| (r0(a1, a2))
	{
		r1 = a0
		r2 = a1
		r3 = a2
		r4 = a3
		return Scope[1][1459](r1, r2, r3, r4)
	}
	return undefined
}
function func_unknown_825517(a0, a1, a2, a3)
{
	if (a3[<invalid-map:746c6966])
	{
		r1 = a3[<invalid-map:746c6966]
		if (!r1(a1, a2))
		{
			return undefined
		}
	}
	r0 = Scope[1][1453]["dirname"](a2)
	if (!Scope[1][1452]["existsSync"](r0))
	{
		ACCU = Scope[1][1454](r0)
	}
	r2 = a0
	r3 = a1
	r4 = a2
	r5 = a3
	return Scope[1][1459](r2, r3, r4, r5)
}
function func_unknown_825013(a0, a1, a2)
{
	if (typeof(a2) == "function")
	{
		{<invalid-map:746c6966: <uninitialized_value}[<invalid-map:746c6966] = a2
		a2 = {<invalid-map:746c6966: <uninitialized_value}
		ACCU = {<invalid-map:746c6966: <uninitialized_value}
	}
	if (!a2)
	{
	}
	a2 = {}
	r3 = "clobber"
	ACCU = r3 in a2
	r2 = a2
	if (r3 in a2)
	{
		ACCU = a2["clobber"]
		//ToBoolean
	}
	else
	{
		ACCU = true
	}
	r2["clobber"] = ACCU
	r3 = "overwrite"
	ACCU = r3 in a2
	r2 = a2
	if (r3 in a2)
	{
		ACCU = a2["overwrite"]
		//ToBoolean
	}
	else
	{
		ACCU = a2["clobber"]
	}
	r2["overwrite"] = ACCU
	if (a2["preserveTimestamps"])
	{
		if (process["arch"] === "ia32")
		{
			r4 = "Using the preserveTimestamps option in 32-bit node is not recommended;\n\n\x09see https://github.com/jprichardson/node-fs-extra/issues/269"
			r5 = "Warning"
			r6 = "fs-extra-WARN0002"
			ACCU = process["emitWarning"](r4, r5, r6)
		}
	}
	r6 = "copy"
	r4 = a0
	r5 = a1
	r7 = a2
	r2 = Scope[1][1456]["checkPathsSync"](r4, r5, r6, r7)
	r0 = r2["srcStat"]
	r1 = r2["destStat"]
	r7 = "copy"
	r4 = a0
	r5 = r0
	r6 = a1
	ACCU = Scope[1][1456]["checkParentPathsSync"](r4, r5, r6, r7)
	r3 = r1
	r4 = a0
	r5 = a1
	r6 = a2
	return Scope[1][1457](r3, r4, r5, r6)
}
function func_unknown_824879(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[933][4] = a0
	Scope[933][3] = a1
	Scope[933][2] = a2
	ACCU = Scope[1][1426]["unlink"](Scope[933][3], func_unknown_824899)
	return undefined
}
function func_unknown_824899(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[933][2](a0)
	}
	else
	{
		ACCU = Scope[1][1426]["symlink"](Scope[933][4], Scope[933][3], Scope[933][2])
	}
	return ACCU
}
function func_unknown_824407(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[934][5] = a0
	Scope[934][4] = a2
	Scope[934][3] = a3
	Scope[934][2] = a4
	ACCU = Scope[1][1426]["readlink"](a1, func_unknown_824433)
	return undefined
}
function func_unknown_824433(a0, a1)
{
	r0 = Scope[934]
	Scope[935][2] = a1
	if (a0)
	{
		return Scope[934][2](a0)
	}
	if (Scope[934][3]["dereference"])
	{
		r3 = process["cwd"]()
		Scope[935][2] = Scope[1][1427]["resolve"](r3, Scope[935][2])
	}
	if (Scope[934][5])
	{
		ACCU = Scope[1][1426]["readlink"](Scope[934][4], func_unknown_824524)
	}
	else
	{
		return Scope[1][1426]["symlink"](Scope[935][2], Scope[934][4], Scope[934][2])
	}
	return undefined
}
