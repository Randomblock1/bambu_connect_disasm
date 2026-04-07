function func_unknown_482915(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_482841(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_482749(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_482532(a0, a1, a2, a3)
{
	r1 = Scope[1166]
	Scope[1168][3] = a1
	Scope[1168][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[1168][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[1168][3], Scope[1168][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[1168][3], Scope[1168][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[1168][3], Scope[1168][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[1168][3]["__esModule"])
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
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_482693
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_482693()
{
	return Scope[1168][3][Scope[1168][2]]
}
function func_unknown_482218()
{
	if (Scope[1][698])
	{
		return Scope[1][697]
	}
	Scope[1][698] = 1
	r4 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][697], r4, {"value": <true})
	Scope[1][697]["AddressError"] = undefined
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_482348, Error)
	Scope[1][697]["AddressError"] = func_unknown_482348
	return Scope[1][697]
}
function func_unknown_482348(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["name"] = "AddressError"
	this["parseMessage"] = a1
	return this
}
function func_unknown_481827()
{
	if (!Scope[1][695])
	{
		Scope[1][695] = 1
		r3 = "__esModule"
		ACCU = Object["defineProperty"](Scope[1][694], r3, {"value": <true})
		r4 = undefined
		Scope[1][694]["BITS"] = undefined
		Scope[1][694]["GROUPS"] = r4
		Scope[1][694]["RE_ADDRESS"] = r4
		Scope[1][694]["RE_SUBNET_STRING"] = r4
		Scope[1][694]["BITS"] = 32
		Scope[1][694]["GROUPS"] = 4
		Scope[1][694]["RE_ADDRESS"] = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/g
		r1 = /\/\d{1,2}$/
		Scope[1][694]["RE_SUBNET_STRING"] = /\/\d{1,2}$/
		ACCU = r1
	}
	return Scope[1][694]
}
function func_unknown_481181()
{
	r4 = Scope[1]
	Scope[1169][2] = func_unknown_481618
	if (Scope[1][692])
	{
		return Scope[1][691]
	}
	Scope[1][692] = 1
	r8 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][691], r8, {"value": <true})
	Scope[1][691]["isInSubnet"] = func_unknown_481355
	Scope[1][691]["isCorrect"] = func_unknown_481443
	Scope[1][691]["numberToPaddedHex"] = Scope[1169][2]
	Scope[1][691]["stringToPaddedHex"] = func_unknown_481670
	Scope[1][691]["testBit"] = func_unknown_481709
	return Scope[1][691]
}
function func_unknown_481709(a0, a1)
{
	r0 = a0["length"]
	if (a1 > r0)
	{
		return false
	}
	r1 = (r0 - a1)
	r2 = a0[<invalid-map:73627573]
	r5 = (r1 + 1)
	r2 = r2(r1, r5)
	return r2 === "1"
}
function func_unknown_481670(a0)
{
	r1 = <invalid-map:73726170(a0, 10)
	return Scope[1169][2](r1)
}
function func_unknown_481618(a0)
{
	r1 = a0["toString"]
	r1 = r1(16)
	r0 = r1[<invalid-map:53646170]
	r3 = "0"
	return r0(2, r3)
}
function func_unknown_481443(a0)
{
	r0 = Scope[1169]
	Scope[1170][2] = a0
	return func_unknown_481462
}
function func_unknown_481462()
{
	r0 = this["addressMinusSuffix"]
	r1 = this["correctForm"]
	ACCU = r0 === r1()
	if (!r0 === r1())
	{
		ACCU = false
	}
	else
	{
		r0 = this["subnetMask"]
		if (r0 === Scope[1170][2])
		ACCU = this["parsedSubnet"]
			&& (!this["parsedSubnet"])
		{
			ACCU = true
		}
		else
		{
			r0 = this["parsedSubnet"]
			r2 = this["subnetMask"]
			ACCU = r0 === String(r2)
		}
	}
	return ACCU
}
function func_unknown_481355(a0)
{
	r0 = this["subnetMask"]
	ACCU = r0 < a0["subnetMask"]
	if (r0 < a0["subnetMask"])
	{
		ACCU = false
	}
	else
	{
		r0 = this["mask"]
		r2 = a0["subnetMask"]
		r0 = r0(r2)
		r1 = a0["mask"]
		ACCU = r0 === r1()
	}
	return ACCU
}
function func_unknown_480805()
{
	if (Scope[1][687])
	{
		return Scope[1][686]
	}
	Scope[1][687] = 1
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][686], r5, {"value": <true})
	r4 = undefined
	Scope[1][686]["SocksClientError"] = undefined
	Scope[1][686]["shuffleArray"] = r4
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_480955, Error)
	Scope[1][686]["SocksClientError"] = func_unknown_480955
	Scope[1][686]["shuffleArray"] = func_unknown_481018
	return Scope[1][686]
}
function func_unknown_480955(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["options"] = a1
	return this
}
function func_unknown_481018(a0)
{
	r0 = (a0["length"] - 1)
	while (true)
	{
		if (!r0 > 0) break
		r4 = <invalid-map:6874614d[<invalid-map:646e6172]()
		r4 = (r4 * (r0 + 1))
		r1 = <invalid-map:6874614d["floor"](r4)
		[0, 0][0] = a0[r1]
		[0, 0][1] = a0[r0]
		r4 = GetIterator([0, 0])
		r3 = r4["next"]
		r5 = false
		ACCU = null
		r8 = null
		r9 = <context>
		try
		{
			r11 = a0
			r12 = r0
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
				r11[r12] = undefined
				r13 = a0
				r14 = r1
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
					r13[r14] = undefined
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
			r15 = <context>
			try
			{
				if (!r4["return"] == undefined)
				{
					r16 = r4["return"]
					ACCU = r16()
				}
				catch {}
			}
		}
		if (!r6 === 0) continue
		ACCU = r8
		throw r7
		r0--
		r0 = r0
	}
	return undefined
}
function func_unknown_475975()
{
	if (Scope[1][683])
	{
		return Scope[1][682]
	}
	Scope[1][683] = 1
	r15 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][682], r15, {"value": <true})
	r24 = undefined
	Scope[1][682]["DEFAULT_TIMEOUT"] = undefined
	Scope[1][682]["ERRORS"] = r24
	Scope[1][682]["SocksCommand"] = r24
	Scope[1][682]["Socks4Response"] = r24
	Scope[1][682]["Socks5Auth"] = r24
	Scope[1][682]["Socks5HostType"] = r24
	Scope[1][682]["Socks5Response"] = r24
	Scope[1][682]["SocksClientState"] = r24
	Scope[1][682]["SOCKS_INCOMING_PACKET_SIZES"] = r24
	Scope[1][682]["SOCKS5_CUSTOM_AUTH_START"] = r24
	Scope[1][682]["SOCKS5_CUSTOM_AUTH_END"] = r24
	Scope[1][682]["SOCKS5_NO_ACCEPTABLE_AUTH"] = r24
	Scope[1][682]["DEFAULT_TIMEOUT"] = 30000
	Scope[1][682]["ERRORS"] = {"InvalidSocksCommand": "An invalid SOCKS command was provided. Valid options are connect, bind, and associate.", "InvalidSocksCommandForOperation": "An invalid SOCKS command was provided. Only a subset of commands are supported for this operation.", "InvalidSocksCommandChain": "An invalid SOCKS command was provided. Chaining currently only supports the connect command.", "InvalidSocksClientOptionsDestination": "An invalid destination host was provided.", "InvalidSocksClientOptionsExistingSocket": "An invalid existing socket was provided. This should be an instance of stream.Duplex.", "InvalidSocksClientOptionsProxy": "Invalid SOCKS proxy details were provided.", "InvalidSocksClientOptionsTimeout": "An invalid timeout value was provided. Please enter a value above 0 (in ms).", "InvalidSocksClientOptionsProxiesLength": "At least two socks proxies must be provided for chaining.", "InvalidSocksClientOptionsCustomAuthRange": "Custom auth must be a value between 0x80 and 0xFE.", "InvalidSocksClientOptionsCustomAuthOptions": "When a custom_auth_method is provided, custom_auth_request_handler, custom_auth_response_size, and custom_auth_response_handler must also be provided and valid.", "NegotiationError": "Negotiation error", "SocketClosed": "Socket closed", "ProxyConnectionTimedOut": "Proxy connection timed out", "InternalError": "SocksClient internal error (this should not happen)", "InvalidSocks4HandshakeResponse": "Received invalid Socks4 handshake response", "Socks4ProxyRejectedConnection": "Socks4 Proxy rejected connection", "InvalidSocks4IncomingConnectionResponse": "Socks4 invalid incoming connection response", "Socks4ProxyRejectedIncomingBoundConnection": "Socks4 Proxy rejected incoming bound connection", "InvalidSocks5InitialHandshakeResponse": "Received invalid Socks5 initial handshake response", "InvalidSocks5IntiailHandshakeSocksVersion": "Received invalid Socks5 initial handshake (invalid socks version)", "InvalidSocks5InitialHandshakeNoAcceptedAuthType": "Received invalid Socks5 initial handshake (no accepted authentication type)", "InvalidSocks5InitialHandshakeUnknownAuthType": "Received invalid Socks5 initial handshake (unknown authentication type)", "Socks5AuthenticationFailed": "Socks5 Authentication failed", "InvalidSocks5FinalHandshake": "Received invalid Socks5 final handshake response", "InvalidSocks5FinalHandshakeRejected": "Socks5 proxy rejected connection", "InvalidSocks5IncomingConnectionResponse": "Received invalid Socks5 incoming connection response", "Socks5ProxyRejectedIncomingBoundConnection": "Socks5 Proxy rejected incoming bound connection"}
	{"Socks5InitialHandshakeResponse": 2, "Socks5UserPassAuthenticationResponse": 2, "Socks5ResponseHeader": 5, "Socks5ResponseIPv4": 10, "Socks5ResponseIPv6": 22, "Socks5ResponseHostname": <uninitialized_value, "Socks4Response": 8}["Socks5ResponseHostname"] = func_unknown_479036
	Scope[1][682]["SOCKS_INCOMING_PACKET_SIZES"] = {"Socks5InitialHandshakeResponse": 2, "Socks5UserPassAuthenticationResponse": 2, "Socks5ResponseHeader": 5, "Socks5ResponseIPv4": 10, "Socks5ResponseIPv6": 22, "Socks5ResponseHostname": <uninitialized_value, "Socks4Response": 8}
	ACCU = r3
	if (!r3)
	{
		r3 = {}
		Scope[1][682]["SocksCommand"] = {}
		ACCU = r3
	}
	r13 = ACCU
	ACCU = func_unknown_479109(r13)
	ACCU = r4
	if (!r4)
	{
		r4 = {}
		Scope[1][682]["Socks4Response"] = {}
		ACCU = r4
	}
	r13 = ACCU
	ACCU = func_unknown_479230(r13)
	ACCU = r5
	if (!r5)
	{
		r5 = {}
		Scope[1][682]["Socks5Auth"] = {}
		ACCU = r5
	}
	r13 = ACCU
	ACCU = func_unknown_479396(r13)
	Scope[1][682]["SOCKS5_CUSTOM_AUTH_START"] = 128
	Scope[1][682]["SOCKS5_CUSTOM_AUTH_END"] = 254
	Scope[1][682]["SOCKS5_NO_ACCEPTABLE_AUTH"] = 255
	ACCU = r9
	if (!r9)
	{
		r9 = {}
		Scope[1][682]["Socks5Response"] = {}
		ACCU = r9
	}
	r13 = ACCU
	ACCU = func_unknown_479640(r13)
	ACCU = r10
	if (!r10)
	{
		r10 = {}
		Scope[1][682]["Socks5HostType"] = {}
		ACCU = r10
	}
	r13 = ACCU
	ACCU = func_unknown_480033(r13)
	ACCU = r11
	if (!r11)
	{
		r11 = {}
		Scope[1][682]["SocksClientState"] = {}
		ACCU = r11
	}
	r13 = ACCU
	ACCU = func_unknown_480154(r13)
	return Scope[1][682]
}
function func_unknown_480154(a0)
{
	a0["Created"] = 0
	a0[0] = "Created"
	a0["Connecting"] = 1
	a0[1] = "Connecting"
	a0["Connected"] = 2
	a0[2] = "Connected"
	a0["SentInitialHandshake"] = 3
	a0[3] = "SentInitialHandshake"
	a0["ReceivedInitialHandshakeResponse"] = 4
	a0[4] = "ReceivedInitialHandshakeResponse"
	a0["SentAuthentication"] = 5
	a0[5] = "SentAuthentication"
	a0["ReceivedAuthenticationResponse"] = 6
	a0[6] = "ReceivedAuthenticationResponse"
	a0["SentFinalHandshake"] = 7
	a0[7] = "SentFinalHandshake"
	a0["ReceivedFinalResponse"] = 8
	a0[8] = "ReceivedFinalResponse"
	a0["BoundWaitingForConnection"] = 9
	a0[9] = "BoundWaitingForConnection"
	a0["Established"] = 10
	a0[10] = "Established"
	a0["Disconnected"] = 11
	a0[11] = "Disconnected"
	a0["Error"] = 99
	a0[99] = "Error"
	return undefined
}
function func_unknown_480033(a0)
{
	a0["IPv4"] = 1
	a0[1] = "IPv4"
	a0["Hostname"] = 3
	a0[3] = "Hostname"
	a0["IPv6"] = 4
	a0[4] = "IPv6"
	return undefined
}
function func_unknown_479640(a0)
{
	a0["Granted"] = 0
	a0[0] = "Granted"
	a0["Failure"] = 1
	a0[1] = "Failure"
	a0["NotAllowed"] = 2
	a0[2] = "NotAllowed"
	a0["NetworkUnreachable"] = 3
	a0[3] = "NetworkUnreachable"
	a0["HostUnreachable"] = 4
	a0[4] = "HostUnreachable"
	a0["ConnectionRefused"] = 5
	a0[5] = "ConnectionRefused"
	a0["TTLExpired"] = 6
	a0[6] = "TTLExpired"
	a0["CommandNotSupported"] = 7
	a0[7] = "CommandNotSupported"
	a0["AddressNotSupported"] = 8
	a0[8] = "AddressNotSupported"
	return undefined
}
function func_unknown_479396(a0)
{
	a0["NoAuth"] = 0
	a0[0] = "NoAuth"
	a0["GSSApi"] = 1
	a0[1] = "GSSApi"
	a0["UserPass"] = 2
	a0[2] = "UserPass"
	return undefined
}
function func_unknown_479230(a0)
{
	a0["Granted"] = 90
	a0[90] = "Granted"
	a0["Failed"] = 91
	a0[91] = "Failed"
	a0["Rejected"] = 92
	a0[92] = "Rejected"
	a0["RejectedIdent"] = 93
	a0[93] = "RejectedIdent"
	return undefined
}
function func_unknown_479109(a0)
{
	a0["connect"] = 1
	a0[1] = "connect"
	a0["bind"] = 2
	a0[2] = "bind"
	a0["associate"] = 3
	a0[3] = "associate"
	return undefined
}
function func_unknown_479036(a0)
{
	return (a0 + 7)
}
function func_unknown_465390()
{
	r1 = Scope[1]
	Scope[1171][2] = null
	Scope[1171][3] = null
	Scope[1171][4] = null
	if (Scope[1][680])
	{
		return Scope[1][676]
	}
	Scope[1][680] = 1
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][676], r5, {"value": <true})
	Scope[1171][2] = Scope[1][679]()
	Scope[1171][3] = 4096
	Scope[1171][4] = "utf8"
	r2 = Scope[1171]
	Scope[1172][2] = null
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_465512, null, func_unknown_466131, func_unknown_466191, func_unknown_466252, func_unknown_466302, func_unknown_466390, func_unknown_466465, func_unknown_466543, func_unknown_466621, func_unknown_466699, func_unknown_466780, func_unknown_466910, func_unknown_467035, func_unknown_467120, func_unknown_467203, func_unknown_467289, func_unknown_467375, func_unknown_467461, func_unknown_467547, func_unknown_467633, func_unknown_467719, func_unknown_467805, func_unknown_467894, func_unknown_468033, func_unknown_468172, func_unknown_468311, func_unknown_468444, func_unknown_468521, func_unknown_468601, func_unknown_468681, func_unknown_468761, func_unknown_468844, func_unknown_468977, func_unknown_469105, func_unknown_469187, func_unknown_469272, func_unknown_469360, func_unknown_469448, func_unknown_469536, func_unknown_469624, func_unknown_469712, func_unknown_469800, func_unknown_469888, func_unknown_469979, func_unknown_470121, func_unknown_470263, func_unknown_470405, func_unknown_470542, func_unknown_470620, func_unknown_470699, func_unknown_470785, func_unknown_470871, func_unknown_470957, func_unknown_471043, func_unknown_471123, func_unknown_471204, func_unknown_471292, func_unknown_471380, func_unknown_471468, func_unknown_471553, func_unknown_471852, func_unknown_471929, func_unknown_471985, func_unknown_472234, func_unknown_472345, func_unknown_472465, func_unknown_472668, func_unknown_472741, func_unknown_472793, func_unknown_472980, func_unknown_473087, func_unknown_473235, func_unknown_473312, func_unknown_473365, func_unknown_473406, func_unknown_473494, func_unknown_473537, func_unknown_473623, func_unknown_473660, func_unknown_473718, func_unknown_473747, func_unknown_473797, func_unknown_473915, func_unknown_473956, func_unknown_474371, func_unknown_474677, func_unknown_474841, func_unknown_475035, func_unknown_475164, func_unknown_475315, func_unknown_475476, func_unknown_475608)
	Scope[1172][2] = func_unknown_465512
	Scope[1][676]["SmartBuffer"] = Scope[1171]
	return Scope[1][676]
}
function func_unknown_475608(a0, a1, a2, a3)
{
	if (typeof(a3) == "number")
	{
		if (a3 < 0)
		{
			ACCU = Error
			throw new Error(Scope[1171][2]["ERRORS"]["INVALID_WRITE_BEYOND_BOUNDS"])
		}
		ACCU = Scope[1171][2]["checkOffsetValue"](a3)
	}
	ACCU = typeof(a3) == "number"
	if (typeof(a3) == "number")
	{
		ACCU = a3
	}
	else
	{
		ACCU = this["_writeOffset"]
	}
	r0 = ACCU
	r1 = this["_ensureWriteable"]
	ACCU = r1(a1, r0)
	r1 = a0[<invalid-map:6c6c6163]
	r3 = this["_buff"]
	r2 = a0
	r4 = a2
	r5 = r0
	ACCU = r1(r3, r4, r5)
	if (typeof(a3) == "number")
	{
		r4 = this["_writeOffset"]
		r5 = (r0 + a1)
		r2 = <invalid-map:6874614d[<invalid-map:78616d](r4, r5)
		this["_writeOffset"] = <invalid-map:6874614d[<invalid-map:78616d](r4, r5)
		ACCU = r2
	}
	else
	{
		r2 = this["_writeOffset"]
		r3 = (r2 + a1)
		this["_writeOffset"] = (r2 + a1)
		ACCU = r3
	}
	return this
}
function func_unknown_475476(a0, a1, a2, a3)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a3)
	r0 = this["ensureInsertable"]
	ACCU = r0(a1, a3)
	r0 = a0[<invalid-map:6c6c6163]
	r2 = this["_buff"]
	r1 = a0
	r3 = a2
	r4 = a3
	ACCU = r0(r2, r3, r4)
	r1 = this["_writeOffset"]
	this["_writeOffset"] = (r1 + a1)
	return this
}
function func_unknown_475315(a0, a1, a2)
{
	r1 = this["ensureReadable"]
	ACCU = r1(a1, a2)
	r1 = a0[<invalid-map:6c6c6163]
	r3 = this["_buff"]
	ACCU = typeof(a2) == "number"
	r2 = a0
	if (typeof(a2) == "number")
	{
		ACCU = a2
	}
	else
	{
		ACCU = this["_readOffset"]
	}
	r4 = ACCU
	r0 = r1(r3, r4)
	if (typeof(a2) == "undefined")
	{
		r2 = this["_readOffset"]
		r3 = (r2 + a1)
		this["_readOffset"] = (r2 + a1)
		ACCU = r3
	}
	return r0
}
function func_unknown_475164(a0)
{
	r3 = this["_buff"]
	r0 = r3["length"]
	if (a0 > r0)
	{
		r1 = this["_buff"]
		r2 = (((r0 * 3) / 2) + 1)
		if (r2 < a0)
		{
			r2 = a0
			ACCU = r2
		}
		this["_buff"] = Buffer["allocUnsafe"](r2)
		r3 = r1["copy"]
		r5 = this["_buff"]
		r4 = r1
		r8 = r0
		ACCU = r3(r5, 0, 0, r8)
	}
	return undefined
}
function func_unknown_475035(a0, a1)
{
	ACCU = typeof(a1) == "number"
	if (typeof(a1) == "number")
	{
		ACCU = a1
	}
	else
	{
		ACCU = this["_writeOffset"]
	}
	r0 = ACCU
	r1 = this["_ensureCapacity"]
	r3 = (r0 + a0)
	ACCU = r1(r3)
	r1 = (r0 + a0)
	if (r1 > this["length"])
	{
		r2 = (r0 + a0)
		this["length"] = (r0 + a0)
		ACCU = r2
	}
	return undefined
}
function func_unknown_474841(a0, a1)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a1)
	r0 = this["_ensureCapacity"]
	r2 = this["length"]
	r2 = (r2 + a0)
	ACCU = r0(r2)
	if (a1 < this["length"])
	{
		r1 = this["_buff"]
		r0 = r1["copy"]
		r2 = this["_buff"]
		r3 = (a1 + a0)
		r5 = this["_buff"]
		r5 = r5["length"]
		r4 = a1
		ACCU = r0(r2, r3, r4, r5)
	}
	r0 = (a1 + a0)
	if (r0 > this["length"])
	{
		r1 = (a1 + a0)
		this["length"] = (a1 + a0)
		ACCU = r1
	}
	else
	{
		r1 = this["length"]
		r2 = (r1 + a0)
		this["length"] = (r1 + a0)
		ACCU = r2
	}
	return undefined
}
function func_unknown_474677(a0, a1)
{
	r0 = this["_readOffset"]
	r1 = typeof(a1)
	if (r1 < "u")
	{
		ACCU = Scope[1171][2]["checkOffsetValue"](a1)
		r0 = a1
		ACCU = r0
	}
	if (r0 < 0)
	r1 = (r0 + a0)
		|| (r1 > this["length"])
	{
		ACCU = Error
		throw new Error(Scope[1171][2]["ERRORS"]["INVALID_READ_BEYOND_BOUNDS"])
	}
	return undefined
}
function func_unknown_474371(a0, a1, a2)
{
	ACCU = typeof(a2) == "number"
	if (typeof(a2) == "number")
	{
		ACCU = a2
	}
	else
	{
		ACCU = this["_writeOffset"]
	}
	r0 = ACCU
	if (a1)
	{
		r1 = this["ensureInsertable"]
		r3 = a0["length"]
		ACCU = r1(r3, r0)
	}
	else
	{
		r1 = this["_ensureWriteable"]
		r3 = a0["length"]
		ACCU = r1(r3, r0)
	}
	r1 = a0["copy"]
	r3 = this["_buff"]
	ACCU = r1(r3, r0)
	if (a1)
	{
		r2 = this["_writeOffset"]
		r3 = (r2 + a0["length"])
		this["_writeOffset"] = (r2 + a0["length"])
		ACCU = r3
	}
	else
	{
		if (typeof(a2) == "number")
		{
			r4 = this["_writeOffset"]
			r5 = (r0 + a0["length"])
			r2 = <invalid-map:6874614d[<invalid-map:78616d](r4, r5)
			this["_writeOffset"] = <invalid-map:6874614d[<invalid-map:78616d](r4, r5)
			ACCU = r2
		}
		else
		{
			r2 = this["_writeOffset"]
			r3 = (r2 + a0["length"])
			this["_writeOffset"] = (r2 + a0["length"])
			ACCU = r3
		}
	}
	return this
}
function func_unknown_473956(a0, a1, a2, a3)
{
	r0 = this["_writeOffset"]
	r1 = this["_encoding"]
	if (typeof(a2) == "number")
	{
		r0 = a2
		ACCU = r0
	}
	else
	{
		if (typeof(a2) == "string")
		{
			ACCU = Scope[1171][2]["checkEncoding"](a2)
			r1 = a2
			ACCU = r1
		}
	}
	if (typeof(a3) == "string")
	{
		ACCU = Scope[1171][2]["checkEncoding"](a3)
		r1 = a3
		ACCU = r1
	}
	r2 = Buffer["byteLength"](a0, r1)
	if (a1)
	{
		r3 = this["ensureInsertable"]
		ACCU = r3(r2, r0)
	}
	else
	{
		r3 = this["_ensureWriteable"]
		ACCU = r3(r2, r0)
	}
	r4 = this["_buff"]
	r3 = r4[<undefined]
	r5 = a0
	r6 = r0
	r7 = r2
	r8 = r1
	ACCU = r3(r5, r6, r7, r8)
	if (a1)
	{
		r4 = this["_writeOffset"]
		r5 = (r4 + r2)
		this["_writeOffset"] = (r4 + r2)
		ACCU = r5
	}
	else
	{
		if (typeof(a2) == "number")
		{
			r6 = this["_writeOffset"]
			r7 = (r0 + r2)
			r4 = <invalid-map:6874614d[<invalid-map:78616d](r6, r7)
			this["_writeOffset"] = <invalid-map:6874614d[<invalid-map:78616d](r6, r7)
			ACCU = r4
		}
		else
		{
			r4 = this["_writeOffset"]
			r5 = (r4 + r2)
			this["_writeOffset"] = (r4 + r2)
			ACCU = r5
		}
	}
	return this
}
function func_unknown_473915()
{
	r0 = this[<invalid-map:61656c63]
	ACCU = r0()
	return this
}
function func_unknown_473797(a0)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = a0
	}
	else
	{
		ACCU = this["_encoding"]
	}
	r0 = ACCU
	ACCU = Scope[1171][2]["checkEncoding"](r0)
	r2 = this["_buff"]
	r1 = r2["toString"]
	r5 = this["length"]
	r3 = r0
	return r1(r3, 0, r5)
}
function func_unknown_473747()
{
	r1 = this["_buff"]
	r0 = r1[<invalid-map:63696c73]
	r3 = this["length"]
	return r0(0, r3)
}
function func_unknown_473718()
{
	return this["_buff"]
}
function func_unknown_473660(a0)
{
	ACCU = Scope[1171][2]["checkEncoding"](a0)
	this["_encoding"] = a0
	return undefined
}
function func_unknown_473623()
{
	return this["_encoding"]
}
function func_unknown_473537(a0)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a0)
	ACCU = Scope[1171][2]["checkTargetOffset"](a0, this)
	this["_writeOffset"] = a0
	return undefined
}
function func_unknown_473494()
{
	return this["_writeOffset"]
}
function func_unknown_473406(a0)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a0)
	ACCU = Scope[1171][2]["checkTargetOffset"](a0, this)
	this["_readOffset"] = a0
	return undefined
}
function func_unknown_473365()
{
	return this["_readOffset"]
}
function func_unknown_473312()
{
	r0 = this["length"]
	return (r0 - this["_readOffset"])
}
function func_unknown_473235()
{
	this["_writeOffset"] = 0
	this["_readOffset"] = 0
	this["length"] = 0
	return this
}
function func_unknown_473087(a0, a1)
{
	r0 = typeof(a1)
	if (r0 < "u")
	{
		ACCU = Scope[1171][2]["checkOffsetValue"](a1)
	}
	r0 = this["writeBuffer"]
	ACCU = r0(a0, a1)
	r0 = this["writeUInt8"]
	ACCU = typeof(a1) == "number"
	r1 = this
	if (typeof(a1) == "number")
	{
		ACCU = (a1 + a0["length"])
	}
	else
	{
		ACCU = this["_writeOffset"]
	}
	r3 = ACCU
	ACCU = r0(0, r3)
	return this
}
function func_unknown_472980(a0, a1)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a1)
	r0 = this["insertBuffer"]
	ACCU = r0(a0, a1)
	r0 = this["insertUInt8"]
	r3 = (a1 + a0["length"])
	ACCU = r0(0, r3)
	return this
}
function func_unknown_472793()
{
	r0 = this["length"]
	r2 = this["_readOffset"]
	while (true)
	{
		if (!r2 < this["length"]) break
		r3 = this["_buff"]
		r3 = r3[r2]
		if (!r3 === 0) continue
		r0 = r2
		ACCU = r0
		break
		r2++
		r2 = r2
	}
	r4 = this["_buff"]
	r3 = r4[<invalid-map:63696c73]
	r5 = this["_readOffset"]
	r1 = r3(r5, r0)
	this["_readOffset"] = (r0 + 1)
	return r1
}
function func_unknown_472741(a0, a1)
{
	r0 = this["_handleBuffer"]
	r1 = this
	r2 = a0
	r4 = a1
	return r0(r2, false, r4)
}
function func_unknown_472668(a0, a1)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a1)
	r0 = this["_handleBuffer"]
	r1 = this
	r2 = a0
	r4 = a1
	return r0(r2, true, r4)
}
function func_unknown_472465(a0)
{
	r3 = typeof(a0)
	if (r3 < "u")
	{
		ACCU = Scope[1171][2]["checkLengthValue"](a0)
	}
	ACCU = typeof(a0) == "number"
	if (typeof(a0) == "number")
	{
		ACCU = a0
	}
	else
	{
		ACCU = this["length"]
	}
	r0 = ACCU
	r5 = this["length"]
	r6 = this["_readOffset"]
	r6 = (r6 + r0)
	r1 = <invalid-map:6874614d[<invalid-map:6e696d](r5, r6)
	r4 = this["_buff"]
	r3 = r4[<invalid-map:63696c73]
	r5 = this["_readOffset"]
	r2 = r3(r5, r1)
	this["_readOffset"] = r1
	return r2
}
function func_unknown_472345(a0, a1, a2)
{
	r0 = this["writeString"]
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	ACCU = r0(r2, r3, r4)
	r0 = this["writeUInt8"]
	ACCU = typeof(a1) == "number"
	r1 = this
	if (typeof(a1) == "number")
	{
		ACCU = (a1 + a0["length"])
	}
	else
	{
		ACCU = this["writeOffset"]
	}
	r3 = ACCU
	ACCU = r0(0, r3)
	return this
}
function func_unknown_472234(a0, a1, a2)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a1)
	r0 = this["insertString"]
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	ACCU = r0(r2, r3, r4)
	r0 = this["insertUInt8"]
	r3 = (a1 + a0["length"])
	ACCU = r0(0, r3)
	return this
}
function func_unknown_471985(a0)
{
	r3 = typeof(a0)
	if (r3 < "u")
	{
		ACCU = Scope[1171][2]["checkEncoding"](a0)
	}
	r0 = this["length"]
	r2 = this["_readOffset"]
	while (true)
	{
		if (!r2 < this["length"]) break
		r3 = this["_buff"]
		r3 = r3[r2]
		if (!r3 === 0) continue
		r0 = r2
		ACCU = r0
		break
		r2++
		r2 = r2
	}
	r4 = this["_buff"]
	r3 = r4[<invalid-map:63696c73]
	r5 = this["_readOffset"]
	r1 = r3(r5, r0)
	this["_readOffset"] = (r0 + 1)
	r3 = r1["toString"]
	ACCU = a0
	r4 = r1
	if (!a0)
	{
		ACCU = this["_encoding"]
	}
	r5 = ACCU
	return r3(r5)
}
function func_unknown_471929(a0, a1, a2)
{
	r0 = this["_handleString"]
	r1 = this
	r2 = a0
	r4 = a1
	r5 = a2
	return r0(r2, false, r4, r5)
}
function func_unknown_471852(a0, a1, a2)
{
	ACCU = Scope[1171][2]["checkOffsetValue"](a1)
	r0 = this["_handleString"]
	r1 = this
	r2 = a0
	r4 = a1
	r5 = a2
	return r0(r2, true, r4, r5)
}
function func_unknown_471553(a0, a1)
{
	r0 = undefined
	if (typeof(a0) == "number")
	{
		ACCU = Scope[1171][2]["checkLengthValue"](a0)
		r5 = this["length"]
		r5 = (r5 - this["_readOffset"])
		r0 = <invalid-map:6874614d[<invalid-map:6e696d](a0, r5)
	}
	else
	{
		a1 = a0
		r2 = this["length"]
		r0 = (r2 - this["_readOffset"])
	}
	r2 = typeof(a1)
	if (r2 < "u")
	{
		ACCU = Scope[1171][2]["checkEncoding"](a1)
	}
	r4 = this["_buff"]
	r3 = r4[<invalid-map:63696c73]
	r5 = this["_readOffset"]
	r6 = this["_readOffset"]
	r6 = (r6 + r0)
	r3 = r3(r5, r6)
	r2 = r3["toString"]
	ACCU = a1
	if (!a1)
	{
		ACCU = this["_encoding"]
	}
	r4 = ACCU
	r1 = r2(r4)
	r3 = this["_readOffset"]
	this["_readOffset"] = (r3 + r0)
	return r1
}
function func_unknown_471468(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeDoubleLE"], 8, r4, r5)
}
function func_unknown_471380(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeDoubleLE"], 8, r4, r5)
}
function func_unknown_471292(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeDoubleBE"], 8, r4, r5)
}
function func_unknown_471204(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeDoubleBE"], 8, r4, r5)
}
function func_unknown_471123(a0)
{
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readDoubleLE"], 8, r4)
}
function func_unknown_471043(a0)
{
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readDoubleBE"], 8, r4)
}
function func_unknown_470957(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeFloatLE"], 4, r4, r5)
}
function func_unknown_470871(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeFloatLE"], 4, r4, r5)
}
function func_unknown_470785(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeFloatBE"], 4, r4, r5)
}
function func_unknown_470699(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeFloatBE"], 4, r4, r5)
}
function func_unknown_470620(a0)
{
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readFloatLE"], 4, r4)
}
function func_unknown_470542(a0)
{
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readFloatBE"], 4, r4)
}
function func_unknown_470405(a0, a1)
{
	r2 = "writeBigUInt64LE"
	ACCU = Scope[1171][2]["bigIntAndBufferInt64Check"](r2)
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeBigUInt64LE"], 8, r4, r5)
}
function func_unknown_470263(a0, a1)
{
	r2 = "writeBigUInt64LE"
	ACCU = Scope[1171][2]["bigIntAndBufferInt64Check"](r2)
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeBigUInt64LE"], 8, r4, r5)
}
function func_unknown_470121(a0, a1)
{
	r2 = "writeBigUInt64BE"
	ACCU = Scope[1171][2]["bigIntAndBufferInt64Check"](r2)
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeBigUInt64BE"], 8, r4, r5)
}
function func_unknown_469979(a0, a1)
{
	r2 = "writeBigUInt64BE"
	ACCU = Scope[1171][2]["bigIntAndBufferInt64Check"](r2)
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeBigUInt64BE"], 8, r4, r5)
}
function func_unknown_469888(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt32LE"], 4, r4, r5)
}
function func_unknown_469800(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt32LE"], 4, r4, r5)
}
function func_unknown_469712(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt32BE"], 4, r4, r5)
}
function func_unknown_469624(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt32BE"], 4, r4, r5)
}
function func_unknown_469536(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt16LE"], 2, r4, r5)
}
function func_unknown_469448(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt16LE"], 2, r4, r5)
}
function func_unknown_469360(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt16BE"], 2, r4, r5)
}
function func_unknown_469272(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt16BE"], 2, r4, r5)
}
function func_unknown_469187(a0, a1)
{
	r0 = this["_insertNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt8"], 1, r4, r5)
}
function func_unknown_469105(a0, a1)
{
	r0 = this["_writeNumberValue"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(Buffer["prototype"]["writeUInt8"], 1, r4, r5)
}
function func_unknown_468977(a0)
{
	r2 = "readBigUInt64LE"
	ACCU = Scope[1171][2]["bigIntAndBufferInt64Check"](r2)
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readBigUInt64LE"], 8, r4)
}
function func_unknown_468844(a0)
{
	r2 = "readBigUInt64BE"
	ACCU = Scope[1171][2]["bigIntAndBufferInt64Check"](r2)
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readBigUInt64BE"], 8, r4)
}
function func_unknown_468761(a0)
{
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readUInt32LE"], 4, r4)
}
function func_unknown_468681(a0)
{
	r0 = this["_readNumberValue"]
	r1 = this
	r4 = a0
	return r0(Buffer["prototype"]["readUInt32BE"], 4, r4)
}
