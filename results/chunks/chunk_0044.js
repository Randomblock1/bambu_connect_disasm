function func_unknown_970591(a0)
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
	this["name"] = "BodyTimeoutError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Body Timeout Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_BODY_TIMEOUT"
	return this
}
function func_unknown_970434(a0)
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
	this["name"] = "HeadersOverflowError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Headers Overflow Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_HEADERS_OVERFLOW"
	return this
}
function func_unknown_970280(a0)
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
	this["name"] = "HeadersTimeoutError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Headers Timeout Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_HEADERS_TIMEOUT"
	return this
}
function func_unknown_970126(a0)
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
	this["name"] = "ConnectTimeoutError"
	ACCU = a0
	r3 = this
	if (!a0)
	{
		ACCU = "Connect Timeout Error"
	}
	r3["message"] = ACCU
	this["code"] = "UND_ERR_CONNECT_TIMEOUT"
	return this
}
function func_unknown_970036(a0)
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
	this["name"] = "UndiciError"
	this["code"] = "UND_ERR"
	return this
}
function func_unknown_967611()
{
	r2 = Scope[1][1838]["ac1"]()
	r0 = r2["app_key"]
	r1 = r2["random_key"]
	{"encAppKey": <uninitialized_value, "aes256": <uninitialized_value}["encAppKey"] = r0
	{"encAppKey": <uninitialized_value, "aes256": <uninitialized_value}["aes256"] = r1
	return {"encAppKey": <uninitialized_value, "aes256": <uninitialized_value}
}
function func_unknown_967578()
{
	r0 = this["appCert"]
	r0 = r0["crl"]
	return r0[0]
}
function func_unknown_967461()
{
	r1 = this[<undefined]
	r1 = r1["X509Certificate"]
	r2 = this["appCert"]
	r2 = r2["cert"]
	ACCU = r1
	r0 = new r1(r2)
	r1 = String(r0["issuer"])
	r1 = (r1 + ":")
	r3 = r0["serialNumber"]
	r2 = r3[<invalid-map:6f4c6f74]
	return (r1 + String(r2()))
}
function func_unknown_967343()
{
	r1 = this[<undefined]
	r1 = r1["X509Certificate"]
	r2 = this["appCert"]
	r2 = r2["cert"]
	ACCU = r1
	r0 = new r1(r2)
	r3 = r0["serialNumber"]
	r2 = r3[<invalid-map:6f4c6f74]
	r1 = String(r2())
	return (r1 + String(r0["issuer"]))
}
function func_unknown_967311()
{
	r0 = this["appCert"]
	return r0["cert"]
}
function func_unknown_967288(a0)
{
	return Scope[1][1838]["pe1"](a0)
}
function func_unknown_967219(a0)
{
	r2 = a0["key"]
	ACCU = Scope[1][1838]["up1"](r2)
	r0 = this["appCert"]
	r0["cert"] = a0["cert"]
	r0 = this["appCert"]
	r0["crl"] = a0["crl"]
	return undefined
}
function func_unknown_966999(a0, a1)
{
	r3 = this["deviceCerts"]
	r2 = r3["get"]
	r0 = r2(a0)
	if (!r2(a0))
	{
		return a1
	}
	r2 = this[<undefined]
	r2 = r2["X509Certificate"]
	ACCU = r2
	r1 = new r2(r0)
	r4 = this[<undefined]
	r3 = r4["publicEncrypt"]
	{"key": <uninitialized_value, "padding": <uninitialized_value}["key"] = r1["publicKey"]
	r6 = this[<undefined]
	r6 = r6["constants"]
	{"key": <uninitialized_value, "padding": <uninitialized_value}["padding"] = r6["RSA_PKCS1_PADDING"]
	r3 = r3({"key": <uninitialized_value, "padding": <uninitialized_value}, a1)
	r2 = r3["toString"]
	r4 = "base64"
	return r2(r4)
}
function func_unknown_966775(a0, a1)
{
	r3 = this["deviceCerts"]
	r2 = r3["get"]
	if (!r2(a0))
	{
		return a1
	}
	r0 = <invalid-map:4e4f534a[<invalid-map:69727473](a1)
	r1 = Scope[1][1838]["s1"](r0)
	r2 = { ...a1 }
	{"sign_ver": "v1.0", "sign_alg": "RSA_SHA256", "sign_string": <uninitialized_value, "cert_id": <uninitialized_value, "payload_len": <uninitialized_value}["sign_string"] = r1
	r4 = this["gcid"]
	{"sign_ver": "v1.0", "sign_alg": "RSA_SHA256", "sign_string": <uninitialized_value, "cert_id": <uninitialized_value, "payload_len": <uninitialized_value}["cert_id"] = r4()
	r5 = new <undefined(r0)
	r4 = r5["encode"]
	r4 = r4(r0)
	{"sign_ver": "v1.0", "sign_alg": "RSA_SHA256", "sign_string": <uninitialized_value, "cert_id": <uninitialized_value, "payload_len": <uninitialized_value}["payload_len"] = r4["length"]
	r2["header"] = {"sign_ver": "v1.0", "sign_alg": "RSA_SHA256", "sign_string": <uninitialized_value, "cert_id": <uninitialized_value, "payload_len": <uninitialized_value}
	return r2
}
function func_unknown_966741(a0, a1)
{
	r1 = this["deviceCerts"]
	r0 = r1["set"]
	ACCU = r0(a0, a1)
	return undefined
}
function func_unknown_966464()
{
	Scope[68][2] = this
	r3 = "mainBridge"
	ACCU = Scope[1][7](Scope[68][2], r3)
	r3 = <undefined
	ACCU = Scope[1][7](Scope[68][2], r3)
	r3 = "deviceCerts"
	r4 = new Map(Scope[1])
	ACCU = Scope[1][7](Scope[68][2], r3, r4)
	r3 = "appCert"
	ACCU = Scope[1][7](Scope[68][2], r3, Scope[1][1839])
	Scope[68][2][<undefined] = process["report"]["sec"][<undefined]
	Scope[68][2]["mainBridge"] = process["report"]["sec"]["mainBridge"]
	r3 = "isAppCertInstalled"
	ACCU = Scope[68][2]["mainBridge"]["handle"](r3, func_unknown_966688)
	return undefined
}
function func_unknown_966688(a0)
{
	r2 = a0["certIds"]
	r1 = r2[<invalid-map:6c636e69]
	r3 = Scope[68][2]["gcid"]()
	{"installed": <uninitialized_value}["installed"] = r1(r3)
	return {"installed": <uninitialized_value}
}
function func_unknown_961962(a0)
{
	r1 = this["api"]
	r0 = r1["cuckooApple"]
	return r0(a0)
}
function func_unknown_961903()
{
	r2 = this["api"]
	r1 = r2["cuckooOrange"]
	r0 = r1()
	return <invalid-map:4e4f534a[<invalid-map:73726170](r0)
}
function func_unknown_961862(a0)
{
	r1 = this["api"]
	r0 = r1["cuckooShelling"]
	return r0(a0)
}
function func_unknown_961822(a0)
{
	r1 = this["api"]
	r0 = r1["cuckooMagpieS"]
	return r0(a0)
}
function func_unknown_961702()
{
	r2 = "api"
	ACCU = Scope[1][7](this, r2)
	r0 = <context>
	try
	{
		r4 = "electron_common_cuckoo"
		this["api"] = process[Scope[1][1837]](r4)
	}
	catch
	{
		ACCU = null
		r3 = {}
		{"get": <uninitialized_value}["get"] = func_unknown_961804
		ACCU = Proxy
		this["api"] = new Proxy(r3, {"get": <uninitialized_value})
	}
	return undefined
}
function func_unknown_961804()
{
	return func_unknown_961808
}
function func_unknown_961808()
{
	return "\"\""
}
function func_unknown_939222()
{
	r5 = <closure>
	r6 = this
	r0 = ACCU
	r5 = <context>
	try
	{
		r1 = this["blockAwareFileInfo"]
		r2 = r1["size"]
		r3 = (r2 - (r1["blockMapSize"] + 4))
		r7 = this["readRemoteBytes"]
		r10 = (r2 - 1)
		r8 = r7(r3, r10)
		r7 = r0
		r6 = this
		r7 = await r8
		r8 = _GeneratorGetResumeMode(r0)
		if (!r8 === 0)
		{
			throw r7
		}
		r6["fileMetadataBuffer"] = r7
		r8 = this["fileMetadataBuffer"]
		r7 = r8[<invalid-map:63696c73]
		r10 = this["fileMetadataBuffer"]
		r10 = (r10["length"] - 4)
		r7 = r7(0, r10)
		r4 = Scope[1][1805](r7)
		r6 = this["doDownload"]
		r9 = this["options"]
		r9 = r9["oldFile"]
		r9 = Scope[1][1806](r9)
		r8 = r0
		r7 = this
		r8 = await r9
		r9 = _GeneratorGetResumeMode(r0)
		if (!r9 === 0)
		{
			throw r8
		}
		r7 = r6(r8, r4)
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r7 = undefined
		r6 = r0
		return r7
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_939165()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_924171(a0, a1)
{
	r0 = this["doDownload"]
	return r0(a0, a1)
}
function func_unknown_924120()
{
	//FindNonDefaultConstructorOrConstruct
	r2 = <closure>
	r3 = r0
	r4 = r6
	if (!r5)
	{
		//ConstructForwardAllArgs
		r4 = r3
	}
	return r4
}
function func_unknown_923524(a0, a1)
{
	r0 = Scope[1]
	Scope[69][2] = this
	Scope[69][4] = a0
	Scope[69][3] = a1
	ACCU = Promise
	return new Promise(func_unknown_923549)
}
function func_unknown_923549(a0, a1)
{
	r1 = Scope[69]
	Scope[70][3] = a0
	Scope[70][2] = a1
	r0 = Scope[69][2]["httpExecutor"]["createRequest"](Scope[69][4], func_unknown_923599)
	ACCU = Scope[69][2]["httpExecutor"]["addErrorAndTimeoutHandlers"](r0, Scope[70][2])
	r2 = r0["end"]
	ACCU = r2()
	return undefined
}
function func_unknown_923599(a0)
{
	if (Scope[1][1793]["checkIsRangesSupported"](a0, Scope[70][2]))
	{
		r0 = a0["on"]
		r2 = "error"
		ACCU = r0(r2, Scope[70][2])
		r0 = a0["on"]
		r2 = "aborted"
		ACCU = r0(r2, func_unknown_923671)
		r0 = a0["on"]
		r2 = "data"
		ACCU = r0(r2, Scope[69][3])
		r0 = a0["on"]
		r2 = "end"
		ACCU = r0(r2, func_unknown_923760)
	}
	return undefined
}
function func_unknown_923760()
{
	return Scope[70][3]()
}
function func_unknown_923671()
{
	r2 = "response has been aborted by the server"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[70][2](r1)
	return undefined
}
function func_unknown_923247(a0, a1)
{
	r2 = Scope[1]
	r3 = <closure>
	r4 = this
	Scope[71][2] = null
	ACCU = null
	Scope[71][3] = null
	r3 = <context>
	try
	{
		r6 = (a1 + 1)
		r6 = (r6 - a0)
		Scope[71][2] = Buffer["allocUnsafe"](r6)
		r4 = this["createRequestOptions"]
		r1 = r4()
		r4 = r1["headers"]
		r5 = "bytes="
		r5 = (r5 + String(a0))
		r5 = (r5 + "-")
		r4["range"] = (r5 + String(a1))
		Scope[71][3] = 0
		r4 = this["request"]
		r5 = r4(r1, func_unknown_923383)
		r4 = Scope[1]
		r4 = await r5
		r5 = _GeneratorGetResumeMode(Scope[1])
		if (!r5 === 0)
		{
			throw r4
		}
		if (!Scope[71][3] === Scope[71][2]["length"])
		{
			r5 = "Received data length"
			r5 = (r5 + String(Scope[71][3]))
			r5 = (r5 + " is not equal to expected")
			r5 = (r5 + String(Scope[71][2]["length"]))
			ACCU = Error
			throw new Error(r5)
		}
		r4 = Scope[1]
		ACCU = Scope[71][2]
		return Scope[71][2]
	}
	catch {}
	r5 = ACCU
	r4 = Scope[1]
	return r5
}
function func_unknown_923383(a0)
{
	r0 = a0["copy"]
	ACCU = r0(Scope[71][2], Scope[71][3])
	Scope[71][3] = (Scope[71][3] + a0["length"])
	return undefined
}
function func_unknown_921112(a0, a1)
{
	r2 = Scope[1]
	Scope[72][2] = this
	Scope[72][4] = a0
	Scope[72][3] = a1
	r3 = <closure>
	r4 = this
	r0 = a1
	Scope[72][5] = null
	ACCU = null
	Scope[72][6] = null
	r3 = <context>
	try
	{
		r6 = "r"
		r5 = Scope[1][1788][<undefined](Scope[72][2]["options"]["oldFile"], r6)
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		Scope[72][5] = r4
		{"descriptor": <uninitialized_value, "path": <uninitialized_value}["descriptor"] = Scope[72][5]
		{"descriptor": <uninitialized_value, "path": <uninitialized_value}["path"] = Scope[72][2]["options"]["oldFile"]
		ACCU = Scope[72][3][<invalid-map:68737570]({"descriptor": <uninitialized_value, "path": <uninitialized_value})
		r6 = "w"
		r5 = Scope[1][1788][<undefined](Scope[72][2]["options"]["newFile"], r6)
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r1 = r4
		{"descriptor": <uninitialized_value, "path": <uninitialized_value}["descriptor"] = r1
		{"descriptor": <uninitialized_value, "path": <uninitialized_value}["path"] = Scope[72][2]["options"]["newFile"]
		ACCU = Scope[72][3][<invalid-map:68737570]({"descriptor": <uninitialized_value, "path": <uninitialized_value})
		{"fd": <uninitialized_value}["fd"] = r1
		Scope[72][6] = Scope[1][1789]["createWriteStream"](Scope[72][2]["options"]["newFile"], {"fd": <uninitialized_value})
		ACCU = Promise
		r5 = new Promise(func_unknown_921398)
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = undefined
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_921398(a0, a1)
{
	r11 = Scope[72]
	Scope[73][3] = a0
	Scope[73][2] = a1
	Scope[73][4] = null
	Scope[73][5] = null
	Scope[73][6] = null
	Scope[73][7] = null
	Scope[73][8] = null
	Scope[73][9] = null
	Scope[73][10] = null
	r0 = []
	Scope[73][4] = undefined
	if (!Scope[72][2]["options"]["isUseMultipleRangeRequest"])
	{
		r12 = Scope[72][2]["options"]
		if (Scope[72][2]["options"]["onProgress"])
		{
			r6 = []
			r7 = 0
			r13 = GetIterator(Scope[72][4])
			r12 = r13["next"]
			r14 = false
			ACCU = null
			r17 = null
			r18 = <context>
			try
			{
				while (true)
				{
					r14 = true
					r19 = r12()
					if (r19["done"]) break
					r19 = r19["value"]
					r14 = false
					r2 = r19
					r10 = r2
					r19 = r19["kind"]
					if (!r19 === Scope[1][1792]["OperationKind"]["DOWNLOAD"]) continue
					r19 = r6[<invalid-map:68737570]
					r21 = r10["end"]
					r21 = (r21 - r10["start"])
					ACCU = r19(r21)
					r20 = r10["end"]
					ACCU = (r7 + (r20 - r10["start"]))
					r19 = r7
					r7 = (r7 + (r20 - r10["start"]))
				}
				ACCU = -1
				r16 = -1
				r15 = -1
			}
			catch
			{
				r16 = ACCU
				r15 = 0
				r17 = null
			}
			if (!r14)
			{
				r19 = <context>
				try
				{
					if (!r13["return"] == undefined)
					{
						r20 = r13["return"]
						ACCU = r20()
					}
					catch {}
				}
			}
			if (r15 === 0)
			{
				ACCU = r17
				throw r16
			}
			{"expectedByteCounts": <uninitialized_value, "grandTotal": <uninitialized_value}["expectedByteCounts"] = r6
			{"expectedByteCounts": <uninitialized_value, "grandTotal": <uninitialized_value}["grandTotal"] = r7
			ACCU = Scope[1][1794]["ProgressDifferentialDownloadCallbackTransform"]
			Scope[73][4] = new Scope[1][1794]["ProgressDifferentialDownloadCallbackTransform"]({"expectedByteCounts": <uninitialized_value, "grandTotal": <uninitialized_value}, Scope[72][2]["options"]["cancellationToken"], Scope[72][2]["options"]["onProgress"])
			r12 = r0[<invalid-map:68737570]
			ACCU = r12(Scope[73][4])
		}
	}
	ACCU = Scope[1][1787]["DigestTransform"]
	Scope[73][5] = new Scope[1][1787]["DigestTransform"](Scope[72][2]["blockAwareFileInfo"]["sha512"])
	Scope[73][5]["isValidateOnEnd"] = false
	r12 = r0[<invalid-map:68737570]
	ACCU = r12(Scope[73][5])
	r14 = "finish"
	r15 = func_unknown_921880
	ACCU = Scope[72][6]["on"](r14, func_unknown_921880)
	r12 = r0[<invalid-map:68737570]
	ACCU = r12(Scope[72][6])
	r1 = null
	r13 = GetIterator(r0)
	r12 = r13["next"]
	r14 = false
	ACCU = null
	r17 = null
	r18 = <context>
	try
	{
		while (true)
		{
			r14 = true
			r19 = r12()
			if (r19["done"]) break
			r19 = r19["value"]
			r14 = false
			r3 = r19
			r5 = r3
			r19 = r5["on"]
			r21 = "error"
			ACCU = r19(r21, Scope[73][2])
			if (r1 == null)
			{
				r1 = r5
				ACCU = r1
				continue
				r19 = r1["pipe"]
				r1 = r19(r5)
			}
			ACCU = -1
			r16 = -1
			r15 = -1
		}
	}
	catch
	{
		r16 = ACCU
		r15 = 0
		r17 = null
	}
	if (!r14)
	{
		r19 = <context>
		try
		{
			if (!r13["return"] == undefined)
			{
				r20 = r13["return"]
				ACCU = r20()
			}
			catch {}
		}
	}
	if (r15 === 0)
	{
		ACCU = r17
		throw r16
	}
	Scope[73][6] = r0[0]
	Scope[73][7] = undefined
	if (Scope[72][2]["options"]["isUseMultipleRangeRequest"])
	{
		Scope[73][7] = Scope[1][1793]["executeTasksUsingMultipleRangeRequests"](Scope[72][2], Scope[72][4], Scope[73][6], Scope[72][5], Scope[73][2])
		ACCU = Scope[73][7](0)
		return undefined
	}
	Scope[73][8] = 0
	Scope[73][9] = null
	r14 = "Differential download:"
	r14 = (r14 + String(Scope[72][2]["options"]["newUrl"]))
	ACCU = Scope[72][2]["logger"][<invalid-map:6f666e69](r14)
	Scope[73][10] = Scope[72][2]["createRequestOptions"]()
	Scope[73][10]["redirect"] = "manual"
	Scope[73][7] = func_unknown_922317
	ACCU = Scope[73][7](0)
	return undefined
}
function func_unknown_922317(a0)
{
	r4 = Scope[73]
	Scope[74][2] = a0
	Scope[74][3] = null
	if (Scope[74][2] >= Scope[72][4]["length"])
	{
		if (!(Scope[72][2]["fileMetadataBuffer"] == null))
		{
			ACCU = Scope[73][6][<undefined](Scope[72][2]["fileMetadataBuffer"])
		}
		ACCU = Scope[73][6]["end"]()
		return undefined
	}
	r6 = Number(Scope[74][2])
	Number(Scope[74][2])++
	Scope[74][2] = Number(Scope[74][2])
	r2 = Scope[72][4][r6]
	r5 = Scope[72][4][r6]["kind"]
	if (r5 === Scope[1][1792]["OperationKind"]["COPY"])
	{
		if (Scope[73][4])
		{
			ACCU = Scope[73][4]["beginFileCopy"]()
		}
		r6 = r2
		ACCU = Scope[1][1790]["copyData"](r6, Scope[73][6], Scope[72][5], Scope[73][2], func_unknown_922519)
		return undefined
	}
	r5 = "bytes="
	r5 = (r5 + String(r2["start"]))
	r5 = (r5 + "-")
	r3 = (r5 + String((r2["end"] - 1)))
	Scope[73][10]["headers"]["range"] = r3
	if (Scope[72][2]["logger"] == null)
	ACCU = Scope[72][2]["logger"]
		|| (Scope[72][2]["logger"] == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[72][2]["logger"][<invalid-map:75626564]
	}
	r1 = ACCU
	if (!ACCU === null)
	{
		if (!r1 === undefined)
		{
			r5 = r1[<invalid-map:6c6c6163]
			r8 = "download range:"
			r8 = (r8 + String(r3))
			ACCU = r5(Scope[72][2]["logger"], r8)
		}
	}
	if (Scope[73][4])
	{
		ACCU = Scope[73][4]["beginRangeDownload"]()
	}
	Scope[74][3] = Scope[72][2]["httpExecutor"]["createRequest"](Scope[73][10], func_unknown_922767)
	r7 = "redirect"
	ACCU = Scope[74][3]["on"](r7, func_unknown_923040)
	ACCU = Scope[72][2]["httpExecutor"]["addErrorAndTimeoutHandlers"](Scope[74][3], Scope[73][2])
	ACCU = Scope[74][3]["end"]()
	return undefined
}
function func_unknown_923040(a0, a1, a2)
{
	r2 = "Redirect to"
	r2 = (r2 + String(Scope[1][1796](a2)))
	ACCU = Scope[72][2]["logger"][<invalid-map:6f666e69](r2)
	ACCU = Scope[73][9]
	Scope[73][9] = a2
	ACCU = Scope[1][1791][<undefined]
	r1 = new Scope[1][1791][<undefined](Scope[73][9])
	ACCU = Scope[1][1787]["configureRequestUrl"](r1, Scope[73][10])
	ACCU = Scope[74][3]["followRedirect"]()
	return undefined
}
function func_unknown_922767(a0)
{
	r0 = a0["on"]
	r2 = "error"
	ACCU = r0(r2, Scope[73][2])
	r0 = a0["on"]
	r2 = "aborted"
	ACCU = r0(r2, func_unknown_922802)
	r0 = a0["statusCode"]
	if (r0 >= 400)
	{
		r1 = Scope[1][1787]["createHttpError"](a0)
		ACCU = Scope[73][2](r1)
	}
	r0 = a0["pipe"]
	ACCU = r0(Scope[73][6], {"end": <false})
	r0 = a0["once"]
	r2 = "end"
	ACCU = r0(r2, func_unknown_922945)
	return undefined
}
function func_unknown_922945()
{
	if (Scope[73][4])
	{
		ACCU = Scope[73][4]["endRangeDownload"]()
	}
	Scope[73][8]++
	Scope[73][8] = Scope[73][8]
	if (Scope[73][8] === 100)
	{
		Scope[73][8] = 0
		ACCU = <undefined(func_unknown_923000, 1000)
	}
	else
	{
		ACCU = Scope[73][7](Scope[74][2])
	}
	return undefined
}
function func_unknown_923000()
{
	return Scope[73][7](Scope[74][2])
}
function func_unknown_922802()
{
	r2 = "response has been aborted by the server"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[73][2](r1)
	return undefined
}
function func_unknown_922519()
{
	return Scope[73][7](Scope[74][2])
}
function func_unknown_921880()
{
	ACCU = Scope[72][6][<undefined](func_unknown_921893)
	return undefined
}
function func_unknown_921893()
{
	ACCU = Scope[72][3][<invalid-map:696c7073](1, 1)
	r0 = <context>
	try
	{
		ACCU = Scope[73][5][<invalid-map:696c6176]()
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[73]
		ACCU = Scope[73][2](Scope[75][2])
		return undefined
	}
	r1 = undefined
	ACCU = Scope[73][3](r1)
	return undefined
}
function func_unknown_920789(a0)
{
	r0 = Scope[1]
	Scope[76][2] = this
	Scope[76][3] = null
	Scope[76][4] = null
	Scope[76][3] = []
	Scope[76][4] = func_unknown_920806
	r3 = Scope[76][2]["doDownloadFile"](a0, Scope[76][3])
	r2 = r3["then"]
	r2 = r2(Scope[76][4])
	r1 = r2[<invalid-map:63746163]
	return r1(func_unknown_920975)
}
function func_unknown_920975(a0)
{
	r0 = Scope[76]
	Scope[77][2] = a0
	r3 = Scope[76][4]()
	r2 = r3[<invalid-map:63746163]
	r2 = r2(func_unknown_920988)
	r1 = r2["then"]
	return r1(func_unknown_921076)
}
function func_unknown_921076()
{
	throw Scope[77][2]
}
function func_unknown_920988(a0)
{
	try
	{
		r3 = "cannot close files:"
		r3 = (r3 + String(a0))
		ACCU = Scope[76][2]["logger"]["error"](r3)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
		try
		{
		}
		catch
		{
			ACCU = null
			ACCU = <context>
		}
	}
	throw Scope[77][2]
}
function func_unknown_920806()
{
	r2 = Scope[76][3][<invalid-map:70616d](func_unknown_920828)
	return Promise[<invalid-map:6c6c61](r2)
}
function func_unknown_920828(a0)
{
	r0 = Scope[76]
	Scope[78][2] = a0
	r2 = Scope[1][1788][<undefined](Scope[78][2]["descriptor"])
	r1 = r2[<invalid-map:63746163]
	return r1(func_unknown_920864)
}
function func_unknown_920864(a0)
{
	r2 = "cannot close file \""
	r2 = (r2 + String(Scope[78][2]["path"]))
	r2 = (r2 + "\":")
	r2 = (r2 + String(a0))
	ACCU = Scope[76][2]["logger"]["error"](r2)
	return undefined
}
function func_unknown_920132(a0, a1)
{
	r9 = a0["version"]
	if (!r9 === a1["version"])
	{
		r10 = "version is different ("
		r10 = (r10 + String(a0["version"]))
		r10 = (r10 + " -")
		r10 = (r10 + String(a1["version"]))
		r10 = (r10 + "), full download is required")
		ACCU = Error
		throw new Error(r10)
	}
	r0 = this["logger"]
	r10 = a0
	r11 = a1
	r12 = r0
	r1 = Scope[1][1792]["computeOperations"](r10, r11, r12)
	if (!(r0[<invalid-map:75626564] == null))
	{
		r9 = r0[<invalid-map:75626564]
		r13 = r1
		r11 = <invalid-map:4e4f534a[<invalid-map:69727473](r13, null, 2)
		ACCU = r9(r11)
	}
	r2 = 0
	r3 = 0
	r10 = GetIterator(r1)
	r9 = r10["next"]
	r11 = false
	ACCU = null
	r14 = null
	r15 = <context>
	try
	{
		while (true)
		{
			r11 = true
			r16 = r9()
			if (r16["done"]) break
			r16 = r16["value"]
			r11 = false
			r4 = r16
			r7 = r4
			r16 = r16["end"]
			r8 = (r16 - r4["start"])
			r16 = r4["kind"]
			if (r16 === Scope[1][1792]["OperationKind"]["DOWNLOAD"])
			{
				r16 = r2
				r2 = (r2 + r8)
				continue
				r16 = r3
				r3 = (r3 + r8)
			}
			ACCU = -1
			r13 = -1
			r12 = -1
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
		r16 = <context>
		try
		{
			if (!r10["return"] == undefined)
			{
				r17 = r10["return"]
				ACCU = r17()
			}
			catch {}
		}
	}
	if (r12 === 0)
	{
		ACCU = r14
		throw r13
	}
	r9 = this["blockAwareFileInfo"]
	r5 = r9["size"]
	r9 = (r2 + r3)
	ACCU = this["fileMetadataBuffer"] == null
	if (this["fileMetadataBuffer"] == null)
	{
		ACCU = 0
	}
	else
	{
		r10 = this["fileMetadataBuffer"]
		ACCU = r10["length"]
	}
	r9 = (r9 + ACCU)
	if (!r9 === r5)
	{
		r10 = "Internal error, size mismatch: downloadSize:"
		r10 = (r10 + String(r2))
		r10 = (r10 + ", copySize:")
		r10 = (r10 + String(r3))
		r10 = (r10 + ", newSize:")
		r10 = (r10 + String(r5))
		ACCU = Error
		throw new Error(r10)
	}
	r9 = r0[<invalid-map:6f666e69]
	r11 = "Full:"
	r11 = (r11 + String(Scope[1][1795](r5)))
	r11 = (r11 + ", To download:")
	r11 = (r11 + String(Scope[1][1795](r2)))
	r11 = (r11 + " (")
	r14 = (r2 / (r5 / 100))
	r11 = (r11 + String(<invalid-map:6874614d[<invalid-map:6e756f72](r14)))
	r11 = (r11 + "%)")
	ACCU = r9(r11)
	r9 = this["downloadFile"]
	return r9(r1)
}
function func_unknown_919963()
{
	r3 = this["options"]
	r3 = r3["requestHeaders"]
	r2 = { ...r3 }
	r2["accept"] = "*/*"
	{"headers": <uninitialized_value}["headers"] = r2
	r2 = this["options"]
	r2 = r2["newUrl"]
	ACCU = Scope[1][1787]["configureRequestUrl"](r2, {"headers": <uninitialized_value})
	ACCU = Scope[1][1787]["configureRequestOptions"]({"headers": <uninitialized_value})
	return {"headers": <uninitialized_value}
}
function func_unknown_919824(a0, a1, a2)
{
	this["blockAwareFileInfo"] = a0
	this["httpExecutor"] = a1
	this["options"] = a2
	this["fileMetadataBuffer"] = null
	this["logger"] = a2["logger"]
	return undefined
}
function func_unknown_919294(a0)
{
	r0 = this["cancellationToken"]
	if (r0["cancelled"])
	{
		r2 = "cancelled"
		ACCU = Error
		r1 = new Error(r2)
		ACCU = a0(r1)
		return undefined
	}
	r0 = this["onProgress"]
	r3 = this["progressDifferentialDownloadInfo"]
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["total"] = r3["grandTotal"]
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["delta"] = this["delta"]
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["transferred"] = this["transferred"]
	r5 = this["transferred"]
	r6 = Date[<invalid-map:776f6e]()
	r5 = (r5 / ((r6 - this["start"]) / 1000))
	{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value}["bytesPerSecond"] = <invalid-map:6874614d[<invalid-map:6e756f72](r5)
	ACCU = r0({"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": 100, "bytesPerSecond": <uninitialized_value})
	this["delta"] = 0
	this["transferred"] = 0
	ACCU = a0(null)
	return undefined
}
function func_unknown_918944()
{
	r0 = this["transferred"]
	r1 = this["progressDifferentialDownloadInfo"]
	if (!(r0 === r1["grandTotal"]))
	{
		r0 = this["onProgress"]
		r3 = this["progressDifferentialDownloadInfo"]
		{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["total"] = r3["grandTotal"]
		{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["delta"] = this["delta"]
		{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["transferred"] = this["transferred"]
		r3 = this["transferred"]
		r4 = this["progressDifferentialDownloadInfo"]
		{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["percent"] = ((r3 / r4["grandTotal"]) * 100)
		r5 = this["transferred"]
		r6 = Date[<invalid-map:776f6e]()
		r5 = (r5 / ((r6 - this["start"]) / 1000))
		{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["bytesPerSecond"] = <invalid-map:6874614d[<invalid-map:6e756f72](r5)
		ACCU = r0({"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value})
	}
	return undefined
}
function func_unknown_918803()
{
	this["operationType"] = Scope[1][1786]["DOWNLOAD"]
	r1 = this["expectedBytes"]
	r2 = this["progressDifferentialDownloadInfo"]
	r2 = r2["expectedByteCounts"]
	r4 = Number(this["index"])
	Number(this["index"])++
	r5 = Number(this["index"])
	this["index"] = Number(this["index"])
	this["expectedBytes"] = (r1 + r2[r4])
	return undefined
}
function func_unknown_918755()
{
	this["operationType"] = Scope[1][1786]["COPY"]
	return undefined
}
function func_unknown_918105(a0, a1, a2)
{
	r1 = this["cancellationToken"]
	if (r1["cancelled"])
	{
		r3 = "cancelled"
		ACCU = Error
		r2 = new Error(r3)
		ACCU = a2(r2, null)
		return undefined
	}
	r1 = this["operationType"]
	if (r1 == Scope[1][1786]["COPY"])
	{
		ACCU = a2(null, a0)
		return undefined
	}
	r2 = this["transferred"]
	this["transferred"] = (r2 + a0["length"])
	r2 = this["delta"]
	this["delta"] = (r2 + a0["length"])
	r0 = Date[<invalid-map:776f6e]()
	if (r0 >= this["nextUpdate"])
	{
		r1 = this["transferred"]
		if (!(r1 === this["expectedBytes"]))
		{
			r1 = this["transferred"]
			r2 = this["progressDifferentialDownloadInfo"]
			if (!(r1 === r2["grandTotal"]))
			{
				this["nextUpdate"] = (r0 + 1000)
				r1 = this["onProgress"]
				r4 = this["progressDifferentialDownloadInfo"]
				{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["total"] = r4["grandTotal"]
				{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["delta"] = this["delta"]
				{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["transferred"] = this["transferred"]
				r4 = this["transferred"]
				r5 = this["progressDifferentialDownloadInfo"]
				{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["percent"] = ((r4 / r5["grandTotal"]) * 100)
				r6 = this["transferred"]
				r6 = (r6 / ((r0 - this["start"]) / 1000))
				{"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value}["bytesPerSecond"] = <invalid-map:6874614d[<invalid-map:6e756f72](r6)
				ACCU = r1({"total": <uninitialized_value, "delta": <uninitialized_value, "transferred": <uninitialized_value, "percent": <uninitialized_value, "bytesPerSecond": <uninitialized_value})
				this["delta"] = 0
				ACCU = 0
			}
		}
	}
	ACCU = a2(null, a0)
	return undefined
}
function func_unknown_917850(a0, a1, a2)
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
	this["progressDifferentialDownloadInfo"] = a0
	this["cancellationToken"] = a1
	this["onProgress"] = a2
	this["start"] = Date[<invalid-map:776f6e]()
	this["transferred"] = 0
	this["delta"] = 0
	this["expectedBytes"] = 0
	this["index"] = 0
	this["operationType"] = Scope[1][1786]["COPY"]
	this["nextUpdate"] = (this["start"] + 1000)
	return this
}
function func_unknown_917744(a0)
{
	a0["COPY"] = 0
	a0[0] = "COPY"
	a0["DOWNLOAD"] = 1
	a0[1] = "DOWNLOAD"
	return undefined
}
function func_unknown_915497(a0, a1, a2)
{
	r0 = Scope[1]
	Scope[79][2] = null
	r2 = this["actualPartLength"]
	this["actualPartLength"] = (r2 + (a2 - a1))
	Scope[79][2] = this["out"]
	if (a1 === 0)
	r3 = a0["length"]
	ACCU = r3 === a2
		&& (r3 === a2)
	{
		ACCU = a0
	}
	else
	{
		r3 = a0[<invalid-map:63696c73]
		ACCU = r3(a1, a2)
	}
	r3 = ACCU
	ACCU = Scope[79][2][<undefined](r3)
	if (Scope[79][2][<undefined](r3))
	{
		ACCU = Promise["resolve"]()
	}
	else
	{
		ACCU = Promise
		ACCU = new Promise(func_unknown_915630)
	}
	return ACCU
}
function func_unknown_915630(a0, a1)
{
	r0 = Scope[79]
	Scope[80][3] = a0
	Scope[80][2] = a1
	r3 = "error"
	ACCU = Scope[79][2]["on"](r3, Scope[80][2])
	r3 = "drain"
	ACCU = Scope[79][2]["once"](r3, func_unknown_915669)
	return undefined
}
function func_unknown_915669()
{
	r2 = "error"
	ACCU = Scope[79][2]["removeListener"](r2, Scope[80][2])
	ACCU = Scope[80][3]()
	return undefined
}
function func_unknown_915402(a0, a1, a2)
{
	r0 = this["partIndex"]
	if (!(r0 === 0))
	{
		r0 = this["onPartEnd"]
		ACCU = r0()
	}
	r0 = this["processPartData"]
	r1 = this
	r2 = a0
	r3 = a1
	r4 = a2
	return r0(r2, r3, r4)
}
function func_unknown_915151()
{
	r1 = this["partIndexToLength"]
	r0 = r1[(this["partIndex"] - 1)]
	r1 = this["actualPartLength"]
	if (!r1 === r0)
	{
		r2 = "Expected length:"
		r2 = (r2 + String(r0))
		r2 = (r2 + " differs from actual:")
		r2 = (r2 + String(this["actualPartLength"]))
		r3 = "ERR_DATA_SPLITTER_LENGTH_MISMATCH"
		throw Scope[1][1775]["newError"](r2, r3)
	}
	this["actualPartLength"] = 0
	return undefined
}
