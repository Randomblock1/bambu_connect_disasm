function func_unknown_1349355(a0)
{
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["aborted"]
	}
	r0 = ACCU
	if (r0 === false)
	{
		ACCU = Scope[598][2][<undefined]()
		r3 = "error"
		ACCU = <undefined
		r2 = new <undefined(r3)
		ACCU = Scope[598][2][<undefined](r2)
	}
	return undefined
}
function func_unknown_1349290(a0)
{
	r3 = a0["type"]
	r4 = a0["options"]
	r2 = Scope[596][19](r3, r4)
	ACCU = Scope[598][2][<undefined](r2)
	return undefined
}
function func_unknown_1348670(a0)
{
	if (Scope[596][20](a0))
	{
		r3 = "error"
		ACCU = <undefined
		r2 = new <undefined(r3)
		ACCU = Scope[598][2][<undefined](r2)
		ACCU = Scope[598][2][<undefined]()
	}
	r1 = Scope[1][13](Scope[598][2], Scope[596][10], Scope[596][12])
	r0 = r1[<invalid-map:6c6c6163]
	ACCU = r0(Scope[598][2])
	return undefined
}
function func_unknown_1348274(a0)
{
	r0 = Scope[1][10](this, Scope[596][2])
	if (r0["error"])
	{
		r0 = this[<undefined]
		r2 = "error"
		r3 = Scope[1][10](this, Scope[596][2])
		r3 = r3["error"]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[596][2])
		r0["error"] = a0
		r0 = this[<undefined]
		r2 = "error"
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[596][2])
		r0["error"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1348237()
{
	r0 = Scope[1][10](this, Scope[596][2])
	return r0["error"]
}
function func_unknown_1348048(a0)
{
	r0 = Scope[1][10](this, Scope[596][2])
	if (r0["message"])
	{
		r0 = this[<undefined]
		r2 = "message"
		r3 = Scope[1][10](this, Scope[596][2])
		r3 = r3["message"]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[596][2])
		r0["message"] = a0
		r0 = this[<undefined]
		r2 = "message"
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[596][2])
		r0["message"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1348007()
{
	r0 = Scope[1][10](this, Scope[596][2])
	return r0["message"]
}
function func_unknown_1347834(a0)
{
	r0 = Scope[1][10](this, Scope[596][2])
	if (r0[<undefined])
	{
		r0 = this[<undefined]
		r2 = <undefined
		r3 = Scope[1][10](this, Scope[596][2])
		r3 = r3[<undefined]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[596][2])
		r0[<undefined] = a0
		r0 = this[<undefined]
		r2 = <undefined
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[596][2])
		r0[<undefined] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1347799()
{
	r0 = Scope[1][10](this, Scope[596][2])
	return r0[<undefined]
}
function func_unknown_1347701()
{
	ACCU = Scope[596][16]["brandCheck"](this, Scope[597][2])
	r0 = Scope[1][10](this, Scope[596][5])
	if (!(r0 === Scope[596][27]))
	{
		r1 = this
		ACCU = Scope[1][12](r1, Scope[596][5], Scope[596][27])
		r1 = Scope[1][10](this, Scope[596][7])
		r0 = r1["abort"]
		ACCU = r0()
		r1 = this
		ACCU = Scope[1][12](r1, Scope[596][6], null)
	}
	return undefined
}
function func_unknown_1347676()
{
	return Scope[1][10](this, Scope[596][4])
}
function func_unknown_1347637()
{
	return Scope[1][10](this, Scope[596][3])
}
function func_unknown_1347610()
{
	return Scope[1][10](this, Scope[596][5])
}
function func_unknown_1346508(a0, a1)
{
	r4 = unmapped(a0)
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r11 = <closure>
	r13 = r0
	r12 = r15
	if (!r14)
	{
		ACCU = r13
		r12 = new r12(r0)
	}
	ACCU = this
	this = r12
	ACCU = Scope[1][11](this, Scope[596][10])
	r12 = this
	ACCU = Scope[1][11](r12, Scope[596][2], {<undefined: null, "error": null, "message": null})
	r12 = this
	ACCU = Scope[1][11](r12, Scope[596][3], null)
	r12 = this
	ACCU = Scope[1][11](r12, Scope[596][4], false)
	r12 = this
	ACCU = Scope[1][11](r12, Scope[596][5], Scope[596][25])
	r12 = this
	ACCU = Scope[1][11](r12, Scope[596][6], null)
	r12 = this
	ACCU = Scope[1][11](r12, Scope[596][7], null)
	ACCU = Scope[1][11](this, Scope[596][8])
	ACCU = Scope[1][11](this, Scope[596][9])
	ACCU = Scope[596][16]["util"]["markAsUncloneable"](this)
	r5 = "EventSource constructor"
	r13 = r4
	r15 = r5
	ACCU = Scope[596][16]["argumentLengthCheck"](r13, 1, r15)
	if (!Scope[596][23])
	{
		Scope[596][23] = true
		r13 = "EventSource is experimental, expect them to change at any time."
		ACCU = process["emitWarning"](r13, {"code": "UNDICI-ES"})
	}
	r15 = "url"
	r13 = r2
	r14 = r5
	r2 = Scope[596][16]["converters"]["USVString"](r13, r14, r15)
	r15 = "eventSourceInitDict"
	r13 = r3
	r14 = r5
	r3 = Scope[596][16]["converters"]["EventSourceInitDict"](r13, r14, r15)
	r14 = r3["dispatcher"]
	r12 = this
	ACCU = Scope[1][12](r12, Scope[596][8], r14)
	{"lastEventId": "", "reconnectionTime": <uninitialized_value}["reconnectionTime"] = Scope[596][24]
	r12 = this
	ACCU = Scope[1][12](r12, Scope[596][9], {"lastEventId": "", "reconnectionTime": <uninitialized_value})
	ACCU = undefined
	r7 = undefined
	r11 = <context>
	try
	{
		ACCU = <undefined
		r13 = r2
		r7 = new <undefined(r13, Scope[596][22]["settingsObject"]["baseUrl"])
		r12 = Scope[1][10](this, Scope[596][9])
		ACCU = r7[<undefined]
		r12[<undefined] = r7[<undefined]
	}
	catch
	{
		r12 = ACCU
		ACCU = null
		r12 = Scope[597]
		r15 = "SyntaxError"
		ACCU = <undefined
		throw new <undefined(Scope[599][2], r15)
	}
	r14 = r7[<invalid-map:66657268]
	r12 = this
	ACCU = Scope[1][12](r12, Scope[596][3], r14)
	r8 = Scope[596][28]
	if (r3["withCredentials"])
	{
		r8 = Scope[596][29]
		r12 = this
		ACCU = Scope[1][12](r12, Scope[596][4], true)
	}
	ACCU = r8 === "anonymous"
	if (r8 === "anonymous")
	{
		ACCU = "same-origin"
	}
	else
	{
		ACCU = "omit"
	}
	{"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"}["credentials"] = ACCU
	{"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"}["client"] = Scope[596][22]["settingsObject"]
	{"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"}["headersList"] = [["accept", {"name": "accept", "value": "text/event-stream"}]]
	{"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"}["cache"] = "no-store"
	{"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"}["initiator"] = "other"
	r15 = Scope[1][10](this, Scope[596][3])
	ACCU = <undefined
	[0][0] = new <undefined(r15)
	{"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"}["urlList"] = [0]
	r14 = Scope[596][15]({"redirect": "follow", "keepalive": <true, "mode": "cors", "credentials": <uninitialized_value, <undefined: "no-referrer"})
	r12 = this
	ACCU = Scope[1][12](r12, Scope[596][6], r14)
	r13 = this
	r12 = Scope[1][13](r13, Scope[596][10], Scope[596][11])
	r11 = r12[<invalid-map:6c6c6163]
	ACCU = r11(this)
	return this
}
function func_unknown_1343418()
{
	r2 = Scope[1]
	Scope[600][2] = null
	Scope[600][3] = null
	Scope[600][4] = null
	Scope[600][5] = null
	Scope[600][6] = null
	Scope[600][7] = null
	Scope[600][8] = null
	if (Scope[1][2450])
	{
		return Scope[1][2449]
	}
	Scope[1][2450] = 1
	r3 = Scope[1][2448]()
	Scope[600][2] = r3["isASCIINumber"]
	Scope[600][3] = r3["isValidLastEventId"]
	Scope[600][4] = [239, 187, 191]
	Scope[600][5] = 10
	Scope[600][6] = 13
	Scope[600][7] = 58
	Scope[600][8] = 32
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_1343573, Scope[1][44]["Transform"], func_unknown_1343891, func_unknown_1345308, func_unknown_1345699, func_unknown_1345966)
	{"EventSourceStream": <uninitialized_value}["EventSourceStream"] = func_unknown_1343573
	Scope[1][2449] = {"EventSourceStream": <uninitialized_value}
	return Scope[1][2449]
}
function func_unknown_1345966()
{
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}["data"] = undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}[<undefined] = undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}["id"] = undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}["retry"] = undefined
	this[<undefined] = {"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}
	return undefined
}
function func_unknown_1345699(a0)
{
	if (a0["retry"])
	{
		r1 = a0["retry"]
		if (Scope[600][2](r1))
		{
			r0 = this["state"]
			r2 = a0["retry"]
			r1 = <invalid-map:73726170(r2, 10)
			r0["reconnectionTime"] = <invalid-map:73726170(r2, 10)
			ACCU = r1
		}
	}
	if (a0["id"])
	{
		r1 = a0["id"]
		if (Scope[600][3](r1))
		{
			r0 = this["state"]
			r1 = a0["id"]
			r0["lastEventId"] = a0["id"]
			ACCU = r1
		}
	}
	if (!(a0["data"] === undefined))
	{
		r0 = this[<invalid-map:68737570]
		ACCU = a0[<undefined]
		r1 = this
		if (!a0[<undefined])
		{
			ACCU = "message"
		}
		{"type": <uninitialized_value, "options": <uninitialized_value}["type"] = ACCU
		{"data": <uninitialized_value, "lastEventId": <uninitialized_value, <undefined: <uninitialized_value}["data"] = a0["data"]
		r4 = this["state"]
		{"data": <uninitialized_value, "lastEventId": <uninitialized_value, <undefined: <uninitialized_value}["lastEventId"] = r4["lastEventId"]
		r4 = this["state"]
		{"data": <uninitialized_value, "lastEventId": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r4[<undefined]
		{"type": <uninitialized_value, "options": <uninitialized_value}["options"] = {"data": <uninitialized_value, "lastEventId": <uninitialized_value, <undefined: <uninitialized_value}
		ACCU = r0({"type": <uninitialized_value, "options": <uninitialized_value})
	}
	return undefined
}
function func_unknown_1345308(a0, a1)
{
	r4 = a0["length"]
	if (r4 === 0)
	{
		return undefined
	}
	r4 = a0[<invalid-map:65646e69]
	r0 = r4(Scope[600][7])
	if (r0 === 0)
	{
		return undefined
	}
	r1 = ""
	r2 = ""
	if (!r0 === -1)
	{
		r5 = a0[<invalid-map:61627573]
		r5 = r5(0, r0)
		r4 = r5["toString"]
		r6 = "utf8"
		r1 = r4(r6)
		r3 = (r0 + 1)
		r4 = a0[r3]
		if (r4 === Scope[600][8])
		{
			r3++
			r3 = r3
		}
		r5 = a0[<invalid-map:61627573]
		r5 = r5(r3)
		r4 = r5["toString"]
		r6 = "utf8"
		r2 = r4(r6)
	}
	else
	{
		r4 = a0["toString"]
		r6 = "utf8"
		r1 = r4(r6)
		r2 = ""
	}
	r4 = r1
	CASE_2 = r4 === "id"
	CASE_3 = r4 === <undefined
	switch ()
	case r1 === "data":
	{
		if (a1[r1] == undefined)
		{
			a1[r1] = r2
			ACCU = r2
		}
		else
		{
			r6 = a1[r1]
			r7 = "\n"
			ACCU = (r6 + (r7 + String(r2)))
			r7 = (r6 + (r7 + String(r2)))
			a1[r1] = ACCU
			ACCU = r7
		}
		break
	}
	case r4 === "retry":
	{
		if (Scope[600][2](r2))
		{
			a1[r1] = r2
			ACCU = r2
		}
		break
	}
	case CASE_2:
	{
		if (Scope[600][3](r2))
		{
			a1[r1] = r2
			ACCU = r2
		}
		break
	}
	case CASE_3:
	{
		r4 = r2["length"]
		if (r4 > 0)
		{
			a1[r1] = r2
			ACCU = r2
		}
	}
	default:
	{}
	return undefined
}
function func_unknown_1343891(a0, a1, a2)
{
	r0 = a0["length"]
	if (r0 === 0)
	{
		ACCU = a2()
		return undefined
	}
	if (this["buffer"])
	{
		[0, 0][0] = this["buffer"]
		[0, 0][1] = a0
		r1 = Buffer[<invalid-map:636e6f63]([0, 0])
		this["buffer"] = Buffer[<invalid-map:636e6f63]([0, 0])
		ACCU = r1
	}
	else
	{
		this["buffer"] = a0
		ACCU = a0
	}
	if (this["checkBOM"])
	{
		r0 = this["buffer"]
		r0 = r0["length"]
		CASE_1 = r0 === 2
		CASE_2 = r0 === 3
		switch ()
		case r0 === 1:
		{
			r0 = this["buffer"]
			r0 = r0[0]
			if (r0 === Scope[600][4][0])
			{
				ACCU = a2()
				return undefined
			}
			this["checkBOM"] = false
			ACCU = a2()
			return undefined
		}
		case CASE_1:
		{
			r0 = this["buffer"]
			r0 = r0[0]
			if (r0 === Scope[600][4][0])
			{
				r0 = this["buffer"]
				r0 = r0[1]
				if (r0 === Scope[600][4][1])
				{
					ACCU = a2()
					return undefined
				}
			}
			this["checkBOM"] = false
			break
		}
		case CASE_2:
		{
			r0 = this["buffer"]
			r0 = r0[0]
			if (r0 === Scope[600][4][0])
			{
				r0 = this["buffer"]
				r0 = r0[1]
				if (r0 === Scope[600][4][1])
				{
					r0 = this["buffer"]
					r0 = r0[2]
					if (r0 === Scope[600][4][2])
					{
						this["buffer"] = Buffer["alloc"](0)
						this["checkBOM"] = false
						ACCU = a2()
						return undefined
					}
				}
			}
			this["checkBOM"] = false
			break
		}
		default:
		{
			r0 = this["buffer"]
			r0 = r0[0]
			if (r0 === Scope[600][4][0])
			{
				r0 = this["buffer"]
				r0 = r0[1]
				if (r0 === Scope[600][4][1])
				{
					r0 = this["buffer"]
					r0 = r0[2]
					if (r0 === Scope[600][4][2])
					{
						r2 = this["buffer"]
						r1 = r2[<invalid-map:61627573]
						ACCU = r1(3)
						r1 = r1(3)
						this["buffer"] = ACCU
						ACCU = r1
					}
				}
			}
			this["checkBOM"] = false
		}
	}
	while (true)
	{
		r0 = this["pos"]
		r1 = this["buffer"]
		if (!r0 < r1["length"]) break
		if (this["eventEndCheck"])
		{
			if (this["crlfCheck"])
			{
				r0 = this["buffer"]
				r0 = r0[this["pos"]]
				if (r0 === Scope[600][5])
				{
					r2 = this["buffer"]
					r1 = r2[<invalid-map:61627573]
					r3 = (this["pos"] + 1)
					this["buffer"] = r1(r3)
					this["pos"] = 0
					this["crlfCheck"] = false
					continue
				}
				this["crlfCheck"] = false
			}
			r0 = this["buffer"]
			r0 = r0[this["pos"]]
			if (r0 === Scope[600][5])
			r0 = this["buffer"]
			r0 = r0[this["pos"]]
				|| (r0 === Scope[600][6])
			{
				r0 = this["buffer"]
				r0 = r0[this["pos"]]
				if (r0 === Scope[600][6])
				{
					this["crlfCheck"] = true
					ACCU = true
				}
				r2 = this["buffer"]
				r1 = r2[<invalid-map:61627573]
				r3 = (this["pos"] + 1)
				this["buffer"] = r1(r3)
				this["pos"] = 0
				r0 = this[<undefined]
				ACCU = !(r0["data"] === undefined)
				if (!!(r0["data"] === undefined))
				{
					r0 = this[<undefined]
					ACCU = r0[<undefined]
					if (!r0[<undefined])
					{
						r0 = this[<undefined]
						if (!r0["id"])
						{
							r0 = this[<undefined]
							ACCU = r0["retry"]
						}
					}
				}
				if (ACCU)
				{
					r0 = this["processEvent"]
					r2 = this[<undefined]
					ACCU = r0(r2)
				}
				r0 = this["clearEvent"]
				ACCU = r0()
				continue
			}
			this["eventEndCheck"] = false
			continue
		}
		r0 = this["buffer"]
		r0 = r0[this["pos"]]
		if (r0 === Scope[600][5])
		r0 = this["buffer"]
		r0 = r0[this["pos"]]
			|| (r0 === Scope[600][6])
		{
			r0 = this["buffer"]
			r0 = r0[this["pos"]]
			if (r0 === Scope[600][6])
			{
				this["crlfCheck"] = true
				ACCU = true
			}
			r0 = this["parseLine"]
			r3 = this["buffer"]
			r2 = r3[<invalid-map:61627573]
			r5 = this["pos"]
			r2 = r2(0, r5)
			r3 = this[<undefined]
			ACCU = r0(r2, r3)
			r2 = this["buffer"]
			r1 = r2[<invalid-map:61627573]
			r3 = (this["pos"] + 1)
			this["buffer"] = r1(r3)
			this["pos"] = 0
			this["eventEndCheck"] = true
			continue
		}
		this["pos"]++
		this["pos"] = this["pos"]
	}
	ACCU = a2()
	return undefined
}
function func_unknown_1343573(a0)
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
	r2["readableObjectMode"] = true
	//FindNonDefaultConstructorOrConstruct
	r6 = r2
	r4 = <closure>
	r7 = r0
	r5 = r9
	if (!r8)
	{
		ACCU = r7
		r5 = new r5(r6)
	}
	ACCU = this
	this = r5
	r6 = "state"
	r5 = this
	ACCU = Scope[1][7](r5, r6, null)
	r6 = "checkBOM"
	r5 = this
	ACCU = Scope[1][7](r5, r6, true)
	r6 = "crlfCheck"
	r5 = this
	ACCU = Scope[1][7](r5, r6, false)
	r6 = "eventEndCheck"
	r5 = this
	ACCU = Scope[1][7](r5, r6, false)
	r6 = "buffer"
	r5 = this
	ACCU = Scope[1][7](r5, r6, null)
	r6 = "pos"
	r5 = this
	ACCU = Scope[1][7](r5, r6, 0)
	r6 = <undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}["data"] = undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}[<undefined] = undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}["id"] = undefined
	{"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value}["retry"] = undefined
	r5 = this
	ACCU = Scope[1][7](r5, r6, {"data": <uninitialized_value, <undefined: <uninitialized_value, "id": <uninitialized_value, "retry": <uninitialized_value})
	r4 = this
	if (!r2["eventSourceSettings"])
	{
	}
	r4["state"] = {}
	if (r2[<invalid-map:68737570])
	{
		r5 = r2[<invalid-map:68737570]
		this[<invalid-map:68737570] = r2[<invalid-map:68737570]
		ACCU = r5
	}
	return this
}
function func_unknown_1343081()
{
	if (Scope[1][2447])
	{
		return Scope[1][2446]
	}
	Scope[1][2447] = 1
	{"isValidLastEventId": <uninitialized_value, "isASCIINumber": <uninitialized_value, "delay": <uninitialized_value}["isValidLastEventId"] = func_unknown_1343115
	{"isValidLastEventId": <uninitialized_value, "isASCIINumber": <uninitialized_value, "delay": <uninitialized_value}["isASCIINumber"] = func_unknown_1343157
	{"isValidLastEventId": <uninitialized_value, "isASCIINumber": <uninitialized_value, "delay": <uninitialized_value}["delay"] = func_unknown_1343283
	Scope[1][2446] = {"isValidLastEventId": <uninitialized_value, "isASCIINumber": <uninitialized_value, "delay": <uninitialized_value}
	return Scope[1][2446]
}
function func_unknown_1343283(a0)
{
	r0 = Scope[1]
	Scope[601][2] = a0
	ACCU = Promise
	return new Promise(func_unknown_1343306)
}
function func_unknown_1343306(a0)
{
	r1 = <undefined(a0, Scope[601][2])
	r0 = r1["unref"]
	ACCU = r0()
	return undefined
}
function func_unknown_1343157(a0)
{
	r1 = a0["length"]
	if (r1 === 0)
	{
		return false
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r1 = a0[<invalid-map:72616863]
		r1 = r1(r0)
		if (!r1 < 48)
		{
			r1 = a0[<invalid-map:72616863]
			r1 = r1(r0)
			if (!r1 > 57) continue
		}
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1343115(a0)
{
	r0 = a0[<invalid-map:65646e69]
	r2 = "\x00"
	r0 = r0(r2)
	return r0 === -1
}
function func_unknown_1336318()
{
	r4 = Scope[1]
	Scope[602][9] = null
	Scope[602][10] = null
	Scope[602][11] = null
	Scope[602][12] = null
	Scope[602][13] = null
	Scope[602][14] = null
	Scope[602][15] = null
	Scope[602][16] = null
	Scope[602][17] = null
	Scope[602][18] = null
	Scope[602][19] = null
	Scope[602][20] = null
	Scope[602][21] = null
	Scope[602][22] = null
	Scope[602][23] = null
	Scope[602][24] = null
	Scope[602][25] = null
	Scope[602][26] = null
	Scope[602][27] = null
	Scope[602][28] = null
	Scope[602][29] = null
	Scope[602][30] = null
	Scope[602][31] = null
	Scope[602][32] = null
	Scope[602][33] = null
	Scope[602][34] = null
	Scope[602][35] = null
	Scope[602][36] = func_unknown_1342864
	Scope[602][37] = func_unknown_1342904
	if (Scope[1][2445])
	{
		return Scope[1][2444]
	}
	Scope[1][2445] = 1
	r5 = Scope[1][1957]()
	Scope[602][9] = r5["webidl"]
	r5 = Scope[1][1954]()
	Scope[602][10] = r5["URLSerializer"]
	r5 = Scope[1][1960]()
	Scope[602][11] = r5["environmentSettingsObject"]
	r5 = Scope[1][2422]()
	r0 = r5["staticPropertyDescriptors"]
	Scope[602][12] = r5["states"]
	Scope[602][13] = r5["sentCloseFrameState"]
	Scope[602][14] = r5["sendHints"]
	r5 = Scope[1][2425]()
	Scope[602][15] = r5["kWebSocketURL"]
	Scope[602][16] = r5["kReadyState"]
	Scope[602][17] = r5["kController"]
	Scope[602][18] = r5["kBinaryType"]
	Scope[602][19] = r5["kResponse"]
	Scope[602][20] = r5["kSentClose"]
	Scope[602][21] = r5["kByteParser"]
	r5 = Scope[1][2428]()
	Scope[602][22] = r5["isConnecting"]
	Scope[602][23] = r5["isEstablished"]
	Scope[602][24] = r5["isClosing"]
	Scope[602][25] = r5["isValidSubprotocol"]
	Scope[602][26] = r5["fireEvent"]
	r5 = Scope[1][2434]()
	Scope[602][27] = r5["establishWebSocketConnection"]
	Scope[602][28] = r5["closeWebSocketConnection"]
	r5 = Scope[1][2440]()
	Scope[602][29] = r5["ByteParser"]
	Scope[602][30] = Scope[1][1876]["isBlobLike"]
	Scope[602][31] = Scope[1][2365]["getGlobalDispatcher"]
	Scope[602][32] = Scope[1][37]["types"]
	r5 = Scope[1][2419]()
	Scope[602][33] = r5[<undefined]
	Scope[602][34] = r5[<undefined]
	r5 = Scope[1][2443]()
	Scope[602][35] = r5["SendQueue"]
	r5 = Scope[602]
	Scope[603][2] = null
	r7 = <ClassBoilerplate
	ACCU = DefineClass(r7, func_unknown_1336965, <undefined, func_unknown_1338206, func_unknown_1338667, func_unknown_1339418, func_unknown_1339475, func_unknown_1339523, func_unknown_1339579, func_unknown_1339632, func_unknown_1339683, func_unknown_1339739, func_unknown_1339935, func_unknown_1339993, func_unknown_1340195, func_unknown_1340253, func_unknown_1340457, func_unknown_1340519, func_unknown_1340736, func_unknown_1340789)
	Scope[603][2] = func_unknown_1336965
	Scope[602][2] = new WeakMap(r0)
	Scope[602][3] = new WeakMap(r0)
	Scope[602][4] = new WeakMap(r0)
	Scope[602][5] = new WeakMap(r0)
	Scope[602][6] = new WeakMap(r0)
	Scope[602][7] = new WeakSet(r0)
	Scope[602][8] = func_unknown_1340970
	Scope[602]["prototype"]["CONNECTING"] = Scope[602][12]["CONNECTING"]
	Scope[602]["CONNECTING"] = Scope[602][12]["CONNECTING"]
	Scope[602]["prototype"]["OPEN"] = Scope[602][12]["OPEN"]
	Scope[602]["OPEN"] = Scope[602][12]["OPEN"]
	Scope[602]["prototype"]["CLOSING"] = Scope[602][12]["CLOSING"]
	Scope[602]["CLOSING"] = Scope[602][12]["CLOSING"]
	Scope[602]["prototype"]["CLOSED"] = Scope[602][12]["CLOSED"]
	Scope[602]["CLOSED"] = Scope[602][12]["CLOSED"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["CONNECTING"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["OPEN"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["CLOSING"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["CLOSED"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["url"] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["bufferedAmount"] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["onopen"] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["binaryType"] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["send"] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["extensions"] = Scope[1][1876]["kEnumerableProperty"]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}["protocol"] = Scope[1][1876]["kEnumerableProperty"]
	r9 = ToName(Symbol[<invalid-map:74536f74])
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value}[r9] = {"value": <undefined, "writable": <false, "enumerable": <false, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](Scope[602]["prototype"], {"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value, "url": <uninitialized_value, <undefined: <uninitialized_value, "bufferedAmount": <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "binaryType": <uninitialized_value, "send": <uninitialized_value, "extensions": <uninitialized_value, "protocol": <uninitialized_value})
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value}["CONNECTING"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value}["OPEN"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value}["CLOSING"] = r0
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value}["CLOSED"] = r0
	ACCU = Object[<invalid-map:69666564](Scope[602], {"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSING": <uninitialized_value, "CLOSED": <uninitialized_value})
	Scope[602][9]["converters"]["sequence<DOMString"] = Scope[602][9]["sequenceConverter"](Scope[602][9]["converters"]["DOMString"])
	Scope[602][9]["converters"]["DOMString or sequence<DOMString"] = func_unknown_1341954
	{"key": "protocols", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[602][9]["converters"]["DOMString or sequence<DOMString"]
	{"key": "protocols", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1342228
	[0, 0, 0][0] = {"key": "protocols", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "dispatcher", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[602][9]["converters"][<invalid-map:796e61]
	{"key": "dispatcher", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1342304
	[0, 0, 0][1] = {"key": "dispatcher", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "headers", "converter": <uninitialized_value}["converter"] = Scope[602][9]["nullableConverter"](Scope[602][9]["converters"]["HeadersInit"])
	[0, 0, 0][2] = {"key": "headers", "converter": <uninitialized_value}
	Scope[602][9]["converters"]["WebSocketInit"] = Scope[602][9]["dictionaryConverter"]([0, 0, 0])
	Scope[602][9]["converters"]["DOMString or sequence<DOMString> or WebSocketInit"] = func_unknown_1342461
	Scope[602][9]["converters"]["WebSocketSendData"] = func_unknown_1342657
	{<undefined: <uninitialized_value}[<undefined] = Scope[602]
	Scope[1][2444] = {<undefined: <uninitialized_value}
	return Scope[1][2444]
}
