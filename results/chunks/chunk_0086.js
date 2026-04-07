function func_unknown_32624(a0)
{
	r0 = a0["data"]
	return Scope[1][98](r0, func_unknown_32647)
}
function func_unknown_32647()
{
	return ""
}
function func_unknown_32581(a0)
{
	r0 = a0["data"]
	r2 = r0
	return Scope[1][98](r2, Scope[1][96], Scope[1][97])
}
function func_unknown_31257(a0)
{
	r0 = Scope[1]
	Scope[567][2] = a0
	Scope[567][3] = null
	Scope[567][4] = func_unknown_32087
	Scope[567][5] = func_unknown_32223
	Scope[567][3] = Scope[1][20]
	{"serialize": <uninitialized_value, "maxDepth": <uninitialized_value, "toJSON": <uninitialized_value, "toString": <uninitialized_value}["serialize"] = Scope[567][5]
	{"serialize": <uninitialized_value, "maxDepth": <uninitialized_value, "toJSON": <uninitialized_value, "toString": <uninitialized_value}["maxDepth"] = func_unknown_31303
	{"serialize": <uninitialized_value, "maxDepth": <uninitialized_value, "toJSON": <uninitialized_value, "toString": <uninitialized_value}["toJSON"] = func_unknown_31788
	{"serialize": <uninitialized_value, "maxDepth": <uninitialized_value, "toJSON": <uninitialized_value, "toString": <uninitialized_value}["toString"] = func_unknown_31849
	Scope[567][2][<invalid-map:6f707865] = {"serialize": <uninitialized_value, "maxDepth": <uninitialized_value, "toJSON": <uninitialized_value, "toString": <uninitialized_value}
	return undefined
}
function func_unknown_31849(a0)
{
	r0 = a0["data"]
	r1 = a0["transport"]
	ACCU = a0["transport"] == null
	if (a0["transport"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r1["inspectOptions"]
	}
	if (!ACCU)
	{
	}
	r2 = {}
	r4 = r0[<invalid-map:70616d]
	r3 = r4(func_unknown_31926)
	r6 = r2
	r7 = r3
	return Scope[567][3]["formatWithOptions"].call(Scope[567][3], r6, ...r7)
}
function func_unknown_31926(a0)
{
	if (!a0 == undefined)
	{
		r1 = <context>
		try
		{
			r5 = Scope[567][4]()
			r6 = ""
			r4 = a0
			ACCU = <invalid-map:4e4f534a[<invalid-map:69727473](r4, r5, r6)
			r0 = <invalid-map:4e4f534a[<invalid-map:69727473](r4, r5, r6)
			if (<invalid-map:4e4f534a[<invalid-map:69727473](r4, r5, r6) == undefined)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = <invalid-map:4e4f534a[<invalid-map:73726170](r0)
			}
			return ACCU
		}
		catch {}
		ACCU = null
		return a0
	}
	return undefined
}
function func_unknown_31788(a0)
{
	r0 = a0["data"]
	r6 = Scope[567][4]()
	r3 = <invalid-map:4e4f534a[<invalid-map:69727473](r0, r6)
	return <invalid-map:4e4f534a[<invalid-map:73726170](r3)
}
function func_unknown_31303(a0)
{
	r6 = Scope[567]
	r1 = null
	Scope[568][2] = null
	r0 = a0["data"]
	r1 = a0["transport"]
	ACCU = a0["depth"]
	r7 = a0
	if (a0["depth"] == undefined)
	{
		ACCU = r1 == null
		if (r1 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r1["depth"]
		}
		if (!ACCU == undefined)
		{
			ACCU = 6
		}
	}
	Scope[568][2] = ACCU
	if (!r0)
	{
		return r0
	}
	if (Scope[568][2] < 1)
	{
		ACCU = Array[<invalid-map:72417369](r0)
		if (Array[<invalid-map:72417369](r0))
		{
			ACCU = "[array]"
		}
		else
		{
			if (typeof(r0) == "object")
			ACCU = r0
				&& (r0)
			{
				ACCU = "[object]"
			}
			else
			{
				ACCU = r0
			}
		}
		return ACCU
	}
	r7 = Array[<invalid-map:72417369]
	if (Array[<invalid-map:72417369](r0))
	{
		r7 = r0[<invalid-map:70616d]
		return r7(func_unknown_31486)
	}
	if (!typeof(r0) == "object")
		|| (r0)
		&& (typeof(r0[<invalid-map:53496f74]) == "function")
	{
		return r0
	}
	if (r0 == null)
	{
		return null
	}
	if (r0 instanceof Error)
	{
		return r0
	}
	r3 = {}
	if (!r0 == undefined)
	{
		r7 = Generator(ToObject(r0))
		r11 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r7.next().value == undefined) continue
			r2 = r7.next().value
			r5 = r7.next().value
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](r0, r2)) continue
			//GetEnumeratedKeyedProperty
			{"data": <uninitialized_value, "depth": <uninitialized_value}["data"] = r5
			{"data": <uninitialized_value, "depth": <uninitialized_value}["depth"] = (Scope[568][2] - 1)
			r14 = Scope[None][2][<invalid-map:6f707865]["maxDepth"]({"data": <uninitialized_value, "depth": <uninitialized_value})
			r3[r5] = Scope[None][2][<invalid-map:6f707865]["maxDepth"]({"data": <uninitialized_value, "depth": <uninitialized_value})
			ACCU = r14
			ACCU = GeneratorStep(r11)
		}
	}
	return r3
}
function func_unknown_31486(a0)
{
	{"data": <uninitialized_value, "depth": <uninitialized_value}["data"] = a0
	{"data": <uninitialized_value, "depth": <uninitialized_value}["depth"] = (Scope[568][2] - 1)
	return Scope[567][2][<invalid-map:6f707865]["maxDepth"]({"data": <uninitialized_value, "depth": <uninitialized_value})
}
function func_unknown_32223(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = ACCU == null
	if (ACCU == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r2["serializeMapAndSet"]
	}
	r4 = ACCU
	r3 = !(r4 === false)
	ACCU = r1 instanceof Error
	if (r1 instanceof Error)
	{
		ACCU = r1["stack"]
	}
	else
	{
		ACCU = r1
		if (r1)
		{
			if (typeof(r1) == "function")
			{
				r4 = "[function]"
				r5 = r1["toString"]
				ACCU = (r4 + String(r5()))
			}
			else
			{
				if (r1 instanceof Date)
				{
					r4 = r1[<invalid-map:53496f74]
					ACCU = r4()
				}
				else
				{
					if (r3)
						&& (r1 instanceof Map)
						&& (Object[<invalid-map:6d6f7266])
					{
						ACCU = Object[<invalid-map:6d6f7266](r1)
					}
					else
					{
						if (r3)
							&& (r1 instanceof Set)
							&& (Array["from"])
						{
							ACCU = Array["from"](r1)
						}
						else
						{
							ACCU = r1
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_32087(a0)
{
	Scope[569][2] = null
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	Scope[569][2] = ACCU
	r1 = Scope[569]
	Scope[570][2] = null
	Scope[570][2] = new WeakSet(Scope[567])
	return func_unknown_32129
}
function func_unknown_32129(a0, a1)
{
	if (typeof(a1) == "object")
	{
		if (!a1 == null)
		{
			if (Scope[570][2]["has"](a1))
			{
				return undefined
			}
			ACCU = Scope[570][2]["add"](a1)
		}
	}
	r1 = a0
	r2 = a1
	return Scope[567][5](r1, r2, Scope[569][2])
}
function func_unknown_29262(a0)
{
	r0 = null
	r0 = a0["message"]
	r1 = a0["logger"]
	r2 = a0["transport"]
	ACCU = a0["data"]
	r4 = a0
	if (a0["data"] == undefined)
	{
		ACCU = r0 == null
		if (r0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["data"]
		}
	}
	r3 = ACCU
	r4 = typeof(r2["format"])
	CASE_1 = r4 === "function"
	switch ()
	case r4 === "string":
	{
		{"message": <uninitialized_value, "logger": <uninitialized_value, "transforms": <uninitialized_value, "transport": <uninitialized_value, "initialData": <uninitialized_value}["message"] = r0
		{"message": <uninitialized_value, "logger": <uninitialized_value, "transforms": <uninitialized_value, "transport": <uninitialized_value, "initialData": <uninitialized_value}["logger"] = r1
		[0, 0, 0][0] = Scope[1][93]
		[0, 0, 0][1] = Scope[1][92]
		[0, 0, 0][2] = Scope[1][94]
		{"message": <uninitialized_value, "logger": <uninitialized_value, "transforms": <uninitialized_value, "transport": <uninitialized_value, "initialData": <uninitialized_value}["transforms"] = [0, 0, 0]
		{"message": <uninitialized_value, "logger": <uninitialized_value, "transforms": <uninitialized_value, "transport": <uninitialized_value, "initialData": <uninitialized_value}["transport"] = r2
		[0][0] = r2["format"]
		r7 = 1
		r9 = GetIterator(r3)
		r8 = r9["next"]
		while (true)
		{
			r10 = r8()
			if (r10["done"]) break
			r6[r7] = r10["value"]
			r7++
			r7 = r7
		}
		{"message": <uninitialized_value, "logger": <uninitialized_value, "transforms": <uninitialized_value, "transport": <uninitialized_value, "initialData": <uninitialized_value}["initialData"] = [0]
		return Scope[1][90]({"message": <uninitialized_value, "logger": <uninitialized_value, "transforms": <uninitialized_value, "transport": <uninitialized_value, "initialData": <uninitialized_value})
	}
	case CASE_1:
	{
		r4 = r2["format"]
		{"data": <uninitialized_value, "level": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["data"] = r3
		ACCU = r0 == null
		r5 = r2
		if (r0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["level"]
		}
		if (!ACCU)
		{
			ACCU = <invalid-map:6f666e69
		}
		{"data": <uninitialized_value, "level": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["level"] = ACCU
		{"data": <uninitialized_value, "level": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = r1
		{"data": <uninitialized_value, "level": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = r0
		{"data": <uninitialized_value, "level": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = r2
		return r4({"data": <uninitialized_value, "level": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
	}
	default:
	{}
	return r3
}
function func_unknown_28631(a0)
{
	r0 = a0["eventName"]
	r1 = a0["eventSource"]
	r2 = a0["handlerArgs"]
	r6 = this["formatEventLog"]
	{"eventName": <uninitialized_value, "eventSource": <uninitialized_value, "handlerArgs": <uninitialized_value}["eventName"] = r0
	{"eventName": <uninitialized_value, "eventSource": <uninitialized_value, "handlerArgs": <uninitialized_value}["eventSource"] = r1
	{"eventName": <uninitialized_value, "eventSource": <uninitialized_value, "handlerArgs": <uninitialized_value}["handlerArgs"] = r2
	r4 = r6({"eventName": <uninitialized_value, "eventSource": <uninitialized_value, "handlerArgs": <uninitialized_value})
	if (r6({"eventName": <uninitialized_value, "eventSource": <uninitialized_value, "handlerArgs": <uninitialized_value}))
	{
		ACCU = this["scope"]
		if (this["scope"])
		{
			r7 = this["logger"]
			r6 = r7["scope"]
			r8 = this["scope"]
			ACCU = r6(r8)
		}
		else
		{
			ACCU = this["logger"]
		}
		r5 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r5[this["level"]]
		}
		r3 = ACCU
		if (!ACCU == null)
		{
			r6 = r3[<invalid-map:6c6c6163]
			r7 = r3
			r8 = r5
			r9 = r4
			ACCU = r6.call(r7, r8, ...r9)
		}
	}
	return undefined
}
function func_unknown_28517(a0)
{
	if (a0 == null)
		|| (!a0["loadURL"])
	{
		return {}
	}
	r0 = <context>
	try
	{
		{"id": <uninitialized_value, "url": <uninitialized_value}["id"] = a0["id"]
		r3 = a0["getURL"]
		{"id": <uninitialized_value, "url": <uninitialized_value}["url"] = r3()
		{"webContents": <uninitialized_value}["webContents"] = {"id": <uninitialized_value, "url": <uninitialized_value}
		return {"webContents": <uninitialized_value}
	}
	catch {}
	ACCU = null
	return {}
}
function func_unknown_28409(a0)
{
	if (!a0)
	ACCU = typeof(a0) == "object"
		|| (!typeof(a0) == "object")
	{
		ACCU = []
	}
	else
	{
		r2 = Object[<invalid-map:72746e65](a0)
		r1 = r2[<invalid-map:746c6966]
		r1 = r1(func_unknown_28470)
		r0 = r1[<invalid-map:70616d]
		ACCU = r0(func_unknown_28486)
	}
	return ACCU
}
function func_unknown_28486(a0)
{
	r3 = GetIterator(a0)
	r2 = r3["next"]
	r4 = false
	ACCU = null
	r7 = null
	r1 = a0
	r8 = <context>
	try
	{
		if (!false)
		r4 = true
		r9 = r2()
		ACCU = r9["done"]
			&& (!r9["done"])
		{
			r9 = r9["value"]
			r4 = false
			ACCU = r9
		}
		else
		{
			r0 = undefined
			r6 = -1
			r5 = -1
		}
	}
	catch
	{
		r6 = ACCU
		r5 = 0
		r7 = null
	}
	if (!r4)
	{
		r10 = <context>
		try
		{
			if (!r3["return"] == undefined)
			{
				r11 = r3["return"]
				ACCU = r11()
			}
			catch {}
		}
	}
	if (r5 === 0)
	{
		ACCU = r7
		throw r6
	}
	return r0
}
function func_unknown_28470(a0)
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
	return r1
}
function func_unknown_27824(a0)
{
	r0 = a0["eventName"]
	r1 = a0["eventSource"]
	r2 = a0["handlerArgs"]
	r11 = GetIterator(r2)
	r10 = r11["next"]
	r12 = false
	ACCU = null
	r15 = null
	r9 = r2
	r16 = <context>
	try
	{
		if (!false)
		r12 = true
		r17 = r10()
		ACCU = r17["done"]
			&& (!r17["done"])
		{
			r17 = r17["value"]
			r12 = false
			ACCU = r17
		}
		else
		{
			r4 = undefined
			r18 = []
			if (!r12)
			{
				r19 = 0
				r12 = true
				while (true)
				{
					r17 = r10()
					if (r17["done"]) break
					r18[r19] = r17["value"]
					r19++
					r19 = r19
					r5 = r18
					r14 = -1
					r13 = -1
				}
			}
		}
	}
	catch
	{
		r14 = ACCU
		r13 = 0
		r15 = null
	}
	if (!r12)
	{
		r18 = <context>
		try
		{
			if (!r11["return"] == undefined)
			{
				r19 = r11["return"]
				ACCU = r19()
			}
			catch {}
		}
	}
	if (r13 === 0)
	{
		ACCU = r15
		throw r14
	}
	if (typeof(this["format"]) == "function")
	{
		r9 = this["format"]
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}["args"] = r5
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}[<undefined] = r4
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}["eventName"] = r0
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}["eventSource"] = r1
		return r9({"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value})
	}
	r9 = this["formatters"]
	r3 = r9[r1]
	ACCU = r9[r1] == null
	if (r9[r1] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r3[r0]
	}
	r6 = ACCU
	r7 = r5
	if (typeof(r6) == "function")
	{
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}["args"] = r5
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}[<undefined] = r4
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}["eventName"] = r0
		{"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value}["eventSource"] = r1
		r7 = r6({"args": <uninitialized_value, <undefined: <uninitialized_value, "eventName": <uninitialized_value, "eventSource": <uninitialized_value})
	}
	if (!r7)
	{
		return undefined
	}
	r8 = {}
	if (Array[<invalid-map:72417369](r7))
	{
		r8["args"] = r7
		ACCU = r7
	}
	else
	{
		if (typeof(r7) == "object")
		{
			ACCU = Object[<invalid-map:69737361](r8, r7)
		}
	}
	if (r1 === "webContents")
	{
		r12 = this["getWebContentsDetails"]
		ACCU = r4 == null
		r11 = r8
		r13 = this
		if (r4 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r4["sender"]
		}
		r14 = ACCU
		r12 = r12(r14)
		ACCU = Object[<invalid-map:69737361](r11, r12)
	}
	r13 = this["format"]
	r12 = r13[<invalid-map:6c706572]
	r14 = "{eventSource}"
	ACCU = r1 === "app"
	if (r1 === "app")
	{
		ACCU = "App"
	}
	else
	{
		ACCU = "WebContents"
	}
	r15 = ACCU
	r12 = r12(r14, r15)
	r11 = r12[<invalid-map:6c706572]
	r13 = "{eventName}"
	[0, 0][0] = r11(r13, r0)
	[0, 0][1] = r8
	return [0, 0]
}
function func_unknown_27758()
{
	r1 = this["disposers"]
	r0 = r1[<invalid-map:45726f66]
	ACCU = r0(func_unknown_27784)
	this["disposers"] = []
	return undefined
}
function func_unknown_27784(a0)
{
	return a0()
}
function func_unknown_27633(a0, a1)
{
	r0 = Scope[1]
	Scope[571][2] = a0
	Scope[571][3] = null
	Scope[571][3] = {}
	r1 = a1[<invalid-map:45726f66]
	ACCU = r1(func_unknown_27667)
	if (Scope[571][2]["length"] > a1["length"])
	{
		r4 = a1["length"]
		r2 = Scope[571][2][<invalid-map:63696c73](r4)
		Scope[571][3]["unknownArgs"] = Scope[571][2][<invalid-map:63696c73](r4)
		ACCU = r2
	}
	return Scope[571][3]
}
function func_unknown_27667(a0, a1)
{
	Scope[571][3][a0] = Scope[571][2][a1]
	return undefined
}
function func_unknown_27593()
{
	r0 = this["disposeListeners"]
	ACCU = r0()
	return undefined
}
function func_unknown_27149(a0)
{
	r5 = Scope[1]
	Scope[572][2] = this
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = Scope[572][2]["setOptions"](r0)
	ACCU = Scope[572][2]["disposeListeners"]()
	r8 = Scope[572][2]["getEventNames"](Scope[572][2]["events"]["app"])
	r7 = GetIterator(r8)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r1 = r13
			r13 = Scope[572]
			Scope[573][2] = null
			Scope[573][2] = r1
			r16 = Scope[572][2]["externalApi"]["onAppEvent"](Scope[573][2], func_unknown_27300)
			ACCU = Scope[572][2]["disposers"][<invalid-map:68737570](r16)
			ACCU = Scope[572]
		}
		ACCU = -1
		r10 = -1
		r9 = -1
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r14 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r15 = r7["return"]
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	r8 = Scope[572][2]["getEventNames"](Scope[572][2]["events"]["webContents"])
	r7 = GetIterator(r8)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r2 = r13
			r13 = Scope[572]
			Scope[574][2] = null
			Scope[574][2] = r2
			r16 = Scope[572][2]["externalApi"]["onEveryWebContentsEvent"](Scope[574][2], func_unknown_27498)
			ACCU = Scope[572][2]["disposers"][<invalid-map:68737570](r16)
			ACCU = Scope[572]
		}
		ACCU = -1
		r10 = -1
		r9 = -1
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r14 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r15 = r7["return"]
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	return undefined
}
function func_unknown_27498()
{
	r1 = ...
	r0 = ...
	{"eventSource": "webContents", "eventName": <uninitialized_value, "handlerArgs": <uninitialized_value}["eventName"] = Scope[574][2]
	{"eventSource": "webContents", "eventName": <uninitialized_value, "handlerArgs": <uninitialized_value}["handlerArgs"] = r1
	ACCU = Scope[572][2]["handleEvent"]({"eventSource": "webContents", "eventName": <uninitialized_value, "handlerArgs": <uninitialized_value})
	return undefined
}
function func_unknown_27300()
{
	r1 = ...
	r0 = ...
	{"eventSource": "app", "eventName": <uninitialized_value, "handlerArgs": <uninitialized_value}["eventName"] = Scope[573][2]
	{"eventSource": "app", "eventName": <uninitialized_value, "handlerArgs": <uninitialized_value}["handlerArgs"] = r1
	ACCU = Scope[572][2]["handleEvent"]({"eventSource": "app", "eventName": <uninitialized_value, "handlerArgs": <uninitialized_value})
	return undefined
}
function func_unknown_26780(a0)
{
	r0 = a0["events"]
	r1 = a0["externalApi"]
	r2 = a0["level"]
	r3 = a0["logger"]
	r4 = a0["format"]
	r5 = a0["formatters"]
	r6 = a0["scope"]
	if (typeof(r0) == "object")
	{
		this["events"] = r0
		ACCU = r0
	}
	if (typeof(r1) == "object")
	{
		this["externalApi"] = r1
		ACCU = r1
	}
	if (typeof(r2) == "string")
	{
		this["level"] = r2
		ACCU = r2
	}
	if (typeof(r3) == "object")
	{
		this["logger"] = r3
		ACCU = r3
	}
	ACCU = typeof(r4) == "string"
	if (!typeof(r4) == "string")
	{
		ACCU = typeof(r4) == "function"
	}
	if (ACCU)
	{
		this["format"] = r4
		ACCU = r4
	}
	if (typeof(r5) == "object")
	{
		this["formatters"] = r5
		ACCU = r5
	}
	if (typeof(r6) == "string")
	{
		this["scope"] = r6
		ACCU = r6
	}
	return undefined
}
function func_unknown_25558(a0)
{
	r1 = Scope[1]
	Scope[575][2] = this
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r4 = "disposers"
	r5 = []
	ACCU = Scope[1][7](Scope[575][2], r4, r5)
	r4 = "format"
	r5 = "{eventSource}#{eventName}:"
	ACCU = Scope[1][7](Scope[575][2], r4, r5)
	r4 = "formatters"
	{"certificate-error": <uninitialized_value, "child-process-gone": <uninitialized_value, "render-process-gone": <uninitialized_value}["certificate-error"] = func_unknown_25683
	{"certificate-error": <uninitialized_value, "child-process-gone": <uninitialized_value, "render-process-gone": <uninitialized_value}["child-process-gone"] = func_unknown_25779
	{"certificate-error": <uninitialized_value, "child-process-gone": <uninitialized_value, "render-process-gone": <uninitialized_value}["render-process-gone"] = func_unknown_25833
	{"app": <uninitialized_value, "webContents": <uninitialized_value}["app"] = {"certificate-error": <uninitialized_value, "child-process-gone": <uninitialized_value, "render-process-gone": <uninitialized_value}
	{"console-message": <uninitialized_value, "did-fail-load": <uninitialized_value, "did-fail-provisional-load": <uninitialized_value, "plugin-crashed": <uninitialized_value, "preload-error": <uninitialized_value}["console-message"] = func_unknown_25946
	{"console-message": <uninitialized_value, "did-fail-load": <uninitialized_value, "did-fail-provisional-load": <uninitialized_value, "plugin-crashed": <uninitialized_value, "preload-error": <uninitialized_value}["did-fail-load"] = func_unknown_26031
	{"console-message": <uninitialized_value, "did-fail-load": <uninitialized_value, "did-fail-provisional-load": <uninitialized_value, "plugin-crashed": <uninitialized_value, "preload-error": <uninitialized_value}["did-fail-provisional-load"] = func_unknown_26189
	{"console-message": <uninitialized_value, "did-fail-load": <uninitialized_value, "did-fail-provisional-load": <uninitialized_value, "plugin-crashed": <uninitialized_value, "preload-error": <uninitialized_value}["plugin-crashed"] = func_unknown_26336
	{"console-message": <uninitialized_value, "did-fail-load": <uninitialized_value, "did-fail-provisional-load": <uninitialized_value, "plugin-crashed": <uninitialized_value, "preload-error": <uninitialized_value}["preload-error"] = func_unknown_26405
	{"app": <uninitialized_value, "webContents": <uninitialized_value}["webContents"] = {"console-message": <uninitialized_value, "did-fail-load": <uninitialized_value, "did-fail-provisional-load": <uninitialized_value, "plugin-crashed": <uninitialized_value, "preload-error": <uninitialized_value}
	ACCU = Scope[1][7](Scope[575][2], r4, {"app": <uninitialized_value, "webContents": <uninitialized_value})
	r4 = "events"
	ACCU = Scope[1][7](Scope[575][2], r4, {"app": {"certificate-error": <true, "child-process-gone": <true, "render-process-gone": <true}, "webContents": {"did-fail-load": <true, "did-fail-provisional-load": <true, "plugin-crashed": <true, "preload-error": <true, "unresponsive": <true}})
	r4 = "externalApi"
	ACCU = Scope[1][7](Scope[575][2], r4)
	r4 = "level"
	r5 = "error"
	ACCU = Scope[1][7](Scope[575][2], r4, r5)
	r4 = "scope"
	r5 = ""
	ACCU = Scope[1][7](Scope[575][2], r4, r5)
	ACCU = Scope[575][2]["setOptions"](r0)
	return undefined
}
function func_unknown_26405(a0)
{
	r0 = a0["args"]
	return Scope[575][2]["arrayToObject"](r0, ["preloadPath", "error"])
}
function func_unknown_26336(a0)
{
	r0 = a0["args"]
	return Scope[575][2]["arrayToObject"](r0, ["name", "version"])
}
function func_unknown_26189(a0)
{
	r0 = a0["args"]
	return Scope[575][2]["arrayToObject"](r0, ["errorCode", "errorDescription", "validatedURL", "isMainFrame", "frameProcessId", "frameRoutingId"])
}
function func_unknown_26031(a0)
{
	r0 = a0["args"]
	return Scope[575][2]["arrayToObject"](r0, ["errorCode", "errorDescription", "validatedURL", "isMainFrame", "frameProcessId", "frameRoutingId"])
}
function func_unknown_25946(a0)
{
	r5 = a0["args"]
	r7 = GetIterator(r5)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r4 = a0
	r12 = <context>
	try
	{
		if (!false)
		r8 = true
		r13 = r6()
		ACCU = r13["done"]
			&& (!r13["done"])
		{
			r13 = r13["value"]
			r8 = false
			ACCU = r13
		}
		else
		{
			r0 = undefined
			if (!r8)
			r8 = true
			r13 = r6()
				&& (!r13["done"])
			{
				r13 = r13["value"]
				r8 = false
				ACCU = r13
			}
			else
			{
				r1 = undefined
				if (!r8)
				r8 = true
				r13 = r6()
					&& (!r13["done"])
				{
					r13 = r13["value"]
					r8 = false
					ACCU = r13
				}
				else
				{
					r2 = undefined
					if (!r8)
					r8 = true
					r13 = r6()
						&& (!r13["done"])
					{
						r13 = r13["value"]
						r8 = false
						ACCU = r13
					}
					else
					{
						r3 = undefined
						r10 = -1
						r9 = -1
					}
				}
			}
		}
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r14 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r15 = r7["return"]
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r9 === 0)
	{
		ACCU = r11
		throw r10
	}
	if (!r0 < 3)
	{
		{"message": <uninitialized_value, "source": <uninitialized_value}["message"] = r1
		r5 = String(r3)
		r5 = (r5 + ":")
		{"message": <uninitialized_value, "source": <uninitialized_value}["source"] = (r5 + String(r2))
		return {"message": <uninitialized_value, "source": <uninitialized_value}
	}
	return undefined
}
function func_unknown_25833(a0)
{
	r3 = a0["args"]
	r5 = GetIterator(r3)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r2 = a0
	r10 = <context>
	try
	{
		if (!false)
		r6 = true
		r11 = r4()
		ACCU = r11["done"]
			&& (!r11["done"])
		{
			r11 = r11["value"]
			r6 = false
			ACCU = r11
		}
		else
		{
			r0 = undefined
			if (!r6)
			r6 = true
			r11 = r4()
				&& (!r11["done"])
			{
				r11 = r11["value"]
				r6 = false
				ACCU = r11
			}
			else
			{
				r1 = undefined
				r8 = -1
				r7 = -1
			}
		}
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
	if (r1)
	ACCU = typeof(r1) == "object"
		&& (typeof(r1) == "object")
	{
		r2 = { ...r1 }
		r4 = Scope[575][2]["getWebContentsDetails"](r0)
		r3 = r2
		ACCU = _CopyDataProperties(r3, r4)
		ACCU = r3
	}
	else
	{
		ACCU = []
	}
	return ACCU
}
function func_unknown_25779(a0)
{
	r0 = a0["args"]
	r1 = r0["length"]
	ACCU = r1 === 1
	if (r1 === 1)
	{
		ACCU = r0[0]
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_25683(a0)
{
	r0 = a0["args"]
	r3 = r0[<invalid-map:63696c73]
	r3 = r3(1, 4)
	return Scope[575][2]["arrayToObject"](r3, ["url", "error", "certificate"])
}
function func_unknown_25112(a0)
{
	ACCU = a0 instanceof Error
	if (a0 instanceof Error)
	{
		ACCU = a0
	}
	else
	{
		r2 = <invalid-map:4e4f534a[<invalid-map:69727473](a0)
		ACCU = Error
		ACCU = new Error(r2)
	}
	r0 = ACCU
	r1 = this["handle"]
	ACCU = r1(r0, {"errorName": "Unhandled rejection"})
	return undefined
}
function func_unknown_25054(a0)
{
	r0 = this["handle"]
	ACCU = r0(a0, {"errorName": "Unhandled"})
	return undefined
}
function func_unknown_24948(a0, a1)
{
	r0 = this["externalApi"]
	if (!this["externalApi"] == null)
	{
		r1 = r0["openUrl"]
		r3 = String(a0)
		r3 = (r3 + "?")
		ACCU = <undefined
		r5 = new <undefined(r1)
		r4 = r5["toString"]
		r3 = (r3 + String(r4()))
		ACCU = r1(r3)
	}
	return undefined
}
function func_unknown_24790()
{
	this["isActive"] = false
	r2 = "uncaughtException"
	r3 = this["handleError"]
	ACCU = process["removeListener"](r2, r3)
	r2 = "unhandledRejection"
	r3 = this["handleRejection"]
	ACCU = process["removeListener"](r2, r3)
	return undefined
}
function func_unknown_24569(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r2 = ACCU
	r0 = r2["onError"]
	r1 = r2["showDialog"]
	if (!this["isActive"])
	{
		this["isActive"] = true
		r2 = this["setOptions"]
		{"onError": <uninitialized_value, "showDialog": <uninitialized_value}["onError"] = r0
		{"onError": <uninitialized_value, "showDialog": <uninitialized_value}["showDialog"] = r1
		ACCU = r2({"onError": <uninitialized_value, "showDialog": <uninitialized_value})
		r4 = "uncaughtException"
		r5 = this["handleError"]
		ACCU = process["on"](r4, r5)
		r4 = "unhandledRejection"
		r5 = this["handleRejection"]
		ACCU = process["on"](r4, r5)
	}
	return undefined
}
function func_unknown_24349(a0)
{
	r0 = a0["externalApi"]
	r1 = a0["logFn"]
	r2 = a0["onError"]
	r3 = a0["showDialog"]
	if (typeof(r0) == "object")
	{
		this["externalApi"] = r0
		ACCU = r0
	}
	if (typeof(r1) == "function")
	{
		this["logFn"] = r1
		ACCU = r1
	}
	if (typeof(r2) == "function")
	{
		this["onError"] = r2
		ACCU = r2
	}
	if (typeof(r3) == "boolean")
	{
		this["showDialog"] = r3
		ACCU = r3
	}
	return undefined
}
function func_unknown_23857(a0, a1)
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
	r9 = ACCU
	ACCU = r9["logFn"]
	if (r9["logFn"] == undefined)
	{
		ACCU = this["logFn"]
	}
	r1 = ACCU
	ACCU = r9["onError"]
	if (r9["onError"] == undefined)
	{
		ACCU = this["onError"]
	}
	r2 = ACCU
	ACCU = r9["processType"]
	if (r9["processType"] == undefined)
	{
		ACCU = "browser"
	}
	r3 = ACCU
	ACCU = r9["showDialog"]
	if (r9["showDialog"] == undefined)
	{
		ACCU = this["showDialog"]
	}
	r4 = ACCU
	ACCU = r9["errorName"]
	if (r9["errorName"] == undefined)
	{
		ACCU = ""
	}
	r5 = ACCU
	r0 = Scope[1][89](r0)
	try
	{
		if (typeof(r2) == "function")
		{
			r6 = this["externalApi"]
			if (this["externalApi"] == null)
			{
				ACCU = undefined
			}
			else
			{
				r10 = r6["getVersions"]
				if (!r10())
				{
					r7 = {}
					r8 = this["createIssue"]
					{"createIssue": <uninitialized_value, "error": <uninitialized_value, "errorName": <uninitialized_value, "processType": <uninitialized_value, "versions": <uninitialized_value}["createIssue"] = r8
					{"createIssue": <uninitialized_value, "error": <uninitialized_value, "errorName": <uninitialized_value, "processType": <uninitialized_value, "versions": <uninitialized_value}["error"] = r0
					{"createIssue": <uninitialized_value, "error": <uninitialized_value, "errorName": <uninitialized_value, "processType": <uninitialized_value, "versions": <uninitialized_value}["errorName"] = r5
					{"createIssue": <uninitialized_value, "error": <uninitialized_value, "errorName": <uninitialized_value, "processType": <uninitialized_value, "versions": <uninitialized_value}["processType"] = r3
					{"createIssue": <uninitialized_value, "error": <uninitialized_value, "errorName": <uninitialized_value, "processType": <uninitialized_value, "versions": <uninitialized_value}["versions"] = r7
					r10 = r2({"createIssue": <uninitialized_value, "error": <uninitialized_value, "errorName": <uninitialized_value, "processType": <uninitialized_value, "versions": <uninitialized_value})
					if (r10 === false)
					{
						return undefined
						if (r5)
						{
							ACCU = r1(r5, r0)
						}
						else
						{
							ACCU = r1(r0)
							if (r4)
							{
								r10 = r5[<invalid-map:6c636e69]
								r12 = "rejection"
								if (!(r10(r12)))
								{
									if (this["externalApi"])
									{
										r11 = this["externalApi"]
										r10 = r11["showErrorBox"]
										r12 = "A JavaScript error occurred in the"
										r12 = (r12 + String(r3))
										r12 = (r12 + " process")
										r13 = r0["stack"]
										ACCU = r10(r12, r13)
									}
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
		ACCU = null
		ACCU = <context>
	}
	return undefined
}
