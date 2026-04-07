function func_unknown_1270853(a0)
{
	r3 = "RequestInit"
	r4 = "signal"
	r2 = a0
	return Scope[675][25]["converters"][<undefined](r2, r3, r4, {"strict": <false})
}
function func_unknown_1269916(a0, a1, a2)
{
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		r2 = a0
		r3 = a1
		r4 = a2
		ACCU = Scope[675][25]["converters"]["USVString"](r2, r3, r4)
	}
	else
	{
		ACCU = a0 instanceof Scope[675][38]
		if (a0 instanceof Scope[675][38])
		{
			r2 = a0
			r3 = a1
			r4 = a2
			ACCU = Scope[675][25]["converters"][<undefined](r2, r3, r4)
		}
		else
		{
			r2 = a0
			r3 = a1
			r4 = a2
			ACCU = Scope[675][25]["converters"]["USVString"](r2, r3, r4)
		}
	}
	return ACCU
}
function func_unknown_1267468(a0, a1)
{
	if (a1["depth"] === null)
	{
		a1["depth"] = 2
		ACCU = 2
	}
	if (!a1["colors"] == undefined)
	{
		a1["colors"] = true
		ACCU = true
	}
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["method"] = this["method"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["url"] = this["url"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["headers"] = this["headers"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["destination"] = this["destination"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}[<undefined] = this[<undefined]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["referrerPolicy"] = this["referrerPolicy"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["mode"] = this["mode"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["credentials"] = this["credentials"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["cache"] = this["cache"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["redirect"] = this["redirect"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["integrity"] = this["integrity"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["keepalive"] = this["keepalive"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["isReloadNavigation"] = this["isReloadNavigation"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["isHistoryNavigation"] = this["isHistoryNavigation"]
	{"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value}["signal"] = this["signal"]
	r1 = "Request"
	return (r1 + String(Scope[675][13]["formatWithOptions"](a1, {"method": <uninitialized_value, "url": <uninitialized_value, "headers": <uninitialized_value, "destination": <uninitialized_value, <undefined: <uninitialized_value, "referrerPolicy": <uninitialized_value, "mode": <uninitialized_value, "credentials": <uninitialized_value, "cache": <uninitialized_value, "redirect": <uninitialized_value, "integrity": <uninitialized_value, "keepalive": <uninitialized_value, "isReloadNavigation": <uninitialized_value, "isHistoryNavigation": <uninitialized_value, "signal": <uninitialized_value})))
}
function func_unknown_1267106()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	if (Scope[675][4](this))
	{
		r5 = "unusable"
		ACCU = TypeError
		throw new TypeError(r5)
	}
	r5 = this[Scope[675][23]]
	r0 = Scope[675][40](r5)
	r1 = new <undefined(r0)
	r4 = this["signal"]
	if (r4["aborted"])
	{
		r4 = r1["abort"]
		r6 = this["signal"]
		r6 = r6[<invalid-map:73616572]
		ACCU = r4(r6)
	}
	else
	{
		r6 = this["signal"]
		r2 = Scope[675][35]["get"](r6)
		if (Scope[675][35]["get"](r6) === undefined)
		{
			r2 = new Set(r0)
			r6 = this["signal"]
			ACCU = Scope[675][35]["set"](r6, r2)
		}
		ACCU = WeakRef
		r3 = new WeakRef(r1)
		r4 = r2["add"]
		ACCU = r4(r3)
		r6 = r1["signal"]
		r7 = Scope[675][36](r3)
		ACCU = Scope[675][12]["addAbortListener"](r6, r7)
	}
	r6 = r1["signal"]
	r8 = this[Scope[675][21]]
	r7 = Scope[675][9](r8)
	r5 = r0
	return Scope[675][41](r5, r6, r7)
}
function func_unknown_1267063()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	return "half"
}
function func_unknown_1266971()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	ACCU = r0[<undefined]
	//ToBoolean
	if (r0[<undefined])
	{
		r2 = this[Scope[675][23]]
		r2 = r2[<undefined]
		r2 = r2["stream"]
		ACCU = Scope[675][12]["isDisturbed"](r2)
	}
	return ACCU
}
function func_unknown_1266890()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	ACCU = r0[<undefined]
	if (r0[<undefined])
	{
		r0 = this[Scope[675][23]]
		r0 = r0[<undefined]
		ACCU = r0["stream"]
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_1266843()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	return this[Scope[675][22]]
}
function func_unknown_1266776()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["historyNavigation"]
}
function func_unknown_1266697()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["reloadNavigation"]
}
function func_unknown_1266626()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["keepalive"]
}
function func_unknown_1266564()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["integrity"]
}
function func_unknown_1266503()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["redirect"]
}
function func_unknown_1266446()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["cache"]
}
function func_unknown_1266407()
{
	r0 = this[Scope[675][23]]
	return r0["credentials"]
}
function func_unknown_1266348()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["mode"]
}
function func_unknown_1266286()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["referrerPolicy"]
}
function func_unknown_1266130()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	r0 = r0[<undefined]
	ACCU = r0 === "no-referrer"
	if (r0 === "no-referrer")
	{
		ACCU = ""
	}
	else
	{
		r0 = this[Scope[675][23]]
		r0 = r0[<undefined]
		ACCU = r0 === "client"
		if (r0 === "client")
		{
			ACCU = "about:client"
		}
		else
		{
			r1 = this[Scope[675][23]]
			r1 = r1[<undefined]
			r0 = r1["toString"]
			ACCU = r0()
		}
	}
	return ACCU
}
function func_unknown_1266067()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["destination"]
}
function func_unknown_1266013()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	return this[Scope[675][21]]
}
function func_unknown_1265956()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r1 = this[Scope[675][23]]
	r1 = r1["url"]
	return Scope[675][26](r1)
}
function func_unknown_1265903()
{
	ACCU = Scope[675][25]["brandCheck"](this, Scope[676][2])
	r0 = this[Scope[675][23]]
	return r0["method"]
}
function func_unknown_1261015(a0, a1)
{
	r3 = unmapped(a0)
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
	ACCU = Scope[675][25]["util"]["markAsUncloneable"](this)
	if (r0 === Scope[675][27])
	{
		return undefined
	}
	r6 = "Request constructor"
	r39 = r3
	r41 = r6
	ACCU = Scope[675][25]["argumentLengthCheck"](r39, 1, r41)
	r41 = "input"
	r39 = r0
	r40 = r6
	r0 = Scope[675][25]["converters"]["RequestInfo"](r39, r40, r41)
	r41 = "init"
	r39 = r1
	r40 = r6
	r1 = Scope[675][25]["converters"]["RequestInit"](r39, r40, r41)
	r7 = null
	r8 = null
	r10 = null
	if (typeof(r0) == "string")
	{
		this[Scope[675][24]] = r1["dispatcher"]
		ACCU = undefined
		r36 = undefined
		r37 = <context>
		try
		{
			ACCU = <undefined
			r39 = r0
			ACCU = new <undefined(r39, Scope[675][16]["settingsObject"]["baseUrl"])
			r36 = new <undefined(r39, Scope[675][16]["settingsObject"]["baseUrl"])
		}
		catch
		{
			r38 = ACCU
			ACCU = null
			r38 = Scope[676]
			r40 = "Failed to parse URL from"
			r40 = (r40 + r0)
			{"cause": <uninitialized_value}["cause"] = Scope[677][2]
			ACCU = TypeError
			throw new TypeError(r40, {"cause": <uninitialized_value})
		}
		if (r36["username"])
			|| (r36["password"])
		{
			r38 = "Request cannot be constructed from a URL that includes credentials:"
			r38 = (r38 + r0)
			ACCU = TypeError
			throw new TypeError(r38)
		}
		[0][0] = r36
		{"urlList": <uninitialized_value}["urlList"] = [0]
		r7 = Scope[675][39]({"urlList": <uninitialized_value})
		r8 = "cors"
	}
	else
	{
		ACCU = r1["dispatcher"]
		r37 = this
		if (!r1["dispatcher"])
		{
			ACCU = r0[Scope[675][24]]
		}
		r37[Scope[675][24]] = ACCU
		r38 = r0 instanceof Scope[676][2]
		ACCU = Scope[675][28](r38)
		r7 = r0[Scope[675][23]]
		r10 = r0[Scope[675][22]]
	}
	r12 = "client"
	r4 = r7[<undefined]
	ACCU = r7[<undefined] == null
	if (r7[<undefined] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r4["constructor"]
	}
	r5 = ACCU
	ACCU = ACCU == null
	if (ACCU == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r5["name"]
	}
	r37 = ACCU
	if (r37 === "EnvironmentSettingsObject")
	{
