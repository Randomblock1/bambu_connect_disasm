function func_unknown_944707(a0)
{
	r1 = Scope[830]
	Scope[831][2] = this
	Scope[831][3] = null
	r2 = a0["updateInfoAndProvider"]
	r0 = r2["provider"]
	r3 = r0["resolveFiles"]
	r5 = a0["updateInfoAndProvider"]
	r5 = r5[<invalid-map:6f666e69]
	r3 = r3(r5)
	r4 = "rpm"
	Scope[831][3] = Scope[829][3]["findFile"](r3, r4, ["AppImage", "deb", "pacman"])
	{"fileExtension": "rpm", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["fileInfo"] = Scope[831][3]
	{"fileExtension": "rpm", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["downloadUpdateOptions"] = a0
	{"fileExtension": "rpm", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["task"] = func_unknown_944938
	return Scope[831][2]["executeDownload"]({"fileExtension": "rpm", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value})
}
function func_unknown_944938(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = Scope[831][2]["listenerCount"](Scope[829][2]["DOWNLOAD_PROGRESS"])
		if (r2 > 0)
		{
			a1["onProgress"] = func_unknown_945008
			ACCU = func_unknown_945008
		}
		r5 = a0
		r6 = a1
		r3 = Scope[831][2]["httpExecutor"]["download"](Scope[831][3]["url"], r5, r6)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_945008(a0)
{
	return Scope[831][2]["emit"](Scope[829][2]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_944674(a0, a1)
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
	return this
}
function func_unknown_943384()
{
	r2 = Scope[1]
	Scope[832][2] = null
	Scope[832][3] = null
	if (Scope[1][1813])
	{
		return Scope[1][1812]
	}
	Scope[1][1813] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1812], r6, {"value": <true})
	Scope[1][1812]["PacmanUpdater"] = undefined
	r0 = Scope[1][1800]()
	Scope[832][2] = Scope[1][1833]()
	Scope[832][3] = Scope[1][1733]
	r3 = Scope[832]
	r7 = r0["BaseUpdater"]
	r5 = <ClassBoilerplate
	Scope[833][2] = DefineClass(r5, func_unknown_943552, r7, func_unknown_943585, func_unknown_943990, func_unknown_944118)
	Scope[833][3] = func_unknown_943552
	Scope[1][1812]["PacmanUpdater"] = Scope[832]
	return Scope[1][1812]
}
function func_unknown_944118(a0)
{
	r4 = this["wrapSudo"]
	r0 = r4()
	r5 = /pkexec/i
	r4 = r5[<invalid-map:74736574]
	ACCU = r4(r0)
	if (r4(r0))
	{
		ACCU = ""
	}
	else
	{
		ACCU = "\""
	}
	r1 = ACCU
	r2 = this["installerPath"]
	if (this["installerPath"] == null)
	{
		r4 = this["dispatchError"]
		r7 = "No valid update available, can't quit and install"
		ACCU = Error
		r6 = new Error(r7)
		ACCU = r4(r6)
		return false
	}
	["pacman", "-U", "--noconfirm", 0][3] = r2
	r4 = this["spawnSyncLog"]
	r9 = String(r1)
	[0, "-c", 0][0] = (r9 + "/bin/bash")
	r9 = "'"
	r12 = ""
	r9 = (r9 + String(["pacman", "-U", "--noconfirm", 0][<invalid-map:6e696f6a](r12)))
	r9 = (r9 + "'")
	[0, "-c", 0][2] = (r9 + String(r1))
	ACCU = r4(r0, [0, "-c", 0])
	if (a0["isForceRunAfter"])
	{
		r5 = this["app"]
		r4 = r5["relaunch"]
		ACCU = r4()
	}
	return true
}
function func_unknown_943990()
{
	if (Scope[833][2]["installerPath"] == null)
	ACCU = Scope[833][2]["installerPath"]
		|| (Scope[833][2]["installerPath"] == undefined)
	{
		ACCU = undefined
	}
	else
	{
		r4 = //g
		r5 = "\\"
		ACCU = Scope[833][2]["installerPath"][<invalid-map:6c706572](r4, r5)
	}
	r1 = ACCU
	if (!ACCU == null)
	ACCU = r1
		&& (!r1 == undefined)
	{
		ACCU = r1
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_943585(a0)
{
	r1 = Scope[833]
	Scope[834][2] = this
	Scope[834][3] = null
	r2 = a0["updateInfoAndProvider"]
	r0 = r2["provider"]
	r3 = r0["resolveFiles"]
	r5 = a0["updateInfoAndProvider"]
	r5 = r5[<invalid-map:6f666e69]
	r3 = r3(r5)
	r4 = "pacman"
	Scope[834][3] = Scope[832][3]["findFile"](r3, r4, ["AppImage", "deb", "rpm"])
	{"fileExtension": "pacman", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["fileInfo"] = Scope[834][3]
	{"fileExtension": "pacman", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["downloadUpdateOptions"] = a0
	{"fileExtension": "pacman", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["task"] = func_unknown_943819
	return Scope[834][2]["executeDownload"]({"fileExtension": "pacman", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value})
}
function func_unknown_943819(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = Scope[834][2]["listenerCount"](Scope[832][2]["DOWNLOAD_PROGRESS"])
		if (r2 > 0)
		{
			a1["onProgress"] = func_unknown_943889
			ACCU = func_unknown_943889
		}
		r5 = a0
		r6 = a1
		r3 = Scope[834][2]["httpExecutor"]["download"](Scope[834][3]["url"], r5, r6)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_943889(a0)
{
	return Scope[834][2]["emit"](Scope[832][2]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_943552(a0, a1)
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
	return this
}
function func_unknown_942249()
{
	r2 = Scope[1]
	Scope[835][2] = null
	Scope[835][3] = null
	if (Scope[1][1810])
	{
		return Scope[1][1809]
	}
	Scope[1][1810] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1809], r6, {"value": <true})
	Scope[1][1809]["DebUpdater"] = undefined
	r0 = Scope[1][1800]()
	Scope[835][2] = Scope[1][1833]()
	Scope[835][3] = Scope[1][1733]
	r3 = Scope[835]
	r7 = r0["BaseUpdater"]
	r5 = <ClassBoilerplate
	Scope[836][2] = DefineClass(r5, func_unknown_942414, r7, func_unknown_942447, func_unknown_942849, func_unknown_942977)
	Scope[836][3] = func_unknown_942414
	Scope[1][1809]["DebUpdater"] = Scope[835]
	return Scope[1][1809]
}
function func_unknown_942977(a0)
{
	r4 = this["wrapSudo"]
	r0 = r4()
	r5 = /pkexec/i
	r4 = r5[<invalid-map:74736574]
	ACCU = r4(r0)
	if (r4(r0))
	{
		ACCU = ""
	}
	else
	{
		ACCU = "\""
	}
	r1 = ACCU
	r2 = this["installerPath"]
	if (this["installerPath"] == null)
	{
		r4 = this["dispatchError"]
		r7 = "No valid update available, can't quit and install"
		ACCU = Error
		r6 = new Error(r7)
		ACCU = r4(r6)
		return false
	}
	["dpkg", "-i", 0, "||", "apt-get", "install", "-f", "-y"][2] = r2
	r4 = this["spawnSyncLog"]
	r9 = String(r1)
	[0, "-c", 0][0] = (r9 + "/bin/bash")
	r9 = "'"
	r12 = ""
	r9 = (r9 + String(["dpkg", "-i", 0, "||", "apt-get", "install", "-f", "-y"][<invalid-map:6e696f6a](r12)))
	r9 = (r9 + "'")
	[0, "-c", 0][2] = (r9 + String(r1))
	ACCU = r4(r0, [0, "-c", 0])
	if (a0["isForceRunAfter"])
	{
		r5 = this["app"]
		r4 = r5["relaunch"]
		ACCU = r4()
	}
	return true
}
function func_unknown_942849()
{
	if (Scope[836][2]["installerPath"] == null)
	ACCU = Scope[836][2]["installerPath"]
		|| (Scope[836][2]["installerPath"] == undefined)
	{
		ACCU = undefined
	}
	else
	{
		r4 = //g
		r5 = "\\"
		ACCU = Scope[836][2]["installerPath"][<invalid-map:6c706572](r4, r5)
	}
	r1 = ACCU
	if (!ACCU == null)
	ACCU = r1
		&& (!r1 == undefined)
	{
		ACCU = r1
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_942447(a0)
{
	r1 = Scope[836]
	Scope[837][2] = this
	Scope[837][3] = null
	r2 = a0["updateInfoAndProvider"]
	r0 = r2["provider"]
	r3 = r0["resolveFiles"]
	r5 = a0["updateInfoAndProvider"]
	r5 = r5[<invalid-map:6f666e69]
	r3 = r3(r5)
	r4 = "deb"
	Scope[837][3] = Scope[835][3]["findFile"](r3, r4, ["AppImage", "rpm", "pacman"])
	{"fileExtension": "deb", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["fileInfo"] = Scope[837][3]
	{"fileExtension": "deb", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["downloadUpdateOptions"] = a0
	{"fileExtension": "deb", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["task"] = func_unknown_942678
	return Scope[837][2]["executeDownload"]({"fileExtension": "deb", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value})
}
function func_unknown_942678(a0, a1)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = Scope[837][2]["listenerCount"](Scope[835][2]["DOWNLOAD_PROGRESS"])
		if (r2 > 0)
		{
			a1["onProgress"] = func_unknown_942748
			ACCU = func_unknown_942748
		}
		r5 = a0
		r6 = a1
		r3 = Scope[837][2]["httpExecutor"]["download"](Scope[837][3]["url"], r5, r6)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = undefined
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_942748(a0)
{
	return Scope[837][2]["emit"](Scope[835][2]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_942414(a0, a1)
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
	return this
}
function func_unknown_939956()
{
	r2 = Scope[1]
	Scope[838][2] = null
	Scope[838][3] = null
	Scope[838][4] = null
	Scope[838][5] = null
	Scope[838][6] = null
	Scope[838][7] = null
	Scope[838][8] = null
	Scope[838][9] = null
	if (Scope[1][1807])
	{
		return Scope[1][1801]
	}
	Scope[1][1807] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1801], r6, {"value": <true})
	Scope[1][1801]["AppImageUpdater"] = undefined
	Scope[838][2] = Scope[1][1330]
	Scope[838][3] = Scope[1][18]
	Scope[838][4] = Scope[1][1550]
	Scope[838][5] = Scope[1][17]
	Scope[838][6] = Scope[1][16]
	r0 = Scope[1][1800]()
	Scope[838][7] = Scope[1][1802]
	Scope[838][8] = Scope[1][1833]()
	Scope[838][9] = Scope[1][1733]
	r3 = Scope[838]
	r7 = r0["BaseUpdater"]
	r5 = <ClassBoilerplate
	Scope[839][2] = DefineClass(r5, func_unknown_940156, r7, func_unknown_940188, func_unknown_940444, func_unknown_940991, func_unknown_941544)
	Scope[839][3] = func_unknown_940156
	Scope[1][1801]["AppImageUpdater"] = Scope[838]
	return Scope[1][1801]
}
function func_unknown_941544(a0)
{
	if (process["env"]["APPIMAGE"] == null)
	{
		r6 = "APPIMAGE env is not defined"
		r7 = "ERR_UPDATER_OLD_FILE_NOT_FOUND"
		throw Scope[838][2]["newError"](r6, r7)
	}
	ACCU = Scope[838][5]["unlinkSync"](process["env"]["APPIMAGE"])
	r1 = undefined
	r2 = Scope[838][6]["basename"](process["env"]["APPIMAGE"])
	r3 = this["installerPath"]
	if (this["installerPath"] == null)
	{
		r5 = this["dispatchError"]
		r8 = "No valid update available, can't quit and install"
		ACCU = Error
		r7 = new Error(r8)
		ACCU = r5(r7)
		return false
	}
	r5 = Scope[838][6]["basename"](r3)
	if (r5 === r2)
	r6 = /\d+\.\d+\.\d+/
	r5 = r6[<invalid-map:74736574]
		|| (!r5(r2))
	{
		ACCU = process["env"]["APPIMAGE"]
	}
	else
	{
		r7 = Scope[838][6]["dirname"](process["env"]["APPIMAGE"])
		r8 = Scope[838][6]["basename"](r3)
		r1 = Scope[838][6][<invalid-map:6e696f6a](r7, r8)
	}
	r6 = "mv"
	["-f", 0, 0][1] = r3
	["-f", 0, 0][2] = r1
	ACCU = Scope[838][3]["execFileSync"](r6, ["-f", 0, 0])
	if (!(r1 === process["env"]["APPIMAGE"]))
	{
		r5 = this["emit"]
		r7 = "appimage-filename-updated"
		ACCU = r5(r7, r1)
	}
	r5 = { ...process["env"] }
	r5["APPIMAGE_SILENT_INSTALL"] = "true"
	r4 = r5
	if (a0["isForceRunAfter"])
	{
		r5 = this["spawnLog"]
		r8 = []
		r6 = this
		r7 = r1
		r9 = r4
		ACCU = r5(r7, r8, r9)
	}
	else
	{
		r4["APPIMAGE_EXIT_AFTER_INSTALL"] = "true"
		r7 = []
		{"env": <uninitialized_value}["env"] = r4
		r6 = r1
		ACCU = Scope[838][3]["execFileSync"](r6, r7, {"env": <uninitialized_value})
	}
	return true
}
function func_unknown_940991(a0, a1, a2, a3, a4)
{
	r2 = Scope[839]
	ACCU = this
	Scope[840][2] = this
	r3 = <closure>
	r4 = this
	r0 = this
	r3 = <context>
	try
	{
		r4 = <context>
		try
		{
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["newUrl"] = a0["url"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["oldFile"] = a1
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["logger"] = Scope[840][2]["_logger"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["newFile"] = a2
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["isUseMultipleRangeRequest"] = a3["isUseMultipleRangeRequest"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["requestHeaders"] = a4["requestHeaders"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["cancellationToken"] = a4["cancellationToken"]
			r5 = Scope[840][2]["listenerCount"](Scope[838][8]["DOWNLOAD_PROGRESS"])
			if (r5 > 0)
			{
				{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["onProgress"] = func_unknown_941258
				ACCU = func_unknown_941258
			}
			r7 = a0[<invalid-map:6f666e69]
			ACCU = Scope[838][7]["FileWithEmbeddedBlockMapDifferentialDownloader"]
			r6 = new Scope[838][7]["FileWithEmbeddedBlockMapDifferentialDownloader"](r7, Scope[840][2]["httpExecutor"], {"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value})
			r5 = r6["download"]
			r6 = r5()
			r5 = r0
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r0)
			if (!r6 === 0)
			{
				throw r5
			}
			r5 = r0
			ACCU = false
			return false
		}
		catch {}
		r5 = ACCU
		ACCU = null
		r5 = Scope[840]
		r8 = "Cannot download differentially, fallback to full download:"
		ACCU = Scope[841][2]["stack"]
		if (!Scope[841][2]["stack"])
		{
			ACCU = Scope[841][2]
		}
		r8 = (r8 + String(ACCU))
		ACCU = Scope[840][2]["_logger"]["error"](r8)
		r6 = r0
		ACCU = process["platform"] === "linux"
		return process["platform"] === "linux"
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_941258(a0)
{
	return Scope[840][2]["emit"](Scope[838][8]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_940444(a0)
{
	r0 = Scope[839]
	Scope[842][2] = this
	Scope[842][3] = a0
	Scope[842][4] = null
	Scope[842][5] = null
	Scope[842][4] = Scope[842][3]["updateInfoAndProvider"]["provider"]
	r2 = Scope[842][4]["resolveFiles"](Scope[842][3]["updateInfoAndProvider"][<invalid-map:6f666e69])
	r3 = "AppImage"
	Scope[842][5] = Scope[838][9]["findFile"](r2, r3, ["rpm", "deb", "pacman"])
	{"fileExtension": "AppImage", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["fileInfo"] = Scope[842][5]
	{"fileExtension": "AppImage", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["downloadUpdateOptions"] = Scope[842][3]
	{"fileExtension": "AppImage", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value}["task"] = func_unknown_940680
	return Scope[842][2]["executeDownload"]({"fileExtension": "AppImage", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value})
}
function func_unknown_940680(a0, a1)
{
	r2 = <closure>
	r3 = this
	r1 = ACCU
	r2 = <context>
	try
	{
		if (process["env"]["APPIMAGE"] == null)
		{
			r4 = "APPIMAGE env is not defined"
			r5 = "ERR_UPDATER_OLD_FILE_NOT_FOUND"
			throw Scope[838][2]["newError"](r4, r5)
		}
		r3 = Scope[842][3]
		ACCU = Scope[842][3]["disableDifferentialDownload"]
		if (!Scope[842][3]["disableDifferentialDownload"])
		{
			r7 = a0
			r4 = Scope[842][2]["downloadDifferential"](Scope[842][5], process["env"]["APPIMAGE"], r7, Scope[842][4], Scope[842][3])
			r3 = r1
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r1)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		if (ACCU)
		{
			r6 = a0
			r7 = a1
			r4 = Scope[842][2]["httpExecutor"]["download"](Scope[842][5]["url"], r6, r7)
			r3 = r1
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r1)
			if (!r4 === 0)
			{
				throw r3
			}
			ACCU = r3
		}
		r4 = Scope[838][4]["chmod"](a0, 493)
		r3 = r1
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r1)
		if (!r4 === 0)
		{
			throw r3
		}
		r4 = undefined
		r3 = r1
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r1
	return r4
}
function func_unknown_940188()
{
	ACCU = process["env"]["APPIMAGE"] == null
	if (process["env"]["APPIMAGE"] == null)
	{
		if (process["env"]["SNAP"] == null)
		{
			r1 = this["_logger"]
			r0 = r1[<invalid-map:6e726177]
			r2 = "APPIMAGE env is not defined, current application is not an AppImage"
			ACCU = r0(r2)
		}
		else
		{
			r1 = this["_logger"]
			r0 = r1[<invalid-map:6f666e69]
			r2 = "SNAP env is defined, updater is disabled"
			ACCU = r0(r2)
		}
		ACCU = false
	}
	else
	{
		ACCU = Scope[839][2]["isUpdaterActive"](this)
	}
	return ACCU
}
function func_unknown_940156(a0, a1)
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
	return this
}
async function func_unknown_939622(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r8 = "r"
		r7 = Scope[1][1803][<undefined](a0, r8)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r1 = r6
		ACCU = r1
		r6 = <context>
		try
		{
			r8 = Scope[1][1803]["fstat"](r1)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r2 = r7["size"]
			r3 = Buffer["allocUnsafe"](4)
			r11 = r3["length"]
			r12 = (r2 - r3["length"])
			r8 = r1
			r9 = r3
			r8 = Scope[1][1803]["read"](r8, r9, 0, r11, r12)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r9 = r3["readUInt32BE"]
			r9 = r9(0)
			r4 = Buffer["allocUnsafe"](r9)
			r11 = r4["length"]
			r12 = (r2 - r3["length"])
			r12 = (r12 - r4["length"])
			r8 = r1
			r9 = r4
			r8 = Scope[1][1803]["read"](r8, r9, 0, r11, r12)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r8 = Scope[1][1803][<undefined](r1)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r8 = Scope[1][1805](r4)
			r7 = r0
			ACCU = r8
			return r8
		}
		catch {}
		r7 = ACCU
		ACCU = null
		r7 = Scope[1]
		r9 = Scope[1][1803][<undefined](r1)
		r8 = r0
		r8 = await r9
		r9 = _GeneratorGetResumeMode(r0)
		if (!r9 === 0)
		{
			throw r8
		}
		throw Scope[843][2]
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_939546(a0)
{
	r3 = Scope[1][1804]["inflateRawSync"](a0)
	r2 = r3["toString"]
	r2 = r2()
	return <invalid-map:4e4f534a[<invalid-map:73726170](r2)
}
function func_unknown_936359()
{
	r2 = Scope[1]
	Scope[844][2] = null
	if (Scope[1][1799])
	{
		return Scope[1][1551]
	}
	Scope[1][1799] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1551], r6, {"value": <true})
	Scope[1][1551]["BaseUpdater"] = undefined
	Scope[844][2] = Scope[1][18]
	r0 = Scope[1][1798]()
	r3 = Scope[844]
	r7 = r0["AppUpdater"]
	r5 = <ClassBoilerplate
	Scope[845][2] = DefineClass(r5, func_unknown_936517, r7, func_unknown_936602, func_unknown_936844, func_unknown_936985, func_unknown_937074, func_unknown_937667, func_unknown_938241, func_unknown_938569, func_unknown_938746)
	Scope[845][3] = func_unknown_936517
	Scope[1][1551]["BaseUpdater"] = Scope[844]
	return Scope[1][1551]
}
function func_unknown_938746(a0, a1, a2, a3)
{
	r1 = Scope[845]
	r2 = <closure>
	r3 = this
	Scope[846][2] = null
	Scope[846][3] = null
	Scope[846][4] = null
	ACCU = null
	Scope[846][5] = null
	r2 = <context>
	try
	{
		Scope[846][2] = a0
		ACCU = a1
		if (a1 == undefined)
		{
			ACCU = []
		}
		else
		{
			ACCU = a1
		}
		Scope[846][3] = ACCU
		ACCU = a2
		if (a2 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a2
		}
		Scope[846][4] = ACCU
		ACCU = a3
		if (a3 == undefined)
		{
			ACCU = "ignore"
		}
		else
		{
			ACCU = a3
		}
		Scope[846][5] = ACCU
		r4 = this["_logger"]
		r3 = r4[<invalid-map:6f666e69]
		r5 = "Executing:"
		r5 = (r5 + String(Scope[846][2]))
		r5 = (r5 + " with args:")
		r5 = (r5 + String(Scope[846][3]))
		ACCU = r3(r5)
		ACCU = Promise
		r4 = new Promise(func_unknown_938847)
		r3 = Scope[845]
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = Scope[845]
	return r4
}
function func_unknown_938847(a0, a1)
{
	r2 = Scope[846]
	ACCU = a1
	Scope[847][2] = a1
	r3 = <context>
	try
	{
		{"stdio": <uninitialized_value, "env": <uninitialized_value, "detached": <true}["stdio"] = Scope[846][5]
		{"stdio": <uninitialized_value, "env": <uninitialized_value, "detached": <true}["env"] = Scope[846][4]
		r1 = Scope[844][2]["spawn"](Scope[846][2], Scope[846][3], {"stdio": <uninitialized_value, "env": <uninitialized_value, "detached": <true})
		r4 = r1["on"]
		r6 = "error"
		ACCU = r4(r6, func_unknown_938929)
		r4 = r1["unref"]
		ACCU = r4()
		ACCU = !(r1["pid"] === undefined)
		if (!(r1["pid"] === undefined))
		{
			ACCU = a0(true)
		}
	}
	catch
	{
		r4 = ACCU
		ACCU = null
		r4 = Scope[847]
		ACCU = Scope[847][2](Scope[848][2])
		ACCU = Scope[847]
	}
	return undefined
}
function func_unknown_938929(a0)
{
	ACCU = Scope[847][2](a0)
	return undefined
}
function func_unknown_938569(a0, a1, a2)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = []
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	r4 = this["_logger"]
	r3 = r4[<invalid-map:6f666e69]
	r5 = "Executing:"
	r5 = (r5 + String(r0))
	r5 = (r5 + " with args:")
	r5 = (r5 + String(r1))
	ACCU = r3(r5)
	r8 = { ...process["env"] }
	r9 = r8
	r10 = r2
	ACCU = _CopyDataProperties(r9, r10)
	{"env": <uninitialized_value, "encoding": "utf-8", "shell": <true}["env"] = r9
	r5 = r0
	r6 = r1
	r4 = Scope[844][2]["spawnSync"](r5, r6, {"env": <uninitialized_value, "encoding": "utf-8", "shell": <true})
	r4 = r4["stdout"]
	r3 = r4[<invalid-map:6d697274]
	return r3()
}
function func_unknown_938241()
{
	r4 = this["app"]
	r0 = r4["name"]
	r4 = "\""
	r4 = (r4 + String(r0))
	r1 = (r4 + " would like to update\"")
	r4 = this["spawnSyncLog"]
	r6 = "which gksudo || which kdesudo || which pkexec || which beesu"
	r2 = r4(r6)
	[0][0] = r2
	r5 = /kdesudo/i
	r4 = r5[<invalid-map:74736574]
	if (r4(r2))
	{
		r6 = "--comment"
		ACCU = [0][<invalid-map:68737570](r6, r1)
		r6 = "-c"
		ACCU = [0][<invalid-map:68737570](r6)
	}
	else
	{
		r5 = /gksudo/i
		r4 = r5[<invalid-map:74736574]
		if (r4(r2))
		{
			r6 = "--message"
			ACCU = [0][<invalid-map:68737570](r6, r1)
		}
		else
		{
			r5 = /pkexec/i
			r4 = r5[<invalid-map:74736574]
			if (r4(r2))
			{
				r6 = "--disable-internal-agent"
				ACCU = [0][<invalid-map:68737570](r6)
			}
		}
	}
	r6 = ""
	return [0][<invalid-map:6e696f6a](r6)
}
function func_unknown_937667()
{
	r0 = Scope[845]
	Scope[849][2] = this
	if (!Scope[849][2]["quitHandlerAdded"])
	{
		if (!!(Scope[849][2]["autoInstallOnAppQuit"]))
		{
			Scope[849][2]["quitHandlerAdded"] = true
			ACCU = Scope[849][2]["app"]["onQuit"](func_unknown_937763)
		}
	}
	return undefined
}
function func_unknown_937763(a0)
{
	if (Scope[849][2]["quitAndInstallCalled"])
	{
		r2 = "Update installer has already been triggered. Quitting application."
		ACCU = Scope[849][2]["_logger"][<invalid-map:6f666e69](r2)
		return undefined
	}
	if (!Scope[849][2]["autoInstallOnAppQuit"])
	{
		r2 = "Update will not be installed on quit because autoInstallOnAppQuit is set to false."
		ACCU = Scope[849][2]["_logger"][<invalid-map:6f666e69](r2)
		return undefined
	}
	if (!a0 === 0)
	{
		r2 = "Update will be not installed on quit because application is quitting with exit code"
		r2 = (r2 + String(a0))
		ACCU = Scope[849][2]["_logger"][<invalid-map:6f666e69](r2)
		return undefined
	}
	r2 = "Auto install update on quit"
	ACCU = Scope[849][2]["_logger"][<invalid-map:6f666e69](r2)
	ACCU = Scope[849][2]["install"](true, false)
	return undefined
}
function func_unknown_937074(a0, a1)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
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
	if (this["quitAndInstallCalled"])
	{
		r6 = this["_logger"]
		r5 = r6[<invalid-map:6e726177]
		r7 = "install call ignored: quitAndInstallCalled is set to true"
		ACCU = r5(r7)
		return false
	}
	r2 = this["downloadedUpdateHelper"]
	r3 = this["installerPath"]
	ACCU = r2 == null
	if (r2 == null)
	{
		ACCU = null
	}
	else
	{
		ACCU = r2["downloadedFileInfo"]
	}
	r4 = ACCU
	if (r3 == null)
		|| (r4 == null)
	{
		r5 = this["dispatchError"]
		r8 = "No valid update available, can't quit and install"
		ACCU = Error
		r7 = new Error(r8)
		ACCU = r5(r7)
		return false
	}
	ACCU = true
	this["quitAndInstallCalled"] = true
	r5 = <context>
	try
	{
		r7 = this["_logger"]
		r6 = r7[<invalid-map:6f666e69]
		r8 = "Install: isSilent:"
		r8 = (r8 + String(r0))
		r8 = (r8 + ", isForceRunAfter:")
		r8 = (r8 + String(r1))
		ACCU = r6(r8)
		r6 = this["doInstall"]
		{"isSilent": <uninitialized_value, "isForceRunAfter": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}["isSilent"] = r0
		{"isSilent": <uninitialized_value, "isForceRunAfter": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}["isForceRunAfter"] = r1
		{"isSilent": <uninitialized_value, "isForceRunAfter": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}["isAdminRightsRequired"] = r4["isAdminRightsRequired"]
		ACCU = r6({"isSilent": <uninitialized_value, "isForceRunAfter": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value})
		return r6({"isSilent": <uninitialized_value, "isForceRunAfter": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value})
	}
	catch {}
	r6 = ACCU
	ACCU = null
	r6 = Scope[845]
	r7 = this["dispatchError"]
	ACCU = r7(Scope[850][2])
	return false
}
function func_unknown_936985()
{
	ACCU = this["downloadedUpdateHelper"] == null
	if (this["downloadedUpdateHelper"] == null)
	{
		ACCU = null
	}
	else
	{
		r0 = this["downloadedUpdateHelper"]
		ACCU = r0["file"]
	}
	return ACCU
}
function func_unknown_936844(a0)
{
	r0 = Scope[845]
	Scope[851][2] = this
	r3 = { ...a0 }
	r3["done"] = func_unknown_936888
	return Scope[845][2]["executeDownload"](Scope[851][2], r3)
}
function func_unknown_936888(a0)
{
	ACCU = Scope[851][2]["dispatchUpdateDownloaded"](a0)
	ACCU = Scope[851][2]["addQuitHandler"]()
	return Promise["resolve"]()
}
function func_unknown_936602(a0, a1)
{
	r2 = Scope[845]
	Scope[852][2] = this
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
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
	r5 = "Install on explicit quitAndInstall"
	ACCU = Scope[852][2]["_logger"][<invalid-map:6f666e69](r5)
	ACCU = r0
	r5 = r0
	if (r0)
	{
		ACCU = r1
	}
	else
	{
		ACCU = Scope[852][2]["autoRunAppAfterInstall"]
	}
	r6 = ACCU
	if (Scope[852][2]["install"](r5, r6))
	{
		ACCU = setImmediate(func_unknown_936731)
	}
	else
	{
		Scope[852][2]["quitAndInstallCalled"] = false
		ACCU = false
	}
	return undefined
}
function func_unknown_936731()
{
	r2 = "before-quit-for-update"
	ACCU = Scope[1][15]["autoUpdater"]["emit"](r2)
	ACCU = Scope[852][2]["app"]["quit"]()
	return undefined
}
function func_unknown_936517(a0, a1)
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
	this["quitAndInstallCalled"] = false
	this["quitHandlerAdded"] = false
	return this
}
function func_unknown_924260()
{
	r2 = Scope[1]
	Scope[853][2] = null
	Scope[853][3] = null
	Scope[853][4] = null
	Scope[853][5] = null
	Scope[853][6] = null
	Scope[853][7] = null
	Scope[853][8] = null
	Scope[853][9] = null
	Scope[853][10] = null
	Scope[853][11] = null
	Scope[853][12] = null
	Scope[853][13] = null
	Scope[853][14] = null
	Scope[853][15] = null
	Scope[853][16] = null
	Scope[853][17] = null
	Scope[853][18] = null
	Scope[853][19] = func_unknown_936219
	Scope[853][20] = null
	if (Scope[1][1797])
	{
		return Scope[1][1552]
	}
	Scope[1][1797] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1552], r6, {"value": <true})
	r5 = undefined
	Scope[1][1552]["AppUpdater"] = undefined
	Scope[1][1552]["NoOpLogger"] = r5
	Scope[853][2] = Scope[1][1330]
	Scope[853][3] = Scope[1][31]
	Scope[853][4] = Scope[1][19]
	Scope[853][5] = Scope[1][1550]
	Scope[853][6] = Scope[1][1553]
	Scope[853][7] = Scope[1][1704]
	Scope[853][8] = Scope[1][16]
	Scope[853][9] = Scope[1][1194]
	Scope[853][10] = Scope[1][1705]
	Scope[853][11] = Scope[1][1712]
	Scope[853][12] = Scope[1][1717]
	Scope[853][13] = Scope[1][1718]
	Scope[853][14] = Scope[1][1833]()
	Scope[853][15] = Scope[1][1741]
	Scope[853][16] = Scope[1][32]
	Scope[853][17] = Scope[1][1719]
	Scope[853][18] = Scope[1][1769]
	r3 = Scope[853]
	Scope[854][2] = null
	r5 = <ClassBoilerplate
	ACCU = DefineClass(r5, func_unknown_925301, Scope[1][21]["EventEmitter"], func_unknown_924516, func_unknown_924551, func_unknown_924851, func_unknown_924945, func_unknown_924986, func_unknown_925019, func_unknown_925065, func_unknown_925200, func_unknown_925255, func_unknown_926608, func_unknown_926656, func_unknown_926951, func_unknown_927411, func_unknown_927612, func_unknown_927964, func_unknown_928278, func_unknown_928639, func_unknown_928739, func_unknown_929200, func_unknown_929588, func_unknown_929985, func_unknown_930160, func_unknown_930803, func_unknown_930959, func_unknown_931864, func_unknown_931937, func_unknown_931996, func_unknown_932184, func_unknown_932370, func_unknown_932925, func_unknown_933124, func_unknown_933578, func_unknown_934969)
	Scope[854][2] = func_unknown_925301
	Scope[1][1552]["AppUpdater"] = Scope[853]
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_936278, null, func_unknown_936290, func_unknown_936299, func_unknown_936309)
	Scope[853][20] = func_unknown_936278
	Scope[1][1552]["NoOpLogger"] = Scope[853][20]
	return Scope[1][1552]
}
