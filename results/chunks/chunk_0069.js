function func_unknown_537956(a0)
{
	r3 = <closure>
	r4 = this
	r1 = ACCU
	r3 = <context>
	try
	{
		r0 = a0["deviceId"]
		try
		{
			if (!Scope[1][148] == null)
			{
				r7 = "cloudMqtt subscribe:"
				r7 = (r7 + String(r0))
				r7 = (r7 + " -")
				r7 = (r7 + String(Scope[347][2]["createTime"]))
				ACCU = Scope[1][148][<invalid-map:6f666e69](r7)
				r5 = Scope[347][2]
				if (Scope[347][2]["client"] == null)
				{
					ACCU = undefined
				}
				else
				{
					r7 = Scope[347][2]["getReportTopic"](r0)
					r6 = Scope[347][2]["client"]["subscribeAsync"](r7)
					r5 = r1
					r5 = await r6
					r6 = _GeneratorGetResumeMode(r1)
					if (!r6 === 0)
					{
						throw r5
						ACCU = r5
					}
				}
			}
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
		r5 = undefined
		r4 = r1
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r1
	return r5
}
function func_unknown_537355(a0)
{
	r0 = a0["host"]
	r1 = a0["uid"]
	r2 = a0["token"]
	r6 = "connecting to mqtt server %s"
	ACCU = Scope[1][753](r6, r0)
	if (!Scope[347][2]["client"] == null)
	{
		ACCU = Scope[347][2]["client"]["end"]()
	}
	if (!Scope[347][2]["client"] == null)
	{
		ACCU = Scope[347][2]["client"]["removeAllListeners"]()
	}
	r9 = "connect:"
	r11 = new Date(r0)
	r10 = r11[<invalid-map:54746567]
	{"clean": <true, "connectTimeout": 4000, "clientId": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "protocol": "mqtts", "hostname": <uninitialized_value, "port": 8883, "path": "/mqtt", "reconnectPeriod": 5000, "reconnectOnConnackError": <true}["clientId"] = (r9 + String(r10()))
	r9 = "u_"
	{"clean": <true, "connectTimeout": 4000, "clientId": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "protocol": "mqtts", "hostname": <uninitialized_value, "port": 8883, "path": "/mqtt", "reconnectPeriod": 5000, "reconnectOnConnackError": <true}["username"] = (r9 + String(r1))
	{"clean": <true, "connectTimeout": 4000, "clientId": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "protocol": "mqtts", "hostname": <uninitialized_value, "port": 8883, "path": "/mqtt", "reconnectPeriod": 5000, "reconnectOnConnackError": <true}["password"] = String(r2)
	{"clean": <true, "connectTimeout": 4000, "clientId": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "protocol": "mqtts", "hostname": <uninitialized_value, "port": 8883, "path": "/mqtt", "reconnectPeriod": 5000, "reconnectOnConnackError": <true}["hostname"] = r0
	Scope[347][2]["client"] = Scope[1][745]["connect"]({"clean": <true, "connectTimeout": 4000, "clientId": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "protocol": "mqtts", "hostname": <uninitialized_value, "port": 8883, "path": "/mqtt", "reconnectPeriod": 5000, "reconnectOnConnackError": <true})
	r7 = "message"
	ACCU = Scope[347][2]["client"]["on"](r7, Scope[347][2]["onMessage"])
	r7 = "connect"
	ACCU = Scope[347][2]["client"]["on"](r7, Scope[347][2]["onConnect"])
	r7 = "reconnect"
	ACCU = Scope[347][2]["client"]["on"](r7, Scope[347][2]["onReconnect"])
	r7 = "error"
	ACCU = Scope[347][2]["client"]["on"](r7, Scope[347][2]["onError"])
	r7 = <undefined
	ACCU = Scope[347][2]["client"]["on"](r7, Scope[347][2]["onClose"])
	return undefined
}
function func_unknown_535743()
{
	this["logs"] = []
	r2 = "devLogsCleared"
	ACCU = Scope[1][175]["emit"](r2)
	return undefined
}
function func_unknown_535710()
{
	return Array.from(this["logs"])
}
function func_unknown_535698(a0)
{
	return undefined
}
function func_unknown_535628()
{
	r2 = "logs"
	r3 = []
	r1 = this
	ACCU = Scope[1][7](r1, r2, r3)
	r2 = "maxLogs"
	r1 = this
	ACCU = Scope[1][7](r1, r2, 1000)
	r2 = "logId"
	r1 = this
	ACCU = Scope[1][7](r1, r2, 0)
	return undefined
}
function func_unknown_535582(a0, a1)
{
	r0 = a1["length"]
	return (r0 - a0["length"])
}
function func_unknown_535371(a0)
{
	a0["C11"] = "C11"
	a0["C12"] = "C12"
	a0["C13"] = "C13"
	a0["BL-P001"] = "BL-P001"
	a0["BL-P002"] = "BL-P002"
	a0["N1"] = "N1"
	a0["N2S"] = "N2S"
	a0["O1D"] = "O1D"
	a0["O1S"] = "O1S"
	a0["O1E"] = "O1E"
	a0["O1C2"] = "O1C2"
	a0["N7"] = "N7"
	return a0
}
function func_unknown_535031(a0)
{
	a0["app_cert_list"] = "app_cert_list"
	a0["app_cert_install"] = "app_cert_install"
	a0["project_file"] = "project_file"
	a0["gcode_line"] = "gcode_line"
	a0["ams_filament_setting"] = "ams_filament_setting"
	a0["pause"] = "pause"
	a0["resume"] = "resume"
	a0[<undefined] = <undefined
	a0["set_ctt"] = "set_ctt"
	a0["upgrade_confirm"] = "upgrade_confirm"
	a0["consistency_confirm"] = "consistency_confirm"
	return a0
}
function func_unknown_533827(a0)
{
	r3 = Scope[1]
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
			ACCU = func_unknown_533884
		}
		else
		{
			ACCU = func_unknown_534101
		}
	}
	Scope[348][2] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__setModuleDefault"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_534193
		}
		else
		{
			ACCU = func_unknown_534267
		}
	}
	Scope[348][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_534318()
	}
	r0 = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__exportStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_534669
	}
	r1 = ACCU
	r7 = "__esModule"
	r6 = a0
	ACCU = Object["defineProperty"](r6, r7, {"value": <true})
	r2 = r0(Scope[1][176])
	a0["default"] = r2
	ACCU = r1(Scope[1][176], a0)
	return undefined
}
function func_unknown_534669(a0, a1)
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
			ACCU = Scope[348][2](r8, r9, r10)
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_534318()
{
	r0 = Scope[348]
	Scope[349][2] = func_unknown_534335
	return func_unknown_534502
}
function func_unknown_534502(a0)
{
	if (a0)
	{
		if (a0["__esModule"])
		{
			return a0
		}
	}
	r0 = {}
	if (!a0 == null)
	{
		r1 = Scope[349][2](a0)
		r2 = 0
		while (true)
		{
			if (!r2 < r1["length"]) break
			r3 = r1[r2]
			if (!!(r3 === "default")) continue
			r6 = r1[r2]
			r4 = r0
			r5 = a0
			ACCU = Scope[348][2](r4, r5, r6)
			r2++
			r2 = r2
		}
	}
	ACCU = Scope[348][3](r0, a0)
	return r0
}
function func_unknown_534335(a0)
{
	ACCU = Object[<invalid-map:4f746567]
	if (!Object[<invalid-map:4f746567])
	{
		ACCU = func_unknown_534384
	}
	Scope[349][2] = ACCU
	return Scope[349][2](a0)
}
function func_unknown_534384(a0)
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
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r2)) continue
			r9 = r0["length"]
			r0[r9] = r1
			ACCU = r1
			ACCU = GeneratorStep(r7)
		}
	}
	return r0
}
function func_unknown_534267(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_534193(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_534101(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_533884(a0, a1, a2, a3)
{
	r1 = Scope[348]
	Scope[350][3] = a1
	Scope[350][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[350][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[350][3], Scope[350][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[350][3], Scope[350][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[350][3], Scope[350][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[350][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_534045
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_534045()
{
	return Scope[350][3][Scope[350][2]]
}
function func_unknown_532130(a0)
{
	r8 = Scope[1]
	Scope[351][4] = null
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
			ACCU = func_unknown_532187
		}
		else
		{
			ACCU = func_unknown_532404
		}
	}
	Scope[351][2] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__setModuleDefault"]
	}
	if (!ACCU)
	{
		ACCU = Object[<invalid-map:61657263]
		if (Object[<invalid-map:61657263])
		{
			ACCU = func_unknown_532496
		}
		else
		{
			ACCU = func_unknown_532570
		}
	}
	Scope[351][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_532621()
	}
	r0 = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__exportStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_532972
	}
	r1 = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importDefault"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_533096
	}
	r2 = ACCU
	r12 = "__esModule"
	r11 = a0
	ACCU = Object["defineProperty"](r11, r12, {"value": <true})
	r18 = undefined
	a0["Client"] = undefined
	a0["connect"] = r18
	a0["connectAsync"] = r18
	a0["MqttClient"] = r18
	a0["Store"] = r18
	a0["DefaultMessageIdProvider"] = r18
	a0["UniqueMessageIdProvider"] = r18
	a0["KeepaliveManager"] = r18
	a0["ReasonCodes"] = r18
	r3 = r2(Scope[1][177])
	a0["MqttClient"] = r3["default"]
	r4 = r2(Scope[1][564])
	a0["DefaultMessageIdProvider"] = r4["default"]
	r5 = r2(Scope[1][602])
	a0["UniqueMessageIdProvider"] = r5["default"]
	r6 = r2(Scope[1][429])
	a0["Store"] = r6["default"]
	Scope[351][4] = r0(Scope[1][604])
	a0["connect"] = Scope[351][4]["default"]
	r12 = "connectAsync"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_533605
	r11 = a0
	ACCU = Object["defineProperty"](r11, r12, {"enumerable": <true, "get": <uninitialized_value})
	r7 = r2(Scope[1][565])
	a0["KeepaliveManager"] = r7["default"]
	a0["Client"] = r3["default"]
	ACCU = r1(Scope[1][177], a0)
	ACCU = r1(Scope[1][434], a0)
	Scope[351][5] = Scope[1][435]
	r12 = "ReasonCodes"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_533785
	r11 = a0
	ACCU = Object["defineProperty"](r11, r12, {"enumerable": <true, "get": <uninitialized_value})
	return undefined
}
function func_unknown_533785()
{
	return Scope[351][5]["ReasonCodes"]
}
function func_unknown_533605()
{
	return Scope[351][4]["connectAsync"]
}
function func_unknown_533096(a0)
{
	if (a0)
	ACCU = a0["__esModule"]
		&& (a0["__esModule"])
	{
		ACCU = a0
	}
	else
	{
		{"default": <uninitialized_value}["default"] = a0
		ACCU = {"default": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_532972(a0, a1)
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
			ACCU = Scope[351][2](r8, r9, r10)
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_532621()
{
	r0 = Scope[351]
	Scope[352][2] = func_unknown_532638
	return func_unknown_532805
}
function func_unknown_532805(a0)
{
	if (a0)
	{
		if (a0["__esModule"])
		{
			return a0
		}
	}
	r0 = {}
	if (!a0 == null)
	{
		r1 = Scope[352][2](a0)
		r2 = 0
		while (true)
		{
			if (!r2 < r1["length"]) break
			r3 = r1[r2]
			if (!!(r3 === "default")) continue
			r6 = r1[r2]
			r4 = r0
			r5 = a0
			ACCU = Scope[351][2](r4, r5, r6)
			r2++
			r2 = r2
		}
	}
	ACCU = Scope[351][3](r0, a0)
	return r0
}
function func_unknown_532638(a0)
{
	ACCU = Object[<invalid-map:4f746567]
	if (!Object[<invalid-map:4f746567])
	{
		ACCU = func_unknown_532687
	}
	Scope[352][2] = ACCU
	return Scope[352][2](a0)
}
function func_unknown_532687(a0)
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
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r2)) continue
			r9 = r0["length"]
			r0[r9] = r1
			ACCU = r1
			ACCU = GeneratorStep(r7)
		}
	}
	return r0
}
function func_unknown_532570(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_532496(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_532404(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_532187(a0, a1, a2, a3)
{
	r1 = Scope[351]
	Scope[353][3] = a1
	Scope[353][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[353][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[353][3], Scope[353][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[353][3], Scope[353][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[353][3], Scope[353][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[353][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_532348
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_532348()
{
	return Scope[353][3][Scope[353][2]]
}
function func_unknown_529022(a0)
{
	if (a0)
	ACCU = a0["__esModule"]
		&& (a0["__esModule"])
	{
		ACCU = a0
	}
	else
	{
		{"default": <uninitialized_value}["default"] = a0
		ACCU = {"default": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_407479()
{
	r1 = this["numberAllocator"]
	r0 = r1[<invalid-map:61656c63]
	ACCU = r0()
	return undefined
}
function func_unknown_407441(a0)
{
	r1 = this["numberAllocator"]
	r0 = r1["free"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_407392(a0)
{
	r1 = this["numberAllocator"]
	r0 = r1["use"]
	return r0(a0)
}
function func_unknown_407362()
{
	return this["lastId"]
}
function func_unknown_407283()
{
	r2 = this["numberAllocator"]
	r1 = r2["alloc"]
	this["lastId"] = r1()
	return this["lastId"]
}
function func_unknown_407174()
{
	r2 = "numberAllocator"
	ACCU = Scope[1][7](this, r2)
	r2 = "lastId"
	ACCU = Scope[1][7](this, r2)
	ACCU = Scope[1][603]["NumberAllocator"]
	this["numberAllocator"] = new Scope[1][603]["NumberAllocator"](1, 65535)
	return undefined
}
function func_unknown_406865(a0, a1)
{
	r0 = Scope[7]
	Scope[354][2] = this
	Scope[354][4] = a0
	Scope[354][3] = a1
	delete Scope[354][2]["outgoing"][Scope[354][4]]
	{"messageId": <uninitialized_value}["messageId"] = Scope[354][4]
	ACCU = Scope[354][2]["outgoingStore"]["del"]({"messageId": <uninitialized_value}, func_unknown_406932)
	return undefined
}
function func_unknown_406932(a0, a1)
{
	ACCU = Scope[354][3](a0, a1)
	ACCU = Scope[354][2]["messageIdProvider"]["deallocate"](Scope[354][4])
	ACCU = Scope[354][2]["_invokeStoreProcessingQueue"]()
	return undefined
}
function func_unknown_406639()
{
	r5 = this["_storeProcessingQueue"]
	r4 = GetIterator(r5)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		while (true)
		{
			r5 = true
			r10 = r3()
			if (r10["done"]) break
			r10 = r10["value"]
			r5 = false
			r0 = r10
			r2 = r0
			if (r10["cbStorePut"])
			{
				r10 = r2["cbStorePut"]
				r13 = "Connection closed"
				ACCU = Error
				r12 = new Error(r13)
				ACCU = r10(r12)
				if (!r2["callback"]) continue
				r10 = r2["callback"]
				r13 = "Connection closed"
				ACCU = Error
				r12 = new Error(r13)
				ACCU = r10(r12)
			}
			ACCU = -1
			r7 = -1
			r6 = -1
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
		r10 = <context>
		try
		{
			if (!r4["return"] == undefined)
			{
				r11 = r4["return"]
				ACCU = r11()
			}
			catch {}
		}
	}
	if (r6 === 0)
	{
		ACCU = r8
		throw r7
	}
	r4 = this["_storeProcessingQueue"]
	r3 = r4[<invalid-map:696c7073]
	ACCU = r3(0)
	return undefined
}
function func_unknown_406567()
{
	while (true)
	{
		r0 = this["_invokeStoreProcessingQueue"]
		if (!r0()) break
	}
	return undefined
}
function func_unknown_406361()
{
	if (!this["_storeProcessing"])
	{
		r1 = this["_storeProcessingQueue"]
		r1 = r1["length"]
		if (r1 > 0)
		{
			r1 = this["_storeProcessingQueue"]
			r0 = r1[0]
			if (r1[0])
			{
				r1 = r0["invoke"]
				if (r1())
				{
					r2 = this["_storeProcessingQueue"]
					r1 = r2[<invalid-map:66696873]
					ACCU = r1()
					return true
				}
			}
		}
	}
	return false
}
function func_unknown_405041(a0)
{
	r0 = Scope[7]
	Scope[355][2] = this
	Scope[355][3] = a0
	Scope[355][4] = null
	if (Scope[355][2]["disconnected"])
	{
		r3 = "connect"
		ACCU = Scope[355][2]["emit"](r3, Scope[355][3])
		return undefined
	}
	Scope[355][2]["connackPacket"] = Scope[355][3]
	ACCU = Scope[355][2]["messageIdProvider"][<invalid-map:61656c63]()
	ACCU = Scope[355][2]["_setupKeepaliveManager"]()
	Scope[355][2]["connected"] = true
	Scope[355][4] = func_unknown_405205
	ACCU = Scope[355][4]()
	return undefined
}
function func_unknown_405205()
{
	r0 = Scope[355]
	Scope[356][2] = null
	Scope[356][3] = null
	Scope[356][4] = null
	Scope[356][5] = null
	Scope[356][2] = Scope[355][2]["outgoingStore"]["createStream"]()
	Scope[356][3] = func_unknown_405258
	Scope[356][4] = func_unknown_405323
	r3 = <undefined
	ACCU = Scope[355][2]["once"](r3, Scope[356][3])
	r3 = "error"
	ACCU = Scope[356][2]["on"](r3, func_unknown_405428)
	Scope[356][5] = func_unknown_405532
	r3 = "end"
	ACCU = Scope[356][2]["on"](r3, func_unknown_406097)
	ACCU = Scope[356][5]()
	return undefined
}
function func_unknown_406097()
{
	r0 = true
	r4 = Scope[355][2]
	if (!Scope[355][2]["_packetIdsDuringStoreProcessing"] == undefined)
	{
		r4 = Generator(ToObject(Scope[355][2]["_packetIdsDuringStoreProcessing"]))
		r8 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r4.next().value == undefined) continue
			r1 = r4.next().value
			r3 = r4.next().value
			r9 = Scope[355][2]["_packetIdsDuringStoreProcessing"]
			//GetEnumeratedKeyedProperty
			if (r1) continue
			r0 = false
			break
			ACCU = GeneratorStep(r8)
		}
	}
	r6 = <undefined
	ACCU = Scope[355][2]["removeListener"](r6, Scope[356][3])
	if (r0)
	{
		ACCU = Scope[356][4]()
		ACCU = Scope[355][2]["_invokeAllStoreProcessingQueue"]()
		r6 = "connect"
		ACCU = Scope[355][2]["emit"](r6, Scope[355][3])
	}
	else
	{
		ACCU = Scope[355][4]()
	}
	return undefined
}
function func_unknown_405532()
{
	r1 = Scope[356]
	Scope[357][2] = null
	if (!Scope[356][2])
	{
		return undefined
	}
	r0 = Scope[356][2]["read"](1)
	Scope[357][2] = undefined
	if (!r0)
	{
		r4 = "readable"
		ACCU = Scope[356][2]["once"](r4, Scope[356][5])
		return undefined
	}
	Scope[355][2]["_storeProcessing"] = true
	if (Scope[355][2]["_packetIdsDuringStoreProcessing"][r0["messageId"]])
	{
		ACCU = Scope[356][5]()
		return undefined
	}
	if (!Scope[355][2]["disconnecting"])
		&& (!Scope[355][2]["reconnectTimer"])
	{
		ACCU = Scope[355][2]["outgoing"][r0["messageId"]]
		if (Scope[355][2]["outgoing"][r0["messageId"]])
		{
			ACCU = Scope[355][2]["outgoing"][r0["messageId"]]["cb"]
		}
		else
		{
			ACCU = null
		}
		Scope[357][2] = ACCU
		r3 = r0["messageId"]
		{"volatile": <false, "cb": <uninitialized_value}["cb"] = func_unknown_405848
		Scope[355][2]["outgoing"][r3] = {"volatile": <false, "cb": <uninitialized_value}
		r3 = r0["messageId"]
		Scope[355][2]["_packetIdsDuringStoreProcessing"][r3] = true
		r4 = r0["messageId"]
		if (Scope[355][2]["messageIdProvider"][<invalid-map:69676572](r4))
		{
			r5 = undefined
			r6 = undefined
			r4 = r0
			ACCU = Scope[355][2]["_sendPacket"](r4, r5, r6, true)
		}
		else
		{
			r4 = "messageId: %d has already used."
			r5 = r0["messageId"]
			ACCU = Scope[355][2][<invalid-map:676f6c](r4, r5)
		}
	}
	else
	{
		if (Scope[356][2]["destroy"])
		{
			ACCU = Scope[356][2]["destroy"]()
		}
	}
	return undefined
}
function func_unknown_405848(a0, a1)
{
	if (Scope[357][2])
	{
		ACCU = Scope[357][2](a0, a1)
	}
	ACCU = Scope[356][5]()
	return undefined
}
function func_unknown_405428(a0)
{
	ACCU = Scope[356][4]()
	ACCU = Scope[355][2]["_flushStoreProcessingQueue"]()
	r2 = <undefined
	ACCU = Scope[355][2]["removeListener"](r2, Scope[356][3])
	r2 = "error"
	ACCU = Scope[355][2]["emit"](r2, a0)
	return undefined
}
function func_unknown_405323()
{
	Scope[355][2]["_storeProcessing"] = false
	Scope[355][2]["_packetIdsDuringStoreProcessing"] = {}
	return undefined
}
function func_unknown_405258()
{
	ACCU = Scope[356][2]["destroy"]()
	Scope[356][2] = null
	ACCU = Scope[355][2]["_flushStoreProcessingQueue"]()
	ACCU = Scope[356][4]()
	return undefined
}
function func_unknown_404434()
{
	r3 = this[<invalid-map:676f6c]
	r5 = "_resubscribe"
	ACCU = r3(r5)
	r5 = this["_resubscribeTopics"]
	r0 = Object["keys"](r5)
	if (!this["_firstConnection"])
	{
		r3 = this["options"]
		if (r3["clean"])
		r3 = this["options"]
		r3 = r3["protocolVersion"]
			|| (r3 >= 4)
		r3 = this["connackPacket"]
			&& (!r3["sessionPresent"])
		{
			r3 = r0["length"]
			if (r3 > 0)
			{
				r3 = this["options"]
				if (r3["resubscribe"])
				{
					r3 = this["options"]
					r3 = r3["protocolVersion"]
					if (r3 === 5)
					{
						r3 = this[<invalid-map:676f6c]
						r5 = "_resubscribe: protocolVersion 5"
						ACCU = r3(r5)
						r1 = 0
						while (true)
						{
							if (!r1 < r0["length"]) break
							r2 = {}
							r4 = r0[r1]
							r5 = this["_resubscribeTopics"]
							r2[r4] = r5[r0[r1]]
							r2["resubscribe"] = true
							r3 = this["subscribe"]
							r7 = r2[r0[r1]]
							{"properties": <uninitialized_value}["properties"] = r7["properties"]
							ACCU = r3(r2, {"properties": <uninitialized_value})
							r1++
							r1 = r1
						}
					}
					else
					{
						r3 = this["_resubscribeTopics"]
						r3["resubscribe"] = true
						r3 = this["subscribe"]
						r5 = this["_resubscribeTopics"]
						ACCU = r3(r5)
					}
				}
				else
				{
					this["_resubscribeTopics"] = {}
				}
			}
		}
	}
	this["_firstConnection"] = false
	return undefined
}
function func_unknown_404284()
{
	r0 = this["emit"]
	r2 = "error"
	r4 = "Keepalive timeout"
	ACCU = Error
	r3 = new Error(r4)
	ACCU = r0(r2, r3)
	r0 = this[<invalid-map:676f6c]
	r2 = "onKeepaliveTimeout :: calling _cleanUp with force true"
	ACCU = r0(r2)
	r0 = this["_cleanUp"]
	ACCU = r0(true)
	return undefined
}
function func_unknown_404188()
{
	r0 = this[<invalid-map:676f6c]
	r2 = "_sendPing :: sending pingreq"
	ACCU = r0(r2)
	r0 = this["_sendPacket"]
	ACCU = r0({"cmd": "pingreq"})
	return undefined
}
function func_unknown_404093()
{
	r0 = this[<invalid-map:676f6c]
	r2 = "_reschedulePing :: rescheduling ping"
	ACCU = r0(r2)
	r1 = this["keepaliveManager"]
	r0 = r1["reschedule"]
	ACCU = r0()
	return undefined
}
function func_unknown_403966(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	if (this["keepaliveManager"])
	{
		r1 = this["options"]
		if (r1["keepalive"])
		{
			ACCU = r0
			if (!r0)
			{
				r1 = this["options"]
				ACCU = r1["reschedulePings"]
			}
			if (ACCU)
			{
				r1 = this["_reschedulePing"]
				ACCU = r1()
			}
		}
	}
	return undefined
}
function func_unknown_403796()
{
	if (this["keepaliveManager"])
	{
		r0 = this[<invalid-map:676f6c]
		r2 = "_destroyKeepaliveManager :: destroying keepalive manager"
		ACCU = r0(r2)
		r1 = this["keepaliveManager"]
		r0 = r1["destroy"]
		ACCU = r0()
		this["keepaliveManager"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_403566()
{
	r0 = this[<invalid-map:676f6c]
	r2 = "_setupKeepaliveManager :: keepalive %d (seconds)"
	r3 = this["options"]
	r3 = r3["keepalive"]
	ACCU = r0(r2, r3)
	if (!(this["keepaliveManager"]))
	{
		r0 = this["options"]
		if (r0["keepalive"])
		{
			r3 = this["options"]
			r3 = r3["timerVariant"]
			ACCU = Scope[1][598]["default"]
			r2 = this
			r1 = new Scope[1][598]["default"](r2, r3)
			this["keepaliveManager"] = new Scope[1][598]["default"](r2, r3)
			ACCU = r1
		}
	}
	return undefined
}
function func_unknown_403056(a0, a1, a2)
{
	r3 = Scope[7]
	Scope[358][3] = a1
	Scope[358][2] = a2
	r4 = this[<invalid-map:676f6c]
	r6 = "_storePacket :: packet: %o"
	ACCU = r4(r6, a0)
	r4 = this[<invalid-map:676f6c]
	r6 = "_storePacket :: cb? %s"
	//ToBoolean
	ACCU = r4(r6, Scope[358][3])
	ACCU = Scope[358][2]
	if (!Scope[358][2])
	{
		ACCU = this["noop"]
	}
	Scope[358][2] = ACCU
	r0 = a0
	r4 = r0["cmd"]
	if (r4 === "publish")
	{
		r0 = Scope[1][590]["default"](a0)
		r4 = this["_removeTopicAliasAndRecoverTopicName"]
		r2 = r4(r0)
		if (r4(r0))
		{
			ACCU = Scope[358][3]
			if (Scope[358][3])
			{
				ACCU = Scope[358][3](r2)
			}
			return ACCU
		}
	}
	ACCU = r0["qos"]
	if (!r0["qos"])
	{
		ACCU = 0
	}
	r1 = ACCU
	if (r1 === 0)
		&& (this["queueQoSZero"])
	r4 = r0["cmd"]
		|| (!r4 === "publish")
	{
		r5 = this["queue"]
		r4 = r5[<invalid-map:68737570]
		{"packet": <uninitialized_value, "cb": <uninitialized_value}["packet"] = r0
		{"packet": <uninitialized_value, "cb": <uninitialized_value}["cb"] = Scope[358][3]
		ACCU = r4({"packet": <uninitialized_value, "cb": <uninitialized_value})
	}
	else
	{
		if (r1 > 0)
		{
			r4 = this["outgoing"]
			ACCU = r4[r0["messageId"]]
			if (r4[r0["messageId"]])
			{
				r4 = this["outgoing"]
				r4 = r4[r0["messageId"]]
				ACCU = r4["cb"]
			}
			else
			{
				ACCU = null
			}
			Scope[358][3] = ACCU
			r5 = this["outgoingStore"]
			r4 = r5["put"]
			ACCU = r4(r0, func_unknown_403470)
		}
		else
		{
			if (Scope[358][3])
			{
				r6 = "No connection to broker"
				ACCU = Error
				r5 = new Error(r6)
				ACCU = Scope[358][3](r5)
			}
		}
	}
	return undefined
}
function func_unknown_403470(a0)
{
	if (a0)
	{
		ACCU = Scope[358][3]
		if (Scope[358][3])
		{
			ACCU = Scope[358][3](a0)
		}
		return ACCU
	}
	ACCU = Scope[358][2]()
	return undefined
}
function func_unknown_402395(a0, a1, a2, a3)
{
	r1 = this[<invalid-map:676f6c]
	r3 = "_sendPacket :: (%s) ::  start"
	r4 = this["options"]
	r4 = r4["clientId"]
	ACCU = r1(r3, r4)
	ACCU = a2
	if (!a2)
	{
		ACCU = this["noop"]
	}
	a2 = ACCU
	ACCU = a1
	if (!a1)
	{
		ACCU = this["noop"]
	}
	a1 = ACCU
	r1 = this["_applyTopicAlias"]
	r0 = r1(a0)
	if (r1(a0))
	{
		ACCU = a1(r0)
		return undefined
	}
	if (!this["connected"])
	{
		r1 = a0["cmd"]
		if (r1 === "auth")
		{
			r1 = this["_writePacket"]
			ACCU = r1(a0, a1)
			return undefined
		}
		r1 = this[<invalid-map:676f6c]
		r3 = "_sendPacket :: client not connected. Storing packet offline."
		ACCU = r1(r3)
		r1 = this["_storePacket"]
		r2 = this
		r3 = a0
		r4 = a1
		r5 = a2
		ACCU = r1(r3, r4, r5)
		return undefined
	}
	if (a3)
	{
		r1 = this["_writePacket"]
		ACCU = r1(a0, a1)
		return undefined
	}
	r1 = a0["cmd"]
	switch ()
	case r1 === "publish":
	{
		break
	}
	case r1 === "pubrel":
	{
		r1 = this["_storeAndSend"]
		r2 = this
		r3 = a0
		r4 = a1
		r5 = a2
		ACCU = r1(r3, r4, r5)
		return undefined
	}
	default:
	{
		r1 = this["_writePacket"]
		ACCU = r1(a0, a1)
		return undefined
	}
	r1 = a0["qos"]
	CASE_2 = r1 === 0
	switch ()
	case r1 === 2:
	case r1 === 1:
	{
		r1 = this["_storeAndSend"]
		r2 = this
		r3 = a0
		r4 = a1
		r5 = a2
		ACCU = r1(r3, r4, r5)
		break
	}
	case CASE_2:
	default:
	{
		r1 = this["_writePacket"]
		ACCU = r1(a0, a1)
	}
	r1 = this[<invalid-map:676f6c]
	r3 = "_sendPacket :: (%s) ::  end"
	r4 = this["options"]
	r4 = r4["clientId"]
	ACCU = r1(r3, r4)
	return undefined
}
function func_unknown_401924(a0, a1)
{
	r1 = this[<invalid-map:676f6c]
	r3 = "_writePacket :: packet: %O"
	ACCU = r1(r3, a0)
	r1 = this[<invalid-map:676f6c]
	r3 = "_writePacket :: emitting `packetsend`"
	ACCU = r1(r3)
	r1 = this["emit"]
	r3 = "packetsend"
	ACCU = r1(r3, a0)
	r1 = this[<invalid-map:676f6c]
	r3 = "_writePacket :: writing to stream"
	ACCU = r1(r3)
	r4 = this["stream"]
	r5 = this["options"]
	r3 = a0
	r0 = Scope[1][588]["default"]["writeToStream"](r3, r4, r5)
	r1 = this[<invalid-map:676f6c]
	r3 = "_writePacket :: writeToStream result %s"
	ACCU = r1(r3, r0)
	if (!r0)
		&& (a1)
		&& (!a1 === this["noop"])
	{
		r1 = this[<invalid-map:676f6c]
		r3 = "_writePacket :: handle events on `drain` once through callback."
		ACCU = r1(r3)
		r2 = this["stream"]
		r1 = r2["once"]
		r3 = "drain"
		ACCU = r1(r3, a1)
	}
	else
	{
		if (a1)
		{
			r1 = this[<invalid-map:676f6c]
			r3 = "_writePacket :: invoking cb"
			ACCU = r1(r3)
			ACCU = a1()
		}
	}
	return undefined
}
function func_unknown_401886(a0)
{
	r0 = this[<invalid-map:676f6c]
	r2 = "noop ::"
	ACCU = r0(r2, a0)
	return undefined
}
function func_unknown_400719(a0)
{
	r2 = this["options"]
	r2 = r2["protocolVersion"]
	if (r2 === 5)
	{
		r2 = a0["cmd"]
		if (r2 === "publish")
		{
			r0 = undefined
			if (a0["properties"])
			{
				r2 = a0["properties"]
				r0 = r2["topicAlias"]
			}
			r3 = a0["topic"]
			r2 = r3["toString"]
			r1 = r2()
			if (this["topicAliasSend"])
			{
				if (r0)
				{
					r2 = r1["length"]
					if (!r2 === 0)
					{
						r2 = this[<invalid-map:676f6c]
						r4 = "applyTopicAlias :: register topic: %s - alias: %d"
						r3 = this
						r5 = r1
						r6 = r0
						ACCU = r2(r4, r5, r6)
						r3 = this["topicAliasSend"]
						r2 = r3["put"]
						if (!r2(r1, r0))
						{
							r2 = this[<invalid-map:676f6c]
							r4 = "applyTopicAlias :: error out of range. topic: %s - alias: %d"
							r3 = this
							r5 = r1
							r6 = r0
							ACCU = r2(r4, r5, r6)
							r3 = "Sending Topic Alias out of range"
							ACCU = Error
							return new Error(r3)
						}
					}
				}
				else
				{
					r2 = r1["length"]
					if (!(r2 === 0))
					{
						r2 = this["options"]
						if (r2["autoAssignTopicAlias"])
						{
							r3 = this["topicAliasSend"]
							r2 = r3["getAliasByTopic"]
							r0 = r2(r1)
							if (r2(r1))
							{
								a0["topic"] = ""
								r4 = a0["properties"]
								r3 = { ...r4 }
								r3["topicAlias"] = r0
								a0["properties"] = r3
								r2 = this[<invalid-map:676f6c]
								r4 = "applyTopicAlias :: auto assign(use) topic: %s - alias: %d"
								r3 = this
								r5 = r1
								r6 = r0
								ACCU = r2(r4, r5, r6)
							}
							else
							{
								r3 = this["topicAliasSend"]
								r2 = r3["getLruAlias"]
								r0 = r2()
								r3 = this["topicAliasSend"]
								r2 = r3["put"]
								ACCU = r2(r1, r0)
								r4 = a0["properties"]
								r3 = { ...r4 }
								r3["topicAlias"] = r0
								a0["properties"] = r3
								r2 = this[<invalid-map:676f6c]
								r4 = "applyTopicAlias :: auto assign topic: %s - alias: %d"
								r3 = this
								r5 = r1
								r6 = r0
								ACCU = r2(r4, r5, r6)
							}
						}
						else
						{
							r2 = this["options"]
							if (r2["autoUseTopicAlias"])
							{
								r3 = this["topicAliasSend"]
								r2 = r3["getAliasByTopic"]
								r0 = r2(r1)
								if (r2(r1))
								{
									a0["topic"] = ""
									r4 = a0["properties"]
									r3 = { ...r4 }
									r3["topicAlias"] = r0
									a0["properties"] = r3
									r2 = this[<invalid-map:676f6c]
									r4 = "applyTopicAlias :: auto use topic: %s - alias: %d"
									r3 = this
									r5 = r1
									r6 = r0
									ACCU = r2(r4, r5, r6)
								}
							}
						}
					}
				}
			}
			else
			{
				if (r0)
				{
					r2 = this[<invalid-map:676f6c]
					r4 = "applyTopicAlias :: error out of range. topic: %s - alias: %d"
					r3 = this
					r5 = r1
					r6 = r0
					ACCU = r2(r4, r5, r6)
					r3 = "Sending Topic Alias out of range"
					ACCU = Error
					return new Error(r3)
				}
			}
		}
	}
	return undefined
}
