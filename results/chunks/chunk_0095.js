function func_unknown_1306412()
{
	r0 = []
	r6 = GetIterator(Scope[633][3])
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
			r1 = r12
			r3 = r1
			r14 = new <undefined(r0)
			r14 = r14["signal"]
			r15 = "immutable"
			r13 = r1
			r4 = Scope[630][16](r13, r14, r15)
			r12 = r0[<invalid-map:68737570]
			ACCU = r12(r4)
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
	r7 = Object[<invalid-map:65657266](r0)
	ACCU = Scope[633][2]["resolve"](r7)
	return undefined
}
function func_unknown_1305412(a0, a1)
{
	ACCU = unmapped(a0)
	r3 = unmapped(a0)
	r8 = <closure>
	r9 = this
	r2 = unmapped(a0)
	r8 = <context>
	try
	{
		r0 = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = {}
		}
		else
		{
			ACCU = a1
		}
		r1 = ACCU
		r9 = Scope[631]
		Scope[634][2] = null
		Scope[634][3] = null
		Scope[634][4] = null
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r4 = "Cache.delete"
		r12 = r3
		r14 = r4
		ACCU = Scope[630][12]["argumentLengthCheck"](r12, 1, r14)
		r14 = "request"
		r12 = r0
		r13 = r4
		r0 = Scope[630][12]["converters"]["RequestInfo"](r12, r13, r14)
		r14 = "options"
		r12 = r1
		r13 = r4
		r1 = Scope[630][12]["converters"]["CacheQueryOptions"](r12, r13, r14)
		r5 = null
		if (r0 instanceof Scope[630][15])
		{
			r5 = r0[Scope[630][17]]
			r10 = r5["method"]
			if (!r10 === "GET")
			{
				if (!r1["ignoreMethod"])
				{
					r10 = r2
					return false
				}
			}
		}
		else
		{
			r11 = typeof(r0) == "string"
			ACCU = Scope[630][22](r11)
			ACCU = Scope[630][15]
			r10 = new Scope[630][15](r0)
			r5 = r10[Scope[630][17]]
		}
		r6 = []
		{"type": <invalid-map:656c6564, "request": <uninitialized_value, "options": <uninitialized_value}["request"] = r5
		{"type": <invalid-map:656c6564, "request": <uninitialized_value, "options": <uninitialized_value}["options"] = r1
		r10 = r6[<invalid-map:68737570]
		ACCU = r10({"type": <invalid-map:656c6564, "request": <uninitialized_value, "options": <uninitialized_value})
		Scope[634][2] = Scope[630][20]()
		Scope[634][3] = null
		ACCU = undefined
		Scope[634][4] = undefined
		r10 = <context>
		try
		{
			r13 = this
			r12 = Scope[1][13](r13, Scope[630][3], Scope[630][4])
			r11 = r12[<invalid-map:6c6c6163]
			ACCU = r11(this, r6)
			Scope[634][4] = r11(this, r6)
		}
		catch
		{
			r11 = ACCU
			ACCU = null
			r11 = Scope[634]
			Scope[634][3] = Scope[635][2]
			ACCU = Scope[634]
		}
		ACCU = <undefined(func_unknown_1305868)
		r10 = r2
		ACCU = Scope[634][2]["promise"]
		return Scope[634][2]["promise"]
	}
	catch {}
	r10 = ACCU
	r9 = r2
	return r10
}
function func_unknown_1305868()
{
	if (Scope[634][3] == null)
	{
		ACCU = !(Scope[634][4] == null)
		if (!(Scope[634][4] == null))
		{
			ACCU = Scope[634][4]["length"]
		}
		//ToBoolean
		r2 = ACCU
		ACCU = Scope[634][2]["resolve"](r2)
	}
	else
	{
		ACCU = Scope[634][2]["reject"](Scope[634][3])
	}
	return undefined
}
function func_unknown_1304286(a0, a1)
{
	r15 = Scope[631]
	r10 = unmapped(a0)
	r16 = <closure>
	r17 = this
	r0 = unmapped(a0)
	Scope[636][2] = null
	ACCU = null
	Scope[636][3] = null
	r16 = <context>
	try
	{
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r1 = "Cache.put"
		r19 = r10
		r21 = r1
		ACCU = Scope[630][12]["argumentLengthCheck"](r19, 2, r21)
		r21 = "request"
		r19 = a0
		r20 = r1
		a0 = Scope[630][12]["converters"]["RequestInfo"](r19, r20, r21)
		r21 = "response"
		r19 = a1
		r20 = r1
		a1 = Scope[630][12]["converters"][<undefined](r19, r20, r21)
		r2 = null
		if (a0 instanceof Scope[630][15])
		{
			r2 = a0[Scope[630][17]]
		}
		else
		{
			ACCU = Scope[630][15]
			r17 = new Scope[630][15](r0)
			r2 = r17[Scope[630][17]]
		}
		r18 = r2["url"]
		if (!Scope[630][19](r18))
		r17 = r2["method"]
			|| (!r17 === "GET")
		{
			{"header": <uninitialized_value, "message": "Expected an http/s scheme when method is not GET"}["header"] = r1
			throw Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Expected an http/s scheme when method is not GET"})
		}
		r3 = a1[Scope[630][17]]
		r17 = r3[<invalid-map:74617473]
		if (r17 === 206)
		{
			{"header": <uninitialized_value, "message": "Got 206 status"}["header"] = r1
			throw Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Got 206 status"})
		}
		r18 = r3["headersList"]
		r17 = r18[<undefined]
		r19 = "vary"
		if (r17(r19))
		{
			r19 = r3["headersList"]
			r18 = r19["get"]
			r20 = "vary"
			r18 = r18(r20)
			r12 = Scope[630][10](r18)
			r18 = GetIterator(r12)
			r17 = r18["next"]
			r19 = false
			ACCU = null
			r22 = null
			r23 = <context>
			try
			{
				while (true)
				{
					r19 = true
					r24 = r17()
					if (r24["done"]) break
					r24 = r24["value"]
					r19 = false
					r4 = r24
					r14 = r4
					if (!r24 === "*") continue
					{"header": <uninitialized_value, "message": "Got * vary field value"}["header"] = r1
					ACCU = Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Got * vary field value"})
					throw Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Got * vary field value"})
				}
				ACCU = -1
				r21 = -1
				r20 = -1
			}
			catch
			{
				r21 = ACCU
				r20 = 0
				r22 = null
			}
			if (!r19)
			{
				r24 = <context>
				try
				{
					if (!r18["return"] == undefined)
					{
						r25 = r18["return"]
						ACCU = r25()
					}
					catch {}
				}
			}
			if (r20 === 0)
			{
				ACCU = r22
				throw r21
			}
		}
		if (r3[<undefined])
		{
			r18 = r3[<undefined]
			r18 = r18["stream"]
			if (Scope[630][11](r18))
			r17 = r3[<undefined]
			r17 = r17["stream"]
				|| (r17["locked"])
			{
				{"header": <uninitialized_value, "message": "Response body is locked or disturbed"}["header"] = r1
				throw Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Response body is locked or disturbed"})
			}
		}
		r5 = Scope[630][13](r3)
		r6 = Scope[630][20]()
		if (!r3[<undefined] == null)
		{
			r18 = r3[<undefined]
			r18 = r18["stream"]
			r17 = r18["getReader"]
			r11 = r17()
			r18 = Scope[630][21](r11)
			r17 = r18["then"]
			r19 = r6["resolve"]
			r20 = r6["reject"]
			ACCU = r17(r19, r20)
		}
		else
		{
			r17 = r6["resolve"]
			r19 = undefined
			ACCU = r17(r19)
		}
		r7 = []
		{"type": "put", "request": <uninitialized_value, "response": <uninitialized_value}["request"] = r2
		{"type": "put", "request": <uninitialized_value, "response": <uninitialized_value}["response"] = r5
		r17 = r7[<invalid-map:68737570]
		ACCU = r17({"type": "put", "request": <uninitialized_value, "response": <uninitialized_value})
		r18 = r6["promise"]
		r17 = r0
		r17 = await r18
		r18 = _GeneratorGetResumeMode(r0)
		if (!r18 === 0)
		{
			throw r17
		}
		r9 = r17
		if (!(r5[<undefined] == null))
		{
			r17 = r5[<undefined]
			r17["source"] = r9
			ACCU = r9
		}
		Scope[636][2] = Scope[630][20]()
		ACCU = null
		Scope[636][3] = null
		r17 = <context>
		try
		{
			r20 = this
			r19 = Scope[1][13](r20, Scope[630][3], Scope[630][4])
			r18 = r19[<invalid-map:6c6c6163]
			ACCU = r18(this, r7)
		}
		catch
		{
			r18 = ACCU
			ACCU = null
			r18 = Scope[636]
			Scope[636][3] = Scope[637][2]
			ACCU = Scope[636]
		}
		ACCU = <undefined(func_unknown_1305350)
		r17 = r0
		ACCU = Scope[636][2]["promise"]
		return Scope[636][2]["promise"]
	}
	catch {}
	r18 = ACCU
	r17 = r0
	return r18
}
function func_unknown_1305350()
{
	if (Scope[636][3] == null)
	{
		ACCU = Scope[636][2]["resolve"]()
	}
	else
	{
		ACCU = Scope[636][2]["reject"](Scope[636][3])
	}
	return undefined
}
function func_unknown_1302788(a0)
{
	r20 = Scope[631]
	r10 = unmapped(a0)
	r21 = <closure>
	r22 = this
	r0 = unmapped(a0)
	Scope[638][2] = null
	Scope[638][3] = null
	ACCU = null
	Scope[638][4] = null
	r21 = <context>
	try
	{
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r1 = "Cache.addAll"
		r25 = 1
		r24 = r10
		r26 = r1
		ACCU = Scope[630][12]["argumentLengthCheck"](r24, 1, r26)
		r2 = []
		r3 = []
		r23 = GetIterator(a0)
		r22 = r23["next"]
		r24 = false
		ACCU = null
		r27 = null
		r28 = <context>
		try
		{
			while (true)
			{
				r24 = true
				r29 = r22()
				if (r29["done"]) break
				r29 = r29["value"]
				r24 = false
				r4 = r29
				r18 = r4
				ACCU = r29
				if (r29 == undefined)
				{
					{"prefix": <uninitialized_value, "argument": "Argument 1", "types": ["undefined is not allowed"]}["prefix"] = r1
					throw Scope[630][12]["errors"]["conversionFailed"]({"prefix": <uninitialized_value, "argument": "Argument 1", "types": ["undefined is not allowed"]})
					ACCU = Scope[630][12]["converters"]["RequestInfo"](r18)
					r18 = Scope[630][12]["converters"]["RequestInfo"](r18)
					if (typeof(ACCU) == "string")
					{
						continue
						r19 = r18[Scope[630][17]]
						r30 = r19["url"]
						if (Scope[630][19](r30))
						{
							r29 = r19["method"]
							if (r29 === "GET") continue
							{"header": <uninitialized_value, "message": "Expected http/s scheme when method is not GET."}["header"] = r1
							throw Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Expected http/s scheme when method is not GET."})
						}
						r26 = -1
						r25 = -1
					}
				}
			}
		}
		catch
		{
			r26 = ACCU
			r25 = 0
			r27 = null
		}
		if (!r24)
		{
			r29 = <context>
			try
			{
				if (!r23["return"] == undefined)
				{
					r30 = r23["return"]
					ACCU = r30()
				}
				catch {}
			}
		}
		if (r25 === 0)
		{
			ACCU = r27
			throw r26
		}
		Scope[638][2] = []
		r23 = GetIterator(a0)
		r22 = r23["next"]
		r24 = false
		ACCU = null
		r27 = null
		r28 = <context>
		try
		{
			while (true)
			{
				r24 = true
				r29 = r22()
				if (r29["done"]) break
				r29 = r29["value"]
				r24 = false
				r5 = r29
				r15 = r5
				r29 = Scope[638]
				Scope[639][2] = null
				ACCU = Scope[630][15]
				r30 = new Scope[630][15](r5)
				r16 = r30[Scope[630][17]]
				r31 = r16["url"]
				if (!Scope[630][19](r31))
				{
					{"header": <uninitialized_value, "message": "Expected http/s scheme."}["header"] = r1
					throw Scope[630][12]["errors"]["exception"]({"header": <uninitialized_value, "message": "Expected http/s scheme."})
					r16["initiator"] = <undefined
					r16["destination"] = "subresource"
					r30 = r3[<invalid-map:68737570]
					ACCU = r30(r16)
					Scope[639][2] = Scope[630][20]()
					{"request": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value}["request"] = r16
					{"request": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value}["processResponse"] = func_unknown_1303457
					{"request": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value}["processResponseEndOfBody"] = func_unknown_1303902
					r32 = Scope[630][18]({"request": <uninitialized_value, "processResponse": <uninitialized_value, "processResponseEndOfBody": <uninitialized_value})
					ACCU = Scope[638][2][<invalid-map:68737570](r32)
					r30 = r2[<invalid-map:68737570]
					ACCU = r30(Scope[639][2]["promise"])
					ACCU = Scope[638]
				}
				ACCU = -1
				r26 = -1
				r25 = -1
			}
		}
		catch
		{
			r26 = ACCU
			r25 = 0
			r27 = null
		}
		if (!r24)
		{
			r29 = <context>
			try
			{
				if (!r23["return"] == undefined)
				{
					r30 = r23["return"]
					ACCU = r30()
				}
				catch {}
			}
		}
		if (r25 === 0)
		{
			ACCU = r27
			throw r26
		}
		r23 = Promise[<invalid-map:6c6c61](r2)
		r22 = r0
		r22 = await r23
		r23 = _GeneratorGetResumeMode(r0)
		if (!r23 === 0)
		{
			throw r22
		}
		r6 = r22
		r7 = []
		r8 = 0
		r23 = GetIterator(r6)
		r22 = r23["next"]
		r24 = false
		ACCU = null
		r27 = null
		r28 = <context>
		try
		{
			while (true)
			{
				r24 = true
				r29 = r22()
				if (r29["done"]) break
				r29 = r29["value"]
				r24 = false
				r9 = r29
				r12 = r9
				{"type": "put", "request": <uninitialized_value, "response": <uninitialized_value}["request"] = r3[r8]
				{"type": "put", "request": <uninitialized_value, "response": <uninitialized_value}["response"] = r9
				r29 = r7[<invalid-map:68737570]
				ACCU = r29({"type": "put", "request": <uninitialized_value, "response": <uninitialized_value})
				ACCU = r8
				r8++
				r8 = r8
			}
			ACCU = -1
			r26 = -1
			r25 = -1
		}
		catch
		{
			r26 = ACCU
			r25 = 0
			r27 = null
		}
		if (!r24)
		{
			r29 = <context>
			try
			{
				if (!r23["return"] == undefined)
				{
					r30 = r23["return"]
					ACCU = r30()
				}
				catch {}
			}
		}
		if (r25 === 0)
		{
			ACCU = r27
			throw r26
		}
		Scope[638][3] = Scope[630][20]()
		ACCU = null
		Scope[638][4] = null
		r22 = <context>
		try
		{
			r25 = this
			r24 = Scope[1][13](r25, Scope[630][3], Scope[630][4])
			r23 = r24[<invalid-map:6c6c6163]
			ACCU = r23(this, r7)
		}
		catch
		{
			r23 = ACCU
			ACCU = null
			r23 = Scope[638]
			Scope[638][4] = Scope[640][2]
			ACCU = Scope[638]
		}
		ACCU = <undefined(func_unknown_1304221)
		r22 = r0
		ACCU = Scope[638][3]["promise"]
		return Scope[638][3]["promise"]
	}
	catch {}
	r23 = ACCU
	r22 = r0
	return r23
}
function func_unknown_1304221()
{
	if (Scope[638][4] == null)
	{
		r2 = undefined
		ACCU = Scope[638][3]["resolve"](r2)
	}
	else
	{
		ACCU = Scope[638][3]["reject"](Scope[638][4])
	}
	return undefined
}
function func_unknown_1303902(a0)
{
	if (a0["aborted"])
	{
		r3 = "aborted"
		r4 = "AbortError"
		ACCU = <undefined
		r2 = new <undefined(r3, r4)
		ACCU = Scope[639][2]["reject"](r2)
		return undefined
	}
	ACCU = Scope[639][2]["resolve"](a0)
	return undefined
}
function func_unknown_1303457(a0)
{
	r7 = a0["type"]
	if (r7 === "error")
	r7 = a0[<invalid-map:74617473]
		|| (r7 === 206)
	r7 = a0[<invalid-map:74617473]
		|| (r7 < 200)
	r7 = a0[<invalid-map:74617473]
		|| (r7 > 299)
	{
		r9 = Scope[630][12]["errors"]["exception"]({"header": "Cache.addAll", "message": "Received an invalid status code or the request failed."})
		ACCU = Scope[639][2]["reject"](r9)
	}
	else
	{
		r8 = a0["headersList"]
		r7 = r8[<undefined]
		r9 = "vary"
		if (r7(r9))
		{
			r9 = a0["headersList"]
			r8 = r9["get"]
			r10 = "vary"
			r8 = r8(r10)
			r2 = Scope[630][10](r8)
			r8 = GetIterator(r2)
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
					r1 = r14
					r4 = r1
					if (!r14 === "*") continue
					r17 = Scope[630][12]["errors"]
					r18 = {"header": "Cache.addAll", "message": "invalid vary field value"}
					r16 = Scope[630][12]["errors"]["exception"]({"header": "Cache.addAll", "message": "invalid vary field value"})
					ACCU = Scope[639][2]["reject"](r16)
					r15 = GetIterator(Scope[638][2])
					r14 = r15["next"]
					r16 = false
					ACCU = null
					r19 = null
					r20 = <context>
					try
					{
						while (true)
						{
							r16 = true
							r21 = r14()
							if (r21["done"]) break
							r21 = r21["value"]
							r16 = false
							r0 = r21
							r6 = r0
							r21 = r6["abort"]
							ACCU = r21()
							ACCU = -1
							r18 = -1
							r17 = -1
						}
						catch
						{
							r18 = ACCU
							r17 = 0
							r19 = null
						}
						if (!r16)
						{
							r21 = <context>
							try
							{
								if (!r15["return"] == undefined)
								{
									r22 = r15["return"]
									ACCU = r22()
								}
								catch {}
								if (r17 === 0)
								{
									ACCU = r19
									r10 = 0
									r12 = null
									r11 = r18
									break
									r11 = undefined
									r10 = 1
									break
								}
								r11 = -1
								r10 = -1
							}
						}
					}
				}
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
		}
	}
	return undefined
}
function func_unknown_1302612(a0)
{
	ACCU = unmapped(a0)
	r3 = unmapped(a0)
	r4 = <closure>
	r5 = this
	r0 = unmapped(a0)
	r4 = <context>
	try
	{
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r1 = "Cache.add"
		r7 = r3
		r9 = r1
		ACCU = Scope[630][12]["argumentLengthCheck"](r7, 1, r9)
		r9 = "request"
		r7 = a0
		r8 = r1
		a0 = Scope[630][12]["converters"]["RequestInfo"](r7, r8, r9)
		[0][0] = a0
		r5 = this["addAll"]
		r6 = r5([0])
		r5 = r0
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		r6 = r5
		r5 = r0
		ACCU = r6
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_1302401(a0, a1)
{
	r4 = <closure>
	r5 = this
	r2 = ACCU
	r4 = <context>
	try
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
			ACCU = {}
		}
		else
		{
			ACCU = a1
		}
		r1 = ACCU
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r3 = "Cache.matchAll"
		if (!(r0 === undefined))
		{
			r9 = "request"
			r7 = r0
			r8 = r3
			r0 = Scope[630][12]["converters"]["RequestInfo"](r7, r8, r9)
		}
		r9 = "options"
		r7 = r1
		r8 = r3
		r1 = Scope[630][12]["converters"]["CacheQueryOptions"](r7, r8, r9)
		r7 = this
		r6 = Scope[1][13](r7, Scope[630][3], Scope[630][7])
		r5 = r6[<invalid-map:6c6c6163]
		r7 = this
		r8 = r0
		r9 = r1
		r6 = r5(r7, r8, r9)
		r5 = r2
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r2
	return r6
}
function func_unknown_1302141(a0, a1)
{
	ACCU = unmapped(a0)
	r3 = unmapped(a0)
	r6 = <closure>
	r7 = this
	r2 = unmapped(a0)
	r6 = <context>
	try
	{
		r0 = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = {}
		}
		else
		{
			ACCU = a1
		}
		r1 = ACCU
		ACCU = Scope[630][12]["brandCheck"](this, Scope[631][2])
		r4 = "Cache.match"
		r9 = r3
		r11 = r4
		ACCU = Scope[630][12]["argumentLengthCheck"](r9, 1, r11)
		r11 = "request"
		r9 = r0
		r10 = r4
		r0 = Scope[630][12]["converters"]["RequestInfo"](r9, r10, r11)
		r11 = "options"
		r9 = r1
		r10 = r4
		r1 = Scope[630][12]["converters"]["CacheQueryOptions"](r9, r10, r11)
		r9 = this
		r8 = Scope[1][13](r9, Scope[630][3], Scope[630][7])
		r7 = r8[<invalid-map:6c6c6163]
		r9 = this
		r10 = r0
		r11 = r1
		r5 = r7(r9, r10, r11, 1)
		r7 = r5["length"]
		if (!r7 === 0)
		{
			r8 = r5[0]
			r7 = r2
			return r8
		}
		r8 = undefined
		r7 = r2
		ACCU = r8
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r2
	return r8
}
function func_unknown_1302009()
{
	r0 = unmapped(a0)
	ACCU = Scope[1][11](this, Scope[630][3])
	ACCU = Scope[1][11](this, Scope[630][2])
	r1 = r0[0]
	if (!(r1 === Scope[630][8]))
	{
		ACCU = Scope[630][12]["illegalConstructor"]()
	}
	ACCU = Scope[630][12]["util"]["markAsUncloneable"](this)
	r4 = r0[1]
	r2 = this
	ACCU = Scope[1][12](r2, Scope[630][2], r4)
	return undefined
}
function func_unknown_1301319()
{
	r2 = Scope[1]
	Scope[641][2] = null
	Scope[641][3] = null
	Scope[641][4] = null
	if (Scope[1][2399])
	{
		return Scope[1][2398]
	}
	Scope[1][2399] = 1
	Scope[641][2] = Scope[1][40]
	r3 = Scope[1][1954]()
	Scope[641][3] = r3["URLSerializer"]
	r3 = Scope[1][1960]()
	Scope[641][4] = r3["isValidHeaderName"]
	{"urlEquals": <uninitialized_value, "getFieldValues": <uninitialized_value}["urlEquals"] = func_unknown_1301414
	{"urlEquals": <uninitialized_value, "getFieldValues": <uninitialized_value}["getFieldValues"] = func_unknown_1301472
	Scope[1][2398] = {"urlEquals": <uninitialized_value, "getFieldValues": <uninitialized_value}
	return Scope[1][2398]
}
function func_unknown_1301472(a0)
{
	r5 = !(a0 === null)
	ACCU = Scope[641][2](r5)
	r0 = []
	r4 = a0[<invalid-map:696c7073]
	r6 = ","
	r6 = r4(r6)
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
			r1 = r11
			r3 = r1
			r11 = r3[<invalid-map:6d697274]
			r3 = r11()
			if (!Scope[641][4](r3)) continue
			r11 = r0[<invalid-map:68737570]
			ACCU = r11(r3)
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
	return r0
}
function func_unknown_1301414(a0, a1, a2)
{
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r3 = Scope[641][3](r0, r2)
	r4 = Scope[641][3](r1, r2)
	return r3 === r4
}
function func_unknown_1301243()
{
	if (!Scope[1][2396])
	{
		Scope[1][2396] = 1
		{"kConstruct": <uninitialized_value}["kConstruct"] = Scope[1][1841]["kConstruct"]
		Scope[1][2395] = {"kConstruct": <uninitialized_value}
	}
	return Scope[1][2395]
}
function func_unknown_1297649()
{
	r3 = Scope[1]
	Scope[642][2] = null
	Scope[642][3] = null
	Scope[642][4] = null
	Scope[642][5] = null
	Scope[642][6] = null
	Scope[642][7] = null
	Scope[642][8] = null
	Scope[642][9] = null
	if (Scope[1][2394])
	{
		return Scope[1][2393]
	}
	Scope[1][2394] = 1
	r4 = Scope[1][2392]()
	r0 = r4["staticPropertyDescriptors"]
	Scope[642][2] = r4["readOperation"]
	Scope[642][3] = r4["fireAProgressEvent"]
	r4 = Scope[1][2383]()
	Scope[642][4] = r4["kState"]
	Scope[642][5] = r4["kError"]
	Scope[642][6] = r4["kResult"]
	Scope[642][7] = r4["kEvents"]
	Scope[642][8] = r4["kAborted"]
	r4 = Scope[1][1957]()
	Scope[642][9] = r4["webidl"]
	r4 = Scope[642]
	Scope[643][2] = null
	r6 = <ClassBoilerplate
	ACCU = DefineClass(r6, func_unknown_1297889, <undefined, func_unknown_1298043, func_unknown_1298211, func_unknown_1298373, func_unknown_1298610, func_unknown_1298757, func_unknown_1298951, func_unknown_1299094, func_unknown_1299142, func_unknown_1299194, func_unknown_1299254, func_unknown_1299456, func_unknown_1299512, func_unknown_1299706, func_unknown_1299770, func_unknown_1299987, func_unknown_1300049, func_unknown_1300256, func_unknown_1300310, func_unknown_1300494, func_unknown_1300550)
	Scope[643][2] = func_unknown_1297889
	func_unknown_1297889["prototype"]["EMPTY"] = 0
	Scope[642]["EMPTY"] = 0
	Scope[642]["prototype"]["LOADING"] = 1
	Scope[642]["LOADING"] = 1
	Scope[642]["prototype"]["DONE"] = 2
	Scope[642]["DONE"] = 2
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["EMPTY"] = r0
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["LOADING"] = r0
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["DONE"] = r0
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["readAsArrayBuffer"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["readAsBinaryString"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["readAsText"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["readAsDataURL"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["abort"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["result"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["error"] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}["onloadend"] = Scope[1][1876]["kEnumerableProperty"]
	r8 = ToName(Symbol[<invalid-map:74536f74])
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value}[r8] = {"value": <undefined, "writable": <false, "enumerable": <false, "configurable": <true}
	ACCU = Object[<invalid-map:69666564](Scope[642]["prototype"], {"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value, "readAsArrayBuffer": <uninitialized_value, "readAsBinaryString": <uninitialized_value, "readAsText": <uninitialized_value, "readAsDataURL": <uninitialized_value, "abort": <uninitialized_value, <undefined: <uninitialized_value, "result": <uninitialized_value, "error": <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onloadend": <uninitialized_value})
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value}["EMPTY"] = r0
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value}["LOADING"] = r0
	{"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value}["DONE"] = r0
	ACCU = Object[<invalid-map:69666564](Scope[642], {"EMPTY": <uninitialized_value, "LOADING": <uninitialized_value, "DONE": <uninitialized_value})
	{<undefined: <uninitialized_value}[<undefined] = Scope[642]
	Scope[1][2393] = {<undefined: <uninitialized_value}
	return Scope[1][2393]
}
