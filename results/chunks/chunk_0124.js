function func_unknown_927964(a0, a1, a2)
{
	if (a2 == null)
	{
		a2 = {<undefined: "A new update is ready to install", <undefined: "{appName} version {version} has been downloaded and will be automatically installed on exit"}
	}
	r3 = a2[<undefined]
	r2 = r3[<invalid-map:6c706572]
	r4 = "{appName}"
	r2 = r2(r4, a1)
	r1 = r2[<invalid-map:6c706572]
	r3 = "{version}"
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r1(r3, a0)
	r3 = a2[<undefined]
	r2 = r3[<invalid-map:6c706572]
	r4 = "{appName}"
	r2 = r2(r4, a1)
	r1 = r2[<invalid-map:6c706572]
	r3 = "{version}"
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r1(r3, a0)
	return {<undefined: <uninitialized_value, <undefined: <uninitialized_value}
}
function func_unknown_927612(a0)
{
	r0 = Scope[854]
	Scope[868][2] = this
	Scope[868][3] = a0
	r2 = Scope[868][2]["checkForUpdates"]()
	r1 = r2["then"]
	return r1(func_unknown_927651)
}
function func_unknown_927651(a0)
{
	r0 = Scope[868]
	Scope[869][2] = a0
	if (!Scope[869][2] == null)
	ACCU = Scope[869][2]["downloadPromise"]
		&& (Scope[869][2]["downloadPromise"])
	{
		ACCU = Scope[869][2]["downloadPromise"]["then"](func_unknown_927705)
		ACCU = Scope[869][2]
	}
	else
	{
		if (!(Scope[868][2]["_logger"][<invalid-map:75626564] == null))
		{
			r3 = "checkForUpdatesAndNotify called, downloadPromise is null"
			ACCU = Scope[868][2]["_logger"][<invalid-map:75626564](r3)
		}
		ACCU = Scope[869][2]
	}
	return ACCU
}
function func_unknown_927705()
{
	r0 = Scope[854][2]["formatDownloadNotification"](Scope[869][2]["updateInfo"]["version"], Scope[868][2]["app"]["name"], Scope[868][3])
	ACCU = Scope[1][15]["Notification"]
	r2 = new Scope[1][15]["Notification"](r0)
	r1 = r2["show"]
	ACCU = r1()
	return undefined
}
function func_unknown_927411()
{
	r0 = this["app"]
	if (r0["isPackaged"])
	ACCU = this["forceDevUpdateConfig"]
		|| (this["forceDevUpdateConfig"])
	{
		ACCU = true
	}
	else
	{
		r1 = this["_logger"]
		r0 = r1[<invalid-map:6f666e69]
		r2 = "Skip checkForUpdates because application is not packed and dev update config is not forced"
		ACCU = r0(r2)
		ACCU = false
	}
	return ACCU
}
function func_unknown_926951()
{
	r1 = Scope[854]
	Scope[870][2] = this
	Scope[870][3] = null
	if (!Scope[870][2]["isUpdaterActive"]())
	{
		return Promise["resolve"](null)
	}
	if (!Scope[870][2]["checkForUpdatesPromise"] == null)
	{
		r4 = "Checking for update (already in progress)"
		ACCU = Scope[870][2]["_logger"][<invalid-map:6f666e69](r4)
		return Scope[870][2]["checkForUpdatesPromise"]
	}
	Scope[870][3] = func_unknown_927135
	r4 = "Checking for update"
	ACCU = Scope[870][2]["_logger"][<invalid-map:6f666e69](r4)
	r4 = Scope[870][2]["doCheckForUpdates"]()
	r3 = r4["then"]
	r3 = r3(func_unknown_927252)
	r2 = r3[<invalid-map:63746163]
	r0 = r2(func_unknown_927270)
	Scope[870][2]["checkForUpdatesPromise"] = r0
	return r0
}
function func_unknown_927270(a0)
{
	ACCU = Scope[870][3]()
	r2 = "error"
	r4 = "Cannot check for updates:"
	ACCU = a0["stack"]
	r3 = a0
	if (!a0["stack"])
	{
		ACCU = a0
	}
	r6 = ACCU
	r5 = r6["toString"]
	r4 = (r4 + String(r5()))
	ACCU = Scope[870][2]["emit"](r2, r3, r4)
	throw a0
}
function func_unknown_927252(a0)
{
	ACCU = Scope[870][3]()
	return a0
}
function func_unknown_927135()
{
	Scope[870][2]["checkForUpdatesPromise"] = null
	return null
}
function func_unknown_926656(a0)
{
	r2 = this["createProviderRuntimeOptions"]
	r0 = r2()
	r1 = undefined
	if (typeof(a0) == "string")
	{
		{"provider": "generic", "url": <uninitialized_value}["url"] = a0
		r5 = { ...r0 }
		r5["isUseMultipleRangeRequest"] = Scope[853][15]["isUrlProbablySupportMultiRangeRequests"](a0)
		ACCU = Scope[853][13]["GenericProvider"]
		r4 = this
		r1 = new Scope[853][13]["GenericProvider"]({"provider": "generic", "url": <uninitialized_value}, r4, r5)
	}
	else
	{
		r3 = a0
		r4 = this
		r5 = r0
		r1 = Scope[853][15]["createClient"](r3, r4, r5)
	}
	this["clientPromise"] = Promise["resolve"](r1)
	return undefined
}
function func_unknown_926608()
{
	return "Deprecated. Do not use it."
}
function func_unknown_925255(a0)
{
	if (a0)
	{
		this["_isUpdateSupported"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_925200()
{
	return this["_isUpdateSupported"]
}
function func_unknown_925065(a0)
{
	r0 = Scope[854]
	Scope[871][2] = this
	Scope[871][2]["clientPromise"] = null
	Scope[871][2]["_appUpdateConfigPath"] = a0
	ACCU = Scope[853][7]["Lazy"]
	Scope[871][2]["configOnDisk"] = new Scope[853][7]["Lazy"](func_unknown_925150)
	return undefined
}
function func_unknown_925150()
{
	return Scope[871][2]["loadUpdateConfig"]()
}
function func_unknown_925019(a0)
{
	ACCU = a0
	r0 = this
	if (!a0 == undefined)
	{
		ACCU = new Scope[853][20](r0)
	}
	r0["_logger"] = ACCU
	return undefined
}
function func_unknown_924986()
{
	return this["_logger"]
}
function func_unknown_924945()
{
	return Scope[853][12]["getNetSession"]()
}
function func_unknown_924851(a0)
{
	r3 = {}
	r4 = this["requestHeaders"]
	{"authorization": <uninitialized_value}["authorization"] = a0
	this["requestHeaders"] = Object[<invalid-map:69737361](r3, r4, {"authorization": <uninitialized_value})
	return undefined
}
function func_unknown_924551(a0)
{
	if (!this["_channel"] == null)
	{
		if (!typeof(a0) == "string")
		{
			r1 = "Channel must be a string, but got:"
			r1 = (r1 + String(a0))
			r2 = "ERR_UPDATER_INVALID_CHANNEL"
			throw Scope[853][2]["newError"](r1, r2)
		}
		r0 = a0["length"]
		if (r0 === 0)
		{
			r1 = "Channel must be not an empty string"
			r2 = "ERR_UPDATER_INVALID_CHANNEL"
			throw Scope[853][2]["newError"](r1, r2)
		}
	}
	this["_channel"] = a0
	this["allowDowngrade"] = true
	return undefined
}
function func_unknown_924516()
{
	return this["_channel"]
}
function func_unknown_925301(a0, a1)
{
	r4 = Scope[854]
	Scope[872][2] = this
	//FindNonDefaultConstructorOrConstruct
	r6 = <closure>
	r8 = r0
	r7 = r10
	if (!r9)
	{
		ACCU = r8
		r7 = new r7(r0)
	}
	ACCU = Scope[872][2]
	Scope[872][2] = r7
	Scope[872][2]["autoDownload"] = true
	Scope[872][2]["autoInstallOnAppQuit"] = true
	Scope[872][2]["autoRunAppAfterInstall"] = true
	Scope[872][2]["allowPrerelease"] = false
	Scope[872][2]["fullChangelog"] = false
	Scope[872][2]["allowDowngrade"] = false
	Scope[872][2]["disableWebInstaller"] = false
	Scope[872][2]["disableDifferentialDownload"] = false
	Scope[872][2]["forceDevUpdateConfig"] = false
	Scope[872][2]["_channel"] = null
	Scope[872][2]["downloadedUpdateHelper"] = null
	Scope[872][2]["requestHeaders"] = null
	Scope[872][2]["_logger"] = console
	ACCU = Scope[853][14]["UpdaterSignal"]
	Scope[872][2]["signals"] = new Scope[853][14]["UpdaterSignal"](Scope[872][2])
	Scope[872][2]["_appUpdateConfigPath"] = null
	Scope[872][2]["_isUpdateSupported"] = func_unknown_925750
	Scope[872][2]["clientPromise"] = null
	ACCU = Scope[853][7]["Lazy"]
	Scope[872][2]["stagingUserIdPromise"] = new Scope[853][7]["Lazy"](func_unknown_925845)
	ACCU = Scope[853][7]["Lazy"]
	Scope[872][2]["configOnDisk"] = new Scope[853][7]["Lazy"](func_unknown_925911)
	Scope[872][2]["checkForUpdatesPromise"] = null
	Scope[872][2]["downloadPromise"] = null
	Scope[872][2]["updateInfoAndProvider"] = null
	Scope[872][2]["_testOnlyOptions"] = null
	r8 = "error"
	ACCU = Scope[872][2]["on"](r8, func_unknown_926074)
	if (a1 == null)
	{
		Scope[872][2]["app"] = new Scope[853][11]["ElectronAppAdapter"](r0)
		ACCU = Scope[853][12]["ElectronHttpExecutor"]
		r7 = new Scope[853][12]["ElectronHttpExecutor"](func_unknown_926219)
		Scope[872][2]["httpExecutor"] = new Scope[853][12]["ElectronHttpExecutor"](func_unknown_926219)
		ACCU = r7
	}
	else
	{
		Scope[872][2]["app"] = a1
		Scope[872][2]["httpExecutor"] = null
		ACCU = null
	}
	r3 = Scope[853][9][<invalid-map:73726170](Scope[872][2]["app"]["version"])
	if (Scope[853][9][<invalid-map:73726170](Scope[872][2]["app"]["version"]) == null)
	{
		r7 = "App version is not a valid semver version: \""
		r7 = (r7 + String(Scope[872][2]["app"]["version"]))
		r7 = (r7 + "\"")
		r8 = "ERR_UPDATER_INVALID_VERSION"
		throw Scope[853][2]["newError"](r7, r8)
	}
	Scope[872][2]["currentVersion"] = r3
	Scope[872][2]["allowPrerelease"] = Scope[853][19](r3)
	if (!(a0 == null))
	{
		ACCU = Scope[872][2]["setFeedURL"](a0)
		if (!(typeof(a0) == "string"))
		{
			if (a0["requestHeaders"])
			{
				r7 = a0["requestHeaders"]
				Scope[872][2]["requestHeaders"] = a0["requestHeaders"]
				ACCU = r7
			}
		}
	}
	return Scope[872][2]
}
function func_unknown_926219(a0, a1)
{
	r2 = "login"
	r3 = a0
	r4 = a1
	return Scope[872][2]["emit"](r2, r3, r4)
}
function func_unknown_926074(a0)
{
	r2 = "Error:"
	ACCU = a0["stack"]
	if (!a0["stack"])
	{
		ACCU = a0["message"]
	}
	r2 = (r2 + String(ACCU))
	ACCU = Scope[872][2]["_logger"]["error"](r2)
	return undefined
}
function func_unknown_925911()
{
	return Scope[872][2]["loadUpdateConfig"]()
}
function func_unknown_925845()
{
	return Scope[872][2]["getOrCreateStagingUserId"]()
}
function func_unknown_925750(a0)
{
	return Scope[872][2]["checkIfUpdateSupported"](a0)
}
function func_unknown_936219(a0)
{
	r0 = Scope[853][9]["prerelease"](a0)
	ACCU = !(Scope[853][9]["prerelease"](a0) == null)
	if (!(Scope[853][9]["prerelease"](a0) == null))
	{
		r1 = r0["length"]
		ACCU = r1 > 0
	}
	return ACCU
}
function func_unknown_923961(a0)
{
	r1 = a0[<invalid-map:65646e69]
	r3 = "?"
	r0 = r1(r3)
	ACCU = r0 < 0
	if (r0 < 0)
	{
		ACCU = a0
	}
	else
	{
		r1 = a0[<invalid-map:73627573]
		ACCU = r1(0, r0)
	}
	return ACCU
}
function func_unknown_923873(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = " KB"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r4 = "en"
	ACCU = <invalid-map:6c746e49[<invalid-map:626d754e]
	r3 = new <invalid-map:6c746e49[<invalid-map:626d754e](r4)
	r2 = r3["format"]
	r5 = (r0 / 1024)
	r4 = r5[<invalid-map:69466f74]
	r4 = r4(2)
	r2 = r2(r4)
	return (r2 + r1)
}
function func_unknown_917336(a0, a1)
{
	r1 = a0["statusCode"]
	if (r1 >= 400)
	{
		r2 = Scope[1][1781]["createHttpError"](a0)
		ACCU = a1(r2)
		return false
	}
	r1 = a0["statusCode"]
	if (!r1 === 206)
	{
		r3 = "accept-ranges"
		r0 = Scope[1][1781]["safeGetHeader"](a0, r3)
		if (Scope[1][1781]["safeGetHeader"](a0, r3) == null)
			|| (r0 === "none")
		{
			r3 = "Server doesn't support Accept-Ranges (response code"
			r3 = (r3 + String(a0["statusCode"]))
			r3 = (r3 + ")")
			ACCU = Error
			r2 = new Error(r3)
			ACCU = a1(r2)
			return false
		}
	}
	return true
}
function func_unknown_916121(a0, a1, a2, a3, a4)
{
	r5 = Scope[1]
	Scope[873][6] = a0
	Scope[873][5] = a1
	Scope[873][4] = a2
	Scope[873][3] = a3
	Scope[873][2] = a4
	Scope[873][7] = null
	Scope[873][8] = null
	Scope[873][9] = null
	r0 = "bytes="
	r1 = 0
	Scope[873][7] = new Map(r0)
	Scope[873][8] = []
	r3 = Scope[873][5]["start"]
	while (true)
	{
		if (!r3 < Scope[873][5]["end"]) break
		if (!Scope[873][5]["tasks"][r3]["kind"] === Scope[None][1783]["OperationKind"]["DOWNLOAD"]) continue
		r7 = String(Scope[873][5]["tasks"][r3]["start"])
		r7 = (r7 + "-")
		r7 = (r7 + String((Scope[873][5]["tasks"][r3]["end"] - 1)))
		r6 = r0
		r0 = (r0 + (r7 + ","))
		ACCU = Scope[873][7]["set"](r1, r3)
		r1++
		r1 = r1
		ACCU = Scope[873][8][<invalid-map:68737570]((Scope[873][5]["tasks"][r3]["end"] - Scope[873][5]["tasks"][r3]["start"]))
		r3++
		r3 = r3
	}
	if (r1 <= 1)
	{
		r6 = Scope[873]
		Scope[874][2] = null
		Scope[874][2] = func_unknown_916344
		ACCU = Scope[874][2](Scope[873][5]["start"])
		return undefined
	}
	r2 = Scope[873][6]["createRequestOptions"]()
	r6 = r2["headers"]
	r7 = r0[<invalid-map:73627573]
	r10 = (r0["length"] - 2)
	r6[<undefined] = r7(0, r10)
	Scope[873][9] = Scope[873][6]["httpExecutor"]["createRequest"](r2, func_unknown_916842)
	ACCU = Scope[873][6]["httpExecutor"]["addErrorAndTimeoutHandlers"](Scope[873][9], Scope[873][2])
	ACCU = Scope[873][9]["end"]()
	return undefined
}
function func_unknown_916842(a0)
{
	if (!Scope[1][1785](a0, Scope[873][2]))
	{
		return undefined
	}
	r5 = "content-type"
	r0 = Scope[1][1781]["safeGetHeader"](a0, r5)
	r4 = /^multipart\/.+?(?:; boundary=(?:(?:\"(.+)\")|(?:([^\s]+))))$/i
	r3 = r4["exec"]
	r1 = r3(r0)
	if (r3(r0) == null)
	{
		r5 = "Content-Type \"multipart/byteranges\" is expected, but got \""
		r5 = (r5 + String(r0))
		r5 = (r5 + "\"")
		ACCU = Error
		r4 = new Error(r5)
		ACCU = Scope[873][2](r4)
		return undefined
	}
	ACCU = r1[1]
	if (!r1[1])
	{
		ACCU = r1[2]
	}
	r7 = ACCU
	ACCU = Scope[1][1782]["DataSplitter"]
	r2 = new Scope[1][1782]["DataSplitter"](Scope[873][4], Scope[873][5], Scope[873][7], r7, Scope[873][8], Scope[873][3])
	r3 = r2["on"]
	r5 = "error"
	ACCU = r3(r5, Scope[873][2])
	r3 = a0["pipe"]
	ACCU = r3(r2)
	r3 = a0["on"]
	r5 = "end"
	ACCU = r3(r5, func_unknown_917170)
	return undefined
}
function func_unknown_917170()
{
	ACCU = <undefined(func_unknown_917186, 10000)
	return undefined
}
function func_unknown_917186()
{
	ACCU = Scope[873][9]["abort"]()
	r2 = "Response ends without calling any handlers"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[873][2](r1)
	return undefined
}
function func_unknown_916344(a0)
{
	r3 = Scope[874]
	Scope[875][2] = a0
	if (Scope[875][2] >= Scope[873][5]["end"])
	{
		ACCU = Scope[873][3]()
		return undefined
	}
	r5 = Number(Scope[875][2])
	Number(Scope[875][2])++
	Scope[875][2] = Number(Scope[875][2])
	r0 = Scope[873][5]["tasks"][r5]
	r4 = Scope[873][5]["tasks"][r5]["kind"]
	if (r4 === Scope[1][1783]["OperationKind"]["COPY"])
	{
		r5 = r0
		ACCU = Scope[1][1782]["copyData"](r5, Scope[873][4], Scope[873][5]["oldFileFd"], Scope[873][2], func_unknown_916461)
	}
	else
	{
		r1 = Scope[873][6]["createRequestOptions"]()
		r4 = r1["headers"]
		r5 = "bytes="
		r5 = (r5 + String(r0["start"]))
		r5 = (r5 + "-")
		r4[<undefined] = (r5 + String((r0["end"] - 1)))
		r2 = Scope[873][6]["httpExecutor"]["createRequest"](r1, func_unknown_916594)
		ACCU = Scope[873][6]["httpExecutor"]["addErrorAndTimeoutHandlers"](r2, Scope[873][2])
		r4 = r2["end"]
		ACCU = r4()
	}
	return undefined
}
function func_unknown_916594(a0)
{
	if (Scope[1][1785](a0, Scope[873][2]))
	{
		r0 = a0["pipe"]
		ACCU = r0(Scope[873][4], {"end": <false})
		r0 = a0["once"]
		r2 = "end"
		ACCU = r0(r2, func_unknown_916640)
	}
	return undefined
}
function func_unknown_916640()
{
	return Scope[874][2](Scope[875][2])
}
function func_unknown_916461()
{
	return Scope[874][2](Scope[875][2])
}
function func_unknown_915899(a0, a1, a2, a3, a4)
{
	r0 = Scope[1]
	Scope[876][6] = a0
	Scope[876][5] = a1
	Scope[876][4] = a2
	Scope[876][3] = a3
	Scope[876][2] = a4
	Scope[876][7] = null
	Scope[876][7] = func_unknown_915919
	return Scope[876][7]
}
function func_unknown_915919(a0)
{
	r0 = Scope[876]
	Scope[877][2] = null
	if (a0 >= Scope[876][5]["length"])
	{
		if (!(Scope[876][6]["fileMetadataBuffer"] == null))
		{
			ACCU = Scope[876][4][<undefined](Scope[876][6]["fileMetadataBuffer"])
		}
		ACCU = Scope[876][4]["end"]()
		return undefined
	}
	Scope[877][2] = (a0 + 1000)
	{"tasks": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value, "oldFileFd": <uninitialized_value}["tasks"] = Scope[876][5]
	{"tasks": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value, "oldFileFd": <uninitialized_value}["start"] = a0
	{"tasks": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value, "oldFileFd": <uninitialized_value}["end"] = <invalid-map:6874614d[<invalid-map:6e696d](Scope[876][5]["length"], Scope[877][2])
	{"tasks": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value, "oldFileFd": <uninitialized_value}["oldFileFd"] = Scope[876][3]
	ACCU = Scope[1][1784](Scope[876][6], {"tasks": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value, "oldFileFd": <uninitialized_value}, Scope[876][4], func_unknown_916088, Scope[876][2])
	return undefined
}
function func_unknown_916088()
{
	return Scope[876][7](Scope[877][2])
}
function func_unknown_912449(a0, a1, a2, a3, a4)
{
	r2 = ""
	{"fd": <uninitialized_value, "autoClose": <false, "start": <uninitialized_value, "end": <uninitialized_value}["fd"] = a2
	{"fd": <uninitialized_value, "autoClose": <false, "start": <uninitialized_value, "end": <uninitialized_value}["start"] = a0["start"]
	{"fd": <uninitialized_value, "autoClose": <false, "start": <uninitialized_value, "end": <uninitialized_value}["end"] = (a0["end"] - 1)
	r0 = Scope[1][1776]["createReadStream"](r2, {"fd": <uninitialized_value, "autoClose": <false, "start": <uninitialized_value, "end": <uninitialized_value})
	r1 = r0["on"]
	r3 = "error"
	ACCU = r1(r3, a3)
	r1 = r0["once"]
	r3 = "end"
	ACCU = r1(r3, a4)
	r1 = r0["pipe"]
	ACCU = r1(a1, {"end": <false})
	return undefined
}
function func_unknown_912137(a0)
{
	r0 = new Map(r0)
	r5 = GetIterator(a0)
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
			r11 = r0["set"]
			r13 = r1["name"]
			ACCU = r11(r13, r1)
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
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return r0
}
function func_unknown_911690(a0, a1, a2)
{
	r0 = new Map(r0)
	r1 = new Map(r0)
	r2 = a1
	r3 = 0
	while (true)
	{
		r9 = a0["checksums"]
		if (!r3 < r9["length"]) break
		r8 = a0["checksums"]
		r4 = r8[r3]
		r8 = a0["sizes"]
		r5 = r8[r3]
		r8 = r1["get"]
		r6 = r8(r4)
		if (r8(r4) == undefined)
		{
			r8 = r0["set"]
			ACCU = r8(r4, r2)
			r8 = r1["set"]
			ACCU = r8(r4, r5)
		}
		else
		{
			if (!a2[<invalid-map:75626564] == null)
			{
				ACCU = r6 === r5
				if (r6 === r5)
				{
					ACCU = "(same size)"
				}
				else
				{
					r8 = "(size:"
					r8 = (r8 + String(r6))
					r8 = (r8 + ", this size:")
					r8 = (r8 + String(r5))
					ACCU = (r8 + ")")
				}
				r7 = ACCU
				r8 = a2[<invalid-map:75626564]
				r10 = String(r4)
				r10 = (r10 + " duplicated in blockmap")
				r10 = (r10 + String(r7))
				r10 = (r10 + ", it doesn't lead to broken differential downloader, just corresponding block will be skipped)")
				ACCU = r8(r10)
			}
		}
		r8 = r2
		r2 = (r2 + r5)
		r3++
		r3 = r3
	}
	{"checksumToOffset": <uninitialized_value, "checksumToOldSize": <uninitialized_value}["checksumToOffset"] = r0
	{"checksumToOffset": <uninitialized_value, "checksumToOldSize": <uninitialized_value}["checksumToOldSize"] = r1
	return {"checksumToOffset": <uninitialized_value, "checksumToOldSize": <uninitialized_value}
}
function func_unknown_911240(a0, a1, a2, a3)
{
	if (Scope[1][1771])
	{
		r2 = a1["length"]
		if (!r2 === 0)
		{
			r0 = a1[(a1["length"] - 1)]
			r2 = r0["kind"]
			if (r2 === a0["kind"])
			{
				r2 = a0["start"]
				if (r2 < r0["end"])
				{
					r2 = a0["start"]
					if (r2 > r0["start"])
					{
						[0, 0, 0, 0][0] = r0["start"]
						[0, 0, 0, 0][1] = r0["end"]
						[0, 0, 0, 0][2] = a0["start"]
						[0, 0, 0, 0][3] = a0["end"]
						r1 = [0, 0, 0, 0][<invalid-map:75646572](func_unknown_911390)
						r3 = "operation (block index:"
						r3 = (r3 + String(a3))
						r3 = (r3 + ", checksum:")
						r3 = (r3 + String(a2))
						r3 = (r3 + ", kind:")
						r3 = (r3 + String(Scope[1][1770][a0["kind"]]))
						r3 = (r3 + ") overlaps previous operation (checksum:")
						r3 = (r3 + String(a2))
						r3 = (r3 + "):\nabs:")
						r3 = (r3 + String(r0["start"]))
						r3 = (r3 + " until")
						r3 = (r3 + String(r0["end"]))
						r3 = (r3 + " and")
						r3 = (r3 + String(a0["start"]))
						r3 = (r3 + " until")
						r3 = (r3 + String(a0["end"]))
						r3 = (r3 + "\nrel:")
						r4 = r0["start"]
						r3 = (r3 + String((r4 - r1)))
						r3 = (r3 + " until")
						r4 = r0["end"]
						r3 = (r3 + String((r4 - r1)))
						r3 = (r3 + " and")
						r4 = a0["start"]
						r3 = (r3 + String((r4 - r1)))
						r3 = (r3 + " until")
						r4 = a0["end"]
						r3 = (r3 + String((r4 - r1)))
						ACCU = Error
						throw new Error(r3)
					}
				}
			}
		}
	}
	r2 = a1[<invalid-map:68737570]
	ACCU = r2(a0)
	return undefined
}
function func_unknown_911390(a0, a1)
{
	ACCU = a0 < a1
	if (a0 < a1)
	{
		ACCU = a0
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_910365(a0, a1, a2)
{
	r17 = a0["files"]
	r0 = Scope[1][1774](r17)
	r17 = a1["files"]
	r1 = Scope[1][1774](r17)
	r2 = null
	r16 = a1["files"]
	r3 = r16[0]
	r4 = []
	r5 = r3["name"]
	r16 = r0["get"]
	r6 = r16(r5)
	if (r16(r5) == null)
	{
		r17 = "no file"
		r17 = (r17 + String(r5))
		r17 = (r17 + " in old blockmap")
		ACCU = Error
		throw new Error(r17)
	}
	r16 = r1["get"]
	r7 = r16(r5)
	r8 = 0
	r17 = r0["get"]
	r17 = r17(r5)
	r18 = r6["offset"]
	r19 = a2
	r16 = Scope[1][1773](r17, r18, r19)
	r9 = r16["checksumToOffset"]
	r10 = r16["checksumToOldSize"]
	r11 = r3["offset"]
	r12 = 0
	while (true)
	{
		r17 = r7["checksums"]
		if (!r12 < r17["length"]) break
		r16 = r7["sizes"]
		r13 = r16[r12]
		r16 = r7["checksums"]
		r14 = r16[r12]
		r16 = r9["get"]
		r15 = r16(r14)
		if (!(r16(r14) == null))
		{
			r16 = r10["get"]
			r16 = r16(r14)
			if (!(r16 === r13))
			{
				r16 = a2[<invalid-map:6e726177]
				r18 = "Checksum (\""
				r18 = (r18 + String(r14))
				r18 = (r18 + "\") matches, but size differs (old:")
				r19 = r10["get"]
				r18 = (r18 + String(r19(r14)))
				r18 = (r18 + ", new:")
				r18 = (r18 + String(r13))
				r18 = (r18 + ")")
				ACCU = r16(r18)
				r15 = undefined
			}
		}
		if (r15 == undefined)
		{
			r8++
			r8 = r8
			if (!r2 == null)
			r16 = r2["kind"]
				&& (r16 === Scope[1][1770]["DOWNLOAD"])
			r16 = r2["end"]
				&& (r16 === r11)
			{
				r17 = r2["end"]
				r18 = (r17 + r13)
				r2["end"] = (r17 + r13)
				ACCU = r18
			}
			else
			{
				{"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}["kind"] = Scope[1][1770]["DOWNLOAD"]
				{"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}["start"] = r11
				{"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}["end"] = (r11 + r13)
				r2 = {"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}
				r18 = r4
				r19 = r14
				r20 = r12
				ACCU = Scope[1][1772]({"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}, r18, r19, r20)
			}
		}
		else
		{
			if (!r2 == null)
			r16 = r2["kind"]
				&& (r16 === Scope[1][1770]["COPY"])
			r16 = r2["end"]
				&& (r16 === r15)
			{
				r17 = r2["end"]
				r18 = (r17 + r13)
				r2["end"] = (r17 + r13)
				ACCU = r18
			}
			else
			{
				{"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}["kind"] = Scope[1][1770]["COPY"]
				{"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}["start"] = r15
				{"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}["end"] = (r15 + r13)
				r18 = r4
				r19 = r14
				r20 = r12
				ACCU = Scope[1][1772]({"kind": <uninitialized_value, "start": <uninitialized_value, "end": <uninitialized_value}, r18, r19, r20)
			}
		}
		r17 = r7["sizes"]
		r16 = r11
		r11 = (r11 + r17[r12])
		r12++
		r12 = r12
	}
	if (r8 > 0)
	{
		r16 = a2[<invalid-map:6f666e69]
		r18 = <undefined
		r19 = r3["name"]
		ACCU = r19 === "file"
		r17 = a2
		if (r19 === "file")
		{
			ACCU = ""
		}
		else
		{
			r19 = ""
			ACCU = (r19 + r3["name"])
		}
		r18 = (r18 + String(ACCU))
		r18 = (r18 + " has")
		r18 = (r18 + String(r8))
		r18 = (r18 + " changed blocks")
		ACCU = r16(r18)
	}
	return r4
}
function func_unknown_909104(a0, a1, a2)
{
	if (typeof(a0) == "string")
	{
		r7 = "Please pass PublishConfiguration object"
		r8 = "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION"
		throw Scope[1][1762]["newError"](r7, r8)
	}
	r0 = a0["provider"]
	r6 = r0
	CASE_1 = r6 === "bitbucket"
	CASE_2 = r6 === "keygen"
	CASE_3 = r6 === "s3"
	CASE_4 = r6 === "spaces"
	CASE_5 = r6 === "generic"
	CASE_6 = r6 === "custom"
	switch ()
	case r0 === "github":
	{
		r4 = a0
		ACCU = r4["private"]
		if (r4["private"])
		{
			ACCU = process["env"]["GH_TOKEN"]
			if (!process["env"]["GH_TOKEN"])
			{
				ACCU = process["env"]["GITHUB_TOKEN"]
			}
		}
		else
		{
			ACCU = null
		}
		if (!ACCU)
		{
			ACCU = r4["token"]
		}
		r5 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = Scope[1][1765]["GitHubProvider"]
			r7 = r4
			r8 = a1
			r9 = a2
			ACCU = new Scope[1][1765]["GitHubProvider"](r7, r8, r9)
		}
		else
		{
			ACCU = Scope[1][1767]["PrivateGitHubProvider"]
			r7 = r4
			r8 = a1
			r9 = r5
			r10 = a2
			ACCU = new Scope[1][1767]["PrivateGitHubProvider"](r7, r8, r9, r10)
		}
		return ACCU
	}
	case CASE_1:
	{
		ACCU = Scope[1][1763]["BitbucketProvider"]
		r7 = a0
		r8 = a1
		r9 = a2
		return new Scope[1][1763]["BitbucketProvider"](r7, r8, r9)
	}
	case CASE_2:
	{
		ACCU = Scope[1][1766]["KeygenProvider"]
		r7 = a0
		r8 = a1
		r9 = a2
		return new Scope[1][1766]["KeygenProvider"](r7, r8, r9)
	}
	case CASE_3:
	case CASE_4:
	{
		{"provider": "generic", "url": <uninitialized_value, "channel": <uninitialized_value}["url"] = Scope[1][1762]["getS3LikeProviderBaseUrl"](a0)
		ACCU = a0["channel"]
		if (!a0["channel"])
		{
			ACCU = null
		}
		{"provider": "generic", "url": <uninitialized_value, "channel": <uninitialized_value}["channel"] = ACCU
		r9 = { ...a2 }
		r9["isUseMultipleRangeRequest"] = false
		ACCU = Scope[1][1764]["GenericProvider"]
		r8 = a1
		return new Scope[1][1764]["GenericProvider"]({"provider": "generic", "url": <uninitialized_value, "channel": <uninitialized_value}, r8, r9)
	}
	case CASE_5:
	{
		r3 = a0
		r9 = { ...a2 }
		r10 = a0["useMultipleRangeRequest"]
		ACCU = !(r10 === false)
		r7 = r3
		r8 = a1
		if (!(r10 === false))
		{
			r11 = r3["url"]
			ACCU = Scope[1][1768](r11)
		}
		r9["isUseMultipleRangeRequest"] = ACCU
		ACCU = Scope[1][1764]["GenericProvider"]
		return new Scope[1][1764]["GenericProvider"](r7, r8, r9)
	}
	case CASE_6:
	{
		r1 = a0
		r2 = r1["updateProvider"]
		if (!r1["updateProvider"])
		{
			r7 = "Custom provider not specified"
			r8 = "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION"
			throw Scope[1][1762]["newError"](r7, r8)
		}
		ACCU = r2
		r7 = r1
		r8 = a1
		r9 = a2
		return new r2(r7, r8, r9)
	}
	default:
	{}
	r7 = "Unsupported provider:"
	r7 = (r7 + String(r0))
	r8 = "ERR_UPDATER_UNSUPPORTED_PROVIDER"
	throw Scope[1][1762]["newError"](r7, r8)
}
function func_unknown_909051(a0)
{
	r0 = a0[<invalid-map:6c636e69]
	r2 = "s3.amazonaws.com"
	return !(r0(r2))
}
function func_unknown_905227(a0, a1, a2, a3)
{
	if (!a1)
	{
		return Scope[1][1751](a3)
	}
	r0 = []
	r5 = a2["getElements"]
	r7 = "entry"
	r7 = r5(r7)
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
			r13 = /\/tag\/v?([^/]+)$/
			r12 = r13["exec"]
			r15 = r1["element"]
			r17 = <invalid-map:6b6e696c
			r15 = r15(r17)
			r14 = r15["attribute"]
			r16 = <invalid-map:66657268
			r14 = r14(r16)
			r12 = r12(r14)
			r4 = r12[1]
			if (!Scope[1][1746]["lt"](a0, r4)) continue
			r12 = r0[<invalid-map:68737570]
			{"version": <uninitialized_value, "note": <uninitialized_value}["version"] = r4
			{"version": <uninitialized_value, "note": <uninitialized_value}["note"] = Scope[1][1751](r3)
			ACCU = r12({"version": <uninitialized_value, "note": <uninitialized_value})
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
	r5 = r0[<invalid-map:74726f73]
	return r5(func_unknown_905436)
}
function func_unknown_905436(a0, a1)
{
	r2 = a0["version"]
	r3 = a1["version"]
	return Scope[1][1746]["rcompare"](r2, r3)
}
function func_unknown_905141(a0)
{
	r1 = a0["elementValueOrEmpty"]
	r3 = "content"
	r0 = r1(r3)
	ACCU = r0 === "No content."
	if (r0 === "No content.")
	{
		ACCU = ""
	}
	else
	{
		ACCU = r0
	}
	return ACCU
}
function func_unknown_898711(a0, a1, a2)
{
	r4 = Scope[1]
	Scope[878][2] = null
	Scope[878][3] = null
	r0 = a0
	Scope[878][2] = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = func_unknown_898718
	}
	else
	{
		ACCU = a2
	}
	Scope[878][3] = ACCU
	r6 = Scope[1][1737](r0)
	r5 = r6[<invalid-map:70616d]
	r1 = r5(func_unknown_898742)
	r2 = r0["packages"]
	ACCU = r0["packages"] == null
	if (r0["packages"] == null)
	{
		ACCU = null
	}
	else
	{
		ACCU = r2[process["arch"]]
		if (!r2[process["arch"]])
		{
			ACCU = r2["ia32"]
		}
	}
	r3 = ACCU
	if (!(ACCU == null))
	{
		r5 = r1[0]
		r6 = { ...r3 }
		r9 = r3["path"]
		r8 = Scope[878][3](r9)
		r7 = Scope[1][1736]["newUrlFromBase"](r8, Scope[878][2])
		r6["path"] = r7[<invalid-map:66657268]
		r5["packageInfo"] = r6
		ACCU = r6
	}
	return r1
}
function func_unknown_898742(a0)
{
	if (a0["sha2"] == null)
	{
		if (a0["sha512"] == null)
		{
			r1 = "Update info doesn't contain nor sha256 neither sha512 checksum:"
			r1 = (r1 + String(Scope[1][1734]["safeStringifyJson"](a0)))
			r2 = "ERR_UPDATER_NO_CHECKSUM"
			throw Scope[1][1734]["newError"](r1, r2)
		}
	}
	r3 = a0["url"]
	r2 = Scope[878][3](r3)
	{"url": <uninitialized_value, <invalid-map:6f666e69: <uninitialized_value}["url"] = Scope[1][1736]["newUrlFromBase"](r2, Scope[878][2])
	{"url": <uninitialized_value, <invalid-map:6f666e69: <uninitialized_value}[<invalid-map:6f666e69] = a0
	return {"url": <uninitialized_value, <invalid-map:6f666e69: <uninitialized_value}
}
function func_unknown_898718(a0)
{
	return a0
}
function func_unknown_898477(a0)
{
	r0 = a0["files"]
	if (!a0["files"] == null)
	{
		r1 = r0["length"]
		if (r1 > 0)
		{
			return r0
		}
	}
	if (!a0["path"] == null)
	{
		{"url": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["url"] = a0["path"]
		{"url": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["sha2"] = a0["sha2"]
		{"url": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["sha512"] = a0["sha512"]
		[0][0] = {"url": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}
		return [0]
	}
	r2 = "No files provided:"
	r2 = (r2 + String(Scope[1][1734]["safeStringifyJson"](a0)))
	r3 = "ERR_UPDATER_NO_FILES_PROVIDED"
	throw Scope[1][1734]["newError"](r2, r3)
}
function func_unknown_898085(a0, a1, a2)
{
	if (a0 == null)
	{
		r2 = "Cannot parse update info from"
		r2 = (r2 + String(a1))
		r2 = (r2 + " in the latest release artifacts (")
		r2 = (r2 + String(a2))
		r2 = (r2 + "): rawData: null")
		r3 = "ERR_UPDATER_INVALID_UPDATE_INFO"
		throw Scope[1][1734]["newError"](r2, r3)
	}
	ACCU = undefined
	r0 = undefined
	r1 = <context>
	try
	{
		ACCU = Scope[1][1735][<invalid-map:64616f6c](a0)
		r0 = Scope[1][1735][<invalid-map:64616f6c](a0)
	}
	catch
	{
		r2 = ACCU
		ACCU = null
		r2 = Scope[1]
		r4 = "Cannot parse update info from"
		r4 = (r4 + String(a1))
		r4 = (r4 + " in the latest release artifacts (")
		r4 = (r4 + String(a2))
		r4 = (r4 + "):")
		ACCU = Scope[879][2]["stack"]
		if (!Scope[879][2]["stack"])
		{
			ACCU = Scope[879][2]["message"]
		}
		r4 = (r4 + String(ACCU))
		r4 = (r4 + ", rawData:")
		r4 = (r4 + String(a0))
		r5 = "ERR_UPDATER_INVALID_UPDATE_INFO"
		throw Scope[1][1734]["newError"](r4, r5)
	}
	return r0
}
