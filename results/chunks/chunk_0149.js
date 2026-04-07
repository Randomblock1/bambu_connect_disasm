function func_unknown_456598(a0, a1, a2, a3)
{
	if (!a0)
	{
		ACCU = a1
		if (!a1)
		{
			ACCU = 401
		}
		r2 = ACCU
		r3 = a2
		r4 = a3
		return Scope[1181][17](Scope[1183][5], r2, r3, r4)
	}
	ACCU = Scope[1183][2]["completeUpgrade"](Scope[1183][9], Scope[1183][7], Scope[1183][8], Scope[1183][6], Scope[1183][5], Scope[1183][4], Scope[1183][3])
	return undefined
}
function func_unknown_455174(a0)
{
	r1 = this["options"]
	if (r1["path"])
	{
		r2 = a0["url"]
		r1 = r2[<invalid-map:65646e69]
		r3 = "?"
		r0 = r1(r3)
		ACCU = r0 === -1
		if (!r0 === -1)
		{
			r2 = a0["url"]
			r1 = r2[<invalid-map:63696c73]
			ACCU = r1(0, r0)
		}
		else
		{
			ACCU = a0["url"]
		}
		r1 = ACCU
		r2 = this["options"]
		if (!r1 === r2["path"])
		{
			return false
		}
	}
	return true
}
function func_unknown_454633(a0)
{
	r1 = Scope[1181]
	Scope[1184][2] = this
	Scope[1184][3] = a0
	if (Scope[1184][2]["_state"] === Scope[1181][13])
	{
		if (Scope[1184][3])
		{
			r4 = <undefined
			ACCU = Scope[1184][2]["once"](r4, func_unknown_454678)
		}
		ACCU = process["nextTick"](Scope[1181][15], Scope[1184][2])
		return undefined
	}
	if (Scope[1184][3])
	{
		r4 = <undefined
		ACCU = Scope[1184][2]["once"](r4, Scope[1184][3])
	}
	if (!Scope[1184][2]["_state"] === Scope[1181][12])
	{
		Scope[1184][2]["_state"] = Scope[1181][12]
		if (Scope[1184][2]["options"]["noServer"])
			|| (Scope[1184][2]["options"]["server"])
		{
			if (Scope[1184][2]["_server"])
			{
				ACCU = Scope[1184][2]["_removeListeners"]()
				Scope[1184][2]["_server"] = null
				Scope[1184][2]["_removeListeners"] = null
				ACCU = null
			}
			if (Scope[1184][2]["clients"])
			{
				if (Scope[1184][2]["clients"]["size"])
				{
					Scope[1184][2]["_shouldEmitClose"] = true
					ACCU = true
				}
				else
				{
					ACCU = process["nextTick"](Scope[1181][15], Scope[1184][2])
				}
			}
			else
			{
				ACCU = process["nextTick"](Scope[1181][15], Scope[1184][2])
			}
		}
		else
		{
			ACCU = Scope[1184][2]["_removeListeners"]()
			Scope[1184][2]["_server"] = null
			Scope[1184][2]["_removeListeners"] = null
			ACCU = Scope[1184][2]["_server"][<undefined](func_unknown_455146)
		}
	}
	return undefined
}
function func_unknown_455146()
{
	ACCU = Scope[1181][15](Scope[1184][2])
	return undefined
}
function func_unknown_454678()
{
	r2 = "The server is not running"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[1184][3](r1)
	return undefined
}
function func_unknown_454490()
{
	r0 = this["options"]
	if (r0["noServer"])
	{
		r1 = "The server is operating in \"noServer\" mode"
		ACCU = Error
		throw new Error(r1)
	}
	ACCU = this["_server"]
	if (this["_server"])
	{
		r1 = this["_server"]
		r0 = r1["address"]
		ACCU = r0()
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_453399(a0, a1)
{
	r2 = Scope[1181]
	Scope[1185][2] = this
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = r0
	r5 = r8
	if (!r7)
	{
		ACCU = r6
		r5 = new r5(r0)
	}
	ACCU = Scope[1185][2]
	Scope[1185][2] = r5
	{"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}[<undefined] = Scope[1181][7]
	r6 = a0
	ACCU = _CopyDataProperties({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}, r6)
	if ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["port"] == null)
		&& (!{"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["server"])
		&& (!{"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["noServer"])
		|| (!{"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["port"] == null)
		&& ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["server"])
		|| ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["noServer"])
		|| ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["server"])
		&& ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["noServer"])
	{
		r5 = "One and only one of the \"port\", \"server\", or \"noServer\" options must be specified"
		ACCU = TypeError
		throw new TypeError(r5)
	}
	if (!{"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["port"] == null)
	{
		Scope[1185][2]["_server"] = Scope[1181][2]["createServer"](func_unknown_453914)
		r9 = a1
		ACCU = Scope[1185][2]["_server"]["listen"]({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["port"], {"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["host"], {"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["backlog"], r9)
	}
	else
	{
		if ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["server"])
		{
			Scope[1185][2]["_server"] = {"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["server"]
			ACCU = {"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["server"]
		}
	}
	if (Scope[1185][2]["_server"])
	{
		r4 = Scope[1185]
		Scope[1186][2] = null
		r8 = "connection"
		Scope[1186][2] = Scope[1185][2]["emit"]["bind"](Scope[1185][2], r8)
		r12 = "listening"
		{"listening": <uninitialized_value, "error": <uninitialized_value, "upgrade": <uninitialized_value}["listening"] = Scope[1185][2]["emit"]["bind"](Scope[1185][2], r12)
		r12 = "error"
		{"listening": <uninitialized_value, "error": <uninitialized_value, "upgrade": <uninitialized_value}["error"] = Scope[1185][2]["emit"]["bind"](Scope[1185][2], r12)
		{"listening": <uninitialized_value, "error": <uninitialized_value, "upgrade": <uninitialized_value}["upgrade"] = func_unknown_454296
		Scope[1185][2]["_removeListeners"] = Scope[1181][14](Scope[1185][2]["_server"], {"listening": <uninitialized_value, "error": <uninitialized_value, "upgrade": <uninitialized_value})
		ACCU = Scope[1185]
	}
	if ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["perMessageDeflate"] === true)
	{
		r5 = {}
		{"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["perMessageDeflate"] = {}
		ACCU = r5
	}
	if ({"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}["clientTracking"])
	{
		Scope[1185][2]["clients"] = new Set(r0)
		Scope[1185][2]["_shouldEmitClose"] = false
		ACCU = false
	}
	Scope[1185][2]["options"] = {"allowSynchronousEvents": <true, "autoPong": <true, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <false, "handleProtocols": null, "clientTracking": <true, "verifyClient": null, "noServer": <false, "backlog": null, "server": null, "host": null, "path": null, "port": null, <undefined: <uninitialized_value}
	Scope[1185][2]["_state"] = Scope[1181][11]
	return Scope[1185][2]
}
function func_unknown_454296(a0, a1, a2)
{
	r2 = a0
	r3 = a1
	r4 = a2
	ACCU = Scope[1185][2]["handleUpgrade"](r2, r3, r4, Scope[1186][2])
	return undefined
}
function func_unknown_453914(a0, a1)
{
	r1 = a1["writeHead"]
	{"Content-Length": <uninitialized_value, "Content-Type": "text/plain"}["Content-Length"] = Scope[1181][2]["STATUS_CODES"][426]["length"]
	ACCU = r1(426, {"Content-Length": <uninitialized_value, "Content-Type": "text/plain"})
	r1 = a1["end"]
	ACCU = r1(Scope[1181][2]["STATUS_CODES"][426])
	return undefined
}
function func_unknown_458434(a0, a1, a2, a3, a4, a5)
{
	r1 = a0["listenerCount"]
	r3 = "wsClientError"
	if (r1(r3))
	{
		ACCU = Error
		r0 = new Error(r4)
		ACCU = Error[<invalid-map:74706163](r0, Scope[1181][18])
		r1 = a0["emit"]
		r3 = "wsClientError"
		r2 = a0
		r4 = r0
		r5 = a2
		r6 = a1
		ACCU = r1(r3, r4, r5, r6)
	}
	else
	{
		r2 = a2
		r3 = a3
		r4 = a4
		r5 = a5
		ACCU = Scope[1181][17](r2, r3, r4, r5)
	}
	return undefined
}
function func_unknown_458162(a0, a1, a2, a3)
{
	r0 = Scope[1181]
	Scope[1187][2] = a3
	ACCU = a2
	if (!a2)
	{
		ACCU = Scope[1181][2]["STATUS_CODES"][a1]
	}
	a2 = ACCU
	{"Connection": <undefined, "Content-Type": "text/html", "Content-Length": <uninitialized_value}["Content-Length"] = Buffer["byteLength"](a2)
	ACCU = _CopyDataProperties({"Connection": <undefined, "Content-Type": "text/html", "Content-Length": <uninitialized_value}, Scope[1187][2])
	Scope[1187][2] = {"Connection": <undefined, "Content-Type": "text/html", "Content-Length": <uninitialized_value}
	r1 = a0["once"]
	r3 = "finish"
	r4 = a0["destroy"]
	ACCU = r1(r3, r4)
	r1 = a0["end"]
	r3 = "HTTP/1.1"
	r3 = (r3 + String(a1))
	r3 = (r3 + "")
	r3 = (r3 + String(Scope[1181][2]["STATUS_CODES"][a1]))
	r3 = (r3 + "\r\n")
	r6 = Object["keys"](Scope[1187][2])
	r5 = r6[<invalid-map:70616d]
	r5 = r5(func_unknown_458380)
	r4 = r5[<invalid-map:6e696f6a]
	r6 = "\r\n"
	r3 = (r3 + r4(r6))
	r3 = (r3 + "\r\n\r\n")
	r3 = (r3 + a2)
	ACCU = r1(r3)
	return undefined
}
function func_unknown_458380(a0)
{
	r0 = String(a0)
	r0 = (r0 + ":")
	return (r0 + String(Scope[1187][2][a0]))
}
function func_unknown_458134()
{
	r0 = this["destroy"]
	ACCU = r0()
	return undefined
}
function func_unknown_458093(a0)
{
	a0["_state"] = Scope[1181][13]
	r0 = a0["emit"]
	r2 = <undefined
	ACCU = r0(r2)
	return undefined
}
function func_unknown_457960(a0, a1)
{
	r3 = Scope[1181]
	Scope[1188][3] = a0
	Scope[1188][2] = a1
	r6 = Object["keys"](Scope[1188][2])
	r5 = GetIterator(r6)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r0 = r11
			r2 = r0
			ACCU = Scope[1188][3]["on"](r0, Scope[1188][2][r0])
		}
		ACCU = -1
		r8 = -1
		r7 = -1
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return func_unknown_458024
}
function func_unknown_458024()
{
	r5 = Object["keys"](Scope[1188][2])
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
			ACCU = Scope[1188][3]["removeListener"](r0, Scope[1188][2][r0])
		}
		ACCU = -1
		r7 = -1
		r6 = -1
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
	return undefined
}
function func_unknown_452489()
{
	r1 = Scope[1]
	Scope[1189][2] = null
	if (Scope[1][659])
	{
		return Scope[1][658]
	}
	Scope[1][659] = 1
	r2 = Scope[1][639]()
	Scope[1189][2] = r2["tokenChars"]
	{<invalid-map:73726170: <uninitialized_value}[<invalid-map:73726170] = func_unknown_452548
	Scope[1][658] = {<invalid-map:73726170: <uninitialized_value}
	return Scope[1][658]
}
function func_unknown_452548(a0)
{
	r0 = new Set(r0)
	r1 = -1
	r2 = -1
	r3 = 0
	while (true)
	{
		if (!r3 < a0["length"]) break
		r7 = a0[<invalid-map:72616863]
		r5 = r7(r3)
		if (r2 === -1)
		{
			if (Scope[1189][2][r5] === 1)
			{
				if (r1 === -1)
				{
					r1 = r3
					ACCU = r1
				}
				continue
			}
		}
		if (!r3 === 0)
		{
			if (r5 === 32)
				|| (r5 === 9)
			{
				if (r2 === -1)
				{
					if (!(r1 === -1))
					{
						r2 = r3
						ACCU = r2
					}
				}
				continue
			}
		}
		if (r5 === 44)
		{
			if (r1 === -1)
			{
				r8 = "Unexpected character at index"
				r8 = (r8 + String(r3))
				ACCU = SyntaxError
				throw new SyntaxError(r8)
			}
			if (r2 === -1)
			{
				r2 = r3
				ACCU = r2
			}
			r7 = a0[<invalid-map:63696c73]
			r6 = r7(r1, r2)
			r7 = r0["has"]
			if (r7(r6))
			{
				r8 = "The \""
				r8 = (r8 + String(r6))
				r8 = (r8 + "\" subprotocol is duplicated")
				ACCU = SyntaxError
				throw new SyntaxError(r8)
			}
			r7 = r0["add"]
			ACCU = r7(r6)
			r2 = -1
			r1 = -1
			continue
		}
		r8 = "Unexpected character at index"
		r8 = (r8 + String(r3))
		ACCU = SyntaxError
		throw new SyntaxError(r8)
		r3++
		r3 = r3
	}
	if (r1 === -1)
		|| (!r2 === -1)
	{
		r8 = "Unexpected end of input"
		ACCU = SyntaxError
		throw new SyntaxError(r8)
	}
	r7 = a0[<invalid-map:63696c73]
	r4 = r7(r1, r3)
	r7 = r0["has"]
	if (r7(r4))
	{
		r8 = "The \""
		r8 = (r8 + String(r4))
		r8 = (r8 + "\" subprotocol is duplicated")
		ACCU = SyntaxError
		throw new SyntaxError(r8)
	}
	r7 = r0["add"]
	ACCU = r7(r4)
	return r0
}
function func_unknown_451185()
{
	r1 = Scope[1]
	Scope[1190][2] = null
	Scope[1190][3] = func_unknown_451243
	Scope[1190][4] = func_unknown_451273
	Scope[1190][5] = func_unknown_451348
	if (Scope[1][656])
	{
		return Scope[1][655]
	}
	Scope[1][656] = 1
	ACCU = Scope[1][654]()
	Scope[1190][2] = Scope[1][25]["Duplex"]
	Scope[1][655] = func_unknown_451462
	return Scope[1][655]
}
function func_unknown_451462(a0, a1)
{
	r0 = Scope[1190]
	Scope[1191][2] = a0
	Scope[1191][3] = null
	Scope[1191][4] = null
	Scope[1191][3] = true
	r2 = { ...a1 }
	r2["autoDestroy"] = false
	r2["emitClose"] = false
	r2["objectMode"] = false
	r2["writableObjectMode"] = false
	ACCU = Scope[1190][2]
	Scope[1191][4] = new Scope[1190][2](r2)
	r3 = "message"
	ACCU = Scope[1191][2]["on"](r3, func_unknown_451593)
	r3 = "error"
	ACCU = Scope[1191][2]["once"](r3, func_unknown_451700)
	r3 = <undefined
	ACCU = Scope[1191][2]["once"](r3, func_unknown_451762)
	Scope[1191][4]["_destroy"] = func_unknown_451812
	Scope[1191][4]["_final"] = func_unknown_452021
	Scope[1191][4]["_read"] = func_unknown_452274
	Scope[1191][4]["_write"] = func_unknown_452318
	r3 = "end"
	ACCU = Scope[1191][4]["on"](r3, Scope[1190][4])
	r3 = "error"
	ACCU = Scope[1191][4]["on"](r3, Scope[1190][5])
	return Scope[1191][4]
}
function func_unknown_452318(a0, a1, a2)
{
	r0 = Scope[1191]
	Scope[1192][4] = a0
	Scope[1192][3] = a1
	Scope[1192][2] = a2
	if (Scope[1191][2][<undefined] === Scope[1191][2]["CONNECTING"])
	{
		r3 = <undefined
		ACCU = Scope[1191][2]["once"](r3, func_unknown_452380)
		return undefined
	}
	ACCU = Scope[1191][2]["send"](Scope[1192][4], Scope[1192][2])
	return undefined
}
function func_unknown_452380()
{
	ACCU = Scope[1191][4]["_write"](Scope[1192][4], Scope[1192][3], Scope[1192][2])
	return undefined
}
function func_unknown_452274()
{
	if (Scope[1191][2]["isPaused"])
	{
		ACCU = Scope[1191][2]["resume"]()
	}
	return undefined
}
function func_unknown_452021(a0)
{
	r0 = Scope[1191]
	Scope[1193][2] = a0
	if (Scope[1191][2][<undefined] === Scope[1191][2]["CONNECTING"])
	{
		r3 = <undefined
		ACCU = Scope[1191][2]["once"](r3, func_unknown_452079)
		return undefined
	}
	if (!(Scope[1191][2]["_socket"] === null))
	{
		if (Scope[1191][2]["_socket"]["_writableState"]["finished"])
		{
			ACCU = Scope[1193][2]()
			if (Scope[1191][4]["_readableState"]["endEmitted"])
			{
				ACCU = Scope[1191][4]["destroy"]()
			}
		}
		else
		{
			r3 = "finish"
			ACCU = Scope[1191][2]["_socket"]["once"](r3, func_unknown_452236)
			ACCU = Scope[1191][2][<undefined]()
		}
	}
	return undefined
}
function func_unknown_452236()
{
	ACCU = Scope[1193][2]()
	return undefined
}
function func_unknown_452079()
{
	ACCU = Scope[1191][4]["_final"](Scope[1193][2])
	return undefined
}
function func_unknown_451812(a0, a1)
{
	r0 = Scope[1191]
	Scope[1194][3] = a0
	Scope[1194][2] = a1
	Scope[1194][4] = null
	if (Scope[1191][2][<undefined] === Scope[1191][2]["CLOSED"])
	{
		ACCU = Scope[1194][2](Scope[1194][3])
		ACCU = process["nextTick"](Scope[1190][3], Scope[1191][4])
		return undefined
	}
	Scope[1194][4] = false
	r3 = "error"
	ACCU = Scope[1191][2]["once"](r3, func_unknown_451912)
	r3 = <undefined
	ACCU = Scope[1191][2]["once"](r3, func_unknown_451951)
	if (Scope[1191][3])
	{
		ACCU = Scope[1191][2]["terminate"]()
	}
	return undefined
}
function func_unknown_451951()
{
	if (!Scope[1194][4])
	{
		ACCU = Scope[1194][2](Scope[1194][3])
	}
	ACCU = process["nextTick"](Scope[1190][3], Scope[1191][4])
	return undefined
}
function func_unknown_451912(a0)
{
	ACCU = Scope[1194][4]
	Scope[1194][4] = true
	ACCU = Scope[1194][2](a0)
	return undefined
}
function func_unknown_451762()
{
	if (!Scope[1191][4]["destroyed"])
	{
		ACCU = Scope[1191][4][<invalid-map:68737570](null)
	}
	return undefined
}
function func_unknown_451700(a0)
{
	if (!Scope[1191][4]["destroyed"])
	{
		ACCU = Scope[1191][3]
		Scope[1191][3] = false
		ACCU = Scope[1191][4]["destroy"](a0)
	}
	return undefined
}
function func_unknown_451593(a0, a1)
{
	if (!a1)
	ACCU = Scope[1191][4]["_readableState"]["objectMode"]
		&& (Scope[1191][4]["_readableState"]["objectMode"])
	{
		r1 = a0["toString"]
		ACCU = r1()
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	if (!Scope[1191][4][<invalid-map:68737570](r0))
	{
		ACCU = Scope[1191][2]["pause"]()
	}
	return undefined
}
function func_unknown_451348(a0)
{
	r0 = this["removeListener"]
	r2 = "error"
	ACCU = r0(r2, Scope[1190][5])
	r0 = this["destroy"]
	ACCU = r0()
	r0 = this["listenerCount"]
	r2 = "error"
	r0 = r0(r2)
	if (r0 === 0)
	{
		r0 = this["emit"]
		r2 = "error"
		ACCU = r0(r2, a0)
	}
	return undefined
}
function func_unknown_451273()
{
	if (!(this["destroyed"]))
	{
		r0 = this["_writableState"]
		if (r0["finished"])
		{
			r0 = this["destroy"]
			ACCU = r0()
		}
	}
	return undefined
}
function func_unknown_451243(a0)
{
	r0 = a0["emit"]
	r2 = <undefined
	ACCU = r0(r2)
	return undefined
}
function func_unknown_437837()
{
	r3 = Scope[1]
	Scope[1195][2] = null
	Scope[1195][3] = null
	Scope[1195][4] = null
	Scope[1195][5] = null
	Scope[1195][6] = null
	Scope[1195][7] = null
	Scope[1195][8] = null
	Scope[1195][9] = null
	Scope[1195][10] = null
	Scope[1195][11] = null
	Scope[1195][12] = null
	Scope[1195][13] = null
	Scope[1195][14] = null
	Scope[1195][15] = null
	Scope[1195][16] = null
	Scope[1195][17] = null
	Scope[1195][18] = null
	Scope[1195][19] = null
	Scope[1195][20] = null
	Scope[1195][21] = null
	Scope[1195][22] = null
	Scope[1195][23] = null
	Scope[1195][24] = null
	Scope[1195][25] = null
	Scope[1195][26] = null
	Scope[1195][27] = null
	Scope[1195][28] = null
	Scope[1195][29] = null
	Scope[1195][30] = func_unknown_443794
	Scope[1195][31] = func_unknown_448582
	Scope[1195][32] = func_unknown_448675
	Scope[1195][33] = func_unknown_448729
	Scope[1195][34] = func_unknown_448851
	Scope[1195][35] = func_unknown_449155
	Scope[1195][36] = func_unknown_449404
	Scope[1195][37] = func_unknown_449629
	Scope[1195][38] = func_unknown_449689
	Scope[1195][39] = func_unknown_449888
	Scope[1195][40] = func_unknown_449921
	Scope[1195][41] = func_unknown_449968
	Scope[1195][42] = func_unknown_450060
	Scope[1195][43] = func_unknown_450097
	Scope[1195][44] = func_unknown_450122
	Scope[1195][45] = func_unknown_450316
	Scope[1195][46] = func_unknown_450393
	Scope[1195][47] = func_unknown_450904
	Scope[1195][48] = func_unknown_450959
	Scope[1195][49] = func_unknown_451041
	if (Scope[1][653])
	{
		return Scope[1][652]
	}
	Scope[1][653] = 1
	Scope[1195][2] = Scope[1][23]
	Scope[1195][3] = Scope[1][22]
	Scope[1195][4] = Scope[1][29]
	Scope[1195][5] = Scope[1][30]
	Scope[1195][6] = Scope[1][31]["randomBytes"]
	Scope[1195][7] = Scope[1][31]["createHash"]
	Scope[1195][8] = Scope[1][28][<undefined]
	Scope[1195][9] = Scope[1][630]()
	Scope[1195][10] = Scope[1][642]()
	Scope[1195][11] = Scope[1][645]()
	r4 = Scope[1][639]()
	Scope[1195][12] = r4["isBlob"]
	r4 = Scope[1][609]()
	Scope[1195][13] = r4["BINARY_TYPES"]
	Scope[1195][14] = r4["EMPTY_BUFFER"]
	Scope[1195][15] = r4["GUID"]
	Scope[1195][16] = r4["kForOnEventAttribute"]
	Scope[1195][17] = r4["kListener"]
	Scope[1195][18] = r4["kStatusCode"]
	Scope[1195][19] = r4["kWebSocket"]
	Scope[1195][20] = r4["NOOP"]
	r4 = Scope[1][648]()
	r5 = r4[<undefined]
	r1 = r5[<undefined]
	r2 = r5[<undefined]
	r4 = Scope[1][651]()
	Scope[1195][21] = r4["format"]
	Scope[1195][22] = r4[<invalid-map:73726170]
	r4 = Scope[1][624]()
	Scope[1195][23] = r4["toBuffer"]
	Scope[1195][24] = 30000
	r5 = "kAborted"
	Scope[1195][25] = Symbol(r5)
	Scope[1195][26] = [8, 13]
	Scope[1195][27] = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"]
	Scope[1195][28] = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/
	r4 = Scope[1195]
	Scope[1196][2] = null
	r6 = <ClassBoilerplate
	ACCU = DefineClass(r6, func_unknown_438335, Scope[1][21], func_unknown_438895, func_unknown_438936, func_unknown_439045, func_unknown_439166, func_unknown_439225, func_unknown_439259, func_unknown_439285, func_unknown_439310, func_unknown_439338, func_unknown_439365, func_unknown_439404, func_unknown_439438, func_unknown_439467, func_unknown_440138, func_unknown_440446, func_unknown_440968, func_unknown_441074, func_unknown_441430, func_unknown_441788, func_unknown_441936, func_unknown_442349)
	Scope[1196][2] = func_unknown_438335
	Scope[1195][29] = Scope[1195]
	r7 = "CONNECTING"
	r11 = "CONNECTING"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "CONNECTING"
	r11 = "CONNECTING"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29]["prototype"], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "OPEN"
	r11 = "OPEN"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "OPEN"
	r11 = "OPEN"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29]["prototype"], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "CLOSING"
	r11 = "CLOSING"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "CLOSING"
	r11 = "CLOSING"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29]["prototype"], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "CLOSED"
	r11 = "CLOSED"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29], r7, {"enumerable": <true, "value": <uninitialized_value})
	r7 = "CLOSED"
	r11 = "CLOSED"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = Scope[1195][27][<invalid-map:65646e69](r11)
	ACCU = Object["defineProperty"](Scope[1195][29]["prototype"], r7, {"enumerable": <true, "value": <uninitialized_value})
	ACCU = ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", <undefined, "url"][<invalid-map:45726f66](func_unknown_443326)
	ACCU = [<undefined, "error", <undefined, "message"][<invalid-map:45726f66](func_unknown_443428)
	Scope[1195][29]["prototype"][<undefined] = r1
	Scope[1195][29]["prototype"][<undefined] = r2
	Scope[1][652] = Scope[1195][29]
	return Scope[1][652]
}
function func_unknown_443428(a0)
{
	r0 = Scope[1195]
	Scope[1197][2] = a0
	r4 = "on"
	r4 = (r4 + String(Scope[1197][2]))
	{"enumerable": <true, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_443493
	{"enumerable": <true, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_443568
	ACCU = Object["defineProperty"](Scope[1195][29]["prototype"], r4, {"enumerable": <true, "get": <uninitialized_value, "set": <uninitialized_value})
	return undefined
}
function func_unknown_443568(a0)
{
	r3 = this["listeners"]
	r5 = r3(Scope[1197][2])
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
			if (!r10[Scope[1195][16]]) continue
			r10 = this["removeListener"]
			ACCU = r10(Scope[1197][2], r2)
			break
		}
		ACCU = -1
		r7 = -1
		r6 = -1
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
	if (typeof(a0) == "function")
	{
		r3 = this[<undefined]
		r8 = ToName(Scope[1195][16])
		{}[r8] = true
		r4 = this
		r6 = a0
		ACCU = r3(Scope[1197][2], r6, {})
	}
	return undefined
}
