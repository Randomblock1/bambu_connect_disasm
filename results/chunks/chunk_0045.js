function func_unknown_914931(a0, a1)
{
	r2 = a0[<invalid-map:65646e69]
	r0 = r2(Scope[1][1778], a1)
	if (!r0 === -1)
	{
		return (r0 + Scope[1][1778]["length"])
	}
	ACCU = a1 === 0
	if (a1 === 0)
	{
		ACCU = a0
	}
	else
	{
		r2 = a0[<invalid-map:63696c73]
		ACCU = r2(a1)
	}
	r1 = ACCU
	if (this["headerListBuffer"] == null)
	{
		this["headerListBuffer"] = r1
		ACCU = r1
	}
	else
	{
		[0, 0][0] = this["headerListBuffer"]
		[0, 0][1] = r1
		r3 = Buffer[<invalid-map:636e6f63]([0, 0])
		this["headerListBuffer"] = Buffer[<invalid-map:636e6f63]([0, 0])
		ACCU = r3
	}
	return -1
}
function func_unknown_914673(a0, a1)
{
	r0 = Scope[1]
	Scope[81][2] = this
	Scope[81][4] = a0
	Scope[81][3] = a1
	ACCU = Promise
	return new Promise(func_unknown_914698)
}
function func_unknown_914698(a0, a1)
{
	r0 = Scope[81]
	Scope[82][3] = a0
	Scope[82][2] = a1
	Scope[82][4] = null
	Scope[82][4] = func_unknown_914714
	ACCU = Scope[82][4]()
	return undefined
}
function func_unknown_914714()
{
	if (Scope[81][4] === Scope[81][3])
	{
		ACCU = Scope[82][3]()
		return undefined
	}
	if (!Scope[81][2]["options"]["tasks"][Scope[81][4]]["kind"] === Scope[1][1777]["OperationKind"]["COPY"])
	{
		r3 = "Task kind must be COPY"
		ACCU = Error
		r2 = new Error(r3)
		ACCU = Scope[82][2](r2)
		return undefined
	}
	ACCU = Scope[1][1780](Scope[81][2]["options"]["tasks"][Scope[81][4]], Scope[81][2]["out"], Scope[81][2]["options"]["oldFileFd"], Scope[82][2], func_unknown_914890)
	return undefined
}
function func_unknown_914890()
{
	Scope[81][4]++
	Scope[81][4] = Scope[81][4]
	ACCU = Scope[82][4]()
	return undefined
}
function func_unknown_913129(a0)
{
	r10 = <closure>
	r11 = this
	r0 = ACCU
	r10 = <context>
	try
	{
		r1 = 0
		r11 = this["ignoreByteCount"]
		if (!r11 === 0)
		{
			r11 = this["remainingPartDataCount"]
			if (!r11 === 0)
			{
				r12 = "Internal error"
				r13 = "ERR_DATA_SPLITTER_BYTE_COUNT_MISMATCH"
				throw Scope[1][1775]["newError"](r12, r13)
			}
		}
		r11 = this["ignoreByteCount"]
		if (r11 > 0)
		{
			r13 = this["ignoreByteCount"]
			r14 = a0["length"]
			r9 = <invalid-map:6874614d[<invalid-map:6e696d](r13, r14)
			r12 = this["ignoreByteCount"]
			this["ignoreByteCount"] = (r12 - r9)
			r1 = r9
			ACCU = r1
		}
		else
		{
			r11 = this["remainingPartDataCount"]
			if (r11 > 0)
			{
				r13 = this["remainingPartDataCount"]
				r14 = a0["length"]
				r8 = <invalid-map:6874614d[<invalid-map:6e696d](r13, r14)
				r12 = this["remainingPartDataCount"]
				this["remainingPartDataCount"] = (r12 - r8)
				r11 = this["processPartData"]
				r12 = this
				r13 = a0
				r15 = r8
				r12 = r11(r13, 0, r15)
				r11 = r0
				r11 = await r12
				r12 = _GeneratorGetResumeMode(r0)
				if (!r12 === 0)
				{
					throw r11
				}
				r1 = r8
				ACCU = r1
			}
		}
		if (!r1 === a0["length"])
		{
			r11 = this["readState"]
			if (r11 === Scope[1][1779]["HEADER"])
			{
				r11 = this["searchHeaderListEnd"]
				r7 = r11(a0, r1)
				if (r7 === -1)
				{
					r12 = undefined
					r11 = r0
					return r12
				}
				r1 = r7
				this["readState"] = Scope[1][1779]["BODY"]
				this["headerListBuffer"] = null
			}
			while (true)
			{
				r11 = this["readState"]
				if (r11 === Scope[1][1779]["BODY"])
				{
					this["readState"] = Scope[1][1779]["INIT"]
				}
				else
				{
					this["partIndex"]++
					this["partIndex"] = this["partIndex"]
					r12 = this["partIndexToTaskIndex"]
					r11 = r12["get"]
					r13 = this["partIndex"]
					r5 = r11(r13)
					if (r11(r13) == null)
					{
						if (this["isFinished"])
						{
							r11 = this["options"]
							r5 = r11["end"]
						}
						else
						{
							r12 = "taskIndex is null"
							r13 = "ERR_DATA_SPLITTER_TASK_INDEX_IS_NULL"
							throw Scope[1][1775]["newError"](r12, r13)
						}
					}
					r11 = this["partIndex"]
					ACCU = r11 === 0
					if (r11 === 0)
					{
						r11 = this["options"]
						ACCU = r11["start"]
					}
					else
					{
						r12 = this["partIndexToTaskIndex"]
						r11 = r12["get"]
						r13 = (this["partIndex"] - 1)
						ACCU = (r11(r13) + 1)
					}
					r6 = ACCU
					if (r6 < r5)
					{
						r11 = this["copyExistingData"]
						r12 = r11(r6, r5)
						r11 = r0
						r11 = await r12
						r12 = _GeneratorGetResumeMode(r0)
						if (!r12 === 0)
						{
							throw r11
						}
						ACCU = r11
					}
					else
					{
						if (r6 > r5)
						{
							r12 = "prevTaskIndex must be < taskIndex"
							r13 = "ERR_DATA_SPLITTER_TASK_INDEX_ASSERT_FAILED"
							throw Scope[1][1775]["newError"](r12, r13)
						}
					}
					if (this["isFinished"])
					{
						r11 = this["onPartEnd"]
						ACCU = r11()
						r11 = this["finishHandler"]
						ACCU = r11()
						r12 = undefined
						r11 = r0
						return r12
					}
					r11 = this["searchHeaderListEnd"]
					r1 = r11(a0, r1)
					if (r1 === -1)
					{
						this["readState"] = Scope[1][1779]["HEADER"]
						r12 = undefined
						r11 = r0
						return r12
					}
				}
				r11 = this["partIndexToLength"]
				r2 = r11[this["partIndex"]]
				r3 = (r1 + r2)
				r14 = a0["length"]
				r4 = <invalid-map:6874614d[<invalid-map:6e696d](r3, r14)
				r11 = this["processPartStarted"]
				r12 = this
				r13 = a0
				r14 = r1
				r15 = r4
				r12 = r11(r13, r14, r15)
				r11 = r0
				r11 = await r12
				r12 = _GeneratorGetResumeMode(r0)
				if (!r12 === 0)
				{
					throw r11
				}
				this["remainingPartDataCount"] = (r2 - (r4 - r1))
				r11 = this["remainingPartDataCount"]
				if (r11 > 0)
				{
					r12 = undefined
					r11 = r0
					return r12
				}
				r1 = (r3 + this["boundaryLength"])
				if (!r1 >= a0["length"]) continue
				r12 = this["boundaryLength"]
				r13 = a0["length"]
				this["ignoreByteCount"] = (r12 - (r13 - r3))
				r12 = undefined
				r11 = r0
				return r12
			}
		}
		r12 = undefined
		r11 = r0
		return r12
	}
	catch {}
	r12 = ACCU
	r11 = r0
	return r12
}
function func_unknown_913052(a0, a1, a2)
{
	if (!this["isFinished"])
	{
		r2 = this["handleData"]
		r2 = r2(a0)
		r1 = r2["then"]
		r1 = r1(a2)
		r0 = r1[<invalid-map:63746163]
		ACCU = r0(a2)
	}
	return undefined
}
function func_unknown_912989()
{
	r0 = this["partIndex"]
	r1 = this["partIndexToLength"]
	return r0 === r1["length"]
}
function func_unknown_912634(a0, a1, a2, a3, a4, a5)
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
	this["out"] = a0
	this["options"] = a1
	this["partIndexToTaskIndex"] = a2
	this["partIndexToLength"] = a4
	this["finishHandler"] = a5
	this["partIndex"] = -1
	this["headerListBuffer"] = null
	this["readState"] = Scope[1][1779]["INIT"]
	this["ignoreByteCount"] = 0
	this["remainingPartDataCount"] = 0
	this["actualPartLength"] = 0
	this["boundaryLength"] = (a3["length"] + 4)
	this["ignoreByteCount"] = (this["boundaryLength"] - 2)
	return this
}
function func_unknown_912358(a0)
{
	a0["INIT"] = 0
	a0[0] = "INIT"
	a0["HEADER"] = 1
	a0[1] = "HEADER"
	a0["BODY"] = 2
	a0[2] = "BODY"
	return undefined
}
function func_unknown_910272(a0)
{
	a0["COPY"] = 0
	a0[0] = "COPY"
	a0["DOWNLOAD"] = 1
	a0[1] = "DOWNLOAD"
	return undefined
}
function func_unknown_908556(a0)
{
	r0 = Scope[11]
	Scope[83][2] = a0
	r2 = Scope[1][1761]["getFileList"](Scope[83][2])
	r1 = r2[<invalid-map:70616d]
	return r1(func_unknown_908592)
}
function func_unknown_908592(a0)
{
	r1 = Scope[83]
	Scope[84][2] = null
	r5 = a0["url"]
	r3 = Scope[1][1758]["posix"]["basename"](r5)
	r2 = r3[<invalid-map:6c706572]
	r4 = //g
	r5 = "-"
	Scope[84][2] = r2(r4, r5)
	r0 = Scope[83][2]["assets"][<invalid-map:646e6966](func_unknown_908663)
	if (Scope[83][2]["assets"][<invalid-map:646e6966](func_unknown_908663) == null)
	{
		r3 = "Cannot find asset \""
		r3 = (r3 + String(Scope[84][2]))
		r3 = (r3 + "\" in:")
		r3 = (r3 + String(<invalid-map:4e4f534a[<invalid-map:69727473](Scope[83][2]["assets"], null, 2)))
		r4 = "ERR_UPDATER_ASSET_NOT_FOUND"
		throw Scope[1][1756]["newError"](r3, r4)
	}
	r4 = r0["url"]
	ACCU = Scope[1][1759][<undefined]
	{"url": <uninitialized_value, <invalid-map:6f666e69: <uninitialized_value}["url"] = new Scope[1][1759][<undefined](r4)
	{"url": <uninitialized_value, <invalid-map:6f666e69: <uninitialized_value}[<invalid-map:6f666e69] = a0
	return {"url": <uninitialized_value, <invalid-map:6f666e69: <uninitialized_value}
}
function func_unknown_908663(a0)
{
	ACCU = !(a0 == null)
	if (!(a0 == null))
	{
		r0 = a0["name"]
		ACCU = r0 === Scope[84][2]
	}
	return ACCU
}
function func_unknown_908445()
{
	r0 = this["computeGithubBasePath"]
	r2 = "/repos/"
	r3 = this["options"]
	r2 = (r2 + String(r3["owner"]))
	r2 = (r2 + "/")
	r3 = this["options"]
	r2 = (r2 + String(r3["repo"]))
	r2 = (r2 + "/releases")
	return r0(r2)
}
function func_unknown_907970(a0)
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r6 = this["updater"]
		r1 = r6["allowPrerelease"]
		r2 = this["basePath"]
		if (!r1)
		{
			r6 = String(r2)
			r2 = (r6 + "/latest")
		}
		r8 = this["baseUrl"]
		ACCU = Scope[1][1760]["newUrlFromBase"](r2, r8)
		r3 = Scope[1][1760]["newUrlFromBase"](r2, r8)
		r6 = <context>
		try
		{
			r9 = this["httpRequest"]
			r12 = this["configureHeaders"]
			r14 = "application/vnd.github.v3+json"
			r12 = r12(r14)
			r10 = this
			r11 = r3
			r13 = a0
			r10 = r9(r11, r12, r13)
			r9 = r0
			r9 = await r10
			r10 = _GeneratorGetResumeMode(r0)
			if (!r10 === 0)
			{
				throw r9
			}
			r4 = <invalid-map:4e4f534a[<invalid-map:73726170](r9)
			ACCU = r1
			if (r1)
			{
				r7 = r4[<invalid-map:646e6966]
				ACCU = r7(func_unknown_908222)
				if (!r7(func_unknown_908222))
				{
					ACCU = r4[0]
				}
			}
			else
			{
				ACCU = r4
			}
			r8 = ACCU
			r7 = r0
			ACCU = r8
			return r8
		}
		catch {}
		r7 = ACCU
		ACCU = null
		r7 = Scope[11]
		r9 = "Unable to find latest version on GitHub ("
		r9 = (r9 + String(r3))
		r9 = (r9 + "), please ensure a production release exists:")
		ACCU = Scope[85][2]["stack"]
		if (!Scope[85][2]["stack"])
		{
			ACCU = Scope[85][2]["message"]
		}
		r9 = (r9 + String(ACCU))
		r10 = "ERR_UPDATER_LATEST_VERSION_NOT_FOUND"
		throw Scope[1][1756]["newError"](r9, r10)
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_908222(a0)
{
	return a0["prerelease"]
}
function func_unknown_907887(a0)
{
	{"accept": <uninitialized_value, "authorization": <uninitialized_value}["accept"] = a0
	r1 = "token"
	{"accept": <uninitialized_value, "authorization": <uninitialized_value}["authorization"] = (r1 + String(this["token"]))
	return {"accept": <uninitialized_value, "authorization": <uninitialized_value}
}
function func_unknown_907811()
{
	r0 = this["configureHeaders"]
	r2 = "application/octet-stream"
	return r0(r2)
}
function func_unknown_907141()
{
	r6 = Scope[11]
	r7 = <closure>
	r8 = this
	ACCU = null
	Scope[86][2] = null
	r7 = <context>
	try
	{
		r1 = new Scope[1][1756]["CancellationToken"](Scope[11])
		r9 = this["getDefaultChannelName"]
		r9 = r9()
		Scope[86][2] = Scope[1][1760]["getChannelFilename"](r9)
		r8 = this["getLatestVersionInfo"]
		r9 = r8(r1)
		r8 = Scope[11]
		r8 = await r9
		r9 = _GeneratorGetResumeMode(Scope[11])
		if (!r9 === 0)
		{
			throw r8
		}
		r2 = r8
		r9 = r2["assets"]
		r8 = r9[<invalid-map:646e6966]
		r10 = func_unknown_907288
		r3 = r8(func_unknown_907288)
		if (r8(func_unknown_907288) == null)
		{
			r9 = "Cannot find"
			r9 = (r9 + String(Scope[86][2]))
			r9 = (r9 + " in the release")
			ACCU = r2["html_url"]
			if (!r2["html_url"])
			{
				ACCU = r2["name"]
			}
			r9 = (r9 + String(ACCU))
			r10 = "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND"
			throw Scope[1][1756]["newError"](r9, r10)
		}
		r9 = r3["url"]
		ACCU = Scope[1][1759][<undefined]
		r4 = new Scope[1][1759][<undefined](r9)
		ACCU = undefined
		r5 = undefined
		r8 = <context>
		try
		{
			r10 = this["httpRequest"]
			r13 = this["configureHeaders"]
			r15 = "application/octet-stream"
			r13 = r13(r15)
			r11 = this
			r12 = r4
			r14 = r1
			r11 = r10(r12, r13, r14)
			r10 = Scope[11]
			r10 = await r11
			r11 = _GeneratorGetResumeMode(Scope[11])
			ACCU = r11 === 0
			if (!r11 === 0)
			{
				throw r10
				r5 = Scope[1][1757][<invalid-map:64616f6c](r10)
			}
		}
		catch
		{
			r9 = ACCU
			ACCU = null
			r9 = Scope[86]
			if (Scope[87][2] instanceof Scope[1][1756]["HttpError"])
			ACCU = Scope[87][2]["statusCode"] === 404
				&& (Scope[87][2]["statusCode"] === 404)
			{
				r11 = "Cannot find"
				r11 = (r11 + String(Scope[86][2]))
				r11 = (r11 + " in the latest release artifacts (")
				r11 = (r11 + String(r4))
				r11 = (r11 + "):")
				ACCU = Scope[87][2]["stack"]
				if (!Scope[87][2]["stack"])
				{
					ACCU = Scope[87][2]["message"]
				}
				r11 = (r11 + String(ACCU))
				r12 = "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND"
				ACCU = Scope[1][1756]["newError"](r11, r12)
			}
			else
			{
				ACCU = Scope[87][2]
			}
			throw ACCU
		}
		r5["assets"] = r2["assets"]
		r8 = Scope[11]
		r9 = r5
		ACCU = r9
		return r9
	}
	catch {}
	r9 = ACCU
	r8 = Scope[11]
	return r9
}
function func_unknown_907288(a0)
{
	r0 = a0["name"]
	return r0 === Scope[86][2]
}
function func_unknown_907044(a0, a1)
{
	r2 = this
	r3 = a0
	r4 = a1
	r0 = Scope[11][2]["createRequestOptions"](r2, r3, r4)
	r0["redirect"] = "manual"
	return r0
}
function func_unknown_906958(a0, a1, a2, a3)
{
	r6 = "api.github.com"
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r7 = a3
	r8 = r0
	r4 = r10
	if (!r9)
	{
		ACCU = r8
		r4 = new r4(r5, r6, r7)
	}
	ACCU = this
	this = r4
	this["updater"] = a1
	this["token"] = a2
	return this
}
function func_unknown_906598()
{
	r3 = this["configuration"]
	r0 = r3["account"]
	r1 = r3["product"]
	r2 = r3["platform"]
	r3 = "Keygen (account:"
	r3 = (r3 + String(r0))
	r3 = (r3 + ", product:")
	r3 = (r3 + String(r1))
	r3 = (r3 + ", platform:")
	r3 = (r3 + String(r2))
	r3 = (r3 + ", channel:")
	r3 = (r3 + String(this["channel"]))
	return (r3 + ")")
}
function func_unknown_906544(a0)
{
	r2 = this["baseUrl"]
	return Scope[1][1755]["resolveFiles"](a0, r2)
}
function func_unknown_906043()
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = new Scope[1][1753]["CancellationToken"](r0)
		r7 = this["getCustomChannelName"]
		r9 = this["channel"]
		r7 = r7(r9)
		r2 = Scope[1][1754]["getChannelFilename"](r7)
		r8 = this["baseUrl"]
		r9 = this["updater"]
		r9 = r9["isAddNoCacheQuery"]
		r7 = r2
		ACCU = Scope[1][1754]["newUrlFromBase"](r7, r8, r9)
		r3 = Scope[1][1754]["newUrlFromBase"](r7, r8, r9)
		r6 = <context>
		try
		{
			r7 = this["httpRequest"]
			r8 = this
			r9 = r3
			r11 = r1
			r8 = r7(r9, {"Accept": "application/vnd.api+json", "Keygen-Version": "1.1"}, r11)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r4 = r7
			r8 = r4
			r9 = r2
			r10 = r3
			r8 = Scope[1][1755]["parseUpdateInfo"](r8, r9, r10)
			r7 = r0
			ACCU = r8
			return r8
		}
		catch {}
		r7 = ACCU
		ACCU = null
		r7 = Scope[1]
		r9 = "Unable to find latest version on"
		r10 = this["toString"]
		r9 = (r9 + String(r10()))
		r9 = (r9 + ", please ensure release exists:")
		ACCU = Scope[88][2]["stack"]
		if (!Scope[88][2]["stack"])
		{
			ACCU = Scope[88][2]["message"]
		}
		r9 = (r9 + String(ACCU))
		r10 = "ERR_UPDATER_LATEST_VERSION_NOT_FOUND"
		throw Scope[1][1753]["newError"](r9, r10)
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_905952()
{
	r0 = this["updater"]
	ACCU = r0["channel"]
	if (!r0["channel"])
	{
		r0 = this["configuration"]
		ACCU = r0["channel"]
		if (!r0["channel"])
		{
			ACCU = "stable"
		}
	}
	return ACCU
}
function func_unknown_905626(a0, a1, a2)
{
	r6 = { ...a2 }
	r6["isUseMultipleRangeRequest"] = false
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r7 = r0
	r5 = r9
	if (!r8)
	{
		ACCU = r7
		r5 = new r5(r6)
	}
	ACCU = this
	this = r5
	this["configuration"] = a0
	this["updater"] = a1
	this["defaultHostname"] = "api.keygen.sh"
	r4 = this["configuration"]
	ACCU = r4["host"]
	if (!r4["host"])
	{
		ACCU = this["defaultHostname"]
	}
	r2 = ACCU
	r6 = "https://"
	r6 = (r6 + String(r2))
	r6 = (r6 + "/v1/accounts/")
	r7 = this["configuration"]
	r6 = (r6 + String(r7["account"]))
	r6 = (r6 + "/artifacts?product=")
	r7 = this["configuration"]
	r6 = (r6 + String(r7["product"]))
	this["baseUrl"] = Scope[1][1754]["newBaseUrl"](r6)
	return this
}
function func_unknown_905058(a0, a1)
{
	r0 = String(this["basePath"])
	r0 = (r0 + "/download/")
	r0 = (r0 + String(a0))
	r0 = (r0 + "/")
	return (r0 + String(a1))
}
function func_unknown_904938(a0)
{
	r0 = Scope[1]
	Scope[89][2] = this
	Scope[89][3] = a0
	return Scope[1][1749]["resolveFiles"](Scope[89][3], Scope[89][2]["baseUrl"], func_unknown_904983)
}
function func_unknown_904983(a0)
{
	r3 = a0[<invalid-map:6c706572]
	r5 = //g
	r6 = "-"
	r3 = r3(r5, r6)
	return Scope[89][2]["getBaseDownloadPath"](Scope[89][3]["tag"], r3)
}
function func_unknown_904862()
{
	r0 = "/"
	r1 = this["options"]
	r0 = (r0 + String(r1["owner"]))
	r0 = (r0 + "/")
	r1 = this["options"]
	r0 = (r0 + String(r1["repo"]))
	return (r0 + "/releases")
}
function func_unknown_904321(a0)
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r1 = this["options"]
		if (r1["host"] == null)
		r5 = r1["host"]
		ACCU = r5 === "github.com"
			|| (r5 === "github.com")
		{
			r6 = String(this["basePath"])
			r6 = (r6 + "/latest")
			r7 = this["baseUrl"]
			ACCU = Scope[1][1748]["newUrlFromBase"](r6, r7)
		}
		else
		{
			r7 = this["computeGithubBasePath"]
			r9 = "/repos/"
			r9 = (r9 + String(r1["owner"]))
			r9 = (r9 + "/")
			r9 = (r9 + String(r1["repo"]))
			r9 = (r9 + "/releases")
			r6 = String(r7(r9))
			r6 = (r6 + "/latest")
			r7 = this["baseApiUrl"]
			ACCU = Scope[1][1747][<undefined]
			ACCU = new Scope[1][1747][<undefined](r6, r7)
		}
		r2 = ACCU
		r5 = <context>
		try
		{
			r6 = this["httpRequest"]
			r7 = this
			r8 = r2
			r10 = a0
			r7 = r6(r8, {"Accept": "application/json"}, r10)
			r6 = r0
			r6 = await r7
			r7 = _GeneratorGetResumeMode(r0)
			if (!r7 === 0)
			{
				throw r6
			}
			r3 = r6
			ACCU = r3 == null
			if (r3 == null)
			{
				ACCU = null
			}
			else
			{
				r6 = <invalid-map:4e4f534a[<invalid-map:73726170](r3)
				ACCU = r6["tag_name"]
			}
			r7 = ACCU
			r6 = r0
			ACCU = r7
			return r7
		}
		catch {}
		r6 = ACCU
		ACCU = null
		r6 = Scope[1]
		r8 = "Unable to find latest version on GitHub ("
		r8 = (r8 + String(r2))
		r8 = (r8 + "), please ensure a production release exists:")
		ACCU = Scope[90][2]["stack"]
		if (!Scope[90][2]["stack"])
		{
			ACCU = Scope[90][2]["message"]
		}
		r8 = (r8 + String(ACCU))
		r9 = "ERR_UPDATER_LATEST_VERSION_NOT_FOUND"
		throw Scope[1][1745]["newError"](r8, r9)
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
function func_unknown_902078()
{
	r25 = Scope[1]
	Scope[91][2] = this
	r26 = <closure>
	r27 = this
	r0 = this
	Scope[91][3] = null
	Scope[91][4] = null
	Scope[91][5] = null
	ACCU = null
	Scope[91][6] = null
	r26 = <context>
	try
	{
		Scope[91][3] = new Scope[1][1745]["CancellationToken"](r0)
		r30 = String(Scope[91][2]["basePath"])
		r30 = (r30 + ".atom")
		r29 = Scope[1][1748]["newUrlFromBase"](r30, Scope[91][2]["baseUrl"])
		r28 = Scope[91][2]["httpRequest"](r29, {"accept": "application/xml, application/atom+xml, text/xml, */*"}, Scope[91][3])
		r27 = r0
		r27 = await r28
		r28 = _GeneratorGetResumeMode(r0)
		if (!r28 === 0)
		{
			throw r27
		}
		r6 = r27
		r7 = Scope[1][1745]["parseXml"](r6)
		r27 = r7["element"]
		r29 = "entry"
		r31 = "No published versions on GitHub"
		r28 = r7
		r8 = r27(r29, false, r31)
		ACCU = null
		Scope[91][4] = null
		r27 = <context>
		try
		{
			ACCU = Scope[91][2]["updater"]["allowPrerelease"]
			if (Scope[91][2]["updater"]["allowPrerelease"])
			{
				if (Scope[91][2]["updater"] == null)
					|| (Scope[91][2]["updater"] == undefined)
				{
					ACCU = undefined
				}
				else
				{
					if (!Scope[91][2]["updater"]["channel"])
					{
						r29 = Scope[1][1746]
						r28 = Scope[1][1746]["prerelease"]
						r2 = Scope[1][1746]["prerelease"](Scope[91][2]["updater"]["currentVersion"])
						if (Scope[1][1746]["prerelease"](Scope[91][2]["updater"]["currentVersion"]) == null)
							|| (r2 == undefined)
						{
							ACCU = undefined
						}
						else
						{
							if (!r2[0])
							{
								r17 = null
								if (null == null)
								{
									r29 = Scope[1][1750]
									r31 = r8["element"]
									r33 = <invalid-map:6b6e696c
									r31 = r31(r33)
									r30 = r31["attribute"]
									r32 = <invalid-map:66657268
									r30 = r30(r32)
									r28 = Scope[1][1750]["exec"](r30)
									Scope[91][4] = r28[1]
								}
								else
								{
									r28 = r7["getElements"]
									r30 = "entry"
									r30 = r28(r30)
									r29 = GetIterator(r30)
									r28 = r29["next"]
									r30 = false
									ACCU = null
									r33 = null
									r34 = <context>
									try
									{
										while (true)
										{
											r30 = true
											r35 = r28()
											if (r35["done"]) break
											r35 = r35["value"]
											r30 = false
											r9 = r35
											r19 = r9
											r38 = r9["element"]
											r40 = <invalid-map:6b6e696c
											r38 = r38(r40)
											r37 = r38["attribute"]
											r39 = <invalid-map:66657268
											r37 = r37(r39)
											ACCU = Scope[None][1750]["exec"](r37)
											r20 = Scope[None][1750]["exec"](r37)
											if (Scope[None][1750]["exec"](r37) == null)
											{
												continue
												r21 = r20[1]
												r3 = Scope[None][1746]["prerelease"](r21)
												if (Scope[None][1746]["prerelease"](r21) == null)
													|| (r3 == undefined)
												{
													ACCU = undefined
												}
												else
												{
													if (!r3[0])
													{
														if (!!(r17))
														{
															r23 = ["alpha", "beta"][<invalid-map:6c636e69](r17)
															if (!(null === null))
															{
																r37 = String(null)
																r24 = !(["alpha", "beta"][<invalid-map:6c636e69](r37))
																if (r23)
																{
																	if (!r24)
																	{
																		if (!r17 === "beta")
																			|| (!null === "alpha")
																		{
																			Scope[91][4] = r21
																			break
																			if (!null) continue
																			if (!null === r17) continue
																			Scope[91][4] = r21
																			break
																			r32 = -1
																			r31 = -1
																		}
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
											r32 = ACCU
											r31 = 0
											r33 = null
										}
										if (!r30)
										{
											r35 = <context>
											try
											{
												if (!r29["return"] == undefined)
												{
													r36 = r29["return"]
													ACCU = r36()
												}
												catch {}
												if (r31 === 0)
												{
													ACCU = r33
													throw r32
												}
												else
												{
													r29 = Scope[91][2]["getLatestTagName"](Scope[91][3])
													r28 = r0
													r28 = await r29
													r29 = _GeneratorGetResumeMode(r0)
													if (!r29 === 0)
													{
														throw r28
														Scope[91][4] = r28
														r28 = r7["getElements"]
														r30 = "entry"
														r30 = r28(r30)
														r29 = GetIterator(r30)
														r28 = r29["next"]
														r30 = false
														ACCU = null
														r33 = null
														r34 = <context>
														try
														{
															while (true)
															{
																r30 = true
																r35 = r28()
																if (r35["done"]) break
																r35 = r35["value"]
																r30 = false
																r10 = r35
																r16 = r10
																r38 = r10["element"]
																r40 = <invalid-map:6b6e696c
																r38 = r38(r40)
																r37 = r38["attribute"]
																r39 = <invalid-map:66657268
																r37 = r37(r39)
																r35 = Scope[None][1750]["exec"](r37)
																r35 = r35[1]
																if (!r35 === Scope[91][4]) continue
																r8 = r16
																ACCU = r8
																break
																ACCU = -1
																r32 = -1
																r31 = -1
															}
															catch
															{
																r32 = ACCU
																r31 = 0
																r33 = null
															}
															if (!r30)
															{
																r35 = <context>
																try
																{
																	if (!r29["return"] == undefined)
																	{
																		r36 = r29["return"]
																		ACCU = r36()
																	}
																	catch {}
																	if (r31 === 0)
																	{
																		ACCU = r33
																		throw r32
																	}
																}
															}
														}
													}
												}
											}
										}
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
			r28 = ACCU
			ACCU = null
			r28 = Scope[91]
			r30 = "Cannot parse releases feed:"
			ACCU = Scope[92][2]["stack"]
			if (!Scope[92][2]["stack"])
			{
				ACCU = Scope[92][2]["message"]
			}
			r30 = (r30 + String(ACCU))
			r30 = (r30 + ",\nXML:\n")
			r30 = (r30 + String(r6))
			r31 = "ERR_UPDATER_INVALID_RELEASE_FEED"
			throw Scope[1][1745]["newError"](r30, r31)
		}
		if (Scope[91][4] == null)
		{
			r28 = "No published versions on GitHub"
			r29 = "ERR_UPDATER_NO_PUBLISHED_VERSIONS"
			throw Scope[1][1745]["newError"](r28, r29)
		}
		r11 = undefined
		Scope[91][5] = ""
		Scope[91][6] = ""
		ACCU = func_unknown_903370
		r27 = <context>
		try
		{
			r14 = Scope[91][2]["channel"]
			ACCU = Scope[91][2]["updater"]["allowPrerelease"]
			if (Scope[91][2]["updater"]["allowPrerelease"])
			{
				r4 = Scope[1][1746]["prerelease"](Scope[91][4])
				if (!Scope[1][1746]["prerelease"](Scope[91][4]) === null)
				{
					if (!(r4 === undefined))
					{
						if (r4[0])
						{
							r28 = Scope[91][2]["getCustomChannelName"]
							r5 = Scope[1][1746]["prerelease"](Scope[91][4])
							if (Scope[1][1746]["prerelease"](Scope[91][4]) == null)
								|| (r5 == undefined)
							{
								ACCU = undefined
							}
							else
							{
								r31 = r5[0]
								r30 = String(r31)
								r14 = Scope[91][2]["getCustomChannelName"](r30)
								r29 = func_unknown_903370(r14)
								r28 = r0
								r28 = await r29
								r29 = _GeneratorGetResumeMode(r0)
								if (!r29 === 0)
								{
									throw r28
									r11 = r28
									ACCU = r11
								}
							}
						}
					}
				}
			}
		}
		catch
		{
			r28 = ACCU
			ACCU = null
			r28 = Scope[91]
			r29 = Scope[91][2]["updater"]
			if (Scope[91][2]["updater"]["allowPrerelease"])
			{
				r30 = Scope[91][2]["getDefaultChannelName"]()
				r30 = func_unknown_903370(r30)
				r29 = r0
				r29 = await r30
				r30 = _GeneratorGetResumeMode(r0)
				if (!r30 === 0)
				{
					throw r29
				}
				r11 = r29
				ACCU = r11
			}
			else
			{
				throw Scope[93][2]
			}
			ACCU = Scope[91]
		}
		r28 = r11
		r13 = Scope[1][1749]["parseUpdateInfo"](r28, Scope[91][5], Scope[91][6])
		if (r13["releaseName"] == null)
		{
			r28 = r8["elementValueOrEmpty"]
			r30 = <undefined
			ACCU = r28(r30)
			r28 = r28(r30)
			r13["releaseName"] = ACCU
			ACCU = r28
		}
		if (r13["releaseNotes"] == null)
		{
			r31 = r7
			r32 = r8
			r28 = Scope[1][1752](Scope[91][2]["updater"]["currentVersion"], Scope[91][2]["updater"]["fullChangelog"], r31, r32)
			r13["releaseNotes"] = Scope[1][1752](Scope[91][2]["updater"]["currentVersion"], Scope[91][2]["updater"]["fullChangelog"], r31, r32)
			ACCU = r28
		}
		{"tag": <uninitialized_value}["tag"] = Scope[91][4]
		r29 = r13
		ACCU = _CopyDataProperties({"tag": <uninitialized_value}, r29)
		r27 = r0
		ACCU = {"tag": <uninitialized_value}
		return {"tag": <uninitialized_value}
	}
	catch {}
	r28 = ACCU
	r27 = r0
	return r28
}
function func_unknown_903370(a0)
{
	r2 = <closure>
	r3 = this
	r1 = ACCU
	r2 = <context>
	try
	{
		r3 = Scope[1][1748]["getChannelFilename"](a0)
		ACCU = Scope[91][5]
		Scope[91][5] = r3
		r6 = String(Scope[91][4])
		r4 = Scope[91][2]["getBaseDownloadPath"](r6, Scope[91][5])
		r3 = Scope[1][1748]["newUrlFromBase"](r4, Scope[91][2]["baseUrl"])
		ACCU = Scope[91][6]
		Scope[91][6] = r3
		r4 = Scope[91][2]
		ACCU = Scope[91][2]["createRequestOptions"](Scope[91][6])
		r0 = Scope[91][2]["createRequestOptions"](Scope[91][6])
		r3 = <context>
		try
		{
			r5 = Scope[91][2]["executor"]["request"](r0, Scope[91][3])
			r4 = r1
			r4 = await r5
			r5 = _GeneratorGetResumeMode(r1)
			if (!r5 === 0)
			{
				throw r4
			}
			r5 = r4
			r4 = r1
			ACCU = r5
			return r5
		}
		catch {}
		r4 = ACCU
		ACCU = null
		r4 = Scope[91]
		if (Scope[94][2] instanceof Scope[1][1745]["HttpError"])
		ACCU = Scope[94][2]["statusCode"] === 404
			&& (Scope[94][2]["statusCode"] === 404)
		{
			r6 = "Cannot find"
			r6 = (r6 + String(Scope[91][5]))
			r6 = (r6 + " in the latest release artifacts (")
			r6 = (r6 + String(Scope[91][6]))
			r6 = (r6 + "):")
			ACCU = Scope[94][2]["stack"]
			if (!Scope[94][2]["stack"])
			{
				ACCU = Scope[94][2]["message"]
			}
			r6 = (r6 + String(ACCU))
			r7 = "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND"
			ACCU = Scope[1][1745]["newError"](r6, r7)
		}
		else
		{
			ACCU = Scope[94][2]
		}
		throw ACCU
	}
	catch {}
	r4 = ACCU
	r3 = r1
	return r4
}
function func_unknown_901929()
{
	r1 = this["updater"]
	ACCU = r1["channel"]
	if (!r1["channel"])
	{
		r1 = this["options"]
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
function func_unknown_901856(a0, a1, a2)
{
	r6 = "github.com"
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r5 = a0
	r7 = a2
	r8 = r0
	r4 = r10
	if (!r9)
	{
		ACCU = r8
		r4 = new r4(r5, r6, r7)
	}
	ACCU = this
	this = r4
	this["options"] = a0
	this["updater"] = a1
	return this
}
function func_unknown_901698(a0)
{
	r1 = this["options"]
	r0 = r1["host"]
	if (r1["host"])
	ACCU = ["github.com", "api.github.com"][<invalid-map:6c636e69](r0)
		&& (!["github.com", "api.github.com"][<invalid-map:6c636e69](r0))
	{
		r1 = "/api/v3"
		ACCU = (r1 + String(a0))
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_901456(a0, a1, a2)
{
	r6 = { ...a2 }
	r6["isUseMultipleRangeRequest"] = false
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r7 = r0
	r5 = r9
	if (!r8)
	{
		ACCU = r7
		r5 = new r5(r6)
	}
	ACCU = this
	this = r5
	this["options"] = a0
	r6 = Scope[1][1745]["githubUrl"](a0, a1)
	this["baseUrl"] = Scope[1][1748]["newBaseUrl"](r6)
	ACCU = a1 === "github.com"
	if (a1 === "github.com")
	{
		ACCU = "api.github.com"
	}
	else
	{
		ACCU = a1
	}
	r2 = ACCU
	r6 = Scope[1][1745]["githubUrl"](a0, r2)
	this["baseApiUrl"] = Scope[1][1748]["newBaseUrl"](r6)
	return this
}
function func_unknown_901087()
{
	r2 = this["configuration"]
	r0 = r2["owner"]
	r1 = r2["slug"]
	r2 = "Bitbucket (owner:"
	r2 = (r2 + String(r0))
	r2 = (r2 + ", slug:")
	r2 = (r2 + String(r1))
	r2 = (r2 + ", channel:")
	r2 = (r2 + String(this["channel"]))
	return (r2 + ")")
}
function func_unknown_901033(a0)
{
	r2 = this["baseUrl"]
	return Scope[1][1744]["resolveFiles"](a0, r2)
}
function func_unknown_900584()
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = new Scope[1][1742]["CancellationToken"](r0)
		r7 = this["getCustomChannelName"]
		r9 = this["channel"]
		r7 = r7(r9)
		r2 = Scope[1][1743]["getChannelFilename"](r7)
		r8 = this["baseUrl"]
		r9 = this["updater"]
		r9 = r9["isAddNoCacheQuery"]
		r7 = r2
		ACCU = Scope[1][1743]["newUrlFromBase"](r7, r8, r9)
		r3 = Scope[1][1743]["newUrlFromBase"](r7, r8, r9)
		r6 = <context>
		try
		{
			r7 = this["httpRequest"]
			r10 = undefined
			r8 = this
			r9 = r3
			r11 = r1
			r8 = r7(r9, r10, r11)
			r7 = r0
			r7 = await r8
			r8 = _GeneratorGetResumeMode(r0)
			if (!r8 === 0)
			{
				throw r7
			}
			r4 = r7
			r8 = r4
			r9 = r2
			r10 = r3
			r8 = Scope[1][1744]["parseUpdateInfo"](r8, r9, r10)
			r7 = r0
			ACCU = r8
			return r8
		}
		catch {}
		r7 = ACCU
		ACCU = null
		r7 = Scope[1]
		r9 = "Unable to find latest version on"
		r10 = this["toString"]
		r9 = (r9 + String(r10()))
		r9 = (r9 + ", please ensure release exists:")
		ACCU = Scope[95][2]["stack"]
		if (!Scope[95][2]["stack"])
		{
			ACCU = Scope[95][2]["message"]
		}
		r9 = (r9 + String(ACCU))
		r10 = "ERR_UPDATER_LATEST_VERSION_NOT_FOUND"
		throw Scope[1][1742]["newError"](r9, r10)
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
