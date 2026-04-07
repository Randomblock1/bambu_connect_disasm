function func_unknown_978914(a0)
{
	ACCU = !(a0 == null)
	if (!(a0 == null))
	{
		r0 = a0[0]
		ACCU = r0 === "h"
		if (r0 === "h")
		{
			r0 = a0[1]
			if (r0 === "t")
			{
				r0 = a0[2]
				if (r0 === "t")
				{
					r0 = a0[3]
					if (r0 === "p")
					{
						r0 = a0[4]
						if (!r0 === ":")
						{
							r0 = a0[4]
							if (r0 === "s")
							{
								r0 = a0[5]
								ACCU = r0 === ":"
							}
						}
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_978839(a0)
{
	r0 = <invalid-map:73726170(a0, 10)
	ACCU = r0 === Number(a0)
	if (r0 === Number(a0))
	{
		ACCU = r0 >= 0
		if (r0 >= 0)
		{
			ACCU = r0 <= 65535
		}
	}
	return ACCU
}
function func_unknown_978661(a0, a1)
{
	r1 = a0[<invalid-map:6c636e69]
	r3 = "?"
	if (r1(r3))
	r1 = a0[<invalid-map:6c636e69]
	r3 = "#"
		|| (r1(r3))
	{
		r2 = "Query params cannot be passed when url already contains \"?\" or \"#\"."
		ACCU = Error
		throw new Error(r2)
	}
	r0 = Scope[1][1853](a1)
	if (Scope[1][1853](a1))
	{
		r2 = "?"
		r1 = a0
		a0 = (a0 + (r2 + r0))
	}
	return a0
}
function func_unknown_978403(a0)
{
	if (a0 == null)
	{
		return false
	}
	if (a0 instanceof Scope[1][1851])
	{
		return true
	}
	if (!typeof(a0) == "object")
	{
		return false
	}
	ACCU = a0[Symbol[<invalid-map:74536f74]] === <undefined
	if (!a0[Symbol[<invalid-map:74536f74]] === <undefined)
	{
		ACCU = a0[Symbol[<invalid-map:74536f74]] === <undefined
	}
	if (ACCU)
	{
		r1 = "stream"
		ACCU = r1 in a0
		if (r1 in a0)
		{
			ACCU = typeof(a0["stream"]) == "function"
		}
		if (!ACCU)
		{
			r1 = "arrayBuffer"
			if (r1 in a0)
			{
				ACCU = typeof(a0["arrayBuffer"]) == "function"
			}
		}
	}
	return ACCU
}
function func_unknown_978307(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = typeof(a0) == "object"
		if (typeof(a0) == "object")
		{
			if (typeof(a0["pipe"]) == "function")
			{
				ACCU = typeof(a0["on"]) == "function"
			}
		}
	}
	return ACCU
}
function func_unknown_978292()
{
	return undefined
}
function func_unknown_978006(a0)
{
	ACCU = Scope[1][1859](a0)
	if (Scope[1][1859](a0))
	{
		r0 = Scope[1][1866](a0)
		if (r0 === 0)
		{
			r0 = a0["on"]
			r2 = "data"
			ACCU = r0(r2, func_unknown_978055)
		}
		if (!(typeof(a0["readableDidRead"]) == "boolean"))
		{
			a0[Scope[1][1845]] = false
			r3 = "data"
			r2 = a0
			ACCU = Scope[1][1854]["prototype"]["on"][<invalid-map:6c6c6163](r2, r3, func_unknown_978153)
		}
		ACCU = a0
	}
	else
	{
		if (a0)
		ACCU = typeof(a0["pipeTo"]) == "function"
			&& (typeof(a0["pipeTo"]) == "function")
		{
			ACCU = Scope[1][1858]
			ACCU = new Scope[1][1858](Scope[1][1858])
		}
		else
		{
			if (a0)
				&& (!typeof(a0) == "string")
				&& (!ArrayBuffer[<invalid-map:69567369](a0))
				&& (Scope[1][1865](a0))
			{
				ACCU = Scope[1][1858]
				ACCU = new Scope[1][1858](Scope[1][1858])
			}
			else
			{
				ACCU = a0
			}
		}
	}
	return ACCU
}
function func_unknown_978153()
{
	this[Scope[1][1845]] = true
	return undefined
}
function func_unknown_978055()
{
	ACCU = Scope[1][1843](false)
	return undefined
}
function func_unknown_967694()
{
	process["report"]["CM"] = new Scope[1][1840](process["report"])
	return undefined
}
function func_unknown_960654()
{
	Scope[798][2] = null
	Scope[798][3] = null
	Scope[798][4] = null
	ACCU = Scope[1][1224]
	Scope[798][2] = new Scope[1][1224]({"name": "secure-config"})
	Scope[798][3] = new Scope[1][1297](Scope[1])
	ACCU = Scope[798][3]["connect"]()
	Scope[798][4] = new Scope[1][754](Scope[1])
	ACCU = Scope[798][4]["start"]()
	ACCU = Scope[1][1309]()
	ACCU = Scope[1][1835]()
	r3 = "openFileDialog"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_960786)
	r3 = "readFile"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_960911)
	r3 = "getCloudDeviceTicket"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_960989)
	r3 = "getDevLogs"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_961081)
	r3 = "clearDevLogs"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_961129)
	r3 = "secureStorageRead"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_961186)
	r3 = "secureStorageWrite"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_961365)
	r3 = "secureStorageDelete"
	ACCU = Scope[1][175]["handle"](r3, func_unknown_961506)
	return func_unknown_961537
}
function func_unknown_961537()
{
	ACCU = Scope[798][4]["destroy"]()
	ACCU = Scope[798][3]["destroy"]()
	ACCU = Scope[1][175]["removeAllHandlers"]()
	ACCU = Scope[1][175]["disconnect"]()
	return undefined
}
function func_unknown_961506(a0)
{
	r2 = <closure>
	r3 = this
	r1 = ACCU
	r2 = <context>
	try
	{
		r0 = a0["key"]
		ACCU = Scope[798][2][<invalid-map:656c6564](r0)
		r4 = undefined
		r3 = r1
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r1
	return r4
}
function func_unknown_961365(a0)
{
	r4 = <closure>
	r5 = this
	r2 = ACCU
	r4 = <context>
	try
	{
		r0 = a0["key"]
		r1 = a0["value"]
		try
		{
			r3 = Scope[1][15]["safeStorage"]["encryptString"](r1)
			r9 = r3["toString"]
			r11 = "base64"
			r9 = r9(r11)
			ACCU = Scope[798][2]["set"](r0, r9)
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
		r6 = undefined
		r5 = r2
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r2
	return r6
}
function func_unknown_961186(a0)
{
	r4 = <closure>
	r5 = this
	r1 = ACCU
	r4 = <context>
	try
	{
		r0 = a0["key"]
		r2 = Scope[798][2]["get"](r0)
		if (!Scope[798][2]["get"](r0))
		{
			r5 = r1
			return null
		}
		r5 = <context>
		try
		{
			r9 = "base64"
			r3 = Buffer["from"](r2, r9)
			r7 = Scope[1][15]["safeStorage"]["decryptString"](r3)
			r6 = r1
			return r7
		}
		catch {}
		ACCU = null
		r6 = r1
		return null
	}
	catch {}
	r6 = ACCU
	r5 = r1
	return r6
}
function func_unknown_961129()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		ACCU = Scope[1][747]["clearLogs"]()
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_961081()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[1][747]["getLogs"]()
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_960989(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r3 = <context>
		try
		{
			r5 = Scope[1][1328](a0)
			r4 = r0
			r4 = await r5
			r5 = _GeneratorGetResumeMode(r0)
			if (!r5 === 0)
			{
				throw r4
			}
			r1 = r4["jsonData"]
			r4 = r0
			r5 = r1
			return r5
		}
		catch {}
		ACCU = null
		r5 = undefined
		r4 = r0
		return r5
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_960911(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r5 = a0["path"]
		r4 = Scope[1][42]["readFile"](r5)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		{"file": <uninitialized_value}["file"] = r3
		r2 = r0
		return {"file": <uninitialized_value}
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_960786()
{
	r3 = <closure>
	r4 = this
	r2 = ACCU
	r3 = <context>
	try
	{
		r6 = {}
		r5 = Scope[1][15]["dialog"]["showOpenDialog"](r6)
		r4 = r2
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r2)
		if (!r5 === 0)
		{
			throw r4
		}
		r0 = r4["canceled"]
		r1 = r4["filePaths"]
		ACCU = r0
		if (r0)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r1[0]
		}
		{"path": <uninitialized_value}["path"] = ACCU
		r4 = r2
		return {"path": <uninitialized_value}
	}
	catch {}
	r5 = ACCU
	r4 = r2
	return r5
}
function func_unknown_959900()
{
	r2 = "download-progress"
	ACCU = Scope[1][1834]["autoUpdater"]["on"](r2, func_unknown_959941)
	r2 = "update-downloaded"
	ACCU = Scope[1][1834]["autoUpdater"]["on"](r2, func_unknown_960039)
	r2 = "checkForUpdates"
	ACCU = Scope[1][175]["handle"](r2, func_unknown_960102)
	r2 = "installUpdates"
	ACCU = Scope[1][175]["handle"](r2, func_unknown_960561)
	return undefined
}
function func_unknown_960561()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[1][1834]["autoUpdater"]["downloadUpdate"]()
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		ACCU = Scope[1][1834]["autoUpdater"]["quitAndInstall"]()
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_960102(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r5 = a0["feedUrl"]
		ACCU = Scope[1][1834]["autoUpdater"]["setFeedURL"](r5)
		Scope[1][1834]["autoUpdater"]["channel"] = a0["channel"]
		Scope[1][1834]["autoUpdater"]["disableDifferentialDownload"] = true
		Scope[1][1834]["autoUpdater"]["autoDownload"] = a0["autoDownload"]
		r4 = Scope[1][15]["app"]
		Scope[1][1834]["autoUpdater"]["forceDevUpdateConfig"] = !(Scope[1][15]["app"]["isPackaged"])
		ACCU = false
		Scope[1][1834]["autoUpdater"]["autoInstallOnAppQuit"] = false
		r3 = <context>
		try
		{
			r5 = Scope[1][1834]["autoUpdater"]["checkForUpdates"]()
			r4 = r0
			r4 = await r5
			r5 = _GeneratorGetResumeMode(r0)
			if (!r5 === 0)
			{
				throw r4
			}
			r1 = r4
			if (!r1)
			ACCU = r1["isUpdateAvailable"]
				|| (!r1["isUpdateAvailable"])
			{
				ACCU = {"ok": <true}
			}
			else
			{
				r5 = r1["updateInfo"]
				{"ok": <true, "version": <uninitialized_value}["version"] = r5["version"]
				ACCU = {"ok": <true, "version": <uninitialized_value}
			}
			r5 = ACCU
			r4 = r0
			ACCU = r5
			return r5
		}
		catch {}
		r4 = ACCU
		ACCU = null
		r4 = Scope[1]
		{"ok": <false, "error": <uninitialized_value}["error"] = Scope[799][2]["message"]
		r5 = r0
		return {"ok": <false, "error": <uninitialized_value}
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_960039()
{
	r2 = "updateDownloaded"
	ACCU = Scope[1][175]["emit"](r2)
	return undefined
}
function func_unknown_959941(a0)
{
	r2 = "updateDownloadProgress"
	{"percent": <uninitialized_value}["percent"] = a0["percent"]
	ACCU = Scope[1][175]["emit"](r2, {"percent": <uninitialized_value})
	return undefined
}
function func_unknown_957529()
{
	if (!Scope[1][1832])
	{
		Scope[1][1832] = 1
		ACCU = func_unknown_957557(Scope[1][1329])
	}
	return Scope[1][1329]
}
function func_unknown_957557(a0)
{
	r1 = Scope[1]
	Scope[800][2] = a0
	Scope[800][3] = null
	Scope[800][4] = null
	Scope[800][5] = null
	Scope[800][15] = null
	Scope[800][16] = func_unknown_958991
	Scope[800][17] = func_unknown_959849
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"value": <true})
	r16 = undefined
	Scope[800][2]["BaseUpdater"] = undefined
	Scope[800][2]["AppUpdater"] = r16
	Scope[800][2]["NoOpLogger"] = r16
	Scope[800][2]["CancellationToken"] = r16
	Scope[800][2]["Provider"] = r16
	Scope[800][2]["AppImageUpdater"] = r16
	Scope[800][2]["DebUpdater"] = r16
	Scope[800][2]["PacmanUpdater"] = r16
	Scope[800][2]["RpmUpdater"] = r16
	Scope[800][2]["MacUpdater"] = r16
	Scope[800][2]["NsisUpdater"] = r16
	Scope[800][2]["DOWNLOAD_PROGRESS"] = r16
	Scope[800][2]["UPDATE_DOWNLOADED"] = r16
	Scope[800][2]["UpdaterSignal"] = r16
	Scope[800][3] = Scope[1][1330]
	r5 = "CancellationToken"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_957913
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][4] = Scope[1][1550]
	Scope[800][5] = Scope[1][16]
	Scope[800][6] = Scope[1][1800]()
	r5 = "BaseUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958038
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][7] = Scope[1][1798]()
	r5 = "AppUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958140
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	r5 = "NoOpLogger"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958230
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][8] = Scope[1][1733]
	r5 = "Provider"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958327
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][9] = Scope[1][1808]()
	r5 = "AppImageUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958431
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][10] = Scope[1][1811]()
	r5 = "DebUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958537
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][11] = Scope[1][1814]()
	r5 = "PacmanUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958641
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][12] = Scope[1][1817]()
	r5 = "RpmUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958745
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][13] = Scope[1][1820]()
	r5 = "MacUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958846
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][14] = Scope[1][1831]()
	r5 = "NsisUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_958948
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][15] = undefined
	r5 = "autoUpdater"
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_959490
	ACCU = Object["defineProperty"](Scope[800][2], r5, {"enumerable": <true, "get": <uninitialized_value})
	Scope[800][2]["DOWNLOAD_PROGRESS"] = "download-progress"
	Scope[800][2]["UPDATE_DOWNLOADED"] = "update-downloaded"
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_959602, null, func_unknown_959626, func_unknown_959664, func_unknown_959722, func_unknown_959779)
	Scope[800][2]["UpdaterSignal"] = func_unknown_959602
	return undefined
}
function func_unknown_959779(a0)
{
	r1 = this["emitter"]
	r2 = "update-cancelled"
	r3 = a0
	ACCU = Scope[800][17](r1, r2, r3)
	return undefined
}
function func_unknown_959722(a0)
{
	r1 = this["emitter"]
	r3 = a0
	ACCU = Scope[800][17](r1, Scope[800][2]["UPDATE_DOWNLOADED"], r3)
	return undefined
}
function func_unknown_959664(a0)
{
	r1 = this["emitter"]
	r3 = a0
	ACCU = Scope[800][17](r1, Scope[800][2]["DOWNLOAD_PROGRESS"], r3)
	return undefined
}
function func_unknown_959626(a0)
{
	r1 = this["emitter"]
	r2 = "login"
	r3 = a0
	ACCU = Scope[800][17](r1, r2, r3)
	return undefined
}
function func_unknown_959602(a0)
{
	this["emitter"] = a0
	return undefined
}
function func_unknown_959490()
{
	ACCU = Scope[800][15]
	if (!Scope[800][15])
	{
		ACCU = Scope[800][16]()
	}
	return ACCU
}
function func_unknown_958948()
{
	return Scope[800][14]["NsisUpdater"]
}
function func_unknown_958846()
{
	return Scope[800][13]["MacUpdater"]
}
function func_unknown_958745()
{
	return Scope[800][12]["RpmUpdater"]
}
function func_unknown_958641()
{
	return Scope[800][11]["PacmanUpdater"]
}
function func_unknown_958537()
{
	return Scope[800][10]["DebUpdater"]
}
function func_unknown_958431()
{
	return Scope[800][9]["AppImageUpdater"]
}
function func_unknown_958327()
{
	return Scope[800][8]["Provider"]
}
function func_unknown_958230()
{
	return Scope[800][7]["NoOpLogger"]
}
function func_unknown_958140()
{
	return Scope[800][7]["AppUpdater"]
}
function func_unknown_958038()
{
	return Scope[800][6]["BaseUpdater"]
}
function func_unknown_957913()
{
	return Scope[800][3]["CancellationToken"]
}
function func_unknown_959849(a0, a1, a2)
{
	r0 = a0["on"]
	ACCU = r0(a1, a2)
	return undefined
}
function func_unknown_958991()
{
	if (process["platform"] === "win32")
	{
		r1 = Scope[1][1831]()
		r1 = r1["NsisUpdater"]
		r1 = new r1(r0)
		ACCU = Scope[800][15]
		Scope[800][15] = r1
	}
	else
	{
		if (process["platform"] === "darwin")
		{
			r1 = Scope[1][1820]()
			r1 = r1["MacUpdater"]
			r1 = new r1(r0)
			ACCU = Scope[800][15]
			Scope[800][15] = r1
		}
		else
		{
			r1 = Scope[1][1808]()
			r1 = r1["AppImageUpdater"]
			r1 = new r1(r0)
			ACCU = Scope[800][15]
			Scope[800][15] = r1
			try
			{
				r5 = "package-type"
				r0 = Scope[800][5][<invalid-map:6e696f6a](process["resourcesPath"], r5)
				if (!Scope[800][4]["existsSync"](r0))
				{
					return Scope[800][15]
					r4 = Scope[800][4]["readFileSync"](r0)
					r3 = r4["toString"]
					r3 = r3()
					r2 = r3[<invalid-map:6d697274]
					r2 = r2()
					CASE_1 = r2 === "rpm"
					CASE_2 = r2 === "pacman"
					switch ()
					case r2 === "deb":
					{
						r2 = Scope[1][1811]()
						r2 = r2["DebUpdater"]
						Scope[800][15] = new r2(r0)
						break
					}
					case CASE_1:
					{
						r2 = Scope[1][1817]()
						r2 = r2["RpmUpdater"]
						Scope[800][15] = new r2(r0)
						break
					}
					case CASE_2:
					{
						r2 = Scope[1][1814]()
						r2 = r2["PacmanUpdater"]
						Scope[800][15] = new r2(r0)
						break
					}
					default:
					{
					}
				}
			}
			catch
			{
				ACCU = null
				ACCU = <context>
			}
		}
	}
	return Scope[800][15]
}
function func_unknown_953797()
{
	r2 = Scope[1]
	Scope[801][2] = null
	Scope[801][3] = null
	Scope[801][4] = null
	Scope[801][5] = null
	Scope[801][6] = null
	Scope[801][7] = null
	Scope[801][8] = null
	Scope[801][9] = null
	if (Scope[1][1830])
	{
		return Scope[1][1821]
	}
	Scope[1][1830] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1821], r6, {"value": <true})
	Scope[1][1821]["NsisUpdater"] = undefined
	Scope[801][2] = Scope[1][1330]
	Scope[801][3] = Scope[1][16]
	r0 = Scope[1][1800]()
	Scope[801][4] = Scope[1][1802]
	Scope[801][5] = Scope[1][1833]()
	Scope[801][6] = Scope[1][1733]
	Scope[801][7] = Scope[1][1550]
	Scope[801][8] = Scope[1][1822]
	Scope[801][9] = Scope[1][28]
	r6 = r0["BaseUpdater"]
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_953993, r6, func_unknown_954118, func_unknown_954189, func_unknown_954248, func_unknown_955548, func_unknown_955763, func_unknown_956824)
	Scope[1][1821]["NsisUpdater"] = func_unknown_953993
	return Scope[1][1821]
}
function func_unknown_956824(a0, a1, a2, a3)
{
	r2 = Scope[801]
	ACCU = this
	Scope[802][2] = this
	r3 = <closure>
	r4 = this
	r0 = this
	r3 = <context>
	try
	{
		ACCU = a1["blockMapSize"] == null
		if (a1["blockMapSize"] == null)
		{
			r4 = r0
			ACCU = true
			return true
		}
		r4 = <context>
		try
		{
			r7 = a1["path"]
			ACCU = Scope[801][9][<undefined]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["newUrl"] = new Scope[801][9][<undefined](r7)
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["oldFile"] = Scope[801][3][<invalid-map:6e696f6a](Scope[802][2]["downloadedUpdateHelper"]["cacheDir"], Scope[801][2]["CURRENT_APP_PACKAGE_FILE_NAME"])
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["logger"] = Scope[802][2]["_logger"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["newFile"] = a2
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["requestHeaders"] = Scope[802][2]["requestHeaders"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["isUseMultipleRangeRequest"] = a3["isUseMultipleRangeRequest"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["cancellationToken"] = a0["cancellationToken"]
			r5 = Scope[802][2]["listenerCount"](Scope[801][5]["DOWNLOAD_PROGRESS"])
			ACCU = r5 > 0
			if (r5 > 0)
			{
				{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value}["onProgress"] = func_unknown_957205
				ACCU = func_unknown_957205
				ACCU = Scope[801][4]["FileWithEmbeddedBlockMapDifferentialDownloader"]
				r7 = a1
				r6 = new Scope[801][4]["FileWithEmbeddedBlockMapDifferentialDownloader"](r7, Scope[802][2]["httpExecutor"], {"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "requestHeaders": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "cancellationToken": <uninitialized_value})
				r5 = r6["download"]
				r6 = r5()
				r5 = r0
				r5 = await r6
				r6 = _GeneratorGetResumeMode(r0)
				if (!r6 === 0)
				{
					throw r5
					ACCU = r5
				}
			}
		}
		catch
		{
			r5 = ACCU
			ACCU = null
			r5 = Scope[802]
			r8 = "Cannot download differentially, fallback to full download:"
			ACCU = Scope[803][2]["stack"]
			if (!Scope[803][2]["stack"])
			{
				ACCU = Scope[803][2]
			}
			r8 = (r8 + String(ACCU))
			ACCU = Scope[802][2]["_logger"]["error"](r8)
			r6 = r0
			return process["platform"] === "win32"
		}
		r4 = r0
		ACCU = false
		return false
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_957205(a0)
{
	return Scope[802][2]["emit"](Scope[801][5]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_955763(a0)
{
	r1 = Scope[801]
	Scope[804][2] = this
	Scope[804][3] = null
	Scope[804][4] = null
	Scope[804][5] = null
	Scope[804][3] = Scope[804][2]["installerPath"]
	if (Scope[804][3] == null)
	{
		r5 = "No valid update available, can't quit and install"
		ACCU = Error
		r4 = new Error(r5)
		ACCU = Scope[804][2]["dispatchError"](r4)
		return false
	}
	Scope[804][4] = ["--updated"]
	if (a0["isSilent"])
	{
		r4 = "/S"
		ACCU = Scope[804][4][<invalid-map:68737570](r4)
	}
	if (a0["isForceRunAfter"])
	{
		r4 = "--force-run"
		ACCU = Scope[804][4][<invalid-map:68737570](r4)
	}
	if (Scope[804][2]["installDirectory"])
	{
		r4 = "/D="
		r4 = (r4 + String(Scope[804][2]["installDirectory"]))
		ACCU = Scope[804][4][<invalid-map:68737570](r4)
	}
	ACCU = Scope[804][2]["downloadedUpdateHelper"] == null
	if (Scope[804][2]["downloadedUpdateHelper"] == null)
	{
		ACCU = null
	}
	else
	{
		ACCU = Scope[804][2]["downloadedUpdateHelper"]["packageFile"]
	}
	r0 = ACCU
	if (!(ACCU == null))
	{
		r4 = "--package-file="
		r4 = (r4 + String(r0))
		ACCU = Scope[804][4][<invalid-map:68737570](r4)
	}
	Scope[804][5] = func_unknown_956181
	ACCU = a0["isAdminRightsRequired"]
	if (a0["isAdminRightsRequired"])
	{
		r4 = "isAdminRightsRequired is set to true, run installer using elevate.exe"
		ACCU = Scope[804][2]["_logger"][<invalid-map:6f666e69](r4)
		ACCU = Scope[804][5]()
		ACCU = true
	}
	else
	{
		r3 = Scope[804][2]["spawnLog"](Scope[804][3], Scope[804][4])
		r2 = r3[<invalid-map:63746163]
		ACCU = r2(func_unknown_956449)
		ACCU = true
	}
	return ACCU
}
function func_unknown_956449(a0)
{
	r0 = a0["code"]
	r3 = "Cannot run installer: error code:"
	r3 = (r3 + String(r0))
	r3 = (r3 + ", error message: \"")
	r3 = (r3 + String(a0["message"]))
	r3 = (r3 + "\", will be executed again using elevate if EACCES, and will try to use electron.shell.openItem if ENOENT")
	ACCU = Scope[804][2]["_logger"][<invalid-map:6f666e69](r3)
	if (r0 === "UNKNOWN")
		|| (r0 === "EACCES")
	{
		ACCU = Scope[804][5]()
	}
	else
	{
		if (r0 === "ENOENT")
		{
			r2 = Scope[1][15]["shell"]["openPath"](Scope[804][3])
			r1 = r2[<invalid-map:63746163]
			ACCU = r1(func_unknown_956734)
		}
		else
		{
			ACCU = Scope[804][2]["dispatchError"](a0)
		}
	}
	return undefined
}
function func_unknown_956734(a0)
{
	return Scope[804][2]["dispatchError"](a0)
}
function func_unknown_956181()
{
	r6 = "elevate.exe"
	r3 = Scope[801][3][<invalid-map:6e696f6a](process["resourcesPath"], r6)
	[0][0] = Scope[804][3]
	r4 = [0][<invalid-map:636e6f63](Scope[804][4])
	r1 = Scope[804][2]["spawnLog"](r3, r4)
	r0 = r1[<invalid-map:63746163]
	ACCU = r0(func_unknown_956265)
	return undefined
}
function func_unknown_956265(a0)
{
	return Scope[804][2]["dispatchError"](a0)
}
function func_unknown_955548(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		ACCU = undefined
		r1 = undefined
		r3 = <context>
		try
		{
			r4 = this["configOnDisk"]
			r5 = r4["value"]
			r4 = r0
			r4 = await r5
			r5 = _GeneratorGetResumeMode(r0)
			ACCU = r5 === 0
			if (!r5 === 0)
			{
				throw r4
				r1 = r4["publisherName"]
				if (r4["publisherName"] == null)
				{
					r4 = r0
					return null
				}
			}
		}
		catch
		{
			r4 = ACCU
			ACCU = null
			r4 = Scope[801]
			if (Scope[805][2]["code"] === "ENOENT")
			{
				r5 = r0
				return null
			}
			throw Scope[805][2]
		}
		r3 = this["_verifyUpdateCodeSignature"]
		ACCU = Array[<invalid-map:72417369](r1)
		r4 = this
		if (Array[<invalid-map:72417369](r1))
		{
			ACCU = r1
		}
		else
		{
			[0][0] = r1
			ACCU = [0]
		}
		r5 = ACCU
		r4 = r3(r5, a0)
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
function func_unknown_954248(a0)
{
	r0 = Scope[801]
	Scope[806][2] = this
	Scope[806][3] = a0
	Scope[806][4] = null
	Scope[806][5] = null
	Scope[806][4] = Scope[806][3]["updateInfoAndProvider"]["provider"]
	r2 = Scope[806][4]["resolveFiles"](Scope[806][3]["updateInfoAndProvider"][<invalid-map:6f666e69])
	r3 = "exe"
	Scope[806][5] = Scope[801][6]["findFile"](r2, r3)
	{"fileExtension": "exe", "downloadUpdateOptions": <uninitialized_value, "fileInfo": <uninitialized_value, "task": <uninitialized_value}["downloadUpdateOptions"] = Scope[806][3]
	{"fileExtension": "exe", "downloadUpdateOptions": <uninitialized_value, "fileInfo": <uninitialized_value, "task": <uninitialized_value}["fileInfo"] = Scope[806][5]
	{"fileExtension": "exe", "downloadUpdateOptions": <uninitialized_value, "fileInfo": <uninitialized_value, "task": <uninitialized_value}["task"] = func_unknown_954451
	return Scope[806][2]["executeDownload"]({"fileExtension": "exe", "downloadUpdateOptions": <uninitialized_value, "fileInfo": <uninitialized_value, "task": <uninitialized_value})
}
function func_unknown_954451(a0, a1, a2, a3)
{
	r4 = <closure>
	r5 = this
	r3 = ACCU
	r4 = <context>
	try
	{
		r5 = Scope[806][5]
		ACCU = !(Scope[806][5]["packageInfo"] == null)
		if (!(Scope[806][5]["packageInfo"] == null))
		{
			ACCU = !(a2 == null)
		}
		r1 = ACCU
		if (ACCU)
		{
			r5 = Scope[806][3]
			if (Scope[806][3]["disableWebInstaller"])
			{
				r6 = "Unable to download new version"
				r6 = (r6 + String(Scope[806][3]["updateInfoAndProvider"][<invalid-map:6f666e69]["version"]))
				r6 = (r6 + ". Web Installers are disabled")
				r7 = "ERR_UPDATER_WEB_INSTALLER_DISABLED"
				throw Scope[801][2]["newError"](r6, r7)
			}
		}
		if (!(r1))
		{
			r5 = Scope[806][3]
			if (!(Scope[806][3]["disableWebInstaller"]))
			{
				r7 = "disableWebInstaller is set to false, you should set it to true if you do not plan on using a web installer. This will default to true in a future version."
				ACCU = Scope[806][2]["_logger"][<invalid-map:6e726177](r7)
			}
		}
		ACCU = r1
		if (!r1)
		{
			r5 = Scope[806][3]
			ACCU = Scope[806][3]["disableDifferentialDownload"]
			if (!Scope[806][3]["disableDifferentialDownload"])
			{
				r9 = a0
				r6 = Scope[806][2]["differentialDownloadInstaller"](Scope[806][5], Scope[806][3], r9, Scope[806][4], Scope[801][2]["CURRENT_APP_INSTALLER_FILE_NAME"])
				r5 = r3
				r5 = await r6
				r6 = _GeneratorGetResumeMode(r3)
				if (!r6 === 0)
				{
					throw r5
				}
				ACCU = r5
			}
		}
		if (ACCU)
		{
			r8 = a0
			r9 = a1
			r6 = Scope[806][2]["httpExecutor"]["download"](Scope[806][5]["url"], r8, r9)
			r5 = r3
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r3)
			if (!r6 === 0)
			{
				throw r5
			}
			ACCU = r5
		}
		r6 = Scope[806][2]["verifySignature"](a0)
		r5 = r3
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r3)
		if (!r6 === 0)
		{
			throw r5
		}
		r2 = r5
		if (!r2 == null)
		{
			r6 = a3()
			r5 = r3
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r3)
			if (!r6 === 0)
			{
				throw r5
			}
			r6 = "New version"
			r6 = (r6 + String(Scope[806][3]["updateInfoAndProvider"][<invalid-map:6f666e69]["version"]))
			r6 = (r6 + " is not signed by the application owner:")
			r6 = (r6 + String(r2))
			r7 = "ERR_UPDATER_INVALID_SIGNATURE"
			throw Scope[801][2]["newError"](r6, r7)
		}
		if (r1)
		{
			r8 = Scope[806][5]["packageInfo"]
			r9 = a2
			r6 = Scope[806][2]["differentialDownloadWebPackage"](Scope[806][3], Scope[806][5]["packageInfo"], r9, Scope[806][4])
			r5 = r3
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r3)
			if (!r6 === 0)
			{
				throw r5
			}
			ACCU = r5
			if (r5)
			{
				r5 = <context>
				try
				{
					ACCU = Scope[801][9][<undefined]
					r8 = new Scope[801][9][<undefined](Scope[806][5]["packageInfo"]["path"])
					{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha512": <uninitialized_value}["headers"] = Scope[806][3]["requestHeaders"]
					{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha512": <uninitialized_value}["cancellationToken"] = Scope[806][3]["cancellationToken"]
					{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha512": <uninitialized_value}["sha512"] = Scope[806][5]["packageInfo"]["sha512"]
					r9 = a2
					r7 = Scope[806][2]["httpExecutor"]["download"](r8, r9, {"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha512": <uninitialized_value})
					r6 = r3
					r6 = await r7
					r7 = _GeneratorGetResumeMode(r3)
					ACCU = r7 === 0
					if (!r7 === 0)
					{
						throw r6
						ACCU = r6
					}
				}
				catch
				{
					r6 = ACCU
					ACCU = null
					r6 = Scope[806]
					try
					{
						r9 = Scope[801][7]["unlink"](a2)
						r8 = r3
						r8 = await r9
						r9 = _GeneratorGetResumeMode(r3)
						if (!r9 === 0)
						{
							throw r8
							ACCU = r8
						}
					}
					catch
					{
						ACCU = null
						ACCU = <context>
					}
					throw Scope[807][2]
				}
			}
		}
		r6 = undefined
		r5 = r3
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r3
	return r6
}
