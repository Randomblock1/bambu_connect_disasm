function func_unknown_1342657(a0)
{
	r0 = Scope[602][9]["util"]["Type"](a0)
	if (r0 === "Object")
	{
		if (Scope[602][30](a0))
		{
			return Scope[602][9]["converters"][<undefined](a0, {"strict": <false})
		}
		if (ArrayBuffer[<invalid-map:69567369](a0))
			|| (Scope[602][32]["isArrayBuffer"](a0))
		{
			return Scope[602][9]["converters"]["BufferSource"](a0)
		}
	}
	return Scope[602][9]["converters"]["USVString"](a0)
}
function func_unknown_1342461(a0)
{
	r0 = Scope[602][9]["util"]["Type"](a0)
	if (r0 === "Object")
	ACCU = Symbol[<invalid-map:72657469] in a0
		&& (!Symbol[<invalid-map:72657469] in a0)
	{
		ACCU = Scope[602][9]["converters"]["WebSocketInit"](a0)
	}
	else
	{
		{"protocols": <uninitialized_value}["protocols"] = Scope[602][9]["converters"]["DOMString or sequence<DOMString"](a0)
		ACCU = {"protocols": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_1342304()
{
	return Scope[602][31]()
}
function func_unknown_1342228()
{
	ACCU = Array
	return new Array(0)
}
function func_unknown_1341954(a0, a1, a2)
{
	r0 = Scope[602][9]["util"]["Type"](a0)
	if (r0 === "Object")
	ACCU = Symbol[<invalid-map:72657469] in a0
		&& (Symbol[<invalid-map:72657469] in a0)
	{
		ACCU = Scope[602][9]["converters"]["sequence<DOMString"](a0)
	}
	else
	{
		r2 = a0
		r3 = a1
		r4 = a2
		ACCU = Scope[602][9]["converters"]["DOMString"](r2, r3, r4)
	}
	return ACCU
}
function func_unknown_1340970(a0, a1)
{
	this[Scope[602][19]] = a0
	ACCU = Scope[602][29]
	r4 = this
	r5 = a1
	r0 = new Scope[602][29](r4, r5)
	r3 = r0["on"]
	r5 = "drain"
	ACCU = r3(r5, Scope[602][36])
	r3 = r0["on"]
	r5 = "error"
	r6 = Scope[602][37]["bind"](this)
	ACCU = r3(r5, r6)
	r3 = a0["socket"]
	r3["ws"] = this
	this[Scope[602][21]] = r0
	r7 = a0["socket"]
	ACCU = Scope[602][35]
	r6 = new Scope[602][35](r7)
	r4 = this
	ACCU = Scope[1][12](r4, Scope[602][6], r6)
	this[Scope[602][16]] = Scope[602][12]["OPEN"]
	r4 = a0["headersList"]
	r3 = r4["get"]
	r5 = "sec-websocket-extensions"
	r1 = r3(r5)
	if (!(r3(r5) === null))
	{
		r4 = this
		r6 = r1
		ACCU = Scope[1][12](r4, Scope[602][5], r6)
	}
	r4 = a0["headersList"]
	r3 = r4["get"]
	r5 = "sec-websocket-protocol"
	r2 = r3(r5)
	if (!(r3(r5) === null))
	{
		r4 = this
		r6 = r2
		ACCU = Scope[1][12](r4, Scope[602][4], r6)
	}
	r4 = <undefined
	ACCU = Scope[602][26](r4, this)
	return undefined
}
function func_unknown_1340789(a0)
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	if (!a0 === "blob")
		&& (!a0 === "arraybuffer")
	{
		r2 = "blob"
		this[Scope[602][18]] = "blob"
		ACCU = r2
	}
	else
	{
		this[Scope[602][18]] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_1340736()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	return this[Scope[602][18]]
}
function func_unknown_1340519(a0)
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	if (r0["message"])
	{
		r0 = this[<undefined]
		r2 = "message"
		r3 = Scope[1][10](this, Scope[602][2])
		r3 = r3["message"]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0["message"] = a0
		r0 = this[<undefined]
		r2 = "message"
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0["message"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1340457()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	return r0["message"]
}
function func_unknown_1340253(a0)
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	if (r0[<undefined])
	{
		r0 = this[<undefined]
		r2 = <undefined
		r3 = Scope[1][10](this, Scope[602][2])
		r3 = r3[<undefined]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0[<undefined] = a0
		r0 = this[<undefined]
		r2 = <undefined
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0[<undefined] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1340195()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	return r0[<undefined]
}
function func_unknown_1339993(a0)
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	if (r0["error"])
	{
		r0 = this[<undefined]
		r2 = "error"
		r3 = Scope[1][10](this, Scope[602][2])
		r3 = r3["error"]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0["error"] = a0
		r0 = this[<undefined]
		r2 = "error"
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0["error"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1339935()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	return r0["error"]
}
function func_unknown_1339739(a0)
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	if (r0[<undefined])
	{
		r0 = this[<undefined]
		r2 = <undefined
		r3 = Scope[1][10](this, Scope[602][2])
		r3 = r3[<undefined]
		ACCU = r0(r2, r3)
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0[<undefined] = a0
		r0 = this[<undefined]
		r2 = <undefined
		ACCU = r0(r2, a0)
	}
	else
	{
		r0 = Scope[1][10](this, Scope[602][2])
		r0[<undefined] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_1339683()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r0 = Scope[1][10](this, Scope[602][2])
	return r0[<undefined]
}
function func_unknown_1339632()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	return Scope[1][10](this, Scope[602][4])
}
function func_unknown_1339579()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	return Scope[1][10](this, Scope[602][5])
}
function func_unknown_1339523()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r1 = this[Scope[602][15]]
	return Scope[602][10](r1)
}
function func_unknown_1339475()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	return Scope[1][10](this, Scope[602][3])
}
function func_unknown_1339418()
{
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	return this[Scope[602][16]]
}
function func_unknown_1338667(a0)
{
	r2 = Scope[603]
	Scope[604][2] = this
	Scope[604][3] = a0
	r1 = unmapped(a0)
	ACCU = Scope[602][9]["brandCheck"](Scope[604][2], Scope[603][2])
	r0 = "WebSocket.send"
	r5 = r1
	r7 = r0
	ACCU = Scope[602][9]["argumentLengthCheck"](r5, 1, r7)
	r7 = "data"
	r6 = r0
	Scope[604][3] = Scope[602][9]["converters"]["WebSocketSendData"](Scope[604][3], r6, r7)
	if (Scope[602][22](Scope[604][2]))
	{
		r4 = "Sent before connected."
		r5 = "InvalidStateError"
		ACCU = <undefined
		throw new <undefined(r4, r5)
	}
	if (Scope[602][23](Scope[604][2]))
	{
		if (!Scope[602][24](Scope[604][2]))
		{
			if (typeof(Scope[604][3]) == "string")
			{
				r3 = Scope[604]
				Scope[605][2] = null
				Scope[605][2] = Buffer["byteLength"](Scope[604][3])
				r7 = Scope[1][10](Scope[604][2], Scope[602][3])
				r7 = (r7 + Scope[605][2])
				ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r7)
				r5 = Scope[1][10](Scope[604][2], Scope[602][6])
				r4 = r5["add"]
				ACCU = r4(Scope[604][3], func_unknown_1339000, Scope[602][14]["string"])
				ACCU = Scope[604]
			}
			else
			{
				if (Scope[602][32]["isArrayBuffer"](Scope[604][3]))
				{
					r7 = Scope[1][10](Scope[604][2], Scope[602][3])
					r7 = (r7 + Scope[604][3]["byteLength"])
					ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r7)
					r5 = Scope[1][10](Scope[604][2], Scope[602][6])
					r4 = r5["add"]
					ACCU = r4(Scope[604][3], func_unknown_1339117, Scope[602][14]["arrayBuffer"])
				}
				else
				{
					if (ArrayBuffer[<invalid-map:69567369](Scope[604][3]))
					{
						r7 = Scope[1][10](Scope[604][2], Scope[602][3])
						r7 = (r7 + Scope[604][3]["byteLength"])
						ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r7)
						r5 = Scope[1][10](Scope[604][2], Scope[602][6])
						r4 = r5["add"]
						ACCU = r4(Scope[604][3], func_unknown_1339250, Scope[602][14]["typedArray"])
					}
					else
					{
						if (Scope[602][30](Scope[604][3]))
						{
							r7 = Scope[1][10](Scope[604][2], Scope[602][3])
							r7 = (r7 + Scope[604][3]["size"])
							ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r7)
							r5 = Scope[1][10](Scope[604][2], Scope[602][6])
							r4 = r5["add"]
							ACCU = r4(Scope[604][3], func_unknown_1339360, Scope[602][14]["blob"])
						}
					}
				}
			}
		}
	}
	return undefined
}
function func_unknown_1339360()
{
	r3 = Scope[1][10](Scope[604][2], Scope[602][3])
	r3 = (r3 - Scope[604][3]["size"])
	ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r3)
	return undefined
}
function func_unknown_1339250()
{
	r3 = Scope[1][10](Scope[604][2], Scope[602][3])
	r3 = (r3 - Scope[604][3]["byteLength"])
	ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r3)
	return undefined
}
function func_unknown_1339117()
{
	r3 = Scope[1][10](Scope[604][2], Scope[602][3])
	r3 = (r3 - Scope[604][3]["byteLength"])
	ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r3)
	return undefined
}
function func_unknown_1339000()
{
	r3 = Scope[1][10](Scope[604][2], Scope[602][3])
	r3 = (r3 - Scope[605][2])
	ACCU = Scope[1][12](Scope[604][2], Scope[602][3], r3)
	return undefined
}
function func_unknown_1338206(a0, a1)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = Scope[602][9]["brandCheck"](this, Scope[603][2])
	r2 = "WebSocket.close"
	if (!(r0 === undefined))
	{
		r8 = "code"
		r6 = r0
		r7 = r2
		r0 = Scope[602][9]["converters"]["unsigned short"](r6, r7, r8, {"clamp": <true})
	}
	if (!(r1 === undefined))
	{
		r8 = <invalid-map:73616572
		r6 = r1
		r7 = r2
		r1 = Scope[602][9]["converters"]["USVString"](r6, r7, r8)
	}
	if (!r0 == undefined)
	{
		if (!r0 === 1000)
		{
			if (r0 < 3000)
				|| (r0 > 4999)
			{
				r5 = "invalid code"
				r6 = "InvalidAccessError"
				ACCU = <undefined
				throw new <undefined(r5, r6)
			}
		}
	}
	r3 = 0
	if (!r1 == undefined)
	{
		r3 = Buffer["byteLength"](r1)
		if (r3 > 123)
		{
			r5 = "Reason must be less than 123 bytes; received"
			r5 = (r5 + String(r3))
			r6 = "SyntaxError"
			ACCU = <undefined
			throw new <undefined(r5, r6)
		}
	}
	r5 = this
	r6 = r0
	r7 = r1
	r8 = r3
	ACCU = Scope[602][28](r5, r6, r7, r8)
	return undefined
}
function func_unknown_1336965(a0, a1)
{
	r10 = Scope[603]
	Scope[606][2] = this
	r4 = unmapped(a0)
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = []
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r12 = <closure>
	r14 = r0
	r13 = r16
	if (!r15)
	{
		ACCU = r14
		r13 = new r13(r0)
	}
	ACCU = Scope[606][2]
	Scope[606][2] = r13
	ACCU = Scope[1][11](Scope[606][2], Scope[602][7])
	ACCU = Scope[1][11](Scope[606][2], Scope[602][2], {<undefined: null, "error": null, <undefined: null, "message": null})
	ACCU = Scope[1][11](Scope[606][2], Scope[602][3], 0)
	r15 = ""
	ACCU = Scope[1][11](Scope[606][2], Scope[602][4], r15)
	r15 = ""
	ACCU = Scope[1][11](Scope[606][2], Scope[602][5], r15)
	ACCU = Scope[1][11](Scope[606][2], Scope[602][6])
	ACCU = Scope[602][9]["util"]["markAsUncloneable"](Scope[606][2])
	r5 = "WebSocket constructor"
	r14 = r4
	r16 = r5
	ACCU = Scope[602][9]["argumentLengthCheck"](r14, 1, r16)
	r16 = "options"
	r14 = r3
	r15 = r5
	r6 = Scope[602][9]["converters"]["DOMString or sequence<DOMString> or WebSocketInit"](r14, r15, r16)
	r16 = "url"
	r14 = r2
	r15 = r5
	r2 = Scope[602][9]["converters"]["USVString"](r14, r15, r16)
	r3 = r6["protocols"]
	ACCU = undefined
	r8 = undefined
	r12 = <context>
	try
	{
		ACCU = <undefined
		r14 = r2
		ACCU = new <undefined(r14, Scope[602][11]["settingsObject"]["baseUrl"])
		r8 = new <undefined(r14, Scope[602][11]["settingsObject"]["baseUrl"])
	}
	catch
	{
		r13 = ACCU
		ACCU = null
		r13 = Scope[606]
		r16 = "SyntaxError"
		ACCU = <undefined
		throw new <undefined(Scope[607][2], r16)
	}
	r12 = r8["protocol"]
	if (r12 === "http:")
	{
		r13 = "ws:"
		r8["protocol"] = "ws:"
		ACCU = r13
	}
	else
	{
		r12 = r8["protocol"]
		if (r12 === "https:")
		{
			r13 = "wss:"
			r8["protocol"] = "wss:"
			ACCU = r13
		}
	}
	r12 = r8["protocol"]
	if (!r12 === "ws:")
	{
		r12 = r8["protocol"]
		if (!r12 === "wss:")
		{
			r13 = "Expected a ws: or wss: protocol, got"
			r13 = (r13 + String(r8["protocol"]))
			r14 = "SyntaxError"
			ACCU = <undefined
			throw new <undefined(r13, r14)
		}
	}
	if (r8["hash"])
	r13 = r8[<invalid-map:66657268]
	r12 = r13[<invalid-map:73646e65]
	r14 = "#"
		|| (r12(r14))
	{
		r13 = "Got fragment"
		r14 = "SyntaxError"
		ACCU = <undefined
		throw new <undefined(r13, r14)
	}
	if (typeof(r3) == "string")
	{
		[0][0] = r3
		r3 = [0]
		ACCU = [0]
	}
	r12 = r3["length"]
	r14 = r3[<invalid-map:70616d]
	r14 = r14(func_unknown_1337820)
	ACCU = Set
	r13 = new Set(r14)
	if (!r12 === r13["size"])
	{
		r13 = "Invalid Sec-WebSocket-Protocol value"
		r14 = "SyntaxError"
		ACCU = <undefined
		throw new <undefined(r13, r14)
	}
	r12 = r3["length"]
	if (r12 > 0)
	{
		r12 = r3[<invalid-map:72657665]
		if (!r12(func_unknown_1337947))
		{
			r13 = "Invalid Sec-WebSocket-Protocol value"
			r14 = "SyntaxError"
			ACCU = <undefined
			throw new <undefined(r13, r14)
		}
	}
	r15 = r8[<invalid-map:66657268]
	ACCU = <undefined
	Scope[606][2][Scope[602][15]] = new <undefined(r15)
	r15 = r8
	r16 = r3
	r20 = r6
	Scope[606][2][Scope[602][17]] = Scope[602][27](r15, r16, Scope[602][11]["settingsObject"], Scope[606][2], func_unknown_1338107, r20)
	Scope[606][2][Scope[602][16]] = Scope[603][2]["CONNECTING"]
	Scope[606][2][Scope[602][20]] = Scope[602][13]["NOT_SENT"]
	Scope[606][2][Scope[602][18]] = "blob"
	return Scope[606][2]
}
function func_unknown_1338107(a0, a1)
{
	r1 = Scope[1][13](Scope[606][2], Scope[602][7], Scope[602][8])
	r0 = r1[<invalid-map:6c6c6163]
	r3 = a0
	r4 = a1
	return r0(Scope[606][2], r3, r4)
}
function func_unknown_1337947(a0)
{
	return Scope[602][25](a0)
}
function func_unknown_1337820(a0)
{
	r0 = a0[<invalid-map:6f4c6f74]
	return r0()
}
function func_unknown_1342904(a0)
{
	r1 = Scope[602]
	Scope[608][2] = a0
	Scope[608][3] = null
	Scope[608][3] = undefined
	r0 = undefined
	if (Scope[608][2] instanceof Scope[602][34])
	{
		Scope[608][3] = Scope[608][2][<invalid-map:73616572]
		r0 = Scope[608][2]["code"]
	}
	else
	{
		Scope[608][3] = Scope[608][2]["message"]
	}
	r3 = "error"
	r4 = this
	ACCU = Scope[602][26](r3, r4, func_unknown_1342982)
	ACCU = Scope[602][28](this, r0)
	return undefined
}
function func_unknown_1342982()
{
	r1 = "error"
	{"error": <uninitialized_value, "message": <uninitialized_value}["error"] = Scope[608][2]
	{"error": <uninitialized_value, "message": <uninitialized_value}["message"] = Scope[608][3]
	ACCU = Scope[602][33]
	return new Scope[602][33](r1, {"error": <uninitialized_value, "message": <uninitialized_value})
}
function func_unknown_1342864()
{
	r1 = this["ws"]
	r1 = r1[Scope[602][19]]
	r1 = r1["socket"]
	r0 = r1["resume"]
	ACCU = r0()
	return undefined
}
function func_unknown_1335238()
{
	r1 = Scope[1]
	Scope[609][7] = null
	Scope[609][8] = null
	Scope[609][9] = null
	Scope[609][10] = null
	Scope[609][11] = null
	Scope[609][12] = func_unknown_1336023
	Scope[609][13] = func_unknown_1336102
	if (Scope[1][2442])
	{
		return Scope[1][2441]
	}
	Scope[1][2442] = 1
	r2 = Scope[1][2431]()
	Scope[609][7] = r2["WebsocketFrameSend"]
	r2 = Scope[1][2422]()
	Scope[609][8] = r2["opcodes"]
	Scope[609][9] = r2["sendHints"]
	Scope[609][10] = Scope[1][2165]
	Scope[609][11] = Buffer[Symbol[<invalid-map:63657073]]
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_1335388, null, func_unknown_1335461)
	Scope[609][2] = new WeakMap(func_unknown_1335388)
	Scope[609][3] = new WeakMap(func_unknown_1335388)
	Scope[609][4] = new WeakMap(func_unknown_1335388)
	Scope[609][5] = new WeakSet(func_unknown_1335388)
	Scope[609][6] = func_unknown_1335831
	{"SendQueue": <uninitialized_value}["SendQueue"] = func_unknown_1335388
	Scope[1][2441] = {"SendQueue": <uninitialized_value}
	return Scope[1][2441]
}
async function func_unknown_1335831()
{
	r3 = <closure>
	r4 = this
	r0 = ACCU
	r3 = <context>
	try
	{
		r5 = this
		ACCU = Scope[1][12](r5, Scope[609][3], true)
		r4 = Scope[1][10]
		r1 = Scope[1][10](this, Scope[609][2])
		while (true)
		{
			r4 = r1["isEmpty"]
			if (r4()) break
			r4 = r1[<invalid-map:66696873]
			r2 = r4()
			if (!(r2["promise"] === null))
			{
				r5 = r2["promise"]
				r4 = r0
				r4 = await r5
				r5 = _GeneratorGetResumeMode(r0)
				if (!r5 === 0)
				{
					throw r4
				}
				ACCU = r4
			}
			r5 = Scope[1][10](this, Scope[609][4])
			r4 = r5[<undefined]
			r6 = r2["frame"]
			r7 = r2["callback"]
			ACCU = r4(r6, r7)
			r2["frame"] = null
			r2["callback"] = null
		}
		r5 = this
		ACCU = Scope[1][12](r5, Scope[609][3], false)
		r5 = undefined
		r4 = r0
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1335461(a0, a1, a2)
{
	r2 = Scope[609]
	Scope[610][2] = a2
	Scope[610][3] = null
	if (!Scope[610][2] === Scope[609][9]["blob"])
	{
		r0 = Scope[609][12](a0, Scope[610][2])
		if (!Scope[1][10](this, Scope[609][3]))
		{
			r4 = Scope[1][10](this, Scope[609][4])
			r3 = r4[<undefined]
			ACCU = r3(r0, a1)
		}
		else
		{
			{"promise": null, "callback": <uninitialized_value, "frame": <uninitialized_value}["callback"] = a1
			{"promise": null, "callback": <uninitialized_value, "frame": <uninitialized_value}["frame"] = r0
			r4 = Scope[1][10](this, Scope[609][2])
			r3 = r4[<invalid-map:68737570]
			ACCU = r3({"promise": null, "callback": <uninitialized_value, "frame": <uninitialized_value})
		}
		return undefined
	}
	r5 = a0["arrayBuffer"]
	r5 = r5()
	r4 = r5["then"]
	{"promise": <uninitialized_value, "callback": <uninitialized_value, "frame": null}["promise"] = r4(func_unknown_1335644)
	{"promise": <uninitialized_value, "callback": <uninitialized_value, "frame": null}["callback"] = a1
	Scope[610][3] = {"promise": <uninitialized_value, "callback": <uninitialized_value, "frame": null}
	r4 = Scope[1][10](this, Scope[609][2])
	r3 = r4[<invalid-map:68737570]
	ACCU = r3(Scope[610][3])
	if (!Scope[1][10](this, Scope[609][3]))
	{
		r5 = this
		r4 = Scope[1][13](r5, Scope[609][5], Scope[609][6])
		r3 = r4[<invalid-map:6c6c6163]
		ACCU = r3(this)
	}
	return undefined
}
function func_unknown_1335644(a0)
{
	Scope[610][3]["promise"] = null
	Scope[610][3]["frame"] = Scope[609][12](a0, Scope[610][2])
	return undefined
}
function func_unknown_1335388(a0)
{
	ACCU = Scope[1][11](this, Scope[609][5])
	r3 = new Scope[609][10](Scope[1][11])
	r1 = this
	ACCU = Scope[1][11](r1, Scope[609][2], r3)
	r1 = this
	ACCU = Scope[1][11](r1, Scope[609][3], false)
	ACCU = Scope[1][11](this, Scope[609][4])
	r1 = this
	r3 = a0
	ACCU = Scope[1][12](r1, Scope[609][4], r3)
	return undefined
}
function func_unknown_1336102(a0, a1)
{
	r0 = a1
	CASE_1 = r0 === Scope[609][9]["arrayBuffer"]
	CASE_2 = r0 === Scope[609][9]["blob"]
	CASE_3 = r0 === Scope[609][9]["typedArray"]
	switch ()
	case a1 === Scope[609][9]["string"]:
	{
		return Buffer["from"](a0)
	}
	case CASE_1:
	case CASE_2:
	{
		ACCU = Scope[609][11]
		return new Scope[609][11](Scope[609][11])
	}
	case CASE_3:
	{
		r1 = a0["buffer"]
		r2 = a0["byteOffset"]
		r3 = a0["byteLength"]
		ACCU = Scope[609][11]
		return new Scope[609][11](r1, r2, r3)
	}
	default:
	{}
	return undefined
}
function func_unknown_1336023(a0, a1)
{
	r2 = Scope[609][13](a0, a1)
	ACCU = Scope[609][7]
	r1 = new Scope[609][7](r2)
	r0 = r1["createFrame"]
	ACCU = a1 === Scope[609][9]["string"]
	if (a1 === Scope[609][9]["string"])
	{
		ACCU = Scope[609][8]["TEXT"]
	}
	else
	{
		ACCU = Scope[609][8]["BINARY"]
	}
	r2 = ACCU
	return r0(r2)
}
function func_unknown_1330249()
{
	r2 = Scope[1]
	Scope[611][9] = null
	Scope[611][10] = null
	Scope[611][11] = null
	Scope[611][12] = null
	Scope[611][13] = null
	Scope[611][14] = null
	Scope[611][15] = null
	Scope[611][16] = null
	Scope[611][17] = null
	Scope[611][18] = null
	Scope[611][19] = null
	Scope[611][20] = null
	Scope[611][21] = null
	Scope[611][22] = null
	Scope[611][23] = null
	Scope[611][24] = null
	Scope[611][25] = null
	Scope[611][26] = null
	Scope[611][27] = null
	Scope[611][28] = null
	Scope[611][29] = null
	Scope[611][30] = null
	if (Scope[1][2439])
	{
		return Scope[1][2438]
	}
	Scope[1][2439] = 1
	Scope[611][9] = Scope[1][40]
	r3 = Scope[1][2422]()
	Scope[611][10] = r3["parserStates"]
	Scope[611][11] = r3["opcodes"]
	Scope[611][12] = r3["states"]
	Scope[611][13] = r3["emptyBuffer"]
	Scope[611][14] = r3["sentCloseFrameState"]
	r3 = Scope[1][2425]()
	Scope[611][15] = r3["kReadyState"]
	Scope[611][16] = r3["kSentClose"]
	Scope[611][17] = r3["kResponse"]
	Scope[611][18] = r3["kReceivedClose"]
	Scope[611][19] = Scope[1][1878]["channels"]
	r3 = Scope[1][2428]()
	Scope[611][20] = r3["isValidStatusCode"]
	Scope[611][21] = r3["isValidOpcode"]
	Scope[611][22] = r3["failWebsocketConnection"]
	Scope[611][23] = r3["websocketMessageReceived"]
	Scope[611][24] = r3["utf8Decode"]
	Scope[611][25] = r3["isControlFrame"]
	Scope[611][26] = r3["isTextBinaryFrame"]
	Scope[611][27] = r3["isContinuationFrame"]
	r3 = Scope[1][2431]()
	Scope[611][28] = r3["WebsocketFrameSend"]
	r3 = Scope[1][2434]()
	Scope[611][29] = r3["closeWebSocketConnection"]
	r3 = Scope[1][2437]()
	Scope[611][30] = r3["PerMessageDeflate"]
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_1330760, Scope[1][44]["Writable"], func_unknown_1330992, func_unknown_1331077, func_unknown_1333434, func_unknown_1333922, func_unknown_1334251, func_unknown_1335059)
	Scope[611][2] = new WeakMap(Scope[1][44]["Writable"])
	Scope[611][3] = new WeakMap(Scope[1][44]["Writable"])
	Scope[611][4] = new WeakMap(Scope[1][44]["Writable"])
	Scope[611][5] = new WeakMap(Scope[1][44]["Writable"])
	Scope[611][6] = new WeakMap(Scope[1][44]["Writable"])
	Scope[611][7] = new WeakMap(Scope[1][44]["Writable"])
	Scope[611][8] = new WeakMap(Scope[1][44]["Writable"])
	{"ByteParser": <uninitialized_value}["ByteParser"] = func_unknown_1330760
	Scope[1][2438] = {"ByteParser": <uninitialized_value}
	return Scope[1][2438]
}
function func_unknown_1335059()
{
	r0 = Scope[1][10](this, Scope[611][6])
	return r0["closeInfo"]
}
function func_unknown_1334251(a0)
{
	r7 = Scope[611]
	Scope[612][2] = this
	r8 = Scope[1][10](Scope[612][2], Scope[611][6])
	r0 = r8["opcode"]
	r1 = r8["payloadLength"]
	if (r0 === Scope[611][11]["CLOSE"])
	{
		if (r1 === 1)
		{
			r10 = "Received close frame with a 1-byte body."
			ACCU = Scope[611][22](Scope[612][2]["ws"], r10)
			return false
		}
		r8 = Scope[1][10](Scope[612][2], Scope[611][6])
		r8["closeInfo"] = Scope[612][2]["parseCloseBody"](a0)
		r8 = Scope[1][10](Scope[612][2], Scope[611][6])
		r8 = r8["closeInfo"]
		if (r8["error"])
		{
			r8 = Scope[1][10](Scope[612][2], Scope[611][6])
			r8 = r8["closeInfo"]
			r5 = r8["code"]
			r6 = r8[<invalid-map:73616572]
			r12 = r6["length"]
			r10 = r5
			r11 = r6
			ACCU = Scope[611][29](Scope[612][2]["ws"], r10, r11, r12)
			ACCU = Scope[611][22](Scope[612][2]["ws"], r6)
			return false
		}
		if (!Scope[612][2]["ws"][Scope[611][16]] === Scope[611][14]["SENT"])
		{
			r3 = Scope[611][13]
			r8 = Scope[1][10](Scope[612][2], Scope[611][6])
			r8 = r8["closeInfo"]
			if (r8["code"])
			{
				r3 = Buffer["allocUnsafe"](2)
				r8 = r3["writeUInt16BE"]
				r10 = Scope[1][10](Scope[612][2], Scope[611][6])
				r10 = r10["closeInfo"]
				r10 = r10["code"]
				ACCU = r8(r10, 0)
			}
			ACCU = Scope[611][28]
			r4 = new Scope[611][28](r3)
			r10 = r4["createFrame"]
			r10 = r10(Scope[611][11]["CLOSE"])
			ACCU = Scope[612][2]["ws"][Scope[611][17]]["socket"][<undefined](r10, func_unknown_1334741)
		}
		Scope[612][2]["ws"][Scope[611][15]] = Scope[611][12]["CLOSING"]
		Scope[612][2]["ws"][Scope[611][18]] = true
		return false
	}
	if (r0 === Scope[611][11]["PING"])
	{
		if (!Scope[612][2]["ws"][Scope[611][18]])
		{
			ACCU = Scope[611][28]
			r2 = new Scope[611][28](r0)
			r10 = r2["createFrame"]
			r10 = r10(Scope[611][11]["PONG"])
			ACCU = Scope[612][2]["ws"][Scope[611][17]]["socket"][<undefined](r10)
			if (Scope[611][19]["ping"]["hasSubscribers"])
			{
				{"payload": <uninitialized_value}["payload"] = a0
				ACCU = Scope[611][19]["ping"]["publish"]({"payload": <uninitialized_value})
			}
		}
	}
	else
	{
		if (r0 === Scope[611][11]["PONG"])
		{
			if (Scope[611][19]["pong"]["hasSubscribers"])
			{
				{"payload": <uninitialized_value}["payload"] = a0
				ACCU = Scope[611][19]["pong"]["publish"]({"payload": <uninitialized_value})
			}
		}
	}
	return true
}
function func_unknown_1334741(a0)
{
	if (!a0)
	{
		Scope[612][2]["ws"][Scope[611][16]] = Scope[611][14]["SENT"]
		ACCU = Scope[611][14]["SENT"]
	}
	return undefined
}
function func_unknown_1333922(a0)
{
	r3 = a0["length"]
	r3 = !(r3 === 1)
	ACCU = Scope[611][9](r3)
	r0 = undefined
	r2 = a0["length"]
	if (r2 >= 2)
	{
		r2 = a0["readUInt16BE"]
		r0 = r2(0)
	}
	if (!r0 == undefined)
	{
		if (!Scope[611][20](r0))
		{
			return {"code": 1002, <invalid-map:73616572: "Invalid status code", "error": <true}
		}
	}
	r2 = a0[<invalid-map:61627573]
	r1 = r2(2)
	r2 = r1[0]
	if (r2 === 239)
	{
		r2 = r1[1]
		if (r2 === 187)
		{
			r2 = r1[2]
			if (r2 === 191)
			{
				r2 = r1[<invalid-map:61627573]
				r1 = r2(3)
			}
		}
	}
	r2 = <context>
	try
	{
		r1 = Scope[611][24](r1)
	}
	catch
	{
		ACCU = null
		return {"code": 1007, <invalid-map:73616572: "Invalid UTF-8", "error": <true}
	}
	{"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "error": <false}["code"] = r0
	{"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "error": <false}[<invalid-map:73616572] = r1
	return {"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "error": <false}
}
function func_unknown_1333434(a0)
{
	if (a0 > Scope[1][10](this, Scope[611][3]))
	{
		r5 = "Called consume() before buffers satiated."
		ACCU = Error
		throw new Error(r5)
	}
	if (a0 === 0)
	{
		return Scope[611][13]
	}
	r4 = Scope[1][10](this, Scope[611][2])
	r4 = r4[0]
	r4 = r4["length"]
	if (r4 === a0)
	{
		r7 = Scope[1][10](this, Scope[611][3])
		r8 = Scope[1][10](this, Scope[611][2])
		r8 = r8[0]
		r7 = (r7 - r8["length"])
		r5 = this
		ACCU = Scope[1][12](r5, Scope[611][3], r7)
		r5 = Scope[1][10](this, Scope[611][2])
		r4 = r5[<invalid-map:66696873]
		return r4()
	}
	r0 = Buffer["allocUnsafe"](a0)
	r1 = 0
	while (true)
	{
		if (r1 === a0) break
		r4 = Scope[1][10](this, Scope[611][2])
		r2 = r4[0]
		r3 = r2["length"]
		r4 = (r3 + r1)
		if (r4 === a0)
		{
			r4 = r0["set"]
			r7 = Scope[1][10](this, Scope[611][2])
			r6 = r7[<invalid-map:66696873]
			r6 = r6()
			ACCU = r4(r6, r1)
			break
		}
		r4 = (r3 + r1)
		if (r4 > a0)
		{
			r4 = r0["set"]
			r6 = r2[<invalid-map:61627573]
			r9 = (a0 - r1)
			r6 = r6(0, r9)
			ACCU = r4(r6, r1)
			r4 = Scope[1][10](this, Scope[611][2])
			r6 = r2[<invalid-map:61627573]
			r8 = (a0 - r1)
			r4[0] = r6(r8)
			break
		}
		r4 = r0["set"]
		r7 = Scope[1][10](this, Scope[611][2])
		r6 = r7[<invalid-map:66696873]
		r6 = r6()
		ACCU = r4(r6, r1)
		r4 = r1
		r1 = (r1 + r2["length"])
	}
	r7 = Scope[1][10](this, Scope[611][3])
	r7 = (r7 - a0)
	r5 = this
	ACCU = Scope[1][12](r5, Scope[611][3], r7)
	return r0
}
function func_unknown_1331077(a0)
{
	r15 = Scope[611]
	Scope[613][2] = this
	Scope[613][3] = a0
	while (true)
	{
		if (!Scope[1][10](Scope[613][2], Scope[None][4])) break
		r16 = Scope[1][10](Scope[613][2], Scope[None][5])
		if (r16 === Scope[None][10]["INFO"])
		{
			r16 = Scope[1][10](Scope[613][2], Scope[None][3])
			if (r16 < 2)
			{
				return Scope[613][3]()
			}
			r6 = Scope[613][2]["consume"](2)
			r16 = (r6[0] & 128)
			r7 = !(r16 === 0)
			r8 = (r6[0] & 15)
			r16 = (r6[1] & 128)
			r9 = r16 === 128
			ACCU = !(r7)
			if (!(r7))
			{
				ACCU = !(r8 === Scope[None][11]["CONTINUATION"])
			}
			r10 = ACCU
			r11 = (r6[1] & 127)
			r12 = (r6[0] & 64)
			r13 = (r6[0] & 32)
			r14 = (r6[0] & 16)
			if (!Scope[None][21](r8))
			{
				r18 = "Invalid opcode received"
				ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
				return Scope[613][3]()
			}
			if (r9)
			{
				r18 = "Frame cannot be masked"
				ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
				return Scope[613][3]()
			}
			if (!r12 === 0)
			{
				r17 = Scope[1][10](Scope[613][2], Scope[None][8])
				r16 = r17["has"]
				r18 = "permessage-deflate"
				if (!r16(r18))
				{
					r18 = "Expected RSV1 to be clear."
					ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
					return undefined
				}
			}
			if (!r13 === 0)
				|| (!r14 === 0)
			{
				r18 = "RSV1, RSV2, RSV3 must be clear"
				ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
				return undefined
			}
			if (r10)
			{
				if (!Scope[None][26](r8))
				{
					r18 = "Invalid frame type was fragmented."
					ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
					return undefined
				}
			}
			if (Scope[None][26](r8))
			{
				r16 = Scope[1][10](Scope[613][2], Scope[None][7])
				r16 = r16["length"]
				if (r16 > 0)
				{
					r18 = "Expected continuation frame"
					ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
					return undefined
				}
			}
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			if (r16["fragmented"])
			{
				if (r10)
				{
					r18 = "Fragmented frame exceeded 125 bytes."
					ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
					return undefined
				}
			}
			if (r11 > 125)
				|| (r10)
			{
				if (Scope[None][25](r8))
				{
					r18 = "Control frame either too large or fragmented"
					ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
					return undefined
				}
			}
			if (Scope[None][27](r8))
			{
				r16 = Scope[1][10](Scope[613][2], Scope[None][7])
				r16 = r16["length"]
				if (r16 === 0)
				{
					r16 = Scope[1][10](Scope[613][2], Scope[None][6])
					if (!r16["compressed"])
					{
						r18 = "Unexpected continuation frame"
						ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
						return undefined
					}
				}
			}
			if (r11 <= 125)
			{
				r16 = Scope[1][10](Scope[613][2], Scope[None][6])
				r16["payloadLength"] = r11
				ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["READ_DATA"])
			}
			else
			{
				if (r11 === 126)
				{
					ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["PAYLOADLENGTH_16"])
				}
				else
				{
					if (r11 === 127)
					{
						ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["PAYLOADLENGTH_64"])
					}
				}
			}
			if (Scope[None][26](r8))
			{
				r16 = Scope[1][10](Scope[613][2], Scope[None][6])
				r16["binaryType"] = r8
				r16 = Scope[1][10](Scope[613][2], Scope[None][6])
				r17 = !(r12 === 0)
				r16["compressed"] = !(r12 === 0)
				ACCU = r17
			}
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			r16["opcode"] = r8
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			r16["masked"] = r9
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			r16["fin"] = r7
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			r16["fragmented"] = r10
			continue
		}
		r16 = Scope[1][10](Scope[613][2], Scope[None][5])
		if (r16 === Scope[None][10]["PAYLOADLENGTH_16"])
		{
			r16 = Scope[1][10](Scope[613][2], Scope[None][3])
			if (r16 < 2)
			{
				return Scope[613][3]()
			}
			r5 = Scope[613][2]["consume"](2)
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			r17 = r5["readUInt16BE"]
			r16["payloadLength"] = r17(0)
			ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["READ_DATA"])
			continue
		}
		r16 = Scope[1][10](Scope[613][2], Scope[None][5])
		if (r16 === Scope[None][10]["PAYLOADLENGTH_64"])
		{
			r16 = Scope[1][10](Scope[613][2], Scope[None][3])
			if (r16 < 8)
			{
				return Scope[613][3]()
			}
			r2 = Scope[613][2]["consume"](8)
			r16 = r2["readUInt32BE"]
			r3 = r16(0)
			if (r3 > 2147483647.0)
			{
				r18 = "Received payload length > 2^31 bytes."
				ACCU = Scope[None][22](Scope[613][2]["ws"], r18)
				return undefined
			}
			r16 = r2["readUInt32BE"]
			r4 = r16(4)
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			r17 = (r3 << 8)
			r16["payloadLength"] = (r17 + r4)
			ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["READ_DATA"])
			continue
		}
		r16 = Scope[1][10](Scope[613][2], Scope[None][5])
		if (!r16 === Scope[None][10]["READ_DATA"]) continue
		r16 = Scope[1][10](Scope[613][2], Scope[None][3])
		r17 = Scope[1][10](Scope[613][2], Scope[None][6])
		if (r16 < r17["payloadLength"])
		{
			return Scope[613][3]()
		}
		r18 = Scope[1][10](Scope[613][2], Scope[None][6])
		r18 = r18["payloadLength"]
		r0 = Scope[613][2]["consume"](r18)
		r17 = Scope[1][10](Scope[613][2], Scope[None][6])
		r17 = r17["opcode"]
		if (Scope[None][25](r17))
		{
			r19 = Scope[613][2]["parseControlFrame"](r0)
			ACCU = Scope[1][12](Scope[613][2], Scope[None][4], r19)
			ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["INFO"])
			continue
		}
		r16 = Scope[1][10](Scope[613][2], Scope[None][6])
		if (r16["compressed"])
		{
			r18 = Scope[1][10](Scope[613][2], Scope[None][8])
			r17 = r18["get"]
			r19 = "permessage-deflate"
			r17 = r17(r19)
			r16 = r17["decompress"]
			r19 = Scope[1][10](Scope[613][2], Scope[None][6])
			r19 = r19["fin"]
			r18 = r0
			ACCU = r16(r18, r19, func_unknown_1332963)
			ACCU = Scope[1][12](Scope[613][2], Scope[None][4], false)
			break
		}
		r17 = Scope[1][10](Scope[613][2], Scope[None][7])
		r16 = r17[<invalid-map:68737570]
		ACCU = r16(r0)
		r16 = Scope[1][10](Scope[613][2], Scope[None][6])
		if (!r16["fragmented"])
		{
			r16 = Scope[1][10](Scope[613][2], Scope[None][6])
			if (r16["fin"])
			{
				r18 = Scope[1][10](Scope[613][2], Scope[None][7])
				r1 = Buffer[<invalid-map:636e6f63](r18)
				r18 = Scope[1][10](Scope[613][2], Scope[None][6])
				r18 = r18["binaryType"]
				r19 = r1
				ACCU = Scope[None][23](Scope[613][2]["ws"], r18, r19)
				r16 = Scope[1][10](Scope[613][2], Scope[None][7])
				r16["length"] = 0
			}
		}
		ACCU = Scope[1][12](Scope[613][2], Scope[None][5], Scope[None][10]["INFO"])
	}
	return undefined
}
