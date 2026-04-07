function func_unknown_60890(a0)
{
	if (!a0)
	{
		r1 = Scope[1][185](this)
		ACCU = Scope[1][186](r1)
	}
	return undefined
}
function func_unknown_60846()
{
	r0 = Scope[1][185](this)
	return !(r0["canceled"])
}
function func_unknown_60717(a0)
{
	if (!a0)
	{
		return undefined
	}
	r0 = Scope[1][185](this)
	r0["stopped"] = true
	r1 = r0[<undefined]
	if (typeof(r1["cancelBubble"]) == "boolean")
	{
		r1 = r0[<undefined]
		r1["cancelBubble"] = true
		ACCU = true
	}
	return undefined
}
function func_unknown_60673()
{
	r0 = Scope[1][185](this)
	return r0["stopped"]
}
function func_unknown_60625()
{
	r0 = Scope[1][185](this)
	return r0["eventTarget"]
}
function func_unknown_60581()
{
	r0 = Scope[1][185](this)
	return r0[<invalid-map:656d6974]
}
function func_unknown_60532()
{
	r0 = Scope[1][185](this)
	r0 = r0[<undefined]
	//ToBoolean
	return r0["composed"]
}
function func_unknown_60491()
{
	r0 = Scope[1][185](this)
	return r0["canceled"]
}
function func_unknown_60402()
{
	r0 = Scope[1][185](this)
	r0 = r0[<undefined]
	//ToBoolean
	return r0["cancelable"]
}
function func_unknown_60353()
{
	r0 = Scope[1][185](this)
	r0 = r0[<undefined]
	//ToBoolean
	return r0["bubbles"]
}
function func_unknown_60024()
{
	r0 = Scope[1][185](this)
	return r0["eventPhase"]
}
function func_unknown_59997()
{
	return 3
}
function func_unknown_59966()
{
	return 2
}
function func_unknown_59940()
{
	return 1
}
function func_unknown_59908()
{
	return 0
}
function func_unknown_59797()
{
	r0 = Scope[1][185](this)
	return r0["currentTarget"]
}
function func_unknown_59748()
{
	r0 = Scope[1][185](this)
	return r0["eventTarget"]
}
function func_unknown_59707()
{
	r0 = Scope[1][185](this)
	r0 = r0[<undefined]
	return r0["type"]
}
function func_unknown_60920()
{
	return undefined
}
function func_unknown_60454()
{
	r1 = Scope[1][185](this)
	ACCU = Scope[1][186](r1)
	return undefined
}
function func_unknown_60198()
{
	r0 = Scope[1][185](this)
	r0["stopped"] = true
	r0["immediateStopped"] = true
	r1 = r0[<undefined]
	if (typeof(r1["stopImmediatePropagation"]) == "function")
	{
		r2 = r0[<undefined]
		r1 = r2["stopImmediatePropagation"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_60070()
{
	r0 = Scope[1][185](this)
	r0["stopped"] = true
	r1 = r0[<undefined]
	if (typeof(r1["stopPropagation"]) == "function")
	{
		r2 = r0[<undefined]
		r1 = r2["stopPropagation"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_59843()
{
	r1 = Scope[1][185](this)
	r0 = r1["currentTarget"]
	ACCU = r1["currentTarget"] == null
	if (r1["currentTarget"] == null)
	{
		ACCU = []
	}
	else
	{
		[0][0] = r0
		ACCU = [0]
	}
	return ACCU
}
function func_unknown_57072()
{
	r0 = Scope[1]
	Scope[555][2] = this
	ACCU = Scope[555][2]["events"][<invalid-map:45726f66](func_unknown_57095)
	return undefined
}
function func_unknown_57095(a0)
{
	return Scope[555][2]["removeHandler"](a0)
}
function func_unknown_56980(a0)
{
	r0 = this["ipcMain"]
	if (!this["ipcMain"] == null)
	{
		r1 = r0["removeHandler"]
		ACCU = r1(a0)
	}
	r2 = this["events"]
	r1 = r2[<invalid-map:656c6564]
	ACCU = r1(a0)
	return undefined
}
function func_unknown_56885(a0, a1)
{
	r1 = Scope[1]
	Scope[556][2] = a1
	r0 = this["ipcMain"]
	ACCU = this["ipcMain"] == null
	if (this["ipcMain"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r0["handleOnce"]
		ACCU = r2(a0, func_unknown_56948)
	}
	return ACCU
}
function func_unknown_56948(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r4 = undefined
	r5 = r2
	return Scope[556][2].call(r4, ...r5)
}
function func_unknown_56777(a0, a1)
{
	r1 = Scope[1]
	Scope[557][2] = a1
	r3 = this["events"]
	r2 = r3["add"]
	ACCU = r2(a0)
	r0 = this["ipcMain"]
	ACCU = this["ipcMain"] == null
	if (this["ipcMain"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r2 = r0["handle"]
		ACCU = r2(a0, func_unknown_56856)
	}
	return ACCU
}
function func_unknown_56856(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r4 = undefined
	r5 = r2
	return Scope[557][2].call(r4, ...r5)
}
function func_unknown_56666(a0, a1)
{
	ACCU = this["ipcMain"]
	if (this["ipcMain"])
	{
		ACCU = this["mainWindow"]
	}
	if (!ACCU)
	{
		this["ipcMain"] = a0
		this["mainWindow"] = a1
		r1 = this["ipcMain"]
		r0 = r1["on"]
		r3 = this["onEvent"]
		ACCU = r0(Scope[1][174], r3)
	}
	return undefined
}
function func_unknown_56610()
{
	r2 = unmapped(a0)
	//FindNonDefaultConstructorOrConstruct
	r6 = r2
	r4 = <closure>
	r7 = r0
	r5 = r9
	if (!r8)
	{
		ACCU = r7
		r5 = new r5(...r6)
	}
	ACCU = this
	this = r5
	r6 = "events"
	r7 = new Set(r0)
	r5 = this
	ACCU = Scope[1][7](r5, r6, r7)
	return this
}
function func_unknown_56306()
{
	r6 = this["eventEmitter"]
	r5 = r6["eventNames"]
	r7 = r5()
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
			r2 = r12
			r4 = r2
			r13 = this["eventEmitter"]
			r12 = r13["removeAllListeners"]
			ACCU = r12(r2)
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
	r0 = this["ipcMain"]
	if (!this["ipcMain"] == null)
	{
		r5 = r0["removeAllListeners"]
		ACCU = r5(Scope[1][174])
	}
	r1 = this["electronAPI"]
	if (!this["electronAPI"] == null)
	{
		r5 = r1["offBridgeEvent"]
		r7 = this["onEvent"]
		ACCU = r5(r7)
	}
	this["ipcMain"] = undefined
	this["mainWindow"] = undefined
	this["electronAPI"] = undefined
	return undefined
}
function func_unknown_56263(a0, a1)
{
	r1 = this["eventEmitter"]
	r0 = r1["off"]
	ACCU = r0(a0, a1)
	return undefined
}
function func_unknown_56226(a0, a1)
{
	r1 = this["eventEmitter"]
	r0 = r1["once"]
	ACCU = r0(a0, a1)
	return undefined
}
function func_unknown_56190(a0, a1)
{
	r1 = this["eventEmitter"]
	r0 = r1["on"]
	ACCU = r0(a0, a1)
	return undefined
}
function func_unknown_56040(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	if (this["mainWindow"])
	{
		r4 = this["mainWindow"]
		r4 = r4["webContents"]
		r3 = r4["send"]
		r6 = r0
		r7 = r1
		ACCU = r3.call(r4, Scope[1][174], r6, ...r7)
		return undefined
	}
	r3 = typeof(<undefined)
	if (r3 < "u")
	{
		r5 = r0
		r6 = r1
		ACCU = <undefined["electronAPI"]["bridgeEmit"].call(<undefined["electronAPI"], r5, ...r6)
		return undefined
	}
	return undefined
}
function func_unknown_55860()
{
	Scope[558][2] = this
	r3 = "eventEmitter"
	r4 = new Scope[1][173](Scope[1])
	ACCU = Scope[1][7](Scope[558][2], r3, r4)
	r3 = "ipcMain"
	ACCU = Scope[1][7](Scope[558][2], r3)
	r3 = "mainWindow"
	ACCU = Scope[1][7](Scope[558][2], r3)
	r3 = "electronAPI"
	ACCU = Scope[1][7](Scope[558][2], r3)
	r3 = "onEvent"
	ACCU = Scope[1][7](Scope[558][2], r3, func_unknown_55976)
	return undefined
}
function func_unknown_55976(a0)
{
	r2 = ...
	r0 = a0
	r1 = r2
	r7 = GetIterator(r1)
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r5 = r2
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
			r14 = []
			if (!r8)
			{
				r15 = 0
				r8 = true
				while (true)
				{
					r13 = r6()
					if (r13["done"]) break
					r14[r15] = r13["value"]
					r15++
					r15 = r15
					r4 = r14
					r10 = -1
					r9 = -1
				}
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
	r7 = r3
	r8 = r4
	ACCU = Scope[558][2]["eventEmitter"]["emit"].call(Scope[558][2]["eventEmitter"], r7, ...r8)
	return undefined
}
function func_unknown_53031(a0)
{
	r1 = Scope[1]
	Scope[559][4] = func_unknown_53089
	Scope[559][5] = func_unknown_53178
	Scope[559][6] = func_unknown_53237
	Scope[559][7] = func_unknown_53493
	Scope[559][2] = Object["prototype"][<invalid-map:4f736168]
	Scope[559][3] = "~"
	if (Object[<invalid-map:61657263])
	{
		Scope[559][4]["prototype"] = Object[<invalid-map:61657263](null)
		r2 = new Scope[559][4](func_unknown_53566)
		if (!r2["__proto__"])
		{
			Scope[559][3] = false
		}
	}
	func_unknown_53566["prototype"]["eventNames"] = func_unknown_53639
	func_unknown_53566["prototype"]["listeners"] = func_unknown_53860
	func_unknown_53566["prototype"]["listenerCount"] = func_unknown_54035
	func_unknown_53566["prototype"]["emit"] = func_unknown_54124
	func_unknown_53566["prototype"]["on"] = func_unknown_55029
	func_unknown_53566["prototype"]["once"] = func_unknown_55087
	func_unknown_53566["prototype"]["removeListener"] = func_unknown_55155
	func_unknown_53566["prototype"]["removeAllListeners"] = func_unknown_55536
	func_unknown_53566["prototype"]["off"] = func_unknown_53566["prototype"]["removeListener"]
	func_unknown_53566["prototype"]["addListener"] = func_unknown_53566["prototype"]["on"]
	func_unknown_53566["prefixed"] = Scope[559][3]
	func_unknown_53566["EventEmitter"] = func_unknown_53566
	a0[<invalid-map:6f707865] = func_unknown_53566
	return undefined
}
function func_unknown_55536(a0)
{
	if (a0)
	{
		ACCU = Scope[559][3]
		if (Scope[559][3])
		{
			ACCU = (Scope[559][3] + a0)
		}
		else
		{
			ACCU = a0
		}
		r0 = ACCU
		r1 = this["_events"]
		if (r1[r0])
		{
			ACCU = Scope[559][7](this, r0)
		}
	}
	else
	{
		this["_events"] = new Scope[559][4](r0)
		this["_eventsCount"] = 0
		ACCU = 0
	}
	return this
}
function func_unknown_55155(a0, a1, a2, a3)
{
	ACCU = Scope[559][3]
	if (Scope[559][3])
	{
		ACCU = (Scope[559][3] + a0)
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r5 = this["_events"]
	if (!r5[r0])
	{
		return this
	}
	if (!a1)
	{
		ACCU = Scope[559][7](this, r0)
		return this
	}
	r5 = this["_events"]
	r1 = r5[r0]
	if (r1["fn"])
	{
		r5 = r1["fn"]
		if (r5 === a1)
		{
			ACCU = !(a3)
			if (!!(a3))
			{
				ACCU = r1["once"]
			}
			if (ACCU)
			{
				ACCU = !(a2)
				if (!!(a2))
				{
					r5 = r1[<invalid-map:746e6f63]
					ACCU = r5 === a2
				}
				if (ACCU)
				{
					ACCU = Scope[559][7](this, r0)
				}
			}
		}
	}
	else
	{
		r2 = 0
		r3 = []
		r4 = r1["length"]
		while (true)
		{
			if (!r2 < r4) break
			r5 = r1[r2]
			r5 = r5["fn"]
			ACCU = !(r5 === a1)
			if (!!(r5 === a1))
			{
				ACCU = a3
				if (a3)
				{
					r5 = r1[r2]
					ACCU = !(r5["once"])
				}
				if (!ACCU)
				{
					if (a2)
					{
						r5 = r1[r2]
						r5 = r5[<invalid-map:746e6f63]
						ACCU = !(r5 === a2)
					}
				}
			}
			if (!ACCU) continue
			r5 = r3[<invalid-map:68737570]
			r7 = r1[r2]
			ACCU = r5(r7)
			r2++
			r2 = r2
		}
		if (r3["length"])
		{
			r5 = this["_events"]
			r7 = r3["length"]
			ACCU = r7 === 1
			r6 = r0
			if (r7 === 1)
			{
				ACCU = r3[0]
			}
			else
			{
				ACCU = r3
			}
			r7 = ACCU
			r5[r6] = ACCU
			ACCU = r7
		}
		else
		{
			ACCU = Scope[559][7](this, r0)
		}
	}
	return this
}
function func_unknown_55087(a0, a1, a2)
{
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	return Scope[559][6](r1, r2, r3, r4, true)
}
function func_unknown_55029(a0, a1, a2)
{
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	return Scope[559][6](r1, r2, r3, r4, false)
}
function func_unknown_54124(a0, a1, a2, a3, a4, a5)
{
	r7 = unmapped(a0)
	ACCU = Scope[559][3]
	if (Scope[559][3])
	{
		ACCU = (Scope[559][3] + a0)
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r8 = this["_events"]
	if (!r8[r0])
	{
		return false
	}
	r8 = this["_events"]
	r1 = r8[r0]
	r2 = r7["length"]
	if (r1["fn"])
	{
		if (r1["once"])
		{
			r8 = this["removeListener"]
			r11 = r1["fn"]
			r12 = undefined
			r9 = this
			r10 = a0
			ACCU = r8(r10, r11, r12, true)
		}
		ACCU = typeof(r2) == "number"
		r9 = r2
		if (typeof(r2) == "number")
		{
			r8 = -1073741824
			ACCU = r9 >= -1073741824
			if (r9 >= -1073741824)
			{
				r8 = 1073741823
				if (r9 <= 1073741823)
				{
					r8 = (r9 | 0)
					if (r9 === (r9 | 0))
					{
						ACCU = r8
					}
				}
			}
		}
		switch (ACCU)
		default:
		{
			break
		}
		case (1):
		{
			r9 = r1["fn"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = r1[<invalid-map:746e6f63]
			ACCU = r8(r10)
			return true
		}
		case (2):
		{
			r9 = r1["fn"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = r1[<invalid-map:746e6f63]
			ACCU = r8(r10, a1)
			return true
		}
		case (3):
		{
			r9 = r1["fn"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = r1[<invalid-map:746e6f63]
			r11 = a1
			r12 = a2
			ACCU = r8(r10, r11, r12)
			return true
		}
		case (4):
		{
			r9 = r1["fn"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = r1[<invalid-map:746e6f63]
			r11 = a1
			r12 = a2
			r13 = a3
			ACCU = r8(r10, r11, r12, r13)
			return true
		}
		case (5):
		{
			r9 = r1["fn"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = r1[<invalid-map:746e6f63]
			r11 = a1
			r12 = a2
			r13 = a3
			r14 = a4
			ACCU = r8(r10, r11, r12, r13, r14)
			return true
		}
		case (6):
		{
			r9 = r1["fn"]
			r8 = r9[<invalid-map:6c6c6163]
			r10 = r1[<invalid-map:746e6f63]
			r11 = a1
			r12 = a2
			r13 = a3
			r14 = a4
			r15 = a5
			ACCU = r8(r10, r11, r12, r13, r14, r15)
			return true
		}
		r4 = 1
		r9 = (r2 - 1)
		ACCU = Array
		r3 = new Array(r9)
		while (true)
		{
			if (!r4 < r2) break
			r9 = (r4 - 1)
			r3[r9] = r7[r4]
			r4++
			r4 = r4
		}
		r9 = r1["fn"]
		r8 = r9["apply"]
		r10 = r1[<invalid-map:746e6f63]
		ACCU = r8(r10, r3)
	}
	else
	{
		r5 = r1["length"]
		r4 = 0
		while (true)
		{
			if (!r4 < r5) break
			r8 = r1[r4]
			if (r8["once"])
			{
				r8 = this["removeListener"]
				r11 = r1[r4]
				r11 = r11["fn"]
				r12 = undefined
				r9 = this
				r10 = a0
				ACCU = r8(r10, r11, r12, true)
			}
			r8 = r2
			CASE_1 = r8 === 2
			CASE_2 = r8 === 3
			CASE_3 = r8 === 4
			switch ()
			case r2 === 1:
			{
				r9 = r1[r4]
				r9 = r9["fn"]
				r8 = r9[<invalid-map:6c6c6163]
				r10 = r1[r4]
				r10 = r10[<invalid-map:746e6f63]
				ACCU = r8(r10)
				continue
			}
			case CASE_1:
			{
				r9 = r1[r4]
				r9 = r9["fn"]
				r8 = r9[<invalid-map:6c6c6163]
				r10 = r1[r4]
				r10 = r10[<invalid-map:746e6f63]
				ACCU = r8(r10, a1)
				continue
			}
			case CASE_2:
			{
				r9 = r1[r4]
				r9 = r9["fn"]
				r8 = r9[<invalid-map:6c6c6163]
				r10 = r1[r4]
				r10 = r10[<invalid-map:746e6f63]
				r11 = a1
				r12 = a2
				ACCU = r8(r10, r11, r12)
				continue
			}
			case CASE_3:
			{
				r9 = r1[r4]
				r9 = r9["fn"]
				r8 = r9[<invalid-map:6c6c6163]
				r10 = r1[r4]
				r10 = r10[<invalid-map:746e6f63]
				r11 = a1
				r12 = a2
				r13 = a3
				ACCU = r8(r10, r11, r12, r13)
				continue
			}
			default:
			{}
			if (!r3)
			{
				r6 = 1
				r9 = (r2 - 1)
				ACCU = Array
				r3 = new Array(r9)
				while (true)
				{
					if (!r6 < r2) break
					r9 = (r6 - 1)
					r3[r9] = r7[r6]
					r6++
					r6 = r6
				}
			}
			r9 = r1[r4]
			r9 = r9["fn"]
			r8 = r9["apply"]
			r10 = r1[r4]
			r10 = r10[<invalid-map:746e6f63]
			ACCU = r8(r10, r3)
			r4++
			r4 = r4
		}
	}
	return true
}
function func_unknown_54035(a0)
{
	ACCU = Scope[559][3]
	if (Scope[559][3])
	{
		ACCU = (Scope[559][3] + a0)
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r2 = this["_events"]
	ACCU = r2[r0]
	r1 = r2[r0]
	if (r2[r0])
	{
		ACCU = r1["fn"]
		if (r1["fn"])
		{
			ACCU = 1
		}
		else
		{
			ACCU = r1["length"]
		}
	}
	else
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_53860(a0)
{
	ACCU = Scope[559][3]
	if (Scope[559][3])
	{
		ACCU = (Scope[559][3] + a0)
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r5 = this["_events"]
	r1 = r5[r0]
	if (!r5[r0])
	{
		return []
	}
	if (r1["fn"])
	{
		[0][0] = r1["fn"]
		return [0]
	}
	r2 = 0
	r3 = r1["length"]
	ACCU = Array
	r4 = new Array(r3)
	while (true)
	{
		if (!r2 < r3) break
		r7 = r1[r2]
		r4[r2] = r7["fn"]
		r2++
		r2 = r2
	}
	return r4
}
function func_unknown_53639()
{
	r0 = []
	r3 = this["_eventsCount"]
	if (r3 === 0)
	{
		return r0
	}
	r1 = this["_events"]
	if (!this["_events"] == undefined)
	{
		r3 = Generator(ToObject(this["_events"]))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r2 = r3.next().value
			if (!Scope[559][2][<invalid-map:6c6c6163](r1, r2)) continue
			r8 = r0[<invalid-map:68737570]
			r9 = r0
			if (Scope[559][3])
			{
				r10 = r2[<invalid-map:63696c73]
				ACCU = r10(1)
				continue
			}
			r10 = r2
			ACCU = r8(r10)
			ACCU = GeneratorStep(r7)
		}
	}
	ACCU = Object[<invalid-map:4f746567]
	if (Object[<invalid-map:4f746567])
	{
		r3 = r0[<invalid-map:636e6f63]
		r5 = Object[<invalid-map:4f746567](r1)
		ACCU = r3(r5)
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_53566()
{
	this["_events"] = new Scope[559][4](r0)
	this["_eventsCount"] = 0
	return undefined
}
function func_unknown_53493(a0, a1)
{
	a0["_eventsCount"]--
	r1 = a0["_eventsCount"]
	a0["_eventsCount"] = a0["_eventsCount"]
	if (r1 === 0)
	{
		r1 = new Scope[559][4](r0)
		a0["_events"] = new Scope[559][4](r0)
		ACCU = r1
	}
	else
	{
		r0 = a0["_events"]
		delete r0[a1]
	}
	return undefined
}
function func_unknown_53237(a0, a1, a2, a3, a4)
{
	if (!typeof(a2) == "function")
	{
		r3 = "The listener must be a function"
		ACCU = TypeError
		throw new TypeError(r3)
	}
	ACCU = a3
	r3 = a2
	if (!a3)
	{
		ACCU = a0
	}
	r4 = ACCU
	ACCU = Scope[559][5]
	r5 = a4
	r0 = new Scope[559][5](r3, r4, r5)
	ACCU = Scope[559][3]
	if (Scope[559][3])
	{
		ACCU = (Scope[559][3] + a1)
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r2 = a0["_events"]
	if (r2[r1])
	{
		r2 = a0["_events"]
		r2 = r2[r1]
		if (r2["fn"])
		{
			r2 = a0["_events"]
			r6 = a0["_events"]
			[0, 0][0] = r6[r1]
			[0, 0][1] = r0
			r2[r1] = [0, 0]
			ACCU = [0, 0]
		}
		else
		{
			r3 = a0["_events"]
			r3 = r3[r1]
			r2 = r3[<invalid-map:68737570]
			ACCU = r2(r0)
		}
	}
	else
	{
		r2 = a0["_events"]
		r2[r1] = r0
		r3 = Number(a0["_eventsCount"])
		Number(a0["_eventsCount"])++
		r4 = Number(a0["_eventsCount"])
		a0["_eventsCount"] = Number(a0["_eventsCount"])
		ACCU = r3
	}
	return a0
}
function func_unknown_53178(a0, a1, a2)
{
	this["fn"] = a0
	this[<invalid-map:746e6f63] = a1
	ACCU = a2
	r0 = this
	if (!a2)
	{
		ACCU = false
	}
	r0["once"] = ACCU
	return undefined
}
function func_unknown_53089()
{
	return undefined
}
function func_unknown_42590()
{
	ACCU = Scope[1][15]["ipcMain"]["removeAllListeners"](Scope[1][54])
	ACCU = Scope[1][15]["ipcMain"]["removeHandler"](Scope[1][55])
	ACCU = Scope[1][15]["ipcMain"]["removeHandler"](Scope[1][56])
	ACCU = Scope[1][15]["ipcMain"]["removeHandler"](Scope[1][57])
	ACCU = Scope[1][15]["ipcMain"]["removeHandler"](Scope[1][58])
	ACCU = Scope[1][15]["ipcMain"]["removeAllListeners"](Scope[1][59])
	ACCU = Scope[1][15]["ipcMain"]["removeAllListeners"](Scope[1][62])
	ACCU = Scope[1][15]["ipcMain"]["removeHandler"](Scope[1][61])
	return undefined
}
function func_unknown_42076(a0)
{
	r0 = Scope[1]
	Scope[560][2] = a0
	ACCU = Scope[1][15]["ipcMain"]["on"](Scope[1][54], Scope[1][151])
	ACCU = Scope[1][15]["ipcMain"]["handle"](Scope[1][55], Scope[1][152])
	ACCU = Scope[1][15]["ipcMain"]["handle"](Scope[1][56], func_unknown_42147)
	ACCU = Scope[1][15]["ipcMain"]["handle"](Scope[1][57], func_unknown_42217)
	ACCU = Scope[1][15]["ipcMain"]["handle"](Scope[1][58], func_unknown_42487)
	ACCU = Scope[1][15]["ipcMain"]["on"](Scope[1][59], Scope[1][153])
	ACCU = Scope[1][15]["ipcMain"]["handle"](Scope[1][61], Scope[1][154])
	ACCU = Scope[1][15]["ipcMain"]["on"](Scope[1][62], Scope[1][155])
	return undefined
}
function func_unknown_42487(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[1][17]["readFileSync"](a1)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_42217(a0, a1)
{
	r4 = <closure>
	r5 = this
	r3 = ACCU
	r4 = <context>
	try
	{
		r0 = a0
		r1 = a1["params"]
		ACCU = a1["data"]
		r2 = a1["data"]
		r5 = <context>
		try
		{
			r6 = r1["fileType"]
			if (r6 === ".csv")
			{
				r8 = r1["filePath"]
				ACCU = Scope[1][17]["writeFileSync"](r8, r2)
			}
			else
			{
				r8 = r1["filePath"]
				r9 = Buffer["from"](r2)
				ACCU = Scope[1][17]["writeFileSync"](r8, r9)
			}
			r6 = { ...r1 }
			r6["success"] = true
			r6["progress"] = 1
			r7 = r6
			r6 = r3
			ACCU = r7
			return r7
		}
		catch {}
		r6 = ACCU
		ACCU = null
		r6 = Scope[560]
		r7 = { ...r1 }
		r7["success"] = false
		ACCU = Scope[561][2] == null
		if (Scope[561][2] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[561][2]["message"]
		}
		r7["errorMessage"] = ACCU
		r7["progress"] = 1
		r8 = r7
		r7 = r3
		return r8
	}
	catch {}
	r6 = ACCU
	r5 = r3
	return r6
}
function func_unknown_42147(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[1][15]["dialog"]["showSaveDialog"](Scope[560][2], a1)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = r2
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_41727(a0, a1)
{
	r0 = a0
	ACCU = a1["cmd"]
	r3 = a1
	if (a1["cmd"] == undefined)
	{
		ACCU = ""
	}
	r1 = ACCU
	r2 = r3["logId"]
	r3 = r1
	if (!r1 === "getOptions")
	{
		{"logId": <uninitialized_value}["logId"] = r2
		r4 = Scope[1][145]["Logger"]["getInstance"]({"logId": <uninitialized_value})
		{"levels": <uninitialized_value, "logId": <uninitialized_value}["levels"] = r4["levels"]
		{"levels": <uninitialized_value, "logId": <uninitialized_value}["logId"] = r2
		return {"levels": <uninitialized_value, "logId": <uninitialized_value}
	}
	r7 = "Unknown cmd '"
	r7 = (r7 + String(r1))
	[0][0] = (r7 + "'")
	{"data": <uninitialized_value, "level": "error"}["data"] = [0]
	ACCU = Scope[1][146]({"data": <uninitialized_value, "level": "error"})
	return {}
}
function func_unknown_41570(a0, a1)
{
	if (a1["scope"])
	{
		r2 = Scope[1][145]["Logger"]["getInstance"](a1)
		r1 = r2["scope"]
		r3 = a1["scope"]
		ACCU = r1(r3)
	}
	r2 = a1["date"]
	ACCU = Date
	r0 = new Date(r2)
	r2 = { ...a1 }
	r3 = r0[<invalid-map:54746567]
	ACCU = r3()
	if (r3())
	{
		ACCU = r0
	}
	else
	{
		ACCU = new Date(r0)
	}
	r2["date"] = ACCU
	ACCU = Scope[1][146](r2)
	return undefined
}
function func_unknown_37151(a0)
{
	r0 = a0["filePath"]
	r1 = a0["writeOptions"]
	r4 = Scope[1][116]["dirname"](r0)
	ACCU = Scope[1][115]["mkdirSync"](r4, {"recursive": <true})
	r5 = ""
	{"flag": "a", "mode": <uninitialized_value}["mode"] = r1["mode"]
	r4 = r0
	ACCU = Scope[1][115]["writeFileSync"](r4, r5, {"flag": "a", "mode": <uninitialized_value})
	return undefined
}
function func_unknown_37107(a0, a1)
{
	r0 = this["emit"]
	r2 = "error"
	r1 = this
	r3 = a0
	r4 = a1
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_36953(a0)
{
	r0 = a0["filePath"]
	r1 = a0["writeOptions"]
	r2 = a0["writeAsync"]
	r3 = this["testFileWriting"]
	{"filePath": <uninitialized_value, "writeOptions": <uninitialized_value}["filePath"] = r0
	{"filePath": <uninitialized_value, "writeOptions": <uninitialized_value}["writeOptions"] = r1
	ACCU = r3({"filePath": <uninitialized_value, "writeOptions": <uninitialized_value})
	{"path": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value}["path"] = r0
	{"path": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value}["writeOptions"] = r1
	{"path": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value}["writeAsync"] = r2
	ACCU = Scope[1][117]
	return new Scope[1][117]({"path": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value})
}
function func_unknown_36668(a0)
{
	r0 = a0["filePath"]
	r4 = a0
	if (a0["writeOptions"] == undefined)
	{
	}
	r1 = {}
	ACCU = r4["writeAsync"]
	if (r4["writeAsync"] == undefined)
	{
		ACCU = false
	}
	r2 = ACCU
	ACCU = undefined
	r3 = undefined
	r4 = <context>
	try
	{
		r0 = Scope[1][116]["resolve"](r0)
		r5 = this[<invalid-map:726f7473]
		ACCU = r5[r0]
		if (r5[r0])
		{
			r5 = this[<invalid-map:726f7473]
			return r5[r0]
			r5 = this["createFile"]
			{"filePath": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value}["filePath"] = r0
			{"filePath": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value}["writeOptions"] = r1
			{"filePath": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value}["writeAsync"] = r2
			r3 = r5({"filePath": <uninitialized_value, "writeOptions": <uninitialized_value, "writeAsync": <uninitialized_value})
		}
	}
	catch
	{
		r5 = ACCU
		ACCU = null
		r5 = Scope[1]
		{"path": <uninitialized_value}["path"] = r0
		ACCU = Scope[1][118]
		r3 = new Scope[1][118]({"path": <uninitialized_value})
		r6 = this["emitError"]
		ACCU = r6(Scope[562][2], r3)
		ACCU = Scope[1]
	}
	r4 = r3["on"]
	r6 = "error"
	r7 = this["emitError"]
	ACCU = r4(r6, r7)
	r4 = this[<invalid-map:726f7473]
	r4[r0] = r3
	return r3
}
function func_unknown_36589()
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
	r5 = <invalid-map:726f7473
	r6 = {}
	r4 = this
	ACCU = Scope[1][7](r4, r5, r6)
	r5 = this["emitError"]
	r4 = r5["bind"]
	this["emitError"] = r4(this)
	return this
}
function func_unknown_36502()
{
	return undefined
}
function func_unknown_36481()
{
	return true
}
function func_unknown_36463()
{
	return 0
}
function func_unknown_36452()
{
	return undefined
}
function func_unknown_36444()
{
	return undefined
}
function func_unknown_36422()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_35925(a0)
{
	r0 = a0
	a0 = (a0 + Scope[1][113]["EOL"])
	ACCU = this["writeAsync"]
	if (this["writeAsync"])
	{
		r1 = this["asyncWriteQueue"]
		r0 = r1[<invalid-map:68737570]
		ACCU = r0(a0)
		r0 = this["nextAsyncWrite"]
		ACCU = r0()
		ACCU = undefined
		return undefined
	}
	r0 = <context>
	try
	{
		r3 = this["path"]
		r5 = this["writeOptions"]
		r4 = a0
		ACCU = Scope[1][112]["writeFileSync"](r3, r4, r5)
		r1 = this["increaseBytesWrittenCounter"]
		ACCU = r1(a0)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		r2 = this["emit"]
		r4 = "error"
		r6 = "Couldn't write to"
		r6 = (r6 + String(this["path"]))
		r6 = (r6 + ".")
		r6 = (r6 + String(Scope[563][2]["message"]))
		ACCU = Error
		r5 = new Error(r6)
		r3 = this
		r6 = r3
		ACCU = r2(r4, r5, r6)
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_35896()
{
	return this["path"]
}
function func_unknown_35841()
{
	this["initialSize"] = undefined
	this["bytesWritten"] = 0
	return undefined
}
function func_unknown_35452()
{
	r0 = Scope[1]
	Scope[564][2] = this
	Scope[564][3] = null
	Scope[564][4] = null
	Scope[564][3] = Scope[564][2]
	if (Scope[564][2]["hasActiveAsyncWriting"])
		|| (Scope[564][2]["asyncWriteQueue"]["length"] === 0)
	{
		return undefined
	}
	r3 = ""
	Scope[564][4] = Scope[564][2]["asyncWriteQueue"][<invalid-map:6e696f6a](r3)
	Scope[564][2]["asyncWriteQueue"] = []
	Scope[564][2]["hasActiveAsyncWriting"] = true
	ACCU = Scope[1][112]["writeFile"](Scope[564][2]["path"], Scope[564][4], Scope[564][2]["writeOptions"], func_unknown_35673)
	return undefined
}
function func_unknown_35673(a0)
{
	Scope[564][3]["hasActiveAsyncWriting"] = false
	if (a0)
	{
		r2 = "error"
		r4 = "Couldn't write to"
		r4 = (r4 + String(Scope[564][3]["path"]))
		r4 = (r4 + ".")
		r4 = (r4 + String(a0["message"]))
		ACCU = Error
		r3 = new Error(r4)
		ACCU = Scope[564][3]["emit"](r2, r3, Scope[564][2])
	}
	else
	{
		ACCU = Scope[564][3]["increaseBytesWrittenCounter"](Scope[564][4])
	}
	ACCU = Scope[564][3]["nextAsyncWrite"]()
	return undefined
}
function func_unknown_35426()
{
	return false
}
function func_unknown_35349(a0)
{
	r1 = this["bytesWritten"]
	r5 = this["writeOptions"]
	r5 = r5["encoding"]
	this["bytesWritten"] = (r1 + Buffer["byteLength"](a0, r5))
	return undefined
}
function func_unknown_35164()
{
	if (this["initialSize"] == undefined)
	{
		r1 = <context>
		try
		{
			r4 = this["path"]
			r0 = Scope[1][112]["statSync"](r4)
			this["initialSize"] = r0["size"]
		}
		catch
		{
			ACCU = null
			this["initialSize"] = 0
		}
	}
	r1 = this["initialSize"]
	return (r1 + this["bytesWritten"])
}
function func_unknown_34968(a0)
{
	r1 = <context>
	try
	{
		r3 = this["path"]
		if (!a0)
		{
			r0 = Scope[1][114](r3, 4096)
			r2 = this[<invalid-map:61656c63]
			ACCU = r2()
			r2 = this["writeLine"]
			r4 = "[log cropped]"
			r4 = (r4 + String(Scope[1][113]["EOL"]))
			r4 = (r4 + String(r0))
			ACCU = r2(r4)
		}
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1]
		r3 = this["emit"]
		r5 = "error"
		r7 = "Couldn't crop file"
		r7 = (r7 + String(this["path"]))
		r7 = (r7 + ".")
		r7 = (r7 + String(Scope[565][2]["message"]))
		ACCU = Error
		r6 = new Error(r7)
		r4 = this
		r7 = r4
		ACCU = r3(r5, r6, r7)
		ACCU = Scope[1]
	}
	return undefined
}
function func_unknown_34795()
{
	r0 = <context>
	try
	{
		r3 = this["path"]
		r4 = ""
		r6 = this["writeOptions"]
		{"mode": <uninitialized_value, "flag": "w"}["mode"] = r6["mode"]
		ACCU = Scope[1][112]["writeFileSync"](r3, r4, {"mode": <uninitialized_value, "flag": "w"})
		r1 = this["reset"]
		ACCU = r1()
		return true
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1]
	ACCU = Scope[566][2]["code"] === "ENOENT"
	if (Scope[566][2]["code"] === "ENOENT")
	{
		ACCU = true
	}
	else
	{
		r2 = this["emit"]
		r4 = "error"
		r3 = this
		r6 = r3
		ACCU = r2(r4, Scope[566][2], r6)
		ACCU = false
	}
	return ACCU
}
function func_unknown_34765()
{
	r0 = this["getSize"]
	return r0()
}
function func_unknown_34431(a0)
{
	r2 = a0["path"]
	ACCU = a0["writeOptions"]
	r6 = a0
	if (a0["writeOptions"] == undefined)
	{
		ACCU = {"encoding": "utf8", "flag": "a", "mode": 438}
	}
	r3 = ACCU
	ACCU = r6["writeAsync"]
	if (r6["writeAsync"] == undefined)
	{
		ACCU = false
	}
	r4 = ACCU
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r8 = r0
	r7 = r10
	if (!r9)
	{
		ACCU = r8
		r7 = new r7(r0)
	}
	ACCU = this
	this = r7
	r8 = "asyncWriteQueue"
	r9 = []
	r7 = this
	ACCU = Scope[1][7](r7, r8, r9)
	r8 = "bytesWritten"
	r7 = this
	ACCU = Scope[1][7](r7, r8, 0)
	r8 = "hasActiveAsyncWriting"
	r7 = this
	ACCU = Scope[1][7](r7, r8, false)
	r8 = "path"
	r7 = this
	ACCU = Scope[1][7](r7, r8, null)
	r8 = "initialSize"
	ACCU = Scope[1][7](this, r8)
	r8 = "writeOptions"
	r7 = this
	ACCU = Scope[1][7](r7, r8, null)
	r8 = "writeAsync"
	r7 = this
	ACCU = Scope[1][7](r7, r8, false)
	this["path"] = r2
	this["writeOptions"] = r3
	this["writeAsync"] = r4
	return this
}
