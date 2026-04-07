function func_unknown_33759(a0)
{
	r0 = a0["message"]
	r2 = undefined
	ACCU = Scope[1][106][r0["level"]]
	if (!Scope[1][106][r0["level"]])
	{
		ACCU = Scope[1][106][<invalid-map:6f666e69]
	}
	r1 = ACCU
	r3 = r0["data"]
	ACCU = r1.call(r2, ...r3)
	return undefined
}
function func_unknown_33820(a0)
{
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1514][2]
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = a0
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1514][3]
	r0 = Scope[1][105]({"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
	r4 = { ...a0 }
	r4["data"] = r0
	{"message": <uninitialized_value}["message"] = r4
	ACCU = Scope[1514][3]["writeFn"]({"message": <uninitialized_value})
	return undefined
}
function func_unknown_32952(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[1515][3] = a1
	Scope[1515][2] = a2
	Scope[1515][4] = null
	Scope[1515][4] = {}
	r1 = a0[<invalid-map:75646572]
	r4 = []
	return r1(func_unknown_32987, r4)
}
function func_unknown_32987(a0, a1, a2, a3)
{
	r0 = Scope[1515]
	Scope[1516][3] = a1
	Scope[1516][2] = a3
	if (Scope[1515][4][a2])
	{
		return a0
	}
	if (typeof(Scope[1516][3]) == "string")
	{
		r1 = Scope[1516]
		Scope[1517][2] = null
		Scope[1517][3] = null
		Scope[1517][2] = a2
		Scope[1517][3] = false
		r4 = /%[1cdfiOos]/g
		Scope[1516][3] = Scope[1516][3][<invalid-map:6c706572](r4, func_unknown_33079)
		if (Scope[1517][3])
		{
			if (Scope[1515][2])
			{
				Scope[1516][3] = Scope[1515][2](Scope[1516][3])
			}
		}
		ACCU = Scope[1516]
	}
	r1 = a0[<invalid-map:68737570]
	ACCU = r1(Scope[1516][3])
	return a0
}
function func_unknown_33079(a0)
{
	Scope[1517][2] = (Scope[1517][2] + 1)
	if (!a0 === "%c")
	{
		return a0
	}
	ACCU = typeof(Scope[1516][2][Scope[1517][2]]) == "string"
	if (typeof(Scope[1516][2][Scope[1517][2]]) == "string")
	{
		Scope[1515][4][Scope[1517][2]] = true
		ACCU = Scope[1517][3]
		Scope[1517][3] = true
		ACCU = Scope[1515][3](Scope[1516][2][Scope[1517][2]], Scope[1516][3])
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_32919(a0)
{
	return (a0 + Scope[1][95]["unset"])
}
function func_unknown_32830(a0)
{
	r2 = a0[<invalid-map:6c706572]
	r4 = /color:\s*(\w+).*/
	r5 = <invalid-map:3124
	r2 = r2(r4, r5)
	r1 = r2[<invalid-map:6f4c6f74]
	r0 = r1()
	ACCU = Scope[1][95][r0]
	if (!Scope[1][95][r0])
	{
		ACCU = ""
	}
	return ACCU
}
function func_unknown_30957(a0)
{
	r0 = a0["data"]
	r1 = r0[0]
	if (!typeof(r0[0]) == "string")
	{
		return r0
	}
	r4 = r1[<invalid-map:7473616c]
	r6 = "{text}"
	r4 = r4(r6)
	if (r4 === (r1["length"] - 6))
	{
		r6 = r1[<invalid-map:6c706572]
		r8 = /\s?{text}/
		r9 = ""
		r0[0] = r6(r8, r9)
		r4 = r0[0]
		if (r4 === "")
		{
			r4 = r0[<invalid-map:66696873]
			ACCU = r4()
		}
		return r0
	}
	r4 = r1[<invalid-map:696c7073]
	r6 = "{text}"
	r2 = r4(r6)
	r3 = []
	r4 = r2[0]
	if (!(r4 === ""))
	{
		r4 = r3[<invalid-map:68737570]
		r6 = r2[0]
		ACCU = r4(r6)
	}
	r4 = r3[<invalid-map:636e6f63]
	r6 = r0[<invalid-map:63696c73]
	r6 = r6(1)
	r3 = r4(r6)
	r4 = r2[1]
	if (!(r4 === ""))
	{
		r4 = r3[<invalid-map:68737570]
		r6 = r2[1]
		ACCU = r4(r6)
	}
	return r3
}
function func_unknown_30147(a0)
{
	r2 = Scope[1]
	Scope[1518][2] = null
	r0 = a0["data"]
	Scope[1518][2] = a0["message"]
	r3 = Scope[1518]
	Scope[1519][2] = null
	r1 = r0[0]
	if (!typeof(r0[0]) == "string")
	{
		return r0
	}
	r4 = r1[<invalid-map:6c706572]
	r6 = "{level}]"
	r8 = String(Scope[1518][2]["level"])
	r8 = (r8 + "]")
	r7 = r8[<invalid-map:45646170]
	r10 = ""
	r7 = r7(6, r10)
	r1 = r4(r6, r7)
	ACCU = Scope[1518][2]["date"]
	if (!Scope[1518][2]["date"])
	{
		ACCU = new Date(r0)
	}
	Scope[1519][2] = ACCU
	r7 = r1[<invalid-map:6c706572]
	r9 = /\{(\w+)}/g
	r7 = r7(r9, func_unknown_30321)
	r6 = r7[<invalid-map:6d697274]
	r0[0] = r6()
	return r0
}
function func_unknown_30321(a0, a1)
{
	r1 = a1
	CASE_1 = r1 === "logId"
	CASE_2 = r1 === "y"
	CASE_3 = r1 === "m"
	CASE_4 = r1 === "d"
	CASE_5 = r1 === "h"
	CASE_6 = r1 === "i"
	CASE_7 = r1 === "s"
	CASE_8 = r1 === "ms"
	CASE_9 = r1 === "z"
	CASE_10 = r1 === "iso"
	switch ()
	case a1 === "level":
	{
		ACCU = Scope[1518][2]["level"]
		if (!Scope[1518][2]["level"])
		{
			ACCU = <invalid-map:6f666e69
		}
		return ACCU
	}
	case CASE_1:
	{
		return Scope[1518][2]["logId"]
	}
	case CASE_2:
	{
		r2 = Scope[1519][2][<invalid-map:46746567]()
		r1 = r2["toString"]
		return r1(10)
	}
	case CASE_3:
	{
		r3 = (Scope[1519][2][<invalid-map:4d746567]() + 1)
		r2 = r3["toString"]
		r2 = r2(10)
		r1 = r2[<invalid-map:53646170]
		r4 = "0"
		return r1(2, r4)
	}
	case CASE_4:
	{
		r3 = Scope[1519][2][<invalid-map:44746567]()
		r2 = r3["toString"]
		r2 = r2(10)
		r1 = r2[<invalid-map:53646170]
		r4 = "0"
		return r1(2, r4)
	}
	case CASE_5:
	{
		r3 = Scope[1519][2][<invalid-map:48746567]()
		r2 = r3["toString"]
		r2 = r2(10)
		r1 = r2[<invalid-map:53646170]
		r4 = "0"
		return r1(2, r4)
	}
	case CASE_6:
	{
		r3 = Scope[1519][2][<invalid-map:4d746567]()
		r2 = r3["toString"]
		r2 = r2(10)
		r1 = r2[<invalid-map:53646170]
		r4 = "0"
		return r1(2, r4)
	}
	case CASE_7:
	{
		r3 = Scope[1519][2][<invalid-map:53746567]()
		r2 = r3["toString"]
		r2 = r2(10)
		r1 = r2[<invalid-map:53646170]
		r4 = "0"
		return r1(2, r4)
	}
	case CASE_8:
	{
		r3 = Scope[1519][2][<invalid-map:4d746567]()
		r2 = r3["toString"]
		r2 = r2(10)
		r1 = r2[<invalid-map:53646170]
		r4 = "0"
		return r1(3, r4)
	}
	case CASE_9:
	{
		r2 = Scope[1519][2][<invalid-map:54746567]()
		return Scope[1][91](r2)
	}
	case CASE_10:
	{
		return Scope[1519][2][<invalid-map:53496f74]()
	}
	default:
	{}
	ACCU = Scope[1518][2]["variables"] == null
	if (Scope[1518][2]["variables"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1518][2]["variables"][a1]
	}
	if (!ACCU)
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_29889(a0)
{
	r0 = a0["data"]
	r1 = a0["logger"]
	r2 = a0["message"]
	ACCU = r1 == null
	if (r1 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r1["scope"]
	}
	if (!ACCU)
	{
	}
	r8 = {}
	r3 = r8["defaultLabel"]
	r4 = r8["labelLength"]
	r5 = r0[0]
	r6 = r2["scope"]
	if (!r2["scope"])
	{
		r6 = r3
		ACCU = r6
	}
	r7 = undefined
	if (r6 === "")
	{
		ACCU = r4 > 0
		if (r4 > 0)
		{
			r9 = ""
			r8 = r9[<invalid-map:45646170]
			r10 = (r4 + 3)
			ACCU = r8(r10)
		}
		else
		{
			ACCU = ""
		}
		r7 = ACCU
	}
	else
	{
		if (typeof(r6) == "string")
		{
			r9 = " ("
			r9 = (r9 + String(r6))
			r9 = (r9 + ")")
			r8 = r9[<invalid-map:45646170]
			r10 = (r4 + 3)
			r7 = r8(r10)
		}
		else
		{
			r7 = ""
		}
	}
	r10 = r5[<invalid-map:6c706572]
	r12 = "{scope}"
	r0[0] = r10(r12, r7)
	return r0
}
function func_unknown_29736(a0)
{
	r0 = <invalid-map:6874614d[<invalid-map:736261](a0)
	ACCU = a0 > 0
	if (a0 > 0)
	{
		ACCU = "-"
	}
	else
	{
		ACCU = "+"
	}
	r1 = ACCU
	r8 = (r0 / 60)
	r6 = <invalid-map:6874614d["floor"](r8)
	r5 = r6["toString"]
	r5 = r5()
	r4 = r5[<invalid-map:53646170]
	r7 = "0"
	r2 = r4(2, r7)
	r6 = (r0 % 60)
	r5 = r6["toString"]
	r5 = r5()
	r4 = r5[<invalid-map:53646170]
	r7 = "0"
	r3 = r4(2, r7)
	r4 = String(r1)
	r4 = (r4 + String(r2))
	r4 = (r4 + ":")
	return (r4 + String(r3))
}
function func_unknown_29599(a0)
{
	r0 = a0["data"]
	if (!typeof(r0[0]) == "string")
		|| (!typeof(r0[1]) == "string")
	r2 = r0[0]
	r1 = r2[<invalid-map:6374616d]
	r3 = /%[1cdfiOos]/
	ACCU = r1(r3)
		|| (r1(r3))
	{
		ACCU = r0
	}
	else
	{
		r3 = String(r0[0])
		r3 = (r3 + "")
		[0][0] = (r3 + String(r0[1]))
		r2 = 1
		r3 = r0[<invalid-map:63696c73]
		r5 = r3(2)
		r4 = GetIterator(r5)
		r3 = r4["next"]
		while (true)
		{
			r5 = r3()
			if (r5["done"]) break
			r1[r2] = r5["value"]
			r2++
			r2 = r2
		}
		ACCU = [0]
	}
	return ACCU
}
function func_unknown_28916(a0)
{
	r2 = Scope[1]
	Scope[1520][2] = null
	Scope[1520][3] = null
	Scope[1520][4] = null
	Scope[1520][2] = a0["logger"]
	Scope[1520][3] = a0["message"]
	Scope[1520][4] = a0["transport"]
	ACCU = a0["initialData"]
	r3 = a0
	if (a0["initialData"] == undefined)
	{
		ACCU = Scope[1520][3] == null
		if (Scope[1520][3] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[1520][3]["data"]
		}
		if (!ACCU)
		{
			ACCU = []
		}
	}
	r0 = ACCU
	ACCU = r3["transforms"]
	if (r3["transforms"] == undefined)
	{
		ACCU = Scope[1520][4] == null
		if (Scope[1520][4] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[1520][4]["transforms"]
		}
	}
	r1 = ACCU
	r3 = r1[<invalid-map:75646572]
	return r3(func_unknown_29050, r0)
}
function func_unknown_29050(a0, a1)
{
	ACCU = typeof(a1) == "function"
	if (typeof(a1) == "function")
	{
		{"data": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["data"] = a0
		{"data": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1520][2]
		{"data": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = Scope[1520][3]
		{"data": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1520][4]
		ACCU = a1({"data": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_25236(a0)
{
	if (a0 instanceof Error)
	{
		return a0
	}
	if (a0)
	{
		if (typeof(a0) == "object")
		{
			ACCU = a0["message"]
			if (a0["message"])
			{
				r3 = a0["message"]
				ACCU = Error
				r2 = new Error(r3)
				ACCU = Object[<invalid-map:69737361](r2, a0)
				return Object[<invalid-map:69737361](r2, a0)
			}
			r0 = <context>
			try
			{
				r2 = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
				ACCU = Error
				ACCU = new Error(r2)
				return new Error(r2)
			}
			catch {}
			r1 = ACCU
			ACCU = null
			r1 = Scope[1]
			r3 = "Couldn't normalize error"
			r3 = (r3 + String(String(a0)))
			r3 = (r3 + ":")
			r3 = (r3 + String(Scope[1521][2]))
			ACCU = Error
			return new Error(r3)
		}
	}
	r1 = "Can't normalize error"
	r1 = (r1 + String(String(a0)))
	ACCU = Error
	return new Error(r1)
}
function func_unknown_19330(a0)
{
	r0 = Scope[1]
	Scope[1522][2] = a0
	Scope[1522][3] = func_unknown_19648
	{"get": <uninitialized_value}["get"] = func_unknown_19493
	{"defaultLabel": {"value": "", "writable": <true}, "labelPadding": {"value": <true, "writable": <true}, "maxLabelLength": {"value": 0, "writable": <true}, "labelLength": <uninitialized_value}["labelLength"] = {"get": <uninitialized_value}
	return Object[<invalid-map:69666564](Scope[1522][3], {"defaultLabel": {"value": "", "writable": <true}, "labelPadding": {"value": <true, "writable": <true}, "maxLabelLength": {"value": 0, "writable": <true}, "labelLength": <uninitialized_value})
}
function func_unknown_19493()
{
	r0 = typeof(Scope[1522][3]["labelPadding"])
	CASE_1 = r0 === "number"
	switch ()
	case r0 === "boolean":
	{
		ACCU = Scope[1522][3]["labelPadding"]
		if (Scope[1522][3]["labelPadding"])
		{
			ACCU = Scope[1522][3]["maxLabelLength"]
		}
		else
		{
			ACCU = 0
		}
		return ACCU
	}
	case CASE_1:
	{
		return Scope[1522][3]["labelPadding"]
	}
	default:
	{}
	return 0
}
function func_unknown_19648(a0)
{
	r3 = Scope[1522]
	Scope[1523][2] = a0
	r7 = Scope[1522][3]["maxLabelLength"]
	r8 = Scope[1523][2]["length"]
	Scope[1522][3]["maxLabelLength"] = <invalid-map:6874614d[<invalid-map:78616d](Scope[1522][3]["maxLabelLength"], Scope[1523][2]["length"])
	r0 = {}
	r5 = GetIterator(Scope[1522][2]["levels"])
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			r11 = Scope[1523]
			Scope[1524][2] = null
			Scope[1524][2] = r1
			r0[Scope[1524][2]] = func_unknown_19745
			ACCU = Scope[1523]
		}
		ACCU = -1
		r8 = -1
		r7 = -1
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r12 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r13 = r5["return"]
				ACCU = r13()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	r0[<invalid-map:676f6c] = r0[<invalid-map:6f666e69]
	return r0
}
function func_unknown_19745()
{
	r1 = ...
	r0 = ...
	{"level": <uninitialized_value, "scope": <uninitialized_value}["level"] = Scope[1524][2]
	{"level": <uninitialized_value, "scope": <uninitialized_value}["scope"] = Scope[1523][2]
	return Scope[1522][2]["logData"](r1, {"level": <uninitialized_value, "scope": <uninitialized_value})
}
function func_unknown_19111(a0)
{
	r1 = Scope[1]
	Scope[1525][2] = null
	r0 = a0["externalApi"]
	Scope[1525][2] = a0["logger"]
	r2 = Scope[1525]
	Scope[1526][2] = null
	Scope[1526][2] = [<invalid-map:75626564, <invalid-map:6f666e69, <invalid-map:6e726177, "error"]
	r3 = r0["onEveryWebContentsEvent"]
	r5 = "console-message"
	ACCU = r3(r5, func_unknown_19222)
	ACCU = Scope[1525]
	return undefined
}
function func_unknown_19222(a0, a1, a2)
{
	[0][0] = a2
	{"data": <uninitialized_value, "level": <uninitialized_value, "variables": {"processType": "renderer"}}["data"] = [0]
	{"data": <uninitialized_value, "level": <uninitialized_value, "variables": {"processType": "renderer"}}["level"] = Scope[1526][2][a1]
	ACCU = Scope[1525][2]["processMessage"]({"data": <uninitialized_value, "level": <uninitialized_value, "variables": {"processType": "renderer"}})
	return undefined
}
function func_unknown_18585(a0)
{
	r0 = a0["externalApi"]
	r1 = a0["getSessions"]
	r2 = a0["includeFutureSession"]
	r3 = a0["preloadOption"]
	ACCU = typeof(a0["preloadOption"]) == "string"
	if (typeof(a0["preloadOption"]) == "string")
	{
		ACCU = r3
	}
	else
	{
		ACCU = undefined
	}
	r4 = ACCU
	try
	{
		r10 = "../renderer/electron-log-preload.js"
		r4 = Scope[1][82]["resolve"](Scope[1][2], r10)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (!r4)
		|| (!Scope[1][80]["existsSync"](r4))
	{
		r8 = r0["getAppUserDataPath"]
		ACCU = r8()
		if (!r8())
		{
			ACCU = Scope[1][81]["tmpdir"]()
		}
		r8 = ACCU
		r9 = "electron-log-preload.js"
		r4 = Scope[1][82][<invalid-map:6e696f6a](r8, r9)
		r6 = "\n      try {\n        ("
		r6 = (r6 + String(Scope[1][83]["toString"]()))
		r5 = (r6 + ")(require('electron'));\n      } catch(e) {\n        console.error(e);\n      }\n")
		r10 = "utf8"
		r8 = r4
		r9 = r5
		ACCU = Scope[1][80]["writeFileSync"](r8, r9, r10)
	}
	r6 = r0["setPreloadFileForSessions"]
	{"filePath": <uninitialized_value, "includeFutureSession": <uninitialized_value, "getSessions": <uninitialized_value}["filePath"] = r4
	{"filePath": <uninitialized_value, "includeFutureSession": <uninitialized_value, "getSessions": <uninitialized_value}["includeFutureSession"] = r2
	{"filePath": <uninitialized_value, "includeFutureSession": <uninitialized_value, "getSessions": <uninitialized_value}["getSessions"] = r1
	ACCU = r6({"filePath": <uninitialized_value, "includeFutureSession": <uninitialized_value, "getSessions": <uninitialized_value})
	return undefined
}
function func_unknown_11882()
{
	r1 = <context>
	try
	{
		ACCU = Scope[1][3]["main"] == null
		if (Scope[1][3]["main"] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[1][3]["main"]["filename"]
		}
		return ACCU
	}
	catch {}
	ACCU = null
	return undefined
}
function func_unknown_11718()
{
	r0 = process["argv"][<invalid-map:746c6966](func_unknown_11749)
	r1 = r0["length"]
	if (r1 === 0)
	ACCU = typeof(r0[0]) == "string"
		|| (!typeof(r0[0]) == "string")
	{
		ACCU = null
	}
	else
	{
		r2 = r0[0]
		r1 = r2[<invalid-map:6c706572]
		r3 = "--user-data-dir="
		r4 = ""
		ACCU = r1(r3, r4)
	}
	return ACCU
}
function func_unknown_11749(a0)
{
	r0 = a0[<invalid-map:65646e69]
	r2 = "--user-data-dir="
	r0 = r0(r2)
	return r0 === 0
}
function func_unknown_11559(a0, a1)
{
	r0 = a1
	ACCU = r0
	while (true)
	{
		r1 = Scope[1][70][<invalid-map:73726170](r0)
		r2 = r1["root"]
		r3 = r1[<invalid-map:726964]
		r6 = Scope[1][70][<invalid-map:6e696f6a](r0, a0)
		if (Scope[1][69]["existsSync"](r6))
		{
			r6 = Scope[1][70][<invalid-map:6e696f6a](r0, a0)
			return Scope[1][70]["resolve"](r6)
		}
		if (!r0 === r2) continue
		return null
		r0 = r3
		ACCU = r0
	}
}
function func_unknown_11256()
{
	r1 = ...
	r0 = ...
	if (r0[0])
	{
		r6 = <context>
		try
		{
			r9 = r0
			r2 = Scope[1][70][<invalid-map:6e696f6a].call(Scope[1][70], ...r9)
			r8 = "package.json"
			r3 = Scope[1][72](r8, r2)
			if (!Scope[1][72](r8, r2))
			{
				return undefined
			}
			r12 = "utf8"
			r9 = Scope[1][69]["readFileSync"](r3, r12)
			r4 = <invalid-map:4e4f534a[<invalid-map:73726170](r9)
			ACCU = <invalid-map:4e4f534a[<invalid-map:73726170](r9) == null
			if (<invalid-map:4e4f534a[<invalid-map:73726170](r9) == null)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = r4["productName"]
			}
			if (!ACCU)
			{
				ACCU = r4 == null
				if (r4 == null)
				{
					ACCU = undefined
				}
				else
				{
					ACCU = r4["name"]
				}
			}
			r5 = ACCU
			if (!ACCU)
			r7 = r5[<invalid-map:6f4c6f74]
			r7 = r7()
			ACCU = r7 === "electron"
				|| (r7 === "electron")
			{
				ACCU = undefined
			}
			else
			{
				ACCU = r5
				if (r5)
				{
					{"name": <uninitialized_value, "version": <uninitialized_value}["name"] = r5
					ACCU = r4 == null
					if (r4 == null)
					{
						ACCU = undefined
					}
					else
					{
						ACCU = r4["version"]
					}
					{"name": <uninitialized_value, "version": <uninitialized_value}["version"] = ACCU
					ACCU = {"name": <uninitialized_value, "version": <uninitialized_value}
				}
				else
				{
					ACCU = undefined
				}
			}
			return ACCU
		}
		catch {}
		ACCU = null
		return undefined
	}
	return undefined
}
function func_unknown_11096()
{
	r1 = Scope[1][74]()
	ACCU = Scope[1][71](r1)
	if (!Scope[1][71](r1))
	{
		r1 = Scope[1][73]()
		ACCU = Scope[1][71](r1)
		if (!Scope[1][71](r1))
		{
			r2 = "app.asar"
			if (!Scope[1][71](process["resourcesPath"], r2))
			{
				r2 = "app"
				if (!Scope[1][71](process["resourcesPath"], r2))
				{
					r1 = process["cwd"]()
					if (!Scope[1][71](r1))
					{
						{"name": <uninitialized_value, "version": <uninitialized_value}["name"] = undefined
						{"name": <uninitialized_value, "version": <uninitialized_value}["version"] = undefined
						ACCU = {"name": <uninitialized_value, "version": <uninitialized_value}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_10577(a0)
{
	r0 = Scope[1]
	Scope[1527][2] = a0
	if (Scope[1527][2]["__esModule"])
	{
		return Scope[1527][2]
	}
	Scope[1527][3] = Scope[1527][2]["default"]
	if (typeof(Scope[1527][3]) == "function")
	{
		Scope[1527][4] = func_unknown_10663
		Scope[1527][4]["prototype"] = Scope[1527][3]["prototype"]
	}
	else
	{
		Scope[1527][4] = {}
	}
	r4 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1527][4], r4, {"value": <true})
	r2 = Object["keys"](Scope[1527][2])
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_10885)
	return Scope[1527][4]
}
function func_unknown_10885(a0)
{
	r1 = Scope[1527]
	Scope[1528][2] = a0
	r0 = Object["getOwnPropertyDescriptor"](Scope[1527][2], Scope[1528][2])
	ACCU = r0["get"]
	if (r0["get"])
	{
		ACCU = r0
	}
	else
	{
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_10993
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r6 = ACCU
	ACCU = Object["defineProperty"](Scope[1527][4], Scope[1528][2], r6)
	return undefined
}
function func_unknown_10993()
{
	return Scope[1527][2][Scope[1528][2]]
}
function func_unknown_10663()
{
	r0 = unmapped(a0)
	r1 = <closure>
	ACCU = this instanceof <closure>
	if (this instanceof <closure>)
	{
		r6 = this["constructor"]
		r5 = r0
		ACCU = <invalid-map:6c666552["construct"](Scope[1527][3], r5, r6)
	}
	else
	{
		ACCU = Scope[1527][3]["apply"](this, r0)
	}
	return ACCU
}
function func_unknown_10476(a0)
{
	if (a0)
		&& (a0["__esModule"])
	r3 = "default"
	ACCU = Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r3)
		&& (Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r3))
	{
		ACCU = a0["default"]
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_1859(a0)
{
	r4 = Scope[1]
	Scope[1529][2] = a0
	r5 = Object[<invalid-map:61657263]
	r9 = ToName(Symbol[<invalid-map:74536f74])
	{}[r9] = {"value": "Module"}
	r0 = Object[<invalid-map:61657263](null, {})
	if (Scope[1529][2])
	{
		if (!Scope[1529][2] == undefined)
		{
			r5 = Generator(ToObject(Scope[1529][2]))
			r9 = 0
			while (true)
			{
				//JumpIfForInDone
				if (r5.next().value == undefined) continue
				r1 = r5.next().value
				r10 = Scope[1529]
				Scope[1530][2] = null
				Scope[1530][2] = r1
				if (Scope[1530][2] === "default") continue
				r3 = Object["getOwnPropertyDescriptor"](Scope[1529][2], Scope[1530][2])
				r13 = r0
				if (r3["get"])
				{
					ACCU = r3
					continue
				}
				{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_2070
				ACCU = Object["defineProperty"](r13, Scope[1530][2], {"enumerable": <true, "get": <uninitialized_value})
				ACCU = Scope[1529]
				ACCU = GeneratorStep(r9)
			}
		}
	}
	r0["default"] = Scope[1529][2]
	return Object[<invalid-map:65657266](r0)
}
function func_unknown_2070()
{
	return Scope[1529][2][Scope[1530][2]]
}
