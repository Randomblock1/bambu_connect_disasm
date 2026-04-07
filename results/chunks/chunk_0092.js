function func_unknown_1324434(a0)
{
	if (Scope[619][11](a0))
	{
		r0 = a0["toString"]
		r2 = "utf-8"
		return r0(r2)
	}
	r1 = "Invalid utf-8 received."
	ACCU = TypeError
	throw new TypeError(r1)
}
function func_unknown_1324224(a0)
{
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (!r1 < 48)
		{
			if (!r1 > 57) continue
		}
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1324060(a0)
{
	r0 = {"position": 0}
	r1 = new Map({"position": 0})
	while (true)
	{
		r5 = r0["position"]
		if (!r5 < a0["length"]) break
		r6 = ";"
		r7 = a0
		r8 = r0
		r2 = Scope[619][12](r6, r7, r8)
		r5 = r2[<invalid-map:696c7073]
		r7 = "="
		r5 = r5(r7)
		r7 = GetIterator(r5)
		r6 = r7["next"]
		r8 = false
		ACCU = null
		r11 = null
		r12 = <context>
		try
		{
			if (!false)
			r8 = true
			r13 = r6()
			ACCU = r13["done"]
				&& (!r13["done"])
			{
				r13 = r13["value"]
				r8 = false
				ACCU = r13
			}
			else
			{
				r3 = undefined
				if (!r8)
				r8 = true
				r13 = r6()
					&& (!r13["done"])
				r13 = r13["value"]
				r8 = false
					&& (r13 == undefined)
				{
					r4 = ""
					r10 = -1
					r9 = -1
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
			r14 = <context>
			try
			{
				if (!r7["return"] == undefined)
				{
					r15 = r7["return"]
					ACCU = r15()
				}
				catch {}
			}
		}
		if (r9 === 0)
		{
			ACCU = r11
			throw r10
		}
		r5 = r1["set"]
		r8 = r3
		r7 = Scope[619][13](r8, true, false)
		r9 = r4
		r8 = Scope[619][13](r9, false, true)
		ACCU = r5(r7, r8)
		r0["position"]++
		r0["position"] = r0["position"]
	}
	return r1
}
function func_unknown_1324022(a0)
{
	ACCU = Scope[619][19](a0)
	if (!Scope[619][19](a0))
	{
		ACCU = Scope[619][18](a0)
		if (!Scope[619][18](a0))
		{
			ACCU = Scope[619][17](a0)
		}
	}
	return ACCU
}
function func_unknown_1323976(a0)
{
	ACCU = a0 === Scope[619][8]["TEXT"]
	if (!a0 === Scope[619][8]["TEXT"])
	{
		ACCU = a0 === Scope[619][8]["BINARY"]
	}
	return ACCU
}
function func_unknown_1323936(a0)
{
	return a0 === Scope[619][8]["CONTINUATION"]
}
function func_unknown_1323879(a0)
{
	ACCU = a0 === Scope[619][8]["CLOSE"]
	if (!a0 === Scope[619][8]["CLOSE"])
	{
		ACCU = a0 === Scope[619][8]["PING"]
		if (!a0 === Scope[619][8]["PING"])
		{
			ACCU = a0 === Scope[619][8]["PONG"]
		}
	}
	return ACCU
}
function func_unknown_1323708(a0, a1)
{
	r2 = a0
	if (!a0 == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r2)
	}
	r3 = ToName(Scope[619][3])
	r0 = r2[ToName(Scope[619][3])]
	r3 = ToName(Scope[619][4])
	r1 = r2[ToName(Scope[619][4])]
	r2 = r0["abort"]
	ACCU = r2()
	if (!(r1 == null))
	{
		if (r1["socket"])
		{
			r2 = r1["socket"]
			if (!(r2["destroyed"]))
			{
				r3 = r1["socket"]
				r2 = r3["destroy"]
				ACCU = r2()
			}
		}
	}
	if (a1)
	{
		r3 = "error"
		ACCU = Error
		{"error": <uninitialized_value, "message": <uninitialized_value}["error"] = new Error(r1)
		{"error": <uninitialized_value, "message": <uninitialized_value}["message"] = a1
		r4 = a0
		ACCU = Scope[619][14](r3, r4, func_unknown_1323819, {"error": <uninitialized_value, "message": <uninitialized_value})
	}
	return undefined
}
function func_unknown_1323819(a0, a1)
{
	ACCU = Scope[619][9]
	r1 = a0
	r2 = a1
	return new Scope[619][9](r1, r2)
}
function func_unknown_1323627(a0)
{
	if (a0 >= 1000)
	ACCU = a0 < 1015
		&& (a0 < 1015)
	{
		ACCU = !(a0 === 1004)
		if (!(a0 === 1004))
		{
			if (!(a0 === 1005))
			{
				ACCU = !(a0 === 1006)
			}
		}
	}
	else
	{
		ACCU = a0 >= 3000
		if (a0 >= 3000)
		{
			ACCU = a0 <= 4999
		}
	}
	return ACCU
}
function func_unknown_1323365(a0)
{
	r2 = a0["length"]
	if (r2 === 0)
	{
		return false
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[<invalid-map:72616863]
		r1 = r2(r0)
		if (!r1 < 33)
		{
			if (!r1 > 126)
			{
				if (!r1 === 34)
				{
					if (!r1 === 40)
					{
						if (!r1 === 41)
						{
							if (!r1 === 44)
							{
								if (!r1 === 47)
								{
									if (!r1 === 58)
									{
										if (!r1 === 59)
										{
											if (!r1 === 60)
											{
												if (!r1 === 61)
												{
													if (!r1 === 62)
													{
														if (!r1 === 63)
														{
															if (!r1 === 64)
															{
																if (!r1 === 91)
																{
																	if (!r1 === 92)
																	{
																		if (!r1 === 93)
																		{
																			if (!r1 === 123)
																			{
																				if (!r1 === 125) continue
																			}
																		}
																	}
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_1323245(a0)
{
	r0 = a0["byteLength"]
	r1 = a0["buffer"]
	ACCU = r0 === r1["byteLength"]
	if (r0 === r1["byteLength"])
	{
		ACCU = a0["buffer"]
	}
	else
	{
		r1 = a0["buffer"]
		r0 = r1[<invalid-map:63696c73]
		r2 = a0["byteOffset"]
		r3 = a0["byteOffset"]
		r3 = (r3 + a0["byteLength"])
		ACCU = r0(r2, r3)
	}
	return ACCU
}
function func_unknown_1323011(a0, a1, a2)
{
	r1 = a0[Scope[619][2]]
	if (!r1 === Scope[619][7]["OPEN"])
	{
		return undefined
	}
	r0 = undefined
	if (a1 === Scope[619][8]["TEXT"])
	{
		r1 = <context>
		try
		{
			r0 = Scope[619][20](a2)
		}
		catch
		{
			ACCU = null
			r4 = "Received invalid UTF-8 in text frame."
			ACCU = Scope[619][16](a0, r4)
			return undefined
		}
	}
	else
	{
		if (a1 === Scope[619][8]["BINARY"])
		{
			r2 = a0[Scope[619][5]]
			if (r2 === "blob")
			{
				[0][0] = a2
				ACCU = <undefined
				r0 = new <undefined([0])
			}
			else
			{
				r0 = Scope[619][15](a2)
			}
		}
	}
	r2 = "message"
	r6 = a0[Scope[619][6]]
	{<undefined: <uninitialized_value, "data": <uninitialized_value}[<undefined] = r6[<undefined]
	{<undefined: <uninitialized_value, "data": <uninitialized_value}["data"] = r0
	r3 = a0
	ACCU = Scope[619][14](r2, r3, Scope[619][10], {<undefined: <uninitialized_value, "data": <uninitialized_value})
	return undefined
}
function func_unknown_1322932(a0, a1, a2, a3)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = func_unknown_1322939
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	ACCU = a3
	if (a3 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a3
	}
	r3 = ACCU
	r4 = r2(r0, r3)
	r5 = r1[<undefined]
	ACCU = r5(r4)
	return undefined
}
function func_unknown_1322939(a0, a1)
{
	ACCU = <undefined
	r1 = a0
	r2 = a1
	return new <undefined(r1, r2)
}
function func_unknown_1322895(a0)
{
	r0 = a0[Scope[619][2]]
	return r0 === Scope[619][7]["CLOSED"]
}
function func_unknown_1322857(a0)
{
	r0 = a0[Scope[619][2]]
	return r0 === Scope[619][7]["CLOSING"]
}
function func_unknown_1322822(a0)
{
	r0 = a0[Scope[619][2]]
	return r0 === Scope[619][7]["OPEN"]
}
function func_unknown_1322781(a0)
{
	r0 = a0[Scope[619][2]]
	return r0 === Scope[619][7]["CONNECTING"]
}
function func_unknown_1322201()
{
	if (!Scope[1][2424])
	{
		Scope[1][2424] = 1
		r2 = "url"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kWebSocketURL"] = Symbol(r2)
		r2 = "ready state"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kReadyState"] = Symbol(r2)
		r2 = "controller"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kController"] = Symbol(r2)
		r2 = "response"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kResponse"] = Symbol(r2)
		r2 = "binary type"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kBinaryType"] = Symbol(r2)
		r2 = "sent close"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kSentClose"] = Symbol(r2)
		r2 = "received close"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kReceivedClose"] = Symbol(r2)
		r2 = "byte parser"
		{"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}["kByteParser"] = Symbol(r2)
		Scope[1][2423] = {"kWebSocketURL": <uninitialized_value, "kReadyState": <uninitialized_value, "kController": <uninitialized_value, "kResponse": <uninitialized_value, "kBinaryType": <uninitialized_value, "kSentClose": <uninitialized_value, "kReceivedClose": <uninitialized_value, "kByteParser": <uninitialized_value}
	}
	return Scope[1][2423]
}
function func_unknown_1321639()
{
	if (Scope[1][2421])
	{
		return Scope[1][2420]
	}
	Scope[1][2421] = 1
	r0 = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
	r7 = Buffer["allocUnsafe"](0)
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["uid"] = r0
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["sentCloseFrameState"] = {"NOT_SENT": 0, "PROCESSING": 1, "SENT": 2}
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["staticPropertyDescriptors"] = {"enumerable": <true, "writable": <false, "configurable": <false}
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["states"] = {"CONNECTING": 0, "OPEN": 1, "CLOSING": 2, "CLOSED": 3}
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["opcodes"] = {"CONTINUATION": 0, "TEXT": 1, "BINARY": 2, "CLOSE": 8, "PING": 9, "PONG": 10}
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["maxUnsigned16Bit"] = 65535
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["parserStates"] = {"INFO": 0, "PAYLOADLENGTH_16": 2, "PAYLOADLENGTH_64": 3, "READ_DATA": 4}
	{"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}["emptyBuffer"] = r7
	Scope[1][2420] = {"uid": <uninitialized_value, "sentCloseFrameState": <uninitialized_value, "staticPropertyDescriptors": <uninitialized_value, "states": <uninitialized_value, "opcodes": <uninitialized_value, "maxUnsigned16Bit": <uninitialized_value, "parserStates": <uninitialized_value, "emptyBuffer": <uninitialized_value, "sendHints": {"string": 1, "typedArray": 2, "arrayBuffer": 3, "blob": 4}}
	return Scope[1][2420]
}
function func_unknown_1317187()
{
	r10 = Scope[1]
	Scope[620][5] = null
	Scope[620][6] = null
	if (Scope[1][2418])
	{
		return Scope[1][2417]
	}
	Scope[1][2418] = 1
	r11 = Scope[1][1957]()
	Scope[620][5] = r11["webidl"]
	Scope[620][6] = Scope[1][1841]["kConstruct"]
	r11 = Scope[620]
	Scope[621][2] = null
	r13 = <ClassBoilerplate
	ACCU = DefineClass(r13, func_unknown_1317341, <undefined, func_unknown_1317692, func_unknown_1317748, func_unknown_1317811, func_unknown_1317874, func_unknown_1317931, func_unknown_1318059, func_unknown_1318307)
	Scope[621][2] = func_unknown_1317341
	Scope[620][2] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	delete Scope[620]["createFastMessageEvent"]
	r11 = Scope[620]
	Scope[622][2] = null
	r13 = <ClassBoilerplate
	ACCU = DefineClass(r13, func_unknown_1318671, <undefined, func_unknown_1318898, func_unknown_1318956, func_unknown_1319012)
	Scope[622][2] = func_unknown_1318671
	Scope[620][3] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	r6 = Scope[620]
	r11 = Scope[620]
	Scope[623][2] = null
	r13 = <ClassBoilerplate
	ACCU = DefineClass(r13, func_unknown_1319125, <undefined, func_unknown_1319352, func_unknown_1319413, func_unknown_1319473, func_unknown_1319530, func_unknown_1319586)
	Scope[623][2] = func_unknown_1319125
	Scope[620][4] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	r8 = Scope[620]
	r15 = ToName(Symbol[<invalid-map:74536f74])
	{}[r15] = {"value": <undefined, "configurable": <true}
	r15 = "data"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = <undefined
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "lastEventId"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "source"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "ports"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "initMessageEvent"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[620]["prototype"], {})
	r15 = ToName(Symbol[<invalid-map:74536f74])
	{}[r15] = {"value": <undefined, "configurable": <true}
	r15 = <invalid-map:73616572
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "code"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "wasClean"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[620]["prototype"], {})
	r15 = ToName(Symbol[<invalid-map:74536f74])
	{}[r15] = {"value": <undefined, "configurable": <true}
	r15 = "message"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "filename"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "lineno"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "colno"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	r15 = "error"
	{}[r15] = Scope[1][1876]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[620]["prototype"], {})
	Scope[620][5]["converters"][<undefined] = Scope[620][5]["interfaceConverter"](Scope[1][51][<undefined])
	Scope[620][5]["converters"]["sequence<MessagePort"] = Scope[620][5]["sequenceConverter"](Scope[620][5]["converters"][<undefined])
	{"key": "bubbles", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["boolean"]
	{"key": "bubbles", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320290
	[0, 0, 0][0] = {"key": "bubbles", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "cancelable", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["boolean"]
	{"key": "cancelable", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320360
	[0, 0, 0][1] = {"key": "cancelable", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "composed", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["boolean"]
	{"key": "composed", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320428
	[0, 0, 0][2] = {"key": "composed", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r14 = Array.from([0, 0, 0])
	r15 = r14["length"]
	{"key": "data", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"][<invalid-map:796e61]
	{"key": "data", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320554
	r14[r15] = {"key": "data", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": <undefined, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["USVString"]
	{"key": <undefined, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320624
	r14[r15] = {"key": <undefined, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "lastEventId", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["DOMString"]
	{"key": "lastEventId", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320697
	r14[r15] = {"key": "lastEventId", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "source", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["nullableConverter"](Scope[620][5]["converters"][<undefined])
	{"key": "source", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320788
	r14[r15] = {"key": "source", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "ports", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["sequence<MessagePort"]
	{"key": "ports", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1320872
	r14[r15] = {"key": "ports", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	Scope[620][5]["converters"]["MessageEventInit"] = Scope[620][5]["dictionaryConverter"](r14)
	r14 = Array.from([0, 0, 0])
	r15 = r14["length"]
	{"key": "wasClean", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["boolean"]
	{"key": "wasClean", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321008
	r14[r15] = {"key": "wasClean", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "code", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["unsigned short"]
	{"key": "code", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321082
	r14[r15] = {"key": "code", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": <invalid-map:73616572, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["USVString"]
	{"key": <invalid-map:73616572, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321149
	r14[r15] = {"key": <invalid-map:73616572, "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	Scope[620][5]["converters"]["CloseEventInit"] = Scope[620][5]["dictionaryConverter"](r14)
	r14 = Array.from([0, 0, 0])
	r15 = r14["length"]
	{"key": "message", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["DOMString"]
	{"key": "message", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321276
	r14[r15] = {"key": "message", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "filename", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["USVString"]
	{"key": "filename", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321346
	r14[r15] = {"key": "filename", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "lineno", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["unsigned long"]
	{"key": "lineno", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321421
	r14[r15] = {"key": "lineno", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "colno", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[620][5]["converters"]["unsigned long"]
	{"key": "colno", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1321494
	r14[r15] = {"key": "colno", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	r15++
	r15 = r15
	{"key": "error", "converter": <uninitialized_value}["converter"] = Scope[620][5]["converters"][<invalid-map:796e61]
	r14[r15] = {"key": "error", "converter": <uninitialized_value}
	Scope[620][5]["converters"]["ErrorEventInit"] = Scope[620][5]["dictionaryConverter"](r14)
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "createFastMessageEvent": <uninitialized_value}[<undefined] = Scope[620]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "createFastMessageEvent": <uninitialized_value}[<undefined] = Scope[620]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "createFastMessageEvent": <uninitialized_value}[<undefined] = Scope[620]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "createFastMessageEvent": <uninitialized_value}["createFastMessageEvent"] = Scope[620]["createFastMessageEvent"]
	Scope[1][2417] = {<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "createFastMessageEvent": <uninitialized_value}
	return Scope[1][2417]
}
