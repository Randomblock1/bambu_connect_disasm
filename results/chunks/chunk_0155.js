function func_unknown_350841(a0)
{
	r0 = typeof(a0)
	ACCU = r0 === "object"
	if (r0 === "object")
	{
		ACCU = !(a0 === null)
	}
	if (!ACCU)
	{
		ACCU = r0 === "function"
	}
	return ACCU
}
function func_unknown_315479()
{
	r1 = "Iterator access denied!"
	ACCU = RangeError
	throw new RangeError(r1)
}
function func_unknown_284904(a0, a1, a2)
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
	[0][0] = r1
	ACCU = [0]
	while (true)
	{
		r10 = r5[0]
		r11 = Object["getPrototypeOf"](r10)
		if (!Object["getPrototypeOf"](r10) == null)
		{
			if (r11["prototype"])
			{
				r12 = r5[<invalid-map:68736e75]
				ACCU = r12(r11)
				continue
			}
		}
		break
	}
	r13 = GetIterator([0])
	r12 = r13["next"]
	r14 = false
	ACCU = null
	r17 = null
	r18 = <context>
	try
	{
		while (true)
		{
			r14 = true
			r19 = r12()
			if (r19["done"]) break
			r19 = r19["value"]
			r14 = false
			r4 = r19
			r7 = r4
			r21 = r4["prototype"]
			r21 = Object[<invalid-map:4f746567](r21)
			r20 = GetIterator(r21)
			r19 = r20["next"]
			r21 = false
			ACCU = null
			r24 = null
			r25 = <context>
			try
			{
				while (true)
				{
					r21 = true
					r26 = r19()
					if (r26["done"]) break
					r26 = r26["value"]
					r21 = false
					r3 = r26
					r9 = r3
					ACCU = r2
					if (!r2)
					{
						if (!!(r9 === "constructor")) continue
						r28 = r0["prototype"]
						r32 = r7["prototype"]
						r29 = r9
						if (!Object["getOwnPropertyDescriptor"](r32, r9) == undefined)
						{
							continue
							r30 = Object[<invalid-map:61657263](null)
							ACCU = Object["defineProperty"](r28, r29, r30)
							r23 = -1
							r22 = -1
						}
					}
				}
				catch
				{
					r23 = ACCU
					r22 = 0
					r24 = null
				}
				if (!r21)
				{
					r26 = <context>
					try
					{
						if (!r20["return"] == undefined)
						{
							r27 = r20["return"]
							ACCU = r27()
						}
						catch {}
						if (!r22 === 0) continue
						ACCU = r24
						r15 = 0
						r17 = null
						r16 = r23
						break
					}
					r16 = -1
					r15 = -1
				}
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
		r19 = <context>
		try
		{
			if (!r13["return"] == undefined)
			{
				r20 = r13["return"]
				ACCU = r20()
			}
			catch {}
		}
	}
	if (r15 === 0)
	{
		ACCU = r17
		throw r16
	}
	return undefined
}
function func_unknown_277528(a0)
{
	r1 = a0["length"]
	if (r1 === 0)
	{
		return "empty_topic_list"
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		r2 = a0[r0]
		if (Scope[1][428](r2)) continue
		return a0[r0]
		r0++
		r0 = r0
	}
	return null
}
function func_unknown_277346(a0)
{
	r2 = a0[<invalid-map:696c7073]
	r4 = "/"
	r0 = r2(r4)
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		if (r2 === "+") continue
		r2 = r0[r1]
		if (r2 === "#")
		{
			return r1 === (r0["length"] - 1)
		}
		r3 = r0[r1]
		r2 = r3[<invalid-map:65646e69]
		r4 = "+"
		r2 = r2(r4)
		if (r2 === -1)
		{
			r3 = r0[r1]
			r2 = r3[<invalid-map:65646e69]
			r4 = "#"
			r2 = r2(r4)
			if (r2 === -1) continue
		}
		return false
		r1++
		r1 = r1
	}
	return true
}
function func_unknown_275707(a0)
{
	r3 = Scope[1]
	Scope[1246][2] = null
	Scope[1246][3] = null
	Scope[1246][4] = null
	Scope[1246][5] = null
	Scope[1246][6] = func_unknown_275975
	Scope[1246][7] = func_unknown_276296
	Scope[1246][8] = func_unknown_276790
	Scope[1246][2] = []
	Scope[1246][3] = []
	Scope[1246][4] = new Map(r0)
	ACCU = Scope[1246][4]["set"](Date, func_unknown_275751)
	ACCU = Scope[1246][4]["set"](Map, func_unknown_275777)
	r5 = Scope[1246][4]
	r4 = Scope[1246][4]["set"]
	r7 = func_unknown_275823
	ACCU = Scope[1246][4]["set"](Set, func_unknown_275823)
	if (a0["constructorHandlers"])
	{
		r6 = a0["constructorHandlers"]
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
				r13 = r0[0]
				r14 = r0[1]
				ACCU = Scope[1246][4]["set"](r13, r14)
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
	}
	Scope[1246][5] = null
	ACCU = a0["proto"]
	if (a0["proto"])
	{
		ACCU = Scope[1246][8]
	}
	else
	{
		ACCU = Scope[1246][7]
	}
	return ACCU
}
function func_unknown_275823(a0, a1)
{
	r2 = Array["from"](a0)
	r1 = Scope[1246][6](r2, a1)
	ACCU = Set
	return new Set(r1)
}
function func_unknown_275777(a0, a1)
{
	r2 = Array["from"](a0)
	r1 = Scope[1246][6](r2, a1)
	ACCU = Map
	return new Map(r1)
}
function func_unknown_275751(a0)
{
	ACCU = Date
	return new Date(Date)
}
function func_unknown_276790(a0)
{
	if (!typeof(a0) == "object")
		|| (a0 == null)
	{
		return a0
	}
	if (Array[<invalid-map:72417369](a0))
	{
		return Scope[1246][6](a0, Scope[1246][8])
	}
	r6 = a0["constructor"]
	if (!r6 === Object)
	{
		r8 = a0["constructor"]
		r6 = Scope[1246][4]["get"](r8)
		ACCU = Scope[1246][5]
		Scope[1246][5] = r6
		if (r6)
		{
			return Scope[1246][5](a0, Scope[1246][8])
		}
	}
	r0 = {}
	ACCU = Scope[1246][2][<invalid-map:68737570](a0)
	r6 = Scope[1246][3][<invalid-map:68737570]
	ACCU = Scope[1246][3][<invalid-map:68737570](r0)
	if (!a0 == undefined)
	{
		r6 = Generator(ToObject(a0))
		r10 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r6.next().value == undefined) continue
			r1 = r6.next().value
			r3 = r6.next().value
			//GetEnumeratedKeyedProperty
			r4 = r1
			if (!typeof(r1) == "object")
				|| (r4 == null)
			{
				r0[r3] = r4
				continue
			}
			r11 = r4["constructor"]
			if (!r11 === Object)
			{
				r13 = r4["constructor"]
				r11 = Scope[1246][4]["get"](r13)
				ACCU = Scope[1246][5]
				Scope[1246][5] = r11
				if (r11)
				{
					r0[r3] = Scope[1246][5](r4, Scope[1246][8])
					continue
				}
			}
			if (ArrayBuffer[<invalid-map:69567369](r4))
			{
				r0[r3] = Scope[1][426](r4)
				continue
			}
			r5 = Scope[1246][2][<invalid-map:65646e69](r4)
			if (!r5 === -1)
			{
				r0[r3] = Scope[1246][3][r5]
				ACCU = Scope[1246][3][r5]
				continue
			}
			r13 = Scope[1246][8](r4)
			r0[r3] = Scope[1246][8](r4)
			ACCU = r13
			ACCU = GeneratorStep(r10)
		}
	}
	ACCU = Scope[1246][2][<invalid-map:706f70]()
	ACCU = Scope[1246][3][<invalid-map:706f70]()
	return r0
}
function func_unknown_276296(a0)
{
	if (!typeof(a0) == "object")
		|| (a0 == null)
	{
		return a0
	}
	if (Array[<invalid-map:72417369](a0))
	{
		return Scope[1246][6](a0, Scope[1246][7])
	}
	r6 = a0["constructor"]
	if (!r6 === Object)
	{
		r8 = a0["constructor"]
		r6 = Scope[1246][4]["get"](r8)
		ACCU = Scope[1246][5]
		Scope[1246][5] = r6
		if (r6)
		{
			return Scope[1246][5](a0, Scope[1246][7])
		}
	}
	r0 = {}
	ACCU = Scope[1246][2][<invalid-map:68737570](a0)
	r6 = Scope[1246][3][<invalid-map:68737570]
	ACCU = Scope[1246][3][<invalid-map:68737570](r0)
	if (!a0 == undefined)
	{
		r6 = Generator(ToObject(a0))
		r10 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r6.next().value == undefined) continue
			r1 = r6.next().value
			r3 = r6.next().value
			r11 = Object[<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r1)
			if (r11 === false)
			{
				continue
			}
			//GetEnumeratedKeyedProperty
			r4 = r3
			if (!typeof(r3) == "object")
				|| (r4 == null)
			{
				r0[r3] = r4
				continue
			}
			r11 = r4["constructor"]
			if (!r11 === Object)
			{
				r13 = r4["constructor"]
				r11 = Scope[1246][4]["get"](r13)
				ACCU = Scope[1246][5]
				Scope[1246][5] = r11
				if (r11)
				{
					r0[r3] = Scope[1246][5](r4, Scope[1246][7])
					continue
				}
			}
			if (ArrayBuffer[<invalid-map:69567369](r4))
			{
				r0[r3] = Scope[1][426](r4)
				continue
			}
			r5 = Scope[1246][2][<invalid-map:65646e69](r4)
			if (!r5 === -1)
			{
				r0[r3] = Scope[1246][3][r5]
				ACCU = Scope[1246][3][r5]
				continue
			}
			r13 = Scope[1246][7](r4)
			r0[r3] = Scope[1246][7](r4)
			ACCU = r13
			ACCU = GeneratorStep(r10)
		}
	}
	ACCU = Scope[1246][2][<invalid-map:706f70]()
	ACCU = Scope[1246][3][<invalid-map:706f70]()
	return r0
}
function func_unknown_275975(a0, a1)
{
	r0 = Object["keys"](a0)
	r7 = r0["length"]
	ACCU = Array
	r1 = new Array(r7)
	r2 = 0
	while (true)
	{
		if (!r2 < r0["length"]) break
		r3 = r0[r2]
		r4 = a0[r3]
		if (!typeof(a0[r3]) == "object")
			|| (r4 == null)
		{
			r1[r3] = r4
			continue
		}
		r6 = r4["constructor"]
		if (!r6 === Object)
		{
			r8 = r4["constructor"]
			r6 = Scope[1246][4]["get"](r8)
			ACCU = Scope[1246][5]
			Scope[1246][5] = r6
			if (r6)
			{
				r1[r3] = Scope[1246][5](r4, a1)
				continue
			}
		}
		if (ArrayBuffer[<invalid-map:69567369](r4))
		{
			r1[r3] = Scope[1][426](r4)
			continue
		}
		r5 = Scope[1246][2][<invalid-map:65646e69](r4)
		if (!r5 === -1)
		{
			r1[r3] = Scope[1246][3][r5]
			ACCU = Scope[1246][3][r5]
			continue
		}
		r8 = a1(r4)
		r1[r3] = a1(r4)
		ACCU = r8
		r2++
		r2 = r2
	}
	return r1
}
function func_unknown_274414(a0)
{
	r3 = Scope[1]
	Scope[1247][2] = null
	Scope[1247][3] = null
	Scope[1247][4] = func_unknown_274706
	Scope[1247][5] = func_unknown_274964
	Scope[1247][6] = func_unknown_275359
	if (!a0)
	{
	}
	a0 = {}
	if (a0["circles"])
	{
		return Scope[1][427](a0)
	}
	Scope[1247][2] = new Map(r0)
	ACCU = Scope[1247][2]["set"](Date, func_unknown_274482)
	ACCU = Scope[1247][2]["set"](Map, func_unknown_274508)
	r5 = Scope[1247][2]
	r4 = Scope[1247][2]["set"]
	r7 = func_unknown_274554
	ACCU = Scope[1247][2]["set"](Set, func_unknown_274554)
	if (a0["constructorHandlers"])
	{
		r6 = a0["constructorHandlers"]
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
				r13 = r0[0]
				r14 = r0[1]
				ACCU = Scope[1247][2]["set"](r13, r14)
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
	}
	Scope[1247][3] = null
	ACCU = a0["proto"]
	if (a0["proto"])
	{
		ACCU = Scope[1247][6]
	}
	else
	{
		ACCU = Scope[1247][5]
	}
	return ACCU
}
function func_unknown_274554(a0, a1)
{
	r2 = Array["from"](a0)
	r1 = Scope[1247][4](r2, a1)
	ACCU = Set
	return new Set(r1)
}
function func_unknown_274508(a0, a1)
{
	r2 = Array["from"](a0)
	r1 = Scope[1247][4](r2, a1)
	ACCU = Map
	return new Map(r1)
}
function func_unknown_274482(a0)
{
	ACCU = Date
	return new Date(Date)
}
function func_unknown_275359(a0)
{
	if (!typeof(a0) == "object")
		|| (a0 == null)
	{
		return a0
	}
	if (Array[<invalid-map:72417369](a0))
	{
		return Scope[1247][4](a0, Scope[1247][6])
	}
	r5 = a0["constructor"]
	if (!r5 === Object)
	{
		r7 = a0["constructor"]
		r5 = Scope[1247][2]["get"](r7)
		ACCU = Scope[1247][3]
		Scope[1247][3] = r5
		if (r5)
		{
			return Scope[1247][3](a0, Scope[1247][6])
		}
	}
	r0 = {}
	if (!a0 == undefined)
	{
		r5 = Generator(ToObject(a0))
		r9 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r5.next().value == undefined) continue
			r1 = r5.next().value
			r3 = r5.next().value
			//GetEnumeratedKeyedProperty
			r4 = r1
			if (!typeof(r1) == "object")
				|| (r4 == null)
			{
				r0[r3] = r4
				ACCU = r4
				continue
			}
			r10 = r4["constructor"]
			if (!r10 === Object)
			{
				r12 = r4["constructor"]
				r10 = Scope[1247][2]["get"](r12)
				ACCU = Scope[1247][3]
				Scope[1247][3] = r10
				if (r10)
				{
					r12 = Scope[1247][3](r4, Scope[1247][6])
					r0[r3] = Scope[1247][3](r4, Scope[1247][6])
					ACCU = r12
					continue
				}
			}
			if (ArrayBuffer[<invalid-map:69567369](r4))
			{
				r12 = Scope[1][426](r4)
				r0[r3] = Scope[1][426](r4)
				ACCU = r12
				continue
			}
			r12 = Scope[1247][6](r4)
			r0[r3] = Scope[1247][6](r4)
			ACCU = r12
			ACCU = GeneratorStep(r9)
		}
	}
	return r0
}
function func_unknown_274964(a0)
{
	if (!typeof(a0) == "object")
		|| (a0 == null)
	{
		return a0
	}
	if (Array[<invalid-map:72417369](a0))
	{
		return Scope[1247][4](a0, Scope[1247][5])
	}
	r5 = a0["constructor"]
	if (!r5 === Object)
	{
		r7 = a0["constructor"]
		r5 = Scope[1247][2]["get"](r7)
		ACCU = Scope[1247][3]
		Scope[1247][3] = r5
		if (r5)
		{
			return Scope[1247][3](a0, Scope[1247][5])
		}
	}
	r0 = {}
	if (!a0 == undefined)
	{
		r5 = Generator(ToObject(a0))
		r9 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r5.next().value == undefined) continue
			r1 = r5.next().value
			r3 = r5.next().value
			r10 = Object[<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r1)
			if (r10 === false)
			{
				continue
			}
			//GetEnumeratedKeyedProperty
			r4 = r3
			if (!typeof(r3) == "object")
				|| (r4 == null)
			{
				r0[r3] = r4
				ACCU = r4
				continue
			}
			r10 = r4["constructor"]
			if (!r10 === Object)
			{
				r12 = r4["constructor"]
				r10 = Scope[1247][2]["get"](r12)
				ACCU = Scope[1247][3]
				Scope[1247][3] = r10
				if (r10)
				{
					r12 = Scope[1247][3](r4, Scope[1247][5])
					r0[r3] = Scope[1247][3](r4, Scope[1247][5])
					ACCU = r12
					continue
				}
			}
			if (ArrayBuffer[<invalid-map:69567369](r4))
			{
				r12 = Scope[1][426](r4)
				r0[r3] = Scope[1][426](r4)
				ACCU = r12
				continue
			}
			r12 = Scope[1247][5](r4)
			r0[r3] = Scope[1247][5](r4)
			ACCU = r12
			ACCU = GeneratorStep(r9)
		}
	}
	return r0
}
function func_unknown_274706(a0, a1)
{
	r0 = Object["keys"](a0)
	r6 = r0["length"]
	ACCU = Array
	r1 = new Array(r6)
	r2 = 0
	while (true)
	{
		if (!r2 < r0["length"]) break
		r3 = r0[r2]
		r4 = a0[r3]
		if (!typeof(a0[r3]) == "object")
			|| (r4 == null)
		{
			r1[r3] = r4
			ACCU = r4
			continue
		}
		r5 = r4["constructor"]
		if (!r5 === Object)
		{
			r7 = r4["constructor"]
			r5 = Scope[1247][2]["get"](r7)
			ACCU = Scope[1247][3]
			Scope[1247][3] = r5
			if (r5)
			{
				r7 = Scope[1247][3](r4, a1)
				r1[r3] = Scope[1247][3](r4, a1)
				ACCU = r7
				continue
			}
		}
		if (ArrayBuffer[<invalid-map:69567369](r4))
		{
			r7 = Scope[1][426](r4)
			r1[r3] = Scope[1][426](r4)
			ACCU = r7
			continue
		}
		r7 = a1(r4)
		r1[r3] = a1(r4)
		ACCU = r7
		r2++
		r2 = r2
	}
	return r1
}
function func_unknown_274299(a0)
{
	ACCU = a0 instanceof Buffer
	if (a0 instanceof Buffer)
	{
		ACCU = Buffer["from"](a0)
	}
	else
	{
		r0 = a0["constructor"]
		r2 = a0["buffer"]
		r1 = r2[<invalid-map:63696c73]
		r1 = r1()
		r2 = a0["byteOffset"]
		r3 = a0["length"]
		ACCU = r0
		ACCU = new r0(r1, r2, r3)
	}
	return ACCU
}
function func_unknown_271097()
{
	r21 = Scope[1]
	Scope[1248][2] = null
	Scope[1248][3] = null
	Scope[1248][4] = null
	Scope[1248][5] = null
	Scope[1248][6] = null
	if (Scope[1][423])
	{
		return Scope[1][347][<invalid-map:6f707865]
	}
	Scope[1][423] = 1
	Scope[1248][2] = Scope[1][26]["Buffer"]
	r22 = Scope[1][350]()
	r0 = r22["ObjectDefineProperty"]
	r1 = r22["ObjectKeys"]
	Scope[1248][3] = r22["ReflectApply"]
	r22 = Scope[1][359]()
	r23 = r22["promisify"]
	r2 = r23["custom"]
	r22 = Scope[1][419]()
	r3 = r22["streamReturningOperators"]
	r4 = r22["promiseReturningOperators"]
	r22 = Scope[1][357]()
	r23 = r22["codes"]
	Scope[1248][4] = r23["ERR_ILLEGAL_CONSTRUCTOR"]
	r5 = Scope[1][417]()
	r22 = Scope[1][384]()
	r6 = r22["setDefaultHighWaterMark"]
	r7 = r22["getDefaultHighWaterMark"]
	r22 = Scope[1][414]()
	r8 = r22["pipeline"]
	r22 = Scope[1][372]()
	r9 = r22["destroyer"]
	r10 = Scope[1][369]()
	Scope[1248][5] = Scope[1][422]()
	r11 = Scope[1][367]()
	r23 = Scope[1][375]()
	ACCU = r23["Stream"]
	r23 = r23["Stream"]
	Scope[1][347][<invalid-map:6f707865] = ACCU
	Scope[1248][6] = r23
	Scope[1248][6]["isDestroyed"] = r11["isDestroyed"]
	Scope[1248][6]["isDisturbed"] = r11["isDisturbed"]
	Scope[1248][6]["isErrored"] = r11["isErrored"]
	Scope[1248][6]["isReadable"] = r11["isReadable"]
	Scope[1248][6]["isWritable"] = r11["isWritable"]
	Scope[1248][6]["Readable"] = Scope[1][396]()
	r24 = r1(r3)
	r23 = GetIterator(r24)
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
			r12 = r29
			r19 = r12
			r29 = Scope[1248]
			Scope[1249][2] = null
			Scope[1249][2] = r3[r12]
			r32 = "name"
			{"value": <uninitialized_value}["value"] = Scope[1249][2]["name"]
			ACCU = r0(func_unknown_271669, r32, {"value": <uninitialized_value})
			r32 = "length"
			{"value": <uninitialized_value}["value"] = Scope[1249][2]["length"]
			ACCU = r0(func_unknown_271669, r32, {"value": <uninitialized_value})
			{"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true}["value"] = func_unknown_271669
			r32 = r12
			ACCU = r0(Scope[1248][6]["Readable"]["prototype"], r32, {"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true})
			ACCU = Scope[1248]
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
	r24 = r1(r4)
	r23 = GetIterator(r24)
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
			r13 = r29
			r16 = r13
			r29 = Scope[1248]
			Scope[1250][2] = null
			Scope[1250][2] = r4[r13]
			r32 = "name"
			{"value": <uninitialized_value}["value"] = Scope[1250][2]["name"]
			ACCU = r0(func_unknown_271966, r32, {"value": <uninitialized_value})
			r32 = "length"
			{"value": <uninitialized_value}["value"] = Scope[1250][2]["length"]
			ACCU = r0(func_unknown_271966, r32, {"value": <uninitialized_value})
			{"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true}["value"] = func_unknown_271966
			r32 = r13
			ACCU = r0(Scope[1248][6]["Readable"]["prototype"], r32, {"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true})
			ACCU = Scope[1248]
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
	Scope[1248][6]["Writable"] = Scope[1][399]()
	Scope[1248][6]["Duplex"] = Scope[1][405]()
	Scope[1248][6]["Transform"] = Scope[1][408]()
	Scope[1248][6]["PassThrough"] = Scope[1][411]()
	Scope[1248][6]["pipeline"] = r8
	r22 = Scope[1][378]()
	r14 = r22["addAbortSignal"]
	Scope[1248][6]["addAbortSignal"] = r14
	Scope[1248][6]["finished"] = r10
	Scope[1248][6]["destroy"] = r9
	Scope[1248][6]["compose"] = r5
	Scope[1248][6]["setDefaultHighWaterMark"] = r6
	Scope[1248][6]["getDefaultHighWaterMark"] = r7
	r24 = "promises"
	{"configurable": <true, "enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_272502
	ACCU = r0(Scope[1248][6], r24, {"configurable": <true, "enumerable": <true, "get": <uninitialized_value})
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_272556
	r23 = r8
	r24 = r2
	ACCU = r0(r23, r24, {"enumerable": <true, "get": <uninitialized_value})
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_272619
	r23 = r10
	r24 = r2
	ACCU = r0(r23, r24, {"enumerable": <true, "get": <uninitialized_value})
	Scope[1248][6]["Stream"] = Scope[1248][6]
	Scope[1248][6]["_isUint8Array"] = func_unknown_272678
	Scope[1248][6]["_uint8ArrayToBuffer"] = func_unknown_272744
	return Scope[1][347][<invalid-map:6f707865]
}
function func_unknown_272744(a0)
{
	r2 = a0["buffer"]
	r3 = a0["byteOffset"]
	r4 = a0["byteLength"]
	return Scope[1248][2]["from"](r2, r3, r4)
}
function func_unknown_272678(a0)
{
	return a0 instanceof Uint8Array
}
function func_unknown_272619()
{
	return Scope[1248][5]["finished"]
}
function func_unknown_272556()
{
	return Scope[1248][5]["pipeline"]
}
function func_unknown_272502()
{
	return Scope[1248][5]
}
function func_unknown_271966()
{
	r2 = ...
	r1 = ...
	if (r0)
	{
		throw Scope[1248][4]()
	}
	r5 = this
	r6 = r1
	return Scope[1248][3](Scope[1250][2], r5, r6)
}
function func_unknown_271669()
{
	r2 = ...
	r1 = ...
	if (r0)
	{
		throw Scope[1248][4]()
	}
	r7 = this
	r8 = r1
	r5 = Scope[1248][3](Scope[1249][2], r7, r8)
	return Scope[1248][6]["Readable"]["from"](r5)
}
function func_unknown_270690()
{
	r2 = Scope[1]
	Scope[1251][2] = null
	Scope[1251][3] = null
	Scope[1251][4] = null
	Scope[1251][5] = null
	Scope[1251][6] = null
	Scope[1251][7] = null
	if (Scope[1][421])
	{
		return Scope[1][420]
	}
	Scope[1][421] = 1
	r3 = Scope[1][350]()
	Scope[1251][2] = r3["ArrayPrototypePop"]
	Scope[1251][3] = r3["Promise"]
	r3 = Scope[1][367]()
	Scope[1251][4] = r3["isIterable"]
	Scope[1251][5] = r3["isNodeStream"]
	Scope[1251][6] = r3["isWebStream"]
	r3 = Scope[1][414]()
	Scope[1251][7] = r3["pipelineImpl"]
	r3 = Scope[1][369]()
	r0 = r3["finished"]
	ACCU = Scope[1][424]()
	{"finished": <uninitialized_value, "pipeline": <uninitialized_value}["finished"] = r0
	{"finished": <uninitialized_value, "pipeline": <uninitialized_value}["pipeline"] = func_unknown_270860
	Scope[1][420] = {"finished": <uninitialized_value, "pipeline": <uninitialized_value}
	return Scope[1][420]
}
function func_unknown_270860()
{
	r1 = Scope[1251]
	r0 = ...
	Scope[1252][2] = null
	Scope[1252][2] = r0
	ACCU = Scope[1251][3]
	return new Scope[1251][3](func_unknown_270880)
}
function func_unknown_270880(a0, a1)
{
	r4 = Scope[1252]
	Scope[1253][3] = a0
	Scope[1253][2] = a1
	r0 = undefined
	r1 = undefined
	if (Scope[1252][2][(Scope[1252][2]["length"] - 1)])
	{
		if (typeof(Scope[1252][2][(Scope[1252][2]["length"] - 1)]) == "object")
		{
			if (!Scope[1251][5](Scope[1252][2][(Scope[1252][2]["length"] - 1)]))
			{
				if (!Scope[1251][4](Scope[1252][2][(Scope[1252][2]["length"] - 1)]))
				{
					if (!Scope[1251][6](Scope[1252][2][(Scope[1252][2]["length"] - 1)]))
					{
						r3 = Scope[1251][2](Scope[1252][2])
						r0 = r3["signal"]
						r1 = r3["end"]
					}
				}
			}
		}
	}
	{"signal": <uninitialized_value, "end": <uninitialized_value}["signal"] = r0
	{"signal": <uninitialized_value, "end": <uninitialized_value}["end"] = r1
	ACCU = Scope[1251][7](Scope[1252][2], func_unknown_271001, {"signal": <uninitialized_value, "end": <uninitialized_value})
	return undefined
}
function func_unknown_271001(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[1253][2](a0)
	}
	else
	{
		ACCU = Scope[1253][3](a1)
	}
	return undefined
}
function func_unknown_265419()
{
	r13 = Scope[1]
	Scope[1254][2] = null
	Scope[1254][3] = null
	Scope[1254][4] = null
	Scope[1254][5] = null
	Scope[1254][6] = null
	Scope[1254][7] = null
	Scope[1254][8] = null
	Scope[1254][9] = null
	Scope[1254][10] = null
	Scope[1254][11] = null
	Scope[1254][12] = null
	Scope[1254][13] = null
	Scope[1254][14] = null
	Scope[1254][15] = null
	Scope[1254][16] = null
	Scope[1254][17] = null
	Scope[1254][18] = null
	Scope[1254][19] = null
	Scope[1254][20] = null
	Scope[1254][21] = null
	Scope[1254][22] = null
	Scope[1254][23] = null
	Scope[1254][24] = null
	Scope[1254][25] = null
	Scope[1254][26] = null
	Scope[1254][27] = null
	Scope[1254][28] = func_unknown_266255
	Scope[1254][29] = func_unknown_267726
	Scope[1254][30] = func_unknown_268216
	Scope[1254][31] = null
	Scope[1254][32] = func_unknown_269613
	if (Scope[1][418])
	{
		return Scope[1][360]
	}
	Scope[1][418] = 1
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1254][2] = ACCU
	r14 = Scope[1][357]()
	r15 = r14["codes"]
	Scope[1254][3] = r15["ERR_INVALID_ARG_VALUE"]
	Scope[1254][4] = r15["ERR_INVALID_ARG_TYPE"]
	r0 = r15["ERR_MISSING_ARGS"]
	Scope[1254][5] = r15["ERR_OUT_OF_RANGE"]
	Scope[1254][6] = r14["AbortError"]
	r14 = Scope[1][363]()
	Scope[1254][7] = r14["validateAbortSignal"]
	Scope[1254][8] = r14["validateInteger"]
	Scope[1254][9] = r14["validateObject"]
	r15 = Scope[1][350]()
	r14 = r15["Symbol"]
	r16 = "kWeak"
	Scope[1254][10] = r14(r16)
	r15 = Scope[1][350]()
	r14 = r15["Symbol"]
	r16 = "kResistStopPropagation"
	Scope[1254][11] = r14(r16)
	r14 = Scope[1][369]()
	Scope[1254][12] = r14["finished"]
	Scope[1254][13] = Scope[1][417]()
	r14 = Scope[1][378]()
	Scope[1254][14] = r14["addAbortSignalNoValidate"]
	r14 = Scope[1][367]()
	Scope[1254][15] = r14["isWritable"]
	Scope[1254][16] = r14["isNodeStream"]
	r14 = Scope[1][359]()
	r1 = r14["deprecate"]
	r14 = Scope[1][350]()
	Scope[1254][17] = r14["ArrayPrototypePush"]
	Scope[1254][18] = r14["Boolean"]
	Scope[1254][19] = r14["MathFloor"]
	Scope[1254][20] = r14["Number"]
	Scope[1254][21] = r14["NumberIsNaN"]
	Scope[1254][22] = r14["Promise"]
	Scope[1254][23] = r14[<invalid-map:6d6f7250]
	Scope[1254][24] = r14[<invalid-map:6d6f7250]
	Scope[1254][25] = r14["PromisePrototypeThen"]
	r2 = r14["Symbol"]
	r15 = "kEmpty"
	Scope[1254][26] = r2(r15)
	r15 = "kEof"
	Scope[1254][27] = r2(r15)
	r15 = <ClassBoilerplate
	r17 = r0
	ACCU = DefineClass(r15, func_unknown_268399, r17)
	Scope[1254][31] = func_unknown_268399
	r18 = "readable.asIndexedPairs will be removed in a future version."
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["asIndexedPairs"] = r1(func_unknown_267421, r18)
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["drop"] = func_unknown_269699
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}[<invalid-map:746c6966] = Scope[1254][30]
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}[<invalid-map:74616c66] = func_unknown_269501
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}[<invalid-map:70616d] = Scope[1254][28]
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["take"] = func_unknown_270054
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["compose"] = func_unknown_266035
	Scope[1][360]["streamReturningOperators"] = {"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:72657665] = func_unknown_267811
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:45726f66] = func_unknown_268038
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:75646572] = func_unknown_268502
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}["toArray"] = func_unknown_269240
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:656d6f73] = Scope[1254][29]
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:646e6966] = func_unknown_267969
	Scope[1][360]["promiseReturningOperators"] = {<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}
	return Scope[1][360]
}
function func_unknown_268399()
{
	r5 = <invalid-map:75646572
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["message"] = "Reduce of an empty stream requires an initial value"
	return this
}
function func_unknown_270054(a0, a1)
{
	r0 = Scope[1254]
	Scope[1255][2] = null
	Scope[1255][3] = null
	Scope[1255][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	Scope[1255][3] = ACCU
	if (!(Scope[1255][3] == null))
	{
		r3 = "options"
		ACCU = Scope[1254][9](Scope[1255][3], r3)
	}
	ACCU = Scope[1255][3] == null
	if (Scope[1255][3] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1255][3]["signal"]
	}
	if (!(ACCU == null))
	{
		r3 = "options.signal"
		ACCU = Scope[1254][7](Scope[1255][3]["signal"], r3)
	}
	Scope[1255][2] = Scope[1254][32](Scope[1255][2])
	return func_unknown_270183[<invalid-map:6c6c6163](this)
}
async function* func_unknown_270183()
{
	r6 = <closure>
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		r10 = <context>
		try
		{
			r11 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (2):
			{
				throw r11
			}
			case (1):
			{
				r6 = 1
				r7 = r11
				break
			}
			case (0):
			{
				if (!Scope[1255][3] == null)
				{
					if (!Scope[1255][3]["signal"] == null)
					{
						if (!Scope[1255][3]["signal"] == undefined)
						{
							if (Scope[1255][3]["signal"]["aborted"])
							{
								r11 = Scope[1254][6]
								throw new Scope[1254][6](r0)
								r13 = this
								if (!this[Symbol.asyncIterator] == undefined)
								{
									r14 = this[Symbol.asyncIterator]
									r12 = r14()
									r11 = r12["next"]
									r13 = false
									ACCU = null
									r16 = null
									r17 = <context>
									try
									{
										while (true)
										{
											r13 = true
											r20 = r11()
											r19 = r0
											r19 = _AsyncGeneratorAwait(r19, r20)
											r20 = _GeneratorGetResumeMode(r0)
											ACCU = r20 === 0
											if (!r20 === 0)
											{
												throw r19
												ACCU = r19
												r18 = r19
												if (r18["done"]) break
												r18 = r18["value"]
												r13 = false
												r3 = r18
												r5 = r3
												if (!Scope[1255][3] == null)
												{
													r18 = Scope[1255][3]
													if (!Scope[1255][3]["signal"] == null)
													{
														if (!Scope[1255][3]["signal"] == undefined)
														{
															if (Scope[1255][3]["signal"]["aborted"])
															{
																throw new Scope[1254][6](r0)
																r18 = Number(Scope[1255][2])
																Number(Scope[1255][2])--
																Scope[1255][2] = Number(Scope[1255][2])
																if (r18 > 0)
																{
																	r18 = r0
																	r19 = r5
																	r18 = _AsyncGeneratorYieldWithAwait(r18, r19)
																	switch (_GeneratorGetResumeMode(r0))
																	default:
																	{
																		throw r18
																	}
																	case (2):
																	{
																		throw r18
																	}
																	case (1):
																	{
																		r14 = 1
																		r15 = r18
																		break
																	}
																	case (0):
																	{}
																	ACCU = r18
																	if (!Scope[1255][2] <= 0) continue
																	r15 = undefined
																	r14 = 1
																	break
																	r15 = -1
																	r14 = -1
																}
															}
														}
													}
												}
											}
										}
										catch
										{
											r15 = ACCU
											r14 = 0
											r16 = null
										}
										if (!r13)
										{
											r18 = <context>
											try
											{
												if (!r12["return"] == undefined)
												{
													r19 = r12["return"]
													r21 = r19()
													r20 = r0
													r20 = _AsyncGeneratorAwait(r20, r21)
													r21 = _GeneratorGetResumeMode(r0)
													if (!r21 === 0)
													{
														throw r20
														ACCU = r20
													}
													catch {}
													switch (r14)
													default:
													{
														break
													}
													case (0):
													{
														ACCU = r16
														throw r15
													}
													case (1):
													{
														r6 = 1
														r7 = r15
														break
														r7 = undefined
														r6 = 1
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
		catch
		{
			r11 = ACCU
			ACCU = null
			r11 = Scope[1255]
			r12 = r0
			ACCU = _AsyncGeneratorReject(r12, Scope[1256][2])
			r7 = Scope[1255]
			ACCU = 2
			r6 = 2
		}
		catch
		{
			r7 = ACCU
			r6 = 0
			r8 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r6)
	default:
	{
		ACCU = r8
		throw r7
	}
	case (1):
	{
		r10 = r0
		r11 = r7
		return _AsyncGeneratorResolve(r10, r11, true)
	}
	case (2):
	{}
	return r7
}
