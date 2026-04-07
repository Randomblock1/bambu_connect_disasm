function func_unknown_771807()
{
	r2 = <context>
	try
	{
		if (!Scope[145][5]["statusCode"] == null)
			&& (Scope[145][5]["statusCode"] >= 400)
		{
			r5 = "content-type"
			r0 = Scope[1][1357](Scope[145][5], r5)
			if (!(Scope[1][1357](Scope[145][5], r5) == null))
			{
				if (Array[<invalid-map:72417369](r0))
				{
					r3 = r0[<invalid-map:646e6966]
					ACCU = !(r3(func_unknown_771923) == null)
				}
				else
				{
					r3 = r0[<invalid-map:6c636e69]
					r5 = "json"
					r1 = r3(r5)
					r6 = "method:"
					if (!Scope[145][4]["method"])
					{
						r6 = (r6 + String("GET"))
						r6 = (r6 + " url:")
						if (!Scope[145][4]["protocol"])
						{
							r6 = (r6 + String("https:"))
							r6 = (r6 + "//")
							r6 = (r6 + String(Scope[145][4]["hostname"]))
							if (Scope[145][4]["port"])
							{
								r7 = ":"
								ACCU = (r7 + String(Scope[145][4]["port"]))
							}
							else
							{
								r6 = (r6 + String(""))
								r6 = (r6 + String(Scope[145][4]["path"]))
								r6 = (r6 + "\n\n          Data:\n")
								if (r1)
								{
									r9 = <invalid-map:4e4f534a[<invalid-map:73726170](Scope[145][6])
									ACCU = <invalid-map:4e4f534a[<invalid-map:69727473](r9)
								}
								else
								{
									r6 = (r6 + String(Scope[145][6]))
									r6 = (r6 + "\n")
									r4 = Scope[1][1350](Scope[145][5], r6)
									ACCU = Scope[145][2](r4)
								}
								else
								{
									if (Scope[145][6]["length"] === 0)
									{
										ACCU = null
									}
									else
									{
										ACCU = Scope[145][3](Scope[145][6])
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
		r3 = ACCU
		ACCU = null
		r3 = Scope[145]
		ACCU = Scope[145][2](Scope[146][2])
		ACCU = Scope[145]
	}
	return undefined
}
function func_unknown_771923(a0)
{
	r0 = a0[<invalid-map:6c636e69]
	r2 = "json"
	return r0(r2)
}
function func_unknown_771787(a0)
{
	Scope[145][6] = (Scope[145][6] + a0)
	return (Scope[145][6] + a0)
}
function func_unknown_770901(a0, a1, a2)
{
	r2 = Scope[9]
	Scope[147][2] = null
	r0 = a0
	Scope[147][2] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = 60000
	}
	else
	{
		ACCU = a2
	}
	r1 = ACCU
	r3 = this["addTimeOutHandler"]
	r4 = this
	r5 = r0
	r7 = r1
	ACCU = r3(r5, Scope[147][2], r7)
	r3 = r0["on"]
	r5 = "error"
	ACCU = r3(r5, Scope[147][2])
	r3 = r0["on"]
	r5 = "aborted"
	ACCU = r3(r5, func_unknown_770977)
	return undefined
}
function func_unknown_770977()
{
	r2 = "Request has been aborted by the server"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[147][2](r1)
	return undefined
}
function func_unknown_770862(a0, a1, a2, a3, a4)
{
	return undefined
}
function func_unknown_770517(a0, a1, a2, a3)
{
	r0 = Scope[9]
	Scope[148][2] = this
	Scope[148][3] = null
	Scope[148][4] = null
	Scope[148][5] = null
	Scope[148][6] = null
	Scope[148][3] = a0
	Scope[148][4] = a1
	Scope[148][5] = a2
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a3
	}
	Scope[148][6] = ACCU
	if (Scope[1][1349]["enabled"])
	{
		r2 = "Request:"
		r2 = (r2 + String(Scope[1][1360](Scope[148][3])))
		ACCU = Scope[1][1349](r2)
	}
	return Scope[148][4]["createPromise"](func_unknown_770588)
}
function func_unknown_770588(a0, a1, a2)
{
	r0 = Scope[148]
	Scope[149][3] = a0
	Scope[149][2] = a1
	Scope[149][4] = null
	Scope[149][4] = Scope[148][2]["createRequest"](Scope[148][3], func_unknown_770627)
	ACCU = Scope[148][2]["addErrorAndTimeoutHandlers"](Scope[149][4], Scope[149][2], Scope[148][3]["timeout"])
	ACCU = Scope[148][2]["addRedirectHandlers"](Scope[149][4], Scope[148][3], Scope[149][2], Scope[148][6], func_unknown_770767)
	ACCU = Scope[148][5](Scope[149][4], Scope[149][2])
	ACCU = a2(func_unknown_770826)
	return undefined
}
function func_unknown_770826()
{
	return Scope[149][4]["abort"]()
}
function func_unknown_770767(a0)
{
	r4 = a0
	r2 = Scope[148][2]["doApiRequest"](r4, Scope[148][4], Scope[148][5], Scope[148][6])
	r1 = r2["then"]
	r1 = r1(Scope[149][3])
	r0 = r1[<invalid-map:63746163]
	ACCU = r0(Scope[149][2])
	return undefined
}
function func_unknown_770627(a0)
{
	r0 = <context>
	try
	{
		r3 = a0
		ACCU = Scope[148][2]["handleResponse"](r3, Scope[148][3], Scope[148][4], Scope[149][3], Scope[149][2], Scope[148][6], Scope[148][5])
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[149]
		ACCU = Scope[149][2](Scope[150][2])
		ACCU = Scope[149]
	}
	return undefined
}
function func_unknown_770217(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = new Scope[1][1346]["CancellationToken"](r0)
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r2 = a2
	r6 = Scope[9]
	Scope[151][2] = null
	ACCU = Scope[1][1359](r0)
	ACCU = a2 == null
	if (a2 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = <invalid-map:4e4f534a[<invalid-map:69727473](r2)
	}
	r3 = ACCU
	if (ACCU)
	{
		ACCU = Buffer["from"](r3)
	}
	else
	{
		ACCU = undefined
	}
	Scope[151][2] = ACCU
	if (!Scope[151][2] == null)
	{
		ACCU = Scope[1][1349](r3)
		r8 = "headers"
		r4 = r0["headers"]
		r7 = r0
		r5 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r7, r8)
		{"Content-Type": "application/json", "Content-Length": <uninitialized_value}["Content-Length"] = Scope[151][2]["length"]
		r10 = r4
		ACCU = _CopyDataProperties({"Content-Type": "application/json", "Content-Length": <uninitialized_value}, r10)
		{"method": "post", "headers": <uninitialized_value}["headers"] = {"Content-Type": "application/json", "Content-Length": <uninitialized_value}
		r9 = r5
		ACCU = _CopyDataProperties({"method": "post", "headers": <uninitialized_value}, r9)
		ACCU = {"method": "post", "headers": <uninitialized_value}
	}
	r7 = this["doApiRequest"]
	r8 = this
	r9 = r0
	r10 = r1
	return r7(r9, r10, func_unknown_770492)
}
function func_unknown_770492(a0)
{
	r0 = a0["end"]
	return r0(Scope[151][2])
}
function func_unknown_770186()
{
	this["maxRedirects"] = 10
	return undefined
}
function func_unknown_770022()
{
	r0 = this["statusCode"]
	ACCU = r0 >= 500
	if (r0 >= 500)
	{
		r0 = this["statusCode"]
		ACCU = r0 <= 599
	}
	return ACCU
}
function func_unknown_769870(a0, a1, a2)
{
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		r6 = "HTTP error:"
		ACCU = Scope[1][1351]["get"](r2)
		if (!Scope[1][1351]["get"](r2))
		{
			ACCU = r2
		}
		ACCU = (r6 + String(ACCU))
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = a2
	}
	r4 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r8 = r3
	r9 = r0
	r7 = r11
	if (!r10)
	{
		ACCU = r9
		r7 = new r7(r8)
	}
	ACCU = this
	this = r7
	this["statusCode"] = r2
	this[<invalid-map:63736564] = r4
	this["name"] = "HttpError"
	r7 = "HTTP_ERROR_"
	this["code"] = (r7 + String(r2))
	return this
}
function func_unknown_768663(a0)
{
	r0 = this["cancellationToken"]
	if (r0["cancelled"])
	{
		r2 = "cancelled"
		ACCU = Error
		r1 = new Error(r2)
		ACCU = a0(r1)
		return undefined
	}
	r0 = this["onProgress"]
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["total"] = this["total"]
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["delta"] = this["delta"]
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["transferred"] = this["total"]
	r5 = this["transferred"]
	r6 = Date[<invalid-map:776f6e]()
	r5 = (r5 / ((r6 - this["start"]) / 1000))
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["bytesPerSecond"] = <invalid-map:6874614d[<invalid-map:6e756f72](r5)
	ACCU = r0({"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value})
	this["delta"] = 0
	ACCU = a0(null)
	return undefined
}
function func_unknown_768222(a0, a1, a2)
{
	r1 = this["cancellationToken"]
	if (r1["cancelled"])
	{
		r3 = "cancelled"
		ACCU = Error
		r2 = new Error(r3)
		ACCU = a2(r2, null)
		return undefined
	}
	r2 = this["transferred"]
	this["transferred"] = (r2 + a0["length"])
	r2 = this["delta"]
	this["delta"] = (r2 + a0["length"])
	r0 = Date[<invalid-map:776f6e]()
	if (r0 >= this["nextUpdate"])
	{
		r1 = this["transferred"]
		if (!(r1 === this["total"]))
		{
			this["nextUpdate"] = (r0 + 1000)
			r1 = this["onProgress"]
			{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["total"] = this["total"]
			{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["delta"] = this["delta"]
			{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["transferred"] = this["transferred"]
			r4 = this["transferred"]
			{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["percent"] = ((r4 / this["total"]) * 100)
			r6 = this["transferred"]
			r6 = (r6 / ((r0 - this["start"]) / 1000))
			{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["bytesPerSecond"] = <invalid-map:6874614d[<invalid-map:6e756f72](r6)
			ACCU = r1({"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value})
			this["delta"] = 0
			ACCU = 0
		}
	}
	ACCU = a2(null, a0)
	return undefined
}
function func_unknown_768055(a0, a1, a2)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = r0
	r4 = r7
	if (!r6)
	{
		ACCU = r5
		r4 = new r4(r0)
	}
	ACCU = this
	this = r4
	this["total"] = a0
	this["cancellationToken"] = a1
	this["onProgress"] = a2
	this["start"] = Date[<invalid-map:776f6e]()
	this["transferred"] = 0
	this["delta"] = 0
	this["nextUpdate"] = (this["start"] + 1000)
	return this
}
function func_unknown_761094()
{
	r5 = "cancelled"
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	return this
}
function func_unknown_760942()
{
	ACCU = null
	r2 = null
	r3 = <context>
	try
	{
		r4 = this["removeParentCancelHandler"]
		ACCU = r4()
		ACCU = -1
		r1 = -1
		r0 = -1
	}
	catch
	{
		r1 = ACCU
		r0 = 0
		r2 = null
	}
	r4 = this["removeAllListeners"]
	ACCU = r4()
	this["_parent"] = null
	if (r0 === 0)
	{
		ACCU = r2
		throw r1
	}
	return undefined
}
function func_unknown_760786()
{
	r0 = this["_parent"]
	if (!(this["_parent"] == null))
	{
		if (!(this["parentCancelHandler"] == null))
		{
			r1 = r0["removeListener"]
			r3 = "cancel"
			r4 = this["parentCancelHandler"]
			ACCU = r1(r3, r4)
			this["parentCancelHandler"] = null
			ACCU = null
		}
	}
	return undefined
}
function func_unknown_760425(a0)
{
	Scope[152][2] = this
	Scope[152][3] = a0
	Scope[152][4] = null
	Scope[152][5] = null
	if (Scope[152][2]["cancelled"])
	{
		r3 = new Scope[1][1332](Scope[1])
		return Promise["reject"](r3)
	}
	Scope[152][4] = func_unknown_760485
	Scope[152][5] = null
	ACCU = Promise
	r3 = new Promise(func_unknown_760583)
	r2 = r3["then"]
	r2 = r2(func_unknown_760725)
	r1 = r2[<invalid-map:63746163]
	return r1(func_unknown_760743)
}
function func_unknown_760743(a0)
{
	ACCU = Scope[152][4]()
	throw a0
}
function func_unknown_760725(a0)
{
	ACCU = Scope[152][4]()
	return a0
}
function func_unknown_760583(a0, a1)
{
	r0 = Scope[152]
	Scope[153][2] = a1
	Scope[153][3] = null
	Scope[153][3] = null
	ACCU = Scope[152][5]
	Scope[152][5] = func_unknown_760607
	if (Scope[152][2]["cancelled"])
	{
		ACCU = Scope[152][5]()
		return undefined
	}
	ACCU = Scope[152][2]["onCancel"](Scope[152][5])
	r2 = a0
	ACCU = Scope[152][3](r2, Scope[153][2], func_unknown_760708)
	return undefined
}
function func_unknown_760708(a0)
{
	ACCU = Scope[153][3]
	Scope[153][3] = a0
	return undefined
}
function func_unknown_760607()
{
	ACCU = null
	r2 = null
	r3 = <context>
	try
	{
		ACCU = !(Scope[153][3] == null)
		if (!(Scope[153][3] == null))
		{
			ACCU = Scope[153][3]()
			Scope[153][3] = null
			r1 = -1
			r0 = -1
		}
	}
	catch
	{
		r1 = ACCU
		r0 = 0
		r2 = null
	}
	r5 = new Scope[1][1332](r0)
	ACCU = Scope[153][2](r5)
	if (r0 === 0)
	{
		ACCU = r2
		throw r1
	}
	return undefined
}
function func_unknown_760485()
{
	if (!Scope[152][5] == null)
	{
		try
		{
			r3 = "cancel"
			ACCU = Scope[152][2]["removeListener"](r3, Scope[152][5])
			Scope[152][5] = null
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
	}
	return undefined
}
function func_unknown_760367(a0)
{
	if (this["cancelled"])
	{
		ACCU = a0()
	}
	else
	{
		r0 = this["once"]
		r2 = "cancel"
		ACCU = r0(r2, a0)
	}
	return undefined
}
function func_unknown_760317()
{
	this["_cancelled"] = true
	r0 = this["emit"]
	r2 = "cancel"
	ACCU = r0(r2)
	return undefined
}
function func_unknown_760053(a0)
{
	r0 = Scope[1]
	Scope[154][2] = this
	ACCU = Scope[154][2]["removeParentCancelHandler"]()
	Scope[154][2]["_parent"] = a0
	Scope[154][2]["parentCancelHandler"] = func_unknown_760130
	ACCU = Scope[154][2]["_parent"]["onCancel"](Scope[154][2]["parentCancelHandler"])
	return undefined
}
function func_unknown_760130()
{
	return Scope[154][2]["cancel"]()
}
function func_unknown_759973()
{
	ACCU = this["_cancelled"]
	if (!this["_cancelled"])
	{
		ACCU = !(this["_parent"] == null)
		if (!(this["_parent"] == null))
		{
			r0 = this["_parent"]
			ACCU = r0["cancelled"]
		}
	}
	return ACCU
}
function func_unknown_760207(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = r0
	r4 = r7
	if (!r6)
	{
		ACCU = r5
		r4 = new r4(r0)
	}
	ACCU = this
	this = r4
	this["parentCancelHandler"] = null
	this["_parent"] = null
	this["_cancelled"] = false
	if (!(a0 == null))
	{
		this[<undefined] = a0
		ACCU = a0
	}
	return this
}
function func_unknown_758963(a0)
{
	r5 = Scope[1]
	r6 = <closure>
	r7 = this
	ACCU = null
	Scope[155][2] = null
	r6 = <context>
	try
	{
		Scope[155][2] = a0["options"]
		r0 = a0["env"]
		r1 = a0["uid"]
		r7 = Scope[155]
		Scope[156][2] = null
		Scope[156][3] = null
		Scope[156][4] = null
		Scope[156][2] = Scope[155][2]["ip"]
		ACCU = Scope[155][2]["secure"] === "secure"
		if (Scope[155][2]["secure"] === "secure")
		{
			ACCU = Scope[1][1312]
		}
		else
		{
			ACCU = Scope[1][1311]
		}
		Scope[156][3] = ACCU
		r10 = new Date(r0)
		r9 = r10[<invalid-map:54746567]
		r9 = (r9() * -60)
		r4 = Scope[1][1326](r9)
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["sequence_id"] = Scope[1][1325]()
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["wifi"] = Scope[1][63][r0]["wifi_code"]
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["tutk"] = Scope[1][63][r0]["tutk_server_host"]
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["iot"] = Scope[1][63][r0]["iot_server_host"]
		r10 = String(Scope[1][63][r0]["api_server_host"])
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["apix"] = (r10 + "/")
		r10 = "ssl://"
		r10 = (r10 + String(Scope[1][63][r0]["mqtt_remote_host"]))
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["emqx"] = (r10 + ":8883")
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["timezone"] = r4
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["user_id"] = r1
		{"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}["environment"] = Scope[1][63][r0]["environment"]
		{"login": <uninitialized_value}["login"] = {"sequence_id": <uninitialized_value, "command": "login", "wifi": <uninitialized_value, "tutk": <uninitialized_value, "iot": <uninitialized_value, "apix": <uninitialized_value, "emqx": <uninitialized_value, "timezone": <uninitialized_value, "user_id": <uninitialized_value, "environment": <uninitialized_value}
		Scope[156][4] = {"login": <uninitialized_value}
		r9 = "getTCPLoginTicket:"
		ACCU = Scope[1][1327](r9, Scope[156][4], Scope[155][2])
		ACCU = Promise
		r9 = new Promise(func_unknown_759359)
		r8 = Scope[1]
		ACCU = r9
		return r9
	}
	catch {}
	r8 = ACCU
	r7 = Scope[1]
	return r8
}
function func_unknown_759359(a0, a1)
{
	r0 = Scope[156]
	Scope[157][3] = a0
	Scope[157][2] = a1
	r3 = Scope[1][1323](Scope[155][2]["id"], Scope[156][2], Scope[156][3])
	r2 = r3["then"]
	r2 = r2(func_unknown_759385)
	r1 = r2[<invalid-map:63746163]
	ACCU = r1(func_unknown_759780)
	return undefined
}
function func_unknown_759780(a0)
{
	ACCU = Scope[157][2](a0)
	return undefined
}
function func_unknown_759385(a0)
{
	r0 = Scope[157]
	Scope[158][2] = a0
	r5 = Scope[1][1321](Scope[156][4])
	r3 = Uint8Array["from"](r5)
	r4 = "utf-8"
	ACCU = Scope[158][2][<undefined](r3, r4, func_unknown_759428)
	r3 = "data"
	ACCU = Scope[158][2]["on"](r3, func_unknown_759496)
	return undefined
}
function func_unknown_759496(a0)
{
	r1 = Scope[1][1322](a0)
	r3 = "received:"
	ACCU = Scope[1][1327](r3, r1)
	ACCU = r1 == null
	if (r1 == null)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r1["login"]
		ACCU = r2[<invalid-map:74617473]
	}
	r2 = ACCU
	if (r2 === "wait_auth")
	{
		{"socket": <uninitialized_value, "jsonData": <uninitialized_value}["socket"] = Scope[158][2]
		{"socket": <uninitialized_value, "jsonData": <uninitialized_value}["jsonData"] = r1
		ACCU = Scope[157][3]({"socket": <uninitialized_value, "jsonData": <uninitialized_value})
	}
	else
	{
		ACCU = r1 == null
		if (r1 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r1["login"]
		}
		r0 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0[<invalid-map:74617473]
		}
		r4 = ACCU
		if (["SUCCESS", "FAILURE"][<invalid-map:6c636e69](r4))
		{
			r4 = "loginReport"
			ACCU = Scope[1][175]["emit"](r4, r1)
			ACCU = Scope[158][2]["end"]()
		}
		else
		{
			r4 = "Invalid JSON data"
			ACCU = Error
			r3 = new Error(r4)
			ACCU = Scope[157][2](r3)
			ACCU = Scope[158][2]["end"]()
		}
	}
	return undefined
}
function func_unknown_759428(a0)
{
	r1 = "send message:"
	ACCU = a0
	if (a0)
	{
		ACCU = "failed"
	}
	else
	{
		ACCU = "success"
	}
	r2 = ACCU
	ACCU = Scope[1][1327](r1, r2)
	if (a0)
	{
		ACCU = Scope[157][2](a0)
	}
	return undefined
}
function func_unknown_758822()
{
	r0 = Number(Scope[1][1324])
	Number(Scope[1][1324])++
	Scope[1][1324] = Number(Scope[1][1324])
	return r0
}
function func_unknown_757483()
{
	r2 = "stopSearchDevices"
	ACCU = Scope[1][175]["on"](r2, Scope[1][1307])
	r2 = "startSearchDevices"
	ACCU = Scope[1][175]["on"](r2, Scope[1][1308])
	return undefined
}
function func_unknown_757434()
{
	r0 = []
	ACCU = Scope[1][1304]
	Scope[1][1304] = r0
	ACCU = Scope[1][1305]["startSearch"]()
	ACCU = Scope[1][1306]["startSearch"]()
	return undefined
}
function func_unknown_757387()
{
	r0 = []
	ACCU = Scope[1][1304]
	Scope[1][1304] = r0
	ACCU = Scope[1][1305]["stopSearch"]()
	ACCU = Scope[1][1306]["stopSearch"]()
	return undefined
}
function func_unknown_756652(a0)
{
	r0 = Scope[1]
	Scope[159][2] = this
	r3 = "ssdpClient"
	ACCU = Scope[1][7](Scope[159][2], r3, null)
	r3 = "port"
	ACCU = Scope[1][7](Scope[159][2], r3)
	r3 = "startSearch"
	ACCU = Scope[1][7](Scope[159][2], r3, func_unknown_756721)
	r3 = "stopSearch"
	ACCU = Scope[1][7](Scope[159][2], r3, func_unknown_757009)
	r3 = "startSearchDevices"
	ACCU = Scope[1][7](Scope[159][2], r3, func_unknown_757109)
	r3 = "stopSearchDevices"
	ACCU = Scope[1][7](Scope[159][2], r3, func_unknown_757189)
	r3 = "ssdpDeviceBridgeCommunication"
	ACCU = Scope[1][7](Scope[159][2], r3, func_unknown_757279)
	Scope[159][2]["port"] = a0
	return undefined
}
function func_unknown_757279()
{
	ACCU = Scope[159][2]["startSearchDevices"]()
	ACCU = Scope[159][2]["stopSearchDevices"]()
	return undefined
}
function func_unknown_757189()
{
	r2 = "stopSearchDevices"
	ACCU = Scope[1][175]["on"](r2, Scope[159][2]["stopSearch"])
	return undefined
}
function func_unknown_757109()
{
	r2 = "startSearchDevices"
	ACCU = Scope[1][175]["on"](r2, Scope[159][2]["startSearch"])
	return undefined
}
function func_unknown_757009()
{
	if (!Scope[159][2]["ssdpClient"] == null)
	{
		ACCU = Scope[159][2]["ssdpClient"][<undefined]()
	}
	Scope[159][2]["ssdpClient"] = null
	return undefined
}
function func_unknown_756721()
{
	if (!Scope[159][2]["ssdpClient"] == null)
	{
		ACCU = Scope[159][2]["ssdpClient"][<undefined]()
	}
	ACCU = Scope[1][1302]
	Scope[159][2]["ssdpClient"] = new Scope[1][1302](Scope[159][2]["port"])
	r3 = "response"
	ACCU = Scope[159][2]["ssdpClient"]["on"](r3, func_unknown_756833)
	ACCU = Scope[159][2]["ssdpClient"]["start"]()
	return undefined
}
function func_unknown_756833(a0)
{
	r1 = Scope[159]
	Scope[160][2] = null
	Scope[160][2] = Scope[1][1303](a0)
	r0 = Scope[1][1304][<invalid-map:646e6966](func_unknown_756866)
	if (r0 > -1)
	{
		Scope[1][1304][r0] = Scope[160][2]
		ACCU = Scope[160][2]
	}
	else
	{
		ACCU = Scope[1][1304][<invalid-map:68737570](Scope[160][2])
	}
	r4 = "devicesFound"
	{"devices": <uninitialized_value}["devices"] = Scope[1][1304]
	ACCU = Scope[1][175]["emit"](r4, {"devices": <uninitialized_value})
	return undefined
}
function func_unknown_756866(a0)
{
	ACCU = Scope[160][2] == null
	if (Scope[160][2] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[160][2]["id"]
	}
	r0 = ACCU
	return r0 === a0["id"]
}
function func_unknown_756395(a0)
{
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["ip"] = a0[<undefined]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["id"] = a0["USN"]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["devModel"] = a0["DevModel.bambu.com"]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["devName"] = a0["DevName.bambu.com"]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["connectMode"] = a0["DevConnect.bambu.com"]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["bind"] = a0["DevBind.bambu.com"]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["secure"] = a0["Devseclink.bambu.com"]
	{"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}["version"] = a0["DevVersion.bambu.com"]
	return {"ip": <uninitialized_value, "id": <uninitialized_value, "devModel": <uninitialized_value, "devName": <uninitialized_value, "connectMode": <uninitialized_value, "bind": <uninitialized_value, "secure": <uninitialized_value, "version": <uninitialized_value}
}
function func_unknown_756261()
{
	try
	{
		r0 = this["socket"]
		if (!this["socket"] == null)
		{
			r2 = r0[<undefined]
			ACCU = r2()
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	r3 = "window-all-closed"
	r4 = this[<undefined]
	ACCU = Scope[1][15]["app"]["off"](r3, r4)
	return this
}
function func_unknown_756093()
{
	r0 = Scope[1]
	Scope[161][2] = this
	r3 = "window-all-closed"
	r4 = Scope[161][2][<undefined]["bind"](Scope[161][2])
	ACCU = Scope[1][15]["app"]["once"](r3, r4)
	ACCU = Scope[161][2]["socket"]["bind"](Scope[161][2]["port"], func_unknown_756185)
	return Scope[161][2]
}
function func_unknown_756185()
{
	ACCU = Scope[161][2]["socket"]["addMembership"](Scope[1][1301])
	ACCU = Scope[161][2]["socket"]["setBroadcast"](true)
	return undefined
}
function func_unknown_755738(a0)
{
	r2 = Scope[1]
	Scope[162][2] = this
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = r0
	r5 = r8
	if (!r7)
	{
		ACCU = r6
		r5 = new r5(r0)
	}
	ACCU = Scope[162][2]
	Scope[162][2] = r5
	r6 = "isBound"
	ACCU = Scope[1][7](Scope[162][2], r6)
	r6 = "socket"
	ACCU = Scope[1][7](Scope[162][2], r6)
	r6 = "port"
	ACCU = Scope[1][7](Scope[162][2], r6)
	Scope[162][2]["isBound"] = false
	Scope[162][2]["port"] = a0
	r7 = "udp4"
	Scope[162][2]["socket"] = Scope[1][41]["createSocket"](r7)
	r6 = "message"
	ACCU = Scope[162][2]["socket"]["on"](r6, func_unknown_755892)
	r6 = "listening"
	ACCU = Scope[162][2]["socket"]["on"](r6, func_unknown_755984)
	r6 = <undefined
	ACCU = Scope[162][2]["socket"]["on"](r6, func_unknown_756030)
	r6 = "error"
	ACCU = Scope[162][2]["socket"]["on"](r6, func_unknown_756076)
	return Scope[162][2]
}
function func_unknown_756076(a0)
{
	ACCU = Scope[1][1300](a0)
	return undefined
}
function func_unknown_756030()
{
	Scope[162][2]["isBound"] = false
	return undefined
}
function func_unknown_755984()
{
	Scope[162][2]["isBound"] = true
	return undefined
}
function func_unknown_755892(a0, a1)
{
	r0 = Scope[1][1299](a0)
	if (Scope[1][1299](a0))
	{
		r3 = "response"
		r4 = { ...r0 }
		r4["remote"] = a1
		ACCU = Scope[162][2]["emit"](r3, r4)
	}
	return undefined
}
function func_unknown_755498(a0)
{
	r2 = Scope[1]
	Scope[163][2] = null
	Scope[163][2] = {}
	r3 = a0["toString"]
	r0 = r3()
	r3 = r0[<invalid-map:6c636e69]
	if (!r3(Scope[1][1298]))
	{
		return undefined
	}
	r3 = r0[<invalid-map:696c7073]
	r5 = "\r\n"
	r1 = r3(r5)
	r3 = r1[<invalid-map:66696873]
	ACCU = r3()
	r4 = r1[<invalid-map:746c6966]
	r4 = r4(Boolean)
	r3 = r4[<invalid-map:45726f66]
	ACCU = r3(func_unknown_755620)
	return Scope[163][2]
}
function func_unknown_755620(a0)
{
	r2 = a0[<invalid-map:696c7073]
	r4 = ":"
	r2 = r2(r4)
	r4 = GetIterator(r2)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r8 = null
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
	Scope[163][2][r0] = r1
	return undefined
}
function func_unknown_755407()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = this["devices"]
		r2 = r3[<invalid-map:45726f66]
		ACCU = r2(func_unknown_755431)
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_755431(a0)
{
	r0 = a0["destroy"]
	return r0()
}
function func_unknown_755035(a0)
{
	r6 = Scope[1]
	r7 = <closure>
	r8 = this
	ACCU = null
	Scope[164][2] = null
	r7 = <context>
	try
	{
		r0 = a0["options"]
		Scope[164][2] = a0["file"]
		r1 = a0["fileName"]
		r9 = "uploadFileToDevice"
		{"options": <uninitialized_value, "fileName": <uninitialized_value}["options"] = r0
		{"options": <uninitialized_value, "fileName": <uninitialized_value}["fileName"] = r1
		ACCU = Scope[1][1296](r9, {"options": <uninitialized_value, "fileName": <uninitialized_value})
		r3 = typeof(Scope[164][2]) == "string"
		r8 = this["getActiveDevice"]
		r10 = r0["id"]
		r4 = r8(r10)
		if (!r8(r10))
		{
			r8 = Scope[1]
			return false
		}
		if (r3)
		{
			r8 = r4["upload"]
			{"file": <uninitialized_value, "fileName": <uninitialized_value}["file"] = Scope[164][2]
			{"file": <uninitialized_value, "fileName": <uninitialized_value}["fileName"] = r1
			r9 = r8({"file": <uninitialized_value, "fileName": <uninitialized_value})
			r8 = Scope[1]
			r8 = await r9
			r9 = _GeneratorGetResumeMode(Scope[1])
			if (!r9 === 0)
			{
				throw r8
			}
			r9 = r8
			r8 = Scope[1]
			return r9
		}
		{"read": <uninitialized_value}["read"] = func_unknown_755263
		ACCU = Scope[1][25]["Readable"]
		r5 = new Scope[1][25]["Readable"]({"read": <uninitialized_value})
		r9 = "uploadFileToDevice"
		{"fileReader": <uninitialized_value}["fileReader"] = r5
		ACCU = Scope[1][1296](r9, {"fileReader": <uninitialized_value})
		r8 = r4["upload"]
		{"file": <uninitialized_value, "fileName": <uninitialized_value}["file"] = r5
		{"file": <uninitialized_value, "fileName": <uninitialized_value}["fileName"] = r1
		r9 = r8({"file": <uninitialized_value, "fileName": <uninitialized_value})
		r8 = Scope[1]
		r8 = await r9
		r9 = _GeneratorGetResumeMode(Scope[1])
		if (!r9 === 0)
		{
			throw r8
		}
		r9 = r8
		r8 = Scope[1]
		ACCU = r9
		return r9
	}
	catch {}
	r9 = ACCU
	r8 = Scope[1]
	return r9
}
