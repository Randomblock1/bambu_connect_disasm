function func_unknown_954189(a0)
{
	if (a0)
	{
		this["_verifyUpdateCodeSignature"] = a0
		ACCU = a0
	}
	return undefined
}
function func_unknown_954118()
{
	return this["_verifyUpdateCodeSignature"]
}
function func_unknown_953993(a0, a1)
{
	r2 = Scope[801]
	Scope[808][2] = this
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = a0
	r7 = a1
	r8 = r0
	r5 = r10
	if (!r9)
	{
		ACCU = r8
		r5 = new r5(r6, r7)
	}
	ACCU = Scope[808][2]
	Scope[808][2] = r5
	Scope[808][2]["_verifyUpdateCodeSignature"] = func_unknown_954042
	return Scope[808][2]
}
function func_unknown_954042(a0, a1)
{
	r1 = a0
	r2 = a1
	return Scope[801][8]["verifySignature"](r1, r2, Scope[808][2]["_logger"])
}
function func_unknown_953707()
{
	r0 = Scope[1][1825]["release"]()
	r1 = r0[<invalid-map:72617473]
	r3 = "6."
	ACCU = r1(r3)
	if (r1(r3))
	{
		r1 = r0[<invalid-map:72617473]
		r3 = "6.3"
		ACCU = !(r1(r3))
	}
	return ACCU
}
function func_unknown_953050(a0, a1, a2, a3)
{
	ACCU = Scope[1][1829]()
	if (Scope[1][1829]())
	{
		r0 = a0[<invalid-map:6e726177]
		r2 = "Cannot execute Get-AuthenticodeSignature:"
		ACCU = a1
		r1 = a0
		if (!a1)
		{
			ACCU = a2
		}
		r2 = (r2 + String(ACCU))
		r2 = (r2 + ". Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.")
		ACCU = r0(r2)
		ACCU = undefined
		return undefined
	}
	r0 = <context>
	try
	{
		r2 = "powershell.exe"
		ACCU = Scope[1][1824]["execFileSync"](r2, ["-NoProfile", "-NonInteractive", "-Command", "ConvertTo-Json test"], {"timeout": 10000})
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[1]
		r2 = a0[<invalid-map:6e726177]
		r4 = "Cannot execute ConvertTo-Json:"
		r4 = (r4 + String(Scope[809][2]["message"]))
		r4 = (r4 + ". Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.")
		ACCU = r2(r4)
		return undefined
	}
	if (!(a1 == null))
	{
		ACCU = a3(a1)
	}
	if (a2)
	{
		r2 = "Cannot execute Get-AuthenticodeSignature, stderr:"
		r2 = (r2 + String(a2))
		r2 = (r2 + ". Failing signature validation due to unknown stderr.")
		ACCU = Error
		r1 = new Error(r2)
		ACCU = a3(r1)
	}
	return undefined
}
function func_unknown_952804(a0)
{
	r0 = <invalid-map:4e4f534a[<invalid-map:73726170](a0)
	delete r0["PrivateKey"]
	delete r0["IsOSBinary"]
	delete r0["SignatureType"]
	r1 = r0["SignerCertificate"]
	if (!(r0["SignerCertificate"] == null))
	{
		delete r1["Archived"]
		delete r1["Extensions"]
		delete r1["Handle"]
		delete r1["HasPrivateKey"]
		delete r1["SubjectName"]
	}
	return r0
}
function func_unknown_951411(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[810][4] = a0
	Scope[810][3] = a1
	Scope[810][2] = a2
	ACCU = Promise
	return new Promise(func_unknown_951438)
}
function func_unknown_951438(a0, a1)
{
	r1 = Scope[810]
	Scope[811][3] = a0
	Scope[811][2] = a1
	r4 = /'/g
	r5 = "''"
	r0 = Scope[810][3][<invalid-map:6c706572](r4, r5)
	r4 = "Verifying signature"
	r4 = (r4 + String(r0))
	ACCU = Scope[810][2][<invalid-map:6f666e69](r4)
	r3 = "set \"PSModulePath=\" & chcp 65001 >NUL & powershell.exe"
	r6 = "\"Get-AuthenticodeSignature -LiteralPath '"
	r6 = (r6 + String(r0))
	["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", 0][5] = (r6 + "' | ConvertTo-Json -Compress\"")
	ACCU = Scope[1][1824]["execFile"](r3, ["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", 0], {"shell": <true, "timeout": 20000}, func_unknown_951752)
	return undefined
}
function func_unknown_951752(a0, a1, a2)
{
	r9 = <context>
	try
	{
		if (!a0 == null)
			|| (a2)
		{
			r12 = a0
			r13 = a2
			ACCU = Scope[1][1828](Scope[810][2], r12, r13, Scope[811][2])
			ACCU = Scope[811][3](null)
			return undefined
			r2 = Scope[1][1827](a1)
			r10 = r2["Status"]
			if (r10 === 0)
			{
				r10 = Scope[811]
				ACCU = null
				Scope[812][2] = null
				r11 = <context>
				try
				{
					r14 = r2["Path"]
					r7 = Scope[1][1826][<invalid-map:6d726f6e](r14)
					r8 = Scope[1][1826][<invalid-map:6d726f6e](Scope[810][3])
					r14 = "LiteralPath:"
					r14 = (r14 + String(r7))
					r14 = (r14 + ". Update Path:")
					r14 = (r14 + String(r8))
					ACCU = Scope[810][2][<invalid-map:6f666e69](r14)
					ACCU = r7 === r8
					if (!r7 === r8)
					{
						r15 = "LiteralPath of"
						r15 = (r15 + String(r7))
						r15 = (r15 + " is different than")
						r15 = (r15 + String(r8))
						ACCU = Error
						r14 = new Error(r15)
						r15 = a2
						ACCU = Scope[1][1828](Scope[810][2], r14, r15, Scope[811][2])
						ACCU = Scope[811][3](null)
						return undefined
					}
				}
				catch
				{
					r12 = ACCU
					ACCU = null
					r12 = Scope[812]
					r14 = Scope[810][2]
					r15 = "Unable to verify LiteralPath of update asset due to missing data.Path. Skipping this step of validation. Message:"
					if (!Scope[813][2]["message"] == null)
						&& (!Scope[813][2]["message"] == undefined)
					{
						ACCU = Scope[813][2]["message"]
					}
					else
					{
						r15 = (r15 + String(Scope[813][2]["stack"]))
						ACCU = Scope[810][2][<invalid-map:6e726177](r15)
						ACCU = Scope[812]
					}
					r12 = r2["SignerCertificate"]
					r12 = r12["Subject"]
					Scope[813][2] = Scope[810][1823]["parseDn"](r12)
					r4 = false
					r12 = GetIterator(Scope[811][4])
					r11 = r12["next"]
					r13 = false
					ACCU = null
					r16 = null
					r17 = <context>
					try
					{
						while (true)
						{
							r13 = true
							r18 = r11()
							if (r18["done"]) break
							r18 = r18["value"]
							r13 = false
							r1 = r18
							r6 = r1
							r18 = Scope[813]
							Scope[814][2] = null
							Scope[814][2] = Scope[810][1823]["parseDn"](r1)
							ACCU = Scope[814][2]["size"]
							if (Scope[814][2]["size"])
							{
								r22 = Scope[814][2]["keys"]()
								r20 = Array["from"](r22)
								r19 = r20[<invalid-map:72657665]
								r4 = r19(func_unknown_952358)
							}
							else
							{
								r22 = "CN"
								if (r6 === Scope[813][2]["get"](r22))
								{
									r21 = "Signature validated using only CN"
									r21 = (r21 + String(r6))
									r21 = (r21 + ". Please add your full Distinguished Name (DN) to publisherNames configuration")
									ACCU = Scope[811][2][<invalid-map:6e726177](r21)
									if (!true) continue
									ACCU = Scope[None][3](null)
									ACCU = undefined
									r15 = Scope[813]
									r14 = 1
									break
									ACCU = Scope[812]
									r15 = -1
									r14 = -1
								}
							}
						}
						catch
						{
							r15 = ACCU
							r14 = 0
							r16 = null
						}
						if (!r13)
						{
							r18 = <context>
							try
							{
								if (!r12["return"] == undefined)
								{
									r19 = r12["return"]
									ACCU = r19()
								}
								catch {}
								switch (r14)
								default:
								{
									break
								}
								case (0):
								{
									ACCU = r16
									throw r15
								}
								case (1):
								{
									return r15
									ACCU = Scope[812]
									r10 = "publisherNames:"
									r13 = " |"
									r10 = (r10 + String(Scope[811][4][<invalid-map:6e696f6a](r13)))
									r10 = (r10 + ", raw info:")
									r13 = r2
									r3 = (r10 + <invalid-map:4e4f534a[<invalid-map:69727473](r13, func_unknown_952625, 2))
									r12 = "Sign verification failed, installer signed with incorrect certificate:"
									r12 = (r12 + String(r3))
									ACCU = Scope[811][2][<invalid-map:6e726177](r12)
									ACCU = Scope[812][3](r3)
								}
							}
						}
					}
				}
			}
		}
	}
	catch
	{
		r10 = ACCU
		ACCU = null
		r10 = Scope[811]
		ACCU = Scope[1][1828](Scope[810][2], Scope[815][2], null, Scope[811][2])
		ACCU = Scope[811][3](null)
		return undefined
	}
	return undefined
}
function func_unknown_952625(a0, a1)
{
	ACCU = a0 === "RawData"
	if (a0 === "RawData")
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_952358(a0)
{
	r0 = Scope[814][2]["get"](a0)
	return r0 === Scope[813][2]["get"](a0)
}
function func_unknown_945760()
{
	r2 = Scope[1]
	Scope[816][2] = null
	Scope[816][3] = null
	Scope[816][4] = null
	Scope[816][5] = null
	Scope[816][6] = null
	Scope[816][7] = null
	Scope[816][8] = null
	Scope[816][9] = null
	if (Scope[1][1819])
	{
		return Scope[1][1818]
	}
	Scope[1][1819] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1818], r6, {"value": <true})
	Scope[1][1818]["MacUpdater"] = undefined
	Scope[816][2] = Scope[1][1330]
	Scope[816][3] = Scope[1][1550]
	Scope[816][4] = Scope[1][17]
	Scope[816][5] = Scope[1][16]
	Scope[816][6] = Scope[1][22]
	r0 = Scope[1][1798]()
	Scope[816][7] = Scope[1][1733]
	Scope[816][8] = Scope[1][18]
	Scope[816][9] = Scope[1][31]
	r6 = r0["AppUpdater"]
	r4 = <ClassBoilerplate
	ACCU = DefineClass(r4, func_unknown_945952, r6, func_unknown_946247, func_unknown_946318, func_unknown_946531, func_unknown_948433, func_unknown_950924, func_unknown_951048)
	Scope[1][1818]["MacUpdater"] = func_unknown_945952
	return Scope[1][1818]
}
function func_unknown_951048()
{
	r0 = Scope[816]
	Scope[817][2] = this
	if (Scope[817][2]["squirrelDownloadedUpdate"])
	{
		ACCU = Scope[817][2]["handleUpdateDownloaded"]()
	}
	else
	{
		r3 = "update-downloaded"
		ACCU = Scope[817][2]["nativeUpdater"]["on"](r3, func_unknown_951154)
		if (!Scope[817][2]["autoInstallOnAppQuit"])
		{
			ACCU = Scope[817][2]["nativeUpdater"]["checkForUpdates"]()
		}
	}
	return undefined
}
function func_unknown_951154()
{
	return Scope[817][2]["handleUpdateDownloaded"]()
}
function func_unknown_950924()
{
	if (this["autoRunAppAfterInstall"])
	{
		r1 = this["nativeUpdater"]
		r0 = r1["quitAndInstall"]
		ACCU = r0()
	}
	else
	{
		r1 = this["app"]
		r0 = r1["quit"]
		ACCU = r0()
	}
	r0 = this["closeServerIfExists"]
	ACCU = r0()
	return undefined
}
function func_unknown_948433(a0, a1)
{
	r2 = Scope[816]
	Scope[818][2] = this
	Scope[818][3] = a1
	r3 = <closure>
	r4 = this
	r0 = a1
	Scope[818][4] = null
	Scope[818][5] = null
	Scope[818][6] = null
	Scope[818][7] = null
	ACCU = null
	Scope[818][8] = null
	r3 = <context>
	try
	{
		Scope[818][4] = Scope[818][3]["downloadedFile"]
		r4 = a0[<invalid-map:6f666e69]
		r1 = r4["size"]
		if (!r4["size"] == null)
		ACCU = r1
			&& (!r1 == undefined)
		{
			ACCU = r1
		}
		else
		{
			r5 = Scope[816][3]["stat"](Scope[818][4])
			r4 = r0
			r4 = await r5
			r5 = _GeneratorGetResumeMode(r0)
			if (!r5 === 0)
			{
				throw r4
			}
			ACCU = r4["size"]
		}
		Scope[818][5] = ACCU
		Scope[818][6] = Scope[818][2]["_logger"]
		r4 = "fileToProxy="
		r5 = a0["url"]
		Scope[818][7] = (r4 + String(r5[<invalid-map:66657268]))
		ACCU = Scope[818][2]["closeServerIfExists"]()
		r6 = "Creating proxy server for native Squirrel.Mac ("
		r6 = (r6 + String(Scope[818][7]))
		r6 = (r6 + ")")
		ACCU = Scope[818][2][<invalid-map:75626564](r6)
		Scope[818][2]["server"] = Scope[816][6]["createServer"]()
		r6 = "Proxy server for native Squirrel.Mac is created ("
		r6 = (r6 + String(Scope[818][7]))
		r6 = (r6 + ")")
		ACCU = Scope[818][2][<invalid-map:75626564](r6)
		r6 = <undefined
		ACCU = Scope[818][2]["server"]["on"](r6, func_unknown_948799)
		Scope[818][8] = func_unknown_948878
		ACCU = Promise
		r5 = new Promise(func_unknown_949000)
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = r4
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_949000(a0, a1)
{
	r0 = Scope[818]
	Scope[819][3] = a0
	Scope[819][2] = a1
	Scope[819][4] = null
	Scope[819][5] = null
	Scope[819][6] = null
	r4 = Scope[816][9]["randomBytes"](64)
	r3 = r4["toString"]
	r5 = "base64"
	r3 = r3(r5)
	r2 = r3[<invalid-map:6c706572]
	r4 = /\//g
	r5 = "_"
	r2 = r2(r4, r5)
	r1 = r2[<invalid-map:6c706572]
	r3 = /\+/g
	r4 = "-"
	Scope[819][4] = r1(r3, r4)
	r3 = "autoupdater:"
	r3 = (r3 + String(Scope[819][4]))
	r4 = "ascii"
	Scope[819][5] = Buffer["from"](r3, r4)
	r1 = "/"
	r3 = Scope[816][9]["randomBytes"](64)
	r2 = r3["toString"]
	r4 = "hex"
	r1 = (r1 + String(r2(r4)))
	Scope[819][6] = (r1 + ".zip")
	r3 = "request"
	ACCU = Scope[818][2]["server"]["on"](r3, func_unknown_949212)
	r3 = "Proxy server for native Squirrel.Mac is starting to listen ("
	r3 = (r3 + String(Scope[818][7]))
	r3 = (r3 + ")")
	ACCU = Scope[818][2][<invalid-map:75626564](r3)
	r4 = "127.0.0.1"
	ACCU = Scope[818][2]["server"]["listen"](0, r4, func_unknown_950521)
	return undefined
}
function func_unknown_950521()
{
	r2 = "Proxy server for native Squirrel.Mac is listening (address="
	r2 = (r2 + String(Scope[818][8](Scope[818][2]["server"])))
	r2 = (r2 + ",")
	r2 = (r2 + String(Scope[818][7]))
	r2 = (r2 + ")")
	ACCU = Scope[818][2][<invalid-map:75626564](r2)
	{"url": <uninitialized_value, "headers": <uninitialized_value}["url"] = Scope[818][8](Scope[818][2]["server"])
	r4 = "Basic"
	r7 = "base64"
	{"Cache-Control": "no-cache", "Authorization": <uninitialized_value}["Authorization"] = (r4 + String(Scope[819][5]["toString"](r7)))
	{"url": <uninitialized_value, "headers": <uninitialized_value}["headers"] = {"Cache-Control": "no-cache", "Authorization": <uninitialized_value}
	ACCU = Scope[818][2]["nativeUpdater"]["setFeedURL"]({"url": <uninitialized_value, "headers": <uninitialized_value})
	ACCU = Scope[818][2]["dispatchUpdateDownloaded"](Scope[818][3])
	if (Scope[818][2]["autoInstallOnAppQuit"])
	{
		r2 = "error"
		ACCU = Scope[818][2]["nativeUpdater"]["once"](r2, Scope[819][2])
		ACCU = Scope[818][2]["nativeUpdater"]["checkForUpdates"]()
	}
	else
	{
		r1 = []
		ACCU = Scope[819][3](r1)
	}
	return undefined
}
function func_unknown_949212(a0, a1)
{
	r7 = Scope[819]
	Scope[820][2] = a1
	Scope[820][3] = null
	r0 = a0["url"]
	r9 = Scope[818][6]
	r10 = String(r0)
	r10 = (r10 + " requested")
	ACCU = Scope[818][6][<invalid-map:6f666e69](r10)
	if (r0 === "/")
	{
		r8 = a0["headers"]
		if (!r8["authorization"])
		r9 = a0["headers"]
		r9 = r9["authorization"]
		r8 = r9[<invalid-map:65646e69]
		r10 = "Basic"
		r8 = r8(r10)
			|| (r8 === -1)
		{
			Scope[820][2]["statusCode"] = 401
			Scope[820][2]["statusMessage"] = "Invalid Authentication Credentials"
			ACCU = Scope[820][2]["end"]()
			r9 = Scope[818][6]
			r10 = "No authenthication info"
			ACCU = Scope[818][6][<invalid-map:6e726177](r10)
			return undefined
		}
		r9 = a0["headers"]
		r9 = r9["authorization"]
		r8 = r9[<invalid-map:696c7073]
		r10 = ""
		r8 = r8(r10)
		r2 = r8[1]
		r12 = "base64"
		r9 = Buffer["from"](r2, r12)
		r8 = r9["toString"]
		r10 = "ascii"
		r3 = r8(r10)
		r8 = r3[<invalid-map:696c7073]
		r10 = ":"
		r8 = r8(r10)
		r10 = GetIterator(r8)
		r9 = r10["next"]
		r11 = false
		ACCU = null
		r14 = null
		r15 = <context>
		try
		{
			if (!false)
			r11 = true
			r16 = r9()
			ACCU = r16["done"]
				&& (!r16["done"])
			{
				r16 = r16["value"]
				r11 = false
				ACCU = r16
			}
			else
			{
				r4 = undefined
				if (!r11)
				r11 = true
				r16 = r9()
					&& (!r16["done"])
				{
					r16 = r16["value"]
					r11 = false
					ACCU = r16
				}
				else
				{
					r5 = undefined
					r13 = -1
					r12 = -1
				}
			}
		}
		catch
		{
			r13 = ACCU
			r12 = 0
			r14 = null
		}
		if (!r11)
		{
			r17 = <context>
			try
			{
				if (!r10["return"] == undefined)
				{
					r18 = r10["return"]
					ACCU = r18()
				}
				catch {}
			}
		}
		if (r12 === 0)
		{
			ACCU = r14
			throw r13
		}
		if (!r4 === "autoupdater")
			|| (!r5 === Scope[819][4])
		{
			Scope[820][2]["statusCode"] = 401
			Scope[820][2]["statusMessage"] = "Invalid Authentication Credentials"
			ACCU = Scope[820][2]["end"]()
			r10 = "Invalid authenthication credentials"
			ACCU = Scope[818][6][<invalid-map:6e726177](r10)
			return undefined
		}
		r10 = "{ \"url\": \""
		r10 = (r10 + String(Scope[818][8](Scope[818][2]["server"])))
		r10 = (r10 + String(Scope[819][6]))
		r10 = (r10 + "\" }")
		r6 = Buffer["from"](r10)
		{"Content-Type": "application/json", "Content-Length": <uninitialized_value}["Content-Length"] = r6["length"]
		ACCU = Scope[820][2]["writeHead"](200, {"Content-Type": "application/json", "Content-Length": <uninitialized_value})
		ACCU = Scope[820][2]["end"](r6)
		return undefined
	}
	r8 = r0[<invalid-map:72617473]
	if (!r8(Scope[819][6]))
	{
		r10 = String(r0)
		r10 = (r10 + " requested, but not supported")
		ACCU = Scope[818][6][<invalid-map:6e726177](r10)
		ACCU = Scope[820][2]["writeHead"](404)
		ACCU = Scope[820][2]["end"]()
		return undefined
	}
	r10 = String(Scope[819][6])
	r10 = (r10 + " requested by Squirrel.Mac, pipe")
	r10 = (r10 + String(Scope[818][4]))
	ACCU = Scope[818][6][<invalid-map:6f666e69](r10)
	Scope[820][3] = false
	r10 = "finish"
	ACCU = Scope[820][2]["on"](r10, func_unknown_950061)
	r1 = Scope[816][4]["createReadStream"](Scope[818][4])
	r8 = r1["on"]
	r10 = "error"
	ACCU = r8(r10, func_unknown_950171)
	{"Content-Type": "application/zip", "Content-Length": <uninitialized_value}["Content-Length"] = Scope[818][5]
	ACCU = Scope[820][2]["writeHead"](200, {"Content-Type": "application/zip", "Content-Length": <uninitialized_value})
	r8 = r1["pipe"]
	ACCU = r8(Scope[820][2])
	return undefined
}
function func_unknown_950171(a0)
{
	r0 = <context>
	try
	{
		ACCU = Scope[820][2]["end"]()
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[820]
		r4 = "cannot end response:"
		r4 = (r4 + String(Scope[821][2]))
		ACCU = Scope[818][6][<invalid-map:6e726177](r4)
		ACCU = Scope[820]
	}
	ACCU = Scope[820][3]
	Scope[820][3] = true
	r2 = "error"
	ACCU = Scope[818][2]["nativeUpdater"]["removeListener"](r2, Scope[819][2])
	r2 = "Cannot pipe \""
	r2 = (r2 + String(Scope[818][4]))
	r2 = (r2 + "\":")
	r2 = (r2 + String(a0))
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[819][2](r1)
	return undefined
}
function func_unknown_950061()
{
	if (!Scope[820][3])
	{
		r2 = "error"
		ACCU = Scope[818][2]["nativeUpdater"]["removeListener"](r2, Scope[819][2])
		r1 = []
		ACCU = Scope[819][3](r1)
	}
	return undefined
}
function func_unknown_948878(a0)
{
	r1 = a0["address"]
	r0 = r1()
	ACCU = typeof(r1()) == "string"
	if (typeof(r1()) == "string")
	{
		ACCU = r0
	}
	else
	{
		r1 = "http://127.0.0.1:"
		ACCU = r0 == null
		if (r0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["port"]
		}
		ACCU = (r1 + String(ACCU))
	}
	return ACCU
}
function func_unknown_948799()
{
	r2 = "Proxy server for native Squirrel.Mac is closed ("
	r2 = (r2 + String(Scope[818][7]))
	r2 = (r2 + ")")
	ACCU = Scope[818][6][<invalid-map:6f666e69](r2)
	return undefined
}
function func_unknown_946531(a0)
{
	r5 = Scope[816]
	Scope[822][2] = this
	Scope[822][3] = a0
	r6 = <closure>
	r7 = this
	r0 = a0
	Scope[822][4] = null
	Scope[822][5] = null
	Scope[822][6] = null
	Scope[822][7] = null
	Scope[822][8] = null
	ACCU = null
	Scope[822][9] = null
	r6 = <context>
	try
	{
		r1 = Scope[822][3]["updateInfoAndProvider"]["provider"]["resolveFiles"](Scope[822][3]["updateInfoAndProvider"][<invalid-map:6f666e69])
		Scope[822][4] = Scope[822][2]["_logger"]
		r2 = "sysctl.proc_translated"
		ACCU = false
		r3 = false
		r7 = <context>
		try
		{
			r10 = "Checking for macOS Rosetta environment"
			ACCU = Scope[822][2][<invalid-map:75626564](r10)
			r10 = "sysctl"
			[0][0] = r2
			r9 = Scope[816][8]["execFileSync"](r10, [0], {"encoding": "utf8"})
			r8 = r9[<invalid-map:6c636e69]
			r10 = String(r2)
			r10 = (r10 + ": 1")
			r3 = r8(r10)
			r10 = "Checked for macOS Rosetta environment (isRosetta="
			r10 = (r10 + String(r3))
			r10 = (r10 + ")")
			ACCU = Scope[822][4][<invalid-map:6f666e69](r10)
		}
		catch
		{
			r8 = ACCU
			ACCU = null
			r8 = Scope[822]
			r11 = "sysctl shell command to check for macOS Rosetta environment failed:"
			r11 = (r11 + String(Scope[823][2]))
			ACCU = Scope[822][4][<invalid-map:6e726177](r11)
			ACCU = Scope[822]
		}
		ACCU = false
		Scope[822][5] = false
		r7 = <context>
		try
		{
			r10 = "Checking for arm64 in uname"
			ACCU = Scope[822][2][<invalid-map:75626564](r10)
			r10 = "uname"
			r9 = Scope[816][8]["execFileSync"](r10, ["-a"], {"encoding": "utf8"})
			r8 = r9[<invalid-map:6c636e69]
			r10 = "ARM"
			r4 = r8(r10)
			r10 = "Checked 'uname -a': arm64="
			r10 = (r10 + String(r4))
			ACCU = Scope[822][4][<invalid-map:6f666e69](r10)
			ACCU = Scope[822][5]
			if (!Scope[822][5])
			{
				Scope[822][5] = r4
			}
		}
		catch
		{
			r8 = ACCU
			ACCU = null
			r8 = Scope[822]
			r11 = "uname shell command to check for arm64 failed:"
			r11 = (r11 + String(Scope[824][2]))
			ACCU = Scope[822][4][<invalid-map:6e726177](r11)
			ACCU = Scope[822]
		}
		ACCU = Scope[822][5]
		if (!Scope[822][5])
		{
			ACCU = process["arch"] === "arm64"
			if (!process["arch"] === "arm64")
			{
				ACCU = r3
			}
		}
		Scope[822][5] = ACCU
		Scope[822][6] = func_unknown_947251
		if (Scope[822][5])
		r7 = r1[<invalid-map:656d6f73]
			&& (r7(Scope[822][6]))
		{
			r7 = r1[<invalid-map:746c6966]
			r1 = r7(func_unknown_947390)
		}
		else
		{
			r7 = r1[<invalid-map:746c6966]
			r1 = r7(func_unknown_947414)
		}
		r9 = "zip"
		r8 = r1
		Scope[822][7] = Scope[816][7]["findFile"](r8, r9, ["pkg", "dmg"])
		if (Scope[822][7] == null)
		{
			r8 = "ZIP file not provided:"
			r8 = (r8 + String(Scope[816][2]["safeStringifyJson"](r1)))
			r9 = "ERR_UPDATER_ZIP_FILE_NOT_FOUND"
			throw Scope[816][2]["newError"](r8, r9)
		}
		Scope[822][8] = Scope[822][3]["updateInfoAndProvider"]["provider"]
		Scope[822][9] = "update.zip"
		{"fileExtension": "zip", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value, "done": <uninitialized_value}["fileInfo"] = Scope[822][7]
		{"fileExtension": "zip", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value, "done": <uninitialized_value}["downloadUpdateOptions"] = Scope[822][3]
		{"fileExtension": "zip", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value, "done": <uninitialized_value}["task"] = func_unknown_947735
		{"fileExtension": "zip", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value, "done": <uninitialized_value}["done"] = func_unknown_948121
		r8 = Scope[822][2]["executeDownload"]({"fileExtension": "zip", "fileInfo": <uninitialized_value, "downloadUpdateOptions": <uninitialized_value, "task": <uninitialized_value, "done": <uninitialized_value})
		r7 = r0
		ACCU = r8
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r0
	return r8
}
function func_unknown_948121(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		ACCU = Scope[822][3]["disableDifferentialDownload"]
		if (!Scope[822][3]["disableDifferentialDownload"])
		{
			r3 = <context>
			try
			{
				r1 = Scope[816][5][<invalid-map:6e696f6a](Scope[822][2]["downloadedUpdateHelper"]["cacheDir"], Scope[822][9])
				r5 = a0["downloadedFile"]
				r5 = Scope[816][3]["copyFile"](r5, r1)
				r4 = r0
				r4 = await r5
				r5 = _GeneratorGetResumeMode(r0)
				ACCU = r5 === 0
				if (!r5 === 0)
				{
					throw r4
					ACCU = r4
				}
			}
			catch
			{
				r4 = ACCU
				ACCU = null
				r4 = Scope[822]
				r7 = "Unable to copy file for caching for future differential downloads:"
				r7 = (r7 + String(Scope[825][2]["message"]))
				ACCU = Scope[822][2]["_logger"][<invalid-map:6e726177](r7)
				ACCU = Scope[822]
			}
		}
		r4 = Scope[822][2]["updateDownloaded"](Scope[822][7], a0)
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
function func_unknown_947735(a0, a1)
{
	r3 = Scope[822]
	r4 = <closure>
	r5 = this
	ACCU = null
	Scope[826][2] = null
	r4 = <context>
	try
	{
		r5 = Scope[816][5][<invalid-map:6e696f6a]
		Scope[826][2] = Scope[816][5][<invalid-map:6e696f6a](Scope[822][2]["downloadedUpdateHelper"]["cacheDir"], Scope[822][9])
		r1 = true
		if (func_unknown_947805())
		{
			r9 = a0
			r6 = Scope[822][2]["differentialDownloadInstaller"](Scope[822][7], Scope[822][3], r9, Scope[822][8], Scope[822][9])
			r5 = Scope[822]
			r5 = await r6
			r6 = _GeneratorGetResumeMode(Scope[822])
			if (!r6 === 0)
			{
				throw r5
			}
			r1 = r5
			ACCU = r1
		}
		if (r1)
		{
			r8 = a0
			r9 = a1
			r6 = Scope[822][2]["httpExecutor"]["download"](Scope[822][7]["url"], r8, r9)
			r5 = Scope[822]
			r5 = await r6
			r6 = _GeneratorGetResumeMode(Scope[822])
			if (!r6 === 0)
			{
				throw r5
			}
			ACCU = r5
		}
		r6 = undefined
		r5 = Scope[822]
		ACCU = r6
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = Scope[822]
	return r6
}
function func_unknown_947805()
{
	ACCU = Scope[816][3]["pathExistsSync"](Scope[826][2])
	if (Scope[816][3]["pathExistsSync"](Scope[826][2]))
	{
		ACCU = !(Scope[822][3]["disableDifferentialDownload"])
	}
	else
	{
		r2 = "Unable to locate previous update.zip for differential download (is this first install?), falling back to full download"
		ACCU = Scope[822][4][<invalid-map:6f666e69](r2)
		ACCU = false
	}
	return ACCU
}
function func_unknown_947414(a0)
{
	return !(Scope[822][6](a0))
}
function func_unknown_947390(a0)
{
	return Scope[822][5] === Scope[822][6](a0)
}
function func_unknown_947251(a0)
{
	r2 = a0["url"]
	r2 = r2["pathname"]
	r1 = r2[<invalid-map:6c636e69]
	r3 = "arm64"
	ACCU = r1(r3)
	if (!r1(r3))
	{
		r1 = a0[<invalid-map:6f666e69]
		r0 = r1["url"]
		if (r1["url"] == null)
		ACCU = r0
			|| (r0 == undefined)
		{
			ACCU = undefined
		}
		else
		{
			r1 = r0[<invalid-map:6c636e69]
			r3 = "arm64"
			ACCU = r1(r3)
		}
	}
	return ACCU
}
function func_unknown_946318()
{
	r0 = Scope[816]
	Scope[827][2] = this
	if (Scope[827][2]["server"])
	{
		r3 = "Closing proxy server"
		ACCU = Scope[827][2][<invalid-map:75626564](r3)
		ACCU = Scope[827][2]["server"][<undefined](func_unknown_946388)
	}
	return undefined
}
function func_unknown_946388(a0)
{
	if (a0)
	{
		r2 = "proxy server wasn't already open, probably attempted closing again as a safety check before quit"
		ACCU = Scope[827][2][<invalid-map:75626564](r2)
	}
	return undefined
}
function func_unknown_946247(a0)
{
	r0 = this["_logger"]
	if (!(r0[<invalid-map:75626564] == null))
	{
		r1 = this["_logger"]
		r0 = r1[<invalid-map:75626564]
		ACCU = r0(a0)
	}
	return undefined
}
function func_unknown_945952(a0, a1)
{
	r2 = Scope[816]
	Scope[828][2] = this
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = a0
	r7 = a1
	r8 = r0
	r5 = r10
	if (!r9)
	{
		ACCU = r8
		r5 = new r5(r6, r7)
	}
	ACCU = Scope[828][2]
	Scope[828][2] = r5
	Scope[828][2]["nativeUpdater"] = Scope[1][15]["autoUpdater"]
	Scope[828][2]["squirrelDownloadedUpdate"] = false
	r6 = "error"
	ACCU = Scope[828][2]["nativeUpdater"]["on"](r6, func_unknown_946066)
	r6 = "update-downloaded"
	ACCU = Scope[828][2]["nativeUpdater"]["on"](r6, func_unknown_946156)
	return Scope[828][2]
}
function func_unknown_946156()
{
	Scope[828][2]["squirrelDownloadedUpdate"] = true
	r2 = "nativeUpdater.update-downloaded"
	ACCU = Scope[828][2][<invalid-map:75626564](r2)
	return undefined
}
function func_unknown_946066(a0)
{
	ACCU = Scope[828][2]["_logger"][<invalid-map:6e726177](a0)
	r2 = "error"
	ACCU = Scope[828][2]["emit"](r2, a0)
	return undefined
}
function func_unknown_944509()
{
	r2 = Scope[1]
	Scope[829][2] = null
	Scope[829][3] = null
	if (Scope[1][1816])
	{
		return Scope[1][1815]
	}
	Scope[1][1816] = 1
	r6 = "__esModule"
	ACCU = Object["defineProperty"](Scope[1][1815], r6, {"value": <true})
	Scope[1][1815]["RpmUpdater"] = undefined
	r0 = Scope[1][1800]()
	Scope[829][2] = Scope[1][1833]()
	Scope[829][3] = Scope[1][1733]
	r3 = Scope[829]
	r7 = r0["BaseUpdater"]
	r5 = <ClassBoilerplate
	Scope[830][2] = DefineClass(r5, func_unknown_944674, r7, func_unknown_944707, func_unknown_945109, func_unknown_945237)
	Scope[830][3] = func_unknown_944674
	Scope[1][1815]["RpmUpdater"] = Scope[829]
	return Scope[1][1815]
}
function func_unknown_945237(a0)
{
	r5 = this["wrapSudo"]
	r0 = r5()
	r6 = /pkexec/i
	r5 = r6[<invalid-map:74736574]
	ACCU = r5(r0)
	if (r5(r0))
	{
		ACCU = ""
	}
	else
	{
		ACCU = "\""
	}
	r1 = ACCU
	r5 = this["spawnSyncLog"]
	r7 = "which zypper"
	r2 = r5(r7)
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
	r4 = undefined
	if (r2)
	{
		[0, "--no-refresh", "install", "--allow-unsigned-rpm", "-y", "-f", 0][0] = r2
		[0, "--no-refresh", "install", "--allow-unsigned-rpm", "-y", "-f", 0][6] = r3
		r4 = [0, "--no-refresh", "install", "--allow-unsigned-rpm", "-y", "-f", 0]
		ACCU = [0, "--no-refresh", "install", "--allow-unsigned-rpm", "-y", "-f", 0]
	}
	else
	{
		r7 = this["spawnSyncLog"]
		r9 = "which dnf || which yum"
		[0, "-y", "install", 0][0] = r7(r9)
		[0, "-y", "install", 0][3] = r3
		r4 = [0, "-y", "install", 0]
		ACCU = [0, "-y", "install", 0]
	}
	r5 = this["spawnSyncLog"]
	r10 = String(r1)
	[0, "-c", 0][0] = (r10 + "/bin/bash")
	r10 = "'"
	r11 = r4[<invalid-map:6e696f6a]
	r13 = ""
	r10 = (r10 + String(r11(r13)))
	r10 = (r10 + "'")
	[0, "-c", 0][2] = (r10 + String(r1))
	ACCU = r5(r0, [0, "-c", 0])
	if (a0["isForceRunAfter"])
	{
		r6 = this["app"]
		r5 = r6["relaunch"]
		ACCU = r5()
	}
	return true
}
function func_unknown_945109()
{
	if (Scope[830][2]["installerPath"] == null)
	ACCU = Scope[830][2]["installerPath"]
		|| (Scope[830][2]["installerPath"] == undefined)
	{
		ACCU = undefined
	}
	else
	{
		r4 = //g
		r5 = "\\"
		ACCU = Scope[830][2]["installerPath"][<invalid-map:6c706572](r4, r5)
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
