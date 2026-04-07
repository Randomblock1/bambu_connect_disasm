function func_unknown_780662(a0)
{
	ACCU = typeof(a0) == "number"
	r1 = a0
	if (typeof(a0) == "number")
	{
		r0 = -1073741824
		ACCU = r1 >= -1073741824
		if (r1 >= -1073741824)
		{
			r0 = 1073741823
			if (r1 <= 1073741823)
			{
				r0 = (r1 | 0)
				if (r1 === (r1 | 0))
				{
					ACCU = r0
				}
			}
		}
	}
	switch (ACCU)
	default:
	{
	}
	case (2):
	{
		ACCU = r1
		break
	}
	case (0):
	case (1):
	case (3):
	{
		return "ncs"
	}
	case (4):
	case (5):
	{
		return "rfc4122"
	}
	case (6):
	{
		return "microsoft"
	}
	return "future"
}
function func_unknown_778572(a0)
{
	r0 = false
	r1 = null
	r2 = ""
	r3 = 0
	r9 = a0[<invalid-map:6d697274]
	a0 = r9()
	r4 = new Map(false)
	r5 = 0
	while (true)
	{
		if (!r5 <= a0["length"]) break
		if (r5 === a0["length"])
		{
			if (!(r1 === null))
			{
				r9 = r4["set"]
				ACCU = r9(r1, r2)
			}
			break
		}
		r6 = a0[r5]
		if (r0)
		{
			if (r6 === "\"")
			{
				r0 = false
				continue
			}
		}
		else
		{
			if (r6 === "\"")
			{
				r0 = true
				continue
			}
			if (r6 === "\\")
			{
				r5++
				r5 = r5
				r10 = a0[<invalid-map:63696c73]
				r13 = (r5 + 2)
				r10 = r10(r5, r13)
				r8 = <invalid-map:73726170(r10, 16)
				if (Number[<invalid-map:614e7369](r8))
				{
					r9 = r2
					r2 = (r2 + a0[r5])
				}
				else
				{
					r5++
					r5 = r5
					r9 = r2
					r2 = (r2 + String[<invalid-map:6d6f7266](r8))
				}
				continue
			}
			if (r1 == null)
			{
				if (r6 === "=")
				{
					r1 = r2
					r2 = ""
					continue
				}
			}
			if (r6 === ",")
				|| (r6 === ";")
				|| (r6 === "+")
			{
				if (!(r1 === null))
				{
					r9 = r4["set"]
					ACCU = r9(r1, r2)
				}
				r1 = null
				r2 = ""
				continue
			}
		}
		if (r6 === "")
		{
			if (!r0)
			{
				r9 = r2["length"]
				if (r9 === 0)
				{
					continue
				}
				if (r5 > r3)
				{
					r7 = r5
					ACCU = r7
					while (true)
					{
						r9 = a0[r7]
						if (!r9 === "") break
						r7++
						r7 = r7
					}
					r3 = r7
					ACCU = r3
				}
				if (r3 >= a0["length"])
				r9 = a0[r3]
					|| (r9 === ",")
				r9 = a0[r3]
					|| (r9 === ";")
					|| (r1 == null)
				r9 = a0[r3]
					&& (r9 === "=")
					|| (!r1 == null)
				r9 = a0[r3]
					&& (r9 === "+")
				{
					r5 = (r3 - 1)
					continue
				}
			}
		}
		r9 = r2
		r2 = (r2 + r6)
		r5++
		r5 = r5
	}
	return r4
}
async function func_unknown_778243(a0, a1, a2, a3, a4, a5)
{
	r6 = Scope[1]
	r7 = <closure>
	r8 = this
	Scope[1004][2] = null
	Scope[1004][3] = null
	ACCU = null
	Scope[1004][4] = null
	r7 = <context>
	try
	{
		r0 = a0
		r1 = a1
		Scope[1004][2] = a2
		ACCU = a3
		if (a3 == undefined)
		{
			ACCU = 0
		}
		else
		{
			ACCU = a3
		}
		Scope[1004][3] = ACCU
		ACCU = a4
		if (a4 == undefined)
		{
			ACCU = 0
		}
		else
		{
			ACCU = a4
		}
		Scope[1004][4] = ACCU
		r2 = a5
		ACCU = new Scope[1][1368]["CancellationToken"](r0)
		r5 = new Scope[1][1368]["CancellationToken"](r0)
		r8 = <context>
		try
		{
			r10 = r0()
			r9 = Scope[1]
			r9 = await r10
			r10 = _GeneratorGetResumeMode(Scope[1])
			if (!r10 === 0)
			{
				throw r9
			}
			r10 = r9
			r9 = Scope[1]
			ACCU = r10
			return r10
		}
		catch {}
		r9 = ACCU
		ACCU = null
		r9 = Scope[1004]
		ACCU = r2 == null
		if (r2 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r2(Scope[1005][2])
		}
		r4 = ACCU
		if (ACCU == null)
			|| (r4 == undefined)
			|| (r4)
		{
			if (r1 > 0)
			{
				if (!r5["cancelled"])
				{
					ACCU = Promise
					r11 = new Promise(func_unknown_778428)
					r10 = Scope[1]
					r10 = await r11
					r11 = _GeneratorGetResumeMode(Scope[1])
					if (!r11 === 0)
					{
						throw r10
					}
					r12 = (r1 - 1)
					r11 = r0
					r16 = r2
					r11 = Scope[1][1369](r11, r12, Scope[1004][2], Scope[1004][3], (Scope[1004][4] + 1), r16)
					r10 = Scope[1]
					r10 = await r11
					r11 = _GeneratorGetResumeMode(Scope[1])
					if (!r11 === 0)
					{
						throw r10
					}
					r11 = r10
					r10 = Scope[1]
					return r11
				}
			}
		}
		ACCU = Scope[1005][2]
		throw Scope[1005][2]
	}
	catch {}
	r9 = ACCU
	r8 = Scope[1]
	return r9
}
function func_unknown_778428(a0)
{
	return <undefined(a0, (Scope[1004][2] + (Scope[1004][3] * Scope[1004][4])))
}
function func_unknown_777959(a0)
{
	if (a0["name"] == null)
	{
		r1 = "name is missing"
		ACCU = Error
		throw new Error(r1)
	}
	if (a0["region"] == null)
	{
		r1 = "region is missing"
		ACCU = Error
		throw new Error(r1)
	}
	r1 = "https://"
	r1 = (r1 + String(a0["name"]))
	r1 = (r1 + ".")
	r1 = (r1 + String(a0["region"]))
	r1 = (r1 + ".digitaloceanspaces.com")
	r2 = a0["path"]
	return Scope[1][1365](r1, r2)
}
function func_unknown_777877(a0, a1)
{
	if (!(a1 == null))
	{
		r0 = a1["length"]
		if (r0 > 0)
		{
			r0 = a1[<invalid-map:72617473]
			r2 = "/"
			if (!r0(r2))
			{
				r0 = a0
				a0 = (a0 + "/")
			}
			r0 = a0
			a0 = (a0 + a1)
		}
	}
	return a0
}
function func_unknown_777330(a0)
{
	r0 = undefined
	r1 = a0["accelerate"]
	if (r1 == true)
	{
		r1 = "https://"
		r1 = (r1 + String(a0["bucket"]))
		r0 = (r1 + ".s3-accelerate.amazonaws.com")
	}
	else
	{
		if (!a0["endpoint"] == null)
		{
			r1 = String(a0["endpoint"])
			r1 = (r1 + "/")
			r0 = (r1 + String(a0["bucket"]))
		}
		else
		{
			r2 = a0["bucket"]
			r1 = r2[<invalid-map:6c636e69]
			r3 = "."
			if (r1(r3))
			{
				if (a0["region"] == null)
				{
					r2 = "Bucket name \""
					r2 = (r2 + String(a0["bucket"]))
					r2 = (r2 + "\" includes a dot, but S3 region is missing")
					ACCU = Error
					throw new Error(r2)
				}
				r1 = a0["region"]
				if (r1 === "us-east-1")
				{
					r1 = "https://s3.amazonaws.com/"
					r0 = (r1 + String(a0["bucket"]))
				}
				else
				{
					r1 = "https://s3-"
					r1 = (r1 + String(a0["region"]))
					r1 = (r1 + ".amazonaws.com/")
					r0 = (r1 + String(a0["bucket"]))
				}
			}
			else
			{
				r1 = a0["region"]
				if (r1 === "cn-north-1")
				{
					r1 = "https://"
					r1 = (r1 + String(a0["bucket"]))
					r1 = (r1 + ".s3.")
					r1 = (r1 + String(a0["region"]))
					r0 = (r1 + ".amazonaws.com.cn")
				}
				else
				{
					r1 = "https://"
					r1 = (r1 + String(a0["bucket"]))
					r0 = (r1 + ".s3.amazonaws.com")
				}
			}
		}
	}
	r3 = a0["path"]
	return Scope[1][1365](r0, r3)
}
function func_unknown_777194(a0)
{
	r0 = a0["provider"]
	if (r0 === "s3")
	{
		return Scope[1][1364](a0)
	}
	if (r0 === "spaces")
	{
		return Scope[1][1366](a0)
	}
	r2 = "Not supported provider:"
	r2 = (r2 + String(r0))
	ACCU = Error
	throw new Error(r2)
}
function func_unknown_777118(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = "github.com"
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	ACCU = r0["protocol"]
	if (!r0["protocol"])
	{
		ACCU = "https"
	}
	r2 = String(ACCU)
	r2 = (r2 + "://")
	ACCU = r0["host"]
	if (!r0["host"])
	{
		ACCU = r1
	}
	return (r2 + String(ACCU))
}
function func_unknown_776822(a0, a1)
{
	r2 = Scope[1]
	Scope[1006][3] = a0
	Scope[1006][2] = a1
	if (typeof(Scope[1006][3]) == "object")
	{
		if (!Scope[1006][3] == null)
		{
			if (typeof(Scope[1006][2]) == "object")
			{
				if (!Scope[1006][2] == null)
				{
					r0 = Object["keys"](Scope[1006][3])
					r1 = Object["keys"](Scope[1006][2])
					r3 = r0["length"]
					ACCU = r3 === r1["length"]
					if (r3 === r1["length"])
					{
						r3 = r0[<invalid-map:72657665]
						ACCU = r3(func_unknown_776969)
					}
					return ACCU
				}
			}
		}
	}
	return Scope[1006][3] === Scope[1006][2]
}
function func_unknown_776969(a0)
{
	return Scope[1][1362](Scope[1006][3][a0], Scope[1006][2][a0])
}
function func_unknown_776127(a0, a1)
{
	r0 = Scope[1]
	Scope[1007][2] = a1
	r3 = a0
	return <invalid-map:4e4f534a[<invalid-map:69727473](r3, func_unknown_776157, 2)
}
function func_unknown_776157(a0, a1)
{
	r0 = a0[<invalid-map:73646e65]
	r2 = "Authorization"
	if (r0(r2))
	r0 = a0[<invalid-map:73646e65]
	r2 = "authorization"
		|| (r0(r2))
	r0 = a0[<invalid-map:73646e65]
	r2 = "Password"
		|| (r0(r2))
	r0 = a0[<invalid-map:73646e65]
	r2 = "PASSWORD"
		|| (r0(r2))
	r0 = a0[<invalid-map:73646e65]
	r2 = "Token"
		|| (r0(r2))
	r0 = a0[<invalid-map:6c636e69]
	r2 = "password"
		|| (r0(r2))
	r0 = a0[<invalid-map:6c636e69]
	r2 = "token"
		|| (r0(r2))
		|| (!Scope[1007][2] == null)
	ACCU = Scope[1007][2]["has"](a0)
		&& (Scope[1007][2]["has"](a0))
	{
		ACCU = "<stripped sensitive data"
	}
	else
	{
		ACCU = a1
	}
	return ACCU
}
function func_unknown_775733(a0, a1, a2)
{
	if (!(a2 == null))
	{
		a0["method"] = a2
		ACCU = a2
	}
	r3 = a0["headers"]
	a0["headers"] = { ...r3 }
	r0 = a0["headers"]
	if (!(a1 == null))
	{
		r2 = a1[<invalid-map:72617473]
		r4 = "Basic"
		r1 = r0
		if (r2(r4))
		r2 = a1[<invalid-map:72617473]
		r4 = "Bearer"
		ACCU = r2(r4)
			|| (r2(r4))
		{
			ACCU = a1
		}
		else
		{
			r2 = "token"
			ACCU = (r2 + String(a1))
		}
		r2 = ACCU
		r1["authorization"] = ACCU
		ACCU = r2
	}
	if (r0["User-Agent"] == null)
	{
		r2 = "electron-builder"
		r0["User-Agent"] = "electron-builder"
		ACCU = r2
	}
	ACCU = a2 == null
	if (!a2 == null)
	{
		ACCU = a2 === "GET"
		if (!a2 === "GET")
		{
			ACCU = r0["Cache-Control"] == null
		}
	}
	if (ACCU)
	{
		r2 = "no-cache"
		r0["Cache-Control"] = "no-cache"
		ACCU = r2
	}
	if (a0["protocol"] == null)
	{
		if (!(process["versions"]["electron"] == null))
		{
			r2 = "https:"
			a0["protocol"] = "https:"
			ACCU = r2
		}
	}
	return a0
}
function func_unknown_775033(a0, a1)
{
	r7 = Scope[1]
	Scope[1008][2] = a0
	Scope[1008][3] = null
	r11 = "X-Checksum-Sha2"
	r9 = Scope[1][1357](a1, r11)
	r11 = Scope[1008][2]["callback"]
	if (!Scope[1][1356](r9, Scope[1008][2]["options"]["sha2"], Scope[1008][2]["callback"]))
	{
		return undefined
	}
	r0 = []
	if (!Scope[1008][2]["options"]["onProgress"] == null)
	{
		r10 = "content-length"
		r6 = Scope[1][1357](a1, r10)
		if (!(Scope[1][1357](a1, r10) == null))
		{
			r8 = r0[<invalid-map:68737570]
			r11 = <invalid-map:73726170(r6, 10)
			ACCU = Scope[1][1348]["ProgressCallbackTransform"]
			r10 = new Scope[1][1348]["ProgressCallbackTransform"](r11, Scope[1008][2]["options"]["cancellationToken"], Scope[1008][2]["options"]["onProgress"])
			ACCU = r8(r10)
		}
	}
	if (!Scope[1008][2]["options"]["sha512"] == null)
	{
		r8 = r0[<invalid-map:68737570]
		r12 = "sha512"
		r9 = r0
		r11 = Scope[1008][2]["options"]["sha512"]
		if (Scope[1008][2]["options"]["sha512"]["length"] === 128)
		r15 = "+"
			&& (!Scope[1008][2]["options"]["sha512"][<invalid-map:6c636e69](r15))
		r15 = "Z"
			&& (!Scope[1008][2]["options"]["sha512"][<invalid-map:6c636e69](r15))
		r15 = "="
		ACCU = Scope[1008][2]["options"]["sha512"][<invalid-map:6c636e69](r15)
			&& (!Scope[1008][2]["options"]["sha512"][<invalid-map:6c636e69](r15))
		{
			ACCU = "hex"
		}
		else
		{
			ACCU = "base64"
		}
		r13 = ACCU
		ACCU = Scope[1][1355]
		r10 = new Scope[1][1355](Scope[1008][2]["options"]["sha512"], r12, r13)
		ACCU = r8(r10)
	}
	else
	{
		if (!(Scope[1008][2]["options"]["sha2"] == null))
		{
			r8 = r0[<invalid-map:68737570]
			r11 = Scope[1008][2]["options"]["sha2"]
			r12 = "sha256"
			r13 = "hex"
			ACCU = Scope[1][1355]
			r10 = new Scope[1][1355](Scope[1008][2]["options"]["sha2"], r12, r13)
			ACCU = r8(r10)
		}
	}
	Scope[1008][3] = Scope[1][1344]["createWriteStream"](Scope[1008][2]["destination"])
	r8 = r0[<invalid-map:68737570]
	ACCU = r8(Scope[1008][3])
	r2 = a1
	r9 = GetIterator(r0)
	r8 = r9["next"]
	r10 = false
	ACCU = null
	r13 = null
	r14 = <context>
	try
	{
		while (true)
		{
			r10 = true
			r15 = r8()
			if (r15["done"]) break
			r15 = r15["value"]
			r10 = false
			r3 = r15
			r5 = r3
			r15 = r5["on"]
			r17 = "error"
			ACCU = r15(r17, func_unknown_775600)
			r15 = r2["pipe"]
			ACCU = r15(r3)
			r2 = r15(r3)
		}
		ACCU = -1
		r12 = -1
		r11 = -1
	}
	catch
	{
		r12 = ACCU
		r11 = 0
		r13 = null
	}
	if (!r10)
	{
		r15 = <context>
		try
		{
			if (!r9["return"] == undefined)
			{
				r16 = r9["return"]
				ACCU = r16()
			}
			catch {}
		}
	}
	if (r11 === 0)
	{
		ACCU = r13
		throw r12
	}
	r10 = "finish"
	ACCU = Scope[1008][3]["on"](r10, func_unknown_775695)
	return undefined
}
function func_unknown_775695()
{
	ACCU = Scope[1008][3][<undefined](Scope[1008][2]["callback"])
	return undefined
}
function func_unknown_775600(a0)
{
	ACCU = Scope[1008][3][<undefined]()
	if (!Scope[1008][2]["options"]["cancellationToken"]["cancelled"])
	{
		ACCU = Scope[1008][2]["callback"](a0)
	}
	return undefined
}
function func_unknown_774924(a0, a1)
{
	r1 = a0["headers"]
	r0 = r1[a1]
	ACCU = r1[a1] == null
	if (r1[a1] == null)
	{
		ACCU = null
	}
	else
	{
		ACCU = Array[<invalid-map:72417369](r0)
		if (Array[<invalid-map:72417369](r0))
		{
			r1 = r0["length"]
			if (r1 === 0)
			{
				ACCU = null
			}
			else
			{
				ACCU = r0[(r0["length"] - 1)]
			}
		}
		else
		{
			ACCU = r0
		}
	}
	return ACCU
}
function func_unknown_774779(a0, a1, a2)
{
	if (!a0 == null)
		&& (!a1 == null)
	ACCU = a0 === a1
		&& (!a0 === a1)
	{
		r2 = "checksum mismatch: expected"
		r2 = (r2 + String(a1))
		r2 = (r2 + " but got")
		r2 = (r2 + String(a0))
		r2 = (r2 + " (X-Checksum-Sha2 header)")
		ACCU = Error
		r1 = new Error(r2)
		ACCU = a2(r1)
		ACCU = false
	}
	else
	{
		ACCU = true
	}
	return ACCU
}
function func_unknown_773931(a0, a1)
{
	a1["protocol"] = a0["protocol"]
	a1["hostname"] = a0["hostname"]
	if (a0["port"])
	{
		r1 = a0["port"]
		a1["port"] = a0["port"]
		ACCU = r1
	}
	else
	{
		if (a1["port"])
		{
			delete a1["port"]
		}
	}
	r1 = a0["pathname"]
	a1["path"] = (r1 + a0[<invalid-map:72616573])
	return undefined
}
function func_unknown_773871(a0, a1)
{
	r0 = Scope[1][1359](a1)
	ACCU = Scope[1][1345][<undefined]
	r2 = new Scope[1][1345][<undefined](r0)
	ACCU = Scope[1][1354](r2, r0)
	return r0
}
function func_unknown_770103(a0)
{
	r0 = a0["then"]
	return r0(func_unknown_770121)
}
function func_unknown_770121(a0)
{
	if (a0 == null)
	r0 = a0["length"]
	ACCU = r0 === 0
		|| (r0 === 0)
	{
		ACCU = null
	}
	else
	{
		ACCU = <invalid-map:4e4f534a[<invalid-map:73726170](a0)
	}
	return ACCU
}
function func_unknown_769336(a0, a1)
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
	ACCU = r0["statusCode"]
	if (!r0["statusCode"])
	{
		ACCU = -1
	}
	r3 = ACCU
	r4 = String(r0["statusCode"])
	r4 = (r4 + "")
	r4 = (r4 + String(r0["statusMessage"]))
	ACCU = r1 == null
	if (r1 == null)
	{
		ACCU = ""
	}
	else
	{
		r5 = "\n"
		r10 = ""
		r8 = r1
		ACCU = (r5 + <invalid-map:4e4f534a[<invalid-map:69727473](r8, null, r10))
	}
	r4 = (r4 + ACCU)
	r4 = (r4 + "\nHeaders:")
	r6 = r0["headers"]
	r4 = (r4 + Scope[1][1360](r6))
	ACCU = Scope[1][1352]
	r5 = r1
	return new Scope[1][1352](r3, r4, r5)
}
function func_unknown_765783()
{
	if (!Scope[1][1341])
	{
		Scope[1][1341] = 1
		ACCU = func_unknown_765811(Scope[1][1340], Scope[1][1340][<invalid-map:6f707865])
	}
	return Scope[1][1340][<invalid-map:6f707865]
}
function func_unknown_765811(a0, a1)
{
	r8 = Scope[1]
	Scope[1009][3] = a0
	Scope[1009][2] = a1
	Scope[1009][4] = null
	Scope[1009][5] = null
	Scope[1009][6] = func_unknown_767089
	Scope[1009][4] = Scope[1][24]
	Scope[1009][5] = Scope[1][20]
	Scope[1009][2]["init"] = func_unknown_767353
	Scope[1009][2][<invalid-map:676f6c] = func_unknown_767164
	Scope[1009][2]["formatArgs"] = func_unknown_766845
	Scope[1009][2]["save"] = func_unknown_767254
	Scope[1009][2][<invalid-map:64616f6c] = func_unknown_767315
	Scope[1009][2]["useColors"] = func_unknown_766750
	r13 = "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
	Scope[1009][2]["destroy"] = Scope[1009][5]["deprecate"](func_unknown_765919, r13)
	Scope[1009][2]["colors"] = [6, 2, 3, 4, 5, 1]
	try
	{
		r7 = Scope[1][170]()
		if (Scope[1][170]())
		{
			if (!r7["stderr"])
			{
				r10 = r7
				r10 = r10["level"]
				if (r10 >= 2)
				{
					Scope[1009][2]["colors"] = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
					ACCU = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
				}
			}
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	r12 = Object["keys"](process["env"])
	r11 = r12[<invalid-map:746c6966]
	r11 = r11(func_unknown_766468)
	r10 = r11[<invalid-map:75646572]
	r13 = {}
	Scope[1009][2]["inspectOpts"] = r10(func_unknown_766498, r13)
	r10 = Scope[1][1338]()
	Scope[1009][3][<invalid-map:6f707865] = r10(Scope[1009][2])
	Scope[1009][3][<invalid-map:6f707865]["formatters"]["o"] = func_unknown_767536
	Scope[1009][3][<invalid-map:6f707865]["formatters"]["O"] = func_unknown_767667
	return undefined
}
function func_unknown_767667(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r3 = this["inspectOpts"]
	return Scope[1009][5]["inspect"](a0, r3)
}
function func_unknown_767536(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r6 = this["inspectOpts"]
	r3 = Scope[1009][5]["inspect"](a0, r6)
	r2 = r3[<invalid-map:696c7073]
	r4 = "\n"
	r2 = r2(r4)
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_767631)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ""
	return r0(r2)
}
function func_unknown_767631(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_766498(a0, a1)
{
	r4 = a1[<invalid-map:73627573]
	r4 = r4(6)
	r3 = r4[<invalid-map:6f4c6f74]
	r3 = r3()
	r2 = r3[<invalid-map:6c706572]
	r4 = /_([a-z])/g
	r0 = r2(r4, func_unknown_766563)
	r1 = process["env"][a1]
	r3 = /^(yes|on|true|enabled)$/i
	r2 = r3[<invalid-map:74736574]
	if (r2(process["env"][a1]))
	{
		r1 = true
	}
	else
	{
		r3 = /^(no|off|false|disabled)$/i
		r2 = r3[<invalid-map:74736574]
		if (r2(r1))
		{
			r1 = false
		}
		else
		{
			if (r1 === "null")
			{
				r1 = null
			}
			else
			{
				r1 = Number(r1)
			}
		}
	}
	a0[r0] = r1
	return a0
}
function func_unknown_766563(a0, a1)
{
	r0 = a1[<invalid-map:70556f74]
	return r0()
}
function func_unknown_766468(a0)
{
	r1 = /^debug_/i
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_765919()
{
	return undefined
}
function func_unknown_767353(a0)
{
	a0["inspectOpts"] = {}
	r0 = Object["keys"](Scope[1009][2]["inspectOpts"])
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = a0["inspectOpts"]
		r3 = r0[r1]
		r2[r3] = Scope[1009][2]["inspectOpts"][r0[r1]]
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_767315()
{
	return process["env"]["DEBUG"]
}
function func_unknown_767254(a0)
{
	if (a0)
	{
		process["env"]["DEBUG"] = a0
		ACCU = a0
	}
	else
	{
		delete process["env"]["DEBUG"]
	}
	return undefined
}
function func_unknown_767164()
{
	r1 = ...
	r0 = ...
	r7 = r1
	r4 = Scope[1009][5]["formatWithOptions"].call(Scope[1009][5], Scope[1009][2]["inspectOpts"], ...r7)
	r4 = (r4 + "\n")
	return process["stderr"][<undefined](r4)
}
function func_unknown_767089()
{
	ACCU = Scope[1009][2]["inspectOpts"]["hideDate"]
	if (Scope[1009][2]["inspectOpts"]["hideDate"])
	{
		ACCU = ""
	}
	else
	{
		r1 = new Date(Scope[1009][2]["inspectOpts"])
		r0 = r1[<invalid-map:53496f74]
		r0 = r0()
		ACCU = (r0 + "")
	}
	return ACCU
}
function func_unknown_766845(a0)
{
	r0 = this["namespace"]
	r1 = this["useColors"]
	if (this["useColors"])
	{
		r2 = this[<invalid-map:6f6c6f63]
		r5 = "\x1b[3"
		ACCU = r2 < 8
		if (r2 < 8)
		{
			ACCU = r2
		}
		else
		{
			r6 = "8;5;"
			ACCU = (r6 + r2)
		}
		r3 = (r5 + ACCU)
		r5 = ""
		r5 = (r5 + String(r3))
		r5 = (r5 + ";1m")
		r5 = (r5 + String(r0))
		r4 = (r5 + " \x1b[0m")
		r10 = a0[0]
		r9 = r10[<invalid-map:696c7073]
		r11 = "\n"
		r9 = r9(r11)
		r8 = r9[<invalid-map:6e696f6a]
		r10 = "\n"
		r10 = (r10 + r4)
		a0[0] = (r4 + r8(r10))
		r5 = a0[<invalid-map:68737570]
		r7 = (r3 + "m+")
		r10 = this["diff"]
		r7 = (r7 + Scope[1009][3][<invalid-map:6f707865]["humanize"](r10))
		r7 = (r7 + "\x1b[0m")
		ACCU = r5(r7)
	}
	else
	{
		r7 = Scope[1009][6]()
		r7 = (r7 + r0)
		r7 = (r7 + "")
		a0[0] = (r7 + a0[0])
	}
	return undefined
}
function func_unknown_766750()
{
	r0 = "colors"
	ACCU = r0 in Scope[1009][2]["inspectOpts"]
	if (r0 in Scope[1009][2]["inspectOpts"])
	{
		ACCU = Scope[1009][2]["inspectOpts"]["colors"]
		//ToBoolean
	}
	else
	{
		ACCU = Scope[1009][4]["isatty"](process["stderr"]["fd"])
	}
	return ACCU
}
function func_unknown_763293()
{
	if (!Scope[1][1339])
	{
		Scope[1][1339] = 1
		ACCU = func_unknown_763321(Scope[1][1335], Scope[1][1335][<invalid-map:6f707865])
	}
	return Scope[1][1335][<invalid-map:6f707865]
}
function func_unknown_763321(a0, a1)
{
	r6 = Scope[1]
	Scope[1010][3] = a0
	Scope[1010][2] = a1
	Scope[1010][2]["formatArgs"] = func_unknown_764942
	Scope[1010][2]["save"] = func_unknown_765318
	Scope[1010][2][<invalid-map:64616f6c] = func_unknown_765405
	Scope[1010][2]["useColors"] = func_unknown_764220
	Scope[1010][2]["storage"] = func_unknown_765535()
	Scope[1010][2]["destroy"] = func_unknown_763399()
	Scope[1010][2]["colors"] = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"]
	ACCU = console[<invalid-map:75626564]
	if (!console[<invalid-map:75626564])
	{
		ACCU = console[<invalid-map:676f6c]
		if (!console[<invalid-map:676f6c])
		{
			ACCU = func_unknown_765300
		}
	}
	Scope[1010][2][<invalid-map:676f6c] = ACCU
	r8 = Scope[1][1338]()
	Scope[1010][3][<invalid-map:6f707865] = r8(Scope[1010][2])
	Scope[1010][3][<invalid-map:6f707865]["formatters"]["j"] = func_unknown_765630
	return undefined
}
function func_unknown_765630(a0)
{
	r0 = <context>
	try
	{
		return <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1010]
	r2 = "[UnexpectedJSONParseError]:"
	return (r2 + Scope[1011][2]["message"])
}
function func_unknown_765300()
{
	return undefined
}
function func_unknown_763399()
{
	r0 = Scope[1010]
	Scope[1012][2] = null
	Scope[1012][2] = false
	return func_unknown_763419
}
function func_unknown_763419()
{
	if (!Scope[1012][2])
	{
		Scope[1012][2] = true
	}
	return undefined
}
function func_unknown_765535()
{
	r0 = <context>
	try
	{
		return <undefined
	}
	catch {}
	ACCU = null
	return undefined
}
function func_unknown_765405()
{
	r0 = undefined
	try
	{
		r4 = <invalid-map:75626564
		r0 = Scope[1010][2]["storage"]["getItem"](r4)
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	if (!(r0))
	{
		r1 = typeof(process)
		if (r1 < "u")
		{
			r1 = "env"
			if (r1 in process)
			{
				r0 = process["env"]["DEBUG"]
			}
		}
	}
	return r0
}
function func_unknown_765318(a0)
{
	try
	{
		if (a0)
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1010][2]["storage"]["setItem"](r3, a0)
		}
		else
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1010][2]["storage"]["removeItem"](r3)
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	return undefined
}
function func_unknown_764942(a0)
{
	r1 = Scope[1010]
	Scope[1013][2] = null
	Scope[1013][3] = null
	ACCU = this["useColors"]
	r2 = a0
	if (this["useColors"])
	{
		ACCU = "%c"
	}
	else
	{
		ACCU = ""
	}
	r4 = ACCU
	r4 = (r4 + this["namespace"])
	ACCU = this["useColors"]
	if (this["useColors"])
	{
		ACCU = " %c"
	}
	else
	{
		ACCU = ""
	}
	r4 = (r4 + ACCU)
	r4 = (r4 + a0[0])
	ACCU = this["useColors"]
	if (this["useColors"])
	{
		ACCU = "%c"
	}
	else
	{
		ACCU = ""
	}
	r4 = (r4 + ACCU)
	r4 = (r4 + "+")
	r7 = this["diff"]
	r2[0] = (r4 + Scope[1010][3][<invalid-map:6f707865]["humanize"](r7))
	if (!this["useColors"])
	{
		return undefined
	}
	r2 = "color:"
	r0 = (r2 + this[<invalid-map:6f6c6f63])
	r2 = a0[<invalid-map:696c7073]
	r7 = "color: inherit"
	r3 = a0
	r6 = r0
	ACCU = r2(1, 0, r6, r7)
	Scope[1013][2] = 0
	Scope[1013][3] = 0
	r3 = a0[0]
	r2 = r3[<invalid-map:6c706572]
	r4 = /%[a-zA-Z%]/g
	ACCU = r2(r4, func_unknown_765211)
	r2 = a0[<invalid-map:696c7073]
	r3 = a0
	r6 = r0
	ACCU = r2(Scope[1013][3], 0, r6)
	return undefined
}
function func_unknown_765211(a0)
{
	if (!(a0 === "%%"))
	{
		Scope[1013][2]++
		Scope[1013][2] = Scope[1013][2]
		if (a0 === "%c")
		{
			ACCU = Scope[1013][3]
			Scope[1013][3] = Scope[1013][2]
		}
	}
	return undefined
}
function func_unknown_764220()
{
	r1 = typeof(<undefined)
	if (r1 < "u")
	{
		if (<undefined["process"])
		{
			if (<undefined["process"]["type"] === "renderer")
				|| (<undefined["process"]["__nwjs"])
			{
				return true
			}
		}
	}
	r1 = typeof(<undefined)
	if (r1 < "u")
	{
		if (<undefined["userAgent"])
		{
			r2 = <undefined["userAgent"][<invalid-map:6f4c6f74]()
			r1 = r2[<invalid-map:6374616d]
			r3 = /(edge|trident)\/(\d+)/
			if (r1(r3))
			{
				return false
			}
		}
	}
	r0 = undefined
	r1 = typeof(<undefined)
	ACCU = r1 < "u"
	if (r1 < "u")
	{
		ACCU = <undefined[<undefined]
		if (<undefined[<undefined])
		{
			if (<undefined[<undefined]["style"])
			{
				ACCU = <undefined[<undefined]["style"]["WebkitAppearance"]
			}
		}
	}
	if (!ACCU)
	{
		r1 = typeof(<undefined)
		ACCU = r1 < "u"
		if (r1 < "u")
		{
			ACCU = <undefined["console"]
			if (<undefined["console"])
			{
				if (!<undefined["console"]["firebug"])
				{
					if (<undefined["console"]["exception"])
					{
						ACCU = <undefined["console"][<invalid-map:6c626174]
					}
				}
			}
		}
		if (!ACCU)
		{
			r1 = typeof(<undefined)
			ACCU = r1 < "u"
			if (r1 < "u")
			{
				ACCU = <undefined["userAgent"]
				if (<undefined["userAgent"])
				{
					r2 = <undefined["userAgent"][<invalid-map:6f4c6f74]()
					r1 = r2[<invalid-map:6374616d]
					r3 = /firefox\/(\d+)/
					r0 = r1(r3)
					if (r1(r3))
					{
						r2 = r0[1]
						r1 = <invalid-map:73726170(r2, 10)
						ACCU = r1 >= 31
					}
				}
			}
			if (!ACCU)
			{
				r1 = typeof(<undefined)
				if (r1 < "u")
				{
					if (<undefined["userAgent"])
					{
						r2 = <undefined["userAgent"][<invalid-map:6f4c6f74]()
						r1 = r2[<invalid-map:6374616d]
						r3 = /applewebkit\/(\d+)/
						ACCU = r1(r3)
					}
				}
			}
		}
	}
	return ACCU
}
function func_unknown_761331()
{
	if (Scope[1][1337])
	{
		return Scope[1][1336]
	}
	Scope[1][1337] = 1
	Scope[1][1336] = func_unknown_761365
	return Scope[1][1336]
}
function func_unknown_761365(a0)
{
	r6 = Scope[1]
	Scope[1014][2] = a0
	Scope[1014][3] = func_unknown_761694
	Scope[1014][4] = func_unknown_762418
	Scope[1014][5] = func_unknown_763075
	Scope[1014][3][<invalid-map:75626564] = Scope[1014][3]
	Scope[1014][3]["default"] = Scope[1014][3]
	Scope[1014][3]["coerce"] = func_unknown_763167
	Scope[1014][3]["disable"] = func_unknown_762779
	Scope[1014][3]["enable"] = func_unknown_762507
	Scope[1014][3]["enabled"] = func_unknown_762884
	Scope[1014][3]["humanize"] = Scope[1][159]()
	Scope[1014][3]["destroy"] = func_unknown_763228
	r8 = Object["keys"](Scope[1014][2])
	r7 = r8[<invalid-map:45726f66]
	ACCU = r7(func_unknown_761488)
	Scope[1014][3]["names"] = []
	Scope[1014][3]["skips"] = []
	Scope[1014][3]["formatters"] = {}
	Scope[1014][3]["selectColor"] = func_unknown_761552
	r9 = Scope[1014][3][<invalid-map:64616f6c]()
	ACCU = Scope[1014][3]["enable"](r9)
	return Scope[1014][3]
}
function func_unknown_761488(a0)
{
	Scope[1014][3][a0] = Scope[1014][2][a0]
	return undefined
}
function func_unknown_763228()
{
	return undefined
}
function func_unknown_763167(a0)
{
	ACCU = a0 instanceof Error
	if (a0 instanceof Error)
	{
		ACCU = a0["stack"]
		if (!a0["stack"])
		{
			ACCU = a0["message"]
		}
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_763075(a0)
{
	r2 = a0["toString"]
	r2 = r2()
	r1 = r2[<invalid-map:73627573]
	r4 = a0["toString"]
	r4 = r4()
	r4 = (r4["length"] - 2)
	r1 = r1(2, r4)
	r0 = r1[<invalid-map:6c706572]
	r2 = /\.\*\?$/
	r3 = "*"
	return r0(r2, r3)
}
function func_unknown_762884(a0)
{
	r2 = a0[(a0["length"] - 1)]
	if (r2 === "*")
	{
		return true
	}
	r0 = undefined
	r1 = undefined
	r0 = 0
	r1 = Scope[1014][3]["skips"]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (!Scope[1014][3]["skips"][r0][<invalid-map:74736574](a0)) continue
		return false
		r0++
		r0 = r0
	}
	r0 = 0
	r1 = Scope[1014][3]["names"]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (!Scope[1014][3]["names"][r0][<invalid-map:74736574](a0)) continue
		return true
		r0++
		r0 = r0
	}
	return false
}
function func_unknown_762779()
{
	r2 = Array.from(Scope[1014][3]["names"][<invalid-map:70616d](Scope[1014][5]))
	r3 = r2["length"]
	r5 = Scope[1014][3]["skips"][<invalid-map:70616d](Scope[1014][5])
	r4 = r5[<invalid-map:70616d]
	r6 = r4(func_unknown_762831)
	r5 = GetIterator(r6)
	r4 = r5["next"]
	while (true)
	{
		r6 = r4()
		if (r6["done"]) break
		r2[r3] = r6["value"]
		r3++
		r3 = r3
	}
	r1 = r2[<invalid-map:6e696f6a]
	r3 = ","
	r0 = r1(r3)
	r3 = ""
	ACCU = Scope[1014][3]["enable"](r3)
	return r0
}
function func_unknown_762831(a0)
{
	r0 = "-"
	return (r0 + a0)
}
function func_unknown_762507(a0)
{
	ACCU = Scope[1014][3]["save"](a0)
	Scope[1014][3]["namespaces"] = a0
	Scope[1014][3]["names"] = []
	Scope[1014][3]["skips"] = []
	r0 = undefined
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = a0
	}
	else
	{
		ACCU = ""
	}
	r4 = ACCU
	r3 = r4[<invalid-map:696c7073]
	r5 = /[\s,]+/
	r1 = r3(r5)
	r2 = r1["length"]
	r0 = 0
	while (true)
	{
		if (!r0 < r2) break
		if (!r1[r0]) continue
		r4 = r1[r0]
		r3 = r4[<invalid-map:6c706572]
		r5 = /\*/g
		r6 = ".*?"
		a0 = r3(r5, r6)
		r3 = a0[0]
		if (r3 === "-")
		{
			r6 = "^"
			r7 = a0[<invalid-map:63696c73]
			r6 = (r6 + r7(1))
			r6 = (r6 + "$")
			ACCU = RegExp
			r5 = new RegExp(r6)
			ACCU = Scope[1014][3]["skips"][<invalid-map:68737570](r5)
			continue
		}
		r6 = "^"
		r6 = (r6 + a0)
		r6 = (r6 + "$")
		ACCU = RegExp
		r5 = new RegExp(r6)
		ACCU = Scope[1014][3]["names"][<invalid-map:68737570](r5)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_762418(a0, a1)
{
	r2 = this["namespace"]
	ACCU = typeof(a1) == "undefined"
	if (typeof(a1) == "undefined")
	{
		ACCU = ":"
	}
	else
	{
		ACCU = a1
	}
	r2 = (r2 + ACCU)
	r2 = (r2 + a0)
	r0 = Scope[1014][3](r2)
	r0[<invalid-map:676f6c] = this[<invalid-map:676f6c]
	return r0
}
function func_unknown_761694(a0)
{
	r0 = Scope[1014]
	Scope[1015][2] = a0
	Scope[1015][3] = null
	Scope[1015][4] = null
	Scope[1015][5] = null
	Scope[1015][6] = null
	Scope[1015][7] = func_unknown_761725
	Scope[1015][3] = undefined
	Scope[1015][4] = null
	Scope[1015][5] = undefined
	Scope[1015][6] = undefined
	Scope[1015][7]["namespace"] = Scope[1015][2]
	Scope[1015][7]["useColors"] = Scope[1014][3]["useColors"]()
	Scope[1015][7][<invalid-map:6f6c6f63] = Scope[1014][3]["selectColor"](Scope[1015][2])
	Scope[1015][7]["extend"] = Scope[1014][4]
	Scope[1015][7]["destroy"] = Scope[1014][3]["destroy"]
	r4 = "enabled"
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_762285
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_762358
	ACCU = Object["defineProperty"](Scope[1015][7], r4, {"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value})
	if (typeof(Scope[1014][3]["init"]) == "function")
	{
		ACCU = Scope[1014][3]["init"](Scope[1015][7])
	}
	return Scope[1015][7]
}
