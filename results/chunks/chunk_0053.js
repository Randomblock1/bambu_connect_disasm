function func_unknown_755263()
{
	r0 = this[<invalid-map:68737570]
	r2 = Buffer["from"](Scope[164][2])
	ACCU = r0(r2)
	r0 = this[<invalid-map:68737570]
	ACCU = r0(null)
	return undefined
}
function func_unknown_754799(a0)
{
	r3 = Scope[1]
	ACCU = a0
	Scope[165][2] = a0
	r4 = <closure>
	r5 = this
	r0 = a0
	r4 = <context>
	try
	{
		r6 = Scope[165][2]
		ACCU = Scope[1][1295]
		r1 = new Scope[1][1295](Scope[165][2])
		r5 = <context>
		try
		{
			r6 = r1["connect"]
			r7 = r6()
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
			if (!r6)
			r6 = r1["subscribe"]
			r7 = r6()
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
				|| (!r6)
			{
				r6 = r0
				return false
			}
			r7 = this["devices"]
			r6 = r7[<invalid-map:646e6966]
			r2 = r6(func_unknown_754909)
			if (r2 > -1)
			{
				r6 = this["devices"]
				r6[r2] = r1
				ACCU = r1
			}
			else
			{
				r7 = this["devices"]
				r6 = r7[<invalid-map:68737570]
				ACCU = r6(r1)
			}
			r6 = r0
			return true
		}
		catch {}
		ACCU = null
		r6 = r0
		ACCU = false
		return false
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_754909(a0)
{
	r0 = a0["options"]
	r0 = r0["id"]
	return r0 === Scope[165][2]["options"]["id"]
}
function func_unknown_754715(a0)
{
	r0 = Scope[1]
	Scope[166][2] = a0
	r2 = this["devices"]
	r1 = r2[<invalid-map:646e6966]
	return r1(func_unknown_754744)
}
function func_unknown_754744(a0)
{
	r0 = a0["options"]
	r0 = r0["id"]
	return r0 === Scope[166][2]
}
function func_unknown_754114()
{
	r0 = Scope[1]
	Scope[167][2] = this
	ACCU = Scope[167][2]["destroy"]()
	r3 = "publishMqttMessage"
	ACCU = Scope[1][175]["on"](r3, func_unknown_754159)
	r3 = "uploadFileToDevice"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_754355)
	r3 = "connectAndSubscribeLanDevice"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_754451)
	r3 = "disconnectLanMqtt"
	ACCU = Scope[1][175]["on"](r3, func_unknown_754544)
	return undefined
}
function func_unknown_754544(a0)
{
	r2 = Scope[167]
	r3 = <closure>
	r4 = this
	ACCU = null
	Scope[168][2] = null
	r3 = <context>
	try
	{
		Scope[168][2] = a0["deviceId"]
		r5 = "disconnectLanMqtt"
		{"deviceId": <uninitialized_value}["deviceId"] = Scope[168][2]
		ACCU = Scope[1][1296](r5, {"deviceId": <uninitialized_value})
		r1 = Scope[167][2]["getActiveDevice"](Scope[168][2])
		if (Scope[167][2]["getActiveDevice"](Scope[168][2]))
		{
			r4 = r1["destroy"]
			ACCU = r4()
			r5 = Scope[167][2]["devices"][<invalid-map:746c6966](func_unknown_754684)
			Scope[167][2]["devices"] = Scope[167][2]["devices"][<invalid-map:746c6966](func_unknown_754684)
			ACCU = r5
		}
		r5 = undefined
		r4 = Scope[167]
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = Scope[167]
	return r5
}
function func_unknown_754684(a0)
{
	r0 = a0["id"]
	return !(r0 === Scope[168][2])
}
function func_unknown_754451(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = Scope[167][2]["connectAndSubscribeLanDevice"](a0)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		{"connected": <uninitialized_value}["connected"] = r3
		r2 = r0
		return {"connected": <uninitialized_value}
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_754355(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = Scope[167][2]["uploadFileToDevice"](a0)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		{"success": <uninitialized_value}["success"] = r3
		r2 = r0
		return {"success": <uninitialized_value}
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_754159(a0)
{
	r3 = Scope[167]
	Scope[169][2] = null
	Scope[169][2] = a0["deviceId"]
	r0 = a0["message"]
	r1 = a0["mode"]
	if (r1 === "lan")
	{
		r5 = "publishMqttMessage"
		{"deviceId": <uninitialized_value, "mode": <uninitialized_value}["deviceId"] = Scope[169][2]
		{"deviceId": <uninitialized_value, "mode": <uninitialized_value}["mode"] = r1
		ACCU = Scope[1][1296](r5, {"deviceId": <uninitialized_value, "mode": <uninitialized_value})
		r2 = Scope[167][2]["devices"][<invalid-map:646e6966](func_unknown_754277)
		if (!Scope[167][2]["devices"][<invalid-map:646e6966](func_unknown_754277) == null)
		{
			r4 = r2["publish"]
			{"message": <uninitialized_value}["message"] = r0
			ACCU = r4({"message": <uninitialized_value})
		}
	}
	return undefined
}
function func_unknown_754277(a0)
{
	r0 = a0["id"]
	return r0 === Scope[169][2]
}
function func_unknown_754066()
{
	r2 = "devices"
	r3 = []
	r1 = this
	ACCU = Scope[1][7](r1, r2, r3)
	this["devices"] = []
	return undefined
}
function func_unknown_753969()
{
	r0 = this["unsubscribe"]
	ACCU = r0()
	r1 = this["mqtt"]
	r0 = r1[<undefined]
	ACCU = r0()
	return undefined
}
function func_unknown_753850(a0)
{
	r5 = <closure>
	r6 = this
	r2 = ACCU
	r5 = <context>
	try
	{
		r0 = a0["file"]
		r1 = a0["fileName"]
		r7 = this["ftp"]
		r6 = r7["connect"]
		r7 = r6()
		r6 = r2
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r2)
		if (!r7 === 0)
		{
			throw r6
		}
		r3 = r6
		r7 = this["ftp"]
		r6 = r7["upload"]
		{"file": <uninitialized_value, "fileName": <uninitialized_value}["file"] = r0
		{"file": <uninitialized_value, "fileName": <uninitialized_value}["fileName"] = r1
		r7 = r6({"file": <uninitialized_value, "fileName": <uninitialized_value})
		r6 = r2
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r2)
		if (!r7 === 0)
		{
			throw r6
		}
		r4 = r6
		ACCU = r3
		if (r3)
		{
			ACCU = r4
		}
		r7 = ACCU
		r6 = r2
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r2
	return r7
}
function func_unknown_753750(a0)
{
	r2 = <closure>
	r3 = this
	r1 = ACCU
	r2 = <context>
	try
	{
		r0 = a0["message"]
		r4 = this["mqtt"]
		r3 = r4["publish"]
		r6 = this["options"]
		{"deviceId": <uninitialized_value, "message": <uninitialized_value, "mode": "lan"}["deviceId"] = r6["id"]
		{"deviceId": <uninitialized_value, "message": <uninitialized_value, "mode": "lan"}["message"] = r0
		r4 = r3({"deviceId": <uninitialized_value, "message": <uninitialized_value, "mode": "lan"})
		r3 = r1
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r1
	return r4
}
function func_unknown_753682()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = this["mqtt"]
		r2 = r3["unsubscribe"]
		r4 = this["options"]
		r4 = r4["id"]
		r3 = r2(r4)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = r2
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_753575()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = "%s subscribing"
		r4 = this["options"]
		r4 = r4["id"]
		ACCU = Scope[1][1294](r3, r4)
		r3 = this["mqtt"]
		r2 = r3["subscribe"]
		r4 = this["options"]
		r4 = r4["id"]
		r3 = r2(r4)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = r2
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_753524()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = this["mqtt"]
		r2 = r3["connect"]
		r3 = r2()
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = r2
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_753357(a0)
{
	r3 = "id"
	ACCU = Scope[1][7](this, r3)
	r3 = "mqtt"
	ACCU = Scope[1][7](this, r3)
	r3 = "ftp"
	ACCU = Scope[1][7](this, r3)
	r3 = "options"
	ACCU = Scope[1][7](this, r3)
	r0 = a0["options"]
	this["id"] = r0["id"]
	this["options"] = r0
	ACCU = Scope[1][1226]
	this["mqtt"] = new Scope[1][1226](r0)
	ACCU = Scope[1][1293]
	this["ftp"] = new Scope[1][1293](r0)
	return undefined
}
function func_unknown_753274()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = this["client"]
		r2 = r3[<undefined]
		r3 = r2()
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_753058(a0)
{
	r3 = <closure>
	r4 = this
	r2 = ACCU
	r3 = <context>
	try
	{
		r0 = a0["file"]
		ACCU = a0["fileName"]
		r1 = a0["fileName"]
		r4 = <context>
		try
		{
			r6 = this["client"]
			r5 = r6["uploadFrom"]
			r6 = r5(r0, r1)
			r5 = r2
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r2)
			if (!r6 === 0)
			{
				throw r5
			}
			r6 = "uploaded file success %s"
			ACCU = Scope[1][1292](r6, r1)
			if (!Scope[1][148] == null)
			{
				r7 = "uploaded file"
				r7 = (r7 + String(r1))
				r7 = (r7 + " success")
				ACCU = Scope[1][148][<invalid-map:6f666e69](r7)
			}
			r5 = r2
			ACCU = true
			return true
		}
		catch {}
		r5 = ACCU
		ACCU = null
		r5 = Scope[1]
		r7 = "uploaded file failed %s"
		r8 = r1
		ACCU = Scope[1][1292](r7, r8, Scope[170][2])
		r6 = r2
		return false
	}
	catch {}
	r5 = ACCU
	r4 = r2
	return r5
}
function func_unknown_752650()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = <context>
		try
		{
			r4 = this["client"]
			r3 = r4["access"]
			r6 = this["options"]
			{"secure": "implicit", "host": <uninitialized_value, "user": "bblp", "password": <uninitialized_value, "port": 990, "secureOptions": <uninitialized_value}["host"] = r6["ip"]
			{"secure": "implicit", "host": <uninitialized_value, "user": "bblp", "password": <uninitialized_value, "port": 990, "secureOptions": <uninitialized_value}["password"] = this["password"]
			{"ca": <uninitialized_value, "rejectUnauthorized": <true, "servername": <uninitialized_value}["ca"] = Scope[1][67]
			r7 = this["options"]
			{"ca": <uninitialized_value, "rejectUnauthorized": <true, "servername": <uninitialized_value}["servername"] = r7["id"]
			{"secure": "implicit", "host": <uninitialized_value, "user": "bblp", "password": <uninitialized_value, "port": 990, "secureOptions": <uninitialized_value}["secureOptions"] = {"ca": <uninitialized_value, "rejectUnauthorized": <true, "servername": <uninitialized_value}
			r4 = r3({"secure": "implicit", "host": <uninitialized_value, "user": "bblp", "password": <uninitialized_value, "port": 990, "secureOptions": <uninitialized_value})
			r3 = r0
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
			}
			r4 = "connected to ftp server success %s"
			r5 = this["options"]
			r5 = r5["ip"]
			ACCU = Scope[1][1292](r4, r5)
			if (!Scope[1][148] == null)
			{
				r5 = "connected to ftp server"
				r6 = this["options"]
				r5 = (r5 + String(r6["ip"]))
				ACCU = Scope[1][148][<invalid-map:6f666e69](r5)
			}
			r3 = r0
			return true
		}
		catch {}
		r3 = ACCU
		ACCU = null
		r3 = Scope[1]
		r5 = "connect to ftp server failed %s"
		r6 = this["options"]
		r6 = r6["ip"]
		ACCU = Scope[1][1292](r5, r6, Scope[171][2])
		r4 = r0
		return false
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_752408(a0)
{
	r2 = a0["options"]
	r3 = a0["password"]
	r4 = a0["openSSL"]
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r8 = r0
	r7 = r10
	if (!r9)
	{
		ACCU = r8
		r7 = new r7(r0)
	}
	ACCU = this
	this = r7
	r8 = "client"
	ACCU = Scope[1][7](this, r8)
	r8 = "options"
	ACCU = Scope[1][7](this, r8)
	r8 = "password"
	ACCU = Scope[1][7](this, r8)
	r8 = "openSSL"
	ACCU = Scope[1][7](this, r8)
	ACCU = Scope[1][1227]["Client"]
	this["client"] = new Scope[1][1227]["Client"](3600000)
	r6 = this["client"]
	r6 = r6["ftp"]
	r6["verbose"] = true
	this["options"] = r2
	this["password"] = r3
	this["openSSL"] = r4
	return this
}
function func_unknown_751539(a0)
{
	r1 = Scope[1]
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__createBinding"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_751596
		}
		else
		{
			ACCU = func_unknown_751813
		}
	}
	Scope[172][2] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__exportStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_751884
	}
	r0 = ACCU
	r5 = "__esModule"
	r4 = a0
	ACCU = Object["defineProperty"](r4, r5, {"value": <true})
	r4 = undefined
	a0["enterPassiveModeIPv4"] = undefined
	a0["enterPassiveModeIPv6"] = r4
	ACCU = r0(Scope[1][1228], a0)
	ACCU = r0(Scope[1][1229], a0)
	ACCU = r0(Scope[1][1239], a0)
	ACCU = r0(Scope[1][1238], a0)
	ACCU = r0(Scope[1][1291], a0)
	Scope[172][3] = Scope[1][1260]
	r5 = "enterPassiveModeIPv4"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_752199
	r4 = a0
	ACCU = Object["defineProperty"](r4, r5, {"enumerable": <true, "get": <uninitialized_value})
	r5 = "enterPassiveModeIPv6"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_752309
	r4 = a0
	ACCU = Object["defineProperty"](r4, r5, {"enumerable": <true, "get": <uninitialized_value})
	return undefined
}
function func_unknown_752309()
{
	return Scope[172][3]["enterPassiveModeIPv6"]
}
function func_unknown_752199()
{
	return Scope[172][3]["enterPassiveModeIPv4"]
}
function func_unknown_751884(a0, a1)
{
	if (!a0 == undefined)
	{
		r2 = Generator(ToObject(a0))
		r6 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r2.next().value == undefined) continue
			r1 = r2.next().value
			r0 = r2.next().value
			if (!!(r0 === "default")) continue
			if (!!(Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a1, r0))) continue
			r8 = a1
			r9 = a0
			r10 = r0
			ACCU = Scope[172][2](r8, r9, r10)
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_751813(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_751596(a0, a1, a2, a3)
{
	r1 = Scope[172]
	Scope[173][3] = a1
	Scope[173][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[173][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[173][3], Scope[173][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[173][3], Scope[173][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[173][3], Scope[173][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[173][3]["__esModule"])
		}
		else
		{
			if (!r0["writable"])
			{
				ACCU = r0["configurable"]
			}
		}
	}
	if (ACCU)
	{
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_751757
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_751757()
{
	return Scope[173][3][Scope[173][2]]
}
function func_unknown_751214(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = this["ftp"]
		r2 = r3[<invalid-map:676f6c]
		r4 = "Warning: downloadDir() has been deprecated, use downloadToDir()."
		ACCU = r2(r4)
		r2 = this["downloadToDir"]
		r3 = r2(a0)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_751081(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = this["ftp"]
		r2 = r3[<invalid-map:676f6c]
		r4 = "Warning: uploadDir() has been deprecated, use uploadFromDir()."
		ACCU = r2(r4)
		r2 = this["uploadFromDir"]
		r3 = r2(a0, a1)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_750951(a0, a1, a2)
{
	r4 = <closure>
	r5 = this
	r3 = ACCU
	r4 = <context>
	try
	{
		r0 = a0
		r1 = a1
		ACCU = a2
		if (a2 == undefined)
		{
			ACCU = 0
		}
		else
		{
			ACCU = a2
		}
		r2 = ACCU
		r6 = this["ftp"]
		r5 = r6[<invalid-map:676f6c]
		r7 = "Warning: download() has been deprecated, use downloadTo()."
		ACCU = r5(r7)
		r5 = this["downloadTo"]
		r6 = this
		r7 = r0
		r8 = r1
		r9 = r2
		r6 = r5(r7, r8, r9)
		r5 = r3
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r3
	return r6
}
function func_unknown_750823(a0, a1, a2)
{
	r4 = <closure>
	r5 = this
	r3 = ACCU
	r4 = <context>
	try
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
		r6 = this["ftp"]
		r5 = r6[<invalid-map:676f6c]
		r7 = "Warning: append() has been deprecated, use appendFrom()."
		ACCU = r5(r7)
		r5 = this["appendFrom"]
		r6 = this
		r7 = r0
		r8 = r1
		r9 = r2
		r6 = r5(r7, r8, r9)
		r5 = r3
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r3
	return r6
}
function func_unknown_750697(a0, a1, a2)
{
	r4 = <closure>
	r5 = this
	r3 = ACCU
	r4 = <context>
	try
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
		r6 = this["ftp"]
		r5 = r6[<invalid-map:676f6c]
		r7 = "Warning: upload() has been deprecated, use uploadFrom()."
		ACCU = r5(r7)
		r5 = this["uploadFrom"]
		r6 = this
		r7 = r0
		r8 = r1
		r9 = r2
		r6 = r5(r7, r8, r9)
		r5 = r3
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r3
	return r6
}
function func_unknown_750378(a0)
{
	r0 = Scope[1]
	Scope[174][2] = this
	Scope[174][3] = a0
	return func_unknown_750389
}
function func_unknown_750389(a0)
{
	r6 = <closure>
	r7 = this
	r1 = ACCU
	r6 = <context>
	try
	{
		r7 = a0[<invalid-map:676f6c]
		r9 = "Trying to find optimal transfer strategy..."
		ACCU = r7(r9)
		r0 = undefined
		r8 = GetIterator(Scope[174][3])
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
				r14 = <context>
				ACCU = r4
				try
				{
					r16 = r4(a0)
					r15 = r1
					r15 = await r16
					r16 = _GeneratorGetResumeMode(r1)
					ACCU = r16 === 0
					if (!r16 === 0)
					{
						throw r15
						r5 = r15
						r15 = a0[<invalid-map:676f6c]
						r17 = "Optimal transfer strategy found."
						ACCU = r15(r17)
						Scope[174][2]["prepareTransfer"] = r4
						ACCU = 1
						r10 = 1
						r11 = r5
						break
					}
					catch {}
					r15 = ACCU
					ACCU = null
					r15 = Scope[174]
					r0 = Scope[175][2]
					ACCU = Scope[174]
				}
				ACCU = -1
				r11 = -1
				r10 = -1
			}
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
		switch (r10)
		default:
		{
			break
		}
		case (0):
		{
			ACCU = r12
			throw r11
		}
		case (1):
		{
			r14 = r1
			r15 = r11
			return r15
		}
		r8 = "None of the available transfer strategies work. Last error response was '"
		r8 = (r8 + String(r0))
		r8 = (r8 + "'.")
		ACCU = Error
		throw new Error(r8)
	}
	catch {}
	r8 = ACCU
	r7 = r1
	return r8
}
function func_unknown_750256(a0)
{
	r1 = Scope[1]
	Scope[176][2] = this
	r2 = <closure>
	r3 = this
	r0 = this
	ACCU = null
	Scope[176][3] = null
	r2 = <context>
	try
	{
		r4 = Scope[176][2]["pwd"]()
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		Scope[176][3] = r3
		ACCU = null
		r5 = null
		r6 = <context>
		try
		{
			r8 = a0()
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			ACCU = r8 === 0
			if (!r8 === 0)
			{
				throw r7
				r3 = 1
				r4 = r7
			}
		}
		catch
		{
			r4 = ACCU
			r3 = 0
			r5 = null
		}
		r7 = Scope[176][2]
		if (!Scope[176][2][<undefined])
		{
			r8 = Scope[1][1290](func_unknown_750336)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			ACCU = r7
		}
		if (r3 === 0)
		{
			ACCU = r5
			throw r4
		}
		r7 = r0
		r8 = r4
		ACCU = r8
		return r8
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_750336()
{
	return Scope[176][2]["cd"](Scope[176][3])
}
function func_unknown_750133(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r3 = a0[<invalid-map:72617473]
		r5 = ""
		if (!r3(r5))
		{
			r3 = r0
			r4 = a0
			return r4
		}
		r3 = this["pwd"]
		r4 = r3()
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r1 = r3
		r3 = r1[<invalid-map:73646e65]
		r5 = "/"
		ACCU = r3(r5)
		if (r3(r5))
		{
			ACCU = r1
		}
		else
		{
			ACCU = (r1 + "/")
		}
		r3 = ACCU
		r4 = (r3 + a0)
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_750037(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r3 = this["protectWhitespace"]
		r4 = r3(a0)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r1 = r3
		r3 = this["send"]
		r5 = "RMD"
		r5 = (r5 + String(r1))
		r4 = r3(r5)
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_749957(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = this["sendIgnoringError"]
		r4 = "MKD"
		r4 = (r4 + a0)
		r3 = r2(r4)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r2 = this["cd"]
		r3 = r2(a0)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_749822(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r6 = a0[<invalid-map:72617473]
		r8 = "/"
		if (r6(r8))
		{
			r6 = this["cd"]
			r8 = "/"
			r7 = r6(r8)
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
			ACCU = r6
		}
		r7 = a0[<invalid-map:696c7073]
		r9 = "/"
		r7 = r7(r9)
		r6 = r7[<invalid-map:746c6966]
		r1 = r6(func_unknown_749892)
		r7 = GetIterator(r1)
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
				r4 = r2
				r13 = this["_openDir"]
				r14 = r13(r2)
				r13 = r0
				r13 = await r14
				r14 = _GeneratorGetResumeMode(r0)
				if (r14 === 0) continue
				throw r13
				ACCU = r13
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
			r13 = <context>
			try
			{
				if (!r7["return"] == undefined)
				{
					r14 = r7["return"]
					ACCU = r14()
				}
				catch {}
			}
		}
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
		r7 = undefined
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_749892(a0)
{
	return !(a0 === "")
}
function func_unknown_749590(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r7 = Scope[1][1289](a0)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r6 = this["list"]
		r7 = r6()
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r7 = GetIterator(r6)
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
				r3 = r1
				r13 = Scope[1][1271][<invalid-map:6e696f6a]
				r15 = r1["name"]
				r4 = Scope[1][1271][<invalid-map:6e696f6a](a0, r15)
				ACCU = r1["isDirectory"]
				if (r1["isDirectory"])
				{
					r13 = this["cd"]
					r15 = r3["name"]
					r14 = r13(r15)
					r13 = r0
					r13 = await r14
					r14 = _GeneratorGetResumeMode(r0)
					if (!r14 === 0)
					{
						throw r13
						r13 = this["_downloadFromWorkingDir"]
						r14 = r13(r4)
						r13 = r0
						r13 = await r14
						r14 = _GeneratorGetResumeMode(r0)
						if (!r14 === 0)
						{
							throw r13
							r13 = this["cdup"]
							r14 = r13()
							r13 = r0
							r13 = await r14
							r14 = _GeneratorGetResumeMode(r0)
							if (!r14 === 0)
							{
								throw r13
								ACCU = r13
								continue
								if (!r3["isFile"]) continue
								r13 = this["downloadTo"]
								r16 = r3["name"]
								r14 = r13(r4, r16)
								r13 = r0
								r13 = await r14
								r14 = _GeneratorGetResumeMode(r0)
								if (r14 === 0) continue
								throw r13
								ACCU = r13
							}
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
			r13 = <context>
			try
			{
				if (!r7["return"] == undefined)
				{
					r14 = r7["return"]
					ACCU = r14()
				}
				catch {}
			}
		}
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
		r7 = undefined
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_749449(a0, a1)
{
	r1 = Scope[1]
	Scope[177][2] = this
	Scope[177][4] = a0
	ACCU = a1
	Scope[177][3] = a1
	r2 = <closure>
	r3 = this
	r0 = a1
	r2 = <context>
	try
	{
		r4 = Scope[177][2]["_exitAtCurrentDirectory"](func_unknown_749491)
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_749491()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		if (Scope[177][3])
		{
			r3 = Scope[177][2]["cd"](Scope[177][3])
			r2 = r0
			r2 = await r3
			r3 = _GeneratorGetResumeMode(r0)
			if (!r3 === 0)
			{
				throw r2
			}
			ACCU = r2
		}
		r3 = Scope[177][2]["_downloadFromWorkingDir"](Scope[177][4])
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = r2
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_749216(a0)
{
	r7 = <closure>
	r8 = this
	r0 = ACCU
	r7 = <context>
	try
	{
		r9 = Scope[1][1281](a0)
		r8 = r0
		r8 = await r9
		r9 = _GeneratorGetResumeMode(r0)
		if (!r9 === 0)
		{
			throw r8
		}
		r1 = r8
		r9 = GetIterator(r1)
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
				r4 = r2
				r5 = Scope[1][1271][<invalid-map:6e696f6a](a0, r2)
				r16 = Scope[1][1283](r5)
				r15 = r0
				r15 = await r16
				r16 = _GeneratorGetResumeMode(r0)
				ACCU = r16 === 0
				if (!r16 === 0)
				{
					throw r15
					r6 = r15
					r15 = r6["isFile"]
					if (r15())
					{
						r15 = this["uploadFrom"]
						r16 = r15(r5, r4)
						r15 = r0
						r15 = await r16
						r16 = _GeneratorGetResumeMode(r0)
						if (!r16 === 0)
						{
							throw r15
							ACCU = r15
							continue
							r15 = r6["isDirectory"]
							if (!r15()) continue
							r15 = this["_openDir"]
							r16 = r15(r4)
							r15 = r0
							r15 = await r16
							r16 = _GeneratorGetResumeMode(r0)
							if (!r16 === 0)
							{
								throw r15
								r15 = this["_uploadToWorkingDir"]
								r16 = r15(r5)
								r15 = r0
								r15 = await r16
								r16 = _GeneratorGetResumeMode(r0)
								if (!r16 === 0)
								{
									throw r15
									r15 = this["cdup"]
									r16 = r15()
									r15 = r0
									r15 = await r16
									r16 = _GeneratorGetResumeMode(r0)
									if (r16 === 0) continue
									throw r15
									ACCU = r15
								}
								r12 = -1
								r11 = -1
							}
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
			r15 = <context>
			try
			{
				if (!r9["return"] == undefined)
				{
					r16 = r9["return"]
					ACCU = r16()
				}
				catch {}
			}
		}
		if (r11 === 0)
		{
			ACCU = r13
			throw r12
		}
		r9 = undefined
		r8 = r0
		return r9
	}
	catch {}
	r9 = ACCU
	r8 = r0
	return r9
}
function func_unknown_749076(a0, a1)
{
	r1 = Scope[1]
	Scope[178][2] = this
	Scope[178][4] = a0
	ACCU = a1
	Scope[178][3] = a1
	r2 = <closure>
	r3 = this
	r0 = a1
	r2 = <context>
	try
	{
		r4 = Scope[178][2]["_exitAtCurrentDirectory"](func_unknown_749118)
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_749118()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		if (Scope[178][3])
		{
			r3 = Scope[178][2]["ensureDir"](Scope[178][3])
			r2 = r0
			r2 = await r3
			r3 = _GeneratorGetResumeMode(r0)
			if (!r3 === 0)
			{
				throw r2
			}
			ACCU = r2
		}
		r3 = Scope[178][2]["_uploadToWorkingDir"](Scope[178][4])
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = r2
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_748876()
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r5 = this["list"]
		r6 = r5()
		r5 = r0
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		r6 = GetIterator(r5)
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
				r3 = r1
				ACCU = r12["isDirectory"]
				if (r12["isDirectory"])
				{
					r12 = this["cd"]
					r14 = r3["name"]
					r13 = r12(r14)
					r12 = r0
					r12 = await r13
					r13 = _GeneratorGetResumeMode(r0)
					if (!r13 === 0)
					{
						throw r12
						r12 = this["clearWorkingDir"]
						r13 = r12()
						r12 = r0
						r12 = await r13
						r13 = _GeneratorGetResumeMode(r0)
						if (!r13 === 0)
						{
							throw r12
							r12 = this["cdup"]
							r13 = r12()
							r12 = r0
							r12 = await r13
							r13 = _GeneratorGetResumeMode(r0)
							if (!r13 === 0)
							{
								throw r12
								r12 = this["removeEmptyDir"]
								r14 = r3["name"]
								r13 = r12(r14)
								r12 = r0
								r12 = await r13
								r13 = _GeneratorGetResumeMode(r0)
								if (!r13 === 0)
								{
									throw r12
									ACCU = r12
									continue
									r12 = this["remove"]
									r14 = r3["name"]
									r13 = r12(r14)
									r12 = r0
									r12 = await r13
									r13 = _GeneratorGetResumeMode(r0)
									if (r13 === 0) continue
									throw r12
									ACCU = r12
								}
								r9 = -1
								r8 = -1
							}
						}
					}
				}
			}
		}
		catch
		{
			r9 = ACCU
			r8 = 0
			r10 = null
		}
		if (!r7)
		{
			r12 = <context>
			try
			{
				if (!r6["return"] == undefined)
				{
					r13 = r6["return"]
					ACCU = r13()
				}
				catch {}
			}
		}
		if (r8 === 0)
		{
			ACCU = r10
			throw r9
		}
		r6 = undefined
		r5 = r0
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
