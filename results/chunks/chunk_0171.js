	if (!r0["keepalive"])
	{
		ACCU = 0
	}
	r5 = ACCU
	ACCU = r0["clientId"]
	if (!r0["clientId"])
	{
		ACCU = ""
	}
	r6 = ACCU
	r7 = r0["username"]
	r8 = r0["password"]
	r9 = r0["properties"]
	if (r4 === undefined)
	{
		r4 = true
	}
	if (!r1)
		|| (!typeof(r1) == "string")
		&& (!Scope[1][306]["isBuffer"](r1))
	{
		r15 = a1["destroy"]
		r18 = "Invalid protocolId"
		ACCU = Error
		r17 = new Error(r18)
		ACCU = r15(r17)
		return false
	}
	r15 = 0
	if (!r2 === 3)
	{
		if (!r2 === 4)
		{
			if (!r2 === 5)
			{
				r15 = a1["destroy"]
				r18 = "Invalid protocol version"
				ACCU = Error
				r17 = new Error(r18)
				ACCU = r15(r17)
				return false
			}
		}
	}
	r10 = ((0 + (r1["length"] + 2)) + 1)
	if (typeof(r6) == "string")
		|| (Scope[1][306]["isBuffer"](r6))
		&& (r6)
		|| (r2 >= 4)
		&& (r6)
		|| (r4)
	{
		r15 = ((0 + (r1["length"] + 2)) + 1)
		r10 = (((0 + (r1["length"] + 2)) + 1) + (Scope[1][306]["byteLength"](r6) + 2))
	}
	else
	{
		if (r2 < 4)
		{
			r15 = a1["destroy"]
			r18 = "clientId must be supplied before 3.1.1"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
		r15 = (r4 * 1)
		if (r15 === 0)
		{
			r15 = a1["destroy"]
			r18 = "clientId must be given if cleanSession set to 0"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
	}
	if (!typeof(r5) == "number")
		|| (r5 < 0)
		|| (r5 > 65535)
	r15 = (r5 % 1)
		|| (!r15 === 0)
	{
		r15 = a1["destroy"]
		r18 = "Invalid keepalive"
		ACCU = Error
		r17 = new Error(r18)
		ACCU = r15(r17)
		return false
	}
	ACCU = (r10 + 2)
	r10 = (r10 + 2)
	r10 = (ACCU + 1)
	r11 = undefined
	r12 = undefined
	if (r2 === 5)
	{
		r11 = Scope[1][338](a1, r9)
		if (!Scope[1][338](a1, r9))
		{
			return false
		}
		r15 = r10
		r10 = (r10 + r11["length"])
	}
	if (r3)
	{
		if (!typeof(r3) == "object")
		{
			r15 = a1["destroy"]
			r18 = "Invalid will"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
		if (!r3["topic"])
			|| (!typeof(r3["topic"]) == "string")
		{
			r15 = a1["destroy"]
			r18 = "Invalid will topic"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
		r18 = r3["topic"]
		ACCU = (r10 + (Scope[1][306]["byteLength"](r18) + 2))
		r15 = r10
		r10 = (r10 + (Scope[1][306]["byteLength"](r18) + 2))
		r10 = (ACCU + 2)
		if (r3["payload"])
		{
			r15 = r3["payload"]
			r15 = r15["length"]
			if (r15 >= 0)
			{
				if (typeof(r3["payload"]) == "string")
				{
					r18 = r3["payload"]
					r15 = r10
					r10 = (r10 + Scope[1][306]["byteLength"](r18))
				}
				else
				{
					r16 = r3["payload"]
					r15 = r10
					r10 = (r10 + r16["length"])
				}
			}
			else
			{
				r15 = a1["destroy"]
				r18 = "Invalid will payload"
				ACCU = Error
				r17 = new Error(r18)
				ACCU = r15(r17)
				return false
			}
		}
		r12 = {}
		if (r2 === 5)
		{
			r17 = r3["properties"]
			r12 = Scope[1][338](a1, r17)
			if (!Scope[1][338](a1, r17))
			{
				return false
			}
			r15 = r10
			r10 = (r10 + r12["length"])
		}
	}
	r13 = false
	if (!r7 == null)
	{
		if (Scope[1][343](r7))
		{
			r13 = true
			r15 = r10
			r10 = (r10 + (Scope[1][306]["byteLength"](r7) + 2))
		}
		else
		{
			r15 = a1["destroy"]
			r18 = "Invalid username"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
	}
	if (!r8 == null)
	{
		if (!r13)
		{
			r15 = a1["destroy"]
			r18 = "Username is required to use password"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
		if (Scope[1][343](r8))
		{
			r15 = r10
			r10 = (r10 + (Scope[1][342](r8) + 2))
		}
		else
		{
			r15 = a1["destroy"]
			r18 = "Invalid password"
			ACCU = Error
			r17 = new Error(r18)
			ACCU = r15(r17)
			return false
		}
	}
	r15 = a1[<undefined]
	ACCU = r15(Scope[1][305]["CONNECT_HEADER"])
	ACCU = Scope[1][331](a1, r10)
	ACCU = Scope[1][337](a1, r1)
	if (r0["bridgeMode"])
	{
		r2 = (r2 + 128)
	}
	r15 = a1[<undefined]
	ACCU = r2 === 131
	r16 = a1
	if (r2 === 131)
	{
		ACCU = Scope[1][305]["VERSION131"]
	}
	else
	{
		ACCU = r2 === 132
		if (r2 === 132)
		{
			ACCU = Scope[1][305]["VERSION132"]
		}
		else
		{
			if (r2 === 4)
			{
				ACCU = Scope[1][305]["VERSION4"]
			}
			else
			{
				if (r2 === 5)
				{
					ACCU = Scope[1][305]["VERSION5"]
				}
				else
				{
					ACCU = Scope[1][305]["VERSION3"]
				}
			}
		}
	}
	r17 = ACCU
	ACCU = r15(r17)
	ACCU = r7 == null
	if (!r7 == null)
	{
		ACCU = Scope[1][305]["USERNAME_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r14 = (0 | ACCU)
	ACCU = r8 == null
	r15 = r14
	if (!r8 == null)
	{
		ACCU = Scope[1][305]["PASSWORD_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r14 = (r15 | ACCU)
	r15 = r14
	if (r3)
	ACCU = r3["retain"]
		&& (r3["retain"])
	{
		ACCU = Scope[1][305]["WILL_RETAIN_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r14 = (r15 | ACCU)
	r15 = r14
	if (r3)
	ACCU = r3["qos"]
		&& (r3["qos"])
	{
		r16 = r3["qos"]
		ACCU = (r16 << Scope[1][305]["WILL_QOS_SHIFT"])
	}
	else
	{
		ACCU = 0
	}
	r14 = (r15 | ACCU)
	r15 = r14
	ACCU = r3
	if (r3)
	{
		ACCU = Scope[1][305]["WILL_FLAG_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r14 = (r15 | ACCU)
	r15 = r14
	ACCU = r4
	if (r4)
	{
		ACCU = Scope[1][305]["CLEAN_SESSION_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r14 = (r15 | ACCU)
	r15 = a1[<undefined]
	[0][0] = r14
	r17 = Scope[1][306]["from"]([0])
	ACCU = r15(r17)
	ACCU = Scope[1][316](a1, r5)
	if (r2 === 5)
	{
		r15 = r11[<undefined]
		ACCU = r15()
	}
	ACCU = Scope[1][337](a1, r6)
	if (r3)
	{
		if (r2 === 5)
		{
			r15 = r12[<undefined]
			ACCU = r15()
		}
		r17 = r3["topic"]
		ACCU = Scope[1][332](a1, r17)
		r17 = r3["payload"]
		ACCU = Scope[1][337](a1, r17)
	}
	if (!(r7 == null))
	{
		ACCU = Scope[1][337](a1, r7)
	}
	if (!(r8 == null))
	{
		ACCU = Scope[1][337](a1, r8)
	}
	return true
}
function func_unknown_178678(a0)
{
	r0 = a0["uncork"]
	ACCU = r0()
	return undefined
}
function func_unknown_177945(a0, a1, a2)
{
	r1 = "generate called"
	ACCU = Scope[1][310](r1)
	if (a1["cork"])
	{
		r0 = a1["cork"]
		ACCU = r0()
		ACCU = Scope[1][309](Scope[1][318], a1)
	}
	if (Scope[1][317])
	{
		Scope[1][317] = false
		ACCU = Scope[1][313]()
	}
	r1 = "generate: packet.cmd: %s"
	r2 = a0["cmd"]
	ACCU = Scope[1][310](r1, r2)
	r0 = a0["cmd"]
	CASE_1 = r0 === "connack"
	CASE_2 = r0 === "publish"
	CASE_3 = r0 === "puback"
	CASE_4 = r0 === "pubrec"
	CASE_5 = r0 === "pubrel"
	CASE_6 = r0 === "pubcomp"
	CASE_7 = r0 === "subscribe"
	CASE_8 = r0 === "suback"
	CASE_9 = r0 === "unsubscribe"
	CASE_10 = r0 === "unsuback"
	CASE_11 = r0 === "pingreq"
	CASE_12 = r0 === "pingresp"
	CASE_13 = r0 === "disconnect"
	CASE_14 = r0 === "auth"
	switch ()
	case r0 === "connect":
	{
		return Scope[1][319](a0, a1)
	}
	case CASE_1:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][320](r1, r2, r3)
	}
	case CASE_2:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][321](r1, r2, r3)
	}
	case CASE_3:
	case CASE_4:
	case CASE_5:
	case CASE_6:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][322](r1, r2, r3)
	}
	case CASE_7:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][323](r1, r2, r3)
	}
	case CASE_8:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][324](r1, r2, r3)
	}
	case CASE_9:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][325](r1, r2, r3)
	}
	case CASE_10:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][326](r1, r2, r3)
	}
	case CASE_11:
	case CASE_12:
	{
		return Scope[1][327](a0, a1)
	}
	case CASE_13:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][328](r1, r2, r3)
	}
	case CASE_14:
	{
		r1 = a0
		r2 = a1
		r3 = a2
		return Scope[1][329](r1, r2, r3)
	}
	default:
	{}
	r0 = a1["destroy"]
	r3 = "Unknown command"
	ACCU = Error
	r2 = new Error(r3)
	ACCU = r0(r2)
	return false
}
function func_unknown_177197(a0, a1, a2, a3)
{
	r3 = Scope[1]
	Scope[1367][5] = a0
	Scope[1367][4] = a1
	Scope[1367][3] = a2
	Scope[1367][2] = a3
	r2 = unmapped(a0)
	if (!typeof(Scope[1367][5]) == "function")
	{
		r5 = "\"callback\" argument must be a function"
		ACCU = TypeError
		throw new TypeError(r5)
	}
	r0 = r2["length"]
	r4 = r0
	CASE_2 = r4 === 2
	CASE_3 = r4 === 3
	CASE_4 = r4 === 4
	switch ()
	case r0 === 0:
	case r4 === 1:
	{
		return process["nextTick"](Scope[1367][5])
	}
	case CASE_2:
	{
		return process["nextTick"](func_unknown_177410)
	}
	case CASE_3:
	{
		return process["nextTick"](func_unknown_177469)
	}
	case CASE_4:
	{
		return process["nextTick"](func_unknown_177530)
	}
	default:
	{}
	r5 = (r0 - 1)
	ACCU = Array
	Scope[1367][6] = new Array(r5)
	r1 = 0
	while (true)
	{
		if (!r1 < Scope[1367][6]["length"]) break
		r5 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		Scope[1367][6][r5] = r2[r1]
	}
	return process["nextTick"](func_unknown_177651)
}
function func_unknown_177651()
{
	ACCU = Scope[1367][5]["apply"](null, Scope[1367][6])
	return undefined
}
function func_unknown_177530()
{
	ACCU = Scope[1367][5][<invalid-map:6c6c6163](null, Scope[1367][4], Scope[1367][3], Scope[1367][2])
	return undefined
}
function func_unknown_177469()
{
	ACCU = Scope[1367][5][<invalid-map:6c6c6163](null, Scope[1367][4], Scope[1367][3])
	return undefined
}
function func_unknown_177410()
{
	ACCU = Scope[1367][5][<invalid-map:6c6c6163](null, Scope[1367][4])
	return undefined
}
function func_unknown_176818(a0)
{
	r0 = Scope[1][300]["allocUnsafe"](4)
	r1 = r0["writeUInt32BE"]
	ACCU = r1(a0, 0)
	return r0
}
function func_unknown_176641(a0)
{
	r0 = 0
	r1 = 0
	r2 = Scope[1][300]["allocUnsafe"](4)
	while (true)
	{
		r0 = ((a0 % 128) | 0)
		a0 = ((a0 / 128) | 0)
		if (a0 > 0)
		{
			r0 = (r0 | 128)
		}
		r3 = r2["writeUInt8"]
		r6 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		ACCU = r3(r0, r6)
		if (!a0 > 0) break
		if (!r1 < 4) break
	}
	if (a0 > 0)
	{
		r1 = 0
	}
	ACCU = Scope[1][303]
	if (Scope[1][303])
	{
		r3 = r2[<invalid-map:61627573]
		ACCU = r3(0, r1)
	}
	else
	{
		r3 = r2[<invalid-map:63696c73]
		ACCU = r3(0, r1)
	}
	return ACCU
}
function func_unknown_176594()
{
	r0 = 0
	while (true)
	{
		if (!r0 < Scope[1][301]) break
		Scope[1][302][r0] = Scope[1][304](r0)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_176501(a0)
{
	r0 = Scope[1][300]["allocUnsafe"](2)
	r1 = r0["writeUInt8"]
	r3 = (a0 >> 8)
	ACCU = r1(r3, 0)
	r1 = r0["writeUInt8"]
	r3 = (a0 & 255)
	ACCU = r1(r3, 1)
	return r0
}
function func_unknown_159717()
{
	if (!Scope[1][295])
	{
		Scope[1][295] = 1
		ACCU = func_unknown_159745(Scope[1][294], Scope[1][294][<invalid-map:6f707865])
	}
	return Scope[1][294][<invalid-map:6f707865]
}
function func_unknown_159745(a0, a1)
{
	r8 = Scope[1]
	Scope[1368][3] = a0
	Scope[1368][2] = a1
	Scope[1368][4] = null
	Scope[1368][5] = null
	Scope[1368][6] = func_unknown_161023
	Scope[1368][4] = Scope[1][24]
	Scope[1368][5] = Scope[1][20]
	Scope[1368][2]["init"] = func_unknown_161287
	Scope[1368][2][<invalid-map:676f6c] = func_unknown_161098
	Scope[1368][2]["formatArgs"] = func_unknown_160779
	Scope[1368][2]["save"] = func_unknown_161188
	Scope[1368][2][<invalid-map:64616f6c] = func_unknown_161249
	Scope[1368][2]["useColors"] = func_unknown_160684
	r13 = "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
	Scope[1368][2]["destroy"] = Scope[1368][5]["deprecate"](func_unknown_159853, r13)
	Scope[1368][2]["colors"] = [6, 2, 3, 4, 5, 1]
	try
	{
		r7 = Scope[1][170]()
		if (Scope[1][170]())
		{
			if (!r7["stderr"])
			{
				r10 = r7
				r10 = r10["level"]
				if (r10 >= 2)
				{
					Scope[1368][2]["colors"] = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
					ACCU = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
				}
			}
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	r12 = Object["keys"](process["env"])
	r11 = r12[<invalid-map:746c6966]
	r11 = r11(func_unknown_160402)
	r10 = r11[<invalid-map:75646572]
	r13 = {}
	Scope[1368][2]["inspectOpts"] = r10(func_unknown_160432, r13)
	r10 = Scope[1][292]()
	Scope[1368][3][<invalid-map:6f707865] = r10(Scope[1368][2])
	Scope[1368][3][<invalid-map:6f707865]["formatters"]["o"] = func_unknown_161470
	Scope[1368][3][<invalid-map:6f707865]["formatters"]["O"] = func_unknown_161601
	return undefined
}
function func_unknown_161601(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r3 = this["inspectOpts"]
	return Scope[1368][5]["inspect"](a0, r3)
}
function func_unknown_161470(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r6 = this["inspectOpts"]
	r3 = Scope[1368][5]["inspect"](a0, r6)
	r2 = r3[<invalid-map:696c7073]
	r4 = "\n"
	r2 = r2(r4)
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_161565)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ""
	return r0(r2)
}
function func_unknown_161565(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_160432(a0, a1)
{
	r4 = a1[<invalid-map:73627573]
	r4 = r4(6)
	r3 = r4[<invalid-map:6f4c6f74]
	r3 = r3()
	r2 = r3[<invalid-map:6c706572]
	r4 = /_([a-z])/g
	r0 = r2(r4, func_unknown_160497)
	r1 = process["env"][a1]
	r3 = /^(yes|on|true|enabled)$/i
	r2 = r3[<invalid-map:74736574]
	if (r2(process["env"][a1]))
	{
		r1 = true
	}
	else
	{
		r3 = /^(no|off|false|disabled)$/i
		r2 = r3[<invalid-map:74736574]
		if (r2(r1))
		{
			r1 = false
		}
		else
		{
			if (r1 === "null")
			{
				r1 = null
			}
			else
			{
				r1 = Number(r1)
			}
		}
	}
	a0[r0] = r1
	return a0
}
function func_unknown_160497(a0, a1)
{
	r0 = a1[<invalid-map:70556f74]
	return r0()
}
function func_unknown_160402(a0)
{
	r1 = /^debug_/i
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_159853()
{
	return undefined
}
function func_unknown_161287(a0)
{
	a0["inspectOpts"] = {}
	r0 = Object["keys"](Scope[1368][2]["inspectOpts"])
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = a0["inspectOpts"]
		r3 = r0[r1]
		r2[r3] = Scope[1368][2]["inspectOpts"][r0[r1]]
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_161249()
{
	return process["env"]["DEBUG"]
}
function func_unknown_161188(a0)
{
	if (a0)
	{
		process["env"]["DEBUG"] = a0
		ACCU = a0
	}
	else
	{
		delete process["env"]["DEBUG"]
	}
	return undefined
}
function func_unknown_161098()
{
	r1 = ...
	r0 = ...
	r7 = r1
	r4 = Scope[1368][5]["formatWithOptions"].call(Scope[1368][5], Scope[1368][2]["inspectOpts"], ...r7)
	r4 = (r4 + "\n")
	return process["stderr"][<undefined](r4)
}
function func_unknown_161023()
{
	ACCU = Scope[1368][2]["inspectOpts"]["hideDate"]
	if (Scope[1368][2]["inspectOpts"]["hideDate"])
	{
		ACCU = ""
	}
	else
	{
		r1 = new Date(Scope[1368][2]["inspectOpts"])
		r0 = r1[<invalid-map:53496f74]
		r0 = r0()
		ACCU = (r0 + "")
	}
	return ACCU
}
function func_unknown_160779(a0)
{
	r0 = this["namespace"]
	r1 = this["useColors"]
	if (this["useColors"])
	{
		r2 = this[<invalid-map:6f6c6f63]
		r5 = "\x1b[3"
		ACCU = r2 < 8
		if (r2 < 8)
		{
			ACCU = r2
		}
		else
		{
			r6 = "8;5;"
			ACCU = (r6 + r2)
		}
		r3 = (r5 + ACCU)
		r5 = ""
		r5 = (r5 + String(r3))
		r5 = (r5 + ";1m")
		r5 = (r5 + String(r0))
		r4 = (r5 + " \x1b[0m")
		r10 = a0[0]
		r9 = r10[<invalid-map:696c7073]
		r11 = "\n"
		r9 = r9(r11)
		r8 = r9[<invalid-map:6e696f6a]
		r10 = "\n"
		r10 = (r10 + r4)
		a0[0] = (r4 + r8(r10))
		r5 = a0[<invalid-map:68737570]
		r7 = (r3 + "m+")
		r10 = this["diff"]
		r7 = (r7 + Scope[1368][3][<invalid-map:6f707865]["humanize"](r10))
		r7 = (r7 + "\x1b[0m")
		ACCU = r5(r7)
	}
	else
	{
		r7 = Scope[1368][6]()
		r7 = (r7 + r0)
		r7 = (r7 + "")
		a0[0] = (r7 + a0[0])
	}
	return undefined
}
function func_unknown_160684()
{
	r0 = "colors"
	ACCU = r0 in Scope[1368][2]["inspectOpts"]
	if (r0 in Scope[1368][2]["inspectOpts"])
	{
		ACCU = Scope[1368][2]["inspectOpts"]["colors"]
		//ToBoolean
	}
	else
	{
		ACCU = Scope[1368][4]["isatty"](process["stderr"]["fd"])
	}
	return ACCU
}
function func_unknown_157227()
{
	if (!Scope[1][293])
	{
		Scope[1][293] = 1
		ACCU = func_unknown_157255(Scope[1][289], Scope[1][289][<invalid-map:6f707865])
	}
	return Scope[1][289][<invalid-map:6f707865]
}
function func_unknown_157255(a0, a1)
{
	r6 = Scope[1]
	Scope[1369][3] = a0
	Scope[1369][2] = a1
	Scope[1369][2]["formatArgs"] = func_unknown_158876
	Scope[1369][2]["save"] = func_unknown_159252
	Scope[1369][2][<invalid-map:64616f6c] = func_unknown_159339
	Scope[1369][2]["useColors"] = func_unknown_158154
	Scope[1369][2]["storage"] = func_unknown_159469()
	Scope[1369][2]["destroy"] = func_unknown_157333()
	Scope[1369][2]["colors"] = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"]
	ACCU = console[<invalid-map:75626564]
	if (!console[<invalid-map:75626564])
	{
		ACCU = console[<invalid-map:676f6c]
		if (!console[<invalid-map:676f6c])
		{
			ACCU = func_unknown_159234
		}
	}
	Scope[1369][2][<invalid-map:676f6c] = ACCU
	r8 = Scope[1][292]()
	Scope[1369][3][<invalid-map:6f707865] = r8(Scope[1369][2])
	Scope[1369][3][<invalid-map:6f707865]["formatters"]["j"] = func_unknown_159564
	return undefined
}
function func_unknown_159564(a0)
{
	r0 = <context>
	try
	{
		return <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1369]
	r2 = "[UnexpectedJSONParseError]:"
	return (r2 + Scope[1370][2]["message"])
}
function func_unknown_159234()
{
	return undefined
}
function func_unknown_157333()
{
	r0 = Scope[1369]
	Scope[1371][2] = null
	Scope[1371][2] = false
	return func_unknown_157353
}
function func_unknown_157353()
{
	if (!Scope[1371][2])
	{
		Scope[1371][2] = true
	}
	return undefined
}
function func_unknown_159469()
{
	r0 = <context>
	try
	{
		return <undefined
	}
	catch {}
	ACCU = null
	return undefined
}
function func_unknown_159339()
{
	r0 = undefined
	try
	{
		r4 = <invalid-map:75626564
		r0 = Scope[1369][2]["storage"]["getItem"](r4)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (!(r0))
	{
		r1 = typeof(process)
		if (r1 < "u")
		{
			r1 = "env"
			if (r1 in process)
			{
				r0 = process["env"]["DEBUG"]
			}
		}
	}
	return r0
}
function func_unknown_159252(a0)
{
	try
	{
		if (a0)
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1369][2]["storage"]["setItem"](r3, a0)
		}
		else
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1369][2]["storage"]["removeItem"](r3)
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	return undefined
}
function func_unknown_158876(a0)
{
	r1 = Scope[1369]
	Scope[1372][2] = null
	Scope[1372][3] = null
	ACCU = this["useColors"]
	r2 = a0
	if (this["useColors"])
	{
		ACCU = "%c"
	}
	else
	{
		ACCU = ""
	}
	r4 = ACCU
	r4 = (r4 + this["namespace"])
	ACCU = this["useColors"]
	if (this["useColors"])
	{
		ACCU = " %c"
	}
	else
	{
		ACCU = ""
	}
	r4 = (r4 + ACCU)
	r4 = (r4 + a0[0])
	ACCU = this["useColors"]
	if (this["useColors"])
	{
		ACCU = "%c"
	}
	else
	{
		ACCU = ""
	}
	r4 = (r4 + ACCU)
	r4 = (r4 + "+")
	r7 = this["diff"]
	r2[0] = (r4 + Scope[1369][3][<invalid-map:6f707865]["humanize"](r7))
	if (!this["useColors"])
	{
		return undefined
	}
	r2 = "color:"
	r0 = (r2 + this[<invalid-map:6f6c6f63])
	r2 = a0[<invalid-map:696c7073]
	r7 = "color: inherit"
	r3 = a0
	r6 = r0
	ACCU = r2(1, 0, r6, r7)
	Scope[1372][2] = 0
	Scope[1372][3] = 0
	r3 = a0[0]
	r2 = r3[<invalid-map:6c706572]
	r4 = /%[a-zA-Z%]/g
	ACCU = r2(r4, func_unknown_159145)
	r2 = a0[<invalid-map:696c7073]
	r3 = a0
	r6 = r0
	ACCU = r2(Scope[1372][3], 0, r6)
	return undefined
}
function func_unknown_159145(a0)
{
	if (!(a0 === "%%"))
	{
		Scope[1372][2]++
		Scope[1372][2] = Scope[1372][2]
		if (a0 === "%c")
		{
			ACCU = Scope[1372][3]
			Scope[1372][3] = Scope[1372][2]
		}
	}
	return undefined
}
function func_unknown_158154()
{
	r1 = typeof(<undefined)
	if (r1 < "u")
	{
		if (<undefined["process"])
		{
			if (<undefined["process"]["type"] === "renderer")
				|| (<undefined["process"]["__nwjs"])
			{
				return true
			}
		}
	}
	r1 = typeof(<undefined)
	if (r1 < "u")
	{
		if (<undefined["userAgent"])
		{
			r2 = <undefined["userAgent"][<invalid-map:6f4c6f74]()
			r1 = r2[<invalid-map:6374616d]
			r3 = /(edge|trident)\/(\d+)/
			if (r1(r3))
			{
				return false
			}
		}
	}
	r0 = undefined
	r1 = typeof(<undefined)
	ACCU = r1 < "u"
	if (r1 < "u")
	{
		ACCU = <undefined[<undefined]
		if (<undefined[<undefined])
		{
			if (<undefined[<undefined]["style"])
			{
				ACCU = <undefined[<undefined]["style"]["WebkitAppearance"]
			}
		}
	}
	if (!ACCU)
	{
		r1 = typeof(<undefined)
		ACCU = r1 < "u"
		if (r1 < "u")
		{
			ACCU = <undefined["console"]
			if (<undefined["console"])
			{
				if (!<undefined["console"]["firebug"])
				{
					if (<undefined["console"]["exception"])
					{
						ACCU = <undefined["console"][<invalid-map:6c626174]
					}
				}
			}
		}
		if (!ACCU)
		{
			r1 = typeof(<undefined)
			ACCU = r1 < "u"
			if (r1 < "u")
			{
				ACCU = <undefined["userAgent"]
				if (<undefined["userAgent"])
				{
					r2 = <undefined["userAgent"][<invalid-map:6f4c6f74]()
					r1 = r2[<invalid-map:6374616d]
					r3 = /firefox\/(\d+)/
					r0 = r1(r3)
					if (r1(r3))
					{
						r2 = r0[1]
						r1 = <invalid-map:73726170(r2, 10)
						ACCU = r1 >= 31
					}
				}
			}
			if (!ACCU)
			{
				r1 = typeof(<undefined)
				if (r1 < "u")
				{
					if (<undefined["userAgent"])
					{
						r2 = <undefined["userAgent"][<invalid-map:6f4c6f74]()
						r1 = r2[<invalid-map:6374616d]
						r3 = /applewebkit\/(\d+)/
						ACCU = r1(r3)
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_155265()
{
	if (Scope[1][291])
	{
		return Scope[1][290]
	}
	Scope[1][291] = 1
	Scope[1][290] = func_unknown_155299
	return Scope[1][290]
}
function func_unknown_155299(a0)
{
	r6 = Scope[1]
	Scope[1373][2] = a0
	Scope[1373][3] = func_unknown_155628
	Scope[1373][4] = func_unknown_156352
	Scope[1373][5] = func_unknown_157009
	Scope[1373][3][<invalid-map:75626564] = Scope[1373][3]
	Scope[1373][3]["default"] = Scope[1373][3]
	Scope[1373][3]["coerce"] = func_unknown_157101
	Scope[1373][3]["disable"] = func_unknown_156713
	Scope[1373][3]["enable"] = func_unknown_156441
	Scope[1373][3]["enabled"] = func_unknown_156818
	Scope[1373][3]["humanize"] = Scope[1][159]()
	Scope[1373][3]["destroy"] = func_unknown_157162
	r8 = Object["keys"](Scope[1373][2])
	r7 = r8[<invalid-map:45726f66]
	ACCU = r7(func_unknown_155422)
	Scope[1373][3]["names"] = []
	Scope[1373][3]["skips"] = []
	Scope[1373][3]["formatters"] = {}
	Scope[1373][3]["selectColor"] = func_unknown_155486
	r9 = Scope[1373][3][<invalid-map:64616f6c]()
	ACCU = Scope[1373][3]["enable"](r9)
	return Scope[1373][3]
}
function func_unknown_155422(a0)
{
	Scope[1373][3][a0] = Scope[1373][2][a0]
	return undefined
}
function func_unknown_157162()
{
	return undefined
}
function func_unknown_157101(a0)
{
	ACCU = a0 instanceof Error
	if (a0 instanceof Error)
	{
		ACCU = a0["stack"]
		if (!a0["stack"])
		{
			ACCU = a0["message"]
		}
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_157009(a0)
{
	r2 = a0["toString"]
	r2 = r2()
	r1 = r2[<invalid-map:73627573]
	r4 = a0["toString"]
	r4 = r4()
	r4 = (r4["length"] - 2)
	r1 = r1(2, r4)
	r0 = r1[<invalid-map:6c706572]
	r2 = /\.\*\?$/
	r3 = "*"
	return r0(r2, r3)
}
function func_unknown_156818(a0)
{
	r2 = a0[(a0["length"] - 1)]
	if (r2 === "*")
	{
		return true
	}
	r0 = undefined
	r1 = undefined
	r0 = 0
	r1 = Scope[1373][3]["skips"]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (!Scope[1373][3]["skips"][r0][<invalid-map:74736574](a0)) continue
		return false
		r0++
		r0 = r0
	}
	r0 = 0
	r1 = Scope[1373][3]["names"]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (!Scope[1373][3]["names"][r0][<invalid-map:74736574](a0)) continue
		return true
		r0++
		r0 = r0
	}
	return false
}
function func_unknown_156713()
{
	r2 = Array.from(Scope[1373][3]["names"][<invalid-map:70616d](Scope[1373][5]))
	r3 = r2["length"]
	r5 = Scope[1373][3]["skips"][<invalid-map:70616d](Scope[1373][5])
	r4 = r5[<invalid-map:70616d]
	r6 = r4(func_unknown_156765)
	r5 = GetIterator(r6)
	r4 = r5["next"]
	while (true)
	{
		r6 = r4()
		if (r6["done"]) break
		r2[r3] = r6["value"]
		r3++
		r3 = r3
	}
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ","
	r0 = r1(r3)
	r3 = ""
	ACCU = Scope[1373][3]["enable"](r3)
	return r0
}
function func_unknown_156765(a0)
{
	r0 = "-"
	return (r0 + a0)
}
function func_unknown_156441(a0)
{
	ACCU = Scope[1373][3]["save"](a0)
	Scope[1373][3]["namespaces"] = a0
	Scope[1373][3]["names"] = []
	Scope[1373][3]["skips"] = []
	r0 = undefined
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = a0
	}
	else
	{
		ACCU = ""
	}
	r4 = ACCU
	r3 = r4[<invalid-map:696c7073]
	r5 = /[\s,]+/
	r1 = r3(r5)
	r2 = r1["length"]
	r0 = 0
	while (true)
	{
		if (!r0 < r2) break
		if (!r1[r0]) continue
		r4 = r1[r0]
		r3 = r4[<invalid-map:6c706572]
		r5 = /\*/g
		r6 = ".*?"
		a0 = r3(r5, r6)
		r3 = a0[0]
		if (r3 === "-")
		{
			r6 = "^"
			r7 = a0[<invalid-map:63696c73]
			r6 = (r6 + r7(1))
			r6 = (r6 + "$")
			ACCU = RegExp
			r5 = new RegExp(r6)
			ACCU = Scope[1373][3]["skips"][<invalid-map:68737570](r5)
			continue
		}
		r6 = "^"
		r6 = (r6 + a0)
		r6 = (r6 + "$")
		ACCU = RegExp
		r5 = new RegExp(r6)
		ACCU = Scope[1373][3]["names"][<invalid-map:68737570](r5)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_156352(a0, a1)
{
	r2 = this["namespace"]
	ACCU = typeof(a1) == "undefined"
	if (typeof(a1) == "undefined")
	{
		ACCU = ":"
	}
	else
	{
		ACCU = a1
	}
	r2 = (r2 + ACCU)
	r2 = (r2 + a0)
	r0 = Scope[1373][3](r2)
	r0[<invalid-map:676f6c] = this[<invalid-map:676f6c]
	return r0
}
function func_unknown_155628(a0)
{
	r0 = Scope[1373]
	Scope[1374][2] = a0
	Scope[1374][3] = null
	Scope[1374][4] = null
	Scope[1374][5] = null
	Scope[1374][6] = null
	Scope[1374][7] = func_unknown_155659
	Scope[1374][3] = undefined
	Scope[1374][4] = null
	Scope[1374][5] = undefined
	Scope[1374][6] = undefined
	Scope[1374][7]["namespace"] = Scope[1374][2]
	Scope[1374][7]["useColors"] = Scope[1373][3]["useColors"]()
	Scope[1374][7][<invalid-map:6f6c6f63] = Scope[1373][3]["selectColor"](Scope[1374][2])
	Scope[1374][7]["extend"] = Scope[1373][4]
	Scope[1374][7]["destroy"] = Scope[1373][3]["destroy"]
	r4 = "enabled"
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_156219
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_156292
	ACCU = Object["defineProperty"](Scope[1374][7], r4, {"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value})
	if (typeof(Scope[1373][3]["init"]) == "function")
	{
		ACCU = Scope[1373][3]["init"](Scope[1374][7])
	}
	return Scope[1374][7]
}
function func_unknown_156292(a0)
{
	ACCU = Scope[1374][4]
	Scope[1374][4] = a0
	return undefined
}
function func_unknown_156219()
{
	ACCU = Scope[1374][4]
	if (!Scope[1374][4] == null)
	{
		ACCU = Scope[1374][4]
	}
	else
	{
		if (!(Scope[1374][5] === Scope[1373][3]["namespaces"]))
		{
			Scope[1374][5] = Scope[1373][3]["namespaces"]
			r0 = Scope[1373][3]["enabled"](Scope[1374][2])
			ACCU = Scope[1374][6]
			Scope[1374][6] = r0
		}
		ACCU = Scope[1374][6]
	}
	return ACCU
}
function func_unknown_155659()
{
	r3 = Scope[1374]
	r0 = ...
	Scope[1375][2] = null
	Scope[1375][2] = r0
	r4 = Scope[1375]
	Scope[1376][2] = null
	Scope[1376][3] = null
	if (!Scope[1374][7]["enabled"])
	{
		return undefined
	}
	Scope[1376][2] = Scope[1374][7]
	r6 = new Date(r0)
	r1 = Number(r6)
	ACCU = Scope[1374][3]
	r5 = r1
	if (!Scope[1374][3])
	{
		ACCU = r1
	}
	r2 = (r5 - ACCU)
	Scope[1376][2]["diff"] = r2
	Scope[1376][2]["prev"] = Scope[1374][3]
	Scope[1376][2]["curr"] = r1
	Scope[1374][3] = r1
	Scope[1375][2][0] = Scope[1373][3]["coerce"](Scope[1375][2][0])
	if (!(typeof(Scope[1375][2][0]) == "string"))
	{
		r7 = "%O"
		ACCU = Scope[1375][2][<invalid-map:68736e75](r7)
	}
	Scope[1376][3] = 0
	r9 = /%([a-zA-Z%])/g
	Scope[1375][2][0] = Scope[1375][2][0][<invalid-map:6c706572](r9, func_unknown_155859)
	ACCU = Scope[1373][3]["formatArgs"][<invalid-map:6c6c6163](Scope[1376][2], Scope[1375][2])
	ACCU = Scope[1376][2][<invalid-map:676f6c]
	if (!Scope[1376][2][<invalid-map:676f6c])
	{
		ACCU = Scope[1373][3][<invalid-map:676f6c]
	}
	r6 = ACCU
	r5 = r6["apply"]
	ACCU = r5(Scope[1376][2], Scope[1375][2])
	ACCU = Scope[1375]
	return undefined
}
function func_unknown_155859(a0, a1)
{
	if (a0 === "%%")
	{
		return "%"
	}
	Scope[1376][3]++
	Scope[1376][3] = Scope[1376][3]
	if (typeof(Scope[1373][3]["formatters"][a1]) == "function")
	{
		a0 = Scope[1373][3]["formatters"][a1][<invalid-map:6c6c6163](Scope[1376][2], Scope[1375][2][Scope[1376][3]])
		ACCU = Scope[1375][2][<invalid-map:696c7073](Scope[1376][3], 1)
		Scope[1376][3]--
		Scope[1376][3] = Scope[1376][3]
	}
	return a0
}
function func_unknown_155486(a0)
{
	r0 = 0
	r1 = 0
	while (true)
	{
		if (!r1 < a0["length"]) break
		r2 = (r0 << 5)
		r2 = (r2 - r0)
		r3 = a0[<invalid-map:72616863]
		r0 = (r2 + r3(r1))
		r0 = ((r2 + r3(r1)) | 0)
		r1++
		r1 = r1
	}
	r3 = <invalid-map:6874614d[<invalid-map:736261](r0)
	return Scope[1373][3]["colors"][(r3 % Scope[1373][3]["colors"]["length"])]
}
function func_unknown_148486(a0)
{
	if (!this instanceof Scope[1][288])
	{
		ACCU = Scope[1][288]
		return new Scope[1][288](Scope[1][288])
	}
	if (typeof(a0) == "function")
	{
		r0 = Scope[1]
		Scope[1377][2] = null
		this["_callback"] = a0
		Scope[1377][2] = func_unknown_148591["bind"](this)
		r1 = this["on"]
		r3 = "pipe"
		ACCU = r1(r3, func_unknown_148687)
		r1 = this["on"]
		r3 = "unpipe"
		ACCU = r1(r3, func_unknown_148734)
		a0 = null
		ACCU = Scope[1]
	}
	ACCU = Scope[1][287]["_init"][<invalid-map:6c6c6163](this, a0)
	ACCU = Scope[1][286][<invalid-map:6c6c6163](this)
	return undefined
}
function func_unknown_148734(a0)
{
	r0 = a0["removeListener"]
	r2 = "error"
	ACCU = r0(r2, Scope[1377][2])
	return undefined
}
function func_unknown_148687(a0)
{
	r0 = a0["on"]
	r2 = "error"
	ACCU = r0(r2, Scope[1377][2])
	return undefined
}
function func_unknown_148591(a0)
{
	if (this["_callback"])
	{
		r0 = this["_callback"]
		ACCU = r0(a0)
		this["_callback"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_143931(a0)
{
	if (!this instanceof Scope[1][285])
	{
		ACCU = Scope[1][285]
		return new Scope[1][285](Scope[1][285])
	}
	ACCU = Scope[1][285]["_init"][<invalid-map:6c6c6163](this, a0)
	return undefined
}
function func_unknown_143397()
{
	if (!Scope[1][282])
	{
		Scope[1][282] = 1
		if (typeof(Object[<invalid-map:61657263]) == "function")
		{
			Scope[1][281][<invalid-map:6f707865] = func_unknown_143469
			ACCU = func_unknown_143469
		}
		else
		{
			Scope[1][281][<invalid-map:6f707865] = func_unknown_143616
			ACCU = func_unknown_143616
		}
	}
	return Scope[1][281][<invalid-map:6f707865]
}
function func_unknown_143616(a0, a1)
{
	if (a1)
	{
		a0["super_"] = a1
		func_unknown_143653["prototype"] = a1["prototype"]
		ACCU = func_unknown_143653
		a0["prototype"] = new func_unknown_143653(func_unknown_143653)
		r1 = a0["prototype"]
		r1["constructor"] = a0
	}
	return undefined
}
