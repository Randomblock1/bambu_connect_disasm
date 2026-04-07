function func_unknown_443493()
{
	r3 = this["listeners"]
	r5 = r3(Scope[1197][2])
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
			if (!r10[Scope[1195][16]]) continue
			r7 = r2[Scope[1195][17]]
			ACCU = 1
			r6 = 1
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
	switch (r6)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r8
		throw r7
	}
	case (1):
	{
		return r7
	}
	return null
}
function func_unknown_443326(a0)
{
	r3 = a0
	ACCU = Object["defineProperty"](Scope[1195][29]["prototype"], r3, {"enumerable": <true})
	return undefined
}
function func_unknown_442349()
{
	r0 = this[<undefined]
	if (!r0 === Scope[1196][2]["CLOSED"])
	{
		r0 = this[<undefined]
		if (r0 === Scope[1196][2]["CONNECTING"])
		{
			r2 = this["_req"]
			r3 = "WebSocket was closed before the connection was established"
			r1 = this
			ACCU = Scope[1195][34](r1, r2, r3)
			return undefined
		}
		if (this["_socket"])
		{
			this["_readyState"] = Scope[1196][2]["CLOSING"]
			r1 = this["_socket"]
			r0 = r1["destroy"]
			ACCU = r0()
		}
	}
	return undefined
}
function func_unknown_441936(a0, a1, a2)
{
	r1 = this[<undefined]
	if (r1 === Scope[1196][2]["CONNECTING"])
	{
		r2 = "WebSocket is not open: readyState 0 (CONNECTING)"
		ACCU = Error
		throw new Error(r2)
	}
	if (typeof(a1) == "function")
	{
		a2 = a1
		a1 = {}
	}
	if (typeof(a0) == "number")
	{
		r1 = a0["toString"]
		a0 = r1()
	}
	r1 = this[<undefined]
	if (!r1 === Scope[1196][2]["OPEN"])
	{
		r2 = this
		r3 = a0
		r4 = a2
		ACCU = Scope[1195][35](r2, r3, r4)
		return undefined
	}
	{"binary": <uninitialized_value, "mask": <uninitialized_value, "compress": <true, "fin": <true}["binary"] = !(typeof(a0) == "string")
	{"binary": <uninitialized_value, "mask": <uninitialized_value, "compress": <true, "fin": <true}["mask"] = !(this["_isServer"])
	r3 = a1
	ACCU = _CopyDataProperties({"binary": <uninitialized_value, "mask": <uninitialized_value, "compress": <true, "fin": <true}, r3)
	r1 = this["_extensions"]
	if (!r1[Scope[1195][9]["extensionName"]])
	{
		{"binary": <uninitialized_value, "mask": <uninitialized_value, "compress": <true, "fin": <true}["compress"] = false
		ACCU = false
	}
	r2 = this["_sender"]
	r1 = r2["send"]
	ACCU = a0
	if (!a0)
	{
		ACCU = Scope[1195][14]
	}
	r3 = ACCU
	r5 = a2
	ACCU = r1(r3, {"binary": <uninitialized_value, "mask": <uninitialized_value, "compress": <true, "fin": <true}, r5)
	return undefined
}
function func_unknown_441788()
{
	r0 = this[<undefined]
	if (!r0 === Scope[1196][2]["CONNECTING"])
	{
		r0 = this[<undefined]
		if (!r0 === Scope[1196][2]["CLOSED"])
		{
			this["_paused"] = false
			r0 = this["_receiver"]
			r0 = r0["_writableState"]
			if (!r0["needDrain"])
			{
				r1 = this["_socket"]
				r0 = r1["resume"]
				ACCU = r0()
			}
		}
	}
	return undefined
}
function func_unknown_441430(a0, a1, a2)
{
	r0 = this[<undefined]
	if (r0 === Scope[1196][2]["CONNECTING"])
	{
		r1 = "WebSocket is not open: readyState 0 (CONNECTING)"
		ACCU = Error
		throw new Error(r1)
	}
	if (typeof(a0) == "function")
	{
		a2 = a0
		a1 = undefined
		a0 = undefined
	}
	else
	{
		if (typeof(a1) == "function")
		{
			a2 = a1
			a1 = undefined
		}
	}
	if (typeof(a0) == "number")
	{
		r0 = a0["toString"]
		a0 = r0()
	}
	r0 = this[<undefined]
	if (!r0 === Scope[1196][2]["OPEN"])
	{
		r1 = this
		r2 = a0
		r3 = a2
		ACCU = Scope[1195][35](r1, r2, r3)
		return undefined
	}
	if (a1 === undefined)
	{
		a1 = !(this["_isServer"])
	}
	r1 = this["_sender"]
	r0 = r1["pong"]
	ACCU = a0
	if (!a0)
	{
		ACCU = Scope[1195][14]
	}
	r2 = ACCU
	r3 = a1
	r4 = a2
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_441074(a0, a1, a2)
{
	r0 = this[<undefined]
	if (r0 === Scope[1196][2]["CONNECTING"])
	{
		r1 = "WebSocket is not open: readyState 0 (CONNECTING)"
		ACCU = Error
		throw new Error(r1)
	}
	if (typeof(a0) == "function")
	{
		a2 = a0
		a1 = undefined
		a0 = undefined
	}
	else
	{
		if (typeof(a1) == "function")
		{
			a2 = a1
			a1 = undefined
		}
	}
	if (typeof(a0) == "number")
	{
		r0 = a0["toString"]
		a0 = r0()
	}
	r0 = this[<undefined]
	if (!r0 === Scope[1196][2]["OPEN"])
	{
		r1 = this
		r2 = a0
		r3 = a2
		ACCU = Scope[1195][35](r1, r2, r3)
		return undefined
	}
	if (a1 === undefined)
	{
		a1 = !(this["_isServer"])
	}
	r1 = this["_sender"]
	r0 = r1["ping"]
	ACCU = a0
	if (!a0)
	{
		ACCU = Scope[1195][14]
	}
	r2 = ACCU
	r3 = a1
	r4 = a2
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_440968()
{
	r0 = this[<undefined]
	if (!r0 === Scope[1196][2]["CONNECTING"])
	{
		r0 = this[<undefined]
		if (!r0 === Scope[1196][2]["CLOSED"])
		{
			this["_paused"] = true
			r1 = this["_socket"]
			r0 = r1["pause"]
			ACCU = r0()
		}
	}
	return undefined
}
function func_unknown_440446(a0, a1)
{
	r0 = Scope[1196]
	Scope[1198][2] = this
	if (!Scope[1198][2][<undefined] === Scope[1196][2]["CLOSED"])
	{
		if (Scope[1198][2][<undefined] === Scope[1196][2]["CONNECTING"])
		{
			r4 = "WebSocket was closed before the connection was established"
			ACCU = Scope[1195][34](Scope[1198][2], Scope[1198][2]["_req"], r4)
			return undefined
		}
		if (Scope[1198][2][<undefined] === Scope[1196][2]["CLOSING"])
		{
			if (Scope[1198][2]["_closeFrameSent"])
			{
				ACCU = Scope[1198][2]["_closeFrameReceived"]
				if (!Scope[1198][2]["_closeFrameReceived"])
				{
					ACCU = Scope[1198][2]["_receiver"]["_writableState"]["errorEmitted"]
				}
				if (ACCU)
				{
					ACCU = Scope[1198][2]["_socket"]["end"]()
				}
			}
			return undefined
		}
		Scope[1198][2]["_readyState"] = Scope[1196][2]["CLOSING"]
		r5 = !(Scope[1198][2]["_isServer"])
		r3 = a0
		r4 = a1
		ACCU = Scope[1198][2]["_sender"][<undefined](r3, r4, r5, func_unknown_440826)
		ACCU = Scope[1195][45](Scope[1198][2])
	}
	return undefined
}
function func_unknown_440826(a0)
{
	if (!a0)
	{
		Scope[1198][2]["_closeFrameSent"] = true
		ACCU = Scope[1198][2]["_closeFrameReceived"]
		if (!Scope[1198][2]["_closeFrameReceived"])
		{
			ACCU = Scope[1198][2]["_receiver"]["_writableState"]["errorEmitted"]
		}
		if (ACCU)
		{
			ACCU = Scope[1198][2]["_socket"]["end"]()
		}
	}
	return undefined
}
function func_unknown_440138()
{
	if (!this["_socket"])
	{
		this["_readyState"] = Scope[1196][2]["CLOSED"]
		r0 = this["emit"]
		r2 = <undefined
		r3 = this["_closeCode"]
		r4 = this["_closeMessage"]
		r1 = this
		ACCU = r0(r2, r3, r4)
		return undefined
	}
	r0 = this["_extensions"]
	if (r0[Scope[1195][9]["extensionName"]])
	{
		r1 = this["_extensions"]
		r1 = r1[Scope[1195][9]["extensionName"]]
		r0 = r1["cleanup"]
		ACCU = r0()
	}
	r1 = this["_receiver"]
	r0 = r1["removeAllListeners"]
	ACCU = r0()
	this["_readyState"] = Scope[1196][2]["CLOSED"]
	r0 = this["emit"]
	r2 = <undefined
	r3 = this["_closeCode"]
	r4 = this["_closeMessage"]
	r1 = this
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_439467(a0, a1, a2)
{
	{"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["allowSynchronousEvents"] = a2["allowSynchronousEvents"]
	{"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["binaryType"] = this["binaryType"]
	{"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["extensions"] = this["_extensions"]
	{"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["isServer"] = this["_isServer"]
	{"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["maxPayload"] = a2["maxPayload"]
	{"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value}["skipUTF8Validation"] = a2["skipUTF8Validation"]
	ACCU = Scope[1195][10]
	r0 = new Scope[1195][10]({"allowSynchronousEvents": <uninitialized_value, "binaryType": <uninitialized_value, "extensions": <uninitialized_value, "isServer": <uninitialized_value, "maxPayload": <uninitialized_value, "skipUTF8Validation": <uninitialized_value})
	r4 = this["_extensions"]
	r5 = a2["generateMask"]
	ACCU = Scope[1195][11]
	r3 = a0
	r1 = new Scope[1195][11](r3, r4, r5)
	this["_receiver"] = r0
	this["_sender"] = r1
	this["_socket"] = a0
	r0[Scope[1195][19]] = this
	r1[Scope[1195][19]] = this
	a0[Scope[1195][19]] = this
	r2 = r0["on"]
	r4 = "conclude"
	ACCU = r2(r4, Scope[1195][36])
	r2 = r0["on"]
	r4 = "drain"
	ACCU = r2(r4, Scope[1195][37])
	r2 = r0["on"]
	r4 = "error"
	ACCU = r2(r4, Scope[1195][38])
	r2 = r0["on"]
	r4 = "message"
	ACCU = r2(r4, Scope[1195][40])
	r2 = r0["on"]
	r4 = "ping"
	ACCU = r2(r4, Scope[1195][41])
	r2 = r0["on"]
	r4 = "pong"
	ACCU = r2(r4, Scope[1195][42])
	r1[<undefined] = Scope[1195][44]
	if (a0[<undefined])
	{
		r2 = a0[<undefined]
		ACCU = r2(0)
	}
	if (a0["setNoDelay"])
	{
		r2 = a0["setNoDelay"]
		ACCU = r2()
	}
	r2 = a1["length"]
	if (r2 > 0)
	{
		r2 = a0[<invalid-map:68736e75]
		ACCU = r2(a1)
	}
	r2 = a0["on"]
	r4 = <undefined
	ACCU = r2(r4, Scope[1195][46])
	r2 = a0["on"]
	r4 = "data"
	ACCU = r2(r4, Scope[1195][47])
	r2 = a0["on"]
	r4 = "end"
	ACCU = r2(r4, Scope[1195][48])
	r2 = a0["on"]
	r4 = "error"
	ACCU = r2(r4, Scope[1195][49])
	this["_readyState"] = Scope[1196][2]["OPEN"]
	r2 = this["emit"]
	r4 = <undefined
	ACCU = r2(r4)
	return undefined
}
function func_unknown_439438()
{
	return this["_url"]
}
function func_unknown_439404()
{
	return this["_readyState"]
}
function func_unknown_439365()
{
	return this["_protocol"]
}
function func_unknown_439338()
{
	return null
}
function func_unknown_439310()
{
	return null
}
function func_unknown_439285()
{
	return null
}
function func_unknown_439259()
{
	return null
}
function func_unknown_439225()
{
	return this["_paused"]
}
function func_unknown_439166()
{
	r3 = this["_extensions"]
	r1 = Object["keys"](r3)
	r0 = r1[<invalid-map:6e696f6a]
	return r0()
}
function func_unknown_439045()
{
	ACCU = this["_socket"]
	if (this["_socket"])
	{
		r0 = this["_socket"]
		r0 = r0["_writableState"]
		r0 = r0["length"]
		r1 = this["_sender"]
		ACCU = (r0 + r1["_bufferedBytes"])
	}
	else
	{
		ACCU = this["_bufferedAmount"]
	}
	return ACCU
}
function func_unknown_438936(a0)
{
	if (Scope[1195][13][<invalid-map:6c636e69](a0))
	{
		this["_binaryType"] = a0
		if (this["_receiver"])
		{
			r0 = this["_receiver"]
			r0["_binaryType"] = a0
			ACCU = a0
		}
	}
	return undefined
}
function func_unknown_438895()
{
	return this["_binaryType"]
}
function func_unknown_438335(a0, a1, a2)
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
	this["_binaryType"] = Scope[1195][13][0]
	this["_closeCode"] = 1006
	this["_closeFrameReceived"] = false
	this["_closeFrameSent"] = false
	this["_closeMessage"] = Scope[1195][14]
	this["_closeTimer"] = null
	this["_errorEmitted"] = false
	this["_extensions"] = {}
	this["_paused"] = false
	this["_protocol"] = ""
	this["_readyState"] = Scope[1196][2]["CONNECTING"]
	this["_receiver"] = null
	this["_sender"] = null
	this["_socket"] = null
	if (!a0 == null)
	{
		this["_bufferedAmount"] = 0
		this["_isServer"] = false
		this["_redirects"] = 0
		if (a1 == undefined)
		{
			a1 = []
		}
		else
		{
			if (!Array[<invalid-map:72417369](a1))
			{
				if (typeof(a1) == "object")
					&& (!a1 == null)
				{
					a2 = a1
					a1 = []
				}
				else
				{
					[0][0] = a1
					a1 = [0]
					ACCU = [0]
				}
			}
		}
		r4 = this
		r5 = a0
		r6 = a1
		r7 = a2
		ACCU = Scope[1195][30](r4, r5, r6, r7)
	}
	else
	{
		this["_autoPong"] = a2["autoPong"]
		this["_isServer"] = true
		ACCU = true
	}
	return this
}
function func_unknown_451041()
{
	r0 = this[Scope[1195][19]]
	r1 = this["removeListener"]
	r3 = "error"
	ACCU = r1(r3, Scope[1195][49])
	r1 = this["on"]
	r3 = "error"
	ACCU = r1(r3, Scope[1195][20])
	if (r0)
	{
		r0["_readyState"] = Scope[1195][29]["CLOSING"]
		r1 = this["destroy"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_450959()
{
	r0 = this[Scope[1195][19]]
	r0["_readyState"] = Scope[1195][29]["CLOSING"]
	r2 = r0["_receiver"]
	r1 = r2["end"]
	ACCU = r1()
	r1 = this["end"]
	ACCU = r1()
	return undefined
}
function func_unknown_450904(a0)
{
	r1 = this[Scope[1195][19]]
	r1 = r1["_receiver"]
	r0 = r1[<undefined]
	if (!r0(a0))
	{
		r0 = this["pause"]
		ACCU = r0()
	}
	return undefined
}
function func_unknown_450393()
{
	r0 = this[Scope[1195][19]]
	r2 = this["removeListener"]
	r4 = <undefined
	ACCU = r2(r4, Scope[1195][46])
	r2 = this["removeListener"]
	r4 = "data"
	ACCU = r2(r4, Scope[1195][47])
	r2 = this["removeListener"]
	r4 = "end"
	ACCU = r2(r4, Scope[1195][48])
	r0["_readyState"] = Scope[1195][29]["CLOSING"]
	r1 = undefined
	r2 = this["_readableState"]
	if (!(r2["endEmitted"]))
	{
		if (!(r0["_closeFrameReceived"]))
		{
			r2 = r0["_receiver"]
			r2 = r2["_writableState"]
			if (!(r2["errorEmitted"]))
			{
				r3 = r0["_socket"]
				r2 = r3["read"]
				r1 = r2()
				if (!(r2() === null))
				{
					r3 = r0["_receiver"]
					r2 = r3[<undefined]
					ACCU = r2(r1)
				}
			}
		}
	}
	r3 = r0["_receiver"]
	r2 = r3["end"]
	ACCU = r2()
	this[Scope[1195][19]] = undefined
	r3 = r0["_closeTimer"]
	ACCU = <undefined(r3)
	r2 = r0["_receiver"]
	r2 = r2["_writableState"]
	if (r2["finished"])
	r2 = r0["_receiver"]
	r2 = r2["_writableState"]
		|| (r2["errorEmitted"])
	{
		r2 = r0["emitClose"]
		ACCU = r2()
	}
	else
	{
		r3 = r0["_receiver"]
		r2 = r3["on"]
		r4 = "error"
		ACCU = r2(r4, Scope[1195][39])
		r3 = r0["_receiver"]
		r2 = r3["on"]
		r4 = "finish"
		ACCU = r2(r4, Scope[1195][39])
	}
	return undefined
}
function func_unknown_450316(a0)
{
	r3 = a0["_socket"]
	r3 = r3["destroy"]
	r2 = r3["bind"]
	r4 = a0["_socket"]
	r2 = r2(r4)
	a0["_closeTimer"] = <undefined(r2, Scope[1195][24])
	return undefined
}
function func_unknown_450122(a0)
{
	r0 = this[Scope[1195][19]]
	r1 = r0[<undefined]
	if (!(r1 === Scope[1195][29]["CLOSED"]))
	{
		r1 = r0[<undefined]
		if (r1 === Scope[1195][29]["OPEN"])
		{
			r0["_readyState"] = Scope[1195][29]["CLOSING"]
			ACCU = Scope[1195][45](r0)
		}
		r2 = this["_socket"]
		r1 = r2["end"]
		ACCU = r1()
		if (!r0["_errorEmitted"])
		{
			r0["_errorEmitted"] = true
			r1 = r0["emit"]
			r3 = "error"
			ACCU = r1(r3, a0)
		}
	}
	return undefined
}
function func_unknown_450097(a0)
{
	r0 = a0["resume"]
	ACCU = r0()
	return undefined
}
function func_unknown_450060(a0)
{
	r1 = this[Scope[1195][19]]
	r0 = r1["emit"]
	r2 = "pong"
	ACCU = r0(r2, a0)
	return undefined
}
function func_unknown_449968(a0)
{
	r0 = this[Scope[1195][19]]
	if (r0["_autoPong"])
	{
		r1 = r0["pong"]
		r4 = !(this["_isServer"])
		r2 = r0
		r3 = a0
		ACCU = r1(r3, r4, Scope[1195][20])
	}
	r1 = r0["emit"]
	r3 = "ping"
	ACCU = r1(r3, a0)
	return undefined
}
function func_unknown_449921(a0, a1)
{
	r1 = this[Scope[1195][19]]
	r0 = r1["emit"]
	r2 = "message"
	r3 = a0
	r4 = a1
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_449888()
{
	r1 = this[Scope[1195][19]]
	r0 = r1["emitClose"]
	ACCU = r0()
	return undefined
}
function func_unknown_449689(a0)
{
	r0 = this[Scope[1195][19]]
	r1 = r0["_socket"]
	if (!(r1[Scope[1195][19]] === undefined))
	{
		r2 = r0["_socket"]
		r1 = r2["removeListener"]
		r3 = "data"
		ACCU = r1(r3, Scope[1195][47])
		r4 = r0["_socket"]
		ACCU = process["nextTick"](Scope[1195][43], r4)
		r1 = r0[<undefined]
		r3 = a0[Scope[1195][18]]
		ACCU = r1(r3)
	}
	if (!r0["_errorEmitted"])
	{
		r0["_errorEmitted"] = true
		r1 = r0["emit"]
		r3 = "error"
		ACCU = r1(r3, a0)
	}
	return undefined
}
function func_unknown_449629()
{
	r0 = this[Scope[1195][19]]
	if (!r0["isPaused"])
	{
		r2 = r0["_socket"]
		r1 = r2["resume"]
		ACCU = r1()
	}
	return undefined
}
function func_unknown_449404(a0, a1)
{
	r0 = this[Scope[1195][19]]
	r0["_closeFrameReceived"] = true
	r0["_closeMessage"] = a1
	r0["_closeCode"] = a0
	r1 = r0["_socket"]
	if (!(r1[Scope[1195][19]] === undefined))
	{
		r2 = r0["_socket"]
		r1 = r2["removeListener"]
		r3 = "data"
		ACCU = r1(r3, Scope[1195][47])
		r4 = r0["_socket"]
		ACCU = process["nextTick"](Scope[1195][43], r4)
		if (a0 === 1005)
		{
			r1 = r0[<undefined]
			ACCU = r1()
		}
		else
		{
			r1 = r0[<undefined]
			ACCU = r1(a0, a1)
		}
	}
	return undefined
}
function func_unknown_449155(a0, a1, a2)
{
	if (a1)
	{
		ACCU = Scope[1195][12](a1)
		if (Scope[1195][12](a1))
		{
			ACCU = a1["size"]
		}
		else
		{
			r2 = Scope[1195][23](a1)
			ACCU = r2["length"]
		}
		r1 = ACCU
		if (a0["_socket"])
		{
			r2 = a0["_sender"]
			r3 = r2["_bufferedBytes"]
			r4 = (r3 + r1)
			r2["_bufferedBytes"] = (r3 + r1)
			ACCU = r4
		}
		else
		{
			r3 = a0["_bufferedAmount"]
			r4 = (r3 + r1)
			a0["_bufferedAmount"] = (r3 + r1)
			ACCU = r4
		}
	}
	if (a2)
	{
		r3 = "WebSocket is not open: readyState"
		r3 = (r3 + String(a0[<undefined]))
		r3 = (r3 + " (")
		r3 = (r3 + String(Scope[1195][27][a0[<undefined]]))
		r3 = (r3 + ")")
		ACCU = Error
		r0 = new Error(r3)
		ACCU = process["nextTick"](a2, r0)
	}
	return undefined
}
function func_unknown_448851(a0, a1, a2)
{
	a0["_readyState"] = Scope[1195][29]["CLOSING"]
	ACCU = Error
	r0 = new Error(Scope[1195][29])
	ACCU = Error[<invalid-map:74706163](r0, Scope[1195][34])
	if (a1["setHeader"])
	{
		a1[Scope[1195][25]] = true
		r1 = a1["abort"]
		ACCU = r1()
		if (a1["socket"])
		{
			r1 = a1["socket"]
			if (!(r1["destroyed"]))
			{
				r2 = a1["socket"]
				r1 = r2["destroy"]
				ACCU = r1()
			}
		}
		r4 = a0
		r5 = r0
		ACCU = process["nextTick"](Scope[1195][31], r4, r5)
	}
	else
	{
		r1 = a1["destroy"]
		ACCU = r1(r0)
		r1 = a1["once"]
		r3 = "error"
		r5 = a0["emit"]
		r4 = r5["bind"]
		r7 = "error"
		r4 = r4(a0, r7)
		ACCU = r1(r3, r4)
		r1 = a1["once"]
		r3 = <undefined
		r5 = a0["emitClose"]
		r4 = r5["bind"]
		r4 = r4(a0)
		ACCU = r1(r3, r4)
	}
	return undefined
}
function func_unknown_448729(a0)
{
	a0["path"] = undefined
	if (!(a0["servername"]))
	{
		r0 = a0["servername"]
		if (!(r0 === ""))
		{
			r3 = a0["host"]
			ACCU = Scope[1195][4]["isIP"](r3)
			r0 = a0
			if (Scope[1195][4]["isIP"](r3))
			{
				ACCU = ""
			}
			else
			{
				ACCU = a0["host"]
			}
			r1 = ACCU
			r0["servername"] = ACCU
			ACCU = r1
		}
	}
	return Scope[1195][5]["connect"](a0)
}
function func_unknown_448675(a0)
{
	a0["path"] = a0["socketPath"]
	return Scope[1195][4]["connect"](a0)
}
function func_unknown_448582(a0, a1)
{
	a0["_readyState"] = Scope[1195][29]["CLOSING"]
	a0["_errorEmitted"] = true
	r0 = a0["emit"]
	r2 = "error"
	ACCU = r0(r2, a1)
	r0 = a0["emitClose"]
	ACCU = r0()
	return undefined
}
function func_unknown_443794(a0, a1, a2, a3)
{
	r18 = Scope[1195]
	Scope[1199][5] = a0
	Scope[1199][4] = a1
	Scope[1199][3] = a2
	Scope[1199][2] = a3
	Scope[1199][6] = null
	Scope[1199][7] = null
	Scope[1199][8] = null
	Scope[1199][9] = null
	Scope[1199][10] = null
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}["protocolVersion"] = Scope[1195][26][1]
	ACCU = _CopyDataProperties({"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}, Scope[1199][2])
	r20 = "socketPath"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	r20 = "hostname"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	r20 = "protocol"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	r20 = "timeout"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	r20 = "method"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = "GET"
	r20 = "host"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	r20 = "path"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	r20 = "port"
	{"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}[r20] = undefined
	Scope[1199][6] = {"allowSynchronousEvents": <true, "autoPong": <true, "protocolVersion": <uninitialized_value, "maxPayload": 104857600, "skipUTF8Validation": <false, "perMessageDeflate": <true, "followRedirects": <false, "maxRedirects": 10}
	Scope[1199][5]["_autoPong"] = Scope[1199][6]["autoPong"]
	if (!Scope[1195][26][<invalid-map:6c636e69](Scope[1199][6]["protocolVersion"]))
	{
		r20 = "Unsupported protocol version:"
		r20 = (r20 + String(Scope[1199][6]["protocolVersion"]))
		r20 = (r20 + " (supported versions:")
		r23 = ","
		r20 = (r20 + String(Scope[1195][26][<invalid-map:6e696f6a](r23)))
		r20 = (r20 + ")")
		ACCU = RangeError
		throw new RangeError(r20)
	}
	r0 = undefined
	if (Scope[1199][4] instanceof Scope[1195][8])
	{
		r0 = Scope[1199][4]
	}
	else
	{
		r19 = <context>
		try
		{
			ACCU = Scope[1195][8]
			r0 = new Scope[1195][8](Scope[1199][4])
		}
		catch
		{
			ACCU = null
			r21 = "Invalid URL:"
			r21 = (r21 + String(Scope[1199][4]))
			ACCU = SyntaxError
			throw new SyntaxError(r21)
		}
	}
	r19 = r0["protocol"]
	if (r19 === "http:")
	{
		r20 = "ws:"
		r0["protocol"] = "ws:"
		ACCU = r20
	}
	else
	{
		r19 = r0["protocol"]
		if (r19 === "https:")
		{
			r20 = "wss:"
			r0["protocol"] = "wss:"
			ACCU = r20
		}
	}
	Scope[1199][5]["_url"] = r0[<invalid-map:66657268]
	r19 = r0["protocol"]
	r1 = r19 === "wss:"
	r19 = r0["protocol"]
	r2 = r19 === "ws+unix:"
	r3 = undefined
	r19 = r0["protocol"]
	if (!r19 === "ws:")
		&& (!r1)
		&& (!r2)
	{
		r3 = "The URL's protocol must be one of \"ws:\", \"wss:\", \"http:\", \"https:\", or \"ws+unix:\""
	}
	else
	{
		if (r2)
			&& (!r0["pathname"])
		{
			r3 = "The URL's pathname is empty"
		}
		else
		{
			if (r0["hash"])
			{
				r3 = "The URL contains a fragment identifier"
			}
		}
	}
	if (r3)
	{
		ACCU = SyntaxError
		r17 = new SyntaxError(r3)
		if (Scope[1199][5]["_redirects"] === 0)
		{
			throw r17
		}
		ACCU = Scope[1195][31](Scope[1199][5], r17)
		return undefined
	}
	ACCU = r1
	if (r1)
	{
		ACCU = 443
	}
	else
	{
		ACCU = 80
	}
	r4 = ACCU
	r20 = Scope[1195][6](16)
	r19 = r20["toString"]
	r21 = "base64"
	Scope[1199][7] = r19(r21)
	ACCU = r1
	if (r1)
	{
		ACCU = Scope[1195][2]["request"]
	}
	else
	{
		ACCU = Scope[1195][3]["request"]
	}
	r5 = ACCU
	Scope[1199][8] = new Set(r0)
	Scope[1199][9] = undefined
	ACCU = Scope[1199][6]["createConnection"]
	if (!Scope[1199][6]["createConnection"])
	{
		ACCU = r1
		if (r1)
		{
			ACCU = Scope[1195][33]
		}
		else
		{
			ACCU = Scope[1195][32]
		}
	}
	Scope[1199][6]["createConnection"] = ACCU
	ACCU = Scope[1199][6]["defaultPort"]
	if (!Scope[1199][6]["defaultPort"])
	{
		ACCU = r4
	}
	Scope[1199][6]["defaultPort"] = ACCU
	ACCU = r0["port"]
	if (!r0["port"])
	{
		ACCU = r4
	}
	Scope[1199][6]["port"] = ACCU
	r21 = r0["hostname"]
	r20 = r21[<invalid-map:72617473]
	r22 = "["
	ACCU = r20(r22)
	if (r20(r22))
	{
		r21 = r0["hostname"]
		r20 = r21[<invalid-map:63696c73]
		ACCU = r20(1, -1)
	}
	else
	{
		ACCU = r0["hostname"]
	}
	Scope[1199][6]["host"] = ACCU
	r20 = { ...Scope[1199][6]["headers"] }
	r20["Sec-WebSocket-Version"] = Scope[1199][6]["protocolVersion"]
	r20["Sec-WebSocket-Key"] = Scope[1199][7]
	r20["Connection"] = "Upgrade"
	r20["Upgrade"] = "websocket"
	Scope[1199][6]["headers"] = r20
	r20 = r0["pathname"]
	Scope[1199][6]["path"] = (r20 + r0[<invalid-map:72616573])
	Scope[1199][6]["timeout"] = Scope[1199][6]["handshakeTimeout"]
	if (Scope[1199][6]["perMessageDeflate"])
	{
		if (!Scope[1199][6]["perMessageDeflate"] === true)
		{
			ACCU = Scope[1199][6]["perMessageDeflate"]
		}
		else
		{
		}
		r20 = {}
		ACCU = Scope[1195][9]
		Scope[1199][9] = new Scope[1195][9](r20, false, Scope[1199][6]["maxPayload"])
		r22 = ToName(Scope[1195][9]["extensionName"])
		{}[r22] = Scope[1199][9]["offer"]()
		r20 = Scope[1195][21]({})
		Scope[1199][6]["headers"]["Sec-WebSocket-Extensions"] = Scope[1195][21]({})
		ACCU = r20
	}
	r19 = Scope[1199][3]
	if (Scope[1199][3]["length"])
	{
		r20 = GetIterator(Scope[1199][3])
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
				r6 = r26
				r16 = r6
				if (!typeof(r16) == "string")
					|| (!Scope[None][28][<invalid-map:74736574](r16))
					|| (Scope[1199][8]["has"](r16))
				{
					r27 = "An invalid or duplicated subprotocol was specified"
					ACCU = SyntaxError
					throw new SyntaxError(r27)
					ACCU = Scope[1199][8]["add"](r16)
				}
				ACCU = -1
				r23 = -1
				r22 = -1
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
			}
		}
		if (r22 === 0)
		{
			ACCU = r24
			throw r23
		}
		r22 = ","
		Scope[1199][6]["headers"]["Sec-WebSocket-Protocol"] = Scope[1199][3][<invalid-map:6e696f6a](r22)
	}
	if (Scope[1199][6][<undefined])
	{
		if (Scope[1199][6]["protocolVersion"] < 13)
		{
			Scope[1199][6]["headers"]["Sec-WebSocket-Origin"] = Scope[1199][6][<undefined]
			ACCU = Scope[1199][6][<undefined]
		}
		else
		{
			Scope[1199][6]["headers"]["Origin"] = Scope[1199][6][<undefined]
			ACCU = Scope[1199][6][<undefined]
		}
	}
	ACCU = r0["username"]
	if (!r0["username"])
	{
		ACCU = r0["password"]
	}
	if (ACCU)
	{
		r20 = String(r0["username"])
		r20 = (r20 + ":")
		ACCU = (r20 + String(r0["password"]))
		r20 = (r20 + String(r0["password"]))
		Scope[1199][6]["auth"] = ACCU
		ACCU = r20
	}
	if (r2)
	{
		r21 = ":"
		r14 = Scope[1199][6]["path"][<invalid-map:696c7073](r21)
		Scope[1199][6]["socketPath"] = r14[0]
		Scope[1199][6]["path"] = r14[1]
	}
	Scope[1199][10] = undefined
	if (Scope[1199][6]["followRedirects"])
	{
		r19 = Scope[1199][5]["_redirects"]
		if (Scope[1199][5]["_redirects"] === 0)
		{
			Scope[1199][5]["_originalIpc"] = r2
			Scope[1199][5]["_originalSecure"] = r1
			ACCU = r2
			if (r2)
			{
				ACCU = Scope[1199][6]["socketPath"]
			}
			else
			{
				ACCU = r0["host"]
			}
			Scope[1199][5]["_originalHostOrSocketPath"] = ACCU
			ACCU = Scope[1199][2]
			if (Scope[1199][2])
			{
				ACCU = Scope[1199][2]["headers"]
			}
			r9 = ACCU
			r20 = Scope[1199][2]
			r19 = { ...Scope[1199][2] }
			r19["headers"] = {}
			Scope[1199][2] = r19
			if (r9)
			{
				r21 = Object[<invalid-map:72746e65](r9)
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
						r7 = r26
						r28 = GetIterator(r7)
						r27 = r28["next"]
						r29 = false
						ACCU = null
						r32 = null
						r33 = <context>
						try
						{
							if (!false)
							r29 = true
							r34 = r27()
							ACCU = r34["done"]
								&& (!r34["done"])
							{
								r34 = r34["value"]
								r29 = false
								ACCU = r34
							}
							else
							{
								r12 = undefined
								if (!r29)
								r29 = true
								r34 = r27()
									&& (!r34["done"])
								{
									r34 = r34["value"]
									r29 = false
									ACCU = r34
								}
								else
								{
									r13 = undefined
									r31 = -1
									r30 = -1
								}
							}
						}
						catch
						{
							r31 = ACCU
							r30 = 0
							r32 = null
						}
						ACCU = r29
						if (!r29)
						{
							r35 = <context>
							try
							{
								if (!r28["return"] == undefined)
								{
									r36 = r28["return"]
									ACCU = r36()
								}
								catch {}
								if (r30 === 0)
								{
									ACCU = r32
									r22 = 0
									r24 = null
									r23 = r31
									break
									r27 = r12[<invalid-map:6f4c6f74]
									r27 = r27()
									Scope[1199][2]["headers"][r27] = r13
								}
								r23 = -1
								r22 = -1
							}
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
					}
				}
				if (r22 === 0)
				{
					ACCU = r24
					throw r23
				}
			}
		}
		else
		{
			r21 = "redirect"
			r19 = Scope[1199][5]["listenerCount"](r21)
			if (r19 === 0)
			{
				ACCU = r2
				if (r2)
				{
					ACCU = Scope[1199][5]["_originalIpc"]
					if (Scope[1199][5]["_originalIpc"])
					{
						ACCU = Scope[1199][6]["socketPath"] === Scope[1199][5]["_originalHostOrSocketPath"]
					}
					else
					{
						ACCU = false
					}
				}
				else
				{
					ACCU = Scope[1199][5]["_originalIpc"]
					if (Scope[1199][5]["_originalIpc"])
					{
						ACCU = false
					}
					else
					{
						r19 = r0["host"]
						ACCU = r19 === Scope[1199][5]["_originalHostOrSocketPath"]
					}
				}
				r8 = ACCU
				ACCU = !(ACCU)
				if (!!(ACCU))
				{
					ACCU = Scope[1199][5]["_originalSecure"]
					if (Scope[1199][5]["_originalSecure"])
					{
						ACCU = !(r1)
					}
				}
				if (ACCU)
				{
					delete Scope[1199][6]["headers"]["authorization"]
					delete Scope[1199][6]["headers"][<undefined]
					if (!r8)
					{
						delete Scope[1199][6]["headers"]["host"]
					}
					r20 = undefined
					Scope[1199][6]["auth"] = undefined
					ACCU = r20
				}
			}
		}
		if (Scope[1199][6]["auth"])
		{
			if (!(Scope[1199][2]["headers"]["authorization"]))
			{
				r20 = "Basic"
				r22 = Buffer["from"](Scope[1199][6]["auth"])
				r21 = r22["toString"]
				r23 = "base64"
				ACCU = (r20 + r21(r23))
				r20 = (r20 + r21(r23))
				Scope[1199][2]["headers"]["authorization"] = ACCU
				ACCU = r20
			}
		}
		r20 = r5(Scope[1199][6])
		Scope[1199][5]["_req"] = r5(Scope[1199][6])
		Scope[1199][10] = r20
		if (Scope[1199][5]["_redirects"])
		{
			r21 = "redirect"
			ACCU = Scope[1199][5]["emit"](r21, Scope[1199][5]["url"], Scope[1199][10])
		}
	}
	else
	{
		r20 = r5(Scope[1199][6])
		Scope[1199][5]["_req"] = r5(Scope[1199][6])
		Scope[1199][10] = r20
	}
	if (Scope[1199][6]["timeout"])
	{
		r21 = "timeout"
		ACCU = Scope[1199][10]["on"](r21, func_unknown_446687)
	}
	r21 = "error"
	ACCU = Scope[1199][10]["on"](r21, func_unknown_446750)
	r21 = "response"
	ACCU = Scope[1199][10]["on"](r21, func_unknown_446817)
	r21 = "upgrade"
	ACCU = Scope[1199][10]["on"](r21, func_unknown_447224)
	if (Scope[1199][6]["finishRequest"])
	{
		ACCU = Scope[1199][6]["finishRequest"](Scope[1199][10], Scope[1199][5])
	}
	else
	{
		ACCU = Scope[1199][10]["end"]()
	}
	return undefined
}
