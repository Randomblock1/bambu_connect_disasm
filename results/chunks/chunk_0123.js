function func_unknown_936309(a0)
{
	return undefined
}
function func_unknown_936299(a0)
{
	return undefined
}
function func_unknown_936290(a0)
{
	return undefined
}
function func_unknown_936278()
{
	return undefined
}
function func_unknown_934969(a0, a1, a2, a3, a4)
{
	r4 = Scope[854]
	Scope[855][2] = this
	ACCU = a1
	Scope[855][3] = a1
	r5 = <closure>
	r6 = this
	r0 = a1
	r5 = <context>
	try
	{
		r6 = <context>
		try
		{
			r7 = Scope[855]
			Scope[856][2] = null
			if (!Scope[855][2]["_testOnlyOptions"] == null)
			{
				if (!Scope[855][2]["_testOnlyOptions"]["isUseDifferentialDownload"])
				{
					r8 = r0
					return true
				}
			}
			r9 = a0["url"]
			r1 = Scope[853][17]["blockmapFiles"](r9, Scope[855][2]["app"]["version"], Scope[855][3]["updateInfoAndProvider"][<invalid-map:6f666e69]["version"])
			r10 = "Download block maps (old: \""
			r10 = (r10 + String(r1[0]))
			r10 = (r10 + "\", new:")
			r10 = (r10 + String(r1[1]))
			r10 = (r10 + ")")
			ACCU = Scope[855][2]["_logger"][<invalid-map:6f666e69](r10)
			Scope[856][2] = func_unknown_935244
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["newUrl"] = a0["url"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["oldFile"] = Scope[853][8][<invalid-map:6e696f6a](Scope[855][2]["downloadedUpdateHelper"]["cacheDir"], a4)
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["logger"] = Scope[855][2]["_logger"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["newFile"] = a2
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["isUseMultipleRangeRequest"] = a3["isUseMultipleRangeRequest"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["requestHeaders"] = Scope[855][3]["requestHeaders"]
			{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["cancellationToken"] = Scope[855][3]["cancellationToken"]
			r8 = Scope[855][2]["listenerCount"](Scope[853][14]["DOWNLOAD_PROGRESS"])
			if (r8 > 0)
			{
				{"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value}["onProgress"] = func_unknown_935859
				ACCU = func_unknown_935859
			}
			r10 = r1[<invalid-map:70616d]
			r10 = r10(func_unknown_935928)
			r9 = Promise[<invalid-map:6c6c61](r10)
			r8 = r0
			r8 = await r9
			r9 = _GeneratorGetResumeMode(r0)
			if (!r9 === 0)
			{
				throw r8
			}
			r3 = r8
			r10 = a0[<invalid-map:6f666e69]
			ACCU = Scope[853][18]["GenericDifferentialDownloader"]
			r9 = new Scope[853][18]["GenericDifferentialDownloader"](r10, Scope[855][2]["httpExecutor"], {"newUrl": <uninitialized_value, "oldFile": <uninitialized_value, "logger": <uninitialized_value, "newFile": <uninitialized_value, "isUseMultipleRangeRequest": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value})
			r8 = r9["download"]
			r10 = r3[0]
			r11 = r3[1]
			r9 = r8(r10, r11)
			r8 = r0
			r8 = await r9
			r9 = _GeneratorGetResumeMode(r0)
			if (!r9 === 0)
			{
				throw r8
			}
			r8 = r0
			ACCU = false
			return false
		}
		catch {}
		r8 = ACCU
		ACCU = null
		r8 = Scope[855]
		r11 = "Cannot download differentially, fallback to full download:"
		ACCU = Scope[857][2]["stack"]
		if (!Scope[857][2]["stack"])
		{
			ACCU = Scope[857][2]
		}
		r11 = (r11 + String(ACCU))
		ACCU = Scope[855][2]["_logger"]["error"](r11)
		if (!Scope[855][2]["_testOnlyOptions"] == null)
		{
			throw Scope[857][2]
		}
		r9 = r0
		ACCU = true
		return true
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_935928(a0)
{
	return Scope[856][2](a0)
}
function func_unknown_935859(a0)
{
	return Scope[855][2]["emit"](Scope[853][14]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_935244(a0)
{
	r2 = <closure>
	r3 = this
	r1 = ACCU
	r2 = <context>
	try
	{
		{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value}["headers"] = Scope[855][3]["requestHeaders"]
		{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value}["cancellationToken"] = Scope[855][3]["cancellationToken"]
		r4 = Scope[855][2]["httpExecutor"]["downloadToBuffer"](a0, {"headers": <uninitialized_value, "cancellationToken": <uninitialized_value})
		r3 = r1
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r1)
		if (!r4 === 0)
		{
			throw r3
		}
		r0 = r3
		if (r0 == null)
		r3 = r0["length"]
		ACCU = r3 === 0
			|| (r3 === 0)
		{
			r4 = "Blockmap \""
			r4 = (r4 + String(a0[<invalid-map:66657268]))
			r4 = (r4 + "\" is empty")
			ACCU = Error
			ACCU = new Error(r4)
			throw new Error(r4)
		}
		r3 = <context>
		try
		{
			r7 = Scope[853][16]["gunzipSync"](r0)
			r6 = r7["toString"]
			r6 = r6()
			r5 = <invalid-map:4e4f534a[<invalid-map:73726170](r6)
			r4 = r1
			ACCU = r5
			return r5
		}
		catch {}
		r4 = ACCU
		ACCU = null
		r4 = Scope[856]
		r6 = "Cannot parse blockmap \""
		r6 = (r6 + String(a0[<invalid-map:66657268]))
		r6 = (r6 + "\", error:")
		r6 = (r6 + String(Scope[858][2]))
		ACCU = Error
		throw new Error(r6)
	}
	catch {}
	r4 = ACCU
	r3 = r1
	return r4
}
function func_unknown_933578(a0)
{
	r10 = Scope[854]
	Scope[859][2] = this
	Scope[859][3] = a0
	r11 = <closure>
	r12 = this
	r0 = a0
	Scope[859][4] = null
	Scope[859][5] = null
	Scope[859][6] = null
	Scope[859][7] = null
	Scope[859][8] = null
	Scope[859][9] = null
	ACCU = null
	Scope[859][10] = null
	r11 = <context>
	try
	{
		Scope[859][4] = Scope[859][3]["fileInfo"]
		{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["headers"] = Scope[859][3]["downloadUpdateOptions"]["requestHeaders"]
		{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["cancellationToken"] = Scope[859][3]["downloadUpdateOptions"]["cancellationToken"]
		{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["sha2"] = Scope[859][4][<invalid-map:6f666e69]["sha2"]
		{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["sha512"] = Scope[859][4][<invalid-map:6f666e69]["sha512"]
		r12 = Scope[859][2]["listenerCount"](Scope[853][14]["DOWNLOAD_PROGRESS"])
		if (r12 > 0)
		{
			{"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}["onProgress"] = func_unknown_933807
			ACCU = func_unknown_933807
		}
		Scope[859][5] = Scope[859][3]["downloadUpdateOptions"]["updateInfoAndProvider"][<invalid-map:6f666e69]
		r13 = Scope[859][2]["getOrCreateDownloadHelper"]()
		r12 = r0
		r12 = await r13
		r13 = _GeneratorGetResumeMode(r0)
		if (!r13 === 0)
		{
			throw r12
		}
		Scope[859][6] = r12
		r13 = Scope[853][5]["mkdir"](Scope[859][6]["cacheDirForPendingUpdate"], {"recursive": <true})
		r12 = r0
		r12 = await r13
		r13 = _GeneratorGetResumeMode(r0)
		if (!r13 === 0)
		{
			throw r12
		}
		Scope[859][7] = func_unknown_933941()
		Scope[859][8] = Scope[853][8][<invalid-map:6e696f6a](Scope[859][6]["cacheDirForPendingUpdate"], Scope[859][7])
		ACCU = Scope[859][4]["packageInfo"] == null
		if (Scope[859][4]["packageInfo"] == null)
		{
			ACCU = null
		}
		else
		{
			r15 = "package-"
			r15 = (r15 + String(Scope[859][5]["version"]))
			ACCU = Scope[853][8]["extname"](Scope[859][4]["packageInfo"]["path"])
			if (!Scope[853][8]["extname"](Scope[859][4]["packageInfo"]["path"]))
			{
				ACCU = ".7z"
			}
			r15 = (r15 + String(ACCU))
			ACCU = Scope[853][8][<invalid-map:6e696f6a](Scope[859][6]["cacheDirForPendingUpdate"], r15)
		}
		Scope[859][9] = ACCU
		r13 = Scope[859][6]["validateDownloadedPath"](Scope[859][8], Scope[859][5], Scope[859][4], Scope[859][2]["_logger"])
		r12 = r0
		r12 = await r13
		r13 = _GeneratorGetResumeMode(r0)
		if (!r13 === 0)
		{
			throw r12
		}
		r8 = r12
		if (!r8 == null)
		{
			Scope[859][8] = r8
			r13 = func_unknown_934287(false)
			r12 = r0
			r12 = await r13
			r13 = _GeneratorGetResumeMode(r0)
			if (!r13 === 0)
			{
				throw r12
			}
			r13 = r12
			r12 = r0
			return r13
		}
		r13 = "temp-"
		r13 = (r13 + String(Scope[859][7]))
		r14 = Scope[859][6]["cacheDirForPendingUpdate"]
		r13 = Scope[853][10]["createTempUpdateFile"](r13, Scope[859][6]["cacheDirForPendingUpdate"], Scope[859][2]["_logger"])
		r12 = r0
		r12 = await r13
		r13 = _GeneratorGetResumeMode(r0)
		if (!r13 === 0)
		{
			throw r12
		}
		ACCU = r12
		Scope[859][10] = r12
		r12 = <context>
		try
		{
			r14 = Scope[859][3]["task"](Scope[859][10], {"headers": <uninitialized_value, "cancellationToken": <uninitialized_value, "sha2": <uninitialized_value, "sha512": <uninitialized_value}, Scope[859][9], func_unknown_934492)
			r13 = r0
			r13 = await r14
			r14 = _GeneratorGetResumeMode(r0)
			ACCU = r14 === 0
			if (!r14 === 0)
			{
				throw r13
				r14 = Scope[853][2]["retry"](func_unknown_934662, 60, 500, 0, 0, func_unknown_934695)
				r13 = r0
				r13 = await r14
				r14 = _GeneratorGetResumeMode(r0)
				if (!r14 === 0)
				{
					throw r13
					ACCU = r13
				}
			}
		}
		catch
		{
			r13 = ACCU
			ACCU = null
			r13 = Scope[859]
			r15 = func_unknown_934492()
			r14 = r0
			r14 = await r15
			r15 = _GeneratorGetResumeMode(r0)
			if (!r15 === 0)
			{
				throw r14
			}
			if (Scope[860][2] instanceof Scope[853][2]["CancellationError"])
			{
				r16 = "cancelled"
				ACCU = Scope[859][2]["_logger"][<invalid-map:6f666e69](r16)
				r16 = "update-cancelled"
				ACCU = Scope[859][2]["emit"](r16, Scope[859][5])
			}
			throw Scope[860][2]
		}
		r14 = "New version"
		r14 = (r14 + String(Scope[859][5]["version"]))
		r14 = (r14 + " has been downloaded to")
		r14 = (r14 + String(Scope[859][8]))
		ACCU = Scope[859][2]["_logger"][<invalid-map:6f666e69](r14)
		r13 = func_unknown_934287(true)
		r12 = r0
		r12 = await r13
		r13 = _GeneratorGetResumeMode(r0)
		if (!r13 === 0)
		{
			throw r12
		}
		r13 = r12
		r12 = r0
		ACCU = r13
		return r13
	}
	catch {}
	r13 = ACCU
	r12 = r0
	return r13
}
function func_unknown_934695(a0)
{
	ACCU = a0 instanceof Error
	if (a0 instanceof Error)
	{
		r1 = /^EBUSY:/
		r0 = r1[<invalid-map:74736574]
		r2 = a0["message"]
		ACCU = r0(r2)
	}
	return ACCU
}
function func_unknown_934662()
{
	return Scope[853][5]["rename"](Scope[859][10], Scope[859][8])
}
function func_unknown_934492()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[859][6][<invalid-map:61656c63]()
		r2 = r3[<invalid-map:63746163]
		r3 = r2(func_unknown_934524)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r3 = Scope[853][5]["unlink"](Scope[859][8])
		r2 = r3[<invalid-map:63746163]
		r3 = r2(func_unknown_934559)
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
function func_unknown_934559()
{
	return undefined
}
function func_unknown_934524()
{
	return undefined
}
function func_unknown_934287(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r9 = a0
		r3 = Scope[859][6]["setDownloadedFile"](Scope[859][8], Scope[859][9], Scope[859][5], Scope[859][4], Scope[859][7], r9)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		r4 = { ...Scope[859][5] }
		r4["downloadedFile"] = Scope[859][8]
		r3 = Scope[859][3]["done"](r4)
		r2 = r0
		r2 = await r3
		r3 = _GeneratorGetResumeMode(r0)
		if (!r3 === 0)
		{
			throw r2
		}
		ACCU = Scope[859][9] == null
		if (Scope[859][9] == null)
		{
			[0][0] = Scope[859][8]
			ACCU = [0]
		}
		else
		{
			[0, 0][0] = Scope[859][8]
			[0, 0][1] = Scope[859][9]
			ACCU = [0, 0]
		}
		r3 = ACCU
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_933807(a0)
{
	return Scope[859][2]["emit"](Scope[853][14]["DOWNLOAD_PROGRESS"], a0)
}
function func_unknown_933941()
{
	r0 = <invalid-map:6f636564(Scope[859][3]["fileInfo"]["url"]["pathname"])
	r1 = r0[<invalid-map:73646e65]
	r3 = "."
	r3 = (r3 + String(Scope[859][3]["fileExtension"]))
	ACCU = r1(r3)
	if (r1(r3))
	{
		ACCU = Scope[853][8]["basename"](r0)
	}
	else
	{
		ACCU = Scope[859][3]["fileInfo"][<invalid-map:6f666e69]["url"]
	}
	return ACCU
}
function func_unknown_933124()
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = this["downloadedUpdateHelper"]
		if (this["downloadedUpdateHelper"] == null)
		{
			r6 = this["configOnDisk"]
			r7 = r6["value"]
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
			r2 = r6["updaterCacheDirName"]
			r3 = this["_logger"]
			if (r2 == null)
			{
				r6 = r3["error"]
				r8 = "updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?"
				ACCU = r6(r8)
			}
			r8 = this["app"]
			r8 = r8["baseCachePath"]
			ACCU = r2
			if (!r2)
			{
				r9 = this["app"]
				ACCU = r9["name"]
			}
			r9 = ACCU
			r4 = Scope[853][8][<invalid-map:6e696f6a](r8, r9)
			if (!(r3[<invalid-map:75626564] == null))
			{
				r6 = r3[<invalid-map:75626564]
				r8 = "updater cache dir:"
				r8 = (r8 + String(r4))
				ACCU = r6(r8)
			}
			ACCU = Scope[853][10]["DownloadedUpdateHelper"]
			r1 = new Scope[853][10]["DownloadedUpdateHelper"](r4)
			this["downloadedUpdateHelper"] = r1
		}
		r6 = r0
		r7 = r1
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_932925()
{
	r0 = this["requestHeaders"]
	if (this["requestHeaders"] == null)
	{
		return true
	}
	r7 = Object["keys"](r0)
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
			r12 = r3[<invalid-map:6f4c6f74]
			r4 = r12()
			if (!r4 === "authorization")
			{
				if (!r4 === "private-token") continue
				r9 = false
				r8 = 1
				break
			}
			ACCU = -1
			r9 = -1
			r8 = -1
		}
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
	switch (r8)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r10
		throw r9
	}
	case (1):
	{
		return r9
	}
	return true
}
function func_unknown_932370()
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r6 = Scope[853][8]
		r7 = this["app"]
		r7 = r7["userDataPath"]
		r8 = ".updaterId"
		ACCU = Scope[853][8][<invalid-map:6e696f6a](r7, r8)
		r1 = Scope[853][8][<invalid-map:6e696f6a](r7, r8)
		r5 = <context>
		try
		{
			r8 = "utf-8"
			r7 = Scope[853][5]["readFile"](r1, r8)
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			ACCU = r7 === 0
			if (!r7 === 0)
			{
				throw r6
				r3 = r6
				if (Scope[853][2]["UUID"]["check"](r3))
				{
					r6 = r0
					r7 = r3
					return r7
					r7 = this["_logger"]
					r6 = r7[<invalid-map:6e726177]
					r8 = "Staging user id file exists, but content was invalid:"
					r8 = (r8 + String(r3))
					ACCU = r6(r8)
				}
			}
		}
		catch
		{
			r6 = ACCU
			ACCU = null
			r6 = Scope[854]
			if (!(Scope[861][2]["code"] === "ENOENT"))
			{
				r8 = this["_logger"]
				r7 = r8[<invalid-map:6e726177]
				r9 = "Couldn't read staging user ID, creating a blank one:"
				r9 = (r9 + String(Scope[861][2]))
				ACCU = r7(r9)
			}
			ACCU = Scope[854]
		}
		r7 = Scope[853][3]["randomBytes"](4096)
		r2 = Scope[853][2]["UUID"]["v5"](r7, Scope[853][2]["UUID"]["OID"])
		r6 = this["_logger"]
		r5 = r6[<invalid-map:6f666e69]
		r7 = "Generated new staging user ID:"
		r7 = (r7 + String(r2))
		ACCU = r5(r7)
		r5 = <context>
		try
		{
			r7 = Scope[853][5]["outputFile"](r1, r2)
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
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
			r6 = Scope[854]
			r8 = this["_logger"]
			r7 = r8[<invalid-map:6e726177]
			r9 = "Couldn't write out staging user ID:"
			r9 = (r9 + String(Scope[862][2]))
			ACCU = r7(r9)
			ACCU = Scope[854]
		}
		r5 = r0
		r6 = r2
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_932184(a0)
{
	r0 = a0["fileExtraDownloadHeaders"]
	if (!a0["fileExtraDownloadHeaders"] == null)
	{
		r1 = this["requestHeaders"]
		ACCU = this["requestHeaders"] == null
		if (this["requestHeaders"] == null)
		{
			ACCU = r0
		}
		else
		{
			r2 = { ...r0 }
			r3 = r2
			r4 = r1
			ACCU = _CopyDataProperties(r3, r4)
			ACCU = r3
		}
		return ACCU
	}
	r2 = this["computeFinalHeaders"]
	return r2({"accept": "*/*"})
}
function func_unknown_931996()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		if (this["_appUpdateConfigPath"] == null)
		{
			r3 = this["app"]
			ACCU = r3["appUpdateConfigPath"]
			r3 = r3["appUpdateConfigPath"]
			this["_appUpdateConfigPath"] = ACCU
			ACCU = r3
		}
		r4 = this["_appUpdateConfigPath"]
		r5 = "utf-8"
		r4 = Scope[853][5]["readFile"](r4, r5)
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r3 = Scope[853][6][<invalid-map:64616f6c](r3)
		r2 = r0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
function func_unknown_931937(a0)
{
	r0 = this["emit"]
	ACCU = r0(Scope[853][14]["UPDATE_DOWNLOADED"], a0)
	return undefined
}
function func_unknown_931864(a0)
{
	r0 = this["emit"]
	r2 = "error"
	ACCU = a0["stack"]
	r1 = this
	r3 = a0
	if (!a0["stack"])
	{
		ACCU = a0
	}
	r5 = ACCU
	r4 = r5["toString"]
	r4 = r4()
	ACCU = r0(r2, r3, r4)
	return undefined
}
function func_unknown_930959(a0)
{
	r3 = Scope[854]
	Scope[863][2] = this
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = new Scope[853][2]["CancellationToken"](r0)
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r4 = Scope[863]
	Scope[864][2] = null
	if (Scope[863][2]["updateInfoAndProvider"] == null)
	{
		r6 = "Please check update first"
		ACCU = Error
		r2 = new Error(r6)
		ACCU = Scope[863][2]["dispatchError"](r2)
		return Promise["reject"](r2)
	}
	if (!Scope[863][2]["downloadPromise"] == null)
	{
		r7 = "Downloading update (already in progress)"
		ACCU = Scope[863][2]["_logger"][<invalid-map:6f666e69](r7)
		return Scope[863][2]["downloadPromise"]
	}
	r7 = "Downloading update from"
	r10 = Scope[853][2]["asArray"](Scope[863][2]["updateInfoAndProvider"][<invalid-map:6f666e69]["files"])
	r9 = r10[<invalid-map:70616d]
	r9 = r9(func_unknown_931325)
	r8 = r9[<invalid-map:6e696f6a]
	r10 = ","
	r7 = (r7 + String(r8(r10)))
	ACCU = Scope[863][2]["_logger"][<invalid-map:6f666e69](r7)
	Scope[864][2] = func_unknown_931357
	{"updateInfoAndProvider": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value, "disableWebInstaller": <uninitialized_value, "disableDifferentialDownload": <uninitialized_value}["updateInfoAndProvider"] = Scope[863][2]["updateInfoAndProvider"]
	{"updateInfoAndProvider": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value, "disableWebInstaller": <uninitialized_value, "disableDifferentialDownload": <uninitialized_value}["requestHeaders"] = Scope[863][2]["computeRequestHeaders"](Scope[863][2]["updateInfoAndProvider"]["provider"])
	{"updateInfoAndProvider": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value, "disableWebInstaller": <uninitialized_value, "disableDifferentialDownload": <uninitialized_value}["cancellationToken"] = r0
	{"updateInfoAndProvider": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value, "disableWebInstaller": <uninitialized_value, "disableDifferentialDownload": <uninitialized_value}["disableWebInstaller"] = Scope[863][2]["disableWebInstaller"]
	{"updateInfoAndProvider": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value, "disableWebInstaller": <uninitialized_value, "disableDifferentialDownload": <uninitialized_value}["disableDifferentialDownload"] = Scope[863][2]["disableDifferentialDownload"]
	r8 = Scope[863][2]["doDownloadUpdate"]({"updateInfoAndProvider": <uninitialized_value, "requestHeaders": <uninitialized_value, "cancellationToken": <uninitialized_value, "disableWebInstaller": <uninitialized_value, "disableDifferentialDownload": <uninitialized_value})
	r7 = r8[<invalid-map:63746163]
	r7 = r7(func_unknown_931772)
	r6 = r7[<invalid-map:616e6966]
	Scope[863][2]["downloadPromise"] = r6(func_unknown_931797)
	return Scope[863][2]["downloadPromise"]
}
function func_unknown_931797()
{
	Scope[863][2]["downloadPromise"] = null
	return undefined
}
function func_unknown_931772(a0)
{
	throw Scope[864][2](a0)
}
function func_unknown_931357(a0)
{
	ACCU = a0 instanceof Scope[853][2]["CancellationError"]
	if (!a0 instanceof Scope[853][2]["CancellationError"])
	{
		r0 = <context>
		try
		{
			ACCU = Scope[863][2]["dispatchError"](a0)
		}
		catch
		{
			r1 = ACCU
			ACCU = null
			r1 = Scope[864]
			r4 = "Cannot dispatch error event:"
			ACCU = Scope[865][2]["stack"]
			if (!Scope[865][2]["stack"])
			{
				ACCU = Scope[865][2]
			}
			r4 = (r4 + String(ACCU))
			ACCU = Scope[863][2]["_logger"][<invalid-map:6e726177](r4)
			ACCU = Scope[864]
		}
	}
	return a0
}
function func_unknown_931325(a0)
{
	return a0["url"]
}
function func_unknown_930803(a0)
{
	r1 = this["_logger"]
	r0 = r1[<invalid-map:6f666e69]
	r2 = "Found version"
	r2 = (r2 + String(a0["version"]))
	r2 = (r2 + " (url:")
	r6 = a0["files"]
	r5 = Scope[853][2]["asArray"](r6)
	r4 = r5[<invalid-map:70616d]
	r4 = r4(func_unknown_930888)
	r3 = r4[<invalid-map:6e696f6a]
	r5 = ","
	r2 = (r2 + String(r3(r5)))
	r2 = (r2 + ")")
	ACCU = r0(r2)
	r0 = this["emit"]
	r2 = "update-available"
	ACCU = r0(r2, a0)
	return undefined
}
function func_unknown_930888(a0)
{
	return a0["url"]
}
function func_unknown_930160()
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r5 = this["emit"]
		r7 = "checking-for-update"
		ACCU = r5(r7)
		r5 = this["getUpdateInfoAndProvider"]
		r6 = r5()
		r5 = r0
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		r1 = r5
		r2 = r5[<invalid-map:6f666e69]
		r5 = this["isUpdateAvailable"]
		r6 = r5(r2)
		r5 = r0
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		if (!r5)
		{
			r6 = this["_logger"]
			r5 = r6[<invalid-map:6f666e69]
			r7 = "Update for version"
			r9 = this["currentVersion"]
			r8 = r9["format"]
			r7 = (r7 + String(r8()))
			r7 = (r7 + " is not available (latest version:")
			r7 = (r7 + String(r2["version"]))
			r7 = (r7 + ", downgrade is")
			ACCU = this["allowDowngrade"]
			if (this["allowDowngrade"])
			{
				ACCU = "allowed"
			}
			else
			{
				ACCU = "disallowed"
			}
			r7 = (r7 + String(ACCU))
			r7 = (r7 + ").")
			ACCU = r5(r7)
			r5 = this["emit"]
			r7 = "update-not-available"
			ACCU = r5(r7, r2)
			{"isUpdateAvailable": <false, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value}["versionInfo"] = r2
			{"isUpdateAvailable": <false, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value}["updateInfo"] = r2
			r5 = r0
			return {"isUpdateAvailable": <false, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value}
		}
		this["updateInfoAndProvider"] = r1
		r5 = this["onUpdateAvailable"]
		ACCU = r5(r2)
		r3 = new Scope[853][2]["CancellationToken"](r0)
		{"isUpdateAvailable": <true, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value, "cancellationToken": <uninitialized_value, "downloadPromise": <uninitialized_value}["versionInfo"] = r2
		{"isUpdateAvailable": <true, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value, "cancellationToken": <uninitialized_value, "downloadPromise": <uninitialized_value}["updateInfo"] = r2
		{"isUpdateAvailable": <true, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value, "cancellationToken": <uninitialized_value, "downloadPromise": <uninitialized_value}["cancellationToken"] = r3
		ACCU = this["autoDownload"]
		if (this["autoDownload"])
		{
			r6 = this["downloadUpdate"]
			ACCU = r6(r3)
		}
		else
		{
			ACCU = null
		}
		{"isUpdateAvailable": <true, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value, "cancellationToken": <uninitialized_value, "downloadPromise": <uninitialized_value}["downloadPromise"] = ACCU
		r5 = r0
		return {"isUpdateAvailable": <true, "versionInfo": <uninitialized_value, "updateInfo": <uninitialized_value, "cancellationToken": <uninitialized_value, "downloadPromise": <uninitialized_value}
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_929985()
{
	ACCU = this["_testOnlyOptions"] == null
	if (this["_testOnlyOptions"] == null)
	{
		ACCU = process["platform"]
	}
	else
	{
		r1 = this["_testOnlyOptions"]
		ACCU = r1["platform"]
	}
	{"isUseMultipleRangeRequest": <true, "platform": <uninitialized_value, "executor": <uninitialized_value}["platform"] = ACCU
	{"isUseMultipleRangeRequest": <true, "platform": <uninitialized_value, "executor": <uninitialized_value}["executor"] = this["httpExecutor"]
	return {"isUseMultipleRangeRequest": <true, "platform": <uninitialized_value, "executor": <uninitialized_value}
}
function func_unknown_929588()
{
	r3 = Scope[854]
	ACCU = this
	Scope[866][2] = this
	r4 = <closure>
	r5 = this
	r0 = this
	r4 = <context>
	try
	{
		r6 = Scope[866][2]["app"]["whenReady"]()
		r5 = r0
		r5 = await r6
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		if (Scope[866][2]["clientPromise"] == null)
		{
			r6 = Scope[866][2]["configOnDisk"]["value"]["then"](func_unknown_929693)
			Scope[866][2]["clientPromise"] = Scope[866][2]["configOnDisk"]["value"]["then"](func_unknown_929693)
			ACCU = r6
		}
		r5 = r0
		r5 = await Scope[866][2]["clientPromise"]
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		r1 = r5
		r5 = r0
		r5 = await Scope[866][2]["stagingUserIdPromise"]["value"]
		r6 = _GeneratorGetResumeMode(r0)
		if (!r6 === 0)
		{
			throw r5
		}
		r2 = r5
		r5 = r1["setRequestHeaders"]
		{"x-user-staging-id": <uninitialized_value}["x-user-staging-id"] = r2
		r7 = Scope[866][2]["computeFinalHeaders"]({"x-user-staging-id": <uninitialized_value})
		ACCU = r5(r7)
		r6 = r1["getLatestVersion"]
		r7 = r6()
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		{<invalid-map:6f666e69: <uninitialized_value, "provider": <uninitialized_value}[<invalid-map:6f666e69] = r6
		{<invalid-map:6f666e69: <uninitialized_value, "provider": <uninitialized_value}["provider"] = r1
		r5 = r0
		ACCU = {<invalid-map:6f666e69: <uninitialized_value, "provider": <uninitialized_value}
		return {<invalid-map:6f666e69: <uninitialized_value, "provider": <uninitialized_value}
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_929693(a0)
{
	r3 = Scope[866][2]["createProviderRuntimeOptions"]()
	r1 = a0
	return Scope[853][15]["createClient"](r1, Scope[866][2], r3)
}
function func_unknown_929200(a0)
{
	ACCU = a0 == null
	if (a0 == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a0["minimumSystemVersion"]
	}
	r0 = ACCU
	r1 = Scope[853][4]["release"]()
	ACCU = r0
	if (r0)
	{
		r2 = <context>
		try
		{
			ACCU = Scope[853][9]["lt"](r1, r0)
			if (Scope[853][9]["lt"](r1, r0))
			{
				r4 = this["_logger"]
				r3 = r4[<invalid-map:6f666e69]
				r5 = "Current OS version"
				r5 = (r5 + String(r1))
				r5 = (r5 + " is less than the minimum OS version required")
				r5 = (r5 + String(r0))
				r5 = (r5 + " for version")
				r5 = (r5 + String(r1))
				ACCU = r3(r5)
				return false
			}
		}
		catch
		{
			r3 = ACCU
			ACCU = null
			r3 = Scope[854]
			r5 = this["_logger"]
			r4 = r5[<invalid-map:6e726177]
			r6 = "Failed to compare current OS version("
			r6 = (r6 + String(r1))
			r6 = (r6 + ") with minimum OS version(")
			r6 = (r6 + String(r0))
			r6 = (r6 + "):")
			ACCU = Scope[867][2]["message"]
			if (!Scope[867][2]["message"])
			{
				ACCU = Scope[867][2]
			}
			r8 = ACCU
			r7 = r8["toString"]
			r6 = (r6 + String(r7()))
			ACCU = r4(r6)
			ACCU = Scope[854]
		}
	}
	return true
}
function func_unknown_928739(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r7 = a0["version"]
		r1 = Scope[853][9][<invalid-map:73726170](r7)
		if (Scope[853][9][<invalid-map:73726170](r7) == null)
		{
			r7 = "This file could not be downloaded, or the latest version (from update server) does not have a valid semver version: \""
			r7 = (r7 + String(a0["version"]))
			r7 = (r7 + "\"")
			r8 = "ERR_UPDATER_INVALID_VERSION"
			throw Scope[853][2]["newError"](r7, r8)
		}
		r2 = this["currentVersion"]
		if (Scope[853][9]["eq"](r1, r2))
		r8 = this["isUpdateSupported"]
		r8 = r8(a0)
		r7 = Promise["resolve"](r8)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
			|| (!r6)
		r6 = this["isStagingMatch"]
		r7 = r6(a0)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
			|| (!r6)
		{
			r6 = r0
			return false
		}
		r3 = Scope[853][9]["gt"](r1, r2)
		r4 = Scope[853][9]["lt"](r1, r2)
		ACCU = r3
		if (r3)
		{
			ACCU = true
		}
		else
		{
			ACCU = this["allowDowngrade"]
			if (this["allowDowngrade"])
			{
				ACCU = r4
			}
		}
		r7 = ACCU
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_928639(a0)
{
	if (!(this["requestHeaders"] == null))
	{
		r3 = this["requestHeaders"]
		ACCU = Object[<invalid-map:69737361](a0, r3)
	}
	return a0
}
function func_unknown_928278(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = a0["stagingPercentage"]
		r2 = a0["stagingPercentage"]
		if (a0["stagingPercentage"] == null)
		{
			r6 = r0
			return true
		}
		r2 = <invalid-map:73726170(r2, 10)
		if (<invalid-map:614e7369(r2))
		{
			r7 = this["_logger"]
			r6 = r7[<invalid-map:6e726177]
			r8 = "Staging percentage is NaN:"
			r8 = (r8 + String(r1))
			ACCU = r6(r8)
			r6 = r0
			return true
		}
		r2 = (r2 / 100)
		r6 = this["stagingUserIdPromise"]
		r7 = r6["value"]
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r3 = r6
		r7 = Scope[853][2]["UUID"][<invalid-map:73726170](r3)
		r6 = r7["readUInt32BE"]
		r6 = r6(12)
		r4 = (r6 / 4294967295.0)
		r7 = this["_logger"]
		r6 = r7[<invalid-map:6f666e69]
		r8 = "Staging percentage:"
		r8 = (r8 + String(r2))
		r8 = (r8 + ", percentage:")
		r8 = (r8 + String(r4))
		r8 = (r8 + ", user id:")
		r8 = (r8 + String(r3))
		ACCU = r6(r8)
		r7 = r4 < r2
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
