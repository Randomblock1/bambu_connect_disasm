function func_unknown_522465()
{
	r2 = Scope[1125]
	Scope[1126][2] = this
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r7 = r0
	r5 = r9
	if (!r8)
	{
		ACCU = r7
		r5 = new r5({"autoDestroy": <false})
	}
	ACCU = Scope[1126][2]
	Scope[1126][2] = r5
	r6 = "_flowing"
	ACCU = Scope[1][7](Scope[1126][2], r6, false)
	r6 = "_socket"
	ACCU = Scope[1][7](Scope[1126][2], r6)
	r6 = "_onData"
	ACCU = Scope[1][7](Scope[1126][2], r6, func_unknown_522552)
	r6 = "_onEnd"
	ACCU = Scope[1][7](Scope[1126][2], r6, func_unknown_522666)
	r6 = "_onClose"
	ACCU = Scope[1][7](Scope[1126][2], r6, func_unknown_522739)
	r6 = "_onError"
	ACCU = Scope[1][7](Scope[1126][2], r6, func_unknown_522805)
	ACCU = Scope[1126][2]["cork"]()
	return Scope[1126][2]
}
function func_unknown_522805(a0)
{
	r1 = "proxy stream died with error %s"
	ACCU = Scope[1125][8](r1, a0)
	ACCU = Scope[1126][2]["destroy"](a0)
	return undefined
}
function func_unknown_522739()
{
	r1 = "proxy stream closed"
	ACCU = Scope[1125][8](r1)
	ACCU = Scope[1126][2]["destroy"]()
	return undefined
}
function func_unknown_522666()
{
	r1 = "proxy stream received EOF"
	ACCU = Scope[1125][8](r1)
	ACCU = Scope[1126][2][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_522552(a0)
{
	ACCU = Scope[1125][7]["default"](Scope[1126][2]["_socket"])
	Scope[1126][2]["_flowing"] = Scope[1126][2][<invalid-map:68737570](a0)
	if (!Scope[1126][2]["_flowing"])
	{
		ACCU = Scope[1126][2]["_socket"]["pause"]()
	}
	return undefined
}
function func_unknown_522245(a0)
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
function func_unknown_521891()
{
	r0 = Scope[1125]
	Scope[1127][2] = func_unknown_521908
	return func_unknown_522075
}
function func_unknown_522075(a0)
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
		r1 = Scope[1127][2](a0)
		r2 = 0
		while (true)
		{
			if (!r2 < r1["length"]) break
			r3 = r1[r2]
			if (!!(r3 === "default")) continue
			r6 = r1[r2]
			r4 = r0
			r5 = a0
			ACCU = Scope[1125][2](r4, r5, r6)
			r2++
			r2 = r2
		}
	}
	ACCU = Scope[1125][3](r0, a0)
	return r0
}
function func_unknown_521908(a0)
{
	ACCU = Object[<invalid-map:4f746567]
	if (!Object[<invalid-map:4f746567])
	{
		ACCU = func_unknown_521957
	}
	Scope[1127][2] = ACCU
	return Scope[1127][2](a0)
}
function func_unknown_521957(a0)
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
function func_unknown_521840(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_521766(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_521674(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_521457(a0, a1, a2, a3)
{
	r1 = Scope[1125]
	Scope[1128][3] = a1
	Scope[1128][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[1128][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[1128][3], Scope[1128][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[1128][3], Scope[1128][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[1128][3], Scope[1128][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[1128][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_521618
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_521618()
{
	return Scope[1128][3][Scope[1128][2]]
}
function func_unknown_524465(a0, a1, a2, a3)
{
	Scope[1129][2] = null
	r2 = "SOCKS connection to %s:%d via %s"
	r3 = a0
	r4 = a1
	r5 = a2
	ACCU = Scope[1125][8](r2, r3, r4, r5)
	Scope[1129][2] = new Scope[1125][9](Scope[1125])
	r3 = a0
	r4 = a1
	r5 = a2
	r7 = a3
	r2 = Scope[1125][13](r3, r4, r5, Scope[1129][2], r7)
	r1 = r2[<invalid-map:63746163]
	ACCU = r1(func_unknown_524559)
	return Scope[1129][2]
}
function func_unknown_524559(a0)
{
	r1 = "SOCKS failed: %s"
	ACCU = Scope[1125][8](r1, a0)
	ACCU = Scope[1129][2]["destroy"](a0)
	return undefined
}
async function func_unknown_524001(a0, a1, a2, a3, a4)
{
	r9 = Scope[1125]
	r10 = <closure>
	r11 = this
	ACCU = null
	Scope[1130][2] = null
	r10 = <context>
	try
	{
		r0 = a0
		r1 = a1
		r2 = a2
		Scope[1130][2] = a3
		ACCU = a4
		if (a4 == undefined)
		{
			ACCU = {}
		}
		else
		{
			ACCU = a4
		}
		r3 = ACCU
		ACCU = r3["lookup"]
		if (!r3["lookup"] == undefined)
		{
			ACCU = Scope[1125][6]["promisify"](Scope[1125][5]["lookup"])
		}
		r5 = ACCU
		r11 = Scope[1125][12](r2)
		r13 = GetIterator(r11)
		r12 = r13["next"]
		r14 = false
		ACCU = null
		r17 = null
		r18 = <context>
		try
		{
			if (!false)
			r14 = true
			r19 = r12()
			ACCU = r19["done"]
				&& (!r19["done"])
			{
				r19 = r19["value"]
				r14 = false
				ACCU = r19
			}
			else
			{
				r6 = undefined
				if (!r14)
				r14 = true
				r19 = r12()
					&& (!r19["done"])
				{
					r19 = r19["value"]
					r14 = false
					ACCU = r19
				}
				else
				{
					r7 = undefined
					r16 = -1
					r15 = -1
				}
			}
		}
		catch
		{
			r16 = ACCU
			r15 = 0
			r17 = null
		}
		if (!r14)
		{
			r20 = <context>
			try
			{
				if (!r13["return"] == undefined)
				{
					r21 = r13["return"]
					ACCU = r21()
				}
				catch {}
			}
		}
		if (r15 === 0)
		{
			ACCU = r17
			throw r16
		}
		if (!r7)
		{
			r12 = "resolving %s locally"
			ACCU = Scope[1125][8](r12, r0)
			r14 = r6["type"]
			ACCU = r14 === 4
			r11 = r5
			r12 = r0
			if (r14 === 4)
			{
				ACCU = 4
			}
			else
			{
				ACCU = 0
			}
			{"family": <uninitialized_value}["family"] = ACCU
			r12 = r11(r12, {"family": <uninitialized_value})
			r11 = Scope[1125]
			r11 = await r12
			r12 = _GeneratorGetResumeMode(Scope[1125])
			if (!r12 === 0)
			{
				throw r11
			}
			r0 = r11["address"]
		}
		r12 = "establishing SOCKS%d connection to %s:%d via %s:%d"
		r13 = r6["type"]
		r16 = r6["host"]
		r17 = r6["port"]
		r14 = r0
		r15 = r1
		ACCU = Scope[1125][8](r12, r13, r14, r15, r16, r17)
		{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = r0
		{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r1
		{"command": "connect", "destination": <uninitialized_value, "proxy": <uninitialized_value, "timeout": <uninitialized_value}["destination"] = {"host": <uninitialized_value, "port": <uninitialized_value}
		{"command": "connect", "destination": <uninitialized_value, "proxy": <uninitialized_value, "timeout": <uninitialized_value}["proxy"] = { ...r6 }
		{"command": "connect", "destination": <uninitialized_value, "proxy": <uninitialized_value, "timeout": <uninitialized_value}["timeout"] = r3["timeout"]
		ACCU = Scope[1125][4]["SocksClient"]
		r8 = new Scope[1125][4]["SocksClient"]({"command": "connect", "destination": <uninitialized_value, "proxy": <uninitialized_value, "timeout": <uninitialized_value})
		r11 = r8["connect"]
		ACCU = r11()
		r11 = r8["on"]
		r13 = "established"
		ACCU = r11(r13, func_unknown_524369)
		r11 = r8["on"]
		r13 = "error"
		ACCU = r11(r13, func_unknown_524409)
		r12 = undefined
		r11 = Scope[1125]
		ACCU = r12
		return r12
	}
	catch {}
	r12 = ACCU
	r11 = Scope[1125]
	return r12
}
function func_unknown_524409(a0)
{
	r1 = "SOCKS failed: %s"
	ACCU = Scope[1125][8](r1, a0)
	r2 = Scope[1125][10](a0)
	ACCU = Scope[1130][2]["destroy"](r2)
	return undefined
}
function func_unknown_524369(a0)
{
	r0 = a0["socket"]
	return Scope[1130][2]["_start"](r0)
}
function func_unknown_523670(a0)
{
	ACCU = <undefined
	r0 = new <undefined(r0)
	if (r0["pathname"])
		|| (r0["hash"])
		|| (r0[<invalid-map:72616573])
	{
		r6 = "bad SOCKS URL"
		ACCU = Error
		r5 = new Error(r6)
		throw Scope[1125][10](r5)
	}
	r5 = r0["protocol"]
	r4 = Scope[1125][11](r5)
	r6 = GetIterator(r4)
	r5 = r6["next"]
	r7 = false
	ACCU = null
	r10 = null
	r11 = <context>
	try
	{
		if (!false)
		r7 = true
		r12 = r5()
		ACCU = r12["done"]
			&& (!r12["done"])
		{
			r12 = r12["value"]
			r7 = false
			ACCU = r12
		}
		else
		{
			r1 = undefined
			if (!r7)
			r7 = true
			r12 = r5()
				&& (!r12["done"])
			{
				r12 = r12["value"]
				r7 = false
				ACCU = r12
			}
			else
			{
				r2 = undefined
				r9 = -1
				r8 = -1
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
	if (!r1)
	{
		r6 = "bad SOCKS URL: invalid protocol"
		ACCU = Error
		r5 = new Error(r6)
		throw Scope[1125][10](r5)
	}
	r5 = r0["port"]
	r3 = <invalid-map:73726170(r5, 10)
	if (Number[<invalid-map:614e7369](r3))
	{
		r6 = "bad SOCKS URL: invalid port"
		ACCU = Error
		r5 = new Error(r6)
		throw Scope[1125][10](r5)
	}
	{"host": <uninitialized_value, "port": <uninitialized_value, "type": <uninitialized_value}["host"] = r0["hostname"]
	{"host": <uninitialized_value, "port": <uninitialized_value, "type": <uninitialized_value}["port"] = r3
	{"host": <uninitialized_value, "port": <uninitialized_value, "type": <uninitialized_value}["type"] = r1
	[0, 0][0] = {"host": <uninitialized_value, "port": <uninitialized_value, "type": <uninitialized_value}
	[0, 0][1] = r2
	return [0, 0]
}
function func_unknown_523509(a0)
{
	r0 = a0
	switch ()
	case a0 === "socks5h:":
	{
		return [5, <true]
	}
	case r0 === "socks4a:":
	{
		return [4, <true]
	}
	case r0 === "socks5:":
	{
		return [5, <false]
	}
	case r0 === "socks4:":
	{
		return [4, <false]
	}
	default:
	{}
	[0, <false][0] = undefined
	return [0, <false]
}
function func_unknown_523432(a0)
{
	r0 = <context>
	try
	{
		if (a0["code"] === undefined)
		{
			r2 = "SOCKS"
			a0["code"] = "SOCKS"
			ACCU = r2
		}
		return a0
	}
	catch {}
	ACCU = null
	return a0
}
function func_unknown_520831()
{
	if (!Scope[1][723])
	{
		Scope[1][723] = 1
		ACCU = func_unknown_520859(Scope[1][674])
	}
	return Scope[1][674]
}
function func_unknown_520859(a0)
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
			ACCU = func_unknown_520916
		}
		else
		{
			ACCU = func_unknown_521133
		}
	}
	Scope[1131][2] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__exportStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_521204
	}
	r0 = ACCU
	r5 = "__esModule"
	r4 = a0
	ACCU = Object["defineProperty"](r4, r5, {"value": <true})
	r3 = Scope[1][722]()
	ACCU = r0(r3, a0)
	return undefined
}
function func_unknown_521204(a0, a1)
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
			ACCU = Scope[1131][2](r8, r9, r10)
			ACCU = GeneratorStep(r6)
		}
	}
	return undefined
}
function func_unknown_521133(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_520916(a0, a1, a2, a3)
{
	r1 = Scope[1131]
	Scope[1132][3] = a1
	Scope[1132][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[1132][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[1132][3], Scope[1132][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[1132][3], Scope[1132][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[1132][3], Scope[1132][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[1132][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_521077
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_521077()
{
	return Scope[1132][3][Scope[1132][2]]
}
function func_unknown_506009()
{
	if (!Scope[1][721])
	{
		Scope[1][721] = 1
		ACCU = func_unknown_506037(Scope[1][675])
	}
	return Scope[1][675]
}
function func_unknown_506037(a0)
{
	r2 = Scope[1]
	Scope[1133][3] = null
	Scope[1133][4] = null
	Scope[1133][5] = null
	Scope[1133][6] = null
	Scope[1133][7] = null
	Scope[1133][8] = null
	Scope[1133][9] = null
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__awaiter"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_506073
	}
	Scope[1133][2] = ACCU
	r6 = "__esModule"
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"value": <true})
	r5 = undefined
	a0["SocksClient"] = undefined
	a0["SocksClientError"] = r5
	Scope[1133][3] = Scope[1][29]
	Scope[1133][4] = Scope[1][681]()
	Scope[1133][5] = Scope[1][684]()
	Scope[1133][6] = Scope[1][717]()
	Scope[1133][7] = Scope[1][720]()
	Scope[1133][8] = Scope[1][688]()
	r6 = "SocksClientError"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_506577
	r5 = a0
	ACCU = Object["defineProperty"](r5, r6, {"enumerable": <true, "get": <uninitialized_value})
	Scope[1133][9] = Scope[1][715]()
	r3 = Scope[1133]
	Scope[1134][2] = null
	r5 = <ClassBoilerplate
	ACCU = DefineClass(r5, func_unknown_506664, Scope[1][21]["EventEmitter"], func_unknown_506810, func_unknown_507194, func_unknown_507834, func_unknown_508374, func_unknown_508768, func_unknown_508833, func_unknown_509860, func_unknown_510041, func_unknown_510215, func_unknown_510434, func_unknown_510497, func_unknown_511292, func_unknown_511349, func_unknown_511409, func_unknown_511649, func_unknown_511876, func_unknown_512452, func_unknown_513150, func_unknown_513624, func_unknown_514149, func_unknown_514853, func_unknown_515284, func_unknown_515574, func_unknown_515733, func_unknown_515846, func_unknown_515958, func_unknown_516661, func_unknown_517444, func_unknown_519393, func_unknown_520746)
	Scope[1134][2] = func_unknown_506664
	a0["SocksClient"] = Scope[1133]
	return undefined
}
function func_unknown_520746()
{
	r2 = {}
	r3 = this["options"]
	return Object[<invalid-map:69737361](r2, r3)
}
function func_unknown_519393()
{
	r9 = this["receiveBuffer"]
	r8 = r9["peek"]
	r0 = r8(5)
	r8 = r0[0]
	if (!r8 === 5)
	r8 = r0[1]
		|| (!r8 === Scope[1133][5]["Socks5Response"]["Granted"])
	{
		r8 = this["closeSocket"]
		r10 = String(Scope[1133][5]["ERRORS"]["Socks5ProxyRejectedIncomingBoundConnection"])
		r10 = (r10 + " -")
		r10 = (r10 + String(Scope[1133][5]["Socks5Response"][r0[1]]))
		ACCU = r8(r10)
	}
	else
	{
		r1 = r0[3]
		r2 = undefined
		r3 = undefined
		if (r1 === Scope[1133][5]["Socks5HostType"]["IPv4"])
		{
			r8 = this["receiveBuffer"]
			r8 = r8["length"]
			if (r8 < Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv4"])
			{
				this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv4"]
				return undefined
			}
			r12 = this["receiveBuffer"]
			r11 = r12["get"]
			r11 = r11(Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv4"])
			r10 = r11[<invalid-map:63696c73]
			r10 = r10(4)
			r3 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r10)
			r10 = r3["readUInt32BE"]
			r10 = r10()
			{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = Scope[1133][6]["int32ToIpv4"](r10)
			r9 = r3["readUInt16BE"]
			{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r9()
			if ({"host": <uninitialized_value, "port": <uninitialized_value}["host"] === "0.0.0.0")
			{
				r9 = this["options"]
				r9 = r9["proxy"]
				ACCU = r9["ipaddress"]
				r9 = r9["ipaddress"]
				{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = ACCU
				ACCU = r9
			}
		}
		else
		{
			if (r1 === Scope[1133][5]["Socks5HostType"]["Hostname"])
			{
				r5 = r0[4]
				r6 = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseHostname"](r5)
				r8 = this["receiveBuffer"]
				r8 = r8["length"]
				if (r8 < r6)
				{
					this["nextRequiredPacketBufferSize"] = r6
					return undefined
				}
				r12 = this["receiveBuffer"]
				r11 = r12["get"]
				r11 = r11(r6)
				r10 = r11[<invalid-map:63696c73]
				r10 = r10(5)
				r3 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r10)
				r9 = r3["readString"]
				{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = r9(r5)
				r9 = r3["readUInt16BE"]
				{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r9()
				ACCU = {"host": <uninitialized_value, "port": <uninitialized_value}
			}
			else
			{
				if (r1 === Scope[1133][5]["Socks5HostType"]["IPv6"])
				{
					r8 = this["receiveBuffer"]
					r8 = r8["length"]
					if (r8 < Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv6"])
					{
						this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv6"]
						return undefined
					}
					r12 = this["receiveBuffer"]
					r11 = r12["get"]
					r11 = r11(Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv6"])
					r10 = r11[<invalid-map:63696c73]
					r10 = r10(4)
					r3 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r10)
					r14 = r3["readBuffer"]
					r14 = r14(16)
					r12 = Array["from"](r14)
					r10 = Scope[1133][9]["Address6"]["fromByteArray"](r12)
					r9 = r10["canonicalForm"]
					{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = r9()
					r9 = r3["readUInt16BE"]
					{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r9()
					ACCU = {"host": <uninitialized_value, "port": <uninitialized_value}
				}
			}
		}
		r8 = this["setState"]
		ACCU = r8(Scope[1133][5]["SocksClientState"]["Established"])
		r8 = this["removeInternalSocketHandlers"]
		ACCU = r8()
		r8 = this["emit"]
		r10 = "established"
		{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["remoteHost"] = r2
		{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["socket"] = this["socket"]
		ACCU = r8(r10, {"remoteHost": <uninitialized_value, "socket": <uninitialized_value})
	}
	return undefined
}
function func_unknown_517444()
{
	r9 = this["receiveBuffer"]
	r8 = r9["peek"]
	r0 = r8(5)
	r8 = r0[0]
	if (!r8 === 5)
	r8 = r0[1]
		|| (!r8 === Scope[1133][5]["Socks5Response"]["Granted"])
	{
		r8 = this["closeSocket"]
		r10 = String(Scope[1133][5]["ERRORS"]["InvalidSocks5FinalHandshakeRejected"])
		r10 = (r10 + " -")
		r10 = (r10 + String(Scope[1133][5]["Socks5Response"][r0[1]]))
		ACCU = r8(r10)
	}
	else
	{
		r1 = r0[3]
		r2 = undefined
		r3 = undefined
		if (r1 === Scope[1133][5]["Socks5HostType"]["IPv4"])
		{
			r8 = this["receiveBuffer"]
			r8 = r8["length"]
			if (r8 < Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv4"])
			{
				this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv4"]
				return undefined
			}
			r12 = this["receiveBuffer"]
			r11 = r12["get"]
			r11 = r11(Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv4"])
			r10 = r11[<invalid-map:63696c73]
			r10 = r10(4)
			r3 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r10)
			r10 = r3["readUInt32BE"]
			r10 = r10()
			{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = Scope[1133][6]["int32ToIpv4"](r10)
			r9 = r3["readUInt16BE"]
			{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r9()
			if ({"host": <uninitialized_value, "port": <uninitialized_value}["host"] === "0.0.0.0")
			{
				r9 = this["options"]
				r9 = r9["proxy"]
				ACCU = r9["ipaddress"]
				r9 = r9["ipaddress"]
				{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = ACCU
				ACCU = r9
			}
		}
		else
		{
			if (r1 === Scope[1133][5]["Socks5HostType"]["Hostname"])
			{
				r5 = r0[4]
				r6 = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseHostname"](r5)
				r8 = this["receiveBuffer"]
				r8 = r8["length"]
				if (r8 < r6)
				{
					this["nextRequiredPacketBufferSize"] = r6
					return undefined
				}
				r12 = this["receiveBuffer"]
				r11 = r12["get"]
				r11 = r11(r6)
				r10 = r11[<invalid-map:63696c73]
				r10 = r10(5)
				r3 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r10)
				r9 = r3["readString"]
				{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = r9(r5)
				r9 = r3["readUInt16BE"]
				{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r9()
				ACCU = {"host": <uninitialized_value, "port": <uninitialized_value}
			}
			else
			{
				if (r1 === Scope[1133][5]["Socks5HostType"]["IPv6"])
				{
					r8 = this["receiveBuffer"]
					r8 = r8["length"]
					if (r8 < Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv6"])
					{
						this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv6"]
						return undefined
					}
					r12 = this["receiveBuffer"]
					r11 = r12["get"]
					r11 = r11(Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseIPv6"])
					r10 = r11[<invalid-map:63696c73]
					r10 = r10(4)
					r3 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r10)
					r14 = r3["readBuffer"]
					r14 = r14(16)
					r12 = Array["from"](r14)
					r10 = Scope[1133][9]["Address6"]["fromByteArray"](r12)
					r9 = r10["canonicalForm"]
					{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = r9()
					r9 = r3["readUInt16BE"]
					{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r9()
					ACCU = {"host": <uninitialized_value, "port": <uninitialized_value}
				}
			}
		}
		r8 = this["setState"]
		ACCU = r8(Scope[1133][5]["SocksClientState"]["ReceivedFinalResponse"])
		r9 = this["options"]
		r8 = Scope[1133][5]["SocksCommand"][r9["command"]]
		if (r8 === Scope[1133][5]["SocksCommand"]["connect"])
		{
			r8 = this["setState"]
			ACCU = r8(Scope[1133][5]["SocksClientState"]["Established"])
			r8 = this["removeInternalSocketHandlers"]
			ACCU = r8()
			r8 = this["emit"]
			r10 = "established"
			{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["remoteHost"] = r2
			{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["socket"] = this["socket"]
			ACCU = r8(r10, {"remoteHost": <uninitialized_value, "socket": <uninitialized_value})
		}
		else
		{
			r9 = this["options"]
			r8 = Scope[1133][5]["SocksCommand"][r9["command"]]
			if (r8 === Scope[1133][5]["SocksCommand"]["bind"])
			{
				r8 = this["setState"]
				ACCU = r8(Scope[1133][5]["SocksClientState"]["BoundWaitingForConnection"])
				this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseHeader"]
				r8 = this["emit"]
				r10 = "bound"
				{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["remoteHost"] = r2
				{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["socket"] = this["socket"]
				ACCU = r8(r10, {"remoteHost": <uninitialized_value, "socket": <uninitialized_value})
			}
			else
			{
				r9 = this["options"]
				r8 = Scope[1133][5]["SocksCommand"][r9["command"]]
				if (r8 === Scope[1133][5]["SocksCommand"]["associate"])
				{
					r8 = this["setState"]
					ACCU = r8(Scope[1133][5]["SocksClientState"]["Established"])
					r8 = this["removeInternalSocketHandlers"]
					ACCU = r8()
					r8 = this["emit"]
					r10 = "established"
					{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["remoteHost"] = r2
					{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["socket"] = this["socket"]
					ACCU = r8(r10, {"remoteHost": <uninitialized_value, "socket": <uninitialized_value})
				}
			}
		}
	}
	return undefined
}
function func_unknown_516661()
{
	r0 = new Scope[1133][4]["SmartBuffer"](r0)
	r1 = r0["writeUInt8"]
	ACCU = r1(5)
	r1 = r0["writeUInt8"]
	r4 = this["options"]
	ACCU = r1(Scope[1133][5]["SocksCommand"][r4["command"]])
	r1 = r0["writeUInt8"]
	ACCU = r1(0)
	r3 = this["options"]
	r3 = r3["destination"]
	r3 = r3["host"]
	if (Scope[1133][3]["isIPv4"](r3))
	{
		r1 = r0["writeUInt8"]
		ACCU = r1(Scope[1133][5]["Socks5HostType"]["IPv4"])
		r1 = r0["writeBuffer"]
		r4 = this["options"]
		r4 = r4["destination"]
		r4 = r4["host"]
		r3 = Scope[1133][6]["ipToBuffer"](r4)
		ACCU = r1(r3)
	}
	else
	{
		r3 = this["options"]
		r3 = r3["destination"]
		r3 = r3["host"]
		if (Scope[1133][3]["isIPv6"](r3))
		{
			r1 = r0["writeUInt8"]
			ACCU = r1(Scope[1133][5]["Socks5HostType"]["IPv6"])
			r1 = r0["writeBuffer"]
			r4 = this["options"]
			r4 = r4["destination"]
			r4 = r4["host"]
			r3 = Scope[1133][6]["ipToBuffer"](r4)
			ACCU = r1(r3)
		}
		else
		{
			r1 = r0["writeUInt8"]
			ACCU = r1(Scope[1133][5]["Socks5HostType"]["Hostname"])
			r1 = r0["writeUInt8"]
			r3 = this["options"]
			r3 = r3["destination"]
			r3 = r3["host"]
			r3 = r3["length"]
			ACCU = r1(r3)
			r1 = r0["writeString"]
			r3 = this["options"]
			r3 = r3["destination"]
			r3 = r3["host"]
			ACCU = r1(r3)
		}
	}
	r1 = r0["writeUInt16BE"]
	r3 = this["options"]
	r3 = r3["destination"]
	r3 = r3["port"]
	ACCU = r1(r3)
	this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5ResponseHeader"]
	r2 = this["socket"]
	r1 = r2[<undefined]
	r3 = r0["toBuffer"]
	r3 = r3()
	ACCU = r1(r3)
	r1 = this["setState"]
	ACCU = r1(Scope[1133][5]["SocksClientState"]["SentFinalHandshake"])
	return undefined
}
function func_unknown_515958()
{
	r2 = undefined
	r3 = undefined
	r1 = this
	return Scope[1133][2](r1, r2, r3, func_unknown_515998)
}
function* func_unknown_515998()
{
	r3 = this
	r0 = _CreateJSGeneratorObject(<closure>, r3)
	r2 = _CreateJSGeneratorObject(<closure>, r3)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r2
	}
	case (1):
	{
		return r2
	}
	case (0):
	{}
	r2 = this["setState"]
	ACCU = r2(Scope[1133][5]["SocksClientState"]["ReceivedAuthenticationResponse"])
	r1 = false
	r2 = this["socks5ChosenAuthType"]
	if (r2 === Scope[1133][5]["Socks5Auth"]["NoAuth"])
	{
		r2 = this["handleSocks5AuthenticationNoAuthHandshakeResponse"]
		r5 = this["receiveBuffer"]
		r4 = r5["get"]
		r4 = r4(2)
		r2 = r2(r4)
		r2 = _CreateIterResultObject(r2, false)
		switch (_GeneratorGetResumeMode(r0))
		default:
		{
			throw r2
		}
		case (1):
		{
			return r2
		}
		case (0):
		{}
		r1 = r2
		ACCU = r1
	}
	else
	{
		r2 = this["socks5ChosenAuthType"]
		if (r2 === Scope[1133][5]["Socks5Auth"]["UserPass"])
		{
			r2 = this["handleSocks5AuthenticationUserPassHandshakeResponse"]
			r5 = this["receiveBuffer"]
			r4 = r5["get"]
			r4 = r4(2)
			r2 = r2(r4)
			r2 = _CreateIterResultObject(r2, false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r2
			}
			case (1):
			{
				return r2
			}
			case (0):
			{}
			r1 = r2
			ACCU = r1
		}
		else
		{
			r2 = this["socks5ChosenAuthType"]
			r3 = this["options"]
			r3 = r3["proxy"]
			if (r2 === r3["custom_auth_method"])
			{
				r2 = this["handleSocks5CustomAuthHandshakeResponse"]
				r5 = this["receiveBuffer"]
				r4 = r5["get"]
				r6 = this["options"]
				r6 = r6["proxy"]
				r6 = r6["custom_auth_response_size"]
				r4 = r4(r6)
				r2 = r2(r4)
				r2 = _CreateIterResultObject(r2, false)
				switch (_GeneratorGetResumeMode(r0))
				default:
				{
					throw r2
				}
				case (1):
				{
					return r2
				}
				case (0):
				{}
				r1 = r2
				ACCU = r1
			}
		}
	}
	if (r1)
	{
		r2 = this["sendSocks5CommandRequest"]
		ACCU = r2()
	}
	else
	{
		r2 = this["closeSocket"]
		ACCU = r2(Scope[1133][5]["ERRORS"]["Socks5AuthenticationFailed"])
	}
	return undefined
}
function func_unknown_515846(a0)
{
	r0 = Scope[1134]
	Scope[1135][2] = a0
	r3 = undefined
	r4 = undefined
	r2 = this
	return Scope[1133][2](r2, r3, r4, func_unknown_515887)
}
function* func_unknown_515887()
{
	r2 = this
	r0 = _CreateJSGeneratorObject(<closure>, r2)
	r1 = _CreateJSGeneratorObject(<closure>, r2)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r1
	}
	case (1):
	{
		return r1
	}
	case (0):
	{}
	return Scope[1135][2][1] === 0
}
function func_unknown_515733(a0)
{
	r0 = Scope[1134]
	Scope[1136][2] = a0
	r3 = undefined
	r4 = undefined
	r2 = this
	return Scope[1133][2](r2, r3, r4, func_unknown_515774)
}
function* func_unknown_515774()
{
	r2 = this
	r0 = _CreateJSGeneratorObject(<closure>, r2)
	r1 = _CreateJSGeneratorObject(<closure>, r2)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r1
	}
	case (1):
	{
		return r1
	}
	case (0):
	{}
	return Scope[1136][2][1] === 0
}
function func_unknown_515574(a0)
{
	r0 = Scope[1134]
	Scope[1137][2] = a0
	r3 = undefined
	r4 = undefined
	r2 = this
	return Scope[1133][2](r2, r3, r4, func_unknown_515615)
}
function* func_unknown_515615()
{
	r2 = this
	r0 = _CreateJSGeneratorObject(<closure>, r2)
	r1 = _CreateJSGeneratorObject(<closure>, r2)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r1
	}
	case (1):
	{
		return r1
	}
	case (0):
	{}
	r2 = this["options"]
	r2 = r2["proxy"]
	r1 = r2["custom_auth_response_handler"]
	r1 = r1(Scope[1137][2])
	r1 = _CreateIterResultObject(r1, false)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r1
	}
	case (1):
	{
		return r1
	}
	case (0):
	{}
	return r1
}
function func_unknown_515284()
{
	r2 = undefined
	r3 = undefined
	r1 = this
	return Scope[1133][2](r1, r2, r3, func_unknown_515324)
}
function* func_unknown_515324()
{
	r2 = this
	r0 = _CreateJSGeneratorObject(<closure>, r2)
	r1 = _CreateJSGeneratorObject(<closure>, r2)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r1
	}
	case (1):
	{
		return r1
	}
	case (0):
	{}
	r2 = this["options"]
	r2 = r2["proxy"]
	this["nextRequiredPacketBufferSize"] = r2["custom_auth_response_size"]
	r2 = this["socket"]
	r1 = r2[<undefined]
	r4 = this["options"]
	r4 = r4["proxy"]
	r3 = r4["custom_auth_request_handler"]
	r3 = r3()
	r3 = _CreateIterResultObject(r3, false)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r3
	}
	case (1):
	{
		return r3
	}
	case (0):
	{}
	ACCU = r1(r3)
	r1 = this["setState"]
	ACCU = r1(Scope[1133][5]["SocksClientState"]["SentAuthentication"])
	return undefined
}
function func_unknown_514853()
{
	r3 = this["options"]
	r3 = r3["proxy"]
	ACCU = r3["userId"]
	if (!r3["userId"])
	{
		ACCU = ""
	}
	r0 = ACCU
	r3 = this["options"]
	r3 = r3["proxy"]
	ACCU = r3["password"]
	if (!r3["password"])
	{
		ACCU = ""
	}
	r1 = ACCU
	r2 = new Scope[1133][4]["SmartBuffer"](r0)
	r3 = r2["writeUInt8"]
	ACCU = r3(1)
	r3 = r2["writeUInt8"]
	r5 = Buffer["byteLength"](r0)
	ACCU = r3(r5)
	r3 = r2["writeString"]
	ACCU = r3(r0)
	r3 = r2["writeUInt8"]
	r5 = Buffer["byteLength"](r1)
	ACCU = r3(r5)
	r3 = r2["writeString"]
	ACCU = r3(r1)
	this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5UserPassAuthenticationResponse"]
	r4 = this["socket"]
	r3 = r4[<undefined]
	r5 = r2["toBuffer"]
	r5 = r5()
	ACCU = r3(r5)
	r3 = this["setState"]
	ACCU = r3(Scope[1133][5]["SocksClientState"]["SentAuthentication"])
	return undefined
}
