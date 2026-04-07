function func_unknown_1332963(a0, a1)
{
	if (a0)
	{
		r3 = a0["message"]
		r4 = a0["message"]
		r4 = r4["length"]
		ACCU = Scope[611][29](Scope[613][2]["ws"], 1007, r3, r4)
		return undefined
	}
	r1 = Scope[1][10](Scope[613][2], Scope[611][7])
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a1)
	r0 = Scope[1][10](Scope[613][2], Scope[611][6])
	if (!r0["fin"])
	{
		ACCU = Scope[1][12](Scope[613][2], Scope[611][5], Scope[611][10]["INFO"])
		ACCU = Scope[1][12](Scope[613][2], Scope[611][4], true)
		ACCU = Scope[613][2]["run"](Scope[613][3])
		return undefined
	}
	r2 = Scope[1][10](Scope[613][2], Scope[611][6])
	r2 = r2["binaryType"]
	r5 = Scope[1][10](Scope[613][2], Scope[611][7])
	r3 = Buffer[<invalid-map:636e6f63](r5)
	ACCU = Scope[611][23](Scope[613][2]["ws"], r2, r3)
	ACCU = Scope[1][12](Scope[613][2], Scope[611][4], true)
	ACCU = Scope[1][12](Scope[613][2], Scope[611][5], Scope[611][10]["INFO"])
	r0 = Scope[1][10](Scope[613][2], Scope[611][7])
	r0["length"] = 0
	ACCU = Scope[613][2]["run"](Scope[613][3])
	return undefined
}
function func_unknown_1330992(a0, a1, a2)
{
	r1 = Scope[1][10](this, Scope[611][2])
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r3 = Scope[1][10](this, Scope[611][3])
	r3 = (r3 + a0["length"])
	r1 = this
	ACCU = Scope[1][12](r1, Scope[611][3], r3)
	r1 = this
	ACCU = Scope[1][12](r1, Scope[611][4], true)
	r0 = this["run"]
	ACCU = r0(a2)
	return undefined
}
function func_unknown_1330760(a0, a1)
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
	r6 = []
	r4 = this
	ACCU = Scope[1][11](r4, Scope[611][2], r6)
	r4 = this
	ACCU = Scope[1][11](r4, Scope[611][3], 0)
	r4 = this
	ACCU = Scope[1][11](r4, Scope[611][4], false)
	r4 = this
	ACCU = Scope[1][11](r4, Scope[611][5], Scope[611][10]["INFO"])
	r6 = {}
	r4 = this
	ACCU = Scope[1][11](r4, Scope[611][6], r6)
	r6 = []
	r4 = this
	ACCU = Scope[1][11](r4, Scope[611][7], r6)
	ACCU = Scope[1][11](this, Scope[611][8])
	this["ws"] = a0
	ACCU = a1
	r4 = this
	if (!a1 == undefined)
	{
		ACCU = new Map(r0)
	}
	r6 = ACCU
	ACCU = Scope[1][12](r4, Scope[611][8], r6)
	r4 = Scope[1][10](this, Scope[611][8])
	r3 = r4["has"]
	r5 = "permessage-deflate"
	if (r3(r5))
	{
		r4 = Scope[1][10](this, Scope[611][8])
		r3 = r4["set"]
		r5 = "permessage-deflate"
		ACCU = Scope[611][30]
		r6 = new Scope[611][30](<closure>)
		ACCU = r3(r5, r6)
	}
	return this
}
function func_unknown_1329243()
{
	r1 = Scope[1]
	Scope[614][4] = null
	Scope[614][5] = null
	Scope[614][6] = null
	Scope[614][7] = null
	Scope[614][8] = null
	Scope[614][9] = null
	if (Scope[1][2436])
	{
		return Scope[1][2435]
	}
	Scope[1][2436] = 1
	Scope[614][4] = Scope[1][48]["createInflateRaw"]
	Scope[614][5] = Scope[1][48]["Z_DEFAULT_WINDOWBITS"]
	r2 = Scope[1][2428]()
	Scope[614][6] = r2["isValidClientWindowBits"]
	Scope[614][7] = Buffer["from"]([0, 0, 255, 255])
	r3 = "kBuffer"
	Scope[614][8] = Symbol(r3)
	r3 = "kLength"
	Scope[614][9] = Symbol(r3)
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_1329448, null, func_unknown_1329619)
	Scope[614][2] = new WeakMap(func_unknown_1329448)
	Scope[614][3] = new WeakMap(func_unknown_1329448)
	{"PerMessageDeflate": <uninitialized_value}["PerMessageDeflate"] = func_unknown_1329448
	Scope[1][2435] = {"PerMessageDeflate": <uninitialized_value}
	return Scope[1][2435]
}
function func_unknown_1329619(a0, a1, a2)
{
	r1 = Scope[614]
	Scope[615][2] = this
	Scope[615][3] = a2
	if (!Scope[1][10](Scope[615][2], Scope[614][2]))
	{
		r0 = Scope[614][5]
		r2 = Scope[1][10](Scope[615][2], Scope[614][3])
		if (r2["serverMaxWindowBits"])
		{
			r3 = Scope[1][10](Scope[615][2], Scope[614][3])
			r3 = r3["serverMaxWindowBits"]
			if (!Scope[614][6](r3))
			{
				r4 = "Invalid server_max_window_bits"
				ACCU = Error
				r3 = new Error(r4)
				ACCU = Scope[615][3](r3)
				return undefined
			}
			r4 = Scope[1][10](Scope[615][2], Scope[614][3])
			r4 = r4["serverMaxWindowBits"]
			r0 = Number[<invalid-map:73726170](r4)
		}
		{"windowBits": <uninitialized_value}["windowBits"] = r0
		r5 = Scope[614][4]({"windowBits": <uninitialized_value})
		ACCU = Scope[1][12](Scope[615][2], Scope[614][2], r5)
		r2 = Scope[1][10](Scope[615][2], Scope[614][2])
		r2[Scope[614][8]] = []
		r2 = Scope[1][10](Scope[615][2], Scope[614][2])
		r2[Scope[614][9]] = 0
		r3 = Scope[1][10](Scope[615][2], Scope[614][2])
		r2 = r3["on"]
		r4 = "data"
		ACCU = r2(r4, func_unknown_1329905)
		r3 = Scope[1][10](Scope[615][2], Scope[614][2])
		r2 = r3["on"]
		r4 = "error"
		ACCU = r2(r4, func_unknown_1329976)
	}
	r3 = Scope[1][10](Scope[615][2], Scope[614][2])
	r2 = r3[<undefined]
	ACCU = r2(a0)
	if (a1)
	{
		r3 = Scope[1][10](Scope[615][2], Scope[614][2])
		r2 = r3[<undefined]
		ACCU = r2(Scope[614][7])
	}
	r3 = Scope[1][10](Scope[615][2], Scope[614][2])
	r2 = r3["flush"]
	ACCU = r2(func_unknown_1330060)
	return undefined
}
function func_unknown_1330060()
{
	r3 = Scope[1][10](Scope[615][2], Scope[614][2])
	r3 = r3[Scope[614][8]]
	r4 = Scope[1][10](Scope[615][2], Scope[614][2])
	r4 = r4[Scope[614][9]]
	r0 = Buffer[<invalid-map:636e6f63](r3, r4)
	r1 = Scope[1][10](Scope[615][2], Scope[614][2])
	r1 = r1[Scope[614][8]]
	r1["length"] = 0
	r1 = Scope[1][10](Scope[615][2], Scope[614][2])
	r1[Scope[614][9]] = 0
	ACCU = Scope[615][3](null, r0)
	return undefined
}
function func_unknown_1329976(a0)
{
	ACCU = Scope[1][12](Scope[615][2], Scope[614][2], null)
	ACCU = Scope[615][3](a0)
	return undefined
}
function func_unknown_1329905(a0)
{
	r1 = Scope[1][10](Scope[615][2], Scope[614][2])
	r1 = r1[Scope[614][8]]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r0 = Scope[1][10](Scope[615][2], Scope[614][2])
	r2 = r0[Scope[614][9]]
	r0[Scope[614][9]] = (r2 + a0["length"])
	return undefined
}
function func_unknown_1329448(a0)
{
	ACCU = Scope[1][11](this, Scope[614][2])
	r3 = {}
	r1 = this
	ACCU = Scope[1][11](r1, Scope[614][3], r3)
	r0 = Scope[1][10](this, Scope[614][3])
	r1 = a0["has"]
	r3 = "server_no_context_takeover"
	r0["serverNoContextTakeover"] = r1(r3)
	r0 = Scope[1][10](this, Scope[614][3])
	r1 = a0["get"]
	r3 = "server_max_window_bits"
	r0["serverMaxWindowBits"] = r1(r3)
	return undefined
}
function func_unknown_1325722()
{
	r2 = Scope[1]
	Scope[616][2] = null
	Scope[616][3] = null
	Scope[616][4] = null
	Scope[616][5] = null
	Scope[616][6] = null
	Scope[616][7] = null
	Scope[616][8] = null
	Scope[616][9] = null
	Scope[616][10] = null
	Scope[616][11] = null
	Scope[616][12] = null
	Scope[616][13] = null
	Scope[616][14] = null
	Scope[616][15] = null
	Scope[616][16] = null
	Scope[616][17] = null
	Scope[616][18] = null
	Scope[616][19] = null
	Scope[616][20] = null
	Scope[616][21] = null
	Scope[616][22] = null
	Scope[616][23] = null
	Scope[616][24] = null
	Scope[616][25] = null
	Scope[616][26] = null
	Scope[616][27] = func_unknown_1328614
	Scope[616][28] = func_unknown_1328662
	Scope[616][29] = func_unknown_1329042
	if (Scope[1][2433])
	{
		return Scope[1][2432]
	}
	Scope[1][2433] = 1
	r3 = Scope[1][2422]()
	Scope[616][2] = r3["uid"]
	Scope[616][3] = r3["states"]
	Scope[616][4] = r3["sentCloseFrameState"]
	Scope[616][5] = r3["emptyBuffer"]
	Scope[616][6] = r3["opcodes"]
	r3 = Scope[1][2425]()
	Scope[616][7] = r3["kReadyState"]
	Scope[616][8] = r3["kSentClose"]
	Scope[616][9] = r3["kByteParser"]
	Scope[616][10] = r3["kReceivedClose"]
	Scope[616][11] = r3["kResponse"]
	r3 = Scope[1][2428]()
	Scope[616][12] = r3["fireEvent"]
	Scope[616][13] = r3["failWebsocketConnection"]
	Scope[616][14] = r3["isClosing"]
	Scope[616][15] = r3["isClosed"]
	Scope[616][16] = r3["isEstablished"]
	Scope[616][17] = r3["parseExtensions"]
	Scope[616][18] = Scope[1][1878]["channels"]
	r3 = Scope[1][2419]()
	Scope[616][19] = r3[<undefined]
	r3 = Scope[1][2377]()
	Scope[616][20] = r3["makeRequest"]
	r3 = Scope[1][2380]()
	Scope[616][21] = r3["fetching"]
	r3 = Scope[1][2368]()
	Scope[616][22] = r3[<undefined]
	Scope[616][23] = r3["getHeadersList"]
	r3 = Scope[1][1960]()
	Scope[616][24] = r3["getDecodeSplit"]
	r3 = Scope[1][2431]()
	Scope[616][25] = r3["WebsocketFrameSend"]
	Scope[616][26] = undefined
	try
	{
		r5 = "node:crypto"
		Scope[616][26] = Scope[1][3](r5)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	{"establishWebSocketConnection": <uninitialized_value, "closeWebSocketConnection": <uninitialized_value}["establishWebSocketConnection"] = func_unknown_1326211
	{"establishWebSocketConnection": <uninitialized_value, "closeWebSocketConnection": <uninitialized_value}["closeWebSocketConnection"] = func_unknown_1328122
	Scope[1][2432] = {"establishWebSocketConnection": <uninitialized_value, "closeWebSocketConnection": <uninitialized_value}
	return Scope[1][2432]
}
function func_unknown_1329042(a0)
{
	r0 = this["ws"]
	r0[Scope[616][7]] = Scope[616][3]["CLOSING"]
	if (Scope[616][18]["socketError"]["hasSubscribers"])
	{
		ACCU = Scope[616][18]["socketError"]["publish"](a0)
	}
	r1 = this["destroy"]
	ACCU = r1()
	return undefined
}
function func_unknown_1328662()
{
	r0 = this["ws"]
	r6 = this["ws"]
	if (!this["ws"] == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r6)
	}
	r7 = ToName(Scope[616][11])
	r1 = r6[ToName(Scope[616][11])]
	r7 = r1["socket"]
	r6 = r7["off"]
	r8 = "data"
	ACCU = r6(r8, Scope[616][27])
	r7 = r1["socket"]
	r6 = r7["off"]
	r8 = <undefined
	ACCU = r6(r8, Scope[616][28])
	r7 = r1["socket"]
	r6 = r7["off"]
	r8 = "error"
	ACCU = r6(r8, Scope[616][29])
	r6 = r0[Scope[616][8]]
	ACCU = r6 === Scope[616][4]["SENT"]
	if (r6 === Scope[616][4]["SENT"])
	{
		ACCU = r0[Scope[616][10]]
	}
	r2 = ACCU
	r3 = 1005
	r4 = ""
	r6 = r0[Scope[616][9]]
	r5 = r6["closingInfo"]
	if (r6["closingInfo"])
		&& (!r5["error"])
	{
		ACCU = r5["code"]
		if (!r5["code"] == undefined)
		{
			ACCU = 1005
		}
		r3 = ACCU
		r4 = r5[<invalid-map:73616572]
	}
	else
	{
		if (!r0[Scope[616][10]])
		{
			r3 = 1006
		}
	}
	r0[Scope[616][7]] = Scope[616][3]["CLOSED"]
	r7 = <undefined
	{"wasClean": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value}["wasClean"] = r2
	{"wasClean": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value}["code"] = r3
	{"wasClean": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value}[<invalid-map:73616572] = r4
	r8 = r0
	ACCU = Scope[616][12](r7, r8, func_unknown_1328913, {"wasClean": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value})
	if (Scope[616][18][<undefined]["hasSubscribers"])
	{
		{"websocket": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value}["websocket"] = r0
		{"websocket": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value}["code"] = r3
		{"websocket": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value}[<invalid-map:73616572] = r4
		ACCU = Scope[616][18][<undefined]["publish"]({"websocket": <uninitialized_value, "code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value})
	}
	return undefined
}
function func_unknown_1328913(a0, a1)
{
	ACCU = Scope[616][19]
	r1 = a0
	r2 = a1
	return new Scope[616][19](r1, r2)
}
function func_unknown_1328614(a0)
{
	r1 = this["ws"]
	r1 = r1[Scope[616][9]]
	r0 = r1[<undefined]
	if (!r0(a0))
	{
		r0 = this["pause"]
		ACCU = r0()
	}
	return undefined
}
function func_unknown_1328122(a0, a1, a2, a3)
{
	if (!Scope[616][14](a0))
	{
		if (!Scope[616][15](a0))
		{
			if (!Scope[616][16](a0))
			{
				r3 = "Connection was closed before it was established."
				ACCU = Scope[616][13](a0, r3)
				a0[Scope[616][7]] = Scope[616][3]["CLOSING"]
			}
			else
			{
				r1 = a0[Scope[616][8]]
				if (r1 === Scope[616][4]["NOT_SENT"])
				{
					a0[Scope[616][8]] = Scope[616][4]["PROCESSING"]
					r0 = new Scope[616][25](r0)
					if (!a1 == undefined)
						&& (a2 == undefined)
					{
						r0["frameData"] = Buffer["allocUnsafe"](2)
						r2 = r0["frameData"]
						r1 = r2["writeUInt16BE"]
						ACCU = r1(a1, 0)
					}
					else
					{
						if (!a1 == undefined)
							&& (!a2 == undefined)
						{
							r0["frameData"] = Buffer["allocUnsafe"]((2 + a3))
							r2 = r0["frameData"]
							r1 = r2["writeUInt16BE"]
							ACCU = r1(a1, 0)
							r2 = r0["frameData"]
							r1 = r2[<undefined]
							r5 = "utf-8"
							r3 = a2
							ACCU = r1(r3, 2, r5)
						}
						else
						{
							r0["frameData"] = Scope[616][5]
							ACCU = Scope[616][5]
						}
					}
					r2 = a0[Scope[616][11]]
					r2 = r2["socket"]
					r1 = r2[<undefined]
					r3 = r0["createFrame"]
					r3 = r3(Scope[616][6]["CLOSE"])
					ACCU = r1(r3)
					a0[Scope[616][8]] = Scope[616][4]["SENT"]
					a0[Scope[616][7]] = Scope[616][3]["CLOSING"]
				}
				else
				{
					a0[Scope[616][7]] = Scope[616][3]["CLOSING"]
				}
			}
		}
	}
	return undefined
}
function func_unknown_1326211(a0, a1, a2, a3, a4, a5)
{
	r5 = Scope[616]
	Scope[617][4] = a1
	Scope[617][3] = a3
	Scope[617][2] = a4
	Scope[617][5] = null
	Scope[617][6] = null
	r0 = a0
	r7 = r0["protocol"]
	ACCU = r7 === "ws:"
	r6 = r0
	if (r7 === "ws:")
	{
		ACCU = "http:"
	}
	else
	{
		ACCU = "https:"
	}
	r6["protocol"] = ACCU
	[0][0] = r0
	{"urlList": <uninitialized_value, "client": <uninitialized_value, "serviceWorkers": "none", <undefined: "no-referrer", "mode": "websocket", "credentials": "include", "cache": "no-store", "redirect": "error"}["urlList"] = [0]
	{"urlList": <uninitialized_value, "client": <uninitialized_value, "serviceWorkers": "none", <undefined: "no-referrer", "mode": "websocket", "credentials": "include", "cache": "no-store", "redirect": "error"}["client"] = a2
	Scope[617][5] = Scope[616][20]({"urlList": <uninitialized_value, "client": <uninitialized_value, "serviceWorkers": "none", <undefined: "no-referrer", "mode": "websocket", "credentials": "include", "cache": "no-store", "redirect": "error"})
	if (a5["headers"])
	{
		r8 = a5["headers"]
		ACCU = Scope[616][22]
		r7 = new Scope[616][22](r8)
		r4 = Scope[616][23](r7)
		Scope[617][5]["headersList"] = r4
	}
	r7 = Scope[616][26]["randomBytes"](16)
	r6 = r7["toString"]
	r8 = "base64"
	Scope[617][6] = r6(r8)
	r8 = "sec-websocket-key"
	ACCU = Scope[617][5]["headersList"][<undefined](r8, Scope[617][6])
	r8 = "sec-websocket-version"
	r9 = "13"
	ACCU = Scope[617][5]["headersList"][<undefined](r8, r9)
	r7 = GetIterator(Scope[617][4])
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
			r15 = "sec-websocket-protocol"
			ACCU = Scope[617][5]["headersList"][<undefined](r15, r1)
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
	r8 = "sec-websocket-extensions"
	r9 = "permessage-deflate; client_max_window_bits"
	ACCU = Scope[617][5]["headersList"][<undefined](r8, r9)
	{"request": <uninitialized_value, "useParallelQueue": <true, "dispatcher": <uninitialized_value, "processResponse": <uninitialized_value}["request"] = Scope[617][5]
	{"request": <uninitialized_value, "useParallelQueue": <true, "dispatcher": <uninitialized_value, "processResponse": <uninitialized_value}["dispatcher"] = a5["dispatcher"]
	{"request": <uninitialized_value, "useParallelQueue": <true, "dispatcher": <uninitialized_value, "processResponse": <uninitialized_value}["processResponse"] = func_unknown_1326871
	return Scope[616][21]({"request": <uninitialized_value, "useParallelQueue": <true, "dispatcher": <uninitialized_value, "processResponse": <uninitialized_value})
}
function func_unknown_1326871(a0)
{
	r7 = a0["type"]
	if (r7 === "error")
	r7 = a0[<invalid-map:74617473]
		|| (!r7 === 101)
	{
		r9 = "Received network error or non-101 status code."
		ACCU = Scope[616][13](Scope[617][3], r9)
		return undefined
	}
	if (!Scope[617][4]["length"] === 0)
	{
		r8 = a0["headersList"]
		r7 = r8["get"]
		r9 = "Sec-WebSocket-Protocol"
		if (!r7(r9))
		{
			r9 = "Server did not respond with sent protocols."
			ACCU = Scope[616][13](Scope[617][3], r9)
			return undefined
		}
	}
	r8 = a0["headersList"]
	r7 = r8["get"]
	r9 = "Upgrade"
	r0 = r7(r9)
	ACCU = r7(r9) == null
	if (r7(r9) == null)
	{
		ACCU = undefined
	}
	else
	{
		r7 = r0[<invalid-map:6f4c6f74]
		ACCU = r7()
	}
	r7 = ACCU
	if (!r7 === "websocket")
	{
		r9 = "Server did not set Upgrade header to \"websocket\"."
		ACCU = Scope[616][13](Scope[617][3], r9)
		return undefined
	}
	r8 = a0["headersList"]
	r7 = r8["get"]
	r9 = "Connection"
	r1 = r7(r9)
	ACCU = r7(r9) == null
	if (r7(r9) == null)
	{
		ACCU = undefined
	}
	else
	{
		r7 = r1[<invalid-map:6f4c6f74]
		ACCU = r7()
	}
	r7 = ACCU
	if (!r7 === "upgrade")
	{
		r9 = "Server did not set Connection header to \"upgrade\"."
		ACCU = Scope[616][13](Scope[617][3], r9)
		return undefined
	}
	r8 = a0["headersList"]
	r7 = r8["get"]
	r9 = "Sec-WebSocket-Accept"
	r2 = r7(r9)
	r11 = "sha1"
	r9 = Scope[616][26]["createHash"](r11)
	r8 = r9["update"]
	r8 = r8((Scope[617][6] + Scope[616][2]))
	r7 = r8["digest"]
	r9 = "base64"
	r3 = r7(r9)
	if (!r2 === r3)
	{
		r9 = "Incorrect hash received in Sec-WebSocket-Accept header."
		ACCU = Scope[616][13](Scope[617][3], r9)
		return undefined
	}
	r8 = a0["headersList"]
	r7 = r8["get"]
	r9 = "Sec-WebSocket-Extensions"
	r4 = r7(r9)
	r5 = undefined
	if (!r4 == null)
	{
		r5 = Scope[616][17](r4)
		r7 = r5["has"]
		r9 = "permessage-deflate"
		if (!r7(r9))
		{
			r9 = "Sec-WebSocket-Extensions header does not match."
			ACCU = Scope[616][13](Scope[617][3], r9)
			return undefined
		}
	}
	r8 = a0["headersList"]
	r7 = r8["get"]
	r9 = "Sec-WebSocket-Protocol"
	r6 = r7(r9)
	if (!r7(r9) == null)
	{
		r9 = "sec-websocket-protocol"
		r8 = Scope[616][24](r9, Scope[617][5]["headersList"])
		r7 = r8[<invalid-map:6c636e69]
		if (!r7(r6))
		{
			r9 = "Protocol was not set in the opening handshake."
			ACCU = Scope[616][13](Scope[617][3], r9)
			return undefined
		}
	}
	r8 = a0["socket"]
	r7 = r8["on"]
	r9 = "data"
	ACCU = r7(r9, Scope[616][27])
	r8 = a0["socket"]
	r7 = r8["on"]
	r9 = <undefined
	ACCU = r7(r9, Scope[616][28])
	r8 = a0["socket"]
	r7 = r8["on"]
	r9 = "error"
	ACCU = r7(r9, Scope[616][29])
	if (Scope[616][18][<undefined]["hasSubscribers"])
	{
		r11 = a0["socket"]
		r10 = r11["address"]
		{"address": <uninitialized_value, "protocol": <uninitialized_value, "extensions": <uninitialized_value}["address"] = r10()
		{"address": <uninitialized_value, "protocol": <uninitialized_value, "extensions": <uninitialized_value}["protocol"] = r6
		{"address": <uninitialized_value, "protocol": <uninitialized_value, "extensions": <uninitialized_value}["extensions"] = r4
		ACCU = Scope[616][18][<undefined]["publish"]({"address": <uninitialized_value, "protocol": <uninitialized_value, "extensions": <uninitialized_value})
	}
	ACCU = Scope[617][2](a0, r5)
	return undefined
}
function func_unknown_1324849()
{
	r1 = Scope[1]
	Scope[618][2] = null
	Scope[618][3] = null
	Scope[618][4] = null
	Scope[618][5] = null
	Scope[618][6] = null
	Scope[618][7] = func_unknown_1325071
	if (Scope[1][2430])
	{
		return Scope[1][2429]
	}
	Scope[1][2430] = 1
	r2 = Scope[1][2422]()
	Scope[618][2] = r2["maxUnsigned16Bit"]
	Scope[618][3] = 16386
	Scope[618][4] = undefined
	Scope[618][5] = null
	Scope[618][6] = Scope[618][3]
	r2 = <context>
	try
	{
		r4 = "node:crypto"
		Scope[618][4] = Scope[1][3](r4)
	}
	catch
	{
		ACCU = null
		{"randomFillSync": <uninitialized_value}["randomFillSync"] = func_unknown_1324990
		Scope[618][4] = {"randomFillSync": <uninitialized_value}
	}
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_1325194, null, func_unknown_1325226)
	{"WebsocketFrameSend": <uninitialized_value}["WebsocketFrameSend"] = func_unknown_1325194
	Scope[1][2429] = {"WebsocketFrameSend": <uninitialized_value}
	return Scope[1][2429]
}
function func_unknown_1325226(a0)
{
	r0 = this["frameData"]
	r1 = Scope[618][7]()
	ACCU = r0 == null
	if (r0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["byteLength"]
	}
	if (!ACCU == undefined)
	{
		ACCU = 0
	}
	r2 = ACCU
	r3 = ACCU
	r4 = 6
	if (r3 > Scope[618][2])
	{
		r4 = (6 + 8)
		r3 = 127
	}
	else
	{
		if (r2 > 125)
		{
			r4 = (r4 + 2)
			r3 = 126
		}
	}
	r9 = (r2 + r4)
	r5 = Buffer["allocUnsafe"](r9)
	r5[1] = 0
	r5[0] = 0
	r5[0] = (r5[0] | 128)
	r9 = (r5[0] & 240)
	r5[0] = (r9 + a0)
	r8 = (r4 - 4)
	r5[r8] = r1[0]
	r8 = (r4 - 3)
	r5[r8] = r1[1]
	r8 = (r4 - 2)
	r5[r8] = r1[2]
	r8 = (r4 - 1)
	r5[r8] = r1[3]
	r5[1] = r3
	if (r3 === 126)
	{
		r7 = r5["writeUInt16BE"]
		ACCU = r7(r2, 2)
	}
	else
	{
		if (r3 === 127)
		{
			r5[3] = 0
			r5[2] = 0
			r7 = r5["writeUIntBE"]
			r8 = r5
			r9 = r2
			ACCU = r7(r9, 4, 6)
		}
	}
	r5[1] = (r5[1] | 128)
	r6 = 0
	while (true)
	{
		if (!r6 < r2) break
		r8 = (r4 + r6)
		r9 = r0[r6]
		r5[r8] = (r9 ^ r1[(r6 & 3)])
		r6++
		r6 = r6
	}
	return r5
}
function func_unknown_1325194(a0)
{
	this["frameData"] = a0
	return undefined
}
function func_unknown_1324990(a0, a1, a2)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		a0[r0] = ((<invalid-map:6874614d[<invalid-map:646e6172]() * 255) | 0)
		r0++
		r0 = r0
	}
	return a0
}
function func_unknown_1325071()
{
	if (Scope[618][6] === Scope[618][3])
	{
		Scope[618][6] = 0
		ACCU = Scope[618][5]
		if (!Scope[618][5] == undefined)
		{
			ACCU = Buffer["allocUnsafe"](Scope[618][3])
			Scope[618][5] = Buffer["allocUnsafe"](Scope[618][3])
		}
		r2 = ACCU
		ACCU = Scope[618][4]["randomFillSync"](r2, 0, Scope[618][3])
	}
	r3 = Number(Scope[618][6])
	Number(Scope[618][6])++
	Scope[618][6] = Number(Scope[618][6])
	[0, 0, 0, 0][0] = Scope[618][5][r3]
	r3 = Number(Scope[618][6])
	Number(Scope[618][6])++
	Scope[618][6] = Number(Scope[618][6])
	[0, 0, 0, 0][1] = Scope[618][5][r3]
	r3 = Number(Scope[618][6])
	Number(Scope[618][6])++
	Scope[618][6] = Number(Scope[618][6])
	[0, 0, 0, 0][2] = Scope[618][5][r3]
	r3 = Number(Scope[618][6])
	Number(Scope[618][6])++
	Scope[618][6] = Number(Scope[618][6])
	[0, 0, 0, 0][3] = Scope[618][5][r3]
	return [0, 0, 0, 0]
}
function func_unknown_1322515()
{
	r12 = Scope[1]
	Scope[619][2] = null
	Scope[619][3] = null
	Scope[619][4] = null
	Scope[619][5] = null
	Scope[619][6] = null
	Scope[619][7] = null
	Scope[619][8] = null
	Scope[619][9] = null
	Scope[619][10] = null
	Scope[619][11] = null
	Scope[619][12] = null
	Scope[619][13] = null
	Scope[619][14] = func_unknown_1322932
	Scope[619][15] = func_unknown_1323245
	Scope[619][16] = func_unknown_1323708
	Scope[619][17] = func_unknown_1323879
	Scope[619][18] = func_unknown_1323936
	Scope[619][19] = func_unknown_1323976
	Scope[619][20] = null
	if (Scope[1][2427])
	{
		return Scope[1][2426]
	}
	Scope[1][2427] = 1
	r13 = Scope[1][2425]()
	Scope[619][2] = r13["kReadyState"]
	Scope[619][3] = r13["kController"]
	Scope[619][4] = r13["kResponse"]
	Scope[619][5] = r13["kBinaryType"]
	Scope[619][6] = r13["kWebSocketURL"]
	r13 = Scope[1][2422]()
	Scope[619][7] = r13["states"]
	Scope[619][8] = r13["opcodes"]
	r13 = Scope[1][2419]()
	Scope[619][9] = r13[<undefined]
	Scope[619][10] = r13["createFastMessageEvent"]
	Scope[619][11] = Scope[1][45]["isUtf8"]
	r13 = Scope[1][1954]()
	Scope[619][12] = r13["collectASequenceOfCodePointsFast"]
	Scope[619][13] = r13["removeHTTPWhitespace"]
	ACCU = typeof(process["versions"]["icu"]) == "string"
	r10 = typeof(process["versions"]["icu"]) == "string"
	if (typeof(process["versions"]["icu"]) == "string")
	{
		r14 = "utf-8"
		ACCU = <undefined
		ACCU = new <undefined(r14, {"fatal": <true})
	}
	else
	{
		ACCU = undefined
	}
	r11 = ACCU
	ACCU = r10
	if (r10)
	{
		r14 = r11["decode"]
		r13 = r14["bind"]
		ACCU = r13(r11)
	}
	else
	{
		ACCU = func_unknown_1324434
	}
	Scope[619][20] = ACCU
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isConnecting"] = func_unknown_1322781
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isEstablished"] = func_unknown_1322822
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isClosing"] = func_unknown_1322857
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isClosed"] = func_unknown_1322895
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["fireEvent"] = Scope[619][14]
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isValidSubprotocol"] = func_unknown_1323365
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isValidStatusCode"] = func_unknown_1323627
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["failWebsocketConnection"] = Scope[619][16]
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["websocketMessageReceived"] = func_unknown_1323011
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["utf8Decode"] = Scope[619][20]
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isControlFrame"] = Scope[619][17]
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isContinuationFrame"] = Scope[619][18]
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isTextBinaryFrame"] = Scope[619][19]
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isValidOpcode"] = func_unknown_1324022
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["parseExtensions"] = func_unknown_1324060
	{"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}["isValidClientWindowBits"] = func_unknown_1324224
	Scope[1][2426] = {"isConnecting": <uninitialized_value, "isEstablished": <uninitialized_value, "isClosing": <uninitialized_value, "isClosed": <uninitialized_value, "fireEvent": <uninitialized_value, "isValidSubprotocol": <uninitialized_value, "isValidStatusCode": <uninitialized_value, "failWebsocketConnection": <uninitialized_value, "websocketMessageReceived": <uninitialized_value, "utf8Decode": <uninitialized_value, "isControlFrame": <uninitialized_value, "isContinuationFrame": <uninitialized_value, "isTextBinaryFrame": <uninitialized_value, "isValidOpcode": <uninitialized_value, "parseExtensions": <uninitialized_value, "isValidClientWindowBits": <uninitialized_value}
	return Scope[1][2426]
}
