function func_unknown_296263(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = this
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r10 = Scope[1][475]
	r11 = Scope[1][485]
	r9 = this
	r8 = Scope[1][13](r9, Scope[1][475], Scope[1][485])
	r7 = r8[<invalid-map:6c6c6163]
	r9 = r7(this)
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
			r4 = r2
			r14 = Scope[1][10](this, Scope[1][462])
			r5 = r14[r2]
			r16 = this
			r15 = Scope[1][13](r16, Scope[1][475], Scope[1][490])
			r14 = r15[<invalid-map:6c6c6163]
			if (r14(this, r5))
			{
				ACCU = r5["__staleWhileFetching"]
			}
			else
			{
				r6 = r5
				if (!!(r5 === undefined)) continue
				r14 = r0[<invalid-map:6c6c6163]
				r18 = Scope[1][10](this, Scope[1][461])
				r18 = r18[r4]
				r15 = r0
				r16 = r1
				r17 = r6
				r19 = this
				ACCU = r14(r16, r17, r18, r19)
			}
			ACCU = -1
			r11 = -1
			r10 = -1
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
	if (r10 === 0)
	{
		ACCU = r12
		throw r11
	}
	return undefined
}
function func_unknown_296055(a0, a1)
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
	r10 = Scope[1][475]
	r11 = Scope[1][485]
	r9 = this
	r8 = Scope[1][13](r9, Scope[1][475], Scope[1][485])
	r7 = r8[<invalid-map:6c6c6163]
	r9 = r7(this)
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
			r4 = r2
			r14 = Scope[1][10](this, Scope[1][462])
			r5 = r14[r2]
			r16 = this
			r15 = Scope[1][13](r16, Scope[1][475], Scope[1][490])
			r14 = r15[<invalid-map:6c6c6163]
			if (r14(this, r5))
			{
				ACCU = r5["__staleWhileFetching"]
			}
			else
			{
				r6 = r5
				if (r5 == undefined) continue
				r16 = Scope[1][10](this, Scope[1][461])
				r16 = r16[r4]
				r15 = r6
				r17 = this
				if (!r0(r15, r16, r17)) continue
				r14 = this["get"]
				r16 = Scope[1][10](this, Scope[1][461])
				r16 = r16[r4]
				r11 = r14(r16, r1)
				r10 = 1
				break
			}
			ACCU = -1
			r11 = -1
			r10 = -1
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
	return undefined
}
function func_unknown_296026()
{
	r0 = this[<invalid-map:72746e65]
	return r0()
}
function func_unknown_295847()
{
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
	r4 = _CreateJSGeneratorObject(<closure>, r5)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r4
	}
	case (1):
	{
		return r4
	}
	case (0):
	{}
	r7 = Scope[1][475]
	r8 = Scope[1][486]
	r6 = this
	r5 = Scope[1][13](r6, Scope[1][475], Scope[1][486])
	r4 = r5[<invalid-map:6c6c6163]
	r6 = r4(this)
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
			r11 = Scope[1][10](this, Scope[1][462])
			if (!!(r11[r1] === undefined)) continue
			r13 = this
			r12 = Scope[1][13](r13, Scope[1][475], Scope[1][490])
			r11 = r12[<invalid-map:6c6c6163]
			r14 = Scope[1][10](this, Scope[1][462])
			r14 = r14[r3]
			if (!!(r11(this, r14))) continue
			r11 = Scope[1][10](this, Scope[1][462])
			r11 = r11[r3]
			r11 = _CreateIterResultObject(r11, false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (1):
			{
				r7 = 1
				r8 = r11
				break
			}
			case (0):
			{}
			ACCU = r11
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
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	return undefined
}
function func_unknown_295707()
{
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
	r4 = _CreateJSGeneratorObject(<closure>, r5)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r4
	}
	case (1):
	{
		return r4
	}
	case (0):
	{}
	r7 = Scope[1][475]
	r8 = Scope[1][485]
	r6 = this
	r5 = Scope[1][13](r6, Scope[1][475], Scope[1][485])
	r4 = r5[<invalid-map:6c6c6163]
	r6 = r4(this)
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
			r11 = Scope[1][10](this, Scope[1][462])
			if (!!(r11[r1] === undefined)) continue
			r13 = this
			r12 = Scope[1][13](r13, Scope[1][475], Scope[1][490])
			r11 = r12[<invalid-map:6c6c6163]
			r14 = Scope[1][10](this, Scope[1][462])
			r14 = r14[r3]
			if (!!(r11(this, r14))) continue
			r11 = Scope[1][10](this, Scope[1][462])
			r11 = r11[r3]
			r11 = _CreateIterResultObject(r11, false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (1):
			{
				r7 = 1
				r8 = r11
				break
			}
			case (0):
			{}
			ACCU = r11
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
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	return undefined
}
function func_unknown_295568()
{
	r6 = this
	r0 = _CreateJSGeneratorObject(<closure>, r6)
	r5 = _CreateJSGeneratorObject(<closure>, r6)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r5
	}
	case (1):
	{
		return r5
	}
	case (0):
	{}
	r8 = Scope[1][475]
	r9 = Scope[1][486]
	r7 = this
	r6 = Scope[1][13](r7, Scope[1][475], Scope[1][486])
	r5 = r6[<invalid-map:6c6c6163]
	r7 = r5(this)
	r6 = GetIterator(r7)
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
			r12 = Scope[1][10](this, Scope[1][461])
			r4 = r12[r1]
			if (!!(r12[r1] === undefined)) continue
			r14 = this
			r13 = Scope[1][13](r14, Scope[1][475], Scope[1][490])
			r12 = r13[<invalid-map:6c6c6163]
			r15 = Scope[1][10](this, Scope[1][462])
			r15 = r15[r3]
			if (!!(r12(this, r15))) continue
			r12 = r4
			r12 = _CreateIterResultObject(r12, false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r12
			}
			case (1):
			{
				r8 = 1
				r9 = r12
				break
			}
			case (0):
			{}
			ACCU = r12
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
	switch (r8)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r10
		throw r9
	}
	case (1):
	{
		return r9
	}
	return undefined
}
function func_unknown_295430()
{
	r6 = this
	r0 = _CreateJSGeneratorObject(<closure>, r6)
	r5 = _CreateJSGeneratorObject(<closure>, r6)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r5
	}
	case (1):
	{
		return r5
	}
	case (0):
	{}
	r8 = Scope[1][475]
	r9 = Scope[1][485]
	r7 = this
	r6 = Scope[1][13](r7, Scope[1][475], Scope[1][485])
	r5 = r6[<invalid-map:6c6c6163]
	r7 = r5(this)
	r6 = GetIterator(r7)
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
			r12 = Scope[1][10](this, Scope[1][461])
			r4 = r12[r1]
			if (!!(r12[r1] === undefined)) continue
			r14 = this
			r13 = Scope[1][13](r14, Scope[1][475], Scope[1][490])
			r12 = r13[<invalid-map:6c6c6163]
			r15 = Scope[1][10](this, Scope[1][462])
			r15 = r15[r3]
			if (!!(r12(this, r15))) continue
			r12 = r4
			r12 = _CreateIterResultObject(r12, false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r12
			}
			case (1):
			{
				r8 = 1
				r9 = r12
				break
			}
			case (0):
			{}
			ACCU = r12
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
	switch (r8)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r10
		throw r9
	}
	case (1):
	{
		return r9
	}
	return undefined
}
function func_unknown_295254()
{
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
	r4 = _CreateJSGeneratorObject(<closure>, r5)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r4
	}
	case (1):
	{
		return r4
	}
	case (0):
	{}
	r7 = Scope[1][475]
	r8 = Scope[1][486]
	r6 = this
	r5 = Scope[1][13](r6, Scope[1][475], Scope[1][486])
	r4 = r5[<invalid-map:6c6c6163]
	r6 = r4(this)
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
			r11 = Scope[1][10](this, Scope[1][462])
			if (!!(r11[r1] === undefined)) continue
			r11 = Scope[1][10](this, Scope[1][461])
			if (!!(r11[r3] === undefined)) continue
			r13 = this
			r12 = Scope[1][13](r13, Scope[1][475], Scope[1][490])
			r11 = r12[<invalid-map:6c6c6163]
			r14 = Scope[1][10](this, Scope[1][462])
			r14 = r14[r3]
			if (!!(r11(this, r14))) continue
			r13 = Scope[1][10](this, Scope[1][461])
			[0, 0][0] = r13[r3]
			r13 = Scope[1][10](this, Scope[1][462])
			[0, 0][1] = r13[r3]
			r11 = _CreateIterResultObject([0, 0], false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (1):
			{
				r7 = 1
				r8 = r11
				break
			}
			case (0):
			{}
			ACCU = r11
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
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	return undefined
}
function func_unknown_295074()
{
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
	r4 = _CreateJSGeneratorObject(<closure>, r5)
	switch (_GeneratorGetResumeMode(r0))
	default:
	{
		throw r4
	}
	case (1):
	{
		return r4
	}
	case (0):
	{}
	r7 = Scope[1][475]
	r8 = Scope[1][485]
	r6 = this
	r5 = Scope[1][13](r6, Scope[1][475], Scope[1][485])
	r4 = r5[<invalid-map:6c6c6163]
	r6 = r4(this)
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
			r11 = Scope[1][10](this, Scope[1][462])
			if (!!(r11[r1] === undefined)) continue
			r11 = Scope[1][10](this, Scope[1][461])
			if (!!(r11[r3] === undefined)) continue
			r13 = this
			r12 = Scope[1][13](r13, Scope[1][475], Scope[1][490])
			r11 = r12[<invalid-map:6c6c6163]
			r14 = Scope[1][10](this, Scope[1][462])
			r14 = r14[r3]
			if (!!(r11(this, r14))) continue
			r13 = Scope[1][10](this, Scope[1][461])
			[0, 0][0] = r13[r3]
			r13 = Scope[1][10](this, Scope[1][462])
			[0, 0][1] = r13[r3]
			r11 = _CreateIterResultObject([0, 0], false)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (1):
			{
				r7 = 1
				r8 = r11
				break
			}
			case (0):
			{}
			ACCU = r11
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
	switch (r7)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r9
		throw r8
	}
	case (1):
	{
		return r8
	}
	return undefined
}
function func_unknown_295031(a0)
{
	r1 = Scope[1][10](this, Scope[1][460])
	r0 = r1["has"]
	ACCU = r0(a0)
	if (r0(a0))
	{
		ACCU = inf
	}
	else
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_294995()
{
	return Scope[1][10](this, Scope[1][455])
}
function func_unknown_294958()
{
	return Scope[1][10](this, Scope[1][454])
}
function func_unknown_294926()
{
	return Scope[1][10](this, Scope[1][457])
}
function func_unknown_294891()
{
	return Scope[1][10](this, Scope[1][456])
}
function func_unknown_294855()
{
	return Scope[1][10](this, Scope[1][458])
}
function func_unknown_294826()
{
	return Scope[1][10](this, Scope[1][459])
}
function func_unknown_294787()
{
	return Scope[1][10](this, Scope[1][453])
}
function func_unknown_294755()
{
	return Scope[1][10](this, Scope[1][452])
}
function func_unknown_294222(a0)
{
	r0 = Scope[1]
	Scope[538][2] = a0
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["starts"] = Scope[1][10](Scope[538][2], Scope[1][470])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["ttls"] = Scope[1][10](Scope[538][2], Scope[1][471])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["sizes"] = Scope[1][10](Scope[538][2], Scope[1][469])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["keyMap"] = Scope[1][10](Scope[538][2], Scope[1][460])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["keyList"] = Scope[1][10](Scope[538][2], Scope[1][461])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["valList"] = Scope[1][10](Scope[538][2], Scope[1][462])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["next"] = Scope[1][10](Scope[538][2], Scope[1][463])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["prev"] = Scope[1][10](Scope[538][2], Scope[1][464])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["free"] = Scope[1][10](Scope[538][2], Scope[1][467])
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["isBackgroundFetch"] = func_unknown_294433
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["backgroundFetch"] = func_unknown_294491
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["moveToTail"] = func_unknown_294558
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["indexes"] = func_unknown_294608
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["rindexes"] = func_unknown_294659
	{"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}["isStale"] = func_unknown_294709
	r3 = <undefined
	ACCU = DefineAccessorPropertyUnchecked({"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}, r3, func_unknown_294356, null, 0)
	r3 = "tail"
	ACCU = DefineAccessorPropertyUnchecked({"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}, r3, func_unknown_294383, null, 0)
	return {"starts": <uninitialized_value, "ttls": <uninitialized_value, "sizes": <uninitialized_value, "keyMap": <uninitialized_value, "keyList": <uninitialized_value, "valList": <uninitialized_value, "next": <uninitialized_value, "prev": <uninitialized_value, <undefined: <uninitialized_value, "tail": <uninitialized_value, "free": <uninitialized_value, "isBackgroundFetch": <uninitialized_value, "backgroundFetch": <uninitialized_value, "moveToTail": <uninitialized_value, "indexes": <uninitialized_value, "rindexes": <uninitialized_value, "isStale": <uninitialized_value}
}
function func_unknown_294383()
{
	return Scope[1][10](Scope[538][2], Scope[1][466])
}
function func_unknown_294356()
{
	return Scope[1][10](Scope[538][2], Scope[1][465])
}
function func_unknown_294709(a0)
{
	r2 = Scope[1][10](Scope[538][2], Scope[1][480])
	r1 = r2[<invalid-map:6c6c6163]
	return r1(Scope[538][2], a0)
}
function func_unknown_294659(a0)
{
	r2 = Scope[1][13](Scope[538][2], Scope[1][475], Scope[1][486])
	r1 = r2[<invalid-map:6c6c6163]
	return r1(Scope[538][2], a0)
}
function func_unknown_294608(a0)
{
	r2 = Scope[1][13](Scope[538][2], Scope[1][475], Scope[1][485])
	r1 = r2[<invalid-map:6c6c6163]
	return r1(Scope[538][2], a0)
}
function func_unknown_294558(a0)
{
	r2 = Scope[1][13](Scope[538][2], Scope[1][475], Scope[1][492])
	r1 = r2[<invalid-map:6c6c6163]
	return r1(Scope[538][2], a0)
}
function func_unknown_294491(a0, a1, a2, a3)
{
	r2 = Scope[1][13](Scope[538][2], Scope[1][475], Scope[1][489])
	r1 = r2[<invalid-map:6c6c6163]
	r4 = a0
	r5 = a1
	r6 = a2
	r7 = a3
	return r1(Scope[538][2], r4, r5, r6, r7)
}
function func_unknown_294433(a0)
{
	r2 = Scope[1][13](Scope[538][2], Scope[1][475], Scope[1][490])
	r1 = r2[<invalid-map:6c6c6163]
	return r1(Scope[538][2], a0)
}
function func_unknown_290672(a0)
{
	ACCU = Scope[1][11](this, Scope[1][475])
	ACCU = Scope[1][11](this, Scope[1][452])
	ACCU = Scope[1][11](this, Scope[1][453])
	ACCU = Scope[1][11](this, Scope[1][454])
	ACCU = Scope[1][11](this, Scope[1][455])
	ACCU = Scope[1][11](this, Scope[1][456])
	ACCU = Scope[1][11](this, Scope[1][457])
	r25 = "ttl"
	ACCU = Scope[1][7](this, r25)
	r25 = "ttlResolution"
	ACCU = Scope[1][7](this, r25)
	r25 = "ttlAutopurge"
	ACCU = Scope[1][7](this, r25)
	r25 = "updateAgeOnGet"
	ACCU = Scope[1][7](this, r25)
	r25 = "updateAgeOnHas"
	ACCU = Scope[1][7](this, r25)
	r25 = "allowStale"
	ACCU = Scope[1][7](this, r25)
	r25 = "noDisposeOnSet"
	ACCU = Scope[1][7](this, r25)
	r25 = "noUpdateTTL"
	ACCU = Scope[1][7](this, r25)
	r25 = "maxEntrySize"
	ACCU = Scope[1][7](this, r25)
	r25 = "sizeCalculation"
	ACCU = Scope[1][7](this, r25)
	r25 = "noDeleteOnFetchRejection"
	ACCU = Scope[1][7](this, r25)
	r25 = "noDeleteOnStaleGet"
	ACCU = Scope[1][7](this, r25)
	r25 = "allowStaleOnFetchAbort"
	ACCU = Scope[1][7](this, r25)
	r25 = "allowStaleOnFetchRejection"
	ACCU = Scope[1][7](this, r25)
	r25 = "ignoreFetchAbort"
	ACCU = Scope[1][7](this, r25)
	ACCU = Scope[1][11](this, Scope[1][458])
	ACCU = Scope[1][11](this, Scope[1][459])
	ACCU = Scope[1][11](this, Scope[1][460])
	ACCU = Scope[1][11](this, Scope[1][461])
	ACCU = Scope[1][11](this, Scope[1][462])
	ACCU = Scope[1][11](this, Scope[1][463])
	ACCU = Scope[1][11](this, Scope[1][464])
	ACCU = Scope[1][11](this, Scope[1][465])
	ACCU = Scope[1][11](this, Scope[1][466])
	ACCU = Scope[1][11](this, Scope[1][467])
	ACCU = Scope[1][11](this, Scope[1][468])
	ACCU = Scope[1][11](this, Scope[1][469])
	ACCU = Scope[1][11](this, Scope[1][470])
	ACCU = Scope[1][11](this, Scope[1][471])
	ACCU = Scope[1][11](this, Scope[1][472])
	ACCU = Scope[1][11](this, Scope[1][473])
	ACCU = Scope[1][11](this, Scope[1][474])
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][477], func_unknown_291379)
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][478], func_unknown_291398)
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][479], func_unknown_291417)
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][480], func_unknown_291436)
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][482], func_unknown_291455)
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][483], func_unknown_291473)
	r24 = this
	ACCU = Scope[1][11](r24, Scope[1][484], func_unknown_291497)
	r26 = "LRUCache"
	r24 = this
	ACCU = Scope[1][7](r24, Scope[1][451], r26)
	ACCU = a0[<invalid-map:78616d]
	r23 = a0
	if (a0[<invalid-map:78616d] == undefined)
	{
		ACCU = 0
	}
	r0 = ACCU
	r1 = r23["ttl"]
	ACCU = r23["ttlResolution"]
	if (r23["ttlResolution"] == undefined)
	{
		ACCU = 1
	}
	r2 = ACCU
	r3 = r23["ttlAutopurge"]
	r4 = r23["updateAgeOnGet"]
	r5 = r23["updateAgeOnHas"]
	r6 = r23["allowStale"]
	r7 = r23[<invalid-map:70736964]
	r8 = r23["disposeAfter"]
	r9 = r23["noDisposeOnSet"]
	r10 = r23["noUpdateTTL"]
	ACCU = r23["maxSize"]
	if (r23["maxSize"] == undefined)
	{
		ACCU = 0
	}
	r11 = ACCU
	ACCU = r23["maxEntrySize"]
	if (r23["maxEntrySize"] == undefined)
	{
		ACCU = 0
	}
	r12 = ACCU
	r13 = r23["sizeCalculation"]
	r14 = r23["fetchMethod"]
	r15 = r23["memoMethod"]
	r16 = r23["noDeleteOnFetchRejection"]
	r17 = r23["noDeleteOnStaleGet"]
	r18 = r23["allowStaleOnFetchRejection"]
	r19 = r23["allowStaleOnFetchAbort"]
	r20 = r23["ignoreFetchAbort"]
	if (!r0 === 0)
	{
		if (!Scope[1][445](r0))
		{
			r24 = "max option must be a nonnegative integer"
			ACCU = TypeError
			throw new TypeError(r24)
		}
	}
	ACCU = r0
	if (r0)
	{
		ACCU = Scope[1][446](r0)
	}
	else
	{
		ACCU = Array
	}
	r21 = ACCU
	if (!ACCU)
	{
		r24 = "invalid max value:"
		r24 = (r24 + r0)
		ACCU = Error
		throw new Error(r24)
	}
	r24 = this
	r26 = r0
	ACCU = Scope[1][12](r24, Scope[1][452], r26)
	r24 = this
	r26 = r11
	ACCU = Scope[1][12](r24, Scope[1][453], r26)
	ACCU = r12
	r23 = this
	if (!r12)
	{
		ACCU = Scope[1][10](this, Scope[1][453])
	}
	r23["maxEntrySize"] = ACCU
	this["sizeCalculation"] = r13
	if (this["sizeCalculation"])
	{
		if (!Scope[1][10](this, Scope[1][453]))
		{
			if (!this["maxEntrySize"])
			{
				r24 = "cannot set sizeCalculation without setting maxSize or maxEntrySize"
				ACCU = TypeError
				throw new TypeError(r24)
			}
		}
		if (!typeof(this["sizeCalculation"]) == "function")
		{
			r24 = "sizeCalculation set to non-function"
			ACCU = TypeError
			throw new TypeError(r24)
		}
	}
	if (!r15 == undefined)
	{
		if (!typeof(r15) == "function")
		{
			r24 = "memoMethod must be a function if defined"
			ACCU = TypeError
			throw new TypeError(r24)
		}
	}
	r24 = this
	r26 = r15
	ACCU = Scope[1][12](r24, Scope[1][457], r26)
	if (!r14 == undefined)
	{
		if (!typeof(r14) == "function")
		{
			r24 = "fetchMethod must be a function if specified"
			ACCU = TypeError
			throw new TypeError(r24)
		}
	}
	r24 = this
	r26 = r14
	ACCU = Scope[1][12](r24, Scope[1][456], r26)
	//ToBoolean
	r26 = r14
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][473], r26)
	r26 = new Map(r0)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][460], r26)
	ACCU = Array
	r27 = new Array(r0)
	r26 = r27[<invalid-map:6c6c6966]
	r28 = undefined
	r26 = r26(r28)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][461], r26)
	ACCU = Array
	r27 = new Array(r0)
	r26 = r27[<invalid-map:6c6c6966]
	r28 = undefined
	r26 = r26(r28)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][462], r26)
	ACCU = r21
	r26 = new r21(r0)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][463], r26)
	ACCU = r21
	r26 = new r21(r0)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][464], r26)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][465], 0)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][466], 0)
	r26 = Scope[1][450][<invalid-map:61657263](r0)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][467], r26)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][458], 0)
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][459], 0)
	if (typeof(r7) == "function")
	{
		r24 = this
		r26 = r7
		ACCU = Scope[1][12](r24, Scope[1][454], r26)
	}
	if (typeof(r8) == "function")
	{
		r24 = this
		r26 = r8
		ACCU = Scope[1][12](r24, Scope[1][455], r26)
		r26 = []
		r24 = this
		ACCU = Scope[1][12](r24, Scope[1][468], r26)
	}
	else
	{
		r26 = undefined
		r24 = this
		ACCU = Scope[1][12](r24, Scope[1][455], r26)
		r26 = undefined
		r24 = this
		ACCU = Scope[1][12](r24, Scope[1][468], r26)
	}
	//ToBoolean
	r26 = Scope[1][10](this, Scope[1][454])
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][472], r26)
	//ToBoolean
	r26 = Scope[1][10](this, Scope[1][455])
	r24 = this
	ACCU = Scope[1][12](r24, Scope[1][474], r26)
	//ToBoolean
	this["noDisposeOnSet"] = r9
	//ToBoolean
	this["noUpdateTTL"] = r10
	//ToBoolean
	this["noDeleteOnFetchRejection"] = r16
	//ToBoolean
	this["allowStaleOnFetchRejection"] = r18
	//ToBoolean
	this["allowStaleOnFetchAbort"] = r19
	//ToBoolean
	this["ignoreFetchAbort"] = r20
	r23 = this["maxEntrySize"]
	if (!r23 === 0)
	{
		r23 = Scope[1][10](this, Scope[1][453])
		if (!r23 === 0)
		{
			r24 = Scope[1][10](this, Scope[1][453])
			if (!Scope[1][445](r24))
			{
				r24 = "maxSize must be a positive integer if specified"
				ACCU = TypeError
				throw new TypeError(r24)
			}
		}
		r24 = this["maxEntrySize"]
		if (!Scope[1][445](r24))
		{
			r24 = "maxEntrySize must be a positive integer if specified"
			ACCU = TypeError
			throw new TypeError(r24)
		}
		r25 = this
		r24 = Scope[1][13](r25, Scope[1][475], Scope[1][481])
		r23 = r24[<invalid-map:6c6c6163]
		ACCU = r23(this)
	}
	//ToBoolean
	this["allowStale"] = r6
	//ToBoolean
	this["noDeleteOnStaleGet"] = r17
	//ToBoolean
	this["updateAgeOnGet"] = r4
	//ToBoolean
	this["updateAgeOnHas"] = r5
	r23 = this
	if (Scope[1][445](r2))
	ACCU = r2 === 0
		|| (r2 === 0)
	{
		ACCU = r2
	}
	else
	{
		ACCU = 1
	}
	r23["ttlResolution"] = ACCU
	//ToBoolean
	this["ttlAutopurge"] = r3
	ACCU = r1
	r23 = this
	if (!r1)
	{
		ACCU = 0
	}
	r23["ttl"] = ACCU
	if (this["ttl"])
	{
		r24 = this["ttl"]
		if (!Scope[1][445](r24))
		{
			r24 = "ttl must be a positive integer if specified"
			ACCU = TypeError
			throw new TypeError(r24)
		}
		r25 = this
		r24 = Scope[1][13](r25, Scope[1][475], Scope[1][476])
		r23 = r24[<invalid-map:6c6c6163]
		ACCU = r23(this)
	}
	r23 = Scope[1][10](this, Scope[1][452])
	if (r23 === 0)
	{
		r23 = this["ttl"]
		if (r23 === 0)
		{
			r23 = Scope[1][10](this, Scope[1][453])
			if (r23 === 0)
			{
				r24 = "At least one of max, maxSize, or ttl is required"
				ACCU = TypeError
				throw new TypeError(r24)
			}
		}
	}
	if (!this["ttlAutopurge"])
	{
		if (!Scope[1][10](this, Scope[1][452]))
		{
			if (!Scope[1][10](this, Scope[1][453]))
			{
				r22 = "LRU_CACHE_UNBOUNDED"
				if (Scope[1][444](r22))
				{
					ACCU = Scope[1][439]["add"](r22)
					r24 = "TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption."
					r25 = "UnboundedCacheWarning"
					r26 = r22
					ACCU = Scope[1][441](r24, r25, r26, Scope[1][495])
				}
			}
		}
	}
	return undefined
}
