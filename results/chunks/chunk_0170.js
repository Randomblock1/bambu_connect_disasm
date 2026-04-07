function func_unknown_192460(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_192413(a0)
{
	r0 = a0[<invalid-map:70556f74]
	return r0()
}
function func_unknown_192359(a0)
{
	r0 = a0[<invalid-map:6f4c6f74]
	return r0()
}
function func_unknown_192304(a0, a1, a2)
{
	r0 = a0[<invalid-map:63696c73]
	return r0(a1, a2)
}
function func_unknown_192241(a0, a1)
{
	r0 = a0[<invalid-map:74736574]
	return r0(a1)
}
function func_unknown_192164(a0)
{
	return Promise["resolve"](a0)
}
function func_unknown_192120(a0)
{
	return Promise["reject"](a0)
}
function func_unknown_192079(a0, a1, a2)
{
	r0 = a0["then"]
	return r0(a1, a2)
}
function func_unknown_192034(a0, a1)
{
	r0 = a0[<invalid-map:63746163]
	return r0(a1)
}
function func_unknown_191964(a0, a1)
{
	return Object["setPrototypeOf"](a0, a1)
}
function func_unknown_191917(a0)
{
	return Object["keys"](a0)
}
function func_unknown_191856(a0, a1)
{
	return Object["getOwnPropertyDescriptor"](a0, a1)
}
function func_unknown_191781(a0, a1, a2)
{
	r2 = a0
	r3 = a1
	r4 = a2
	return Object["defineProperty"](r2, r3, r4)
}
function func_unknown_191718(a0, a1)
{
	return Object[<invalid-map:69666564](a0, a1)
}
function func_unknown_191422(a0, a1)
{
	return Function["prototype"][Symbol[<invalid-map:49736168]][<invalid-map:6c6c6163](a0, a1)
}
function func_unknown_191354(a0, a1)
{
	r3 = ...
	r0 = a0
	r1 = a1
	r2 = r3
	r4 = a0[<invalid-map:6c6c6163]
	r5 = a0
	r6 = a1
	r7 = r3
	return r4.call(r5, r6, ...r7)
}
function func_unknown_191298(a0, a1, a2)
{
	r0 = a0[<invalid-map:63696c73]
	return r0(a1, a2)
}
function func_unknown_191255(a0, a1)
{
	r0 = a0[<invalid-map:68737570]
	return r0(a1)
}
function func_unknown_191214(a0, a1)
{
	r0 = a0[<invalid-map:706f70]
	return r0(a1)
}
function func_unknown_191174(a0, a1)
{
	r0 = a0[<invalid-map:70616d]
	return r0(a1)
}
function func_unknown_191133(a0, a1)
{
	r0 = a0[<invalid-map:6e696f6a]
	return r0(a1)
}
function func_unknown_191088(a0, a1)
{
	r0 = a0[<invalid-map:65646e69]
	return r0(a1)
}
function func_unknown_191039(a0, a1)
{
	r0 = a0[<invalid-map:6c636e69]
	return r0(a1)
}
function func_unknown_190988(a0)
{
	return Array[<invalid-map:72417369](a0)
}
function func_unknown_190742(a0)
{
	if (!Array[<invalid-map:72417369](a0))
	{
		r6 = "Expected input to be an Array, got"
		r6 = (r6 + typeof(a0))
		ACCU = TypeError
		throw new TypeError(r6)
	}
	r2 = ""
	r3 = 0
	while (true)
	{
		if (!r3 < a0["length"]) break
		r6 = ""
		r7 = a0[r3]
		r6 = (r6 + String(r7["stack"]))
		r5 = r2
		r2 = (r2 + (r6 + "\n"))
		r3++
		r3 = r3
	}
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
	this["name"] = "AggregateError"
	this["errors"] = a0
	return this
}
function func_unknown_190025(a0, a1)
{
	r0 = new Scope[1][346](r0)
	r2 = a0
	r3 = r0
	r4 = a1
	ACCU = Scope[1][344](r2, r3, r4)
	r1 = r0[<invalid-map:636e6f63]
	return r1()
}
function func_unknown_189909(a0)
{
	ACCU = typeof(a0) == "string"
	if (!typeof(a0) == "string")
	{
		ACCU = a0 instanceof Scope[1][306]
	}
	return ACCU
}
function func_unknown_189841(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = a0 instanceof Scope[1][306]
		if (a0 instanceof Scope[1][306])
		{
			ACCU = a0["length"]
		}
		else
		{
			ACCU = Scope[1][306]["byteLength"](a0)
		}
	}
	else
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_189650(a0, a1, a2)
{
	r5 = Scope[1][331]
	ACCU = Scope[1][331](a0, a2)
	if (!a1 == undefined)
	{
		r5 = Generator(ToObject(a1))
		r9 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r5.next().value == undefined) continue
			r0 = r5.next().value
			r2 = r5.next().value
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a1, r0)) continue
			//GetEnumeratedKeyedProperty
			if (r2 == null) continue
			//GetEnumeratedKeyedProperty
			r3 = r2
			if (Array[<invalid-map:72417369](r3))
			{
				r4 = 0
				while (true)
				{
					if (!r4 < r3["length"]) break
					r13 = r3[r4]
					r11 = a0
					r12 = r2
					ACCU = Scope[1][340](r11, r12, r13)
					r4++
					r4 = r4
				}
				continue
			}
			r11 = a0
			r12 = r2
			r13 = r3
			ACCU = Scope[1][340](r11, r12, r13)
			ACCU = GeneratorStep(r9)
		}
	}
	return undefined
}
function func_unknown_188801(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[1362][4] = a0
	Scope[1362][3] = a1
	Scope[1362][2] = a2
	switch ()
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "byte":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		[0][0] = Number(Scope[1362][2])
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "int8":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		[0][0] = Scope[1362][2]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "binary":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		ACCU = Scope[1][337](Scope[1362][4], Scope[1362][2])
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "int16":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		ACCU = Scope[1][316](Scope[1362][4], Scope[1362][2])
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "int32":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		ACCU = Scope[1][336](Scope[1362][4], Scope[1362][2])
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "var":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		ACCU = Scope[1][331](Scope[1362][4], Scope[1362][2])
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "string":
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r3 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r3)
		ACCU = Scope[1][332](Scope[1362][4], Scope[1362][2])
		break
	}
	case Scope[1][305]["propertiesTypes"][Scope[1362][3]] === "pair":
	{
		r2 = Object[<invalid-map:4f746567](Scope[1362][2])
		r1 = r2[<invalid-map:45726f66]
		ACCU = r1(func_unknown_189364)
		break
	}
	default:
	{
		r4 = "Invalid property"
		r4 = (r4 + String(Scope[1362][3]))
		r4 = (r4 + " value:")
		r4 = (r4 + String(Scope[1362][2]))
		ACCU = Error
		r3 = new Error(r4)
		ACCU = Scope[1362][4]["destroy"](r3)
		return false
	}
	return undefined
}
function func_unknown_189364(a0)
{
	r1 = Scope[1362]
	Scope[1363][2] = a0
	if (Array[<invalid-map:72417369](Scope[1362][2][Scope[1363][2]]))
	{
		ACCU = Scope[1362][2][Scope[1363][2]][<invalid-map:45726f66](func_unknown_189408)
	}
	else
	{
		[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
		r4 = Scope[1][306]["from"]([0])
		ACCU = Scope[1362][4][<undefined](r4)
		r4 = Scope[1363][2]["toString"]()
		r5 = Scope[1362][2][Scope[1363][2]]["toString"]()
		ACCU = Scope[1][333](Scope[1362][4], r4, r5)
	}
	return undefined
}
function func_unknown_189408(a0)
{
	[0][0] = Scope[1][305]["properties"][Scope[1362][3]]
	r2 = Scope[1][306]["from"]([0])
	ACCU = Scope[1362][4][<undefined](r2)
	r2 = Scope[1363][2]["toString"]()
	r3 = a0["toString"]
	r3 = r3()
	ACCU = Scope[1][333](Scope[1362][4], r2, r3)
	return undefined
}
function func_unknown_188542(a0, a1, a2, a3)
{
	r0 = ["reasonString", "userProperties"]
	if (a2)
		&& (a2["properties"])
	r4 = a2["properties"]
	ACCU = r4["maximumPacketSize"]
		&& (r4["maximumPacketSize"])
	{
		r4 = a2["properties"]
		ACCU = r4["maximumPacketSize"]
	}
	else
	{
		ACCU = 0
	}
	r1 = ACCU
	r2 = Scope[1][338](a0, a1)
	if (r1)
	{
		while (true)
		{
			r4 = (a3 + r2["length"])
			if (!r4 > r1) break
			r4 = r0[<invalid-map:66696873]
			r3 = r4()
			if (r4())
			{
				if (a1[r3])
				{
					delete a1[r3]
					r2 = Scope[1][338](a0, a1)
					continue
				}
			}
			return false
		}
	}
	return r2
}
function func_unknown_186890(a0, a1)
{
	r8 = Scope[1]
	Scope[1364][3] = a0
	Scope[1364][2] = a1
	Scope[1364][4] = null
	r0 = func_unknown_186989
	if (!typeof(Scope[1364][2]) == "object")
	r9 = Scope[1364][2]
		|| (!Scope[1364][2]["length"] == null)
	{
		{"length": 1, <undefined: <uninitialized_value}[<undefined] = func_unknown_186955
		return {"length": 1, <undefined: <uninitialized_value}
	}
	Scope[1364][4] = 0
	if (Scope[1364][2])
	{
		if (!Scope[1364][2] == undefined)
		{
			r9 = Generator(ToObject(Scope[1364][2]))
			r13 = 0
			while (true)
			{
				//JumpIfForInDone
				if (r9.next().value == undefined) continue
				r1 = r9.next().value
				r3 = r9.next().value
				r4 = 0
				r5 = 0
				r14 = Scope[1364][2]
				//GetEnumeratedKeyedProperty
				r6 = r1
				if (r1 == undefined) continue
				if (Array[<invalid-map:72417369](r6))
				{
					r7 = 0
					while (true)
					{
						if (!r7 < r6["length"]) break
						r16 = r6[r7]
						r5 = r0(r3, r16)
						if (!r0(r3, r16))
						{
							return false
						}
						r14 = r4
						r4 = (r4 + r5)
						r7++
						r7 = r7
					}
				}
				else
				{
					r5 = r0(r3, r6)
					if (!r0(r3, r6))
					{
						return false
					}
					r4 = r5
					ACCU = r4
				}
				if (!r4)
				{
					return false
				}
				Scope[1364][4] = (Scope[1364][4] + r4)
				ACCU = GeneratorStep(r13)
			}
		}
	}
	r12 = Scope[1][314](Scope[1364][4])
	r10 = Scope[1][306]["byteLength"](r12)
	{"length": <uninitialized_value, <undefined: <uninitialized_value}["length"] = (r10 + Scope[1364][4])
	{"length": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = func_unknown_188516
	return {"length": <uninitialized_value, <undefined: <uninitialized_value}
}
function func_unknown_188516()
{
	ACCU = Scope[1][341](Scope[1364][3], Scope[1364][2], Scope[1364][4])
	return undefined
}
function func_unknown_186955()
{
	r2 = {}
	ACCU = Scope[1][341](Scope[1364][3], r2, 0)
	return undefined
}
function func_unknown_186989(a0, a1)
{
	r2 = Scope[1364]
	Scope[1365][2] = a1
	r1 = 0
	switch ()
	case Scope[1][305]["propertiesTypes"][a0] === "byte":
	{
		if (!typeof(Scope[1365][2]) == "boolean")
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r1 = (0 + 2)
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "int8":
	{
		if (!typeof(Scope[1365][2]) == "number")
			|| (Scope[1365][2] < 0)
			|| (Scope[1365][2] > 255)
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r1 = (r1 + 2)
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "binary":
	{
		if (Scope[1365][2])
		{
			if (Scope[1365][2] == null)
			{
				r6 = "Invalid"
				r6 = (r6 + String(a0))
				r6 = (r6 + ":")
				r6 = (r6 + String(Scope[1365][2]))
				ACCU = Error
				r5 = new Error(r6)
				ACCU = Scope[1364][3]["destroy"](r5)
				return false
			}
		}
		r3 = r1
		r1 = (r1 + ((1 + Scope[1][306]["byteLength"](Scope[1365][2])) + 2))
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "int16":
	{
		if (!typeof(Scope[1365][2]) == "number")
			|| (Scope[1365][2] < 0)
			|| (Scope[1365][2] > 65535)
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r1 = (r1 + 3)
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "int32":
	{
		if (!typeof(Scope[1365][2]) == "number")
			|| (Scope[1365][2] < 0)
			|| (Scope[1365][2] > 4294967295.0)
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r1 = (r1 + 5)
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "var":
	{
		if (!typeof(Scope[1365][2]) == "number")
			|| (Scope[1365][2] < 0)
			|| (Scope[1365][2] > 268435455)
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r7 = Scope[1][314](Scope[1365][2])
		r3 = r1
		r1 = (r1 + (1 + Scope[1][306]["byteLength"](r7)))
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "string":
	{
		if (!typeof(Scope[1365][2]) == "string")
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r7 = Scope[1365][2]["toString"]()
		r3 = r1
		r1 = (r1 + (3 + Scope[1][306]["byteLength"](r7)))
		break
	}
	case Scope[1][305]["propertiesTypes"][a0] === "pair":
	{
		if (!typeof(Scope[1365][2]) == "object")
		{
			r6 = "Invalid"
			r6 = (r6 + String(a0))
			r6 = (r6 + ":")
			r6 = (r6 + String(Scope[1365][2]))
			ACCU = Error
			r5 = new Error(r6)
			ACCU = Scope[1364][3]["destroy"](r5)
			return false
		}
		r5 = Object[<invalid-map:4f746567](Scope[1365][2])
		r4 = r5[<invalid-map:75646572]
		r3 = r1
		r1 = (r1 + r4(func_unknown_187986, 0))
		break
	}
	default:
	{
		r6 = "Invalid property"
		r6 = (r6 + String(a0))
		r6 = (r6 + ":")
		r6 = (r6 + String(Scope[1365][2]))
		ACCU = Error
		r5 = new Error(r6)
		ACCU = Scope[1364][3]["destroy"](r5)
		return false
	}
	return r1
}
function func_unknown_187986(a0, a1)
{
	r1 = Scope[1365]
	Scope[1366][2] = a1
	if (Array[<invalid-map:72417369](Scope[1365][2][Scope[1366][2]]))
	{
		r2 = a0
		a0 = (a0 + Scope[1365][2][Scope[1366][2]][<invalid-map:75646572](func_unknown_188043, 0))
	}
	else
	{
		r6 = Scope[1366][2]["toString"]()
		r3 = ((3 + Scope[1][306]["byteLength"](r6)) + 2)
		r6 = Scope[1365][2][Scope[1366][2]]["toString"]()
		r2 = a0
		a0 = (a0 + (r3 + Scope[1][306]["byteLength"](r6)))
	}
	return a0
}
function func_unknown_188043(a0, a1)
{
	r4 = Scope[1366][2]["toString"]()
	r1 = ((3 + Scope[1][306]["byteLength"](r4)) + 2)
	r4 = a1["toString"]
	r4 = r4()
	ACCU = (a0 + (r1 + Scope[1][306]["byteLength"](r4)))
	r0 = a0
	a0 = (a0 + (r1 + Scope[1][306]["byteLength"](r4)))
	return ACCU
}
function func_unknown_186808(a0, a1)
{
	if (typeof(a1) == "string")
	{
		ACCU = Scope[1][332](a0, a1)
	}
	else
	{
		if (a1)
		{
			r2 = a1["length"]
			ACCU = Scope[1][316](a0, r2)
			r0 = a0[<undefined]
			ACCU = r0(a1)
		}
		else
		{
			ACCU = Scope[1][316](a0, 0)
		}
	}
	return undefined
}
function func_unknown_186730(a0, a1)
{
	r0 = Scope[1][315](a1)
	r2 = "write4ByteNumber: %o"
	ACCU = Scope[1][310](r2, r0)
	r1 = a0[<undefined]
	return r1(r0)
}
function func_unknown_186648(a0, a1)
{
	r0 = Scope[1][312](a1)
	r2 = "writeNumberGenerated: %o"
	ACCU = Scope[1][310](r2, r0)
	r1 = a0[<undefined]
	return r1(r0)
}
function func_unknown_186537(a0, a1)
{
	r1 = "writeNumberCached: number: %d"
	ACCU = Scope[1][310](r1, a1)
	r1 = "writeNumberCached: %o"
	ACCU = Scope[1][310](r1, Scope[1][311][a1])
	r0 = a0[<undefined]
	return r0(Scope[1][311][a1])
}
function func_unknown_186502(a0, a1, a2)
{
	ACCU = Scope[1][332](a0, a1)
	ACCU = Scope[1][332](a0, a2)
	return undefined
}
function func_unknown_186403(a0, a1)
{
	r0 = Scope[1][306]["byteLength"](a1)
	ACCU = Scope[1][316](a0, r0)
	r2 = "writeString: %s"
	ACCU = Scope[1][310](r2, a1)
	r1 = a0[<undefined]
	r4 = "utf8"
	return r1(a1, r4)
}
function func_unknown_186184(a0, a1)
{
	if (a1 > Scope[1][305]["VARBYTEINT_MAX"])
	{
		r1 = a0["destroy"]
		r4 = "Invalid variable byte integer:"
		r4 = (r4 + String(a1))
		ACCU = Error
		r3 = new Error(r4)
		ACCU = r1(r3)
		return false
	}
	r0 = Scope[1][330][a1]
	if (!Scope[1][330][a1])
	{
		r0 = Scope[1][314](a1)
		if (a1 < 16384)
		{
			Scope[1][330][a1] = r0
			ACCU = r0
		}
	}
	r2 = "writeVarByteInt: writing to stream: %o"
	ACCU = Scope[1][310](r2, r0)
	r1 = a0[<undefined]
	return r1(r0)
}
function func_unknown_185865(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	r2 = r1["reasonCode"]
	r3 = r1["properties"]
	ACCU = r0 === 5
	if (r0 === 5)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r4 = ACCU
	if (!(r0 === 5))
	{
		r6 = a1["destroy"]
		r9 = "Invalid mqtt version for auth packet"
		ACCU = Error
		r8 = new Error(r9)
		ACCU = r6(r8)
	}
	r7 = a1
	r8 = r3
	r9 = a2
	r10 = r4
	ACCU = Scope[1][339](r7, r8, r9, r10)
	r5 = Scope[1][339](r7, r8, r9, r10)
	if (Scope[1][339](r7, r8, r9, r10))
	{
		r6 = r4
		r4 = (r4 + r5["length"])
		r6 = a1[<undefined]
		[0][0] = (Scope[1][305]["codes"]["auth"] << 4)
		r8 = Scope[1][306]["from"]([0])
		ACCU = r6(r8)
		ACCU = Scope[1][331](a1, r4)
		r6 = a1[<undefined]
		[0][0] = r2
		r8 = Scope[1][306]["from"]([0])
		ACCU = r6(r8)
		if (!(r5 === null))
		{
			r6 = r5[<undefined]
			ACCU = r6()
		}
		ACCU = true
	}
	else
	{
		ACCU = false
	}
	return ACCU
}
function func_unknown_185594(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	r2 = r1["reasonCode"]
	r3 = r1["properties"]
	ACCU = r0 === 5
	if (r0 === 5)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r4 = ACCU
	r5 = null
	if (r0 === 5)
	{
		r7 = a1
		r8 = r3
		r9 = a2
		r10 = r4
		r5 = Scope[1][339](r7, r8, r9, r10)
		if (!Scope[1][339](r7, r8, r9, r10))
		{
			return false
		}
		r6 = r4
		r4 = (r4 + r5["length"])
	}
	r6 = a1[<undefined]
	[0][0] = (Scope[1][305]["codes"]["disconnect"] << 4)
	r8 = Scope[1][306]["from"]([0])
	ACCU = r6(r8)
	ACCU = Scope[1][331](a1, r4)
	if (r0 === 5)
	{
		r6 = a1[<undefined]
		[0][0] = r2
		r8 = Scope[1][306]["from"]([0])
		ACCU = r6(r8)
	}
	if (!(r5 === null))
	{
		r6 = r5[<undefined]
		ACCU = r6()
	}
	return true
}
function func_unknown_185543(a0, a1, a2)
{
	r0 = a1[<undefined]
	return r0(Scope[1][305]["EMPTY"][a0["cmd"]])
}
function func_unknown_184954(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	r2 = r1["messageId"]
	ACCU = r1["dup"]
	if (r1["dup"])
	{
		ACCU = Scope[1][305]["DUP_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r3 = ACCU
	r4 = r1["granted"]
	r5 = r1["properties"]
	r6 = r1["cmd"]
	r8 = 2
	if (!typeof(r2) == "number")
	{
		r11 = a1["destroy"]
		r14 = "Invalid messageId"
		ACCU = Error
		r13 = new Error(r14)
		ACCU = r11(r13)
		return false
	}
	if (r0 === 5)
	{
		if (typeof(r4) == "object")
			&& (r4["length"])
		{
			r10 = 0
			while (true)
			{
				if (!r10 < r4["length"]) break
				if (!typeof(r4[r10]) == "number")
				{
					r11 = a1["destroy"]
					r14 = "Invalid qos vector"
					ACCU = Error
					r13 = new Error(r14)
					ACCU = r11(r13)
					return false
				}
				r8 = (r8 + 1)
				r10 = (r10 + 1)
			}
		}
		else
		{
			r11 = a1["destroy"]
			r14 = "Invalid qos vector"
			ACCU = Error
			r13 = new Error(r14)
			ACCU = r11(r13)
			return false
		}
	}
	r9 = null
	if (r0 === 5)
	{
		r12 = a1
		r13 = r5
		r14 = a2
		r15 = r8
		r9 = Scope[1][339](r12, r13, r14, r15)
		if (!Scope[1][339](r12, r13, r14, r15))
		{
			return false
		}
		r11 = r8
		r8 = (r8 + r9["length"])
	}
	r11 = a1[<undefined]
	ACCU = r11(Scope[1][305]["ACKS"][r6][0][r3][0])
	ACCU = Scope[1][331](a1, r8)
	ACCU = Scope[1][316](a1, r2)
	if (!(r9 === null))
	{
		r11 = r9[<undefined]
		ACCU = r11()
	}
	if (r0 === 5)
	{
		r11 = a1[<undefined]
		r13 = Scope[1][306]["from"](r4)
		ACCU = r11(r13)
	}
	return true
}
function func_unknown_184311(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	r2 = r1["messageId"]
	ACCU = r1["dup"]
	if (r1["dup"])
	{
		ACCU = Scope[1][305]["DUP_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r3 = ACCU
	r4 = r1["unsubscriptions"]
	r5 = r1["properties"]
	if (!typeof(r2) == "number")
	{
		r11 = a1["destroy"]
		r14 = "Invalid messageId"
		ACCU = Error
		r13 = new Error(r14)
		ACCU = r11(r13)
		return false
	}
	r6 = (0 + 2)
	if (typeof(r4) == "object")
		&& (r4["length"])
	{
		r10 = 0
		while (true)
		{
			if (!r10 < r4["length"]) break
			if (!typeof(r4[r10]) == "string")
			{
				r11 = a1["destroy"]
				r14 = "Invalid unsubscriptions"
				ACCU = Error
				r13 = new Error(r14)
				ACCU = r11(r13)
				return false
			}
			r14 = r4[r10]
			r11 = r6
			r6 = (r6 + (Scope[1][306]["byteLength"](r14) + 2))
			r10 = (r10 + 1)
		}
	}
	else
	{
		r11 = a1["destroy"]
		r14 = "Invalid unsubscriptions"
		ACCU = Error
		r13 = new Error(r14)
		ACCU = r11(r13)
		return false
	}
	r7 = null
	if (r0 === 5)
	{
		r7 = Scope[1][338](a1, r5)
		if (!Scope[1][338](a1, r5))
		{
			return false
		}
		r11 = r6
		r6 = (r6 + r7["length"])
	}
	r11 = a1[<undefined]
	ACCU = r3
	r12 = a1
	if (r3)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r13 = Scope[1][305]["UNSUBSCRIBE_HEADER"][1][ACCU]
	r13 = r13[0]
	ACCU = r11(r13)
	ACCU = Scope[1][331](a1, r6)
	ACCU = Scope[1][316](a1, r2)
	if (!(r7 === null))
	{
		r11 = r7[<undefined]
		ACCU = r11()
	}
	r8 = true
	r9 = 0
	while (true)
	{
		if (!r9 < r4["length"]) break
		r13 = r4[r9]
		r8 = Scope[1][332](a1, r13)
		r9++
		r9 = r9
	}
	return r8
}
function func_unknown_183773(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	r2 = r1["messageId"]
	r3 = r1["granted"]
	r4 = r1["properties"]
	if (!typeof(r2) == "number")
	{
		r8 = a1["destroy"]
		r11 = "Invalid messageId"
		ACCU = Error
		r10 = new Error(r11)
		ACCU = r8(r10)
		return false
	}
	r5 = (0 + 2)
	if (typeof(r3) == "object")
		&& (r3["length"])
	{
		r7 = 0
		while (true)
		{
			if (!r7 < r3["length"]) break
			if (!typeof(r3[r7]) == "number")
			{
				r8 = a1["destroy"]
				r11 = "Invalid qos vector"
				ACCU = Error
				r10 = new Error(r11)
				ACCU = r8(r10)
				return false
			}
			r5 = (r5 + 1)
			r7 = (r7 + 1)
		}
	}
	else
	{
		r8 = a1["destroy"]
		r11 = "Invalid qos vector"
		ACCU = Error
		r10 = new Error(r11)
		ACCU = r8(r10)
		return false
	}
	r6 = null
	if (r0 === 5)
	{
		r9 = a1
		r10 = r4
		r11 = a2
		r12 = r5
		r6 = Scope[1][339](r9, r10, r11, r12)
		if (!Scope[1][339](r9, r10, r11, r12))
		{
			return false
		}
		r8 = r5
		r5 = (r5 + r6["length"])
	}
	r8 = a1[<undefined]
	ACCU = r8(Scope[1][305]["SUBACK_HEADER"])
	ACCU = Scope[1][331](a1, r5)
	ACCU = Scope[1][316](a1, r2)
	if (!(r6 === null))
	{
		r8 = r6[<undefined]
		ACCU = r8()
	}
	r8 = a1[<undefined]
	r10 = Scope[1][306]["from"](r3)
	return r8(r10)
}
function func_unknown_182351(a0, a1, a2)
{
	r23 = "subscribe: packet:"
	ACCU = Scope[1][310](r23)
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	ACCU = r1["dup"]
	if (r1["dup"])
	{
		ACCU = Scope[1][305]["DUP_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r2 = ACCU
	r3 = r1["messageId"]
	r4 = r1["subscriptions"]
	r5 = r1["properties"]
	if (!typeof(r3) == "number")
	{
		r22 = a1["destroy"]
		r25 = "Invalid messageId"
		ACCU = Error
		r24 = new Error(r25)
		ACCU = r22(r24)
		return false
	}
	r6 = (0 + 2)
	r7 = null
	if (r0 === 5)
	{
		r7 = Scope[1][338](a1, r5)
		if (!Scope[1][338](a1, r5))
		{
			return false
		}
		r22 = (0 + 2)
		r6 = ((0 + 2) + r7["length"])
	}
	if (typeof(r4) == "object")
		&& (r4["length"])
	{
		r18 = 0
		while (true)
		{
			if (!r18 < r4["length"]) break
			r22 = r4[r18]
			r19 = r22["topic"]
			r22 = r4[r18]
			r20 = r22["qos"]
			if (!typeof(r19) == "string")
			{
				r22 = a1["destroy"]
				r25 = "Invalid subscriptions - invalid topic"
				ACCU = Error
				r24 = new Error(r25)
				ACCU = r22(r24)
				return false
			}
			if (!typeof(r20) == "number")
			{
				r22 = a1["destroy"]
				r25 = "Invalid subscriptions - invalid qos"
				ACCU = Error
				r24 = new Error(r25)
				ACCU = r22(r24)
				return false
			}
			if (r0 === 5)
			{
				r22 = r4[r18]
				ACCU = r22["nl"]
				if (!r22["nl"])
				{
					ACCU = false
				}
				if (!typeof(ACCU) == "boolean")
				{
					r22 = a1["destroy"]
					r25 = "Invalid subscriptions - invalid No Local"
					ACCU = Error
					r24 = new Error(r25)
					ACCU = r22(r24)
					return false
				}
				r22 = r4[r18]
				ACCU = r22["rap"]
				if (!r22["rap"])
				{
					ACCU = false
				}
				if (!typeof(ACCU) == "boolean")
				{
					r22 = a1["destroy"]
					r25 = "Invalid subscriptions - invalid Retain as Published"
					ACCU = Error
					r24 = new Error(r25)
					ACCU = r22(r24)
					return false
				}
				r22 = r4[r18]
				ACCU = r22["rh"]
				if (!r22["rh"])
				{
					ACCU = 0
				}
				r21 = ACCU
				if (!typeof(ACCU) == "number")
					|| (r21 > 2)
				{
					r22 = a1["destroy"]
					r25 = "Invalid subscriptions - invalid Retain Handling"
					ACCU = Error
					r24 = new Error(r25)
					ACCU = r22(r24)
					return false
				}
			}
			r22 = r6
			r6 = (r6 + ((Scope[1][306]["byteLength"](r19) + 2) + 1))
			r18 = (r18 + 1)
		}
	}
	else
	{
		r22 = a1["destroy"]
		r25 = "Invalid subscriptions"
		ACCU = Error
		r24 = new Error(r25)
		ACCU = r22(r24)
		return false
	}
	r23 = "subscribe: writing to stream: %o"
	ACCU = Scope[1][310](r23, Scope[1][305]["SUBSCRIBE_HEADER"])
	r22 = a1[<undefined]
	ACCU = r2
	r23 = a1
	if (r2)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r24 = Scope[1][305]["SUBSCRIBE_HEADER"][1][ACCU]
	r24 = r24[0]
	ACCU = r22(r24)
	ACCU = Scope[1][331](a1, r6)
	ACCU = Scope[1][316](a1, r3)
	if (!(r7 === null))
	{
		r22 = r7[<undefined]
		ACCU = r22()
	}
	r8 = true
	r23 = GetIterator(r4)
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
			r11 = r9
			r12 = r29["topic"]
			r13 = r9["qos"]
			r14 = Number(r9["nl"])
			r15 = Number(r9["rap"])
			r16 = r9["rh"]
			r17 = undefined
			ACCU = Scope[1][332](a1, r12)
			ACCU = r0 === 5
			if (r0 === 5)
			{
				if (r14)
				{
					ACCU = Scope[1][305]["SUBSCRIBE_OPTIONS_NL"]
				}
				else
				{
					if (r15)
					{
						ACCU = Scope[1][305]["SUBSCRIBE_OPTIONS_RAP"]
					}
					else
					{
						if (r16)
						{
							ACCU = Scope[1][305]["SUBSCRIBE_OPTIONS_RH"][r16]
						}
						else
						{
							r29 = a1[<undefined]
							[0][0] = (((Scope[1][305]["SUBSCRIBE_OPTIONS_QOS"][r13] | 0) | 0) | 0)
							r31 = Scope[1][306]["from"]([0])
							r8 = r29(r31)
						}
						r26 = -1
						r25 = -1
					}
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
	return r8
}
function func_unknown_181828(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	ACCU = r1["cmd"]
	if (!r1["cmd"])
	{
		ACCU = "puback"
	}
	r2 = ACCU
	r3 = r1["messageId"]
	if (r1["dup"])
	ACCU = r2 === "pubrel"
		&& (r2 === "pubrel")
	{
		ACCU = Scope[1][305]["DUP_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r4 = ACCU
	r5 = 0
	r6 = r1["reasonCode"]
	r7 = r1["properties"]
	ACCU = r0 === 5
	if (r0 === 5)
	{
		ACCU = 3
	}
	else
	{
		ACCU = 2
	}
	r8 = ACCU
	if (r2 === "pubrel")
	{
		r5 = 1
	}
	if (!typeof(r3) == "number")
	{
		r10 = a1["destroy"]
		r13 = "Invalid messageId"
		ACCU = Error
		r12 = new Error(r13)
		ACCU = r10(r12)
		return false
	}
	r9 = null
	if (r0 === 5)
	{
		if (typeof(r7) == "object")
		{
			r11 = a1
			r12 = r7
			r13 = a2
			r14 = r8
			r9 = Scope[1][339](r11, r12, r13, r14)
			if (!Scope[1][339](r11, r12, r13, r14))
			{
				return false
			}
			r10 = r8
			r8 = (r8 + r9["length"])
		}
	}
	r10 = a1[<undefined]
	ACCU = r10(Scope[1][305]["ACKS"][r2][r5][r4][0])
	if (r8 === 3)
	{
		ACCU = r6 === 0
		r10 = r8
		if (!r6 === 0)
		{
			ACCU = 1
		}
		else
		{
			ACCU = -1
		}
		r8 = (r10 + ACCU)
	}
	ACCU = Scope[1][331](a1, r8)
	ACCU = Scope[1][316](a1, r3)
	if (r0 === 5)
	{
		if (!(r8 === 2))
		{
			r10 = a1[<undefined]
			[0][0] = r6
			r12 = Scope[1][306]["from"]([0])
			ACCU = r10(r12)
		}
	}
	if (!r9 == null)
	{
		r10 = r9[<undefined]
		ACCU = r10()
	}
	else
	{
		if (r8 === 4)
		{
			r10 = a1[<undefined]
			r12 = Scope[1][306]["from"]([0])
			ACCU = r10(r12)
		}
	}
	return true
}
function func_unknown_181157(a0, a1, a2)
{
	r11 = "publish: packet: %o"
	ACCU = Scope[1][310](r11, a0)
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	ACCU = r1["qos"]
	if (!r1["qos"])
	{
		ACCU = 0
	}
	r2 = ACCU
	ACCU = r1["retain"]
	if (r1["retain"])
	{
		ACCU = Scope[1][305]["RETAIN_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r3 = ACCU
	r4 = r1["topic"]
	ACCU = r1["payload"]
	if (!r1["payload"])
	{
		ACCU = Scope[1][307]
	}
	r5 = ACCU
	r6 = r1["messageId"]
	r7 = r1["properties"]
	r8 = 0
	if (typeof(r4) == "string")
	{
		r10 = 0
		r8 = (0 + (Scope[1][306]["byteLength"](r4) + 2))
	}
	else
	{
		if (Scope[1][306]["isBuffer"](r4))
		{
			r10 = r8
			r8 = (r8 + (r4["length"] + 2))
		}
		else
		{
			r10 = a1["destroy"]
			r13 = "Invalid topic"
			ACCU = Error
			r12 = new Error(r13)
			ACCU = r10(r12)
			return false
		}
	}
	if (Scope[1][306]["isBuffer"](r5))
	{
		r10 = r8
		r8 = (r8 + r5["length"])
	}
	else
	{
		r10 = r8
		r8 = (r8 + Scope[1][306]["byteLength"](r5))
	}
	if (r2)
	{
		if (!typeof(r6) == "number")
		{
			r10 = a1["destroy"]
			r13 = "Invalid messageId"
			ACCU = Error
			r12 = new Error(r13)
			ACCU = r10(r12)
			return false
		}
	}
	if (r2)
	{
		r8 = (r8 + 2)
	}
	r9 = null
	if (r0 === 5)
	{
		r9 = Scope[1][338](a1, r7)
		if (!Scope[1][338](a1, r7))
		{
			return false
		}
		r10 = r8
		r8 = (r8 + r9["length"])
	}
	r10 = a1[<undefined]
	ACCU = r1["dup"]
	r11 = a1
	if (r1["dup"])
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r12 = Scope[1][305]["PUBLISH_HEADER"][r2][ACCU]
	ACCU = r3
	if (r3)
	{
		ACCU = 1
	}
	else
	{
		ACCU = 0
	}
	r12 = r12[ACCU]
	ACCU = r10(r12)
	ACCU = Scope[1][331](a1, r8)
	r12 = Scope[1][342](r4)
	ACCU = Scope[1][316](a1, r12)
	r10 = a1[<undefined]
	ACCU = r10(r4)
	if (r2 > 0)
	{
		ACCU = Scope[1][316](a1, r6)
	}
	if (!(r9 == null))
	{
		r10 = r9[<undefined]
		ACCU = r10()
	}
	r11 = "publish: payload: %o"
	ACCU = Scope[1][310](r11, r5)
	r10 = a1[<undefined]
	return r10(r5)
}
function func_unknown_180769(a0, a1, a2)
{
	ACCU = a2
	if (a2)
	{
		ACCU = a2["protocolVersion"]
	}
	else
	{
		ACCU = 4
	}
	r0 = ACCU
	if (!a0)
	{
	}
	r1 = {}
	ACCU = r0 === 5
	if (r0 === 5)
	{
		ACCU = r1["reasonCode"]
	}
	else
	{
		ACCU = r1["returnCode"]
	}
	r2 = ACCU
	r3 = r1["properties"]
	r4 = 2
	if (!typeof(r2) == "number")
	{
		r6 = a1["destroy"]
		r9 = "Invalid return code"
		ACCU = Error
		r8 = new Error(r9)
		ACCU = r6(r8)
		return false
	}
	r5 = null
	if (r0 === 5)
	{
		r5 = Scope[1][338](a1, r3)
		if (!Scope[1][338](a1, r3))
		{
			return false
		}
		r6 = 2
		r4 = (2 + r5["length"])
	}
	r6 = a1[<undefined]
	ACCU = r6(Scope[1][305]["CONNACK_HEADER"])
	ACCU = Scope[1][331](a1, r4)
	r6 = a1[<undefined]
	ACCU = r1["sessionPresent"]
	r7 = a1
	if (r1["sessionPresent"])
	{
		ACCU = Scope[1][305]["SESSIONPRESENT_HEADER"]
	}
	else
	{
		ACCU = Scope[1][308]
	}
	r8 = ACCU
	ACCU = r6(r8)
	r6 = a1[<undefined]
	[0][0] = r2
	r8 = Scope[1][306]["from"]([0])
	ACCU = r6(r8)
	if (!(r5 == null))
	{
		r6 = r5[<undefined]
		ACCU = r6()
	}
	return true
}
function func_unknown_178704(a0, a1, a2)
{
	if (!a0)
	{
	}
	r0 = {}
	ACCU = r0["protocolId"]
	if (!r0["protocolId"])
	{
		ACCU = "MQTT"
	}
	r1 = ACCU
	ACCU = r0["protocolVersion"]
	if (!r0["protocolVersion"])
	{
		ACCU = 4
	}
	r2 = ACCU
	r3 = r0["will"]
	r4 = r0["clean"]
	ACCU = r0["keepalive"]
