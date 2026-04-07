function func_unknown_447224(a0, a1, a2)
{
	r9 = "upgrade"
	ACCU = Scope[1199][5]["emit"](r9, a0)
	if (!Scope[1199][5][<undefined] === Scope[1195][29]["CONNECTING"])
	{
		return undefined
	}
	Scope[1199][5]["_req"] = null
	ACCU = Scope[1199][10]
	Scope[1199][10] = null
	r7 = a0["headers"]
	r0 = r7["upgrade"]
	if (r7["upgrade"] == undefined)
	r7 = r0[<invalid-map:6f4c6f74]
	r7 = r7()
		|| (!r7 === "websocket")
	{
		r10 = "Invalid Upgrade header"
		r9 = a1
		ACCU = Scope[1195][34](Scope[1199][5], r9, r10)
		return undefined
	}
	r10 = "sha1"
	r9 = Scope[1195][7](r10)
	r8 = r9["update"]
	r8 = r8((Scope[1199][7] + Scope[1195][15]))
	r7 = r8["digest"]
	r9 = "base64"
	r1 = r7(r9)
	r7 = a0["headers"]
	r7 = r7["sec-websocket-accept"]
	if (!r7 === r1)
	{
		r10 = "Invalid Sec-WebSocket-Accept header"
		r9 = a1
		ACCU = Scope[1195][34](Scope[1199][5], r9, r10)
		return undefined
	}
	r7 = a0["headers"]
	r2 = r7["sec-websocket-protocol"]
	r3 = undefined
	if (!r2 == undefined)
	{
		if (Scope[1199][8]["size"])
		{
			if (!Scope[1199][8]["has"](r2))
			{
				r3 = "Server sent an invalid subprotocol"
			}
		}
		else
		{
			r3 = "Server sent a subprotocol but none was requested"
		}
	}
	else
	{
		if (Scope[1199][8]["size"])
		{
			r3 = "Server sent no subprotocol"
		}
	}
	if (r3)
	{
		r9 = a1
		r10 = r3
		ACCU = Scope[1195][34](Scope[1199][5], r9, r10)
		return undefined
	}
	if (r2)
	{
		Scope[1199][5]["_protocol"] = r2
		ACCU = r2
	}
	r7 = a0["headers"]
	r4 = r7["sec-websocket-extensions"]
	if (!r7["sec-websocket-extensions"] == undefined)
	{
		if (!Scope[1199][9])
		{
			r10 = "Server sent a Sec-WebSocket-Extensions header but no extension was requested"
			r9 = a1
			ACCU = Scope[1195][34](Scope[1199][5], r9, r10)
			return undefined
		}
		r5 = undefined
		r7 = <context>
		try
		{
			r5 = Scope[1195][22](r4)
		}
		catch
		{
			ACCU = null
			r11 = "Invalid Sec-WebSocket-Extensions header"
			r10 = a1
			ACCU = Scope[1195][34](Scope[1199][5], r10, r11)
			return undefined
		}
		r6 = Object["keys"](r5)
		r7 = r6["length"]
		if (!r7 === 1)
		r7 = r6[0]
			|| (!r7 === Scope[1195][9]["extensionName"])
		{
			r10 = "Server indicated an extension that was not requested"
			r9 = a1
			ACCU = Scope[1195][34](Scope[1199][5], r9, r10)
			return undefined
		}
		r7 = <context>
		try
		{
			r10 = r5[Scope[1195][9]["extensionName"]]
			ACCU = Scope[1199][9]["accept"](r10)
		}
		catch
		{
			ACCU = null
			r11 = "Invalid Sec-WebSocket-Extensions header"
			r10 = a1
			ACCU = Scope[1195][34](Scope[1199][5], r10, r11)
			return undefined
		}
		Scope[1199][5]["_extensions"][Scope[1195][9]["extensionName"]] = Scope[1199][9]
	}
	{"allowSynchronousEvents": <uninitialized_value, "generateMask": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["allowSynchronousEvents"] = Scope[1199][6]["allowSynchronousEvents"]
	{"allowSynchronousEvents": <uninitialized_value, "generateMask": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["generateMask"] = Scope[1199][6]["generateMask"]
	{"allowSynchronousEvents": <uninitialized_value, "generateMask": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["maxPayload"] = Scope[1199][6]["maxPayload"]
	{"allowSynchronousEvents": <uninitialized_value, "generateMask": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["skipUTF8Validation"] = Scope[1199][6]["skipUTF8Validation"]
	r9 = a1
	r10 = a2
	ACCU = Scope[1199][5]["setSocket"](r9, r10, {"allowSynchronousEvents": <uninitialized_value, "generateMask": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value})
	return undefined
}
function func_unknown_446817(a0)
{
	r4 = a0["headers"]
	r0 = r4[<undefined]
	r1 = a0["statusCode"]
	if (r0)
		&& (Scope[1199][6]["followRedirects"])
		&& (r1 >= 300)
		&& (r1 < 400)
	{
		Scope[1199][5]["_redirects"]++
		Scope[1199][5]["_redirects"] = Scope[1199][5]["_redirects"]
		if (Scope[1199][5]["_redirects"] > Scope[1199][6]["maxRedirects"])
		{
			r7 = "Maximum redirects exceeded"
			ACCU = Scope[1195][34](Scope[1199][5], Scope[1199][10], r7)
			return undefined
		}
		ACCU = Scope[1199][10]["abort"]()
		r2 = undefined
		r4 = <context>
		try
		{
			ACCU = Scope[1195][8]
			r6 = r0
			r2 = new Scope[1195][8](r6, Scope[1199][4])
		}
		catch
		{
			ACCU = null
			r6 = "Invalid URL:"
			r6 = (r6 + String(r0))
			ACCU = SyntaxError
			r3 = new SyntaxError(r6)
			ACCU = Scope[1195][31](Scope[1199][5], r3)
			return undefined
		}
		r6 = r2
		ACCU = Scope[1195][30](Scope[1199][5], r6, Scope[1199][3], Scope[1199][2])
	}
	else
	{
		r6 = "unexpected-response"
		r8 = a0
		if (!Scope[1199][5]["emit"](r6, Scope[1199][10], r8))
		{
			r7 = "Unexpected server response:"
			r7 = (r7 + String(a0["statusCode"]))
			ACCU = Scope[1195][34](Scope[1199][5], Scope[1199][10], r7)
		}
	}
	return undefined
}
function func_unknown_446750(a0)
{
	if (!Scope[1199][10] === null)
	{
		if (!Scope[1199][10][Scope[1195][25]])
		{
			Scope[1199][5]["_req"] = null
			Scope[1199][10] = null
			ACCU = Scope[1195][31](Scope[1199][5], a0)
		}
	}
	return undefined
}
function func_unknown_446687()
{
	r3 = "Opening handshake has timed out"
	ACCU = Scope[1195][34](Scope[1199][5], Scope[1199][10], r3)
	return undefined
}
function func_unknown_435633()
{
	r2 = Scope[1]
	Scope[1200][2] = null
	Scope[1200][3] = func_unknown_435692
	if (Scope[1][650])
	{
		return Scope[1][649]
	}
	Scope[1][650] = 1
	r3 = Scope[1][639]()
	Scope[1200][2] = r3["tokenChars"]
	{"format": <uninitialized_value, <invalid-map:73726170: <uninitialized_value}["format"] = func_unknown_437538
	{"format": <uninitialized_value, <invalid-map:73726170: <uninitialized_value}[<invalid-map:73726170] = func_unknown_435746
	Scope[1][649] = {"format": <uninitialized_value, <invalid-map:73726170: <uninitialized_value}
	return Scope[1][649]
}
function func_unknown_437538(a0)
{
	r0 = Scope[1200]
	Scope[1201][2] = a0
	r3 = Object["keys"](Scope[1201][2])
	r2 = r3[<invalid-map:70616d]
	r2 = r2(func_unknown_437568)
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ","
	return r1(r3)
}
function func_unknown_437568(a0)
{
	r1 = Scope[1201]
	Scope[1202][2] = a0
	r0 = Scope[1201][2][Scope[1202][2]]
	if (!Array[<invalid-map:72417369](Scope[1201][2][Scope[1202][2]]))
	{
		[0][0] = Scope[1201][2][Scope[1202][2]]
		r0 = [0]
		ACCU = [0]
	}
	r3 = r0[<invalid-map:70616d]
	r3 = r3(func_unknown_437622)
	r2 = r3[<invalid-map:6e696f6a]
	r4 = ","
	return r2(r4)
}
function func_unknown_437622(a0)
{
	r0 = Scope[1202]
	Scope[1203][2] = a0
	[0][0] = Scope[1202][2]
	r5 = Object["keys"](Scope[1203][2])
	r4 = r5[<invalid-map:70616d]
	r4 = r4(func_unknown_437655)
	r2 = [0][<invalid-map:636e6f63](r4)
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ";"
	return r1(r3)
}
function func_unknown_437655(a0)
{
	r1 = Scope[1203]
	Scope[1204][2] = a0
	r0 = Scope[1203][2][Scope[1204][2]]
	if (!Array[<invalid-map:72417369](Scope[1203][2][Scope[1204][2]]))
	{
		[0][0] = Scope[1203][2][Scope[1204][2]]
		r0 = [0]
		ACCU = [0]
	}
	r3 = r0[<invalid-map:70616d]
	r3 = r3(func_unknown_437709)
	r2 = r3[<invalid-map:6e696f6a]
	r4 = ";"
	return r2(r4)
}
function func_unknown_437709(a0)
{
	ACCU = a0 === true
	if (a0 === true)
	{
		ACCU = Scope[1204][2]
	}
	else
	{
		r0 = String(Scope[1204][2])
		r0 = (r0 + "=")
		ACCU = (r0 + String(a0))
	}
	return ACCU
}
function func_unknown_435746(a0)
{
	r0 = Object[<invalid-map:61657263](null)
	r1 = Object[<invalid-map:61657263](null)
	r2 = false
	r3 = false
	r4 = false
	r5 = undefined
	r6 = undefined
	r7 = -1
	r8 = -1
	r9 = -1
	r10 = 0
	while (true)
	{
		if (!r10 < a0["length"]) break
		r14 = a0[<invalid-map:72616863]
		r8 = r14(r10)
		if (r5 == undefined)
		{
			if (r9 === -1)
				&& (Scope[1200][2][r8] === 1)
			{
				if (r7 === -1)
				{
					r7 = r10
					ACCU = r7
				}
			}
			else
			{
				if (!r10 === 0)
					&& (r8 === 32)
					|| (r8 === 9)
				{
					if (r9 === -1)
					{
						if (!(r7 === -1))
						{
							r9 = r10
							ACCU = r9
						}
					}
				}
				else
				{
					if (r8 === 59)
						|| (r8 === 44)
					{
						if (r7 === -1)
						{
							r15 = "Unexpected character at index"
							r15 = (r15 + String(r10))
							ACCU = SyntaxError
							throw new SyntaxError(r15)
						}
						if (r9 === -1)
						{
							r9 = r10
							ACCU = r9
						}
						r14 = a0[<invalid-map:63696c73]
						r13 = r14(r7, r9)
						if (r8 === 44)
						{
							r15 = r0
							r16 = r13
							r17 = r1
							ACCU = Scope[1200][3](r15, r16, r17)
							r1 = Object[<invalid-map:61657263](null)
						}
						else
						{
							r5 = r13
							ACCU = r5
						}
						r9 = -1
						r7 = -1
					}
					else
					{
						r15 = "Unexpected character at index"
						r15 = (r15 + String(r10))
						ACCU = SyntaxError
						throw new SyntaxError(r15)
					}
				}
			}
			continue
		}
		if (r6 == undefined)
		{
			if (r9 === -1)
				&& (Scope[1200][2][r8] === 1)
			{
				if (r7 === -1)
				{
					r7 = r10
					ACCU = r7
				}
			}
			else
			{
				if (r8 === 32)
					|| (r8 === 9)
				{
					if (r9 === -1)
					{
						if (!(r7 === -1))
						{
							r9 = r10
							ACCU = r9
						}
					}
				}
				else
				{
					if (r8 === 59)
						|| (r8 === 44)
					{
						if (r7 === -1)
						{
							r15 = "Unexpected character at index"
							r15 = (r15 + String(r10))
							ACCU = SyntaxError
							throw new SyntaxError(r15)
						}
						if (r9 === -1)
						{
							r9 = r10
							ACCU = r9
						}
						r16 = a0[<invalid-map:63696c73]
						r16 = r16(r7, r9)
						r15 = r1
						ACCU = Scope[1200][3](r15, r16, true)
						if (r8 === 44)
						{
							r15 = r0
							r16 = r5
							r17 = r1
							ACCU = Scope[1200][3](r15, r16, r17)
							r1 = Object[<invalid-map:61657263](null)
							r5 = undefined
						}
						r9 = -1
						r7 = -1
					}
					else
					{
						if (r8 === 61)
							&& (!r7 === -1)
							&& (r9 === -1)
						{
							r14 = a0[<invalid-map:63696c73]
							r6 = r14(r7, r10)
							r9 = -1
							r7 = -1
						}
						else
						{
							r15 = "Unexpected character at index"
							r15 = (r15 + String(r10))
							ACCU = SyntaxError
							throw new SyntaxError(r15)
						}
					}
				}
			}
			continue
		}
		if (r3)
		{
			if (!Scope[1200][2][r8] === 1)
			{
				r15 = "Unexpected character at index"
				r15 = (r15 + String(r10))
				ACCU = SyntaxError
				throw new SyntaxError(r15)
			}
			if (r7 === -1)
			{
				r7 = r10
				ACCU = r7
			}
			else
			{
				if (!r2)
				{
					r2 = true
				}
			}
			r3 = false
			continue
		}
		if (r4)
		{
			if (Scope[1200][2][r8] === 1)
			{
				if (r7 === -1)
				{
					r7 = r10
					ACCU = r7
				}
			}
			else
			{
				if (r8 === 34)
					&& (!r7 === -1)
				{
					r4 = false
					r9 = r10
					ACCU = r9
				}
				else
				{
					if (r8 === 92)
					{
						r3 = true
					}
					else
					{
						r15 = "Unexpected character at index"
						r15 = (r15 + String(r10))
						ACCU = SyntaxError
						throw new SyntaxError(r15)
					}
				}
			}
			continue
		}
		if (r8 === 34)
		{
			r14 = a0[<invalid-map:72616863]
			r16 = (r10 - 1)
			r14 = r14(r16)
			if (r14 === 61)
			{
				r4 = true
				continue
			}
		}
		if (r9 === -1)
		{
			if (Scope[1200][2][r8] === 1)
			{
				if (r7 === -1)
				{
					r7 = r10
					ACCU = r7
				}
				continue
			}
		}
		if (!r7 === -1)
		{
			if (r8 === 32)
				|| (r8 === 9)
			{
				if (r9 === -1)
				{
					r9 = r10
					ACCU = r9
				}
				continue
			}
		}
		if (r8 === 59)
			|| (r8 === 44)
		{
			if (r7 === -1)
			{
				r15 = "Unexpected character at index"
				r15 = (r15 + String(r10))
				ACCU = SyntaxError
				throw new SyntaxError(r15)
			}
			if (r9 === -1)
			{
				r9 = r10
				ACCU = r9
			}
			r14 = a0[<invalid-map:63696c73]
			r12 = r14(r7, r9)
			if (r2)
			{
				r14 = r12[<invalid-map:6c706572]
				r16 = /\\/g
				r17 = ""
				r12 = r14(r16, r17)
				r2 = false
			}
			r15 = r1
			r16 = r6
			r17 = r12
			ACCU = Scope[1200][3](r15, r16, r17)
			if (r8 === 44)
			{
				r15 = r0
				r16 = r5
				r17 = r1
				ACCU = Scope[1200][3](r15, r16, r17)
				r1 = Object[<invalid-map:61657263](null)
				r5 = undefined
			}
			r6 = undefined
			r9 = -1
			r7 = -1
			continue
		}
		r15 = "Unexpected character at index"
		r15 = (r15 + String(r10))
		ACCU = SyntaxError
		throw new SyntaxError(r15)
		r10++
		r10 = r10
	}
	if (r7 === -1)
		|| (r4)
		|| (r8 === 32)
		|| (r8 === 9)
	{
		r15 = "Unexpected end of input"
		ACCU = SyntaxError
		throw new SyntaxError(r15)
	}
	if (r9 === -1)
	{
		r9 = r10
		ACCU = r9
	}
	r14 = a0[<invalid-map:63696c73]
	r11 = r14(r7, r9)
	if (r5 == undefined)
	{
		r15 = r0
		r16 = r11
		r17 = r1
		ACCU = Scope[1200][3](r15, r16, r17)
	}
	else
	{
		if (r6 == undefined)
		{
			r15 = r1
			r16 = r11
			ACCU = Scope[1200][3](r15, r16, true)
		}
		else
		{
			if (r2)
			{
				r17 = r11[<invalid-map:6c706572]
				r19 = /\\/g
				r20 = ""
				r17 = r17(r19, r20)
				r15 = r1
				r16 = r6
				ACCU = Scope[1200][3](r15, r16, r17)
			}
			else
			{
				r15 = r1
				r16 = r6
				r17 = r11
				ACCU = Scope[1200][3](r15, r16, r17)
			}
		}
		r15 = r0
		r16 = r5
		r17 = r1
		ACCU = Scope[1200][3](r15, r16, r17)
	}
	return r0
}
function func_unknown_435692(a0, a1, a2)
{
	if (a0[a1] == undefined)
	{
		[0][0] = a2
		a0[a1] = [0]
		ACCU = [0]
	}
	else
	{
		r1 = a0[a1]
		r0 = r1[<invalid-map:68737570]
		ACCU = r0(a2)
	}
	return undefined
}
function func_unknown_433371()
{
	r0 = Scope[1]
	Scope[1205][2] = null
	Scope[1205][3] = null
	Scope[1205][4] = null
	Scope[1205][5] = null
	Scope[1205][6] = null
	Scope[1205][7] = null
	Scope[1205][8] = null
	Scope[1205][9] = null
	Scope[1205][10] = null
	Scope[1205][11] = null
	Scope[1205][12] = null
	Scope[1205][13] = null
	Scope[1205][14] = null
	Scope[1205][15] = null
	Scope[1205][16] = func_unknown_435524
	if (Scope[1][647])
	{
		return Scope[1][646]
	}
	Scope[1][647] = 1
	r1 = Scope[1][609]()
	Scope[1205][2] = r1["kForOnEventAttribute"]
	Scope[1205][3] = r1["kListener"]
	r2 = "kCode"
	Scope[1205][4] = Symbol(r2)
	r2 = "kData"
	Scope[1205][5] = Symbol(r2)
	r2 = "kError"
	Scope[1205][6] = Symbol(r2)
	r2 = "kMessage"
	Scope[1205][7] = Symbol(r2)
	r2 = "kReason"
	Scope[1205][8] = Symbol(r2)
	r2 = "kTarget"
	Scope[1205][9] = Symbol(r2)
	r2 = "kType"
	Scope[1205][10] = Symbol(r2)
	r2 = "kWasClean"
	Scope[1205][11] = Symbol(r2)
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_433617, null, func_unknown_433654, func_unknown_433680)
	Scope[1205][12] = func_unknown_433617
	r4 = "target"
	ACCU = Object["defineProperty"](Scope[1205][12]["prototype"], r4, {"enumerable": <true})
	r4 = "type"
	ACCU = Object["defineProperty"](Scope[1205][12]["prototype"], r4, {"enumerable": <true})
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_433846, Scope[1205][12], func_unknown_433985, func_unknown_434013, func_unknown_434043)
	Scope[1205][13] = func_unknown_433846
	r4 = "code"
	ACCU = Object["defineProperty"](Scope[1205][13]["prototype"], r4, {"enumerable": <true})
	r4 = <invalid-map:73616572
	ACCU = Object["defineProperty"](Scope[1205][13]["prototype"], r4, {"enumerable": <true})
	r4 = "wasClean"
	ACCU = Object["defineProperty"](Scope[1205][13]["prototype"], r4, {"enumerable": <true})
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_434271, Scope[1205][12], func_unknown_434376, func_unknown_434405)
	Scope[1205][14] = func_unknown_434271
	r4 = "error"
	ACCU = Object["defineProperty"](Scope[1205][14]["prototype"], r4, {"enumerable": <true})
	r4 = "message"
	ACCU = Object["defineProperty"](Scope[1205][14]["prototype"], r4, {"enumerable": <true})
	r2 = <ClassBoilerplate
	ACCU = DefineClass(r2, func_unknown_434573, Scope[1205][12], func_unknown_434635)
	Scope[1205][15] = func_unknown_434573
	r4 = "data"
	ACCU = Object["defineProperty"](Scope[1205][15]["prototype"], r4, {"enumerable": <true})
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = Scope[1205][13]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = Scope[1205][14]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = Scope[1205][12]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = func_unknown_434779
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = func_unknown_435405
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = {<undefined: <uninitialized_value, <undefined: <uninitialized_value}
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = Scope[1205][15]
	Scope[1][646] = {<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value}
	return Scope[1][646]
}
function func_unknown_435405(a0, a1)
{
	r3 = this["listeners"]
	r5 = r3(a0)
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
			r10 = r10[Scope[1205][3]]
			if (!r10 === a1) continue
			if (r2[Scope[1205][2]]) continue
			r10 = this["removeListener"]
			ACCU = r10(a0, r2)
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
	return undefined
}
function func_unknown_434779(a0, a1, a2)
{
	r6 = Scope[1205]
	Scope[1206][2] = null
	r0 = a0
	Scope[1206][2] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a2
	}
	r1 = ACCU
	r7 = this["listeners"]
	r9 = r7(r0)
	r8 = GetIterator(r9)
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
			r5 = r2
			if (r1[Scope[None][2]]) continue
			r14 = r5[Scope[None][3]]
			if (!r14 === Scope[1206][2]) continue
			if (r5[Scope[None][2]]) continue
			r11 = undefined
			ACCU = 1
			r10 = 1
			break
		}
		ACCU = -1
		r11 = -1
		r10 = -1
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
		return r11
	}
	r3 = undefined
	if (r0 === "message")
	{
		r3 = func_unknown_434889
	}
	else
	{
		if (r0 === <undefined)
		{
			r3 = func_unknown_434997
		}
		else
		{
			if (r0 === "error")
			{
				r3 = func_unknown_435164
			}
			else
			{
				if (r0 === <undefined)
				{
					r3 = func_unknown_435271
				}
				else
				{
					return undefined
				}
			}
		}
	}
	//ToBoolean
	r3[Scope[1205][2]] = r1[Scope[1205][2]]
	r3[Scope[1205][3]] = Scope[1206][2]
	if (r1["once"])
	{
		r7 = this["once"]
		ACCU = r7(r0, r3)
	}
	else
	{
		r7 = this["on"]
		ACCU = r7(r0, r3)
	}
	return undefined
}
function func_unknown_435271()
{
	r2 = <undefined
	ACCU = Scope[1205][12]
	r0 = new Scope[1205][12](r2)
	r0[Scope[1205][9]] = this
	r3 = this
	r4 = r0
	ACCU = Scope[1205][16](Scope[1206][2], r3, r4)
	return undefined
}
function func_unknown_435164(a0)
{
	r2 = "error"
	{"error": <uninitialized_value, "message": <uninitialized_value}["error"] = a0
	{"error": <uninitialized_value, "message": <uninitialized_value}["message"] = a0["message"]
	ACCU = Scope[1205][14]
	r0 = new Scope[1205][14](r2, {"error": <uninitialized_value, "message": <uninitialized_value})
	r0[Scope[1205][9]] = this
	r3 = this
	r4 = r0
	ACCU = Scope[1205][16](Scope[1206][2], r3, r4)
	return undefined
}
function func_unknown_434997(a0, a1)
{
	r2 = <undefined
	{"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "wasClean": <uninitialized_value}["code"] = a0
	r4 = a1["toString"]
	{"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "wasClean": <uninitialized_value}[<invalid-map:73616572] = r4()
	ACCU = this["_closeFrameReceived"]
	if (this["_closeFrameReceived"])
	{
		ACCU = this["_closeFrameSent"]
	}
	{"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "wasClean": <uninitialized_value}["wasClean"] = ACCU
	ACCU = Scope[1205][13]
	r0 = new Scope[1205][13](r2, {"code": <uninitialized_value, <invalid-map:73616572: <uninitialized_value, "wasClean": <uninitialized_value})
	r0[Scope[1205][9]] = this
	r3 = this
	r4 = r0
	ACCU = Scope[1205][16](Scope[1206][2], r3, r4)
	return undefined
}
function func_unknown_434889(a0, a1)
{
	r2 = "message"
	ACCU = a1
	if (a1)
	{
		ACCU = a0
	}
	else
	{
		r4 = a0["toString"]
		ACCU = r4()
	}
	{"data": <uninitialized_value}["data"] = ACCU
	ACCU = Scope[1205][15]
	r0 = new Scope[1205][15](r2, {"data": <uninitialized_value})
	r0[Scope[1205][9]] = this
	r3 = this
	r4 = r0
	ACCU = Scope[1205][16](Scope[1206][2], r3, r4)
	return undefined
}
function func_unknown_434635()
{
	return this[Scope[1205][5]]
}
function func_unknown_434573(a0, a1)
{
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r5 = <closure>
	r7 = r2
	r8 = r0
	r6 = r10
	if (!r9)
	{
		ACCU = r8
		r6 = new r6(r7)
	}
	ACCU = this
	this = r6
	ACCU = r3["data"]
	r5 = this
	if (r3["data"] == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = r3["data"]
	}
	r5[Scope[1205][5]] = ACCU
	return this
}
function func_unknown_434405()
{
	return this[Scope[1205][7]]
}
function func_unknown_434376()
{
	return this[Scope[1205][6]]
}
function func_unknown_434271(a0, a1)
{
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r5 = <closure>
	r7 = r2
	r8 = r0
	r6 = r10
	if (!r9)
	{
		ACCU = r8
		r6 = new r6(r7)
	}
	ACCU = this
	this = r6
	ACCU = r3["error"]
	r5 = this
	if (r3["error"] == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = r3["error"]
	}
	r5[Scope[1205][6]] = ACCU
	ACCU = r3["message"]
	r5 = this
	if (r3["message"] == undefined)
	{
		ACCU = ""
	}
	else
	{
		ACCU = r3["message"]
	}
	r5[Scope[1205][7]] = ACCU
	return this
}
function func_unknown_434043()
{
	return this[Scope[1205][11]]
}
function func_unknown_434013()
{
	return this[Scope[1205][8]]
}
function func_unknown_433985()
{
	return this[Scope[1205][4]]
}
function func_unknown_433846(a0, a1)
{
	r2 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r3 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r5 = <closure>
	r7 = r2
	r8 = r0
	r6 = r10
	if (!r9)
	{
		ACCU = r8
		r6 = new r6(r7)
	}
	ACCU = this
	this = r6
	ACCU = r3["code"]
	r5 = this
	if (r3["code"] == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = r3["code"]
	}
	r5[Scope[1205][4]] = ACCU
	ACCU = r3[<invalid-map:73616572]
	r5 = this
	if (r3[<invalid-map:73616572] == undefined)
	{
		ACCU = ""
	}
	else
	{
		ACCU = r3[<invalid-map:73616572]
	}
	r5[Scope[1205][8]] = ACCU
	ACCU = r3["wasClean"]
	r5 = this
	if (r3["wasClean"] == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = r3["wasClean"]
	}
	r5[Scope[1205][11]] = ACCU
	return this
}
function func_unknown_433680()
{
	return this[Scope[1205][10]]
}
function func_unknown_433654()
{
	return this[Scope[1205][9]]
}
function func_unknown_433617(a0)
{
	this[Scope[1205][9]] = null
	this[Scope[1205][10]] = a0
	return undefined
}
function func_unknown_435524(a0, a1, a2)
{
	if (typeof(a0) == "object")
		&& (a0["handleEvent"])
	{
		r1 = a0["handleEvent"]
		r0 = r1[<invalid-map:6c6c6163]
		ACCU = r0(a0, a2)
	}
	else
	{
		r0 = a0[<invalid-map:6c6c6163]
		ACCU = r0(a1, a2)
	}
	return undefined
}
function func_unknown_428431()
{
	r1 = Scope[1]
	Scope[1207][2] = null
	Scope[1207][3] = null
	Scope[1207][4] = null
	Scope[1207][5] = null
	Scope[1207][6] = null
	Scope[1207][7] = null
	Scope[1207][8] = null
	Scope[1207][9] = null
	Scope[1207][10] = null
	Scope[1207][11] = null
	Scope[1207][12] = null
	Scope[1207][13] = null
	Scope[1207][14] = null
	Scope[1207][15] = null
	Scope[1207][16] = null
	Scope[1207][17] = null
	Scope[1207][18] = null
	Scope[1207][19] = func_unknown_433166
	Scope[1207][20] = func_unknown_433310
	if (Scope[1][644])
	{
		return Scope[1][643]
	}
	Scope[1][644] = 1
	Scope[1207][2] = Scope[1][31]["randomFillSync"]
	Scope[1207][3] = Scope[1][630]()
	r2 = Scope[1][609]()
	Scope[1207][4] = r2["EMPTY_BUFFER"]
	Scope[1207][5] = r2["kWebSocket"]
	Scope[1207][6] = r2["NOOP"]
	r2 = Scope[1][639]()
	Scope[1207][7] = r2["isBlob"]
	Scope[1207][8] = r2["isValidStatusCode"]
	r2 = Scope[1][624]()
	Scope[1207][9] = r2["mask"]
	Scope[1207][10] = r2["toBuffer"]
	r3 = "kByteLength"
	Scope[1207][11] = Symbol(r3)
	Scope[1207][12] = Buffer["alloc"](4)
	Scope[1207][13] = 8192
	Scope[1207][14] = undefined
	Scope[1207][15] = Scope[1207][13]
	Scope[1207][16] = 0
	Scope[1207][17] = 1
	Scope[1207][18] = 2
	r2 = Scope[1207]
	Scope[1208][2] = null
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_428690, null, func_unknown_428929, func_unknown_429633, func_unknown_430264, func_unknown_430763, func_unknown_431263, func_unknown_432017, func_unknown_432405, func_unknown_432799, func_unknown_432946, func_unknown_433008)
	Scope[1208][2] = func_unknown_428690
	r0 = Scope[1207]
	Scope[1][643] = Scope[1207]
	return Scope[1][643]
}
function func_unknown_433008(a0, a1)
{
	r0 = a0["length"]
	if (r0 === 2)
	{
		r1 = this["_socket"]
		r0 = r1["cork"]
		ACCU = r0()
		r1 = this["_socket"]
		r0 = r1[<undefined]
		r2 = a0[0]
		ACCU = r0(r2)
		r1 = this["_socket"]
		r0 = r1[<undefined]
		r2 = a0[1]
		ACCU = r0(r2, a1)
		r1 = this["_socket"]
		r0 = r1["uncork"]
		ACCU = r0()
	}
	else
	{
		r1 = this["_socket"]
		r0 = r1[<undefined]
		r2 = a0[0]
		ACCU = r0(r2, a1)
	}
	return undefined
}
function func_unknown_432946(a0)
{
	r1 = this["_bufferedBytes"]
	r2 = a0[3]
	this["_bufferedBytes"] = (r1 + r2[Scope[1207][11]])
	r1 = this["_queue"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_432799()
{
	while (true)
	{
		r1 = this["_state"]
		if (!r1 === Scope[1207][16]) break
		r1 = this["_queue"]
		if (!r1["length"]) break
		r2 = this["_queue"]
		r1 = r2[<invalid-map:66696873]
		r0 = r1()
		r2 = this["_bufferedBytes"]
		r3 = r0[3]
		this["_bufferedBytes"] = (r2 - r3[Scope[1207][11]])
		r3 = r0[0]
		r5 = r0[<invalid-map:63696c73]
		r5 = r5(1)
		r4 = this
		ACCU = <invalid-map:6c666552["apply"](r3, r4, r5)
	}
	return undefined
}
function func_unknown_432405(a0, a1, a2, a3)
{
	r1 = Scope[1208]
	Scope[1209][2] = this
	Scope[1209][4] = a2
	Scope[1209][3] = a3
	if (!a1)
	{
		r4 = Scope[1208][2]["frame"](a0, Scope[1209][4])
		ACCU = Scope[1209][2]["sendFrame"](r4, Scope[1209][3])
		return undefined
	}
	Scope[1209][2]["_bufferedBytes"] = (Scope[1209][2]["_bufferedBytes"] + Scope[1209][4][Scope[1207][11]])
	Scope[1209][2]["_state"] = Scope[1207][17]
	r3 = Scope[1209][2]["_extensions"][Scope[1207][3]["extensionName"]]
	r4 = a0
	ACCU = Scope[1209][2]["_extensions"][Scope[1207][3]["extensionName"]]["compress"](r4, Scope[1209][4]["fin"], func_unknown_432561)
	return undefined
}
function func_unknown_432561(a0, a1)
{
	if (Scope[1209][2]["_socket"]["destroyed"])
	{
		r2 = "The socket was closed while data was being compressed"
		ACCU = Error
		r0 = new Error(r2)
		r3 = r0
		ACCU = Scope[1207][19](Scope[1209][2], r3, Scope[1209][3])
		return undefined
	}
	Scope[1209][2]["_bufferedBytes"] = (Scope[1209][2]["_bufferedBytes"] - Scope[1209][4][Scope[1207][11]])
	Scope[1209][2]["_state"] = Scope[1207][16]
	Scope[1209][4]["readOnly"] = false
	r3 = Scope[1208][2]["frame"](a1, Scope[1209][4])
	ACCU = Scope[1209][2]["sendFrame"](r3, Scope[1209][3])
	ACCU = Scope[1209][2]["dequeue"]()
	return undefined
}
function func_unknown_432017(a0, a1, a2, a3)
{
	r0 = Scope[1208]
	Scope[1210][2] = this
	Scope[1210][5] = a1
	Scope[1210][4] = a2
	Scope[1210][3] = a3
	Scope[1210][2]["_bufferedBytes"] = (Scope[1210][2]["_bufferedBytes"] + Scope[1210][4][Scope[1207][11]])
	Scope[1210][2]["_state"] = Scope[1207][18]
	r3 = a0["arrayBuffer"]
	r3 = r3()
	r2 = r3["then"]
	r2 = r2(func_unknown_432088)
	r1 = r2[<invalid-map:63746163]
	ACCU = r1(func_unknown_432362)
	return undefined
}
function func_unknown_432362(a0)
{
	r4 = a0
	ACCU = process["nextTick"](Scope[1207][20], Scope[1210][2], r4, Scope[1210][3])
	return undefined
}
function func_unknown_432088(a0)
{
	if (Scope[1210][2]["_socket"]["destroyed"])
	{
		r3 = "The socket was closed while the blob was being read"
		ACCU = Error
		r1 = new Error(r3)
		r6 = r1
		ACCU = process["nextTick"](Scope[1207][19], Scope[1210][2], r6, Scope[1210][3])
		return undefined
	}
	Scope[1210][2]["_bufferedBytes"] = (Scope[1210][2]["_bufferedBytes"] - Scope[1210][4][Scope[1207][11]])
	r0 = Scope[1207][10](a0)
	if (Scope[1210][5])
	{
		r4 = r0
		ACCU = Scope[1210][2]["dispatch"](r4, Scope[1210][5], Scope[1210][4], Scope[1210][3])
	}
	else
	{
		Scope[1210][2]["_state"] = Scope[1207][16]
		r4 = Scope[1208][2]["frame"](r0, Scope[1210][4])
		ACCU = Scope[1210][2]["sendFrame"](r4, Scope[1210][3])
		ACCU = Scope[1210][2]["dequeue"]()
	}
	return undefined
}
function func_unknown_431263(a0, a1, a2)
{
	r6 = this["_extensions"]
	r0 = r6[Scope[1207][3]["extensionName"]]
	ACCU = a1["binary"]
	if (a1["binary"])
	{
		ACCU = 2
	}
	else
	{
		ACCU = 1
	}
	r1 = ACCU
	r2 = a1["compress"]
	r3 = undefined
	r4 = undefined
	if (typeof(a0) == "string")
	{
		r3 = Buffer["byteLength"](a0)
		r4 = false
	}
	else
	{
		if (Scope[1207][7](a0))
		{
			r3 = a0["size"]
			r4 = false
		}
		else
		{
			a0 = Scope[1207][10](a0)
			r3 = a0["length"]
			r4 = Scope[1207][10]["readOnly"]
		}
	}
	if (this["_firstFragment"])
	{
		this["_firstFragment"] = false
		if (r2)
		{
			if (r0)
			{
				r6 = r0["params"]
				ACCU = r0["_isServer"]
				if (r0["_isServer"])
				{
					ACCU = "server_no_context_takeover"
				}
				else
				{
					ACCU = "client_no_context_takeover"
				}
				if (r6[ACCU])
				{
					r2 = r3 >= r0["_threshold"]
				}
			}
		}
		this["_compress"] = r2
		ACCU = r2
	}
	else
	{
		r2 = false
		r1 = 0
	}
	if (a1["fin"])
	{
		this["_firstFragment"] = true
		ACCU = true
	}
	r7 = ToName(Scope[1207][11])
	{}[r7] = r3
	r7 = "fin"
	{}[r7] = a1["fin"]
	r7 = "generateMask"
	{}[r7] = this["_generateMask"]
	r7 = "mask"
	{}[r7] = a1["mask"]
	r7 = "maskBuffer"
	{}[r7] = this["_maskBuffer"]
	r7 = "opcode"
	{}[r7] = r1
	r7 = "readOnly"
	{}[r7] = r4
	r7 = "rsv1"
	{}[r7] = r2
	if (Scope[1207][7](a0))
	{
		r6 = this["_state"]
		if (!r6 === Scope[1207][16])
		{
			r6 = this["enqueue"]
			[0, 0, 0, 0, 0][0] = this["getBlobData"]
			[0, 0, 0, 0, 0][1] = a0
			[0, 0, 0, 0, 0][2] = this["_compress"]
			[0, 0, 0, 0, 0][3] = {}
			[0, 0, 0, 0, 0][4] = a2
			ACCU = r6([0, 0, 0, 0, 0])
		}
		else
		{
			r6 = this["getBlobData"]
			r9 = this["_compress"]
			r7 = this
			r8 = a0
			r11 = a2
			ACCU = r6(r8, r9, {}, r11)
		}
	}
	else
	{
		r6 = this["_state"]
		if (!r6 === Scope[1207][16])
		{
			r6 = this["enqueue"]
			[0, 0, 0, 0, 0][0] = this["dispatch"]
			[0, 0, 0, 0, 0][1] = a0
			[0, 0, 0, 0, 0][2] = this["_compress"]
			[0, 0, 0, 0, 0][3] = {}
			[0, 0, 0, 0, 0][4] = a2
			ACCU = r6([0, 0, 0, 0, 0])
		}
		else
		{
			r6 = this["dispatch"]
			r9 = this["_compress"]
			r7 = this
			r8 = a0
			r11 = a2
			ACCU = r6(r8, r9, {}, r11)
		}
	}
	return undefined
}
