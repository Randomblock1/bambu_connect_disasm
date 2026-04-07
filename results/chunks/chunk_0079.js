function func_unknown_308043(a0, a1)
{
	r4 = false
	r11 = Scope[1][10](this, Scope[1][458])
	if (!r11 === 0)
	{
		r12 = Scope[1][10](this, Scope[1][460])
		r11 = r12["get"]
		r7 = r11(a0)
		if (!r11(a0) == undefined)
		{
			r4 = true
			r11 = Scope[1][10](this, Scope[1][458])
			if (r11 === 1)
			{
				r13 = this
				r12 = Scope[1][13](r13, Scope[1][475], Scope[1][494])
				r11 = r12[<invalid-map:6c6c6163]
				ACCU = r11(this, a1)
			}
			else
			{
				r12 = Scope[1][10](this, Scope[1][482])
				r11 = r12[<invalid-map:6c6c6163]
				ACCU = r11(this, r7)
				r11 = Scope[1][10](this, Scope[1][462])
				r8 = r11[r7]
				r13 = this
				r12 = Scope[1][13](r13, Scope[1][475], Scope[1][490])
				r11 = r12[<invalid-map:6c6c6163]
				if (r11(this, r8))
				{
					r12 = r8["__abortController"]
					r11 = r12["abort"]
					r14 = "deleted"
					ACCU = Error
					r13 = new Error(r14)
					ACCU = r11(r13)
				}
				else
				{
					ACCU = Scope[1][10](this, Scope[1][472])
					if (!Scope[1][10](this, Scope[1][472]))
					{
						ACCU = Scope[1][10](this, Scope[1][474])
					}
					if (ACCU)
					{
						if (Scope[1][10](this, Scope[1][472]))
						{
							r0 = Scope[1][10](this, Scope[1][454])
							if (!Scope[1][10](this, Scope[1][454]) == null)
							{
								r11 = r0[<invalid-map:6c6c6163]
								r12 = r0
								r13 = this
								r14 = r8
								r15 = a0
								r16 = a1
								ACCU = r11(r13, r14, r15, r16)
							}
						}
						if (Scope[1][10](this, Scope[1][474]))
						{
							r1 = Scope[1][10](this, Scope[1][468])
							if (!Scope[1][10](this, Scope[1][468]) == null)
							{
								r11 = r1[<invalid-map:68737570]
								[0, 0, 0][0] = r8
								[0, 0, 0][1] = a0
								[0, 0, 0][2] = a1
								ACCU = r11([0, 0, 0])
							}
						}
					}
				}
				r12 = Scope[1][10](this, Scope[1][460])
				r11 = r12[<invalid-map:656c6564]
				ACCU = r11(a0)
				r11 = Scope[1][10](this, Scope[1][461])
				r11[r7] = undefined
				r11 = Scope[1][10](this, Scope[1][462])
				r11[r7] = undefined
				if (r7 === Scope[1][10](this, Scope[1][466]))
				{
					r14 = Scope[1][10](this, Scope[1][464])
					r14 = r14[r7]
					r12 = this
					ACCU = Scope[1][12](r12, Scope[1][466], r14)
				}
				else
				{
					if (r7 === Scope[1][10](this, Scope[1][465]))
					{
						r14 = Scope[1][10](this, Scope[1][463])
						r14 = r14[r7]
						r12 = this
						ACCU = Scope[1][12](r12, Scope[1][465], r14)
					}
					else
					{
						r11 = Scope[1][10](this, Scope[1][464])
						r9 = r11[r7]
						r11 = Scope[1][10](this, Scope[1][463])
						r13 = Scope[1][10](this, Scope[1][463])
						r11[r9] = r13[r7]
						r11 = Scope[1][10](this, Scope[1][463])
						r10 = r11[r7]
						r11 = Scope[1][10](this, Scope[1][464])
						r13 = Scope[1][10](this, Scope[1][464])
						r11[r10] = r13[r7]
					}
				}
				r11 = Scope[1][14](this, Scope[1][458])
				r11["_"]--
				r11["_"] = r11["_"]
				r12 = Scope[1][10](this, Scope[1][467])
				r11 = r12[<invalid-map:68737570]
				ACCU = r11(r7)
			}
		}
	}
	if (Scope[1][10](this, Scope[1][474]))
	{
		r2 = Scope[1][10](this, Scope[1][468])
		if (!Scope[1][10](this, Scope[1][468]) == null)
		{
			if (r2["length"])
			{
				r5 = Scope[1][10](this, Scope[1][468])
				r6 = undefined
				while (true)
				{
					ACCU = r5 == null
					if (r5 == null)
					{
						ACCU = undefined
					}
					else
					{
						r11 = r5[<invalid-map:66696873]
						ACCU = r11()
					}
					r6 = ACCU
					if (!ACCU) break
					r3 = Scope[1][10](this, Scope[1][455])
					if (Scope[1][10](this, Scope[1][455]) == null) continue
					r11 = r3[<invalid-map:6c6c6163]
					r12 = r3
					r13 = this
					r14 = r6
					ACCU = r11.call(r12, r13, ...r14)
				}
			}
		}
	}
	return r4
}
function func_unknown_307861(a0)
{
	if (!(a0 === Scope[1][10](this, Scope[1][466])))
	{
		if (a0 === Scope[1][10](this, Scope[1][465]))
		{
			r3 = Scope[1][10](this, Scope[1][463])
			r3 = r3[a0]
			r1 = this
			ACCU = Scope[1][12](r1, Scope[1][465], r3)
		}
		else
		{
			r2 = this
			r1 = Scope[1][13](r2, Scope[1][475], Scope[1][491])
			r0 = r1[<invalid-map:6c6c6163]
			r3 = Scope[1][10](this, Scope[1][464])
			r3 = r3[a0]
			r4 = Scope[1][10](this, Scope[1][463])
			r4 = r4[a0]
			r2 = this
			ACCU = r0(r2, r3, r4)
		}
		r2 = this
		r1 = Scope[1][13](r2, Scope[1][475], Scope[1][491])
		r0 = r1[<invalid-map:6c6c6163]
		r3 = Scope[1][10](this, Scope[1][466])
		r2 = this
		r4 = a0
		ACCU = r0(r2, r3, r4)
		r1 = this
		r3 = a0
		ACCU = Scope[1][12](r1, Scope[1][466], r3)
	}
	return undefined
}
function func_unknown_307811(a0, a1)
{
	r0 = Scope[1][10](this, Scope[1][464])
	r0[a1] = a0
	r0 = Scope[1][10](this, Scope[1][463])
	r0[a0] = a1
	return undefined
}
function func_unknown_307652(a0)
{
	if (!Scope[1][10](this, Scope[1][473]))
	{
		return false
	}
	r0 = a0
	ACCU = r0
	//ToBoolean
	if (r0)
	{
		ACCU = r0 instanceof Promise
		if (r0 instanceof Promise)
		{
			r1 = r0[<invalid-map:4f736168]
			r3 = "__staleWhileFetching"
			if (r1(r3))
			{
				r1 = r0["__abortController"]
				ACCU = r1 instanceof Scope[1][442]
			}
		}
	}
	return ACCU
}
function func_unknown_305929(a0, a1, a2, a3)
{
	r3 = Scope[1]
	Scope[533][2] = this
	Scope[533][5] = a0
	Scope[533][4] = a1
	Scope[533][3] = a2
	Scope[533][6] = null
	Scope[533][7] = null
	Scope[533][8] = null
	Scope[533][9] = null
	Scope[533][10] = null
	Scope[533][11] = null
	Scope[533][12] = null
	ACCU = Scope[533][4]
	if (Scope[533][4] == undefined)
	{
		ACCU = undefined
	}
	else
	{
		r4 = Scope[1][10](Scope[533][2], Scope[1][462])
		ACCU = r4[Scope[533][4]]
	}
	Scope[533][6] = ACCU
	r5 = Scope[1][13](Scope[533][2], Scope[1][475], Scope[1][490])
	r4 = r5[<invalid-map:6c6c6163]
	if (r4(Scope[533][2], Scope[533][6]))
	{
		return Scope[533][6]
	}
	Scope[533][7] = new Scope[1][442](r0)
	Scope[533][8] = Scope[533][3]["signal"]
	if (!Scope[533][8] == null)
	{
		r6 = "abort"
		{"signal": <uninitialized_value}["signal"] = Scope[533][7]["signal"]
		ACCU = Scope[533][8][<undefined](r6, func_unknown_306083, {"signal": <uninitialized_value})
	}
	{"signal": <uninitialized_value, "options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["signal"] = Scope[533][7]["signal"]
	{"signal": <uninitialized_value, "options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["options"] = Scope[533][3]
	{"signal": <uninitialized_value, "options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = a3
	Scope[533][9] = {"signal": <uninitialized_value, "options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}
	Scope[533][10] = func_unknown_306172
	Scope[533][11] = func_unknown_306708
	if (Scope[533][3][<invalid-map:74617473])
	{
		Scope[533][3][<invalid-map:74617473]["fetchDispatched"] = true
		ACCU = true
	}
	ACCU = Promise
	r5 = new Promise(func_unknown_307110)
	r4 = r5["then"]
	Scope[533][12] = r4(Scope[533][10], func_unknown_306636)
	{"__abortController": <uninitialized_value, "__staleWhileFetching": <uninitialized_value, "__returned": <uninitialized_value}["__abortController"] = Scope[533][7]
	{"__abortController": <uninitialized_value, "__staleWhileFetching": <uninitialized_value, "__returned": <uninitialized_value}["__staleWhileFetching"] = Scope[533][6]
	{"__abortController": <uninitialized_value, "__staleWhileFetching": <uninitialized_value, "__returned": <uninitialized_value}["__returned"] = undefined
	r2 = Object[<invalid-map:69737361](Scope[533][12], {"__abortController": <uninitialized_value, "__staleWhileFetching": <uninitialized_value, "__returned": <uninitialized_value})
	if (Scope[533][4] == undefined)
	{
		r8 = { ...Scope[533][9]["options"] }
		r8[<invalid-map:74617473] = undefined
		r7 = r2
		ACCU = Scope[533][2]["set"](Scope[533][5], r7, r8)
		r5 = Scope[1][10](Scope[533][2], Scope[1][460])
		r4 = r5["get"]
		Scope[533][4] = r4(Scope[533][5])
	}
	else
	{
		r4 = Scope[1][10](Scope[533][2], Scope[1][462])
		r4[Scope[533][4]] = r2
		ACCU = r2
	}
	return r2
}
function func_unknown_307110(a0, a1)
{
	r2 = Scope[533]
	Scope[534][2] = a0
	r0 = Scope[1][10](Scope[533][2], Scope[1][456])
	ACCU = Scope[1][10](Scope[533][2], Scope[1][456]) == null
	if (Scope[1][10](Scope[533][2], Scope[1][456]) == null)
	{
		ACCU = undefined
	}
	else
	{
		r3 = r0[<invalid-map:6c6c6163]
		r4 = r0
		ACCU = r3(Scope[533][2], Scope[533][5], Scope[533][6], Scope[533][9])
	}
	r1 = ACCU
	if (ACCU)
	{
		if (r1 instanceof Promise)
		{
			r3 = r1["then"]
			ACCU = r3(func_unknown_307211, a1)
		}
	}
	r5 = "abort"
	ACCU = Scope[533][7]["signal"][<undefined](r5, func_unknown_307274)
	return undefined
}
function func_unknown_307274()
{
	ACCU = !(Scope[533][3]["ignoreFetchAbort"])
	if (!!(Scope[533][3]["ignoreFetchAbort"]))
	{
		ACCU = Scope[533][3]["allowStaleOnFetchAbort"]
	}
	if (ACCU)
	{
		r1 = undefined
		ACCU = Scope[534][2](r1)
		if (Scope[533][3]["allowStaleOnFetchAbort"])
		{
			Scope[534][2] = func_unknown_307368
		}
	}
	return undefined
}
function func_unknown_307368(a0)
{
	return Scope[533][10](a0, true)
}
function func_unknown_307211(a0)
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
	r1 = ACCU
	return Scope[534][2](r1)
}
function func_unknown_306708(a0)
{
	ACCU = Scope[533][7]["signal"]["aborted"]
	r0 = Scope[533][7]["signal"]["aborted"]
	if (Scope[533][7]["signal"]["aborted"])
	{
		ACCU = Scope[533][3]["allowStaleOnFetchAbort"]
	}
	r1 = ACCU
	if (!ACCU)
	{
		ACCU = Scope[533][3]["allowStaleOnFetchRejection"]
	}
	r2 = ACCU
	if (!ACCU)
	{
		ACCU = Scope[533][3]["noDeleteOnFetchRejection"]
	}
	r3 = ACCU
	r5 = Scope[1][10](Scope[533][2], Scope[1][462])
	r5 = r5[Scope[533][4]]
	if (r5 === Scope[533][12])
	{
		if (!r3)
			|| (Scope[533][12]["__staleWhileFetching"] == undefined)
		{
			r6 = Scope[1][13](Scope[533][2], Scope[1][475], Scope[1][493])
			r5 = r6[<invalid-map:6c6c6163]
			r9 = <undefined
			ACCU = r5(Scope[533][2], Scope[533][5], r9)
		}
		else
		{
			if (!r1)
			{
				r5 = Scope[1][10](Scope[533][2], Scope[1][462])
				r5[Scope[533][4]] = Scope[533][12]["__staleWhileFetching"]
				ACCU = Scope[533][12]["__staleWhileFetching"]
			}
		}
	}
	if (r2)
	{
		if (Scope[533][3][<invalid-map:74617473])
		{
			if (!(Scope[533][12]["__staleWhileFetching"] === undefined))
			{
				Scope[533][3][<invalid-map:74617473]["returnedStale"] = true
				ACCU = true
			}
		}
		return Scope[533][12]["__staleWhileFetching"]
	}
	if (Scope[533][12]["__returned"] === Scope[533][12])
	{
		throw a0
	}
	return undefined
}
function func_unknown_306636(a0)
{
	if (Scope[533][3][<invalid-map:74617473])
	{
		Scope[533][3][<invalid-map:74617473]["fetchRejected"] = true
		Scope[533][3][<invalid-map:74617473]["fetchError"] = a0
		ACCU = a0
	}
	return Scope[533][11](a0)
}
function func_unknown_306172(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = Scope[533][3]["ignoreFetchAbort"]
	if (Scope[533][3]["ignoreFetchAbort"])
	{
		ACCU = !(r0 === undefined)
	}
	r3 = ACCU
	if (Scope[533][3][<invalid-map:74617473])
	{
		if (Scope[533][7]["signal"]["aborted"])
			&& (!r1)
		{
			Scope[533][3][<invalid-map:74617473]["fetchAborted"] = true
			Scope[533][3][<invalid-map:74617473]["fetchError"] = Scope[533][7]["signal"][<invalid-map:73616572]
			if (r3)
			{
				Scope[533][3][<invalid-map:74617473]["fetchAbortIgnored"] = true
				ACCU = true
			}
		}
		else
		{
			Scope[533][3][<invalid-map:74617473]["fetchResolved"] = true
			ACCU = true
		}
	}
	if (Scope[533][7]["signal"]["aborted"])
	{
		if (!r3)
		{
			if (!r1)
			{
				return Scope[533][11](Scope[533][7]["signal"][<invalid-map:73616572])
			}
		}
	}
	r5 = Scope[1][10](Scope[533][2], Scope[1][462])
	r5 = r5[Scope[533][4]]
	if (r5 === Scope[533][12])
	{
		if (r0 == undefined)
		{
			if (Scope[533][12]["__staleWhileFetching"])
			{
				r5 = Scope[1][10](Scope[533][2], Scope[1][462])
				r5[Scope[533][4]] = Scope[533][12]["__staleWhileFetching"]
				ACCU = Scope[533][12]["__staleWhileFetching"]
			}
			else
			{
				r6 = Scope[1][13](Scope[533][2], Scope[1][475], Scope[1][493])
				r5 = r6[<invalid-map:6c6c6163]
				r9 = <undefined
				ACCU = r5(Scope[533][2], Scope[533][5], r9)
			}
		}
		else
		{
			if (Scope[533][3][<invalid-map:74617473])
			{
				Scope[533][3][<invalid-map:74617473]["fetchUpdated"] = true
				ACCU = true
			}
			r8 = r0
			ACCU = Scope[533][2]["set"](Scope[533][5], r8, Scope[533][9]["options"])
		}
	}
	return r0
}
function func_unknown_306083()
{
	return Scope[533][7]["abort"](Scope[533][8][<invalid-map:73616572])
}
function func_unknown_305394(a0)
{
	r2 = Scope[1][10](this, Scope[1][465])
	r5 = Scope[1][10](this, Scope[1][461])
	r3 = r5[r2]
	r5 = Scope[1][10](this, Scope[1][462])
	r4 = r5[r2]
	if (Scope[1][10](this, Scope[1][473]))
	r7 = this
	r6 = Scope[1][13](r7, Scope[1][475], Scope[1][490])
	r5 = r6[<invalid-map:6c6c6163]
		&& (r5(this, r4))
	{
		r6 = r4["__abortController"]
		r5 = r6["abort"]
		r8 = "evicted"
		ACCU = Error
		r7 = new Error(r8)
		ACCU = r5(r7)
	}
	else
	{
		ACCU = Scope[1][10](this, Scope[1][472])
		if (!Scope[1][10](this, Scope[1][472]))
		{
			ACCU = Scope[1][10](this, Scope[1][474])
		}
		if (ACCU)
		{
			if (Scope[1][10](this, Scope[1][472]))
			{
				r0 = Scope[1][10](this, Scope[1][454])
				if (!Scope[1][10](this, Scope[1][454]) == null)
				{
					r5 = r0[<invalid-map:6c6c6163]
					r10 = "evict"
					r6 = r0
					r7 = this
					r8 = r4
					r9 = r3
					ACCU = r5(r7, r8, r9, r10)
				}
			}
			if (Scope[1][10](this, Scope[1][474]))
			{
				r1 = Scope[1][10](this, Scope[1][468])
				if (!Scope[1][10](this, Scope[1][468]) == null)
				{
					r5 = r1[<invalid-map:68737570]
					[0, 0, "evict"][0] = r4
					[0, 0, "evict"][1] = r3
					ACCU = r5([0, 0, "evict"])
				}
			}
		}
	}
	r6 = Scope[1][10](this, Scope[1][482])
	r5 = r6[<invalid-map:6c6c6163]
	ACCU = r5(this, r2)
	if (a0)
	{
		r5 = Scope[1][10](this, Scope[1][461])
		r5[r2] = undefined
		r5 = Scope[1][10](this, Scope[1][462])
		r5[r2] = undefined
		r6 = Scope[1][10](this, Scope[1][467])
		r5 = r6[<invalid-map:68737570]
		ACCU = r5(r2)
	}
	r5 = Scope[1][10](this, Scope[1][458])
	if (r5 === 1)
	{
		r9 = this
		r8 = Scope[1][12](r9, Scope[1][466], 0)
		r6 = this
		ACCU = Scope[1][12](r6, Scope[1][465], r8)
		r5 = Scope[1][10](this, Scope[1][467])
		r5["length"] = 0
		ACCU = 0
	}
	else
	{
		r8 = Scope[1][10](this, Scope[1][463])
		r8 = r8[r2]
		r6 = this
		ACCU = Scope[1][12](r6, Scope[1][465], r8)
	}
	r6 = Scope[1][10](this, Scope[1][460])
	r5 = r6[<invalid-map:656c6564]
	ACCU = r5(r3)
	r5 = Scope[1][14](this, Scope[1][458])
	r5["_"]--
	r5["_"] = r5["_"]
	return r2
}
function func_unknown_305325(a0)
{
	ACCU = !(a0 === undefined)
	if (!(a0 === undefined))
	{
		r1 = Scope[1][10](this, Scope[1][460])
		r0 = r1["get"]
		r2 = Scope[1][10](this, Scope[1][461])
		r2 = r2[a0]
		r0 = r0(r2)
		ACCU = r0 === a0
	}
	return ACCU
}
function* func_unknown_305134(a0)
{
	r4 = this
	r1 = _CreateJSGeneratorObject(<closure>, r4)
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r3 = ACCU
	ACCU = r3["allowStale"]
	if (r3["allowStale"] == undefined)
	{
		ACCU = this["allowStale"]
	}
	r0 = ACCU
	r3 = r1
	switch (_GeneratorGetResumeMode(r1))
	default:
	{
		throw r3
	}
	case (1):
	{
		return r3
	}
	case (0):
	{}
	if (Scope[1][10](this, Scope[1][458]))
	{
		r3 = Scope[1][10]
		r2 = Scope[1][10](this, Scope[1][465])
		while (true)
		{
			r5 = this
			r4 = Scope[1][13](r5, Scope[1][475], Scope[1][487])
			r3 = r4[<invalid-map:6c6c6163]
			if (!r3(this, r2)) break
			ACCU = r0
			if (!r0)
			{
				r4 = Scope[1][10](this, Scope[1][480])
				r3 = r4[<invalid-map:6c6c6163]
				ACCU = !(r3(this, r2))
			}
			if (ACCU)
			{
				r3 = r2
				r3 = _CreateIterResultObject(r3, false)
				switch (_GeneratorGetResumeMode(r1))
				default:
				{
					throw r3
				}
				case (1):
				{
					return r3
				}
				case (0):
				{}
				ACCU = r3
			}
			if (r2 === Scope[1][10](this, Scope[1][466])) break
			r3 = Scope[1][10](this, Scope[1][463])
			r2 = r3[r2]
		}
	}
	return undefined
}
function* func_unknown_304942(a0)
{
	r4 = this
	r1 = _CreateJSGeneratorObject(<closure>, r4)
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r3 = ACCU
	ACCU = r3["allowStale"]
	if (r3["allowStale"] == undefined)
	{
		ACCU = this["allowStale"]
	}
	r0 = ACCU
	r3 = r1
	switch (_GeneratorGetResumeMode(r1))
	default:
	{
		throw r3
	}
	case (1):
	{
		return r3
	}
	case (0):
	{}
	if (Scope[1][10](this, Scope[1][458]))
	{
		r3 = Scope[1][10]
		r2 = Scope[1][10](this, Scope[1][466])
		while (true)
		{
			r5 = this
			r4 = Scope[1][13](r5, Scope[1][475], Scope[1][487])
			r3 = r4[<invalid-map:6c6c6163]
			if (!r3(this, r2)) break
			ACCU = r0
			if (!r0)
			{
				r4 = Scope[1][10](this, Scope[1][480])
				r3 = r4[<invalid-map:6c6c6163]
				ACCU = !(r3(this, r2))
			}
			if (ACCU)
			{
				r3 = r2
				r3 = _CreateIterResultObject(r3, false)
				switch (_GeneratorGetResumeMode(r1))
				default:
				{
					throw r3
				}
				case (1):
				{
					return r3
				}
				case (0):
				{}
				ACCU = r3
			}
			if (r2 === Scope[1][10](this, Scope[1][465])) break
			r3 = Scope[1][10](this, Scope[1][464])
			r2 = r3[r2]
		}
	}
	return undefined
}
function func_unknown_304156()
{
	r0 = Scope[1]
	Scope[535][2] = this
	Scope[535][3] = null
	r2 = Scope[1][10](Scope[535][2], Scope[1][452])
	ACCU = Scope[1][447]
	Scope[535][3] = new Scope[1][447](r2)
	ACCU = Scope[1][12](Scope[535][2], Scope[1][459], 0)
	ACCU = Scope[1][12](Scope[535][2], Scope[1][469], Scope[535][3])
	ACCU = Scope[1][12](Scope[535][2], Scope[1][482], func_unknown_304225)
	ACCU = Scope[1][12](Scope[535][2], Scope[1][484], func_unknown_304277)
	ACCU = Scope[1][12](Scope[535][2], Scope[1][483], func_unknown_304698)
	return undefined
}
function func_unknown_304698(a0, a1, a2)
{
	Scope[535][3][a0] = a1
	if (Scope[1][10](Scope[535][2], Scope[1][453]))
	{
		r1 = Scope[1][10](Scope[535][2], Scope[1][453])
		r0 = (r1 - Scope[535][3][a0])
		while (true)
		{
			r1 = Scope[1][10](Scope[535][2], Scope[1][459])
			if (!r1 > r0) break
			r2 = Scope[1][13](Scope[535][2], Scope[1][475], Scope[1][488])
			r1 = r2[<invalid-map:6c6c6163]
			ACCU = r1(Scope[535][2], true)
		}
	}
	r4 = Scope[1][10](Scope[535][2], Scope[1][459])
	r4 = (r4 + Scope[535][3][a0])
	ACCU = Scope[1][12](Scope[535][2], Scope[1][459], r4)
	if (a2)
	{
		a2["entrySize"] = a1
		r2 = Scope[1][10](Scope[535][2], Scope[1][459])
		a2["totalCalculatedSize"] = Scope[1][10](Scope[535][2], Scope[1][459])
		ACCU = r2
	}
	return undefined
}
function func_unknown_304277(a0, a1, a2, a3)
{
	r1 = Scope[1][13](Scope[535][2], Scope[1][475], Scope[1][490])
	r0 = r1[<invalid-map:6c6c6163]
	if (r0(Scope[535][2], a1))
	{
		return 0
	}
	if (!Scope[1][445](a2))
	{
		if (a3)
		{
			if (!typeof(a3) == "function")
			{
				r1 = "sizeCalculation must be a function"
				ACCU = TypeError
				throw new TypeError(r1)
			}
			a2 = a3(a1, a0)
			if (!Scope[1][445](a2))
			{
				r1 = "sizeCalculation return invalid (expect positive integer)"
				ACCU = TypeError
				throw new TypeError(r1)
			}
		}
		else
		{
			r1 = "invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set."
			ACCU = TypeError
			throw new TypeError(r1)
		}
	}
	return a2
}
function func_unknown_304225(a0)
{
	r3 = Scope[1][10](Scope[535][2], Scope[1][459])
	r3 = (r3 - Scope[535][3][a0])
	ACCU = Scope[1][12](Scope[535][2], Scope[1][459], r3)
	Scope[535][3][a0] = 0
	return undefined
}
function func_unknown_303267()
{
	r0 = Scope[1]
	Scope[536][2] = this
	Scope[536][3] = null
	Scope[536][4] = null
	Scope[536][5] = null
	Scope[536][6] = null
	r2 = Scope[1][10](Scope[536][2], Scope[1][452])
	ACCU = Scope[1][447]
	Scope[536][3] = new Scope[1][447](r2)
	r2 = Scope[1][10](Scope[536][2], Scope[1][452])
	ACCU = Scope[1][447]
	Scope[536][4] = new Scope[1][447](r2)
	ACCU = Scope[1][12](Scope[536][2], Scope[1][471], Scope[536][3])
	ACCU = Scope[1][12](Scope[536][2], Scope[1][470], Scope[536][4])
	ACCU = Scope[1][12](Scope[536][2], Scope[1][479], func_unknown_303357)
	ACCU = Scope[1][12](Scope[536][2], Scope[1][477], func_unknown_303564)
	ACCU = Scope[1][12](Scope[536][2], Scope[1][478], func_unknown_303606)
	Scope[536][5] = 0
	Scope[536][6] = func_unknown_303745
	Scope[536][2]["getRemainingTTL"] = func_unknown_303893
	ACCU = Scope[1][12](Scope[536][2], Scope[1][480], func_unknown_304029)
	return undefined
}
function func_unknown_304029(a0)
{
	ACCU = Scope[536][3][a0]
	//ToBoolean
	if (Scope[536][3][a0])
	{
		ACCU = Scope[536][4][a0]
		//ToBoolean
		if (Scope[536][4][a0])
		{
			ACCU = Scope[536][5]
			if (!Scope[536][5])
			{
				ACCU = Scope[536][6]()
			}
			r2 = ACCU
			r2 = (r2 - Scope[536][4][a0])
			ACCU = r2 > Scope[536][3][a0]
		}
	}
	return ACCU
}
function func_unknown_303893(a0)
{
	r5 = Scope[1][10](Scope[536][2], Scope[1][460])
	r4 = r5["get"]
	r0 = r4(a0)
	if (r4(a0) == undefined)
	{
		return 0
	}
	if (!Scope[536][3][r0])
		|| (!Scope[536][4][r0])
	{
		return inf
	}
	ACCU = Scope[536][5]
	if (!Scope[536][5])
	{
		ACCU = Scope[536][6]()
	}
	r4 = ACCU
	r3 = (r4 - Scope[536][4][r0])
	return (Scope[536][3][r0] - r3)
}
function func_unknown_303745()
{
	r0 = Scope[1][438][<invalid-map:776f6e]()
	if (Scope[536][2]["ttlResolution"] > 0)
	{
		ACCU = Scope[536][5]
		Scope[536][5] = r0
		r1 = <undefined(func_unknown_303815, Scope[536][2]["ttlResolution"])
		if (r1["unref"])
		{
			r2 = r1["unref"]
			ACCU = r2()
		}
	}
	return r0
}
function func_unknown_303815()
{
	ACCU = Scope[536][5]
	Scope[536][5] = 0
	return 0
}
function func_unknown_303606(a0, a1)
{
	if (Scope[536][3][a1])
	{
		if (!Scope[536][3][a1])
			|| (!Scope[536][4][a1])
		{
			return undefined
		}
		a0["ttl"] = Scope[536][3][a1]
		a0["start"] = Scope[536][4][a1]
		ACCU = Scope[536][5]
		r3 = a0
		if (!Scope[536][5])
		{
			ACCU = Scope[536][6]()
		}
		r3[<invalid-map:776f6e] = ACCU
		r3 = a0[<invalid-map:776f6e]
		r2 = (r3 - Scope[536][4][a1])
		a0["remainingTTL"] = (Scope[536][3][a1] - r2)
	}
	return undefined
}
function func_unknown_303564(a0)
{
	ACCU = Scope[536][3][a0] === 0
	r1 = a0
	if (!Scope[536][3][a0] === 0)
	{
		ACCU = Scope[1][438][<invalid-map:776f6e]()
	}
	else
	{
		ACCU = 0
	}
	Scope[536][4][r1] = ACCU
	return undefined
}
function func_unknown_303357(a0, a1, a2)
{
	r3 = Scope[536]
	Scope[537][2] = null
	Scope[537][2] = a0
	r0 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = Scope[1][438][<invalid-map:776f6e]()
	}
	else
	{
		ACCU = a2
	}
	r1 = ACCU
	ACCU = r0 === 0
	if (!r0 === 0)
	{
		ACCU = r1
	}
	else
	{
		ACCU = 0
	}
	Scope[536][4][Scope[537][2]] = ACCU
	Scope[536][3][Scope[537][2]] = r0
	if (!r0 === 0)
	{
		if (Scope[536][2]["ttlAutopurge"])
		{
			r6 = (r0 + 1)
			r2 = <undefined(func_unknown_303446, r6)
			if (r2["unref"])
			{
				r4 = r2["unref"]
				ACCU = r4()
			}
		}
	}
	return undefined
}
function func_unknown_303446()
{
	r1 = Scope[1][10](Scope[536][2], Scope[1][480])
	r0 = r1[<invalid-map:6c6c6163]
	if (r0(Scope[536][2], Scope[537][2]))
	{
		r1 = Scope[1][13](Scope[536][2], Scope[1][475], Scope[1][493])
		r0 = r1[<invalid-map:6c6c6163]
		r3 = Scope[1][10](Scope[536][2], Scope[1][461])
		r3 = r3[Scope[537][2]]
		r4 = "expire"
		ACCU = r0(Scope[536][2], r3, r4)
	}
	return undefined
}
function func_unknown_302849()
{
	r2 = this
	r1 = Scope[1][13](r2, Scope[1][475], Scope[1][494])
	r0 = r1[<invalid-map:6c6c6163]
	r3 = <invalid-map:656c6564
	return r0(this, r3)
}
function func_unknown_302796(a0)
{
	r2 = this
	r1 = Scope[1][13](r2, Scope[1][475], Scope[1][493])
	r0 = r1[<invalid-map:6c6c6163]
	r4 = <invalid-map:656c6564
	r2 = this
	r3 = a0
	return r0(r2, r3, r4)
}
function func_unknown_302182(a0, a1)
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
	ACCU = r1["allowStale"]
	r9 = r1
	if (r1["allowStale"] == undefined)
	{
		ACCU = this["allowStale"]
	}
	r2 = ACCU
	ACCU = r9["updateAgeOnGet"]
	if (r9["updateAgeOnGet"] == undefined)
	{
		ACCU = this["updateAgeOnGet"]
	}
	r3 = ACCU
	ACCU = r9["noDeleteOnStaleGet"]
	if (r9["noDeleteOnStaleGet"] == undefined)
	{
		ACCU = this["noDeleteOnStaleGet"]
	}
	r4 = ACCU
	r5 = r9[<invalid-map:74617473]
	r10 = Scope[1][10](this, Scope[1][460])
	r9 = r10["get"]
	r6 = r9(r0)
	if (!r9(r0) == undefined)
	{
		r9 = Scope[1][10](this, Scope[1][462])
		r7 = r9[r6]
		r11 = this
		r10 = Scope[1][13](r11, Scope[1][475], Scope[1][490])
		r9 = r10[<invalid-map:6c6c6163]
		r8 = r9(this, r7)
		if (r5)
		{
			r10 = Scope[1][10](this, Scope[1][478])
			r9 = r10[<invalid-map:6c6c6163]
			r11 = this
			r12 = r5
			r13 = r6
			ACCU = r9(r11, r12, r13)
		}
		r10 = Scope[1][10](this, Scope[1][480])
		r9 = r10[<invalid-map:6c6c6163]
		ACCU = r9(this, r6)
		if (r9(this, r6))
		{
			if (r5)
			{
				r10 = "stale"
				r5["get"] = "stale"
				ACCU = r10
			}
			ACCU = r8
			if (r8)
			{
				if (r5)
				{
					if (r2)
					{
						if (!(r7["__staleWhileFetching"] === undefined))
						{
							r5["returnedStale"] = true
							ACCU = true
						}
					}
				}
				if (r2)
				{
					ACCU = r7["__staleWhileFetching"]
				}
				else
				{
					ACCU = undefined
				}
			}
			else
			{
				if (!r4)
				{
					r11 = this
					r10 = Scope[1][13](r11, Scope[1][475], Scope[1][493])
					r9 = r10[<invalid-map:6c6c6163]
					r13 = "expire"
					r11 = this
					r12 = r0
					ACCU = r9(r11, r12, r13)
				}
				if (r5)
				{
					if (r2)
					{
						r5["returnedStale"] = true
						ACCU = true
					}
				}
				if (r2)
				{
					ACCU = r7
				}
				else
				{
					ACCU = undefined
				}
			}
		}
		else
		{
			if (r5)
			{
				r10 = "hit"
				r5["get"] = "hit"
				ACCU = r10
			}
			ACCU = r8
			if (r8)
			{
				ACCU = r7["__staleWhileFetching"]
			}
			else
			{
				r11 = this
				r10 = Scope[1][13](r11, Scope[1][475], Scope[1][492])
				r9 = r10[<invalid-map:6c6c6163]
				ACCU = r9(this, r6)
				if (r3)
				{
					r10 = Scope[1][10](this, Scope[1][477])
					r9 = r10[<invalid-map:6c6c6163]
					ACCU = r9(this, r6)
				}
				ACCU = r7
			}
		}
		return ACCU
	}
	if (r5)
	{
		r10 = "miss"
		r5["get"] = "miss"
		ACCU = r10
	}
	return undefined
}
function func_unknown_301944(a0, a1)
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
	r2 = Scope[1][10](this, Scope[1][457])
	if (!Scope[1][10](this, Scope[1][457]))
	{
		r9 = "no memoMethod provided to constructor"
		ACCU = Error
		throw new Error(r9)
	}
	r9 = <invalid-map:746e6f63
	r3 = r1[<invalid-map:746e6f63]
	r10 = "forceRefresh"
	r4 = r1["forceRefresh"]
	r8 = r1
	r5 = _CopyDataPropertiesWithExcludedPropertiesOnStack(r8, r9, r10)
	r8 = this["get"]
	r6 = r8(r0, r5)
	if (!r4)
	{
		if (!r6 == undefined)
		{
			return r6
		}
	}
	{"options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["options"] = r5
	{"options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = r3
	r9 = r0
	r10 = r6
	r7 = r2(r9, r10, {"options": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value})
	r8 = this["set"]
	r9 = this
	r10 = r0
	r11 = r7
	r12 = r5
	ACCU = r8(r10, r11, r12)
	return r7
}
function func_unknown_301832(a0, a1)
{
	r4 = <closure>
	r5 = this
	r2 = ACCU
	r4 = <context>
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
		r5 = this[<undefined]
		r6 = r5(r0, r1)
		r5 = r2
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r2)
		if (!r6 === 0)
		{
			throw r5
		}
		r3 = r5
		if (r3 == undefined)
		{
			r6 = "fetch() returned undefined"
			ACCU = Error
			throw new Error(r6)
		}
		r5 = r2
		r6 = r3
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r2
	return r6
}
function func_unknown_300281(a0, a1)
{
	r27 = <closure>
	r28 = this
	r2 = ACCU
	r27 = <context>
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
		ACCU = r1["allowStale"]
		r28 = r1
		if (r1["allowStale"] == undefined)
		{
			ACCU = this["allowStale"]
		}
		r3 = ACCU
		ACCU = r28["updateAgeOnGet"]
		if (r28["updateAgeOnGet"] == undefined)
		{
			ACCU = this["updateAgeOnGet"]
		}
		r4 = ACCU
		ACCU = r28["noDeleteOnStaleGet"]
		if (r28["noDeleteOnStaleGet"] == undefined)
		{
			ACCU = this["noDeleteOnStaleGet"]
		}
		r5 = ACCU
		ACCU = r28["ttl"]
		if (r28["ttl"] == undefined)
		{
			ACCU = this["ttl"]
		}
		r6 = ACCU
		ACCU = r28["noDisposeOnSet"]
		if (r28["noDisposeOnSet"] == undefined)
		{
			ACCU = this["noDisposeOnSet"]
		}
		r7 = ACCU
		ACCU = r28["size"]
		if (r28["size"] == undefined)
		{
			ACCU = 0
		}
		r8 = ACCU
		ACCU = r28["sizeCalculation"]
		if (r28["sizeCalculation"] == undefined)
		{
			ACCU = this["sizeCalculation"]
		}
		r9 = ACCU
		ACCU = r28["noUpdateTTL"]
		if (r28["noUpdateTTL"] == undefined)
		{
			ACCU = this["noUpdateTTL"]
		}
		r10 = ACCU
		ACCU = r28["noDeleteOnFetchRejection"]
