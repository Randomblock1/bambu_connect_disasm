function func_unknown_900493()
{
	r0 = this["updater"]
	ACCU = r0["channel"]
	if (!r0["channel"])
	{
		r0 = this["configuration"]
		ACCU = r0["channel"]
		if (!r0["channel"])
		{
			ACCU = "latest"
		}
	}
	return ACCU
}
function func_unknown_900274(a0, a1, a2)
{
	r7 = { ...a2 }
	r7["isUseMultipleRangeRequest"] = false
	//FindNonDefaultConstructorOrConstruct
	r5 = <closure>
	r8 = r0
	r6 = r10
	if (!r9)
	{
		ACCU = r8
		r6 = new r6(r7)
	}
	ACCU = this
	this = r6
	this["configuration"] = a0
	this["updater"] = a1
	r2 = a0["owner"]
	r3 = a0["slug"]
	r7 = "https://api.bitbucket.org/2.0/repositories/"
	r7 = (r7 + String(r2))
	r7 = (r7 + "/")
	r7 = (r7 + String(r3))
	r7 = (r7 + "/downloads")
	this["baseUrl"] = Scope[1][1743]["newBaseUrl"](r7)
	return this
}
function func_unknown_900047(a0)
{
	r2 = this["baseUrl"]
	return Scope[1][1740]["resolveFiles"](a0, r2)
}
function func_unknown_899533()
{
	r7 = <closure>
	r8 = this
	r0 = ACCU
	r7 = <context>
	try
	{
		r9 = this["channel"]
		r1 = Scope[1][1739]["getChannelFilename"](r9)
		r10 = this["baseUrl"]
		r11 = this["updater"]
		r11 = r11["isAddNoCacheQuery"]
		r9 = r1
		r2 = Scope[1][1739]["newUrlFromBase"](r9, r10, r11)
		r6 = 0
		r3 = 0
		r4 = 1
		while (true)
		{
			r8 = Scope[1]
			Scope[96][2] = null
			Scope[96][2] = r3
			if (r4 == 1)
			{
				r4 = 0
			}
			else
			{
				Scope[96][2]++
				Scope[96][2] = Scope[96][2]
			}
			r5 = 1
			while (true)
			{
				ACCU = r5 == 1
				if (!r5 == 1) break
				r9 = <context>
				try
				{
					r11 = this["httpRequest"]
					r12 = r11(r2)
					r11 = r0
					r11 = await r12
					r12 = _GeneratorGetResumeMode(r0)
					if (!r12 === 0)
					{
						throw r11
					}
					r12 = r1
					r13 = r2
					r11 = Scope[None][1740]["parseUpdateInfo"](r11, r12, r13)
					r10 = r0
					ACCU = r11
					return r11
				}
				catch {}
				r10 = ACCU
				ACCU = null
				r10 = Scope[96]
				if (Scope[97][2] instanceof Scope[None][1738]["HttpError"])
				{
					if (Scope[97][2]["statusCode"] === 404)
					{
						r12 = "Cannot find channel \""
						r12 = (r12 + String(r1))
						r12 = (r12 + "\" update info:")
						ACCU = Scope[97][2]["stack"]
						if (!Scope[97][2]["stack"])
						{
							ACCU = Scope[97][2]["message"]
						}
						r12 = (r12 + String(ACCU))
						r13 = "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND"
						throw Scope[None][1738]["newError"](r12, r13)
					}
				}
				if (Scope[97][2]["code"] === "ECONNREFUSED")
				{
					r11 = Scope[96][2]
					if (Scope[96][2] < 3)
					{
						ACCU = Promise
						r12 = new Promise(func_unknown_899968)
						r11 = r0
						r11 = await r12
						r12 = _GeneratorGetResumeMode(r0)
						if (!r12 === 0)
						{
							throw r11
						}
						ACCU = Scope[96]
						ACCU = r11
						continue
					}
				}
				throw Scope[97][2]
				r5 = 0
				r3 = Scope[97][2]
			}
			if (!r5 == 1) continue
			ACCU = Scope[1]
			break
			ACCU = Scope[0]
		}
		r9 = undefined
		r8 = r0
		return r9
	}
	catch {}
	r9 = ACCU
	r8 = r0
	return r9
}
function func_unknown_899968(a0, a1)
{
	r0 = <context>
	try
	{
		ACCU = <undefined(a0, (Scope[96][2] * 1000))
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[97]
		ACCU = a1(Scope[98][2])
		ACCU = Scope[97]
	}
	return undefined
}
function func_unknown_899378()
{
	r1 = this["updater"]
	ACCU = r1["channel"]
	if (!r1["channel"])
	{
		r1 = this["configuration"]
		ACCU = r1["channel"]
	}
	r0 = ACCU
	ACCU = ACCU == null
	if (ACCU == null)
	{
		r1 = this["getDefaultChannelName"]
		ACCU = r1()
	}
	else
	{
		r1 = this["getCustomChannelName"]
		ACCU = r1(r0)
	}
	return ACCU
}
function func_unknown_899259(a0, a1, a2)
{
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a2
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["configuration"] = a0
	this["updater"] = a1
	r5 = this["configuration"]
	r5 = r5["url"]
	this["baseUrl"] = Scope[1][1739]["newBaseUrl"](r5)
	return this
}
function func_unknown_897613(a0, a1)
{
	r0 = {}
	if (this["requestHeaders"] == null)
	{
		if (!(a1 == null))
		{
			r0["headers"] = a1
			ACCU = a1
		}
	}
	else
	{
		ACCU = a1 == null
		r1 = r0
		if (a1 == null)
		{
			ACCU = this["requestHeaders"]
		}
		else
		{
			r3 = this["requestHeaders"]
			r2 = { ...r3 }
			r3 = r2
			r4 = a1
			ACCU = _CopyDataProperties(r3, r4)
			ACCU = r3
		}
		r2 = ACCU
		r1["headers"] = ACCU
		ACCU = r2
	}
	ACCU = Scope[1][1734]["configureRequestUrl"](a0, r0)
	return r0
}
function func_unknown_897522(a0, a1, a2)
{
	r1 = this["executor"]
	r0 = r1["request"]
	r2 = this["createRequestOptions"]
	r2 = r2(a0, a1)
	return r0(r2, a2)
}
function func_unknown_897485(a0)
{
	this["requestHeaders"] = a0
	return undefined
}
function func_unknown_897453()
{
	return null
}
function func_unknown_897378(a0)
{
	r0 = String(a0)
	r1 = this["getChannelFilePrefix"]
	return (r0 + String(r1()))
}
function func_unknown_897312()
{
	r0 = this["getCustomChannelName"]
	r2 = "latest"
	return r0(r2)
}
function func_unknown_897093()
{
	r1 = this["runtimeOptions"]
	r1 = r1["platform"]
	if (r1 === "linux")
	{
		ACCU = process["env"]["TEST_UPDATER_ARCH"]
		if (!process["env"]["TEST_UPDATER_ARCH"])
		{
			ACCU = process["arch"]
		}
		r0 = ACCU
		r1 = "-linux"
		ACCU = r0 === "x64"
		if (r0 === "x64")
		{
			ACCU = ""
		}
		else
		{
			r2 = "-"
			ACCU = (r2 + String(r0))
		}
		return (r1 + ACCU)
	}
	r1 = this["runtimeOptions"]
	r1 = r1["platform"]
	ACCU = r1 === "darwin"
	if (r1 === "darwin")
	{
		ACCU = "-mac"
	}
	else
	{
		ACCU = ""
	}
	return ACCU
}
function func_unknown_897012()
{
	r0 = this["runtimeOptions"]
	r0 = r0["isUseMultipleRangeRequest"]
	return !(r0 === false)
}
function func_unknown_896907(a0)
{
	this["runtimeOptions"] = a0
	this["requestHeaders"] = null
	this["executor"] = a0["executor"]
	return undefined
}
function func_unknown_894313(a0)
{
	r1 = Scope[1]
	Scope[99][2] = a0
	Scope[99][3] = null
	Scope[99][4] = func_unknown_894492
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[99][2], r5, {"value": <true})
	r4 = undefined
	Scope[99][2]["NET_SESSION_NAME"] = undefined
	Scope[99][2]["ElectronHttpExecutor"] = r4
	Scope[99][2]["getNetSession"] = Scope[99][4]
	Scope[99][3] = Scope[1][1330]
	Scope[99][2]["NET_SESSION_NAME"] = "electron-updater"
	r3 = <ClassBoilerplate
	ACCU = DefineClass(r3, func_unknown_894600, Scope[99][3]["HttpExecutor"], func_unknown_894676, func_unknown_894985, func_unknown_895289)
	Scope[99][2]["ElectronHttpExecutor"] = func_unknown_894600
	return undefined
}
function func_unknown_895289(a0, a1, a2, a3, a4)
{
	r0 = Scope[99]
	Scope[100][2] = this
	Scope[100][7] = a0
	Scope[100][6] = a1
	Scope[100][5] = a2
	Scope[100][4] = a3
	Scope[100][3] = a4
	r3 = "redirect"
	ACCU = Scope[100][7]["on"](r3, func_unknown_895317)
	return undefined
}
function func_unknown_895317(a0, a1, a2)
{
	ACCU = Scope[100][7]["abort"]()
	if (Scope[100][4] > Scope[100][2]["maxRedirects"])
	{
		r1 = Scope[100][2]["createMaxRedirectError"]()
		ACCU = Scope[100][5](r1)
	}
	else
	{
		r1 = Scope[99][3]["HttpExecutor"]["prepareRedirectUrlOptions"](a2, Scope[100][6])
		ACCU = Scope[100][3](r1)
	}
	return undefined
}
function func_unknown_894985(a0, a1)
{
	if (a0["headers"])
	{
		r1 = a0["headers"]
		if (r1["Host"])
		{
			r2 = a0["headers"]
			a0["host"] = r2["Host"]
			r1 = a0["headers"]
			delete r1["Host"]
		}
	}
	if (this["cachedSession"] == null)
	{
		r2 = Scope[99][4]()
		this["cachedSession"] = Scope[99][4]()
		ACCU = r2
	}
	r3 = { ...a0 }
	r3["session"] = this["cachedSession"]
	r0 = Scope[1][15]["net"]["request"](r3)
	r1 = r0["on"]
	r3 = "response"
	ACCU = r1(r3, a1)
	if (!(this["proxyLoginCallback"] == null))
	{
		r1 = r0["on"]
		r3 = "login"
		r4 = this["proxyLoginCallback"]
		ACCU = r1(r3, r4)
	}
	return r0
}
function func_unknown_894676(a0, a1, a2)
{
	r1 = Scope[99]
	Scope[101][2] = this
	Scope[101][5] = a0
	Scope[101][4] = a1
	ACCU = a2
	Scope[101][3] = a2
	r2 = <closure>
	r3 = this
	r0 = a2
	r2 = <context>
	try
	{
		r4 = Scope[101][3]["cancellationToken"]["createPromise"](func_unknown_894731)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r4 = r3
		r3 = r0
		ACCU = r4
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_894731(a0, a1, a2)
{
	r1 = Scope[101]
	Scope[102][3] = a0
	Scope[102][2] = a1
	ACCU = Scope[101][3]["headers"]
	if (!Scope[101][3]["headers"])
	{
		ACCU = undefined
	}
	{"headers": <uninitialized_value, "redirect": "manual"}["headers"] = ACCU
	ACCU = Scope[99][3]["configureRequestUrl"](Scope[101][5], {"headers": <uninitialized_value, "redirect": "manual"})
	ACCU = Scope[99][3]["configureRequestOptions"]({"headers": <uninitialized_value, "redirect": "manual"})
	{"destination": <uninitialized_value, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": null}["destination"] = Scope[101][4]
	{"destination": <uninitialized_value, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": null}["options"] = Scope[101][3]
	{"destination": <uninitialized_value, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": null}["onCancel"] = a2
	{"destination": <uninitialized_value, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": null}["callback"] = func_unknown_894922
	ACCU = Scope[101][2]["doDownload"]({"headers": <uninitialized_value, "redirect": "manual"}, {"destination": <uninitialized_value, "options": <uninitialized_value, "onCancel": <uninitialized_value, "callback": <uninitialized_value, "responseHandler": null}, 0)
	return undefined
}
function func_unknown_894922(a0)
{
	if (a0 == null)
	{
		ACCU = Scope[102][3](Scope[101][4])
	}
	else
	{
		ACCU = Scope[102][2](a0)
	}
	return undefined
}
function func_unknown_894600(a0)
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
	this["proxyLoginCallback"] = a0
	this["cachedSession"] = null
	return this
}
function func_unknown_894492()
{
	return Scope[1][15]["session"]["fromPartition"](Scope[99][2]["NET_SESSION_NAME"], {"cache": <false})
}
function func_unknown_894230(a0)
{
	r0 = Scope[1]
	Scope[103][2] = a0
	r2 = this["app"]
	r1 = r2["once"]
	r3 = "quit"
	ACCU = r1(r3, func_unknown_894255)
	return undefined
}
function func_unknown_894255(a0, a1)
{
	return Scope[103][2](a1)
}
function func_unknown_894201()
{
	r1 = this["app"]
	r0 = r1["relaunch"]
	ACCU = r0()
	return undefined
}
function func_unknown_894174()
{
	r1 = this["app"]
	r0 = r1["quit"]
	ACCU = r0()
	return undefined
}
function func_unknown_894137()
{
	return Scope[1][1716]["getAppCacheDir"]()
}
function func_unknown_894081()
{
	r1 = this["app"]
	r0 = r1["getPath"]
	r2 = "userData"
	return r0(r2)
}
function func_unknown_893939()
{
	ACCU = this["isPackaged"]
	if (this["isPackaged"])
	{
		r3 = "app-update.yml"
		ACCU = Scope[1][1715][<invalid-map:6e696f6a](process["resourcesPath"], r3)
	}
	else
	{
		r3 = this["app"]
		r2 = r3["getAppPath"]
		r2 = r2()
		r3 = "dev-app-update.yml"
		ACCU = Scope[1][1715][<invalid-map:6e696f6a](r2, r3)
	}
	return ACCU
}
function func_unknown_893881()
{
	r0 = this["app"]
	r0 = r0["isPackaged"]
	return r0 === true
}
function func_unknown_893838()
{
	r1 = this["app"]
	r0 = r1["getName"]
	return r0()
}
function func_unknown_893798()
{
	r1 = this["app"]
	r0 = r1["getVersion"]
	return r0()
}
function func_unknown_893756()
{
	r1 = this["app"]
	r0 = r1["whenReady"]
	return r0()
}
function func_unknown_893725(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = Scope[1][15]["app"]
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	this["app"] = r0
	return undefined
}
function func_unknown_892677()
{
	r2 = this["cacheDirForPendingUpdate"]
	r3 = "update-info.json"
	return Scope[1][1710][<invalid-map:6e696f6a](r2, r3)
}
function func_unknown_891476(a0, a1)
{
	r6 = <closure>
	r7 = this
	r0 = ACCU
	r6 = <context>
	try
	{
		r7 = this["getUpdateInfoFile"]
		r1 = r7()
		r8 = Scope[1][1709]["pathExists"](r1)
		r7 = r0
		r7 = await r8
		r8 = _GeneratorGetResumeMode(r0)
		if (!r8 === 0)
		{
			throw r7
		}
		if (!r7)
		{
			r7 = r0
			return null
		}
		ACCU = undefined
		r2 = undefined
		r7 = <context>
		try
		{
			r9 = Scope[1][1709]["readJson"](r1)
			r8 = r0
			r8 = await r9
			r9 = _GeneratorGetResumeMode(r0)
			ACCU = r9 === 0
			if (!r9 === 0)
			{
				throw r8
				r2 = r8
				ACCU = r2
			}
		}
		catch
		{
			r8 = ACCU
			r7 = Scope[1]
			ACCU = null
			r8 = Scope[1]
			r5 = "No cached update info available"
			r9 = Scope[104][2]["code"]
			if (!(Scope[104][2]["code"] === "ENOENT"))
			{
				r9 = this["cleanCacheDirForPendingUpdate"]
				r10 = r9()
				r9 = r0
				r9 = await r10
				r10 = _GeneratorGetResumeMode(r0)
				if (!r10 === 0)
				{
					throw r9
				}
				r10 = " (error on read:"
				r10 = (r10 + String(Scope[104][2]["message"]))
				r9 = r5
				r5 = (r5 + (r10 + ")"))
			}
			r9 = a1[<invalid-map:6f666e69]
			ACCU = r9(r5)
			r9 = r0
			return null
		}
		ACCU = r2 == null
		if (r2 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r2["fileName"]
		}
		if (ACCU == null)
		{
			r7 = a1[<invalid-map:6e726177]
			r9 = "Cached update info is corrupted: no fileName, directory for cached update will be cleaned"
			ACCU = r7(r9)
			r7 = this["cleanCacheDirForPendingUpdate"]
			r8 = r7()
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r7 = r0
			return null
		}
		r7 = a0[<invalid-map:6f666e69]
		r7 = r7["sha512"]
		if (!r7 === r2["sha512"])
		{
			r7 = a1[<invalid-map:6f666e69]
			r9 = "Cached update sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached:"
			r9 = (r9 + String(r2["sha512"]))
			r9 = (r9 + ", expected:")
			r10 = a0[<invalid-map:6f666e69]
			r9 = (r9 + String(r10["sha512"]))
			r9 = (r9 + ". Directory for cached update will be cleaned")
			ACCU = r7(r9)
			r7 = this["cleanCacheDirForPendingUpdate"]
			r8 = r7()
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r7 = r0
			return null
		}
		r9 = this["cacheDirForPendingUpdate"]
		r10 = r2["fileName"]
		r3 = Scope[1][1710][<invalid-map:6e696f6a](r9, r10)
		r8 = Scope[1][1709]["pathExists"](r3)
		r7 = r0
		r7 = await r8
		r8 = _GeneratorGetResumeMode(r0)
		if (!r8 === 0)
		{
			throw r7
		}
		if (!r7)
		{
			r7 = a1[<invalid-map:6f666e69]
			r9 = "Cached update file doesn't exist"
			ACCU = r7(r9)
			r7 = r0
			return null
		}
		r8 = Scope[1][1711](r3)
		r7 = r0
		r7 = await r8
		r8 = _GeneratorGetResumeMode(r0)
		if (!r8 === 0)
		{
			throw r7
		}
		r4 = r7
		r7 = a0[<invalid-map:6f666e69]
		r7 = r7["sha512"]
		ACCU = r7 === r4
		if (!r7 === r4)
		{
			r7 = a1[<invalid-map:6e726177]
			r9 = "Sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached:"
			r9 = (r9 + String(r4))
			r9 = (r9 + ", expected:")
			r10 = a0[<invalid-map:6f666e69]
			r9 = (r9 + String(r10["sha512"]))
			ACCU = r7(r9)
			r7 = this["cleanCacheDirForPendingUpdate"]
			r8 = r7()
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			ACCU = null
		}
		else
		{
			this["_downloadedFileInfo"] = r2
			ACCU = r3
		}
		r8 = ACCU
		r7 = r0
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r0
	return r8
}
function func_unknown_891379()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		try
		{
			r4 = this["cacheDirForPendingUpdate"]
			r4 = Scope[1][1709]["emptyDir"](r4)
			r3 = r0
			r3 = await r4
			r4 = _GeneratorGetResumeMode(r0)
			if (!r4 === 0)
			{
				throw r3
				ACCU = r3
			}
		}
		catch
		{
			ACCU = null
			ACCU = <context>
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
function func_unknown_891218()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		this["_file"] = null
		this["_packageFile"] = null
		this["versionInfo"] = null
		this["fileInfo"] = null
		r2 = this["cleanCacheDirForPendingUpdate"]
		r3 = r2()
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
function func_unknown_890933(a0, a1, a2, a3, a4, a5)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		this["_file"] = a0
		this["_packageFile"] = a1
		this["versionInfo"] = a2
		this["fileInfo"] = a3
		{"fileName": <uninitialized_value, "sha512": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}["fileName"] = a4
		r4 = a3[<invalid-map:6f666e69]
		{"fileName": <uninitialized_value, "sha512": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}["sha512"] = r4["sha512"]
		r4 = a3[<invalid-map:6f666e69]
		r4 = r4["isAdminRightsRequired"]
		{"fileName": <uninitialized_value, "sha512": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}["isAdminRightsRequired"] = r4 === true
		this["_downloadedFileInfo"] = {"fileName": <uninitialized_value, "sha512": <uninitialized_value, "isAdminRightsRequired": <uninitialized_value}
		if (a5)
		{
			r3 = this["getUpdateInfoFile"]
			r3 = r3()
			r4 = this["_downloadedFileInfo"]
			r3 = Scope[1][1709]["outputJson"](r3, r4)
			r2 = r0
			r2 = await r3
			r3 = _GeneratorGetResumeMode(r0)
			if (!r3 === 0)
			{
				throw r2
			}
			ACCU = r2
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
function func_unknown_890601(a0, a1, a2, a3)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		if (!this["versionInfo"] == null)
		{
			r3 = this["file"]
			if (r3 === a0)
			{
				if (!this["fileInfo"] == null)
				{
					r4 = this["versionInfo"]
					if (Scope[1][1708](r4, a1))
					r4 = this["fileInfo"]
					r4 = r4[<invalid-map:6f666e69]
					r5 = a2[<invalid-map:6f666e69]
						&& (Scope[1][1708](r4, r5))
					r4 = Scope[1][1709]["pathExists"](a0)
					r3 = r0
					r3 = await r4
					r4 = _GeneratorGetResumeMode(r0)
					if (!r4 === 0)
					{
						throw r3
					}
					ACCU = r3
						&& (r3)
					{
						ACCU = a0
					}
					else
					{
						ACCU = null
					}
					r4 = ACCU
					r3 = r0
					return r4
				}
			}
		}
		r3 = this["getValidCachedUpdateFile"]
		r4 = r3(a2, a3)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r1 = r3
		ACCU = r1
		if (r1 == null)
		{
			ACCU = null
		}
		else
		{
			r3 = a3[<invalid-map:6f666e69]
			r5 = "Update has already been downloaded to"
			r5 = (r5 + String(a0))
			r5 = (r5 + ").")
			ACCU = r3(r5)
			this["_file"] = r1
			ACCU = r1
		}
		r4 = ACCU
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_890530()
{
	r2 = this["cacheDir"]
	r3 = "pending"
	return Scope[1][1710][<invalid-map:6e696f6a](r2, r3)
}
function func_unknown_890474()
{
	return this["_packageFile"]
}
function func_unknown_890438()
{
	return this["_file"]
}
function func_unknown_890395()
{
	return this["_downloadedFileInfo"]
}
function func_unknown_890243(a0)
{
	this["cacheDir"] = a0
	this["_file"] = null
	this["_packageFile"] = null
	this["versionInfo"] = null
	this["fileInfo"] = null
	this["_downloadedFileInfo"] = null
	return undefined
}
function func_unknown_879078(a0, a1)
{
	r58 = Scope[1]
	Scope[105][33] = func_unknown_880383
	Scope[105][34] = func_unknown_880513
	Scope[105][35] = func_unknown_880608
	Scope[105][36] = func_unknown_880712
	Scope[105][37] = func_unknown_880841
	Scope[105][38] = func_unknown_880878
	Scope[105][39] = func_unknown_880927
	Scope[105][40] = func_unknown_881085
	Scope[105][62] = func_unknown_881957
	Scope[105][63] = func_unknown_882620
	Scope[105][64] = func_unknown_883263
	Scope[105][65] = func_unknown_883828
	Scope[105][66] = func_unknown_884084
	Scope[105][67] = func_unknown_884697
	Scope[105][68] = func_unknown_885030
	Scope[105][69] = func_unknown_885115
	Scope[105][70] = func_unknown_885182
	Scope[105][71] = func_unknown_885306
	Scope[105][72] = func_unknown_885428
	Scope[105][73] = func_unknown_885945
	Scope[105][74] = func_unknown_886089
	Scope[105][75] = func_unknown_886222
	Scope[105][76] = func_unknown_886785
	Scope[105][77] = func_unknown_887388
	Scope[105][78] = func_unknown_888104
	Scope[105][79] = func_unknown_888140
	Scope[105][80] = func_unknown_888299
	Scope[105][83] = func_unknown_888870
	Scope[105][84] = func_unknown_888968
	Scope[105][85] = func_unknown_889091
	Scope[105][86] = func_unknown_889128
	Scope[105][87] = func_unknown_889228
	Scope[105][88] = func_unknown_889263
	Scope[105][89] = func_unknown_889356
	Scope[105][92] = func_unknown_889543
	Scope[105][94] = func_unknown_889649
	Scope[105][95] = func_unknown_889733
	Scope[105][96] = func_unknown_889799
	Scope[105][97] = func_unknown_889880
	Scope[105][99] = func_unknown_889950
	Scope[105][2] = 200
	Scope[105][3] = "__lodash_hash_undefined__"
	Scope[105][4] = 1
	Scope[105][5] = 2
	Scope[105][6] = 9007199254740991.0
	Scope[105][7] = "[object Arguments]"
	Scope[105][8] = "[object Array]"
	Scope[105][9] = "[object AsyncFunction]"
	Scope[105][10] = "[object Boolean]"
	Scope[105][11] = "[object Date]"
	Scope[105][12] = "[object Error]"
	Scope[105][13] = "[object Function]"
	Scope[105][14] = "[object GeneratorFunction]"
	Scope[105][15] = "[object Map]"
	Scope[105][16] = "[object Number]"
	Scope[105][17] = "[object Null]"
	Scope[105][18] = "[object Object]"
	Scope[105][19] = "[object Promise]"
	Scope[105][20] = "[object Proxy]"
	Scope[105][21] = "[object RegExp]"
	Scope[105][22] = "[object Set]"
	Scope[105][23] = "[object String]"
	Scope[105][24] = "[object Symbol]"
	Scope[105][25] = "[object Undefined]"
	Scope[105][26] = "[object WeakMap]"
	Scope[105][27] = "[object ArrayBuffer]"
	Scope[105][28] = "[object DataView]"
	r0 = "[object Float32Array]"
	r1 = "[object Float64Array]"
	r2 = "[object Int8Array]"
	r3 = "[object Int16Array]"
	r4 = "[object Int32Array]"
	r5 = "[object Uint8Array]"
	r6 = "[object Uint8ClampedArray]"
	r7 = "[object Uint16Array]"
	r8 = "[object Uint32Array]"
	r9 = /[\\^$.*+?()[\]{}|]/g
	Scope[105][29] = /^\[object .+?Constructor\]$/
	Scope[105][30] = /^(?:0|[1-9]\d*)$/
	Scope[105][31] = {}
	Scope[105][31][r8] = true
	Scope[105][31][r7] = true
	Scope[105][31][r6] = true
	Scope[105][31][r5] = true
	Scope[105][31][r4] = true
	Scope[105][31][r3] = true
	Scope[105][31][r2] = true
	Scope[105][31][r1] = true
	Scope[105][31][r0] = true
	Scope[105][31][Scope[105][26]] = false
	Scope[105][31][Scope[105][23]] = false
	Scope[105][31][Scope[105][22]] = false
	Scope[105][31][Scope[105][21]] = false
	Scope[105][31][Scope[105][18]] = false
	Scope[105][31][Scope[105][16]] = false
	Scope[105][31][Scope[105][15]] = false
	Scope[105][31][Scope[105][13]] = false
	Scope[105][31][Scope[105][12]] = false
	Scope[105][31][Scope[105][11]] = false
	Scope[105][31][Scope[105][28]] = false
	Scope[105][31][Scope[105][10]] = false
	Scope[105][31][Scope[105][27]] = false
	Scope[105][31][Scope[105][8]] = false
	Scope[105][31][Scope[105][7]] = false
	ACCU = typeof(Scope[1][68]) == "object"
	if (typeof(Scope[1][68]) == "object")
	{
		ACCU = Scope[1][68]
		if (Scope[1][68])
		{
			if (Scope[1][68]["Object"] === Object)
			{
				ACCU = Scope[1][68]
			}
		}
	}
	r10 = ACCU
	ACCU = typeof(<undefined) == "object"
	if (typeof(<undefined) == "object")
	{
		ACCU = <undefined
		if (<undefined)
		{
			if (<undefined["Object"] === Object)
			{
				ACCU = <undefined
			}
		}
	}
	r11 = ACCU
	ACCU = r10
	if (!r10)
	{
		ACCU = r11
		if (!r11)
		{
			r61 = "return this"
			r59 = Function(r61)
			ACCU = r59()
		}
	}
	r12 = ACCU
	ACCU = a1
	if (a1)
	{
		ACCU = !(a1[<undefined])
		if (!(a1[<undefined]))
		{
			ACCU = a1
		}
	}
	r13 = ACCU
	if (ACCU)
	{
		ACCU = a0
		if (a0)
		{
			if (!(a0[<undefined]))
			{
				ACCU = a0
			}
		}
	}
	r14 = ACCU
	if (ACCU)
	{
		r59 = r14[<invalid-map:6f707865]
		ACCU = r59 === r13
	}
	r15 = ACCU
	if (ACCU)
	{
		ACCU = r10["process"]
	}
	Scope[105][32] = ACCU
	ACCU = func_unknown_880293()
	r16 = func_unknown_880293()
	if (func_unknown_880293())
	{
		ACCU = r16["isTypedArray"]
	}
	r17 = ACCU
	Scope[105][41] = Object["prototype"]
	Scope[105][42] = r12["__core-js_shared__"]
	Scope[105][43] = Function["prototype"]["toString"]
	Scope[105][44] = Scope[105][41][<invalid-map:4f736168]
	Scope[105][45] = func_unknown_881305()
	Scope[105][46] = Scope[105][41]["toString"]
	r60 = "^"
	r63 = Scope[105][43][<invalid-map:6c6c6163](Scope[105][44])
	r62 = r63[<invalid-map:6c706572]
	r65 = "\\$&"
	r62 = r62(r9, r65)
	r61 = r62[<invalid-map:6c706572]
	r63 = /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g
	r64 = "$1.*?"
	r60 = (r60 + r61(r63, r64))
	r60 = (r60 + "$")
	Scope[105][47] = RegExp(r60)
	ACCU = r15
	if (r15)
	{
		ACCU = r12["Buffer"]
	}
	else
	{
		ACCU = undefined
	}
	r22 = ACCU
	r23 = r12["Symbol"]
	Scope[105][48] = r12["Uint8Array"]
	Scope[105][49] = Scope[105][41][<invalid-map:706f7270]
	Scope[105][50] = Array["prototype"][<invalid-map:696c7073]
	ACCU = r23
	if (r23)
	{
		ACCU = r23[<invalid-map:74536f74]
	}
	else
	{
		ACCU = undefined
	}
	Scope[105][51] = ACCU
	Scope[105][52] = Object[<invalid-map:4f746567]
	ACCU = r22
	if (r22)
	{
		ACCU = r22["isBuffer"]
	}
	else
	{
		ACCU = undefined
	}
	r24 = ACCU
	Scope[105][53] = func_unknown_881027(Object["keys"], Object)
	r61 = <invalid-map:61746144
	r25 = func_unknown_888239(r12, r61)
	r61 = "Map"
	Scope[105][54] = func_unknown_888239(r12, r61)
	r61 = "Promise"
	r26 = func_unknown_888239(r12, r61)
	r61 = "Set"
	r27 = func_unknown_888239(r12, r61)
	r61 = "WeakMap"
	r28 = func_unknown_888239(r12, r61)
	r61 = <invalid-map:61657263
	Scope[105][55] = func_unknown_888239(Object, r61)
	Scope[105][56] = Scope[105][88](r25)
	Scope[105][57] = Scope[105][88](Scope[105][54])
	Scope[105][58] = Scope[105][88](r26)
	Scope[105][59] = Scope[105][88](r27)
	Scope[105][60] = Scope[105][88](r28)
	ACCU = r23
	if (r23)
	{
		ACCU = r23["prototype"]
	}
	else
	{
		ACCU = undefined
	}
	r29 = ACCU
	if (ACCU)
	{
		ACCU = r29["valueOf"]
	}
	else
	{
		ACCU = undefined
	}
	Scope[105][61] = ACCU
	Scope[105][62]["prototype"][<invalid-map:61656c63] = func_unknown_882071
	Scope[105][62]["prototype"][<invalid-map:656c6564] = func_unknown_882124
	Scope[105][62]["prototype"]["get"] = func_unknown_882214
	Scope[105][62]["prototype"]["has"] = func_unknown_882331
	Scope[105][62]["prototype"]["set"] = func_unknown_882408
	Scope[105][63]["prototype"][<invalid-map:61656c63] = func_unknown_882734
	Scope[105][63]["prototype"][<invalid-map:656c6564] = func_unknown_882777
	Scope[105][63]["prototype"]["get"] = func_unknown_882918
	Scope[105][63]["prototype"]["has"] = func_unknown_882997
	Scope[105][63]["prototype"]["set"] = func_unknown_883044
	Scope[105][64]["prototype"][<invalid-map:61656c63] = func_unknown_883377
	Scope[105][64]["prototype"][<invalid-map:656c6564] = func_unknown_883461
	Scope[105][64]["prototype"]["get"] = func_unknown_883535
	Scope[105][64]["prototype"]["has"] = func_unknown_883578
	Scope[105][64]["prototype"]["set"] = func_unknown_883621
	Scope[105][65]["prototype"][<invalid-map:68737570] = func_unknown_883929
	Scope[105][65]["prototype"]["add"] = func_unknown_883929
	Scope[105][65]["prototype"]["has"] = func_unknown_883981
	Scope[105][66]["prototype"][<invalid-map:61656c63] = func_unknown_884150
	Scope[105][66]["prototype"][<invalid-map:656c6564] = func_unknown_884197
	Scope[105][66]["prototype"]["get"] = func_unknown_884279
	Scope[105][66]["prototype"]["has"] = func_unknown_884324
	Scope[105][66]["prototype"]["set"] = func_unknown_884369
	ACCU = Scope[105][52]
	if (Scope[105][52])
	{
		ACCU = func_unknown_888451
	}
	else
	{
		ACCU = func_unknown_889994
	}
	Scope[105][81] = ACCU
	Scope[105][82] = Scope[105][70]
	ACCU = r25
	if (r25)
	{
		ACCU = ArrayBuffer
		r61 = new ArrayBuffer(1)
		ACCU = r25
		r60 = new r25(r61)
		r59 = Scope[105][82](r60)
		ACCU = !(r59 == Scope[105][28])
	}
	if (!ACCU)
	{
		ACCU = Scope[105][54]
		if (Scope[105][54])
		{
			r60 = new Scope[105][54](r0)
			r59 = Scope[105][82](r60)
			ACCU = !(r59 == Scope[105][15])
		}
		if (!ACCU)
		{
			ACCU = r26
			if (r26)
			{
				r60 = r26["resolve"]
				r60 = r60()
				r59 = Scope[105][82](r60)
				ACCU = !(r59 == Scope[105][19])
			}
			if (!ACCU)
			{
				ACCU = r27
				if (r27)
				{
					ACCU = r27
					r60 = new r27(r0)
					r59 = Scope[105][82](r60)
					ACCU = !(r59 == Scope[105][22])
				}
				if (!ACCU)
				{
					if (r28)
					{
						ACCU = r28
						r60 = new r28(r0)
						r59 = Scope[105][82](r60)
						ACCU = !(r59 == Scope[105][26])
					}
				}
			}
		}
	}
	if (ACCU)
	{
		Scope[105][82] = func_unknown_888680
	}
	r60 = func_unknown_889415()
	ACCU = func_unknown_885265(r60)
	if (func_unknown_885265(r60))
	{
		ACCU = func_unknown_885265
	}
	else
	{
		ACCU = func_unknown_889450
	}
	Scope[105][90] = ACCU
	Scope[105][91] = Array[<invalid-map:72417369]
	ACCU = r24
	if (!r24)
	{
		ACCU = func_unknown_890017
	}
	Scope[105][93] = ACCU
	ACCU = r17
	if (r17)
	{
		ACCU = func_unknown_880790(r17)
	}
	else
	{
		ACCU = func_unknown_886031
	}
	Scope[105][98] = ACCU
	a0[<invalid-map:6f707865] = func_unknown_889613
	return undefined
}
function func_unknown_889450(a0)
{
	ACCU = Scope[105][97](a0)
	if (Scope[105][97](a0))
	{
		r3 = "callee"
		ACCU = Scope[105][44][<invalid-map:6c6c6163](a0, r3)
		if (Scope[105][44][<invalid-map:6c6c6163](a0, r3))
		{
			r3 = "callee"
			ACCU = !(Scope[105][49][<invalid-map:6c6c6163](a0, r3))
		}
	}
	return ACCU
}
function func_unknown_889415()
{
	r0 = unmapped(a0)
	return unmapped(a0)
}
function func_unknown_888680(a0)
{
	r0 = Scope[105][70](a0)
	ACCU = r0 == Scope[105][18]
	if (r0 == Scope[105][18])
	{
		ACCU = a0["constructor"]
	}
	else
	{
		ACCU = undefined
	}
	r1 = ACCU
	if (ACCU)
	{
		ACCU = Scope[105][88](r1)
	}
	else
	{
		ACCU = ""
	}
	r2 = ACCU
	if (ACCU)
	{
		r3 = r2
		switch ()
		case r2 === Scope[105][56]:
		{
			return Scope[105][28]
		}
		case r3 === Scope[105][57]:
		{
			return Scope[105][15]
		}
		case r3 === Scope[105][58]:
		{
			return Scope[105][19]
		}
		case r3 === Scope[105][59]:
		{
			return Scope[105][22]
		}
		case r3 === Scope[105][60]:
		{
			return Scope[105][26]
		}
	}
	default:
	{}
	return r0
}
function func_unknown_888451(a0)
{
	r0 = Scope[105]
	Scope[106][2] = a0
	ACCU = Scope[106][2] == null
	if (Scope[106][2] == null)
	{
		ACCU = []
	}
	else
	{
		Scope[106][2] = Object(Scope[106][2])
		r2 = Scope[105][52](Scope[106][2])
		ACCU = Scope[105][33](r2, func_unknown_888507)
	}
	return ACCU
}
function func_unknown_888507(a0)
{
	return Scope[105][49][<invalid-map:6c6c6163](Scope[106][2], a0)
}
function func_unknown_881305()
{
	r2 = /[^.]+$/
	r1 = r2["exec"]
	ACCU = Scope[105][42]
	if (Scope[105][42])
	{
		ACCU = Scope[105][42]["keys"]
		if (Scope[105][42]["keys"])
		{
			ACCU = Scope[105][42]["keys"]["IE_PROTO"]
		}
	}
	if (!ACCU)
	{
		ACCU = ""
	}
	r3 = ACCU
	ACCU = r1(r3)
	r0 = r1(r3)
	if (r1(r3))
	{
		r1 = "Symbol(src)_1."
		ACCU = (r1 + r0)
	}
	else
	{
		ACCU = ""
	}
	return ACCU
}
