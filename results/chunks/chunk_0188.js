function func_unknown_44345(a0)
{
	r0 = <invalid-map:6874614d[<invalid-map:736261](a0)
	ACCU = r0 >= Scope[1504][5]
	if (r0 >= Scope[1504][5])
	{
		r3 = (a0 / Scope[1504][5])
		r1 = <invalid-map:6874614d[<invalid-map:6e756f72](r3)
		ACCU = (r1 + "d")
	}
	else
	{
		ACCU = r0 >= Scope[1504][4]
		if (r0 >= Scope[1504][4])
		{
			r3 = (a0 / Scope[1504][4])
			r1 = <invalid-map:6874614d[<invalid-map:6e756f72](r3)
			ACCU = (r1 + "h")
		}
		else
		{
			if (r0 >= Scope[1504][3])
			{
				r3 = (a0 / Scope[1504][3])
				r1 = <invalid-map:6874614d[<invalid-map:6e756f72](r3)
				ACCU = (r1 + "m")
			}
			else
			{
				if (r0 >= Scope[1504][2])
				{
					r3 = (a0 / Scope[1504][2])
					r1 = <invalid-map:6874614d[<invalid-map:6e756f72](r3)
					ACCU = (r1 + "s")
				}
				else
				{
					ACCU = (a0 + "ms")
				}
			}
		}
	}
	return ACCU
}
function func_unknown_43652(a0)
{
	a0 = String(a0)
	r3 = a0["length"]
	if (!r3 > 100)
	{
		r4 = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i
		r3 = r4["exec"]
		r0 = r3(a0)
		if (r3(a0))
		{
			r4 = r0[1]
			r1 = <invalid-map:73726170(r4)
			ACCU = r0[2]
			if (!r0[2])
			{
				ACCU = "ms"
			}
			r4 = ACCU
			r3 = r4[<invalid-map:6f4c6f74]
			r2 = r3()
			r3 = r2
			switch ()
			case r2 === "years":
			case r3 === "year":
			case r3 === "yrs":
			case r3 === "yr":
			case r3 === "y":
			{
				return (r1 * Scope[1504][7])
			}
			case r3 === "weeks":
			case r3 === "week":
			case r3 === "w":
			{
				return (r1 * Scope[1504][6])
			}
			case r3 === "days":
			case r3 === "day":
			case r3 === "d":
			{
				return (r1 * Scope[1504][5])
			}
			case r3 === "hours":
			case r3 === "hour":
			case r3 === "hrs":
			case r3 === "hr":
			case r3 === "h":
			{
				return (r1 * Scope[1504][4])
			}
			case r3 === "minutes":
			case r3 === "minute":
			case r3 === "mins":
			case r3 === <invalid-map:6e696d:
			case r3 === "m":
			{
				return (r1 * Scope[1504][3])
			}
			case r3 === "seconds":
			case r3 === "second":
			case r3 === "secs":
			case r3 === "sec":
			case r3 === "s":
			{
				return (r1 * Scope[1504][2])
			}
			case r3 === "milliseconds":
			case r3 === "millisecond":
			case r3 === "msecs":
			case r3 === "msec":
			case r3 === "ms":
			{
				return r1
			}
			default:
			{}
			return undefined
		}
	}
	return undefined
}
function func_unknown_43280(a0, a1)
{
	r3 = ...
	r0 = a0
	r1 = a1
	r2 = r3
	return undefined
}
async function func_unknown_43100(a0, a1)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r1 = ""
		r3 = a1
		CASE_1 = r3 === "userData"
		switch ()
		case a1 === "logs":
		{
			r5 = "logs"
			r1 = Scope[1][15]["app"]["getPath"](r5)
			break
		}
		case CASE_1:
		{
			r5 = "userData"
			r1 = Scope[1][15]["app"]["getPath"](r5)
			break
		}
		default:
		{
			r1 = a1
			ACCU = r1
		}
		r4 = Scope[1][15]["shell"]["openPath"](r1)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r4 = r3
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_43052(a0, a1)
{
	ACCU = Scope[1][15]["shell"]["openExternal"](a1)
	return undefined
}
async function func_unknown_42955()
{
	r3 = <closure>
	r4 = this
	r0 = ACCU
	r3 = <context>
	try
	{
		r6 = {}
		r5 = Scope[1][15]["dialog"]["showOpenDialog"](r6)
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r1 = r4["canceled"]
		r2 = r4["filePaths"]
		if (!r1)
		{
			r5 = r2[0]
			r4 = r0
			return r5
		}
		r5 = undefined
		r4 = r0
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_42854(a0, a1)
{
	r0 = a0["sender"]
	r1 = Scope[1][15]["BrowserWindow"]["fromWebContents"](r0)
	if (!Scope[1][15]["BrowserWindow"]["fromWebContents"](r0) == null)
	{
		r2 = r1["setTitle"]
		ACCU = r2(a1)
	}
	return undefined
}
function func_unknown_41922(a0)
{
	r0 = Scope[1][145]["Logger"]["getInstance"](a0)
	if (!Scope[1][145]["Logger"]["getInstance"](a0) == null)
	{
		r1 = r0["processMessage"]
		ACCU = r1(a0)
	}
	return undefined
}
function func_unknown_40972(a0)
{
	r0 = a0["dependencies"]
	r1 = a0["initializeFn"]
	r3 = Scope[1]
	Scope[1505][2] = null
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}}["dependencies"] = r0
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}}["errorHandler"] = new Scope[1][139](r0)
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}}["eventLogger"] = new Scope[1][140](r0)
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}}["initializeFn"] = r1
	r2 = r0["externalApi"]
	ACCU = r0["externalApi"] == null
	if (r0["externalApi"] == null)
	{
		ACCU = undefined
	}
	else
	{
		r6 = r2["isDev"]
		ACCU = r6()
	}
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}}["isDev"] = ACCU
	{"console": <uninitialized_value, "file": <uninitialized_value, "ipc": <uninitialized_value, "remote": <uninitialized_value}["console"] = Scope[1][141]
	{"console": <uninitialized_value, "file": <uninitialized_value, "ipc": <uninitialized_value, "remote": <uninitialized_value}["file"] = Scope[1][142]
	{"console": <uninitialized_value, "file": <uninitialized_value, "ipc": <uninitialized_value, "remote": <uninitialized_value}["ipc"] = Scope[1][143]
	{"console": <uninitialized_value, "file": <uninitialized_value, "ipc": <uninitialized_value, "remote": <uninitialized_value}["remote"] = Scope[1][144]
	{"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}}["transportFactories"] = {"console": <uninitialized_value, "file": <uninitialized_value, "ipc": <uninitialized_value, "remote": <uninitialized_value}
	ACCU = Scope[1][138]
	Scope[1505][2] = new Scope[1][138]({"dependencies": <uninitialized_value, "errorHandler": <uninitialized_value, "eventLogger": <uninitialized_value, "initializeFn": <uninitialized_value, "isDev": <uninitialized_value, "logId": "default", "transportFactories": <uninitialized_value, "variables": {"processType": "main"}})
	Scope[1505][2]["default"] = Scope[1505][2]
	Scope[1505][2]["Logger"] = Scope[1][138]
	Scope[1505][2]["processInternalErrorFn"] = func_unknown_41306
	return Scope[1505][2]
}
function func_unknown_41306(a0)
{
	["Unhandled electron-log error", 0][1] = a0
	{"data": <uninitialized_value, "level": "error"}["data"] = ["Unhandled electron-log error", 0]
	{"message": <uninitialized_value}["message"] = {"data": <uninitialized_value, "level": "error"}
	ACCU = Scope[1505][2]["transports"]["console"]["writeFn"]({"message": <uninitialized_value})
	return undefined
}
function func_unknown_39940(a0)
{
	r0 = Scope[1]
	Scope[1506][2] = a0
	Scope[1506][3] = func_unknown_40597
	[0, 0, 0][0] = Scope[1][135]
	[0, 0, 0][1] = Scope[1][136]
	[0, 0, 0][2] = Scope[1][137]
	{"client": {"name": "electron-application"}, "depth": 6, "level": <false, "requestOptions": {}, "transforms": <uninitialized_value, "makeBodyFn": <uninitialized_value, "processErrorFn": <uninitialized_value, "sendRequestFn": <uninitialized_value}["transforms"] = [0, 0, 0]
	{"client": {"name": "electron-application"}, "depth": 6, "level": <false, "requestOptions": {}, "transforms": <uninitialized_value, "makeBodyFn": <uninitialized_value, "processErrorFn": <uninitialized_value, "sendRequestFn": <uninitialized_value}["makeBodyFn"] = func_unknown_40072
	{"client": {"name": "electron-application"}, "depth": 6, "level": <false, "requestOptions": {}, "transforms": <uninitialized_value, "makeBodyFn": <uninitialized_value, "processErrorFn": <uninitialized_value, "sendRequestFn": <uninitialized_value}["processErrorFn"] = func_unknown_40226
	{"client": {"name": "electron-application"}, "depth": 6, "level": <false, "requestOptions": {}, "transforms": <uninitialized_value, "makeBodyFn": <uninitialized_value, "processErrorFn": <uninitialized_value, "sendRequestFn": <uninitialized_value}["sendRequestFn"] = func_unknown_40362
	return Object[<invalid-map:69737361](Scope[1506][3], {"client": {"name": "electron-application"}, "depth": 6, "level": <false, "requestOptions": {}, "transforms": <uninitialized_value, "makeBodyFn": <uninitialized_value, "processErrorFn": <uninitialized_value, "sendRequestFn": <uninitialized_value})
}
function func_unknown_40362(a0)
{
	r0 = a0["serverUrl"]
	r1 = a0["requestOptions"]
	r2 = a0[<undefined]
	r5 = r0[<invalid-map:72617473]
	r7 = "https:"
	ACCU = r5(r7)
	if (r5(r7))
	{
		ACCU = Scope[1][133]
	}
	else
	{
		ACCU = Scope[1][132]
	}
	r5 = ACCU
	r4 = r5["request"]
	r9 = r1
	ACCU = _CopyDataProperties({"method": "POST"}, r9)
	r8 = "headers"
	{"Content-Type": "application/json", "Content-Length": <uninitialized_value}["Content-Length"] = r2["length"]
	r11 = r1["headers"]
	ACCU = _CopyDataProperties({"Content-Type": "application/json", "Content-Length": <uninitialized_value}, r11)
	{"method": "POST"}[r8] = {"Content-Type": "application/json", "Content-Length": <uninitialized_value}
	r3 = r4(r0, {"method": "POST"})
	r4 = r3[<undefined]
	ACCU = r4(r2)
	r4 = r3["end"]
	ACCU = r4()
	return r3
}
function func_unknown_40226(a0)
{
	r0 = a0["error"]
	r6 = "electron-log: can't POST"
	[0, 0][0] = (r6 + String(Scope[1506][3]["url"]))
	[0, 0][1] = r0
	{"data": <uninitialized_value, "level": <invalid-map:6e726177}["data"] = [0, 0]
	ACCU = Scope[1506][2]["processMessage"]({"data": <uninitialized_value, "level": <invalid-map:6e726177}, {"transports": ["console", "file"]})
	return undefined
}
function func_unknown_40072(a0)
{
	r0 = a0["message"]
	{"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value}["client"] = Scope[1506][3]["client"]
	{"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value}["data"] = r0["data"]
	r5 = r0["date"]
	r4 = r5[<invalid-map:54746567]
	{"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value}["date"] = r4()
	{"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value}["level"] = r0["level"]
	{"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value}["scope"] = r0["scope"]
	{"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value}["variables"] = r0["variables"]
	return <invalid-map:4e4f534a[<invalid-map:69727473]({"client": <uninitialized_value, "data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value, "scope": <uninitialized_value, "variables": <uninitialized_value})
}
function func_unknown_40597(a0)
{
	r1 = Scope[1506]
	Scope[1507][2] = a0
	Scope[1507][3] = null
	if (!Scope[1506][3]["url"])
	{
		return undefined
	}
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1506][2]
	r5 = { ...Scope[1507][2] }
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1506][2]
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = Scope[1507][2]
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1506][3]
	r5["data"] = Scope[1][134]({"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = r5
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1506][3]
	r0 = Scope[1506][3]["makeBodyFn"]({"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
	{"serverUrl": <uninitialized_value, "requestOptions": <uninitialized_value, <undefined: <uninitialized_value}["serverUrl"] = Scope[1506][3]["url"]
	{"serverUrl": <uninitialized_value, "requestOptions": <uninitialized_value, <undefined: <uninitialized_value}["requestOptions"] = Scope[1506][3]["requestOptions"]
	r8 = "utf8"
	{"serverUrl": <uninitialized_value, "requestOptions": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = Buffer["from"](r0, r8)
	Scope[1507][3] = Scope[1506][3]["sendRequestFn"]({"serverUrl": <uninitialized_value, "requestOptions": <uninitialized_value, <undefined: <uninitialized_value})
	r4 = "error"
	ACCU = Scope[1507][3]["on"](r4, func_unknown_40829)
	return undefined
}
function func_unknown_40829(a0)
{
	{"error": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "request": <uninitialized_value, "transport": <uninitialized_value}["error"] = a0
	{"error": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "request": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1506][2]
	{"error": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "request": <uninitialized_value, "transport": <uninitialized_value}["message"] = Scope[1507][2]
	{"error": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "request": <uninitialized_value, "transport": <uninitialized_value}["request"] = Scope[1507][3]
	{"error": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "request": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1506][3]
	return Scope[1506][3]["processErrorFn"]({"error": <uninitialized_value, "logger": <uninitialized_value, "message": <uninitialized_value, "request": <uninitialized_value, "transport": <uninitialized_value})
}
function func_unknown_39497(a0, a1)
{
	r0 = Scope[1]
	Scope[1508][2] = null
	Scope[1508][3] = null
	Scope[1508][2] = a0
	Scope[1508][3] = a1["externalApi"]
	r1 = Scope[1508]
	Scope[1509][2] = func_unknown_39669
	ACCU = Scope[1508][2]["isDev"]
	if (Scope[1508][2]["isDev"])
	{
		ACCU = "silly"
	}
	else
	{
		ACCU = false
	}
	{"depth": 3, "eventId": "__ELECTRON_LOG_IPC__", "level": <uninitialized_value, "transforms": <uninitialized_value}["level"] = ACCU
	[0, 0][0] = Scope[1][130]
	[0, 0][1] = Scope[1][129]
	{"depth": 3, "eventId": "__ELECTRON_LOG_IPC__", "level": <uninitialized_value, "transforms": <uninitialized_value}["transforms"] = [0, 0]
	ACCU = Object[<invalid-map:69737361](Scope[1509][2], {"depth": 3, "eventId": "__ELECTRON_LOG_IPC__", "level": <uninitialized_value, "transforms": <uninitialized_value})
	if (!Scope[1508][3] == null)
	ACCU = Scope[1508][3]["isElectron"]()
		&& (Scope[1508][3]["isElectron"]())
	{
		ACCU = Scope[1509][2]
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_39669(a0)
{
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["variables"]
	}
	r0 = ACCU
	ACCU = ACCU == null
	if (ACCU == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["processType"]
	}
	r1 = ACCU
	if (!(r1 === "renderer"))
	{
		if (!Scope[1508][3] == null)
		{
			r4 = { ...a0 }
			{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1508][2]
			{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = a0
			{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1509][2]
			r4["data"] = Scope[1][131]({"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
			ACCU = Scope[1508][3]["sendIpc"](Scope[1509][2]["eventId"], r4)
		}
	}
	return undefined
}
function func_unknown_39305(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = process["type"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r1 = r0
	switch ()
	case r0 === "renderer":
	{
		return "renderer.log"
	}
	case r1 === "worker":
	{
		return "worker.log"
	}
	default:
	{}
	return "main.log"
}
function func_unknown_37449(a0, a1)
{
	r1 = Scope[1]
	Scope[1510][2] = null
	Scope[1510][3] = null
	Scope[1510][4] = null
	Scope[1510][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a1
	}
	r2 = ACCU
	ACCU = r2["registry"]
	if (r2["registry"] == undefined)
	{
		ACCU = Scope[1][127]
	}
	Scope[1510][3] = ACCU
	Scope[1510][4] = r2["externalApi"]
	r2 = Scope[1510]
	Scope[1511][2] = null
	Scope[1511][3] = func_unknown_38200
	Scope[1511][4] = func_unknown_38348
	Scope[1511][5] = func_unknown_38753
	Scope[1511][6] = func_unknown_38897
	Scope[1511][2] = undefined
	r5 = "error"
	r3 = Scope[1510][3]["listenerCount"](r5)
	if (r3 < 1)
	{
		r5 = "error"
		ACCU = Scope[1510][3]["on"](r5, func_unknown_37540)
	}
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["fileName"] = Scope[1][128](Scope[1510][2]["variables"]["processType"])
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["getFile"] = Scope[1511][6]
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["readAllLogs"] = func_unknown_39022
	[0, 0, 0, 0][0] = Scope[1][123]
	[0, 0, 0, 0][1] = Scope[1][124]
	[0, 0, 0, 0][2] = Scope[1][125]
	[0, 0, 0, 0][3] = Scope[1][126]
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["transforms"] = [0, 0, 0, 0]
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["archiveLogFn"] = func_unknown_37868
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["resolvePathFn"] = func_unknown_38080
	{"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value}["setAppName"] = func_unknown_38142
	return Object[<invalid-map:69737361](Scope[1511][3], {"fileName": <uninitialized_value, "format": "[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}]{scope} {text}", "getFile": <uninitialized_value, "inspectOptions": {"depth": 5}, "level": "silly", "maxSize": 1048576, "readAllLogs": <uninitialized_value, "sync": <true, "transforms": <uninitialized_value, "writeOptions": {"flag": "a", "mode": 438, "encoding": "utf8"}, "archiveLogFn": <uninitialized_value, "resolvePathFn": <uninitialized_value, "setAppName": <uninitialized_value})
}
function func_unknown_38142(a0)
{
	ACCU = Scope[1510][2]["dependencies"]["externalApi"]["setAppName"](a0)
	return undefined
}
function func_unknown_38080(a0)
{
	r2 = a0["libraryDefaultDir"]
	r3 = a0["fileName"]
	return Scope[1][121][<invalid-map:6e696f6a](r2, r3)
}
function func_unknown_37868(a0)
{
	r3 = a0["toString"]
	r0 = r3()
	ACCU = Scope[1][121][<invalid-map:73726170](r0)
	r1 = Scope[1][121][<invalid-map:73726170](r0)
	r3 = <context>
	try
	{
		r9 = r1[<invalid-map:726964]
		r10 = String(r1["name"])
		r10 = (r10 + ".old")
		r10 = (r10 + String(r1["ext"]))
		r7 = Scope[1][121][<invalid-map:6e696f6a](r9, r10)
		ACCU = Scope[1][119]["renameSync"](r0, r7)
	}
	catch
	{
		r4 = ACCU
		ACCU = null
		r4 = Scope[1511]
		r6 = "Could not rotate log"
		ACCU = Scope[1511][5](r6, Scope[1512][2])
		r2 = <invalid-map:6874614d[<invalid-map:6e756f72]((Scope[1511][3]["maxSize"] / 4))
		r5 = a0["crop"]
		r7 = <invalid-map:6874614d[<invalid-map:6e696d](r2, 262144)
		ACCU = r5(r7)
		ACCU = Scope[1511]
	}
	return undefined
}
function func_unknown_37540(a0, a1)
{
	r1 = "Can't write to"
	r1 = (r1 + String(a1))
	ACCU = Scope[1511][5](r1, a0)
	return undefined
}
function func_unknown_39022(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r1 = ACCU
	ACCU = r1["fileFilter"]
	if (r1["fileFilter"] == undefined)
	{
		ACCU = func_unknown_39037
	}
	r0 = ACCU
	r1 = Scope[1511]
	Scope[1513][2] = null
	ACCU = Scope[1511][4]()
	r4 = Scope[1511][3]["resolvePathFn"](Scope[1511][2])
	Scope[1513][2] = Scope[1][121]["dirname"](r4)
	ACCU = Scope[1][119]["existsSync"](Scope[1513][2])
	if (Scope[1][119]["existsSync"](Scope[1513][2]))
	{
		r6 = Scope[1][119]["readdirSync"](Scope[1513][2])
		r5 = r6[<invalid-map:70616d]
		r5 = r5(func_unknown_39153)
		r4 = r5[<invalid-map:746c6966]
		r4 = r4(r0)
		r3 = r4[<invalid-map:70616d]
		r3 = r3(func_unknown_39184)
		r2 = r3[<invalid-map:746c6966]
		ACCU = r2(Boolean)
	}
	else
	{
		ACCU = []
	}
	return ACCU
}
function func_unknown_39184(a0)
{
	r0 = <context>
	try
	{
		{"path": <uninitialized_value, "lines": <uninitialized_value}["path"] = a0
		r6 = "utf8"
		r3 = Scope[1][119]["readFileSync"](a0, r6)
		r2 = r3[<invalid-map:696c7073]
		{"path": <uninitialized_value, "lines": <uninitialized_value}["lines"] = r2(Scope[1][120]["EOL"])
		return {"path": <uninitialized_value, "lines": <uninitialized_value}
	}
	catch {}
	ACCU = null
	return null
}
function func_unknown_39153(a0)
{
	return Scope[1][121][<invalid-map:6e696f6a](Scope[1513][2], a0)
}
function func_unknown_39037(a0)
{
	r0 = a0[<invalid-map:73646e65]
	r2 = ".log"
	return r0(r2)
}
function func_unknown_38897(a0)
{
	ACCU = Scope[1511][4]()
	r0 = Scope[1511][3]["resolvePathFn"](Scope[1511][2], a0)
	{"filePath": <uninitialized_value, "writeAsync": <uninitialized_value, "writeOptions": <uninitialized_value}["filePath"] = r0
	{"filePath": <uninitialized_value, "writeAsync": <uninitialized_value, "writeOptions": <uninitialized_value}["writeAsync"] = !(Scope[1511][3]["sync"])
	{"filePath": <uninitialized_value, "writeAsync": <uninitialized_value, "writeOptions": <uninitialized_value}["writeOptions"] = Scope[1511][3]["writeOptions"]
	return Scope[1510][3]["provide"]({"filePath": <uninitialized_value, "writeAsync": <uninitialized_value, "writeOptions": <uninitialized_value})
}
function func_unknown_38753(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = null
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = "error"
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r6 = "electron-log.transports.file:"
	[0][0] = (r6 + String(r0))
	if (r1)
	{
		ACCU = [0][<invalid-map:68737570](r1)
	}
	{"data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value}["data"] = [0]
	{"data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value}["date"] = new Date(r0)
	{"data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value}["level"] = r2
	ACCU = Scope[1510][2]["transports"]["console"]({"data": <uninitialized_value, "date": <uninitialized_value, "level": <uninitialized_value})
	return undefined
}
function func_unknown_38348()
{
	if (!Scope[1511][2])
	{
		r6 = Scope[1510][4]["getPathVariables"]()
		r4 = Object[<invalid-map:4f746567](r6)
		r3 = { ...r4 }
		{"get": <uninitialized_value, "enumerable": <true}["get"] = func_unknown_38460
		r3["fileName"] = {"get": <uninitialized_value, "enumerable": <true}
		Scope[1511][2] = Object[<invalid-map:61657263](Object["prototype"], r3)
		if (typeof(Scope[1511][3]["archiveLog"]) == "function")
		{
			Scope[1511][3]["archiveLogFn"] = Scope[1511][3]["archiveLog"]
			r1 = "archiveLog is deprecated. Use archiveLogFn instead"
			ACCU = Scope[1511][5](r1)
		}
		if (typeof(Scope[1511][3]["resolvePath"]) == "function")
		{
			Scope[1511][3]["resolvePathFn"] = Scope[1511][3]["resolvePath"]
			r1 = "resolvePath is deprecated. Use resolvePathFn instead"
			ACCU = Scope[1511][5](r1)
		}
	}
	return undefined
}
function func_unknown_38460()
{
	return Scope[1511][3]["fileName"]
}
function func_unknown_38200(a0)
{
	r0 = Scope[1511][6](a0)
	if (Scope[1511][3]["maxSize"] > 0)
	{
		r2 = r0["size"]
		if (r2 > Scope[1511][3]["maxSize"])
		{
			ACCU = Scope[1511][3]["archiveLogFn"](r0)
			r2 = r0["reset"]
			ACCU = r2()
		}
	}
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["logger"] = Scope[1510][2]
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["message"] = a0
	{"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value}["transport"] = Scope[1511][3]
	r1 = Scope[1][122]({"logger": <uninitialized_value, "message": <uninitialized_value, "transport": <uninitialized_value})
	r2 = r0["writeLine"]
	ACCU = r2(r1)
	return undefined
}
function func_unknown_36220(a0, a1)
{
	r0 = Buffer["alloc"](a1)
	r1 = Scope[1][112]["statSync"](a0)
	r8 = r1["size"]
	r2 = <invalid-map:6874614d[<invalid-map:6e696d](r8, a1)
	r9 = r1["size"]
	r9 = (r9 - a1)
	r3 = <invalid-map:6874614d[<invalid-map:78616d](0, r9)
	r9 = "r"
	r4 = Scope[1][112]["openSync"](a0, r9)
	r8 = r4
	r9 = r0
	r11 = r2
	r12 = r3
	r5 = Scope[1][112]["readSync"](r8, r9, 0, r11, r12)
	ACCU = Scope[1][112]["closeSync"](r4)
	r6 = r0["toString"]
	r8 = "utf8"
	r7 = r0
	r10 = r5
	return r6(r8, 0, r10)
}
function func_unknown_34281(a0)
{
	ACCU = {"error": "red", <invalid-map:6e726177: "yellow", <invalid-map:6f666e69: "cyan", "default": "unset"}[a0]
	if (!{"error": "red", <invalid-map:6e726177: "yellow", <invalid-map:6f666e69: "cyan", "default": "unset"}[a0])
	{
		ACCU = {"error": "red", <invalid-map:6e726177: "yellow", <invalid-map:6f666e69: "cyan", "default": "unset"}["default"]
	}
	return ACCU
}
function func_unknown_34194(a0)
{
	r0 = a0["message"]
	r1 = a0["transport"]
	r4 = r1["useStyles"]
	r5 = r0["level"]
	ACCU = Scope[1][109](r4, r5)
	if (Scope[1][109](r4, r5))
	{
		ACCU = Scope[1][103]
	}
	else
	{
		ACCU = Scope[1][104]
	}
	r2 = ACCU
	return r2(a0)
}
function func_unknown_34065(a0, a1)
{
	if (typeof(a0) == "boolean")
	{
		return a0
	}
	if (a1 === "error")
	ACCU = a1 === <invalid-map:6e726177
		|| (a1 === <invalid-map:6e726177)
	{
		ACCU = process["stderr"]
	}
	else
	{
		ACCU = process["stdout"]
	}
	r0 = ACCU
	if (ACCU)
	{
		ACCU = r0["isTTY"]
	}
	return ACCU
}
function func_unknown_33916(a0)
{
	r0 = a0["data"]
	r1 = a0["message"]
	r2 = a0["transport"]
	if (!typeof(r2["format"]) == "string")
	r4 = r2["format"]
	r3 = r4[<invalid-map:6c636e69]
	r5 = "%c"
	ACCU = r3(r5)
		|| (!r3(r5))
	{
		ACCU = r0
	}
	else
	{
		r5 = "color:"
		r7 = r1["level"]
		[0, "color:unset"][0] = (r5 + String(Scope[1][111](r7)))
		r4 = 2
		r6 = GetIterator(r0)
		r5 = r6["next"]
		while (true)
		{
			r7 = r5()
			if (r7["done"]) break
			r3[r4] = r7["value"]
			r4++
			r4 = r4
		}
		ACCU = [0, "color:unset"]
	}
	return ACCU
}
function func_unknown_33634(a0)
{
	r0 = Scope[1]
	Scope[1514][2] = a0
	Scope[1514][3] = func_unknown_33820
	{"format": <uninitialized_value, "level": "silly", "transforms": <uninitialized_value, "useStyles": <uninitialized_value, "writeFn": <uninitialized_value}["format"] = Scope[1][107]
	[0, 0, 0, 0, 0, 0][0] = Scope[1][108]
	[0, 0, 0, 0, 0, 0][1] = Scope[1][100]
	[0, 0, 0, 0, 0, 0][2] = Scope[1][110]
	[0, 0, 0, 0, 0, 0][3] = Scope[1][99]
	[0, 0, 0, 0, 0, 0][4] = Scope[1][101]
	[0, 0, 0, 0, 0, 0][5] = Scope[1][102]
	{"format": <uninitialized_value, "level": "silly", "transforms": <uninitialized_value, "useStyles": <uninitialized_value, "writeFn": <uninitialized_value}["transforms"] = [0, 0, 0, 0, 0, 0]
	{"format": <uninitialized_value, "level": "silly", "transforms": <uninitialized_value, "useStyles": <uninitialized_value, "writeFn": <uninitialized_value}["useStyles"] = process["env"]["FORCE_STYLES"]
	{"format": <uninitialized_value, "level": "silly", "transforms": <uninitialized_value, "useStyles": <uninitialized_value, "writeFn": <uninitialized_value}["writeFn"] = func_unknown_33759
	return Object[<invalid-map:69737361](Scope[1514][3], {"format": <uninitialized_value, "level": "silly", "transforms": <uninitialized_value, "useStyles": <uninitialized_value, "writeFn": <uninitialized_value})
}
