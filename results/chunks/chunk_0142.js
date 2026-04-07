function func_unknown_531807(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[1108][2] = null
	Scope[1108][3] = null
	Scope[1108][4] = null
	Scope[1108][2] = a0
	Scope[1108][3] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a2
	}
	Scope[1108][4] = ACCU
	ACCU = Promise
	return new Promise(func_unknown_531837)
}
function func_unknown_531837(a0, a1)
{
	r0 = Scope[1108]
	Scope[1109][3] = a0
	Scope[1109][2] = a1
	Scope[1109][4] = null
	Scope[1109][5] = null
	Scope[1109][6] = func_unknown_532017
	Scope[1109][4] = Scope[1][744](Scope[1108][2], Scope[1108][3])
	{"connect": <uninitialized_value, "end": <uninitialized_value, "error": <uninitialized_value}["connect"] = func_unknown_531872
	{"connect": <uninitialized_value, "end": <uninitialized_value, "error": <uninitialized_value}["end"] = func_unknown_531890
	{"connect": <uninitialized_value, "end": <uninitialized_value, "error": <uninitialized_value}["error"] = func_unknown_531911
	Scope[1109][5] = {"connect": <uninitialized_value, "end": <uninitialized_value, "error": <uninitialized_value}
	if (Scope[1108][4] === false)
	{
		Scope[1109][5][<undefined] = func_unknown_531951
		ACCU = func_unknown_531951
	}
	r2 = Object["keys"](Scope[1109][5])
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_532086)
	return undefined
}
function func_unknown_532086(a0)
{
	ACCU = Scope[1109][4]["on"](a0, Scope[1109][5][a0])
	return undefined
}
function func_unknown_531951()
{
	r3 = "Couldn't connect to server"
	ACCU = Error
	r2 = new Error(r3)
	ACCU = Scope[1109][5]["error"](r2)
	return undefined
}
function func_unknown_531911(a0)
{
	ACCU = Scope[1109][6]()
	ACCU = Scope[1109][4]["end"]()
	ACCU = Scope[1109][2](a0)
	return undefined
}
function func_unknown_531890()
{
	ACCU = Scope[1109][6]()
	ACCU = Scope[1109][3](Scope[1109][4])
	return undefined
}
function func_unknown_531872(a0)
{
	ACCU = Scope[1109][6]()
	ACCU = Scope[1109][3](Scope[1109][4])
	return undefined
}
function func_unknown_532017()
{
	r1 = Object["keys"](Scope[1109][5])
	r0 = r1[<invalid-map:45726f66]
	ACCU = r0(func_unknown_532043)
	return undefined
}
function func_unknown_532043(a0)
{
	ACCU = Scope[1109][4]["off"](a0, Scope[1109][5][a0])
	return undefined
}
function func_unknown_529457(a0, a1)
{
	r7 = Scope[1]
	Scope[1110][2] = a1
	r9 = "connecting to an MQTT broker..."
	ACCU = Scope[1][741](r9)
	if (typeof(a0) == "object")
	{
		if (!(Scope[1110][2]))
		{
			Scope[1110][2] = a0
			a0 = ""
		}
	}
	if (!Scope[1110][2])
	{
	}
	Scope[1110][2] = {}
	if (a0)
	{
		if (typeof(a0) == "string")
		{
			r5 = Scope[1][738]["default"][<invalid-map:73726170](a0, true)
			r6 = {}
			if (!(r5["port"] == null))
			{
				r10 = r5["port"]
				r9 = Number(r10)
				r6["port"] = Number(r10)
				ACCU = r9
			}
			r6["host"] = r5["hostname"]
			r6["query"] = r5["query"]
			r6["auth"] = r5["auth"]
			r6["protocol"] = r5["protocol"]
			r6["path"] = r5["path"]
			r8 = { ...r6 }
			r9 = r8
			ACCU = _CopyDataProperties(r9, Scope[1110][2])
			Scope[1110][2] = r9
			if (!Scope[1110][2]["protocol"])
			{
				r9 = "Missing protocol"
				ACCU = Error
				throw new Error(r9)
			}
			r11 = /:$/
			r12 = ""
			Scope[1110][2]["protocol"] = Scope[1110][2]["protocol"][<invalid-map:6c706572](r11, r12)
		}
	}
	ACCU = Scope[1110][2]["unixSocket"]
	if (!Scope[1110][2]["unixSocket"])
	{
		ACCU = Scope[1110][2]["protocol"] == null
		if (Scope[1110][2]["protocol"] == null)
		{
			ACCU = undefined
		}
		else
		{
			r11 = "+unix"
			ACCU = Scope[1110][2]["protocol"][<invalid-map:6c636e69](r11)
		}
	}
	Scope[1110][2]["unixSocket"] = ACCU
	if (Scope[1110][2]["unixSocket"])
	{
		r11 = "+unix"
		r12 = ""
		r9 = Scope[1110][2]["protocol"][<invalid-map:6c706572](r11, r12)
		Scope[1110][2]["protocol"] = Scope[1110][2]["protocol"][<invalid-map:6c706572](r11, r12)
		ACCU = r9
	}
	else
	{
		ACCU = !(Scope[1110][2]["protocol"] == null)
		if (!(Scope[1110][2]["protocol"] == null))
		{
			r10 = "ws"
			ACCU = Scope[1110][2]["protocol"][<invalid-map:72617473](r10)
		}
		if (!(ACCU))
		{
			ACCU = !(Scope[1110][2]["protocol"] == null)
			if (!(Scope[1110][2]["protocol"] == null))
			{
				r10 = "wx"
				ACCU = Scope[1110][2]["protocol"][<invalid-map:72617473](r10)
			}
			if (!(ACCU))
			{
				delete Scope[1110][2]["path"]
			}
		}
	}
	ACCU = Scope[1][743](Scope[1110][2])
	if (Scope[1110][2]["query"])
	{
		if (typeof(Scope[1110][2]["query"]["clientId"]) == "string")
		{
			Scope[1110][2]["clientId"] = Scope[1110][2]["query"]["clientId"]
			ACCU = Scope[1110][2]["query"]["clientId"]
		}
	}
	if (Scope[1][740]["default"])
		|| (Scope[1110][2]["unixSocket"])
	{
		r9 = undefined
		Scope[1110][2]["socksProxy"] = undefined
		ACCU = r9
	}
	else
	{
		if (Scope[1110][2]["socksProxy"] === undefined)
		{
			r8 = typeof(process)
			if (r8 < "u")
			{
				Scope[1110][2]["socksProxy"] = process["env"]["MQTTJS_SOCKS_PROXY"]
				ACCU = process["env"]["MQTTJS_SOCKS_PROXY"]
			}
		}
	}
	if (Scope[1110][2]["cert"])
	{
		if (Scope[1110][2]["key"])
		{
			if (Scope[1110][2]["protocol"])
			{
				r8 = ["mqtts", "wss", "wxs", "alis"][<invalid-map:65646e69](Scope[1110][2]["protocol"])
				if (r8 === -1)
				{
					switch ()
					case Scope[1110][2]["protocol"] === "mqtt":
					{
						Scope[1110][2]["protocol"] = "mqtts"
						break
					}
					case Scope[1110][2]["protocol"] === "ws":
					{
						Scope[1110][2]["protocol"] = "wss"
						break
					}
					case Scope[1110][2]["protocol"] === "wx":
					{
						Scope[1110][2]["protocol"] = "wxs"
						break
					}
					case Scope[1110][2]["protocol"] === "ali":
					{
						Scope[1110][2]["protocol"] = "alis"
						break
					}
					default:
					{
						r9 = "Unknown protocol for secure connection: \""
						r9 = (r9 + String(Scope[1110][2]["protocol"]))
						r9 = (r9 + "\"!")
						ACCU = Error
						throw new Error(r9)
					}
				}
			}
			else
			{
				r9 = "Missing secure protocol key"
				ACCU = Error
				throw new Error(r9)
			}
		}
	}
	if (!Scope[1][742])
	{
		Scope[1][742] = {}
		if (!Scope[1][740]["default"])
			&& (!Scope[1110][2]["forceNativeWebSocket"])
		{
			r9 = Scope[1][671]()
			Scope[1][742]["ws"] = r9["streamBuilder"]
			r9 = Scope[1][671]()
			Scope[1][742]["wss"] = r9["streamBuilder"]
			r9 = Scope[1][728]()
			Scope[1][742]["mqtt"] = r9["default"]
			r9 = Scope[1][728]()
			Scope[1][742]["tcp"] = r9["default"]
			r9 = Scope[1][731]()
			Scope[1][742]["ssl"] = r9["default"]
			Scope[1][742]["tls"] = Scope[1][742]["ssl"]
			r9 = Scope[1][731]()
			ACCU = r9["default"]
			r9 = r9["default"]
			Scope[1][742]["mqtts"] = ACCU
			ACCU = r9
		}
		else
		{
			r9 = Scope[1][671]()
			Scope[1][742]["ws"] = r9["browserStreamBuilder"]
			r9 = Scope[1][671]()
			Scope[1][742]["wss"] = r9["browserStreamBuilder"]
			r9 = Scope[1][734]()
			Scope[1][742]["wx"] = r9["default"]
			r9 = Scope[1][734]()
			Scope[1][742]["wxs"] = r9["default"]
			r9 = Scope[1][737]()
			Scope[1][742]["ali"] = r9["default"]
			r9 = Scope[1][737]()
			ACCU = r9["default"]
			r9 = r9["default"]
			Scope[1][742]["alis"] = ACCU
			ACCU = r9
		}
	}
	if (!Scope[1][742][Scope[1110][2]["protocol"]])
	{
		r8 = Scope[1110]
		Scope[1111][2] = null
		r9 = ["mqtts", "wss"][<invalid-map:65646e69](Scope[1110][2]["protocol"])
		Scope[1111][2] = !(r9 === -1)
		r10 = ["mqtt", "mqtts", "ws", "wss", "wx", "wxs", "ali", "alis"][<invalid-map:746c6966](func_unknown_531156)
		Scope[1110][2]["protocol"] = r10[0]
		ACCU = Scope[1110]
	}
	if (Scope[1110][2]["clean"] === false)
	{
		if (!Scope[1110][2]["clientId"])
		{
			r9 = "Missing clientId for unclean clients"
			ACCU = Error
			throw new Error(r9)
		}
	}
	if (Scope[1110][2]["protocol"])
	{
		Scope[1110][2]["defaultProtocol"] = Scope[1110][2]["protocol"]
		ACCU = Scope[1110][2]["protocol"]
	}
	ACCU = Scope[1][739]["default"]
	r4 = new Scope[1][739]["default"](func_unknown_531344, Scope[1110][2])
	r8 = r4["on"]
	r10 = "error"
	ACCU = r8(r10, func_unknown_531786)
	return r4
}
function func_unknown_531786()
{
	return undefined
}
function func_unknown_531156(a0, a1)
{
	if (Scope[1111][2])
	r0 = (a1 % 2)
	ACCU = r0 === 0
		&& (r0 === 0)
	{
		ACCU = false
	}
	else
	{
		ACCU = typeof(Scope[1][742][a0]) == "function"
	}
	return ACCU
}
function func_unknown_531344(a0)
{
	if (Scope[1110][2]["servers"])
	{
		ACCU = !(a0["_reconnectCount"])
		if (!!(a0["_reconnectCount"]))
		{
			r0 = a0["_reconnectCount"]
			ACCU = r0 === Scope[1110][2]["servers"]["length"]
		}
		if (ACCU)
		{
			a0["_reconnectCount"] = 0
			ACCU = 0
		}
		Scope[1110][2]["host"] = Scope[1110][2]["servers"][a0["_reconnectCount"]]["host"]
		Scope[1110][2]["port"] = Scope[1110][2]["servers"][a0["_reconnectCount"]]["port"]
		ACCU = Scope[1110][2]["servers"][a0["_reconnectCount"]]["protocol"]
		if (Scope[1110][2]["servers"][a0["_reconnectCount"]]["protocol"])
		{
			ACCU = Scope[1110][2]["servers"][a0["_reconnectCount"]]["protocol"]
		}
		else
		{
			ACCU = Scope[1110][2]["defaultProtocol"]
		}
		Scope[1110][2]["protocol"] = ACCU
		Scope[1110][2]["hostname"] = Scope[1110][2]["host"]
		r1 = Number(a0["_reconnectCount"])
		Number(a0["_reconnectCount"])++
		r2 = Number(a0["_reconnectCount"])
		a0["_reconnectCount"] = Number(a0["_reconnectCount"])
		ACCU = r1
	}
	r1 = "calling streambuilder for"
	ACCU = Scope[1][741](r1, Scope[1110][2]["protocol"])
	return Scope[1][742][Scope[1110][2]["protocol"]](a0, Scope[1110][2])
}
function func_unknown_529327(a0)
{
	r0 = undefined
	if (a0["auth"])
	{
		r4 = a0["auth"]
		r3 = r4[<invalid-map:6374616d]
		r5 = /^(.+):(.+)$/
		r0 = r3(r5)
		if (r3(r5))
		{
			r5 = GetIterator(r0)
			r4 = r5["next"]
			r6 = false
			ACCU = null
			r9 = null
			r3 = r0
			r10 = <context>
			try
			{
				ACCU = false
				if (!false)
				{
					r6 = true
					r11 = r4()
					if (!r11["done"])
					{
						if (!false)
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
								r2 = undefined
								r8 = -1
								r7 = -1
							}
						}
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
			a0["username"] = r1
			a0["password"] = r2
		}
		else
		{
			a0["username"] = a0["auth"]
		}
	}
	return undefined
}
function func_unknown_527552()
{
	r1 = Scope[1]
	Scope[1112][2] = null
	Scope[1112][3] = null
	Scope[1112][4] = null
	Scope[1112][5] = null
	Scope[1112][6] = null
	Scope[1112][7] = null
	Scope[1112][8] = null
	Scope[1112][9] = func_unknown_527674
	Scope[1112][10] = func_unknown_527859
	Scope[1112][11] = func_unknown_527961
	Scope[1112][12] = func_unknown_528209
	if (Scope[1][736])
	{
		return Scope[1][735]
	}
	Scope[1][736] = 1
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][735], r5, {"value": <true})
	Scope[1112][2] = Scope[1][26]
	Scope[1112][3] = Scope[1][425]
	Scope[1112][4] = Scope[1][669]()
	Scope[1112][5] = undefined
	Scope[1112][6] = undefined
	Scope[1112][7] = undefined
	Scope[1112][8] = false
	Scope[1][735]["default"] = func_unknown_528652
	return Scope[1][735]
}
function func_unknown_528652(a0, a1)
{
	ACCU = a1["hostname"]
	r2 = a1
	if (!a1["hostname"])
	{
		ACCU = a1["host"]
	}
	r2["hostname"] = ACCU
	if (!a1["hostname"])
	{
		r3 = "Could not determine host. Specify host manually."
		ACCU = Error
		throw new Error(r3)
	}
	r2 = a1["protocolId"]
	if (r2 === "MQIsdp")
	r2 = a1["protocolVersion"]
	ACCU = r2 === 3
		&& (r2 === 3)
	{
		ACCU = "mqttv3.1"
	}
	else
	{
		ACCU = "mqtt"
	}
	r0 = ACCU
	ACCU = Scope[1112][10](a1)
	r1 = Scope[1112][11](a1, a0)
	r2 = a1["my"]
	ACCU = Scope[1112][5]
	Scope[1112][5] = r2
	{"url": <uninitialized_value, "protocols": <uninitialized_value}["url"] = r1
	{"url": <uninitialized_value, "protocols": <uninitialized_value}["protocols"] = r0
	ACCU = Scope[1112][5]["connectSocket"]({"url": <uninitialized_value, "protocols": <uninitialized_value})
	r2 = Scope[1112][9]()
	ACCU = Scope[1112][6]
	Scope[1112][6] = r2
	ACCU = Scope[1112][4]["BufferedDuplex"]
	r3 = a1
	r2 = new Scope[1112][4]["BufferedDuplex"](r3, Scope[1112][6], Scope[1112][5])
	ACCU = Scope[1112][7]
	Scope[1112][7] = r2
	ACCU = Scope[1112][12]()
	return Scope[1112][7]
}
function func_unknown_528209()
{
	if (!Scope[1112][8])
	{
		Scope[1112][8] = true
		ACCU = Scope[1112][5]["onSocketOpen"](func_unknown_528236)
		ACCU = Scope[1112][5]["onSocketMessage"](func_unknown_528277)
		ACCU = Scope[1112][5]["onSocketClose"](func_unknown_528581)
		ACCU = Scope[1112][5]["onSocketError"](func_unknown_528624)
	}
	return undefined
}
function func_unknown_528624(a0)
{
	ACCU = Scope[1112][7]["destroy"](a0)
	return undefined
}
function func_unknown_528581()
{
	ACCU = Scope[1112][7]["end"]()
	ACCU = Scope[1112][7]["destroy"]()
	return undefined
}
function func_unknown_528277(a0)
{
	if (typeof(a0["data"]) == "string")
	{
		r3 = a0["data"]
		r4 = "base64"
		r0 = Scope[1112][2]["Buffer"]["from"](r3, r4)
		ACCU = Scope[1112][6][<invalid-map:68737570](r0)
	}
	else
	{
		r1 = Scope[1112]
		Scope[1113][2] = null
		Scope[1113][2] = new <undefined(r0)
		r4 = <invalid-map:64616f6c
		ACCU = Scope[1113][2][<undefined](r4, func_unknown_528412)
		r4 = a0["data"]
		ACCU = Scope[1113][2]["readAsArrayBuffer"](r4)
		ACCU = Scope[1112]
	}
	return undefined
}
function func_unknown_528412()
{
	if (Scope[1113][2]["result"] instanceof ArrayBuffer)
	{
		r2 = Scope[1112][2]["Buffer"]["from"](Scope[1113][2]["result"])
		ACCU = Scope[1112][6][<invalid-map:68737570](r2)
		return undefined
	}
	r5 = "utf-8"
	r2 = Scope[1112][2]["Buffer"]["from"](Scope[1113][2]["result"], r5)
	ACCU = Scope[1112][6][<invalid-map:68737570](r2)
	return undefined
}
function func_unknown_528236()
{
	ACCU = Scope[1112][7]["socketReady"]()
	return undefined
}
function func_unknown_527961(a0, a1)
{
	r2 = a0["protocol"]
	ACCU = r2 === "alis"
	if (r2 === "alis")
	{
		ACCU = "wss"
	}
	else
	{
		ACCU = "ws"
	}
	r0 = ACCU
	r2 = String(ACCU)
	r2 = (r2 + "://")
	r2 = (r2 + String(a0["hostname"]))
	r1 = (r2 + String(a0["path"]))
	if (a0["port"])
	{
		r2 = a0["port"]
		if (!(r2 === 80))
		{
			r2 = a0["port"]
			if (!(r2 === 443))
			{
				r2 = String(r0)
				r2 = (r2 + "://")
				r2 = (r2 + String(a0["hostname"]))
				r2 = (r2 + ":")
				r2 = (r2 + String(a0["port"]))
				r1 = (r2 + String(a0["path"]))
			}
		}
	}
	if (typeof(a0["transformWsUrl"]) == "function")
	{
		r2 = a0["transformWsUrl"]
		r3 = a0
		r4 = r1
		r5 = r3
		r6 = a1
		r1 = r2(r4, r5, r6)
	}
	return r1
}
function func_unknown_527859(a0)
{
	if (!a0["hostname"])
	{
		r1 = "localhost"
		a0["hostname"] = "localhost"
		ACCU = r1
	}
	if (!a0["path"])
	{
		r1 = "/"
		a0["path"] = "/"
		ACCU = r1
	}
	if (!a0["wsOptions"])
	{
		r1 = {}
		a0["wsOptions"] = {}
		ACCU = r1
	}
	return undefined
}
function func_unknown_527674()
{
	r0 = new Scope[1112][3]["Transform"](r0)
	r0["_write"] = func_unknown_527717
	r0["_flush"] = func_unknown_527810
	return r0
}
function func_unknown_527810(a0)
{
	r0 = Scope[1112]
	Scope[1114][2] = a0
	{"success": <uninitialized_value}["success"] = func_unknown_527836
	ACCU = Scope[1112][5]["closeSocket"]({"success": <uninitialized_value})
	return undefined
}
function func_unknown_527836()
{
	ACCU = Scope[1114][2]()
	return undefined
}
function func_unknown_527717(a0, a1, a2)
{
	r0 = Scope[1112]
	Scope[1115][2] = a2
	{"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value}["data"] = a0["buffer"]
	{"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value}["success"] = func_unknown_527769
	{"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value}["fail"] = func_unknown_527781
	ACCU = Scope[1112][5]["sendSocketMessage"]({"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value})
	return undefined
}
function func_unknown_527781()
{
	r1 = new Error(Scope[1115][2])
	ACCU = Scope[1115][2](r1)
	return undefined
}
function func_unknown_527769()
{
	ACCU = Scope[1115][2]()
	return undefined
}
function func_unknown_526142()
{
	r1 = Scope[1]
	Scope[1116][2] = null
	Scope[1116][3] = null
	Scope[1116][4] = null
	Scope[1116][5] = null
	Scope[1116][6] = null
	Scope[1116][7] = null
	Scope[1116][8] = func_unknown_526259
	Scope[1116][9] = func_unknown_526429
	Scope[1116][10] = func_unknown_526531
	Scope[1116][11] = func_unknown_526778
	if (Scope[1][733])
	{
		return Scope[1][732]
	}
	Scope[1][733] = 1
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][732], r5, {"value": <true})
	Scope[1116][2] = Scope[1][26]
	Scope[1116][3] = Scope[1][425]
	Scope[1116][4] = Scope[1][669]()
	Scope[1116][5] = undefined
	Scope[1116][6] = undefined
	Scope[1116][7] = undefined
	Scope[1][732]["default"] = func_unknown_527043
	return Scope[1][732]
}
function func_unknown_527043(a0, a1)
{
	r2 = Scope[1116]
	Scope[1117][2] = null
	ACCU = a1["hostname"]
	r3 = a1
	if (!a1["hostname"])
	{
		ACCU = a1["host"]
	}
	r3["hostname"] = ACCU
	if (!a1["hostname"])
	{
		r4 = "Could not determine host. Specify host manually."
		ACCU = Error
		throw new Error(r4)
	}
	r3 = a1["protocolId"]
	if (r3 === "MQIsdp")
	r3 = a1["protocolVersion"]
	ACCU = r3 === 3
		&& (r3 === 3)
	{
		ACCU = "mqttv3.1"
	}
	else
	{
		ACCU = "mqtt"
	}
	r0 = ACCU
	ACCU = Scope[1116][9](a1)
	r1 = Scope[1116][10](a1, a0)
	{"url": <uninitialized_value, "protocols": <uninitialized_value}["url"] = r1
	[0][0] = r0
	{"url": <uninitialized_value, "protocols": <uninitialized_value}["protocols"] = [0]
	r3 = wx["connectSocket"]({"url": <uninitialized_value, "protocols": <uninitialized_value})
	ACCU = Scope[1116][5]
	Scope[1116][5] = r3
	r3 = Scope[1116][8]()
	ACCU = Scope[1116][6]
	Scope[1116][6] = r3
	ACCU = Scope[1116][4]["BufferedDuplex"]
	r4 = a1
	r3 = new Scope[1116][4]["BufferedDuplex"](r4, Scope[1116][6], Scope[1116][5])
	ACCU = Scope[1116][7]
	Scope[1116][7] = r3
	Scope[1116][7]["_destroy"] = func_unknown_527346
	Scope[1117][2] = Scope[1116][7]["destroy"]
	Scope[1116][7]["destroy"] = func_unknown_527420
	ACCU = Scope[1116][11]()
	return Scope[1116][7]
}
function func_unknown_527420(a0, a1)
{
	r0 = Scope[1117]
	Scope[1118][3] = a0
	Scope[1118][2] = a1
	Scope[1116][7]["destroy"] = Scope[1117][2]
	ACCU = <undefined(func_unknown_527451, 0)
	return Scope[1116][7]
}
function func_unknown_527451()
{
	{"fail": <uninitialized_value}["fail"] = func_unknown_527469
	ACCU = Scope[1116][5][<undefined]({"fail": <uninitialized_value})
	return undefined
}
function func_unknown_527469()
{
	ACCU = Scope[1116][7]["_destroy"](Scope[1118][3], Scope[1118][2])
	return undefined
}
function func_unknown_527346(a0, a1)
{
	r0 = Scope[1117]
	Scope[1119][3] = a0
	Scope[1119][2] = a1
	{"success": <uninitialized_value}["success"] = func_unknown_527370
	ACCU = Scope[1116][5][<undefined]({"success": <uninitialized_value})
	return undefined
}
function func_unknown_527370()
{
	if (Scope[1119][2])
	{
		ACCU = Scope[1119][2](Scope[1119][3])
	}
	return undefined
}
function func_unknown_526778()
{
	ACCU = Scope[1116][5]["onOpen"](func_unknown_526790)
	ACCU = Scope[1116][5]["onMessage"](func_unknown_526825)
	ACCU = Scope[1116][5]["onClose"](func_unknown_526935)
	ACCU = Scope[1116][5]["onError"](func_unknown_526988)
	return undefined
}
function func_unknown_526988(a0)
{
	r2 = a0["errMsg"]
	ACCU = Error
	r0 = new Error(r2)
	ACCU = Scope[1116][7]["destroy"](r0)
	return undefined
}
function func_unknown_526935()
{
	r2 = <undefined
	ACCU = Scope[1116][7]["emit"](r2)
	ACCU = Scope[1116][7]["end"]()
	ACCU = Scope[1116][7]["destroy"]()
	return undefined
}
function func_unknown_526825(a0)
{
	r0 = a0["data"]
	if (r0 instanceof ArrayBuffer)
	{
		r0 = Scope[1116][2]["Buffer"]["from"](r0)
	}
	else
	{
		r4 = "utf8"
		r0 = Scope[1116][2]["Buffer"]["from"](r0, r4)
	}
	ACCU = Scope[1116][6][<invalid-map:68737570](r0)
	return undefined
}
function func_unknown_526790()
{
	ACCU = Scope[1116][7]["socketReady"]()
	return undefined
}
function func_unknown_526531(a0, a1)
{
	r2 = a0["protocol"]
	ACCU = r2 === "wxs"
	if (r2 === "wxs")
	{
		ACCU = "wss"
	}
	else
	{
		ACCU = "ws"
	}
	r0 = ACCU
	r2 = String(ACCU)
	r2 = (r2 + "://")
	r2 = (r2 + String(a0["hostname"]))
	r1 = (r2 + String(a0["path"]))
	if (a0["port"])
	{
		r2 = a0["port"]
		if (!(r2 === 80))
		{
			r2 = a0["port"]
			if (!(r2 === 443))
			{
				r2 = String(r0)
				r2 = (r2 + "://")
				r2 = (r2 + String(a0["hostname"]))
				r2 = (r2 + ":")
				r2 = (r2 + String(a0["port"]))
				r1 = (r2 + String(a0["path"]))
			}
		}
	}
	if (typeof(a0["transformWsUrl"]) == "function")
	{
		r2 = a0["transformWsUrl"]
		r3 = a0
		r4 = r1
		r5 = r3
		r6 = a1
		r1 = r2(r4, r5, r6)
	}
	return r1
}
function func_unknown_526429(a0)
{
	if (!a0["hostname"])
	{
		r1 = "localhost"
		a0["hostname"] = "localhost"
		ACCU = r1
	}
	if (!a0["path"])
	{
		r1 = "/"
		a0["path"] = "/"
		ACCU = r1
	}
	if (!a0["wsOptions"])
	{
		r1 = {}
		a0["wsOptions"] = {}
		ACCU = r1
	}
	return undefined
}
function func_unknown_526259()
{
	r0 = new Scope[1116][3]["Transform"](r0)
	r0["_write"] = func_unknown_526302
	r0["_flush"] = func_unknown_526386
	return r0
}
function func_unknown_526386(a0)
{
	r0 = Scope[1116]
	Scope[1120][2] = a0
	{"success": <uninitialized_value}["success"] = func_unknown_526406
	ACCU = Scope[1116][5][<undefined]({"success": <uninitialized_value})
	return undefined
}
function func_unknown_526406()
{
	ACCU = Scope[1120][2]()
	return undefined
}
function func_unknown_526302(a0, a1, a2)
{
	r0 = Scope[1116]
	Scope[1121][2] = a2
	{"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value}["data"] = a0["buffer"]
	{"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value}["success"] = func_unknown_526341
	{"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value}["fail"] = func_unknown_526353
	ACCU = Scope[1116][5]["send"]({"data": <uninitialized_value, "success": <uninitialized_value, "fail": <uninitialized_value})
	return undefined
}
function func_unknown_526353(a0)
{
	ACCU = Error
	r1 = new Error(Scope[1121][2])
	ACCU = Scope[1121][2](r1)
	return undefined
}
function func_unknown_526341()
{
	ACCU = Scope[1121][2]()
	return undefined
}
function func_unknown_525185()
{
	r3 = Scope[1]
	Scope[1122][2] = null
	Scope[1122][3] = null
	Scope[1122][4] = null
	Scope[1122][5] = null
	Scope[1122][6] = func_unknown_525416
	if (Scope[1][730])
	{
		return Scope[1][729]
	}
	Scope[1][730] = 1
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importDefault"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_525247
	}
	r0 = ACCU
	r7 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][729], r7, {"value": <true})
	Scope[1122][2] = Scope[1][30]
	Scope[1122][3] = r0(Scope[1][29])
	r1 = r0(Scope[1][172])
	r5 = Scope[1][726]()
	Scope[1122][4] = r0(r5)
	r4 = r1["default"]
	r5 = "mqttjs:tls"
	Scope[1122][5] = r4(r5)
	Scope[1][729]["default"] = func_unknown_525598
	return Scope[1][729]
}
function func_unknown_525598(a0, a1)
{
	r0 = Scope[1122]
	Scope[1123][3] = a0
	Scope[1123][2] = a1
	Scope[1123][4] = null
	Scope[1123][5] = func_unknown_526017
	ACCU = Scope[1123][2]["port"]
	if (!Scope[1123][2]["port"])
	{
		ACCU = 8883
	}
	Scope[1123][2]["port"] = ACCU
	ACCU = Scope[1123][2]["hostname"]
	if (!Scope[1123][2]["hostname"])
	{
		ACCU = Scope[1123][2]["host"]
		if (!Scope[1123][2]["host"])
		{
			ACCU = "localhost"
		}
	}
	Scope[1123][2]["host"] = ACCU
	r1 = Scope[1122][3]["default"]["isIP"](Scope[1123][2]["host"])
	if (r1 === 0)
	{
		Scope[1123][2]["servername"] = Scope[1123][2]["host"]
		ACCU = Scope[1123][2]["host"]
	}
	Scope[1123][2]["rejectUnauthorized"] = !(Scope[1123][2]["rejectUnauthorized"] === false)
	delete Scope[1123][2]["path"]
	r2 = "port %d host %s rejectUnauthorized %b"
	ACCU = Scope[1122][5](r2, Scope[1123][2]["port"], Scope[1123][2]["host"], Scope[1123][2]["rejectUnauthorized"])
	Scope[1123][4] = Scope[1122][6](Scope[1123][2])
	r3 = "secureConnect"
	ACCU = Scope[1123][4]["on"](r3, func_unknown_525888)
	r3 = "error"
	ACCU = Scope[1123][4]["on"](r3, Scope[1123][5])
	return Scope[1123][4]
}
function func_unknown_525888()
{
	if (Scope[1123][2]["rejectUnauthorized"])
		&& (!Scope[1123][4]["authorized"])
	{
		r2 = "error"
		r4 = "TLS not authorized"
		ACCU = Error
		r3 = new Error(r4)
		ACCU = Scope[1123][4]["emit"](r2, r3)
	}
	else
	{
		r2 = "error"
		ACCU = Scope[1123][4]["removeListener"](r2, Scope[1123][5])
	}
	return undefined
}
function func_unknown_526017(a0)
{
	if (Scope[1123][2]["rejectUnauthorized"])
	{
		r2 = "error"
		ACCU = Scope[1123][3]["emit"](r2, a0)
	}
	ACCU = Scope[1123][4]["end"]()
	return undefined
}
function func_unknown_525247(a0)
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
function func_unknown_525416(a0)
{
	r6 = "host"
	r0 = a0["host"]
	r7 = "port"
	r1 = a0["port"]
	r8 = "socksProxy"
	r2 = a0["socksProxy"]
	r5 = a0
	r3 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r5, r6, r7, r8)
	if (!r2 == undefined)
	{
		{"timeout": <uninitialized_value}["timeout"] = a0["socksTimeout"]
		r6 = r0
		r7 = r1
		r8 = r2
		r4 = Scope[1122][4]["default"](r6, r7, r8, {"timeout": <uninitialized_value})
		r6 = { ...r3 }
		r6["socket"] = r4
		return Scope[1122][2]["connect"](r6)
	}
	return Scope[1122][2]["connect"](a0)
}
function func_unknown_524632()
{
	r3 = Scope[1]
	Scope[1124][2] = null
	Scope[1124][3] = null
	Scope[1124][4] = null
	if (Scope[1][727])
	{
		return Scope[1][672]
	}
	Scope[1][727] = 1
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importDefault"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_524694
	}
	r0 = ACCU
	r7 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][672], r7, {"value": <true})
	Scope[1124][2] = r0(Scope[1][29])
	r1 = r0(Scope[1][172])
	r5 = Scope[1][726]()
	Scope[1124][3] = r0(r5)
	r4 = r1["default"]
	r5 = "mqttjs:tcp"
	Scope[1124][4] = r4(r5)
	Scope[1][672]["default"] = func_unknown_524850
	return Scope[1][672]
}
function func_unknown_524850(a0, a1)
{
	ACCU = a1["port"]
	r3 = a1
	if (!a1["port"])
	{
		ACCU = 1883
	}
	r3["port"] = ACCU
	ACCU = a1["hostname"]
	r3 = a1
	if (!a1["hostname"])
	{
		ACCU = a1["host"]
		if (!a1["host"])
		{
			ACCU = "localhost"
		}
	}
	r3["hostname"] = ACCU
	if (a1["socksProxy"])
	{
		r4 = a1["hostname"]
		r5 = a1["port"]
		r6 = a1["socksProxy"]
		{"timeout": <uninitialized_value}["timeout"] = a1["socksTimeout"]
		return Scope[1124][3]["default"](r4, r5, r6, {"timeout": <uninitialized_value})
	}
	r0 = a1["port"]
	r1 = a1["path"]
	r2 = a1["hostname"]
	r4 = "port %d and host %s"
	r5 = r0
	r6 = r2
	ACCU = Scope[1124][4](r4, r5, r6)
	{"port": <uninitialized_value, "host": <uninitialized_value, "path": <uninitialized_value}["port"] = r0
	{"port": <uninitialized_value, "host": <uninitialized_value, "path": <uninitialized_value}["host"] = r2
	{"port": <uninitialized_value, "host": <uninitialized_value, "path": <uninitialized_value}["path"] = r1
	return Scope[1124][2]["default"]["createConnection"]({"port": <uninitialized_value, "host": <uninitialized_value, "path": <uninitialized_value})
}
function func_unknown_524694(a0)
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
function func_unknown_521380()
{
	r5 = Scope[1]
	Scope[1125][4] = null
	Scope[1125][5] = null
	Scope[1125][6] = null
	Scope[1125][7] = null
	Scope[1125][8] = null
	Scope[1125][9] = null
	Scope[1125][10] = func_unknown_523432
	Scope[1125][11] = func_unknown_523509
	Scope[1125][12] = func_unknown_523670
	Scope[1125][13] = func_unknown_524001
	if (Scope[1][725])
	{
		return Scope[1][673]
	}
	Scope[1][725] = 1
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
			ACCU = func_unknown_521457
		}
		else
		{
			ACCU = func_unknown_521674
		}
	}
	Scope[1125][2] = ACCU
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
			ACCU = func_unknown_521766
		}
		else
		{
			ACCU = func_unknown_521840
		}
	}
	Scope[1125][3] = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importStar"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_521891()
	}
	r0 = ACCU
	ACCU = Scope[1][68]
	if (Scope[1][68])
	{
		ACCU = Scope[1][68]["__importDefault"]
	}
	if (!ACCU)
	{
		ACCU = func_unknown_522245
	}
	r1 = ACCU
	r9 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][673], r9, {"value": <true})
	Scope[1][673]["default"] = func_unknown_524465
	r2 = r1(Scope[1][172])
	Scope[1125][4] = Scope[1][724]()
	Scope[1125][5] = r0(Scope[1][33])
	Scope[1125][6] = Scope[1][20]
	Scope[1125][7] = r1(Scope[1][34])
	r6 = r2["default"]
	r7 = "mqttjs:socks"
	Scope[1125][8] = r6(r7)
	r7 = <ClassBoilerplate
	ACCU = DefineClass(r7, func_unknown_522465, Scope[1][25]["Duplex"], func_unknown_522884, func_unknown_523177, func_unknown_523242, func_unknown_523339)
	Scope[1125][9] = func_unknown_522465
	return Scope[1][673]
}
function func_unknown_523339(a0, a1)
{
	r0 = this["_socket"]
	ACCU = this["_socket"] == null
	if (this["_socket"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["destroy"]
	}
	r1 = ACCU
	if (!ACCU == null)
	{
		r2 = r1[<invalid-map:6c6c6163]
		ACCU = r2(r0, a0)
	}
	ACCU = a1(a0)
	return undefined
}
function func_unknown_523242(a0)
{
	this["_flowing"] = true
	r0 = this["_socket"]
	ACCU = this["_socket"] == null
	if (this["_socket"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["resume"]
	}
	r1 = ACCU
	if (!ACCU == null)
	{
		r2 = r1[<invalid-map:6c6c6163]
		ACCU = r2(r0)
	}
	return undefined
}
function func_unknown_523177(a0, a1, a2)
{
	r1 = this["_socket"]
	ACCU = Scope[1125][7]["default"](r1)
	r1 = this["_socket"]
	r0 = r1[<undefined]
	ACCU = r0(a0, a2)
	return undefined
}
function func_unknown_522884(a0)
{
	r1 = "proxy stream started"
	ACCU = Scope[1125][8](r1)
	r1 = !(this["_socket"])
	ACCU = Scope[1125][7]["default"](r1)
	if (this["destroyed"])
	{
		r0 = a0["destroy"]
		r2 = this["errored"]
		ACCU = r0(r2)
		return undefined
	}
	this["_socket"] = a0
	if (!this["_flowing"])
	{
		r0 = a0["pause"]
		ACCU = r0()
	}
	r0 = a0["on"]
	r2 = "data"
	r3 = this["_onData"]
	ACCU = r0(r2, r3)
	r0 = a0["on"]
	r2 = "end"
	r3 = this["_onEnd"]
	ACCU = r0(r2, r3)
	r0 = a0["on"]
	r2 = "error"
	r3 = this["_onError"]
	ACCU = r0(r2, r3)
	r0 = a0["on"]
	r2 = <undefined
	r3 = this["_onClose"]
	ACCU = r0(r2, r3)
	r0 = a0["emit"]
	r2 = "connect"
	ACCU = r0(r2)
	r0 = this["uncork"]
	ACCU = r0()
	return undefined
}
