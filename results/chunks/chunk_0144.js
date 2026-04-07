function func_unknown_514149()
{
	r2 = this["receiveBuffer"]
	r1 = r2["get"]
	r0 = r1(2)
	r1 = r0[0]
	if (!r1 === 5)
	{
		r1 = this["closeSocket"]
		ACCU = r1(Scope[1133][5]["ERRORS"]["InvalidSocks5IntiailHandshakeSocksVersion"])
	}
	else
	{
		r1 = r0[1]
		if (r1 === Scope[1133][5]["SOCKS5_NO_ACCEPTABLE_AUTH"])
		{
			r1 = this["closeSocket"]
			ACCU = r1(Scope[1133][5]["ERRORS"]["InvalidSocks5InitialHandshakeNoAcceptedAuthType"])
		}
		else
		{
			r1 = r0[1]
			if (r1 === Scope[1133][5]["Socks5Auth"]["NoAuth"])
			{
				this["socks5ChosenAuthType"] = Scope[1133][5]["Socks5Auth"]["NoAuth"]
				r1 = this["sendSocks5CommandRequest"]
				ACCU = r1()
			}
			else
			{
				r1 = r0[1]
				if (r1 === Scope[1133][5]["Socks5Auth"]["UserPass"])
				{
					this["socks5ChosenAuthType"] = Scope[1133][5]["Socks5Auth"]["UserPass"]
					r1 = this["sendSocks5UserPassAuthentication"]
					ACCU = r1()
				}
				else
				{
					r1 = r0[1]
					r2 = this["options"]
					r2 = r2["proxy"]
					if (r1 === r2["custom_auth_method"])
					{
						r2 = this["options"]
						r2 = r2["proxy"]
						this["socks5ChosenAuthType"] = r2["custom_auth_method"]
						r1 = this["sendSocks5CustomAuthentication"]
						ACCU = r1()
					}
					else
					{
						r1 = this["closeSocket"]
						ACCU = r1(Scope[1133][5]["ERRORS"]["InvalidSocks5InitialHandshakeUnknownAuthType"])
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_513624()
{
	r0 = new Scope[1133][4]["SmartBuffer"](r0)
	[0][0] = Scope[1133][5]["Socks5Auth"]["NoAuth"]
	r5 = this["options"]
	r5 = r5["proxy"]
	ACCU = r5["userId"]
	if (!r5["userId"])
	{
		r5 = this["options"]
		r5 = r5["proxy"]
		ACCU = r5["password"]
	}
	if (ACCU)
	{
		ACCU = [0][<invalid-map:68737570](Scope[1133][5]["Socks5Auth"]["UserPass"])
	}
	r5 = this["options"]
	r5 = r5["proxy"]
	if (!(r5["custom_auth_method"] === undefined))
	{
		r7 = this["options"]
		r7 = r7["proxy"]
		r7 = r7["custom_auth_method"]
		ACCU = [0][<invalid-map:68737570](r7)
	}
	r5 = r0["writeUInt8"]
	ACCU = r5(5)
	r5 = r0["writeUInt8"]
	ACCU = r5([0]["length"])
	r6 = GetIterator([0])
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
			r2 = r12
			r4 = r2
			r12 = r0["writeUInt8"]
			ACCU = r12(r2)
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
	this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks5InitialHandshakeResponse"]
	r6 = this["socket"]
	r5 = r6[<undefined]
	r7 = r0["toBuffer"]
	r7 = r7()
	ACCU = r5(r7)
	r5 = this["setState"]
	ACCU = r5(Scope[1133][5]["SocksClientState"]["SentInitialHandshake"])
	return undefined
}
function func_unknown_513150()
{
	r4 = this["receiveBuffer"]
	r3 = r4["get"]
	r0 = r3(8)
	r3 = r0[1]
	if (!r3 === Scope[1133][5]["Socks4Response"]["Granted"])
	{
		r3 = this["closeSocket"]
		r5 = String(Scope[1133][5]["ERRORS"]["Socks4ProxyRejectedIncomingBoundConnection"])
		r5 = (r5 + " - (")
		r5 = (r5 + String(Scope[1133][5]["Socks4Response"][r0[1]]))
		r5 = (r5 + ")")
		ACCU = r3(r5)
	}
	else
	{
		r1 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r0)
		r1["readOffset"] = 2
		r4 = r1["readUInt16BE"]
		{"port": <uninitialized_value, "host": <uninitialized_value}["port"] = r4()
		r5 = r1["readUInt32BE"]
		r5 = r5()
		{"port": <uninitialized_value, "host": <uninitialized_value}["host"] = Scope[1133][6]["int32ToIpv4"](r5)
		r3 = this["setState"]
		ACCU = r3(Scope[1133][5]["SocksClientState"]["Established"])
		r3 = this["removeInternalSocketHandlers"]
		ACCU = r3()
		r3 = this["emit"]
		r5 = "established"
		{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["remoteHost"] = {"port": <uninitialized_value, "host": <uninitialized_value}
		{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["socket"] = this["socket"]
		ACCU = r3(r5, {"remoteHost": <uninitialized_value, "socket": <uninitialized_value})
	}
	return undefined
}
function func_unknown_512452()
{
	r4 = this["receiveBuffer"]
	r3 = r4["get"]
	r0 = r3(8)
	r3 = r0[1]
	if (!r3 === Scope[1133][5]["Socks4Response"]["Granted"])
	{
		r3 = this["closeSocket"]
		r5 = String(Scope[1133][5]["ERRORS"]["Socks4ProxyRejectedConnection"])
		r5 = (r5 + " - (")
		r5 = (r5 + String(Scope[1133][5]["Socks4Response"][r0[1]]))
		r5 = (r5 + ")")
		ACCU = r3(r5)
	}
	else
	{
		r4 = this["options"]
		r3 = Scope[1133][5]["SocksCommand"][r4["command"]]
		if (r3 === Scope[1133][5]["SocksCommand"]["bind"])
		{
			r1 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](r0)
			r1["readOffset"] = 2
			r4 = r1["readUInt16BE"]
			{"port": <uninitialized_value, "host": <uninitialized_value}["port"] = r4()
			r5 = r1["readUInt32BE"]
			r5 = r5()
			{"port": <uninitialized_value, "host": <uninitialized_value}["host"] = Scope[1133][6]["int32ToIpv4"](r5)
			if ({"port": <uninitialized_value, "host": <uninitialized_value}["host"] === "0.0.0.0")
			{
				r4 = this["options"]
				r4 = r4["proxy"]
				ACCU = r4["ipaddress"]
				r4 = r4["ipaddress"]
				{"port": <uninitialized_value, "host": <uninitialized_value}["host"] = ACCU
				ACCU = r4
			}
			r3 = this["setState"]
			ACCU = r3(Scope[1133][5]["SocksClientState"]["BoundWaitingForConnection"])
			r3 = this["emit"]
			r5 = "bound"
			{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["remoteHost"] = {"port": <uninitialized_value, "host": <uninitialized_value}
			{"remoteHost": <uninitialized_value, "socket": <uninitialized_value}["socket"] = this["socket"]
			ACCU = r3(r5, {"remoteHost": <uninitialized_value, "socket": <uninitialized_value})
		}
		else
		{
			r3 = this["setState"]
			ACCU = r3(Scope[1133][5]["SocksClientState"]["Established"])
			r3 = this["removeInternalSocketHandlers"]
			ACCU = r3()
			r3 = this["emit"]
			r5 = "established"
			{"socket": <uninitialized_value}["socket"] = this["socket"]
			ACCU = r3(r5, {"socket": <uninitialized_value})
		}
	}
	return undefined
}
function func_unknown_511876()
{
	r2 = this["options"]
	r2 = r2["proxy"]
	ACCU = r2["userId"]
	if (!r2["userId"])
	{
		ACCU = ""
	}
	r0 = ACCU
	r1 = new Scope[1133][4]["SmartBuffer"](r0)
	r2 = r1["writeUInt8"]
	ACCU = r2(4)
	r2 = r1["writeUInt8"]
	r5 = this["options"]
	ACCU = r2(Scope[1133][5]["SocksCommand"][r5["command"]])
	r2 = r1["writeUInt16BE"]
	r4 = this["options"]
	r4 = r4["destination"]
	r4 = r4["port"]
	ACCU = r2(r4)
	r4 = this["options"]
	r4 = r4["destination"]
	r4 = r4["host"]
	if (Scope[1133][3]["isIPv4"](r4))
	{
		r2 = r1["writeBuffer"]
		r5 = this["options"]
		r5 = r5["destination"]
		r5 = r5["host"]
		r4 = Scope[1133][6]["ipToBuffer"](r5)
		ACCU = r2(r4)
		r2 = r1["writeStringNT"]
		ACCU = r2(r0)
	}
	else
	{
		r2 = r1["writeUInt8"]
		ACCU = r2(0)
		r2 = r1["writeUInt8"]
		ACCU = r2(0)
		r2 = r1["writeUInt8"]
		ACCU = r2(0)
		r2 = r1["writeUInt8"]
		ACCU = r2(1)
		r2 = r1["writeStringNT"]
		ACCU = r2(r0)
		r2 = r1["writeStringNT"]
		r4 = this["options"]
		r4 = r4["destination"]
		r4 = r4["host"]
		ACCU = r2(r4)
	}
	this["nextRequiredPacketBufferSize"] = Scope[1133][5]["SOCKS_INCOMING_PACKET_SIZES"]["Socks4Response"]
	r3 = this["socket"]
	r2 = r3[<undefined]
	r4 = r1["toBuffer"]
	r4 = r4()
	ACCU = r2(r4)
	return undefined
}
function func_unknown_511649(a0)
{
	r0 = this["state"]
	if (!(r0 === Scope[1133][5]["SocksClientState"]["Error"]))
	{
		r0 = this["setState"]
		ACCU = r0(Scope[1133][5]["SocksClientState"]["Error"])
		r1 = this["socket"]
		r0 = r1["destroy"]
		ACCU = r0()
		r0 = this["removeInternalSocketHandlers"]
		ACCU = r0()
		r0 = this["emit"]
		r2 = "error"
		r5 = this["options"]
		ACCU = Scope[1133][8]["SocksClientError"]
		r4 = a0
		r3 = new Scope[1133][8]["SocksClientError"](r4, r5)
		ACCU = r0(r2, r3)
	}
	return undefined
}
function func_unknown_511409()
{
	r1 = this["socket"]
	r0 = r1["pause"]
	ACCU = r0()
	r1 = this["socket"]
	r0 = r1["removeListener"]
	r2 = "data"
	r3 = this["onDataReceived"]
	ACCU = r0(r2, r3)
	r1 = this["socket"]
	r0 = r1["removeListener"]
	r2 = <undefined
	r3 = this["onClose"]
	ACCU = r0(r2, r3)
	r1 = this["socket"]
	r0 = r1["removeListener"]
	r2 = "error"
	r3 = this["onError"]
	ACCU = r0(r2, r3)
	r1 = this["socket"]
	r0 = r1["removeListener"]
	r2 = "connect"
	r3 = this["onConnect"]
	ACCU = r0(r2, r3)
	return undefined
}
function func_unknown_511349(a0)
{
	r0 = this["closeSocket"]
	r2 = a0["message"]
	ACCU = r0(r2)
	return undefined
}
function func_unknown_511292()
{
	r0 = this["closeSocket"]
	ACCU = r0(Scope[1133][5]["ERRORS"]["SocketClosed"])
	return undefined
}
function func_unknown_510497()
{
	while (true)
	{
		r0 = this["state"]
		if (r0 === Scope[1133][5]["SocksClientState"]["Established"]) break
		r0 = this["state"]
		if (r0 === Scope[1133][5]["SocksClientState"]["Error"]) break
		r0 = this["receiveBuffer"]
		r0 = r0["length"]
		if (!r0 >= this["nextRequiredPacketBufferSize"]) break
		r0 = this["state"]
		if (r0 === Scope[1133][5]["SocksClientState"]["SentInitialHandshake"])
		{
			r0 = this["options"]
			r0 = r0["proxy"]
			r0 = r0["type"]
			if (r0 === 4)
			{
				r0 = this["handleSocks4FinalHandshakeResponse"]
				ACCU = r0()
			}
			else
			{
				r0 = this["handleInitialSocks5HandshakeResponse"]
				ACCU = r0()
			}
			continue
		}
		r0 = this["state"]
		if (r0 === Scope[1133][5]["SocksClientState"]["SentAuthentication"])
		{
			r0 = this["handleInitialSocks5AuthenticationHandshakeResponse"]
			ACCU = r0()
			continue
		}
		r0 = this["state"]
		if (r0 === Scope[1133][5]["SocksClientState"]["SentFinalHandshake"])
		{
			r0 = this["handleSocks5FinalHandshakeResponse"]
			ACCU = r0()
			continue
		}
		r0 = this["state"]
		if (r0 === Scope[1133][5]["SocksClientState"]["BoundWaitingForConnection"])
		{
			r0 = this["options"]
			r0 = r0["proxy"]
			r0 = r0["type"]
			if (r0 === 4)
			{
				r0 = this["handleSocks4IncomingConnectionResponse"]
				ACCU = r0()
			}
			else
			{
				r0 = this["handleSocks5IncomingConnectionResponse"]
				ACCU = r0()
			}
			continue
		}
		r0 = this["closeSocket"]
		ACCU = r0(Scope[1133][5]["ERRORS"]["InternalError"])
		break
	}
	return undefined
}
function func_unknown_510434(a0)
{
	r1 = this["receiveBuffer"]
	r0 = r1[<undefined]
	ACCU = r0(a0)
	r0 = this["processData"]
	ACCU = r0()
	return undefined
}
function func_unknown_510215()
{
	r0 = this["setState"]
	ACCU = r0(Scope[1133][5]["SocksClientState"]["Connected"])
	r0 = this["options"]
	r0 = r0["proxy"]
	r0 = r0["type"]
	if (r0 === 4)
	{
		r0 = this["sendSocks4InitialHandshake"]
		ACCU = r0()
	}
	else
	{
		r0 = this["sendSocks5InitialHandshake"]
		ACCU = r0()
	}
	r0 = this["setState"]
	ACCU = r0(Scope[1133][5]["SocksClientState"]["SentInitialHandshake"])
	return undefined
}
function func_unknown_510041()
{
	r0 = this["state"]
	if (!(r0 === Scope[1133][5]["SocksClientState"]["Established"]))
	{
		r0 = this["state"]
		if (!(r0 === Scope[1133][5]["SocksClientState"]["BoundWaitingForConnection"]))
		{
			r0 = this["closeSocket"]
			ACCU = r0(Scope[1133][5]["ERRORS"]["ProxyConnectionTimedOut"])
		}
	}
	return undefined
}
function func_unknown_509860()
{
	r4 = {}
	r5 = this["options"]
	r5 = r5["socket_options"]
	r2 = Object[<invalid-map:69737361](r4, r5)
	r4 = this["options"]
	r4 = r4["proxy"]
	ACCU = r4["host"]
	if (!r4["host"])
	{
		r4 = this["options"]
		r4 = r4["proxy"]
		ACCU = r4["ipaddress"]
	}
	{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = ACCU
	r4 = this["options"]
	r4 = r4["proxy"]
	{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r4["port"]
	return Object[<invalid-map:69737361](r2, {"host": <uninitialized_value, "port": <uninitialized_value})
}
function func_unknown_508833(a0)
{
	r1 = Scope[1134]
	Scope[1138][2] = this
	Scope[1138][2]["onDataReceived"] = func_unknown_508857
	Scope[1138][2]["onClose"] = func_unknown_508903
	Scope[1138][2]["onError"] = func_unknown_508942
	Scope[1138][2]["onConnect"] = func_unknown_508983
	ACCU = Scope[1138][2]["options"]["timeout"]
	if (!Scope[1138][2]["options"]["timeout"])
	{
		ACCU = Scope[1133][5]["DEFAULT_TIMEOUT"]
	}
	r4 = ACCU
	r0 = <undefined(func_unknown_509030, r4)
	if (r0["unref"])
	{
		if (typeof(r0["unref"]) == "function")
		{
			r2 = r0["unref"]
			ACCU = r2()
		}
	}
	if (a0)
	{
		Scope[1138][2]["socket"] = a0
		ACCU = a0
	}
	else
	{
		r3 = new Scope[1133][3]["Socket"](r0)
		Scope[1138][2]["socket"] = new Scope[1133][3]["Socket"](r0)
		ACCU = r3
	}
	r4 = <undefined
	ACCU = Scope[1138][2]["socket"]["once"](r4, Scope[1138][2]["onClose"])
	r4 = "error"
	ACCU = Scope[1138][2]["socket"]["once"](r4, Scope[1138][2]["onError"])
	r4 = "connect"
	ACCU = Scope[1138][2]["socket"]["once"](r4, Scope[1138][2]["onConnect"])
	r4 = "data"
	ACCU = Scope[1138][2]["socket"]["on"](r4, Scope[1138][2]["onDataReceived"])
	ACCU = Scope[1138][2]["setState"](Scope[1133][5]["SocksClientState"]["Connecting"])
	Scope[1138][2]["receiveBuffer"] = new Scope[1133][7]["ReceiveBuffer"](r0)
	if (a0)
	{
		r4 = "connect"
		ACCU = Scope[1138][2]["socket"]["emit"](r4)
	}
	else
	{
		r4 = Scope[1138][2]["getSocketOptions"]()
		ACCU = Scope[1138][2]["socket"]["connect"](r4)
		if (!(Scope[1138][2]["options"]["set_tcp_nodelay"] === undefined))
		{
			if (!(Scope[1138][2]["options"]["set_tcp_nodelay"] === null))
			{
				//ToBoolean
				ACCU = Scope[1138][2]["socket"]["setNoDelay"](Scope[1138][2]["options"]["set_tcp_nodelay"])
			}
		}
	}
	r4 = "established"
	ACCU = Scope[1138][2]["prependOnceListener"](r4, func_unknown_509686)
	return undefined
}
function func_unknown_509686(a0)
{
	r0 = Scope[1138]
	Scope[1139][2] = a0
	ACCU = setImmediate(func_unknown_509703)
	return undefined
}
function func_unknown_509703()
{
	if (Scope[1138][2]["receiveBuffer"]["length"] > 0)
	{
		r0 = Scope[1138][2]["receiveBuffer"]["get"](Scope[1138][2]["receiveBuffer"]["length"])
		r3 = "data"
		ACCU = Scope[1139][2]["socket"]["emit"](r3, r0)
	}
	ACCU = Scope[1139][2]["socket"]["resume"]()
	return undefined
}
function func_unknown_509030()
{
	return Scope[1138][2]["onEstablishedTimeout"]()
}
function func_unknown_508983()
{
	return Scope[1138][2]["onConnectHandler"]()
}
function func_unknown_508942(a0)
{
	return Scope[1138][2]["onErrorHandler"](a0)
}
function func_unknown_508903()
{
	return Scope[1138][2]["onCloseHandler"]()
}
function func_unknown_508857(a0)
{
	return Scope[1138][2]["onDataReceivedHandler"](a0)
}
function func_unknown_508768(a0)
{
	r0 = this["state"]
	if (!(r0 === Scope[1133][5]["SocksClientState"]["Error"]))
	{
		this["state"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_508374(a0)
{
	r0 = Scope[1133][4]["SmartBuffer"]["fromBuffer"](a0)
	r0["readOffset"] = 2
	r5 = r0["readUInt8"]
	r1 = r5()
	r5 = r0["readUInt8"]
	r2 = r5()
	r3 = undefined
	if (r2 === Scope[1133][5]["Socks5HostType"]["IPv4"])
	{
		r6 = r0["readUInt32BE"]
		r6 = r6()
		r3 = Scope[1133][6]["int32ToIpv4"](r6)
	}
	else
	{
		if (r2 === Scope[1133][5]["Socks5HostType"]["IPv6"])
		{
			r10 = r0["readBuffer"]
			r10 = r10(16)
			r8 = Array["from"](r10)
			r6 = Scope[1133][9]["Address6"]["fromByteArray"](r8)
			r5 = r6["canonicalForm"]
			r3 = r5()
		}
		else
		{
			r5 = r0["readString"]
			r7 = r0["readUInt8"]
			r7 = r7()
			r3 = r5(r7)
		}
	}
	r5 = r0["readUInt16BE"]
	r4 = r5()
	{"frameNumber": <uninitialized_value, "remoteHost": <uninitialized_value, "data": <uninitialized_value}["frameNumber"] = r1
	{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = r3
	{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = r4
	{"frameNumber": <uninitialized_value, "remoteHost": <uninitialized_value, "data": <uninitialized_value}["remoteHost"] = {"host": <uninitialized_value, "port": <uninitialized_value}
	r6 = r0["readBuffer"]
	{"frameNumber": <uninitialized_value, "remoteHost": <uninitialized_value, "data": <uninitialized_value}["data"] = r6()
	return {"frameNumber": <uninitialized_value, "remoteHost": <uninitialized_value, "data": <uninitialized_value}
}
function func_unknown_507834(a0)
{
	r0 = new Scope[1133][4]["SmartBuffer"](r0)
	r1 = r0["writeUInt16BE"]
	ACCU = r1(0)
	r1 = r0["writeUInt8"]
	ACCU = a0["frameNumber"]
	r2 = r0
	if (!a0["frameNumber"])
	{
		ACCU = 0
	}
	r3 = ACCU
	ACCU = r1(r3)
	r3 = a0["remoteHost"]
	r3 = r3["host"]
	if (Scope[1133][3]["isIPv4"](r3))
	{
		r1 = r0["writeUInt8"]
		ACCU = r1(Scope[1133][5]["Socks5HostType"]["IPv4"])
		r1 = r0["writeUInt32BE"]
		r4 = a0["remoteHost"]
		r4 = r4["host"]
		r3 = Scope[1133][6]["ipv4ToInt32"](r4)
		ACCU = r1(r3)
	}
	else
	{
		r3 = a0["remoteHost"]
		r3 = r3["host"]
		if (Scope[1133][3]["isIPv6"](r3))
		{
			r1 = r0["writeUInt8"]
			ACCU = r1(Scope[1133][5]["Socks5HostType"]["IPv6"])
			r1 = r0["writeBuffer"]
			r4 = a0["remoteHost"]
			r4 = r4["host"]
			r3 = Scope[1133][6]["ipToBuffer"](r4)
			ACCU = r1(r3)
		}
		else
		{
			r1 = r0["writeUInt8"]
			ACCU = r1(Scope[1133][5]["Socks5HostType"]["Hostname"])
			r1 = r0["writeUInt8"]
			r5 = a0["remoteHost"]
			r5 = r5["host"]
			r3 = Buffer["byteLength"](r5)
			ACCU = r1(r3)
			r1 = r0["writeString"]
			r3 = a0["remoteHost"]
			r3 = r3["host"]
			ACCU = r1(r3)
		}
	}
	r1 = r0["writeUInt16BE"]
	r3 = a0["remoteHost"]
	r3 = r3["port"]
	ACCU = r1(r3)
	r1 = r0["writeBuffer"]
	r3 = a0["data"]
	ACCU = r1(r3)
	r1 = r0["toBuffer"]
	return r1()
}
function func_unknown_507194(a0, a1)
{
	r0 = Scope[1134]
	Scope[1140][2] = this
	Scope[1140][4] = a0
	Scope[1140][3] = a1
	ACCU = Promise
	return new Promise(func_unknown_507219)
}
function func_unknown_507219(a0, a1)
{
	r0 = Scope[1140]
	Scope[1141][3] = a0
	Scope[1141][2] = a1
	r3 = undefined
	r4 = undefined
	return Scope[1133][2](Scope[1140][2], r3, r4, func_unknown_507256)
}
function* func_unknown_507256()
{
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	r6 = _CreateJSGeneratorObject(<closure>, r7)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r6
	}
	case (1):
	{
		return r6
	}
	case (0):
	{}
	ACCU = r6
	r6 = <context>
	try
	{
		ACCU = Scope[1133][6]["validateSocksClientChainOptions"](Scope[1140][4])
	}
	catch
	{
		r7 = ACCU
		ACCU = null
		r7 = Scope[1141]
		ACCU = typeof(Scope[1140][3]) == "function"
		if (typeof(Scope[1140][3]) == "function")
		{
			ACCU = Scope[1140][3](Scope[1142][2])
			ACCU = Scope[1141][3](Scope[1142][2])
		}
		else
		{
			ACCU = Scope[1141][2](Scope[1142][2])
		}
		return ACCU
	}
	ACCU = Scope[1140][4]["randomizeChain"]
	if (Scope[1140][4]["randomizeChain"])
	{
		ACCU = Scope[1133][8]["shuffleArray"](Scope[1140][4]["proxies"])
	}
	r6 = <context>
	try
	{
		r1 = undefined
		ACCU = 0
		r2 = 0
		while (true)
		{
			if (!r2 < Scope[1140][4]["proxies"]["length"]) break
			if (r2 === (Scope[1140][4]["proxies"]["length"] - 1))
			{
				ACCU = Scope[1140][4]["destination"]
			}
			else
			{
				r7 = {"host": <uninitialized_value, "port": <uninitialized_value}
				if (!Scope[1140][4]["proxies"][(r2 + 1)]["host"])
				{
					{"host": <uninitialized_value, "port": <uninitialized_value}["host"] = Scope[1140][4]["proxies"][(r2 + 1)]["ipaddress"]
					{"host": <uninitialized_value, "port": <uninitialized_value}["port"] = Scope[1140][4]["proxies"][(r2 + 1)]["port"]
					{"command": "connect", "proxy": <uninitialized_value, "destination": <uninitialized_value, "existing_socket": <uninitialized_value}["proxy"] = Scope[1140][4]["proxies"][r2]
					{"command": "connect", "proxy": <uninitialized_value, "destination": <uninitialized_value, "existing_socket": <uninitialized_value}["destination"] = {"host": <uninitialized_value, "port": <uninitialized_value}
					{"command": "connect", "proxy": <uninitialized_value, "destination": <uninitialized_value, "existing_socket": <uninitialized_value}["existing_socket"] = r1
					r7 = Scope[1134][2]["createConnection"]({"command": "connect", "proxy": <uninitialized_value, "destination": <uninitialized_value, "existing_socket": <uninitialized_value})
					r7 = _CreateIterResultObject(r7, false)
					switch (_GeneratorGetResumeMode(r0))
					default:
					{
						throw r7
					}
					case (1):
					{
						return r7
					}
					case (0):
					{}
					r5 = r7
					if (r1) continue
					r1 = r5["socket"]
					r2++
					r2 = r2
					if (typeof(Scope[1140][3]) == "function")
					{
						{"socket": <uninitialized_value}["socket"] = r1
						ACCU = Scope[1140][3](null, {"socket": <uninitialized_value})
						{"socket": <uninitialized_value}["socket"] = r1
						ACCU = Scope[1141][3]({"socket": <uninitialized_value})
					}
					else
					{
						{"socket": <uninitialized_value}["socket"] = r1
						ACCU = Scope[1141][3]({"socket": <uninitialized_value})
					}
				}
			}
		}
	}
	catch
	{
		r7 = ACCU
		ACCU = null
		r7 = Scope[1141]
		if (typeof(Scope[1140][3]) == "function")
		{
			ACCU = Scope[1140][3](Scope[1143][2])
			ACCU = Scope[1141][3](Scope[1143][2])
		}
		else
		{
			ACCU = Scope[1141][2](Scope[1143][2])
		}
		ACCU = Scope[1141]
	}
	return undefined
}
function func_unknown_506810(a0, a1)
{
	r0 = Scope[1134]
	Scope[1144][3] = a0
	Scope[1144][2] = a1
	ACCU = Promise
	return new Promise(func_unknown_506835)
}
function func_unknown_506835(a0, a1)
{
	r0 = Scope[1144]
	Scope[1145][3] = a0
	Scope[1145][2] = a1
	ACCU = null
	Scope[1145][4] = null
	r1 = <context>
	try
	{
		ACCU = Scope[1133][6]["validateSocksClientOptions"](Scope[1144][3], ["connect"])
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1145]
		ACCU = typeof(Scope[1144][2]) == "function"
		if (typeof(Scope[1144][2]) == "function")
		{
			ACCU = Scope[1144][2](Scope[1146][2])
			ACCU = Scope[1145][3](Scope[1146][2])
		}
		else
		{
			ACCU = Scope[1145][2](Scope[1146][2])
		}
		return ACCU
	}
	ACCU = Scope[1134][2]
	Scope[1145][4] = new Scope[1134][2](Scope[1144][3])
	ACCU = Scope[1145][4]["connect"](Scope[1144][3]["existing_socket"])
	r3 = "established"
	ACCU = Scope[1145][4]["once"](r3, func_unknown_507016)
	r3 = "error"
	ACCU = Scope[1145][4]["once"](r3, func_unknown_507097)
	return undefined
}
function func_unknown_507097(a0)
{
	ACCU = Scope[1145][4]["removeAllListeners"]()
	if (typeof(Scope[1144][2]) == "function")
	{
		ACCU = Scope[1144][2](a0)
		ACCU = Scope[1145][3](a0)
	}
	else
	{
		ACCU = Scope[1145][2](a0)
	}
	return undefined
}
function func_unknown_507016(a0)
{
	ACCU = Scope[1145][4]["removeAllListeners"]()
	if (typeof(Scope[1144][2]) == "function")
	{
		ACCU = Scope[1144][2](null, a0)
	}
	ACCU = Scope[1145][3](a0)
	return undefined
}
function func_unknown_506664(a0)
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
	r6 = {}
	this["options"] = Object[<invalid-map:69737361](r6, a0)
	ACCU = Scope[1133][6]["validateSocksClientOptions"](a0)
	r3 = this["setState"]
	ACCU = r3(Scope[1133][5]["SocksClientState"]["Created"])
	return this
}
function func_unknown_506577()
{
	return Scope[1133][8]["SocksClientError"]
}
function func_unknown_506073(a0, a1, a2, a3)
{
	r0 = Scope[1133]
	Scope[1147][5] = a0
	Scope[1147][4] = a1
	Scope[1147][3] = a2
	Scope[1147][2] = a3
	Scope[1147][6] = func_unknown_506093
	ACCU = Scope[1147][3]
	if (!Scope[1147][3])
	{
		ACCU = Promise
		Scope[1147][3] = Promise
	}
	r1 = ACCU
	ACCU = r1
	return new r1(func_unknown_506181)
}
function func_unknown_506181(a0, a1)
{
	r0 = Scope[1147]
	Scope[1148][3] = a0
	Scope[1148][2] = a1
	Scope[1148][4] = func_unknown_506197
	Scope[1148][5] = func_unknown_506243
	Scope[1148][6] = func_unknown_506290
	ACCU = Scope[1147][4]
	if (!Scope[1147][4])
	{
		ACCU = []
	}
	r6 = ACCU
	Scope[1147][2] = Scope[1147][2]["apply"](Scope[1147][5], r6)
	r3 = Scope[1147][2]["apply"](Scope[1147][5], r6)
	r2 = r3["next"]
	r2 = r2()
	ACCU = Scope[1148][6](r2)
	return undefined
}
function func_unknown_506290(a0)
{
	if (a0["done"])
	{
		r1 = a0["value"]
		ACCU = Scope[1148][3](r1)
	}
	else
	{
		r2 = a0["value"]
		r1 = Scope[1147][6](r2)
		r0 = r1["then"]
		ACCU = r0(Scope[1148][4], Scope[1148][5])
	}
	return undefined
}
function func_unknown_506243(a0)
{
	r0 = <context>
	try
	{
		r2 = Scope[1147][2]["throw"](a0)
		ACCU = Scope[1148][6](r2)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1148]
		ACCU = Scope[1148][2](Scope[1149][2])
		ACCU = Scope[1148]
	}
	return undefined
}
function func_unknown_506197(a0)
{
	r0 = <context>
	try
	{
		r2 = Scope[1147][2]["next"](a0)
		ACCU = Scope[1148][6](r2)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1148]
		ACCU = Scope[1148][2](Scope[1150][2])
		ACCU = Scope[1148]
	}
	return undefined
}
function func_unknown_506093(a0)
{
	r0 = Scope[1147]
	Scope[1151][2] = a0
	ACCU = Scope[1151][2] instanceof Scope[1147][3]
	if (Scope[1151][2] instanceof Scope[1147][3])
	{
		ACCU = Scope[1151][2]
	}
	else
	{
		ACCU = Scope[1147][3]
		ACCU = new Scope[1147][3](func_unknown_506135)
	}
	return ACCU
}
function func_unknown_506135(a0)
{
	ACCU = a0(Scope[1151][2])
	return undefined
}
function func_unknown_504992()
{
	if (Scope[1][719])
	{
		return Scope[1][718]
	}
	Scope[1][719] = 1
	r4 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][718], r4, {"value": <true})
	Scope[1][718]["ReceiveBuffer"] = undefined
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_505109, null, func_unknown_505196, func_unknown_505224, func_unknown_505587, func_unknown_505726)
	Scope[1][718]["ReceiveBuffer"] = func_unknown_505109
	return Scope[1][718]
}
function func_unknown_505726(a0)
{
	if (a0 > this["offset"])
	{
		r2 = "Attempted to read beyond the bounds of the managed internal data."
		ACCU = Error
		throw new Error(r2)
	}
	r0 = Buffer["allocUnsafe"](a0)
	r3 = this["buffer"]
	r2 = r3[<invalid-map:63696c73]
	r2 = r2(0, a0)
	r1 = r2["copy"]
	ACCU = r1(r0)
	r2 = this["buffer"]
	r1 = r2[<invalid-map:79706f63]
	r5 = (a0 + this["offset"])
	r5 = (r5 - a0)
	r4 = a0
	ACCU = r1(0, r4, r5)
	r2 = this["offset"]
	this["offset"] = (r2 - a0)
	return r0
}
function func_unknown_505587(a0)
{
	if (a0 > this["offset"])
	{
		r1 = "Attempted to read beyond the bounds of the managed internal data."
		ACCU = Error
		throw new Error(r1)
	}
	r1 = this["buffer"]
	r0 = r1[<invalid-map:63696c73]
	return r0(0, a0)
}
function func_unknown_505224(a0)
{
	if (!Buffer["isBuffer"](a0))
	{
		r2 = "Attempted to append a non-buffer instance to ReceiveBuffer."
		ACCU = Error
		throw new Error(r2)
	}
	r1 = this["offset"]
	r1 = (r1 + a0["length"])
	r2 = this["buffer"]
	if (r1 >= r2["length"])
	{
		r0 = this["buffer"]
		r6 = this["buffer"]
		r6 = r6["length"]
		r6 = (r6 + this["originalSize"])
		r7 = this["buffer"]
		r7 = r7["length"]
		r7 = (r7 + a0["length"])
		r4 = <invalid-map:6874614d[<invalid-map:78616d](r6, r7)
		this["buffer"] = Buffer["allocUnsafe"](r4)
		r1 = r0["copy"]
		r3 = this["buffer"]
		ACCU = r1(r3)
	}
	r1 = a0["copy"]
	r3 = this["buffer"]
	r4 = this["offset"]
	ACCU = r1(r3, r4)
	r2 = this["offset"]
	r3 = (r2 + a0["length"])
	this["offset"] = (r2 + a0["length"])
	return r3
}
function func_unknown_505196()
{
	return this["offset"]
}
function func_unknown_505109(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = 4096
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	this["buffer"] = Buffer["allocUnsafe"](r0)
	this["offset"] = 0
	this["originalSize"] = r0
	return undefined
}
function func_unknown_501879()
{
	r5 = Scope[1]
	Scope[1152][2] = null
	Scope[1152][3] = null
	Scope[1152][4] = null
	Scope[1152][5] = null
	Scope[1152][6] = null
	Scope[1152][7] = func_unknown_503431
	Scope[1152][8] = func_unknown_504140
	Scope[1152][9] = func_unknown_504270
	Scope[1152][10] = func_unknown_504427
	if (Scope[1][716])
	{
		return Scope[1][685]
	}
	Scope[1][716] = 1
	r9 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][685], r9, {"value": <true})
	r11 = undefined
	Scope[1][685]["validateSocksClientOptions"] = undefined
	Scope[1][685]["validateSocksClientChainOptions"] = r11
	Scope[1][685]["ipv4ToInt32"] = r11
	Scope[1][685]["int32ToIpv4"] = r11
	Scope[1][685]["ipToBuffer"] = r11
	Scope[1152][2] = Scope[1][688]()
	Scope[1152][3] = Scope[1][684]()
	Scope[1152][4] = Scope[1][25]
	Scope[1152][5] = Scope[1][715]()
	Scope[1152][6] = Scope[1][29]
	Scope[1][685]["validateSocksClientOptions"] = func_unknown_502116
	Scope[1][685]["validateSocksClientChainOptions"] = func_unknown_502833
	Scope[1][685]["ipv4ToInt32"] = func_unknown_504472
	Scope[1][685]["int32ToIpv4"] = func_unknown_504568
	Scope[1][685]["ipToBuffer"] = func_unknown_504677
	return Scope[1][685]
}
function func_unknown_504677(a0)
{
	if (Scope[1152][6]["isIPv4"](a0))
	{
		ACCU = Scope[1152][5]["Address4"]
		r1 = new Scope[1152][5]["Address4"](r0)
		r4 = r1["toArray"]
		r4 = r4()
		return Buffer["from"](r4)
	}
	if (Scope[1152][6]["isIPv6"](a0))
	{
		ACCU = Scope[1152][5]["Address6"]
		r0 = new Scope[1152][5]["Address6"](r0)
		r7 = r0["canonicalForm"]
		r7 = r7()
		r6 = r7[<invalid-map:696c7073]
		r8 = ":"
		r6 = r6(r8)
		r5 = r6[<invalid-map:70616d]
		r5 = r5(func_unknown_504854)
		r4 = r5[<invalid-map:6e696f6a]
		r6 = ""
		r4 = r4(r6)
		r5 = "hex"
		return Buffer["from"](r4, r5)
	}
	r3 = "Invalid IP address format"
	ACCU = Error
	throw new Error(r3)
}
function func_unknown_504854(a0)
{
	r0 = a0[<invalid-map:53646170]
	r3 = "0"
	return r0(4, r3)
}
function func_unknown_504568(a0)
{
	r0 = ((a0 >>> 24) & 255)
	r1 = ((a0 >>> 16) & 255)
	r2 = ((a0 >>> 8) & 255)
	r3 = (a0 & 255)
	[0, 0, 0, 0][0] = r0
	[0, 0, 0, 0][1] = r1
	[0, 0, 0, 0][2] = r2
	[0, 0, 0, 0][3] = r3
	r6 = "."
	return [0, 0, 0, 0][<invalid-map:6e696f6a](r6)
}
function func_unknown_504472(a0)
{
	ACCU = Scope[1152][5]["Address4"]
	r2 = new Scope[1152][5]["Address4"](r0)
	r1 = r2["toArray"]
	r1 = r1()
	r0 = r1[<invalid-map:75646572]
	return (r0(func_unknown_504518, 0) >>> 0)
}
function func_unknown_504518(a0, a1)
{
	r0 = (a0 << 8)
	return (r0 + a1)
}
function func_unknown_504427(a0)
{
	ACCU = typeof(a0) == "number"
	if (typeof(a0) == "number")
	{
		ACCU = a0 > 0
	}
	return ACCU
}
function func_unknown_504270(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = typeof(a0["host"]) == "string"
		if (!typeof(a0["host"]) == "string")
		{
			ACCU = typeof(a0["ipaddress"]) == "string"
		}
		if (ACCU)
		{
			if (typeof(a0["port"]) == "number")
			{
				r0 = a0["port"]
				if (r0 >= 0)
				{
					r0 = a0["port"]
					if (r0 <= 65535)
					{
						r0 = a0["type"]
						if (!r0 === 4)
						{
							r0 = a0["type"]
							ACCU = r0 === 5
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_504140(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = typeof(a0["host"]) == "string"
		if (typeof(a0["host"]) == "string")
		{
			r2 = a0["host"]
			r0 = Buffer["byteLength"](r2)
			if (r0 < 256)
			{
				if (typeof(a0["port"]) == "number")
				{
					r0 = a0["port"]
					if (r0 >= 0)
					{
						r0 = a0["port"]
						ACCU = r0 <= 65535
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_503431(a0, a1)
{
	if (!a0["custom_auth_method"] == undefined)
	{
		r0 = a0["custom_auth_method"]
		if (r0 < Scope[1152][3]["SOCKS5_CUSTOM_AUTH_START"])
		r0 = a0["custom_auth_method"]
			|| (r0 > Scope[1152][3]["SOCKS5_CUSTOM_AUTH_END"])
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			r2 = a1
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsCustomAuthRange"], r2)
		}
		if (a0["custom_auth_request_handler"] == undefined)
			|| (!typeof(a0["custom_auth_request_handler"]) == "function")
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			r2 = a1
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsCustomAuthOptions"], r2)
		}
		if (a0["custom_auth_response_size"] == undefined)
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			r2 = a1
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsCustomAuthOptions"], r2)
		}
		if (a0["custom_auth_response_handler"] == undefined)
			|| (!typeof(a0["custom_auth_response_handler"]) == "function")
		{
			ACCU = Scope[1152][2]["SocksClientError"]
			r2 = a1
			throw new Scope[1152][2]["SocksClientError"](Scope[1152][3]["ERRORS"]["InvalidSocksClientOptionsCustomAuthOptions"], r2)
		}
	}
	return undefined
}
