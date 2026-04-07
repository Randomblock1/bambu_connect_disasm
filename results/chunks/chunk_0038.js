function func_unknown_1354309()
{
	if (!(process["platform"] === "darwin"))
	{
		ACCU = Scope[1][15]["app"]["quit"]()
	}
	return undefined
}
function func_unknown_1354054()
{
	r0 = Scope[1]
	Scope[17][2] = null
	r3 = "https"
	ACCU = Scope[1][15]["protocol"]["handle"](r3, Scope[1][2460])
	ACCU = Scope[1][2462]()
	Scope[17][2] = process["argv"][<invalid-map:646e6966](func_unknown_1354122)
	if (Scope[17][2])
	{
		if (!Scope[1][2461] == null)
		{
			r3 = "did-finish-load"
			ACCU = Scope[1][2461]["webContents"]["once"](r3, func_unknown_1354211)
		}
	}
	return undefined
}
function func_unknown_1354211()
{
	ACCU = <undefined(func_unknown_1354227, 1000)
	return undefined
}
function func_unknown_1354227()
{
	if (!Scope[1][2461] == null)
	{
		ACCU = Scope[1][2461]["webContents"]["send"](Scope[1][60], Scope[17][2])
	}
	return undefined
}
function func_unknown_1354122(a0)
{
	r0 = a0[<invalid-map:72617473]
	r2 = "bambu-connect://"
	return r0(r2)
}
function func_unknown_1353477(a0)
{
	r1 = Scope[1]
	Scope[18][2] = a0
	r2 = <closure>
	r3 = this
	r0 = a0
	ACCU = null
	Scope[18][3] = null
	r2 = <context>
	try
	{
		r9 = "preload.js"
		{"sandbox": <false, "webSecurity": <false, "preload": <uninitialized_value, "devTools": <uninitialized_value}["preload"] = Scope[1][16][<invalid-map:6e696f6a](Scope[1][2], r9)
		{"sandbox": <false, "webSecurity": <false, "preload": <uninitialized_value, "devTools": <uninitialized_value}["devTools"] = !(Scope[1][64])
		{"show": <false, "maximizable": <true, "webPreferences": <uninitialized_value}["webPreferences"] = {"sandbox": <false, "webSecurity": <false, "preload": <uninitialized_value, "devTools": <uninitialized_value}
		ACCU = Scope[1][15]["BrowserWindow"]
		r3 = new Scope[1][15]["BrowserWindow"]({"show": <false, "maximizable": <true, "webPreferences": <uninitialized_value})
		ACCU = Scope[1][2461]
		Scope[1][2461] = r3
		ACCU = Scope[1][2461][<invalid-map:6978616d]()
		ACCU = Scope[1][2461]["show"]()
		ACCU = Scope[1][175]["connect"](Scope[1][15]["ipcMain"], Scope[1][2461])
		Scope[18][3] = Scope[1][1836]()
		r8 = "../renderer/main_window/index.html"
		r5 = Scope[1][16][<invalid-map:6e696f6a](Scope[1][2], r8)
		ACCU = Scope[1][2461]["loadFile"](r5)
		ACCU = Scope[1][2461]["webContents"]["openDevTools"]()
		ACCU = Scope[1][149](Scope[1][2461])
		r5 = <undefined
		ACCU = Scope[1][2461]["on"](r5, func_unknown_1353817)
		r5 = "did-finish-load"
		ACCU = Scope[1][2461]["webContents"]["once"](r5, func_unknown_1353879)
		ACCU = Scope[1][2461]["webContents"]["setWindowOpenHandler"](func_unknown_1353985)
		r4 = undefined
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_1353985(a0)
{
	if (!Scope[1][2461] == null)
	{
		r2 = a0["url"]
		ACCU = Scope[1][2461]["loadURL"](r2)
	}
	return {"action": "deny"}
}
function func_unknown_1353879()
{
	ACCU = <undefined(func_unknown_1353895, 1000)
	return undefined
}
function func_unknown_1353895()
{
	if (Scope[18][2])
	{
		if (!Scope[1][2461] == null)
		{
			ACCU = Scope[1][2461]["webContents"]["send"](Scope[1][60], Scope[18][2])
		}
	}
	return undefined
}
function func_unknown_1353817()
{
	ACCU = Scope[18][3]()
	ACCU = Scope[1][150]()
	ACCU = Scope[1][2461]
	Scope[1][2461] = null
	return undefined
}
function func_unknown_1353363(a0, a1)
{
	r0 = a1
	if (Scope[1][2461])
	{
		ACCU = Scope[1][2461]["show"]()
		ACCU = Scope[1][2461][<undefined]()
		ACCU = Scope[1][2461]["webContents"]["send"](Scope[1][60], r0)
	}
	else
	{
		ACCU = Scope[1][2462](r0)
	}
	return undefined
}
function func_unknown_1353238(a0, a1, a2)
{
	if (Scope[1][2461])
	{
		if (Scope[1][2461]["isMinimized"]())
		{
			ACCU = Scope[1][2461]["restore"]()
		}
		ACCU = Scope[1][2461][<undefined]()
		r2 = Array.from(a1)
		r1 = r2[<invalid-map:706f70]
		r0 = r1()
		if (r1())
		{
			ACCU = Scope[1][2461]["webContents"]["send"](Scope[1][60], r0)
		}
	}
	return undefined
}
function func_unknown_1352748(a0)
{
	r2 = "main - \x6355\x83b70*\x5904\x7406\x5f02\x5e38:"
	if (!a0)
	{
	}
	r5 = {}
	r3 = <invalid-map:4e4f534a[<invalid-map:69727473](r5)
	ACCU = Scope[1][147]["error"](r2, r3)
	return undefined
}
async function func_unknown_1351301(a0, a1)
{
	r3 = <closure>
	r4 = this
	r2 = ACCU
	r3 = <context>
	try
	{
		r0 = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a1
		}
		r1 = ACCU
		r4 = <context>
		try
		{
			r6 = Scope[1][2457](r0, r1)
			r5 = r2
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r2)
			if (!r6 === 0)
			{
				throw r5
			}
			r6 = r5
			r5 = r2
			ACCU = r6
			return r6
		}
		catch {}
		r5 = ACCU
		ACCU = null
		r5 = Scope[1]
		if (Scope[19][2])
		{
			if (typeof(Scope[19][2]) == "object")
			{
				ACCU = Error[<invalid-map:74706163](Scope[19][2])
			}
		}
		throw Scope[19][2]
	}
	catch {}
	r5 = ACCU
	r4 = r2
	return r5
}
function func_unknown_1245787()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = this[Scope[1][2356]]
		r2 = Scope[1][2351](r4)
		r3 = r2()
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		this[Scope[1][2359]] = 0
		r3 = this[Scope[1][2354]]
		r3 = r3[Scope[1][2361]["kClients"]]
		r2 = r3[<invalid-map:656c6564]
		r4 = this[Scope[1][2357]]
		ACCU = r2(r4)
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1245747(a0)
{
	r2 = this[Scope[1][2353]]
	ACCU = Scope[1][2360]
	r1 = a0
	return new Scope[1][2360](r1, r2)
}
function func_unknown_1245719()
{
	return this[Scope[1][2359]]
}
function func_unknown_1245418(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = a1
	r7 = r0
	r4 = r9
	if (!r8)
	{
		ACCU = r7
		r4 = new r4(r5, r6)
	}
	ACCU = this
	this = r4
	if (!a1)
		|| (!a1["agent"])
	r3 = a1["agent"]
		|| (!typeof(r3["dispatch"]) == "function")
	{
		r4 = "Argument opts.agent must implement Agent"
		ACCU = Scope[1][2362]
		throw new Scope[1][2362](r4)
	}
	this[Scope[1][2354]] = a1["agent"]
	this[Scope[1][2357]] = a0
	this[Scope[1][2353]] = []
	this[Scope[1][2359]] = 1
	this[Scope[1][2358]] = this["dispatch"]
	r6 = this[<undefined]
	r5 = r6["bind"]
	this[Scope[1][2356]] = r5(this)
	this["dispatch"] = Scope[1][2352][<invalid-map:6c6c6163](this)
	this[<undefined] = this[Scope[1][2355]]
	return this
}
function func_unknown_1245081()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r4 = this[Scope[1][2344]]
		r2 = Scope[1][2339](r4)
		r3 = r2()
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		this[Scope[1][2347]] = 0
		r3 = this[Scope[1][2342]]
		r3 = r3[Scope[1][2349]["kClients"]]
		r2 = r3[<invalid-map:656c6564]
		r4 = this[Scope[1][2345]]
		ACCU = r2(r4)
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_1245041(a0)
{
	r2 = this[Scope[1][2341]]
	ACCU = Scope[1][2348]
	r1 = a0
	return new Scope[1][2348](r1, r2)
}
function func_unknown_1245013()
{
	return this[Scope[1][2347]]
}
function func_unknown_1244712(a0, a1)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = a1
	r7 = r0
	r4 = r9
	if (!r8)
	{
		ACCU = r7
		r4 = new r4(r5, r6)
	}
	ACCU = this
	this = r4
	if (!a1)
		|| (!a1["agent"])
	r3 = a1["agent"]
		|| (!typeof(r3["dispatch"]) == "function")
	{
		r4 = "Argument opts.agent must implement Agent"
		ACCU = Scope[1][2350]
		throw new Scope[1][2350](r4)
	}
	this[Scope[1][2342]] = a1["agent"]
	this[Scope[1][2345]] = a0
	this[Scope[1][2341]] = []
	this[Scope[1][2347]] = 1
	this[Scope[1][2346]] = this["dispatch"]
	r6 = this[<undefined]
	r5 = r6["bind"]
	this[Scope[1][2344]] = r5(this)
	this["dispatch"] = Scope[1][2340][<invalid-map:6c6c6163](this)
	this[<undefined] = this[Scope[1][2343]]
	return this
}
function func_unknown_1244383()
{
	this[Scope[1][2334]] = true
	return this
}
function func_unknown_1244281(a0)
{
	if (typeof(a0) == "undefined")
	{
		r1 = "trailers must be defined"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r1)
	}
	this[Scope[1][2333]] = a0
	return this
}
function func_unknown_1244178(a0)
{
	if (typeof(a0) == "undefined")
	{
		r1 = "headers must be defined"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r1)
	}
	this[Scope[1][2332]] = a0
	return this
}
function func_unknown_1244044(a0)
{
	if (typeof(a0) == "undefined")
	{
		r2 = "error must be defined"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r2)
	}
	r2 = this[Scope[1][2330]]
	r3 = this[Scope[1][2331]]
	{"error": <uninitialized_value}["error"] = a0
	r0 = Scope[1][2329](r2, r3, {"error": <uninitialized_value})
	ACCU = Scope[1][2338]
	return new Scope[1][2338](r0)
}
function func_unknown_1243478(a0)
{
	r6 = Scope[1]
	Scope[20][2] = this
	Scope[20][3] = a0
	r3 = unmapped(a0)
	if (typeof(Scope[20][3]) == "function")
	{
		r5 = Scope[1][2329](Scope[20][2][Scope[1][2330]], Scope[20][2][Scope[1][2331]], func_unknown_1243515)
		ACCU = Scope[1][2338]
		return new Scope[1][2338](r5)
	}
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "responseOptions": <uninitialized_value}["statusCode"] = Scope[20][3]
	ACCU = r3[1]
	if (r3[1] == undefined)
	{
		ACCU = ""
	}
	else
	{
		ACCU = r3[1]
	}
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "responseOptions": <uninitialized_value}["data"] = ACCU
	ACCU = r3[2]
	if (r3[2] == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = r3[2]
	}
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "responseOptions": <uninitialized_value}["responseOptions"] = ACCU
	ACCU = Scope[20][2]["validateReplyParameters"]({"statusCode": <uninitialized_value, "data": <uninitialized_value, "responseOptions": <uninitialized_value})
	r1 = Scope[20][2]["createMockScopeDispatchData"]({"statusCode": <uninitialized_value, "data": <uninitialized_value, "responseOptions": <uninitialized_value})
	r10 = r1
	r2 = Scope[1][2329](Scope[20][2][Scope[1][2330]], Scope[20][2][Scope[1][2331]], r10)
	ACCU = Scope[1][2338]
	return new Scope[1][2338](r2)
}
function func_unknown_1243515(a0)
{
	r0 = Scope[20][3](a0)
	if (!typeof(Scope[20][3](a0)) == "object")
		|| (r0 == null)
	{
		r3 = "reply options callback must return an object"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r3)
	}
	r4 = r0
	ACCU = _CopyDataProperties({"data": "", "responseOptions": {}}, r4)
	ACCU = Scope[20][2]["validateReplyParameters"]({"data": "", "responseOptions": {}})
	r3 = Scope[20][2]["createMockScopeDispatchData"]({"data": "", "responseOptions": {}})
	return { ...r3 }
}
function func_unknown_1243285(a0)
{
	if (typeof(a0["statusCode"]) == "undefined")
	{
		r1 = "statusCode must be defined"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r1)
	}
	if (!typeof(a0["responseOptions"]) == "object")
		|| (a0["responseOptions"] == null)
	{
		r1 = "responseOptions must be an object"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r1)
	}
	return undefined
}
function func_unknown_1243050(a0)
{
	r0 = a0["statusCode"]
	r1 = a0["data"]
	r2 = a0["responseOptions"]
	r3 = Scope[1][2327](r1)
	if (this[Scope[1][2334]])
	{
		{"content-length": <uninitialized_value}["content-length"] = r3["length"]
		ACCU = {"content-length": <uninitialized_value}
	}
	else
	{
	}
	r4 = {}
	r8 = this[Scope[1][2332]]
	r7 = { ...r8 }
	r8 = r7
	r9 = r4
	ACCU = _CopyDataProperties(r8, r9)
	r9 = r2["headers"]
	ACCU = _CopyDataProperties(r8, r9)
	r5 = r8
	r8 = this[Scope[1][2333]]
	r7 = { ...r8 }
	r9 = r2["trailers"]
	r8 = r7
	ACCU = _CopyDataProperties(r8, r9)
	r6 = r8
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value}["statusCode"] = r0
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value}["data"] = r1
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value}["headers"] = r5
	{"statusCode": <uninitialized_value, "data": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value}["trailers"] = r6
	return {"statusCode": <uninitialized_value, "data": <uninitialized_value, "headers": <uninitialized_value, "trailers": <uninitialized_value}
}
function func_unknown_1242600(a0, a1)
{
	if (!typeof(a0) == "object")
	{
		r2 = "opts must be an object"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r2)
	}
	if (typeof(a0["path"]) == "undefined")
	{
		r2 = "opts.path must be defined"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r2)
	}
	if (typeof(a0["method"]) == "undefined")
	{
		r2 = "GET"
		a0["method"] = "GET"
		ACCU = r2
	}
	if (typeof(a0["path"]) == "string")
	{
		if (a0["query"])
		{
			r3 = a0["path"]
			r4 = a0["query"]
			a0["path"] = Scope[1][2337](r3, r4)
		}
		else
		{
			r2 = a0["path"]
			r3 = "data://"
			ACCU = <undefined
			r0 = new <undefined(r2, r3)
			r2 = r0["pathname"]
			a0["path"] = (r2 + r0[<invalid-map:72616573])
		}
	}
	if (typeof(a0["method"]) == "string")
	{
		r3 = a0["method"]
		r2 = r3[<invalid-map:70556f74]
		ACCU = r2()
		r2 = r2()
		a0["method"] = ACCU
		ACCU = r2
	}
	this[Scope[1][2331]] = Scope[1][2328](a0)
	this[Scope[1][2330]] = a1
	this[Scope[1][2332]] = {}
	this[Scope[1][2333]] = {}
	this[Scope[1][2334]] = false
	return undefined
}
function func_unknown_1242435(a0)
{
	if (!typeof(a0) == "number")
		|| (!Number[<invalid-map:6e497369](a0))
		|| (a0 <= 0)
	{
		r1 = "repeatTimes must be a valid integer > 0"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r1)
	}
	r0 = this[Scope[1][2335]]
	r0["times"] = a0
	return this
}
function func_unknown_1242395()
{
	r0 = this[Scope[1][2335]]
	r0["persist"] = true
	return this
}
function func_unknown_1242252(a0)
{
	if (!typeof(a0) == "number")
		|| (!Number[<invalid-map:6e497369](a0))
		|| (a0 <= 0)
	{
		r1 = "waitInMs must be a valid integer > 0"
		ACCU = Scope[1][2336]
		throw new Scope[1][2336](r1)
	}
	r0 = this[Scope[1][2335]]
	r0["delay"] = a0
	return this
}
function func_unknown_1242232(a0)
{
	this[Scope[1][2335]] = a0
	return undefined
}
function func_unknown_1236394(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	ACCU = Error[<invalid-map:74706163](this, Scope[16][2])
	this["name"] = "MockNotMatchedError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "The request does not match any registered mock dispatches"
	}
	r3["message"] = ACCU
	this["code"] = "UND_MOCK_ERR_MOCK_NOT_MATCHED"
	return this
}
function func_unknown_1235837(a0)
{
	r0 = Scope[1]
	Scope[21][2] = this
	Scope[21][3] = a0
	Scope[21][4] = null
	Scope[21][5] = null
	Scope[21][4] = Scope[21][2]["callback"]
	Scope[21][5] = Scope[21][2]["opaque"]
	ACCU = Scope[1][2300](Scope[21][2])
	if (Scope[21][4])
	{
		Scope[21][2]["callback"] = null
		ACCU = <undefined(func_unknown_1235920)
	}
	return undefined
}
function func_unknown_1235920()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[21][5]
	ACCU = Scope[21][2]["runInAsyncScope"](Scope[21][4], null, Scope[21][3], {"opaque": <uninitialized_value})
	return undefined
}
function func_unknown_1235574(a0, a1, a2)
{
	r0 = this["callback"]
	r1 = this["opaque"]
	r2 = this[<invalid-map:746e6f63]
	ACCU = Scope[1][2300](this)
	this["callback"] = null
	r3 = a1
	if (!(r3 == null))
	{
		r4 = this["responseHeaders"]
		ACCU = r4 === "raw"
		if (r4 === "raw")
		{
			ACCU = Scope[1][2298]["parseRawHeaders"](a1)
		}
		else
		{
			ACCU = Scope[1][2298]["parseHeaders"](a1)
		}
		r3 = ACCU
	}
	r4 = this["runInAsyncScope"]
	{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["statusCode"] = a0
	{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["headers"] = r3
	{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["socket"] = a2
	{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["opaque"] = r1
	{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = r2
	r5 = this
	r6 = r0
	ACCU = r4(r6, null, null, {"statusCode": <uninitialized_value, "headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value})
	return undefined
}
function func_unknown_1235528()
{
	r1 = "bad connect"
	ACCU = Scope[1][2297]
	throw new Scope[1][2297](r1, null)
}
function func_unknown_1235428(a0, a1)
{
	if (this[<invalid-map:73616572])
	{
		r1 = this[<invalid-map:73616572]
		ACCU = a0(r1)
		return undefined
	}
	r1 = this["callback"]
	ACCU = Scope[1][2295](r1)
	this["abort"] = a0
	this[<invalid-map:746e6f63] = a1
	return undefined
}
function func_unknown_1235008(a0, a1)
{
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r7 = "invalid opts"
		ACCU = Scope[1][2296]
		throw new Scope[1][2296](r7)
	}
	if (!typeof(a1) == "function")
	{
		r7 = "invalid callback"
		ACCU = Scope[1][2296]
		throw new Scope[1][2296](r7)
	}
	r2 = a0["signal"]
	r3 = a0["opaque"]
	r4 = a0["responseHeaders"]
	if (r2)
	{
		if (!typeof(r2["on"]) == "function")
		{
			if (!typeof(r2[<undefined]) == "function")
			{
				r7 = "signal must be an EventEmitter or EventTarget"
				ACCU = Scope[1][2296]
				throw new Scope[1][2296](r7)
			}
		}
	}
	r8 = "UNDICI_CONNECT"
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r9 = r0
	r7 = r11
	if (!r10)
	{
		ACCU = r9
		r7 = new r7(r8)
	}
	ACCU = this
	this = r7
	ACCU = r3
	r6 = this
	if (!r3)
	{
		ACCU = null
	}
	r6["opaque"] = ACCU
	ACCU = r4
	r6 = this
	if (!r4)
	{
		ACCU = null
	}
	r6["responseHeaders"] = ACCU
	this["callback"] = a1
	this["abort"] = null
	ACCU = Scope[1][2299](this, r2)
	return this
}
function func_unknown_1234399(a0)
{
	r0 = Scope[1]
	Scope[22][2] = this
	Scope[22][3] = a0
	Scope[22][4] = null
	Scope[22][5] = null
	Scope[22][4] = Scope[22][2]["callback"]
	Scope[22][5] = Scope[22][2]["opaque"]
	ACCU = Scope[1][2291](Scope[22][2])
	if (Scope[22][4])
	{
		Scope[22][2]["callback"] = null
		ACCU = <undefined(func_unknown_1234482)
	}
	return undefined
}
function func_unknown_1234482()
{
	{"opaque": <uninitialized_value}["opaque"] = Scope[22][5]
	ACCU = Scope[22][2]["runInAsyncScope"](Scope[22][4], null, Scope[22][3], {"opaque": <uninitialized_value})
	return undefined
}
function func_unknown_1234150(a0, a1, a2)
{
	r5 = a0 === 101
	ACCU = Scope[1][2292](r5)
	r0 = this["callback"]
	r1 = this["opaque"]
	r2 = this[<invalid-map:746e6f63]
	ACCU = Scope[1][2291](this)
	this["callback"] = null
	r4 = this["responseHeaders"]
	ACCU = r4 === "raw"
	if (r4 === "raw")
	{
		ACCU = Scope[1][2289]["parseRawHeaders"](a1)
	}
	else
	{
		ACCU = Scope[1][2289]["parseHeaders"](a1)
	}
	r3 = ACCU
	r4 = this["runInAsyncScope"]
	{"headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["headers"] = r3
	{"headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["socket"] = a2
	{"headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["opaque"] = r1
	{"headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = r2
	r5 = this
	r6 = r0
	ACCU = r4(r6, null, null, {"headers": <uninitialized_value, "socket": <uninitialized_value, "opaque": <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value})
	return undefined
}
function func_unknown_1234104()
{
	r1 = "bad upgrade"
	ACCU = Scope[1][2288]
	throw new Scope[1][2288](r1, null)
}
function func_unknown_1234002(a0, a1)
{
	if (this[<invalid-map:73616572])
	{
		r1 = this[<invalid-map:73616572]
		ACCU = a0(r1)
		return undefined
	}
	r1 = this["callback"]
	ACCU = Scope[1][2292](r1)
	this["abort"] = a0
	this[<invalid-map:746e6f63] = null
	return undefined
}
function func_unknown_1233564(a0, a1)
{
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r7 = "invalid opts"
		ACCU = Scope[1][2287]
		throw new Scope[1][2287](r7)
	}
	if (!typeof(a1) == "function")
	{
		r7 = "invalid callback"
		ACCU = Scope[1][2287]
		throw new Scope[1][2287](r7)
	}
	r2 = a0["signal"]
	r3 = a0["opaque"]
	r4 = a0["responseHeaders"]
	if (r2)
	{
		if (!typeof(r2["on"]) == "function")
		{
			if (!typeof(r2[<undefined]) == "function")
			{
				r7 = "signal must be an EventEmitter or EventTarget"
				ACCU = Scope[1][2287]
				throw new Scope[1][2287](r7)
			}
		}
	}
	r8 = "UNDICI_UPGRADE"
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r9 = r0
	r7 = r11
	if (!r10)
	{
		ACCU = r9
		r7 = new r7(r8)
	}
	ACCU = this
	this = r7
	ACCU = r4
	r6 = this
	if (!r4)
	{
		ACCU = null
	}
	r6["responseHeaders"] = ACCU
	ACCU = r3
	r6 = this
	if (!r3)
	{
		ACCU = null
	}
	r6["opaque"] = ACCU
	this["callback"] = a1
	this["abort"] = null
	this[<invalid-map:746e6f63] = null
	ACCU = Scope[1][2290](this, r2)
	return this
}
function func_unknown_1233213(a0)
{
	r0 = this["ret"]
	this["handler"] = null
	ACCU = Scope[1][2279]["destroy"](r0, a0)
	return undefined
}
function func_unknown_1233171(a0)
{
	r0 = this["res"]
	r1 = r0[<invalid-map:68737570]
	ACCU = r1(null)
	return undefined
}
function func_unknown_1233122(a0)
{
	r0 = this["res"]
	r1 = r0[<invalid-map:68737570]
	return r1(a0)
}
function func_unknown_1232327(a0, a1, a2)
{
	r6 = Scope[1]
	Scope[23][2] = this
	if (a0 < 200)
	{
		if (Scope[23][2]["onInfo"])
		{
			ACCU = Scope[23][2]["responseHeaders"] === "raw"
			if (Scope[23][2]["responseHeaders"] === "raw")
			{
				ACCU = Scope[1][2279]["parseRawHeaders"](a1)
			}
			else
			{
				ACCU = Scope[1][2279]["parseHeaders"](a1)
			}
			r5 = ACCU
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value}["statusCode"] = a0
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value}["headers"] = r5
			ACCU = Scope[23][2]["onInfo"]({"statusCode": <uninitialized_value, "headers": <uninitialized_value})
		}
		return undefined
	}
	ACCU = Scope[1][2285]
	Scope[23][2]["res"] = new Scope[1][2285](Scope[23][2][<invalid-map:746e6f63])
	ACCU = undefined
	r3 = undefined
	r7 = <context>
	try
	{
		Scope[23][2]["handler"] = null
		ACCU = Scope[23][2]["responseHeaders"] === "raw"
		if (Scope[23][2]["responseHeaders"] === "raw")
		{
			ACCU = Scope[1][2279]["parseRawHeaders"](a1)
		}
		else
		{
			r4 = Scope[1][2279]["parseHeaders"](a1)
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["statusCode"] = a0
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["headers"] = r4
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}["opaque"] = Scope[23][2]["opaque"]
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<undefined] = Scope[23][2]["res"]
			{"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value}[<invalid-map:746e6f63] = Scope[23][2][<invalid-map:746e6f63]
			r3 = Scope[23][2]["runInAsyncScope"](Scope[23][2]["handler"], null, {"statusCode": <uninitialized_value, "headers": <uninitialized_value, "opaque": <uninitialized_value, <undefined: <uninitialized_value, <invalid-map:746e6f63: <uninitialized_value})
		}
	}
	catch
	{
		r8 = ACCU
		ACCU = null
		r8 = Scope[23]
		r11 = "error"
		ACCU = Scope[23][2]["res"]["on"](r11, Scope[1][2279]["nop"])
		throw Scope[24][2]
	}
	if (!r3)
		|| (!typeof(r3["on"]) == "function")
	{
		r8 = "expected Readable"
		ACCU = Scope[1][2277]
		throw new Scope[1][2277](r8)
	}
	r10 = r3["on"]
	r12 = "data"
	r10 = r10(r12, func_unknown_1232863)
	r9 = r10["on"]
	r11 = "error"
	r9 = r9(r11, func_unknown_1232936)
	r8 = r9["on"]
	r10 = "end"
	r8 = r8(r10, func_unknown_1232985)
	r7 = r8["on"]
	r9 = <undefined
	ACCU = r7(r9, func_unknown_1233034)
	Scope[23][2][<undefined] = r3
	return undefined
}
function func_unknown_1233034()
{
	if (!Scope[23][2]["ret"]["_readableState"]["ended"])
	{
		r4 = new Scope[1][2278](Scope[23][2]["ret"])
		ACCU = Scope[1][2279]["destroy"](Scope[23][2]["ret"], r4)
	}
	return undefined
}
function func_unknown_1232985()
{
	ACCU = Scope[23][2]["ret"][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_1232936(a0)
{
	ACCU = Scope[1][2279]["destroy"](Scope[23][2]["ret"], a0)
	return undefined
}
function func_unknown_1232863(a0)
{
	if (!(Scope[23][2]["ret"][<invalid-map:68737570](a0)))
	{
		if (Scope[23][2][<undefined]["pause"])
		{
			ACCU = Scope[23][2][<undefined]["pause"]()
		}
	}
	return undefined
}
function func_unknown_1232169(a0, a1)
{
	r0 = this["ret"]
	r1 = this["res"]
	if (this[<invalid-map:73616572])
	{
		r3 = this[<invalid-map:73616572]
		ACCU = a0(r3)
		return undefined
	}
	r3 = !(r1)
	r4 = "pipeline cannot be retried"
	ACCU = Scope[1][2282](r3, r4)
	r3 = !(r0["destroyed"])
	ACCU = Scope[1][2282](r3)
	this["abort"] = a0
	this[<invalid-map:746e6f63] = a1
	return undefined
}
function func_unknown_1231080(a0, a1)
{
	r7 = Scope[1]
	Scope[25][2] = this
	if (!a0)
		|| (!typeof(a0) == "object")
	{
		r10 = "invalid opts"
		ACCU = Scope[1][2276]
		throw new Scope[1][2276](r10)
	}
	if (!typeof(a1) == "function")
	{
		r10 = "invalid handler"
		ACCU = Scope[1][2276]
		throw new Scope[1][2276](r10)
	}
	r2 = a0["signal"]
	r3 = a0["method"]
	r4 = a0["opaque"]
	r5 = a0["onInfo"]
	r6 = a0["responseHeaders"]
	if (r2)
	{
		if (!typeof(r2["on"]) == "function")
		{
			if (!typeof(r2[<undefined]) == "function")
			{
				r10 = "signal must be an EventEmitter or EventTarget"
				ACCU = Scope[1][2276]
				throw new Scope[1][2276](r10)
			}
		}
	}
	if (r3 === "CONNECT")
	{
		r10 = "invalid method"
		ACCU = Scope[1][2276]
		throw new Scope[1][2276](r10)
	}
	if (r5)
	{
		if (!typeof(r5) == "function")
		{
			r10 = "invalid onInfo callback"
			ACCU = Scope[1][2276]
			throw new Scope[1][2276](r10)
		}
	}
	r11 = "UNDICI_PIPELINE"
	//FindNonDefaultConstructorOrConstruct
	r9 = <closure>
	r12 = r0
	r10 = r14
	if (!r13)
	{
		ACCU = r12
		r10 = new r10(r11)
	}
	ACCU = Scope[25][2]
	Scope[25][2] = r10
	ACCU = r4
	if (!r4)
	{
		ACCU = null
	}
	Scope[25][2]["opaque"] = ACCU
	ACCU = r6
	if (!r6)
	{
		ACCU = null
	}
	Scope[25][2]["responseHeaders"] = ACCU
	Scope[25][2]["handler"] = a1
	Scope[25][2]["abort"] = null
	Scope[25][2][<invalid-map:746e6f63] = null
	ACCU = r5
	if (!r5)
	{
		ACCU = null
	}
	Scope[25][2]["onInfo"] = ACCU
	r11 = new Scope[1][2284](r0)
	r10 = r11["on"]
	r12 = "error"
	Scope[25][2]["req"] = r10(r12, Scope[1][2279]["nop"])
	{"readableObjectMode": <uninitialized_value, "autoDestroy": <true, "read": <uninitialized_value, <undefined: <uninitialized_value, "destroy": <uninitialized_value}["readableObjectMode"] = a0["objectMode"]
	{"readableObjectMode": <uninitialized_value, "autoDestroy": <true, "read": <uninitialized_value, <undefined: <uninitialized_value, "destroy": <uninitialized_value}["read"] = func_unknown_1231757
	{"readableObjectMode": <uninitialized_value, "autoDestroy": <true, "read": <uninitialized_value, <undefined: <uninitialized_value, "destroy": <uninitialized_value}[<undefined] = func_unknown_1231818
	{"readableObjectMode": <uninitialized_value, "autoDestroy": <true, "read": <uninitialized_value, <undefined: <uninitialized_value, "destroy": <uninitialized_value}["destroy"] = func_unknown_1231907
	ACCU = Scope[1][2274]
	r11 = new Scope[1][2274]({"readableObjectMode": <uninitialized_value, "autoDestroy": <true, "read": <uninitialized_value, <undefined: <uninitialized_value, "destroy": <uninitialized_value})
	r10 = r11["on"]
	r12 = "prefinish"
	Scope[25][2]["ret"] = r10(r12, func_unknown_1232096)
	Scope[25][2]["res"] = null
	ACCU = Scope[1][2280](Scope[25][2], r2)
	return Scope[25][2]
}
function func_unknown_1232096()
{
	ACCU = Scope[25][2]["req"][<invalid-map:68737570](null)
	return undefined
}
function func_unknown_1231907(a0, a1)
{
	if (!(a0))
	{
		if (!(Scope[25][2]["ret"]["_readableState"]["endEmitted"]))
		{
			a0 = new Scope[1][2278](Scope[25][2][<undefined])
		}
	}
	if (Scope[25][2]["abort"])
	{
		if (a0)
		{
			ACCU = Scope[25][2]["abort"]()
		}
	}
	ACCU = Scope[1][2279]["destroy"](Scope[25][2][<undefined], a0)
	ACCU = Scope[1][2279]["destroy"](Scope[25][2]["req"], a0)
	ACCU = Scope[1][2279]["destroy"](Scope[25][2]["res"], a0)
	ACCU = Scope[1][2281](Scope[25][2])
	ACCU = a1(a0)
	return undefined
}
function func_unknown_1231818(a0, a1, a2)
{
	if (Scope[25][2]["req"][<invalid-map:68737570](a0, a1))
		|| (Scope[25][2]["req"]["_readableState"]["destroyed"])
	{
		ACCU = a2()
	}
	else
	{
		Scope[25][2]["req"][Scope[1][2283]] = a2
		ACCU = a2
	}
	return undefined
}
function func_unknown_1231757()
{
	if (!(Scope[25][2][<undefined] == null))
	{
		if (Scope[25][2][<undefined]["resume"])
		{
			ACCU = Scope[25][2][<undefined]["resume"]()
		}
	}
	return undefined
}
function func_unknown_1230987(a0, a1)
{
	if (!(a0))
	{
		r0 = this["_readableState"]
		if (!(r0["endEmitted"]))
		{
			a0 = new Scope[1][2278](Scope[1][2278])
		}
	}
	ACCU = a1(a0)
	return undefined
}
function func_unknown_1230965()
{
	r0 = this[Scope[1][2283]]
	ACCU = r0()
	return undefined
}
function func_unknown_1230921(a0)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4({"autoDestroy": <true})
	}
	ACCU = this
	this = r4
	this[Scope[1][2283]] = a0
	return this
}
function func_unknown_1230864(a0, a1)
{
	r0 = this["_read"]
	ACCU = r0()
	ACCU = a1(a0)
	return undefined
}
function func_unknown_1230811()
{
	r1 = this
	if (!this == undefined)
	{
		ACCU = ThrowPatternAssignmentNonCoercible(r1)
	}
	r2 = ToName(Scope[1][2283])
	r0 = r1[ToName(Scope[1][2283])]
	if (r1[ToName(Scope[1][2283])])
	{
		this[Scope[1][2283]] = null
		ACCU = r0()
	}
	return undefined
}
function func_unknown_1230765()
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4({"autoDestroy": <true})
	}
	ACCU = this
	this = r4
	this[Scope[1][2283]] = null
	return this
}
function func_unknown_1230022(a0)
{
	r2 = Scope[1]
	Scope[26][2] = this
	Scope[26][3] = a0
	Scope[26][4] = null
	Scope[26][5] = null
	Scope[26][4] = Scope[26][2]["callback"]
	Scope[26][5] = Scope[26][2]["opaque"]
	ACCU = Scope[1][2271](Scope[26][2])
	Scope[26][2]["factory"] = null
	if (Scope[26][2]["res"])
	{
		Scope[26][2]["res"] = null
		ACCU = Scope[1][2268]["destroy"](Scope[26][2]["res"], Scope[26][3])
	}
	else
	{
		if (Scope[26][4])
		{
			Scope[26][2]["callback"] = null
			ACCU = <undefined(func_unknown_1230170)
		}
	}
	if (Scope[26][2][<undefined])
	{
		Scope[26][2][<undefined] = null
		ACCU = Scope[1][2268]["destroy"](Scope[26][2][<undefined], Scope[26][3])
	}
	return undefined
}
