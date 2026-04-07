function func_unknown_23368(a0)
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
	r4 = ACCU
	r0 = r4["externalApi"]
	ACCU = r4["logFn"]
	if (r4["logFn"] == undefined)
	{
		ACCU = undefined
	}
	r1 = ACCU
	ACCU = r4["onError"]
	if (r4["onError"] == undefined)
	{
		ACCU = undefined
	}
	r2 = ACCU
	ACCU = r4["showDialog"]
	if (r4["showDialog"] == undefined)
	{
		ACCU = undefined
	}
	r3 = ACCU
	r6 = "externalApi"
	ACCU = Scope[1][7](this, r6)
	r6 = "isActive"
	r5 = this
	ACCU = Scope[1][7](r5, r6, false)
	r6 = "logFn"
	ACCU = Scope[1][7](this, r6)
	r6 = "onError"
	ACCU = Scope[1][7](this, r6)
	r6 = "showDialog"
	r5 = this
	ACCU = Scope[1][7](r5, r6, true)
	r6 = this["createIssue"]
	r5 = r6["bind"]
	this["createIssue"] = r5(this)
	r6 = this["handleError"]
	r5 = r6["bind"]
	this["handleError"] = r5(this)
	r6 = this["handleRejection"]
	r5 = r6["bind"]
	this["handleRejection"] = r5(this)
	r4 = this["setOptions"]
	{"externalApi": <uninitialized_value, "logFn": <uninitialized_value, "onError": <uninitialized_value, "showDialog": <uninitialized_value}["externalApi"] = r0
	{"externalApi": <uninitialized_value, "logFn": <uninitialized_value, "onError": <uninitialized_value, "showDialog": <uninitialized_value}["logFn"] = r1
	{"externalApi": <uninitialized_value, "logFn": <uninitialized_value, "onError": <uninitialized_value, "showDialog": <uninitialized_value}["onError"] = r2
	{"externalApi": <uninitialized_value, "logFn": <uninitialized_value, "onError": <uninitialized_value, "showDialog": <uninitialized_value}["showDialog"] = r3
	ACCU = r4({"externalApi": <uninitialized_value, "logFn": <uninitialized_value, "onError": <uninitialized_value, "showDialog": <uninitialized_value})
	r6 = this["startCatching"]
	r5 = r6["bind"]
	this["startCatching"] = r5(this)
	r6 = this["stopCatching"]
	r5 = r6["bind"]
	this["stopCatching"] = r5(this)
	return undefined
}
function func_unknown_23059(a0)
{
	r1 = Scope[1]
	Scope[576][2] = this
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = Scope[576][2]["transports"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = Array[<invalid-map:72417369](r0)
	if (Array[<invalid-map:72417369](r0))
	{
		ACCU = r0
	}
	else
	{
		ACCU = Object[<invalid-map:72746e65](r0)
	}
	r4 = ACCU
	r3 = r4[<invalid-map:70616d]
	r3 = r3(func_unknown_23128)
	r2 = r3[<invalid-map:746c6966]
	return r2(Boolean)
}
function func_unknown_23128(a0)
{
	r0 = typeof(a0)
	CASE_1 = r0 === "function"
	switch ()
	case r0 === "string":
	{
		ACCU = Scope[576][2]["transports"][a0]
		if (Scope[576][2]["transports"][a0])
		{
			[0, 0][0] = a0
			[0, 0][1] = Scope[576][2]["transports"][a0]
			ACCU = [0, 0]
		}
		else
		{
			ACCU = null
		}
		return ACCU
	}
	case CASE_1:
	{
		[0, 0][0] = a0["name"]
		[0, 0][1] = a0
		return [0, 0]
	}
	default:
	{}
	ACCU = Array[<invalid-map:72417369](a0)
	if (Array[<invalid-map:72417369](a0))
	{
		ACCU = a0
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_23038(a0)
{
	return undefined
}
function func_unknown_22408(a0, a1)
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
	r8 = ACCU
	ACCU = r8["transports"]
	if (r8["transports"] == undefined)
	{
		ACCU = this["transports"]
	}
	r1 = ACCU
	r8 = r0["cmd"]
	if (r8 === "errorHandler")
	{
		r9 = this["errorHandler"]
		r8 = r9["handle"]
		r10 = r0["error"]
		{"errorName": <uninitialized_value, "processType": "renderer", "showDialog": <uninitialized_value}["errorName"] = r0["errorName"]
		//ToBoolean
		{"errorName": <uninitialized_value, "processType": "renderer", "showDialog": <uninitialized_value}["showDialog"] = r0["showDialog"]
		ACCU = r8(r10, {"errorName": <uninitialized_value, "processType": "renderer", "showDialog": <uninitialized_value})
		return undefined
	}
	r3 = r0["level"]
	if (!this["allowUnknownLevel"])
	{
		r9 = this["levels"]
		r8 = r9[<invalid-map:6c636e69]
		r10 = r0["level"]
		ACCU = r8(r10)
		if (r8(r10))
		{
			ACCU = r0["level"]
		}
		else
		{
			ACCU = <invalid-map:6f666e69
		}
		r3 = ACCU
	}
	{"date": <uninitialized_value, "logId": <uninitialized_value}["date"] = new Date(r0)
	{"date": <uninitialized_value, "logId": <uninitialized_value}["logId"] = this["logId"]
	r10 = r0
	ACCU = _CopyDataProperties({"date": <uninitialized_value, "logId": <uninitialized_value}, r10)
	r9 = "level"
	{"date": <uninitialized_value, "logId": <uninitialized_value}[r9] = r3
	r9 = "variables"
	r11 = this["variables"]
	r10 = { ...r11 }
	r12 = r0["variables"]
	r11 = r10
	ACCU = _CopyDataProperties(r11, r12)
	{"date": <uninitialized_value, "logId": <uninitialized_value}[r9] = r11
	r4 = {"date": <uninitialized_value, "logId": <uninitialized_value}
	r8 = this["transportEntries"]
	r10 = r8(r1)
	r9 = GetIterator(r10)
	r8 = r9["next"]
	r10 = false
	ACCU = null
	r13 = null
	r14 = <context>
	try
	{
		while (true)
		{
			r10 = true
			r15 = r8()
			if (r15["done"]) break
			r15 = r15["value"]
			r10 = false
			r2 = r15
			r15 = Scope[1]
			Scope[577][2] = null
			Scope[577][3] = null
			r18 = GetIterator(r2)
			r17 = r18["next"]
			r19 = false
			ACCU = null
			r22 = null
			r16 = r2
			r23 = <context>
			try
			{
				if (!false)
				r19 = true
				r24 = r17()
				ACCU = r24["done"]
					&& (!r24["done"])
				{
					r24 = r24["value"]
					r19 = false
					ACCU = r24
				}
				else
				{
					Scope[577][2] = undefined
					if (!r19)
					r19 = true
					r24 = r17()
						&& (!r24["done"])
					{
						r24 = r24["value"]
						r19 = false
						ACCU = r24
					}
					else
					{
						Scope[577][3] = undefined
						r21 = -1
						r20 = -1
					}
				}
			}
			catch
			{
				r21 = ACCU
				r20 = 0
				r22 = null
			}
			ACCU = r19
			if (!r19)
			{
				r25 = <context>
				try
				{
					if (!r18["return"] == undefined)
					{
						r26 = r18["return"]
						ACCU = r26()
					}
					catch {}
					if (r20 === 0)
					{
						ACCU = r22
						ACCU = Scope[1]
						r11 = 0
						r13 = null
						r12 = r21
						break
						if (!typeof(Scope[1][3]) == "function") continue
						if (Scope[1][3]["level"] === false) continue
						r16 = this["compareLevels"]
						r19 = r0["level"]
						if (!r16(Scope[1][3]["level"], r19)) continue
						r16 = <context>
						try
						{
							r18 = this["hooks"]
							r17 = r18[<invalid-map:75646572]
							ACCU = r17(func_unknown_22923, r4)
							r7 = r17(func_unknown_22923, r4)
							if (r17(func_unknown_22923, r4))
							{
								r18 = { ...r7 }
								r18["data"] = Array.from(r7["data"])
								ACCU = Scope[1][3](r18)
								continue
							}
							catch {}
							r17 = ACCU
							ACCU = null
							r17 = Scope[1]
							r18 = this["processInternalErrorFn"]
							ACCU = r18(Scope[578][2])
							ACCU = Scope[1]
							ACCU = Scope[0]
						}
						r12 = -1
						r11 = -1
					}
				}
			}
		}
	}
	catch
	{
		r12 = ACCU
		r11 = 0
		r13 = null
	}
	if (!r10)
	{
		r16 = <context>
		try
		{
			if (!r9["return"] == undefined)
			{
				r17 = r9["return"]
				ACCU = r17()
			}
			catch {}
		}
	}
	if (r11 === 0)
	{
		ACCU = r13
		throw r12
	}
	return undefined
}
function func_unknown_22923(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		r1 = a0
		ACCU = a1(r1, Scope[1][3], Scope[1][2])
	}
	return ACCU
}
function func_unknown_22272(a0, a1)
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
	r1 = ACCU
	r2 = this["buffering"]
	if (r2["enabled"])
	{
		r3 = this["buffering"]
		r2 = r3["addMessage"]
		{"data": <uninitialized_value, "date": <uninitialized_value}["data"] = r0
		{"data": <uninitialized_value, "date": <uninitialized_value}["date"] = new Date(r0)
		r6 = r1
		ACCU = _CopyDataProperties({"data": <uninitialized_value, "date": <uninitialized_value}, r6)
		ACCU = r2({"data": <uninitialized_value, "date": <uninitialized_value})
	}
	else
	{
		r2 = this["processMessage"]
		{"data": <uninitialized_value}["data"] = r0
		r6 = r1
		ACCU = _CopyDataProperties({"data": <uninitialized_value}, r6)
		ACCU = r2({"data": <uninitialized_value})
	}
	return undefined
}
function func_unknown_22199(a0)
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
	r0 = ACCU
	r1 = this["initializeFn"]
	{"logger": <uninitialized_value}["logger"] = this
	r5 = this["dependencies"]
	ACCU = _CopyDataProperties({"logger": <uninitialized_value}, r5)
	r5 = r0
	ACCU = _CopyDataProperties({"logger": <uninitialized_value}, r5)
	ACCU = r1({"logger": <uninitialized_value})
	return undefined
}
function func_unknown_22103(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = this["levels"]
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r5 = r2[<invalid-map:65646e69]
	r3 = r5(r0)
	r5 = r2[<invalid-map:65646e69]
	r4 = r5(r1)
	if (r4 === -1)
	ACCU = r3 === -1
		|| (r3 === -1)
	{
		ACCU = true
	}
	else
	{
		ACCU = r4 <= r3
	}
	return ACCU
}
function func_unknown_21847(a0)
{
	if (typeof(a0) == "string")
	{
		{"logId": <uninitialized_value}["logId"] = a0
		a0 = {"logId": <uninitialized_value}
		ACCU = {"logId": <uninitialized_value}
	}
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}["dependencies"] = this["dependencies"]
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}["errorHandler"] = this["errorHandler"]
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}["initializeFn"] = this["initializeFn"]
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}["isDev"] = this["isDev"]
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}["transportFactories"] = this["transportFactories"]
	r3 = this["variables"]
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}["variables"] = { ...r3 }
	r3 = a0
	ACCU = _CopyDataProperties({"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value}, r3)
	ACCU = Scope[1][88]
	return new Scope[1][88]({"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "transportFactories": <uninitialized_value, "variables": <uninitialized_value})
}
function func_unknown_21665(a0)
{
	r0 = this["processMessage"]
	ACCU = r0({"data": ["log.catchErrors is deprecated. Use log.errorHandler instead"], "level": <invalid-map:6e726177}, {"transports": ["console"]})
	r1 = this["errorHandler"]
	r0 = r1["startCatching"]
	return r0(a0)
}
function func_unknown_21527(a0, a1)
{
	r1 = Scope[1]
	Scope[579][2] = this
	Scope[579][3] = null
	Scope[579][3] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = Scope[579][2]["levels"]["length"]
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	if (!(r0 === false))
	{
		r4 = r0
		ACCU = Scope[579][2]["levels"][<invalid-map:696c7073](r4, 0, Scope[579][3])
	}
	Scope[579][2][Scope[579][3]] = func_unknown_21594
	Scope[579][2]["functions"][Scope[579][3]] = Scope[579][2][Scope[579][3]]
	return undefined
}
function func_unknown_21594()
{
	r1 = ...
	r0 = ...
	{"level": <uninitialized_value}["level"] = Scope[579][3]
	return Scope[579][2]["logData"](r1, {"level": <uninitialized_value})
}
function func_unknown_21458(a0)
{
	r0 = a0["logId"]
	r1 = this["instances"]
	ACCU = r1[r0]
	if (!r1[r0])
	{
		r1 = this["instances"]
		ACCU = r1["default"]
	}
	return ACCU
}
function func_unknown_20258(a0)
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
	r18 = ACCU
	ACCU = r18["allowUnknownLevel"]
	if (r18["allowUnknownLevel"] == undefined)
	{
		ACCU = false
	}
	r0 = ACCU
	if (r18["dependencies"] == undefined)
	{
	}
	r1 = {}
	r2 = r18["errorHandler"]
	r3 = r18["eventLogger"]
	r4 = r18["initializeFn"]
	ACCU = r18["isDev"]
	if (r18["isDev"] == undefined)
	{
		ACCU = false
	}
	r5 = ACCU
	ACCU = r18["levels"]
	if (r18["levels"] == undefined)
	{
		ACCU = ["error", <invalid-map:6e726177, <invalid-map:6f666e69, "verbose", <invalid-map:75626564, "silly"]
	}
	r6 = ACCU
	r7 = r18["logId"]
	if (r18["transportFactories"] == undefined)
	{
	}
	r8 = {}
	r9 = r18["variables"]
	r20 = "dependencies"
	r21 = {}
	r19 = this
	ACCU = Scope[1][7](r19, r20, r21)
	r20 = "errorHandler"
	r19 = this
	ACCU = Scope[1][7](r19, r20, null)
	r20 = "eventLogger"
	r19 = this
	ACCU = Scope[1][7](r19, r20, null)
	r20 = "functions"
	r21 = {}
	r19 = this
	ACCU = Scope[1][7](r19, r20, r21)
	r20 = "hooks"
	r21 = []
	r19 = this
	ACCU = Scope[1][7](r19, r20, r21)
	r20 = "isDev"
	r19 = this
	ACCU = Scope[1][7](r19, r20, false)
	r20 = "levels"
	r19 = this
	ACCU = Scope[1][7](r19, r20, null)
	r20 = "logId"
	r19 = this
	ACCU = Scope[1][7](r19, r20, null)
	r20 = "scope"
	r19 = this
	ACCU = Scope[1][7](r19, r20, null)
	r20 = "transports"
	r21 = {}
	r19 = this
	ACCU = Scope[1][7](r19, r20, r21)
	r20 = "variables"
	r21 = {}
	r19 = this
	ACCU = Scope[1][7](r19, r20, r21)
	r20 = this["addLevel"]
	r19 = r20["bind"]
	this["addLevel"] = r19(this)
	r20 = this[<invalid-map:61657263]
	r19 = r20["bind"]
	this[<invalid-map:61657263] = r19(this)
	r20 = this["initialize"]
	r19 = r20["bind"]
	this["initialize"] = r19(this)
	r20 = this["logData"]
	r19 = r20["bind"]
	this["logData"] = r19(this)
	r20 = this["processMessage"]
	r19 = r20["bind"]
	this["processMessage"] = r19(this)
	this["allowUnknownLevel"] = r0
	ACCU = Scope[1][87]
	this["buffering"] = new Scope[1][87](this)
	this["dependencies"] = r1
	this["initializeFn"] = r4
	this["isDev"] = r5
	this["levels"] = r6
	this["logId"] = r7
	this["scope"] = Scope[1][86](this)
	this["transportFactories"] = r8
	r18 = this
	if (!r9)
	{
	}
	r18["variables"] = {}
	r20 = this["levels"]
	r19 = GetIterator(r20)
	r18 = r19["next"]
	r20 = false
	ACCU = null
	r23 = null
	r24 = <context>
	try
	{
		while (true)
		{
			r20 = true
			r25 = r18()
			if (r25["done"]) break
			r25 = r25["value"]
			r20 = false
			r10 = r25
			r17 = r10
			r25 = this["addLevel"]
			ACCU = r25(r10, false)
		}
		ACCU = -1
		r22 = -1
		r21 = -1
	}
	catch
	{
		r22 = ACCU
		r21 = 0
		r23 = null
	}
	if (!r20)
	{
		r25 = <context>
		try
		{
			if (!r19["return"] == undefined)
			{
				r26 = r19["return"]
				ACCU = r26()
			}
			catch {}
		}
	}
	if (r21 === 0)
	{
		ACCU = r23
		throw r22
	}
	this[<invalid-map:676f6c] = this[<invalid-map:6f666e69]
	r18 = this["functions"]
	r18[<invalid-map:676f6c] = this[<invalid-map:676f6c]
	this["errorHandler"] = r2
	if (!r2 == null)
	{
		r18 = r2["setOptions"]
		r20 = { ...r1 }
		r20["logFn"] = this["error"]
		ACCU = r18(r20)
	}
	this["eventLogger"] = r3
	if (!r3 == null)
	{
		r18 = r3["setOptions"]
		r20 = { ...r1 }
		r20["logger"] = this
		ACCU = r18(r20)
	}
	r20 = Object[<invalid-map:72746e65](r8)
	r19 = GetIterator(r20)
	r18 = r19["next"]
	r20 = false
	ACCU = null
	r23 = null
	r24 = <context>
	try
	{
		while (true)
		{
			r20 = true
			r25 = r18()
			if (r25["done"]) break
			r25 = r25["value"]
			r20 = false
			r11 = r25
			r27 = GetIterator(r11)
			r26 = r27["next"]
			r28 = false
			ACCU = null
			r31 = null
			r32 = <context>
			try
			{
				if (!false)
				r28 = true
				r33 = r26()
				ACCU = r33["done"]
					&& (!r33["done"])
				{
					r33 = r33["value"]
					r28 = false
					ACCU = r33
				}
				else
				{
					r14 = undefined
					if (!r28)
					r28 = true
					r33 = r26()
						&& (!r33["done"])
					{
						r33 = r33["value"]
						r28 = false
						ACCU = r33
					}
					else
					{
						r15 = undefined
						r30 = -1
						r29 = -1
					}
				}
			}
			catch
			{
				r30 = ACCU
				r29 = 0
				r31 = null
			}
			ACCU = r28
			if (!r28)
			{
				r34 = <context>
				try
				{
					if (!r27["return"] == undefined)
					{
						r35 = r27["return"]
						ACCU = r35()
					}
					catch {}
					if (!r29 === 0) continue
					ACCU = r31
					r21 = 0
					r23 = null
					r22 = r30
					break
					r25 = this["transports"]
					r25[r14] = r15(this, r1)
				}
				r22 = -1
				r21 = -1
			}
		}
	}
	catch
	{
		r22 = ACCU
		r21 = 0
		r23 = null
	}
	if (!r20)
	{
		r25 = <context>
		try
		{
			if (!r19["return"] == undefined)
			{
				r26 = r19["return"]
				ACCU = r26()
			}
			catch {}
		}
	}
	if (r21 === 0)
	{
		ACCU = r23
		throw r22
	}
	Scope[1][88]["instances"][r7] = this
	return undefined
}
function func_unknown_20159()
{
	this["enabled"] = false
	this["buffer"] = []
	return undefined
}
function func_unknown_20072()
{
	r0 = Scope[1]
	Scope[580][2] = this
	Scope[580][2]["enabled"] = false
	ACCU = Scope[580][2]["buffer"][<invalid-map:45726f66](func_unknown_20111)
	Scope[580][2]["buffer"] = []
	return undefined
}
function func_unknown_20111(a0)
{
	return Scope[580][2]["processMessage"](a0)
}
function func_unknown_20047()
{
	this["enabled"] = []
	return undefined
}
function func_unknown_20018(a0)
{
	r1 = this["buffer"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_19831(a0)
{
	r0 = a0["processMessage"]
	this["processMessage"] = r0
	this["buffer"] = []
	this["enabled"] = false
	r3 = this["begin"]
	r2 = r3["bind"]
	this["begin"] = r2(this)
	r3 = this["commit"]
	r2 = r3["bind"]
	this["commit"] = r2(this)
	r3 = this["reject"]
	r2 = r3["bind"]
	this["reject"] = r2(this)
	return undefined
}
function func_unknown_18319(a0)
{
	r0 = Scope[1]
	Scope[581][2] = null
	Scope[581][3] = null
	Scope[581][4] = null
	Scope[581][5] = null
	Scope[581][6] = null
	Scope[581][7] = null
	Scope[581][2] = a0["externalApi"]
	Scope[581][3] = a0["getSessions"]
	Scope[581][4] = a0["includeFutureSession"]
	Scope[581][5] = a0["logger"]
	ACCU = a0["preload"]
	r1 = a0
	if (a0["preload"] == undefined)
	{
		ACCU = true
	}
	Scope[581][6] = ACCU
	ACCU = r1["spyRendererConsole"]
	if (r1["spyRendererConsole"] == undefined)
	{
		ACCU = false
	}
	Scope[581][7] = ACCU
	ACCU = Scope[581][2]["onAppReady"](func_unknown_18433)
	return undefined
}
function func_unknown_18433()
{
	r0 = <context>
	try
	{
		if (Scope[581][6])
		{
			{"externalApi": <uninitialized_value, "getSessions": <uninitialized_value, "includeFutureSession": <uninitialized_value, "preloadOption": <uninitialized_value}["externalApi"] = Scope[581][2]
			{"externalApi": <uninitialized_value, "getSessions": <uninitialized_value, "includeFutureSession": <uninitialized_value, "preloadOption": <uninitialized_value}["getSessions"] = Scope[581][3]
			{"externalApi": <uninitialized_value, "getSessions": <uninitialized_value, "includeFutureSession": <uninitialized_value, "preloadOption": <uninitialized_value}["includeFutureSession"] = Scope[581][4]
			{"externalApi": <uninitialized_value, "getSessions": <uninitialized_value, "includeFutureSession": <uninitialized_value, "preloadOption": <uninitialized_value}["preloadOption"] = Scope[581][6]
			ACCU = Scope[1][84]({"externalApi": <uninitialized_value, "getSessions": <uninitialized_value, "includeFutureSession": <uninitialized_value, "preloadOption": <uninitialized_value})
			if (Scope[581][7])
			{
				{"externalApi": <uninitialized_value, "logger": <uninitialized_value}["externalApi"] = Scope[581][2]
				{"externalApi": <uninitialized_value, "logger": <uninitialized_value}["logger"] = Scope[581][5]
				ACCU = Scope[1][85]({"externalApi": <uninitialized_value, "logger": <uninitialized_value})
			}
		}
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[581]
		ACCU = Scope[581][5][<invalid-map:6e726177](Scope[582][2])
		ACCU = Scope[581]
	}
	return undefined
}
function func_unknown_17464(a0)
{
	r0 = {}
	try
	{
		r4 = "electron"
		r0 = Scope[1][3](r4)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (r0["ipcRenderer"])
	{
		ACCU = func_unknown_17552(r0)
	}
	a0[<invalid-map:6f707865] = func_unknown_17552
	return undefined
}
function func_unknown_17552(a0)
{
	r3 = Scope[1]
	Scope[583][2] = null
	r0 = a0["contextBridge"]
	Scope[583][2] = a0["ipcRenderer"]
	r4 = Scope[583]
	Scope[584][2] = null
	if (!Scope[583][2])
	{
		return undefined
	}
	r7 = "__ELECTRON_LOG_IPC__"
	ACCU = Scope[583][2]["on"](r7, func_unknown_17627)
	r8 = "__ELECTRON_LOG__"
	r9 = {"cmd": "getOptions"}
	r6 = Scope[583][2]["invoke"](r8, {"cmd": "getOptions"})
	r5 = r6[<invalid-map:63746163]
	ACCU = r5(func_unknown_17732)
	{"sendToMain": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value}["sendToMain"] = func_unknown_17758
	{"sendToMain": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value}[<invalid-map:676f6c] = func_unknown_17950
	Scope[584][2] = {"sendToMain": <uninitialized_value, <invalid-map:676f6c: <uninitialized_value}
	r6 = GetIterator(["error", <invalid-map:6e726177, <invalid-map:6f666e69, "verbose", <invalid-map:75626564, "silly"])
	r5 = r6["next"]
	r7 = false
	ACCU = null
	r10 = null
	r11 = <context>
	try
	{
		while (true)
		{
			r7 = true
			r12 = r5()
			if (r12["done"]) break
			r12 = r12["value"]
			r7 = false
			r1 = r12
			r12 = Scope[584]
			Scope[585][2] = null
			Scope[585][2] = r1
			Scope[584][2][Scope[585][2]] = func_unknown_18064
			ACCU = Scope[584]
		}
		ACCU = -1
		r9 = -1
		r8 = -1
	}
	catch
	{
		r9 = ACCU
		r8 = 0
		r10 = null
	}
	if (!r7)
	{
		r13 = <context>
		try
		{
			if (!r6["return"] == undefined)
			{
				r14 = r6["return"]
				ACCU = r14()
			}
			catch {}
		}
	}
	if (r8 === 0)
	{
		ACCU = r10
		throw r9
	}
	if (r0)
	{
		if (process["contextIsolated"])
		{
			try
			{
				r6 = r0["exposeInMainWorld"]
				r8 = "__electronLog"
				ACCU = r6(r8, Scope[584][2])
			}
			catch
			{
				ACCU = null
				ACCU = <context>
			}
		}
	}
	if (typeof(<undefined) == "object")
	{
		<undefined["__electronLog"] = Scope[584][2]
		ACCU = Scope[584][2]
	}
	else
	{
		__electronLog = Scope[584][2]
		ACCU = Scope[584][2]
	}
	ACCU = Scope[583]
	return undefined
}
function func_unknown_18064()
{
	r1 = ...
	r0 = ...
	{"data": <uninitialized_value, "level": <uninitialized_value}["data"] = r1
	{"data": <uninitialized_value, "level": <uninitialized_value}["level"] = Scope[585][2]
	return Scope[584][2]["sendToMain"]({"data": <uninitialized_value, "level": <uninitialized_value})
}
function func_unknown_17950()
{
	r1 = ...
	r0 = ...
	{"data": <uninitialized_value, "level": <invalid-map:6f666e69}["data"] = r1
	ACCU = Scope[584][2]["sendToMain"]({"data": <uninitialized_value, "level": <invalid-map:6f666e69})
	return undefined
}
function func_unknown_17758(a0)
{
	r0 = <context>
	try
	{
		r3 = "__ELECTRON_LOG__"
		ACCU = Scope[583][2]["send"](r3, a0)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[584]
		r4 = "__ELECTRON_LOG__"
		ACCU = Scope[586][2] == null
		if (Scope[586][2] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[586][2]["message"]
		}
		{"message": <uninitialized_value, "stack": <uninitialized_value}["message"] = ACCU
		ACCU = Scope[586][2] == null
		if (Scope[586][2] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[586][2]["stack"]
		}
		{"message": <uninitialized_value, "stack": <uninitialized_value}["stack"] = ACCU
		{"cmd": "errorHandler", "error": <uninitialized_value, "errorName": "sendToMain"}["error"] = {"message": <uninitialized_value, "stack": <uninitialized_value}
		ACCU = Scope[583][2]["send"](r4, {"cmd": "errorHandler", "error": <uninitialized_value, "errorName": "sendToMain"})
		ACCU = Scope[584]
	}
	return undefined
}
function func_unknown_17732(a0)
{
	return undefined
}
function func_unknown_17627(a0, a1)
{
	r4 = a1
	ACCU = _CopyDataProperties({"cmd": "message"}, r4)
	ACCU = <undefined[<undefined]({"cmd": "message"})
	return undefined
}
function func_unknown_17363(a0, a1)
{
	r1 = this["electron"]
	r0 = r1["dialog"]
	if (!r1["dialog"] == null)
	{
		r1 = r0["showErrorBox"]
		ACCU = r1(a0, a1)
	}
	return undefined
}
function func_unknown_17107(a0, a1)
{
	r2 = Scope[2]
	Scope[587][3] = a0
	Scope[587][2] = a1
	r3 = this["electron"]
	r0 = r3["BrowserWindow"]
	ACCU = r3["BrowserWindow"] == null
	if (r3["BrowserWindow"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r3 = r0["getAllWindows"]
		ACCU = r3()
	}
	r1 = ACCU
	if (!ACCU == null)
	{
		r3 = r1[<invalid-map:45726f66]
		ACCU = r3(func_unknown_17205)
	}
	return undefined
}
function func_unknown_17205(a0)
{
	r0 = a0["webContents"]
	ACCU = a0["webContents"] == null
	if (a0["webContents"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r0["isDestroyed"]
		ACCU = r2()
	}
	r2 = ACCU
	if (r2 === false)
	{
		r1 = a0["webContents"]
		ACCU = a0["webContents"] == null
		if (a0["webContents"] == null)
		{
			ACCU = undefined
		}
		else
		{
			r2 = r1["isCrashed"]
			ACCU = r2()
		}
		r2 = ACCU
		if (r2 === false)
		{
			r3 = a0["webContents"]
			r2 = r3["send"]
			ACCU = r2(Scope[587][3], Scope[587][2])
		}
	}
	return undefined
}
function func_unknown_16708(a0)
{
	r5 = Scope[2]
	Scope[588][2] = this
	Scope[588][3] = null
	Scope[588][3] = a0["filePath"]
	ACCU = a0["includeFutureSession"]
	r6 = a0
	if (a0["includeFutureSession"] == undefined)
	{
		ACCU = true
	}
	r0 = ACCU
	ACCU = r6["getSessions"]
	if (r6["getSessions"] == undefined)
	{
		ACCU = func_unknown_16761
	}
	r1 = ACCU
	r6 = Scope[588]
	Scope[589][2] = func_unknown_16937
	r8 = r1()
	r7 = r8[<invalid-map:746c6966]
	r9 = r7(Boolean)
	r8 = GetIterator(r9)
	r7 = r8["next"]
	r9 = false
	ACCU = null
	r12 = null
	r13 = <context>
	try
	{
		while (true)
		{
			r9 = true
			r14 = r7()
			if (r14["done"]) break
			r14 = r14["value"]
			r9 = false
			r2 = r14
			r4 = r2
			ACCU = Scope[589][2](r2)
		}
		ACCU = -1
		r11 = -1
		r10 = -1
	}
	catch
	{
		r11 = ACCU
		r10 = 0
		r12 = null
	}
	if (!r9)
	{
		r14 = <context>
		try
		{
			if (!r8["return"] == undefined)
			{
				r15 = r8["return"]
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r10 === 0)
	{
		ACCU = r12
		throw r11
	}
	if (r0)
	{
		r9 = "session-created"
		ACCU = Scope[588][2]["onAppEvent"](r9, func_unknown_16916)
	}
	ACCU = Scope[588]
	return undefined
}
function func_unknown_16916(a0)
{
	ACCU = Scope[589][2](a0)
	return undefined
}
function func_unknown_16937(a0)
{
	if (typeof(a0["registerPreloadScript"]) == "function")
	{
		r0 = a0["registerPreloadScript"]
		{"filePath": <uninitialized_value, "id": "electron-log-preload", "type": "frame"}["filePath"] = Scope[588][3]
		ACCU = r0({"filePath": <uninitialized_value, "id": "electron-log-preload", "type": "frame"})
	}
	else
	{
		r0 = a0["setPreloads"]
		r4 = a0["getPreloads"]
		r2 = Array.from(r4())
		r3 = r2["length"]
		r2[r3] = Scope[588][3]
		ACCU = r0(r2)
	}
	return undefined
}
function func_unknown_16761()
{
	ACCU = Scope[588][2]["electron"]["session"] == null
	if (Scope[588][2]["electron"]["session"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[588][2]["electron"]["session"]["defaultSession"]
	}
	[0][0] = ACCU
	return [0]
}
function func_unknown_16599(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = console["error"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r3 = this["electron"]
	r2 = r3["shell"]
	if (!r3["shell"] == null)
	{
		r4 = r2["openExternal"]
		r4 = r4(r0)
		r3 = r4[<invalid-map:63746163]
		ACCU = r3(r1)
	}
	return undefined
}
function func_unknown_16505(a0, a1)
{
	r2 = this["electron"]
	r0 = r2["ipcMain"]
	ACCU = r2["ipcMain"] == null
	if (r2["ipcMain"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["handle"]
	}
	r1 = ACCU
	if (!ACCU == null)
	{
		r2 = r1[<invalid-map:6c6c6163]
		r3 = r1
		r4 = r0
		r5 = a0
		r6 = a1
		ACCU = r2(r4, r5, r6)
	}
	return undefined
}
function func_unknown_16439(a0, a1)
{
	r1 = this["electron"]
	r0 = r1["ipcMain"]
	if (!r1["ipcMain"] == null)
	{
		r1 = r0["on"]
		ACCU = r1(a0, a1)
	}
	return undefined
}
function func_unknown_16064(a0, a1)
{
	r3 = Scope[2]
	Scope[590][2] = this
	Scope[590][4] = a0
	Scope[590][3] = a1
	Scope[590][5] = func_unknown_16417
	ACCU = Scope[590][2]["electron"]["webContents"] == null
	if (Scope[590][2]["electron"]["webContents"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[590][2]["electron"]["webContents"]["getAllWebContents"]()
	}
	r1 = ACCU
	if (!ACCU == null)
	{
		r4 = r1[<invalid-map:45726f66]
		ACCU = r4(func_unknown_16172)
	}
	if (!Scope[590][2]["electron"]["app"] == null)
	{
		r6 = "web-contents-created"
		ACCU = Scope[590][2]["electron"]["app"]["on"](r6, Scope[590][5])
	}
	return func_unknown_16248
}
function func_unknown_16248()
{
	if (!Scope[590][2]["electron"]["webContents"] == null)
	{
		r3 = Scope[590][2]["electron"]["webContents"]["getAllWebContents"]()
		r2 = r3[<invalid-map:45726f66]
		ACCU = r2(func_unknown_16328)
	}
	if (!Scope[590][2]["electron"]["app"] == null)
	{
		r4 = "web-contents-created"
		ACCU = Scope[590][2]["electron"]["app"]["off"](r4, Scope[590][5])
	}
	return undefined
}
function func_unknown_16328(a0)
{
	r0 = a0["off"]
	ACCU = r0(Scope[590][4], Scope[590][3])
	return undefined
}
function func_unknown_16172(a0)
{
	r0 = a0["on"]
	ACCU = r0(Scope[590][4], Scope[590][3])
	return undefined
}
function func_unknown_16417(a0, a1)
{
	r0 = a1["on"]
	ACCU = r0(Scope[590][4], Scope[590][3])
	return undefined
}
function func_unknown_15895(a0)
{
	r3 = this["electron"]
	r0 = r3["app"]
	if (!r3["app"] == null)
	r3 = r0["isReady"]
		&& (r3())
	{
		ACCU = a0()
	}
	else
	{
		r3 = this["electron"]
		r1 = r3["app"]
		if (!r3["app"] == null)
			&& (r1["once"])
		{
			r3 = this["electron"]
			r2 = r3["app"]
			if (!r3["app"] == null)
			{
				r3 = r2["once"]
				r5 = "ready"
				ACCU = r3(r5, a0)
			}
		}
		else
		{
			ACCU = a0()
		}
	}
	return undefined
}
function func_unknown_15776(a0, a1)
{
	r1 = Scope[2]
	Scope[591][2] = this
	Scope[591][4] = a0
	Scope[591][3] = a1
	if (!Scope[591][2]["electron"]["app"] == null)
	{
		ACCU = Scope[591][2]["electron"]["app"]["on"](Scope[591][4], Scope[591][3])
	}
	return func_unknown_15833
}
function func_unknown_15833()
{
	if (!Scope[591][2]["electron"]["app"] == null)
	{
		ACCU = Scope[591][2]["electron"]["app"]["off"](Scope[591][4], Scope[591][3])
	}
	return undefined
}
function func_unknown_15547()
{
	r1 = this["electron"]
	r0 = r1["app"]
	ACCU = r1["app"] == null
	if (r1["app"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["isPackaged"]
	}
	if (!ACCU == undefined)
	{
		r1 = this["electron"]
		r1 = r1["app"]
		ACCU = !(r1["isPackaged"])
	}
	else
	{
		ACCU = typeof(process["execPath"]) == "string"
		if (typeof(process["execPath"]) == "string")
		{
			r3 = Scope[1][79]["basename"](process["execPath"])
			r2 = r3[<invalid-map:6f4c6f74]
			r2 = r2()
			r1 = r2[<invalid-map:72617473]
			r3 = "electron"
			ACCU = r1(r3)
		}
		else
		{
			ACCU = Scope[2][2]["isDev"](this)
		}
	}
	return ACCU
}
function func_unknown_15478()
{
	r0 = this["getPath"]
	r2 = "appData"
	ACCU = r0(r2)
	if (!r0(r2))
	{
		ACCU = Scope[2][2]["getSystemPathAppData"](this)
	}
	return ACCU
}
function func_unknown_15324()
{
	r2 = this["getAppName"]
	r1 = String(r2())
	r1 = (r1 + "")
	r2 = this["getAppVersion"]
	{"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}["app"] = (r1 + String(r2()))
	r1 = "Electron"
	{"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}["electron"] = (r1 + String(process["versions"]["electron"]))
	r1 = this["getOsVersion"]
	{"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}["os"] = r1()
	return {"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}
}
