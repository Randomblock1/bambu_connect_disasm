async function func_unknown_1179883()
{
	r3 = <closure>
	r4 = this
	r0 = ACCU
	r3 = <context>
	try
	{
		ACCU = process["env"]["JEST_WORKER_ID"]
		if (process["env"]["JEST_WORKER_ID"])
		{
			ACCU = Scope[1][1942]()
		}
		else
		{
			ACCU = undefined
		}
		r1 = ACCU
		r2 = undefined
		r4 = <context>
		try
		{
			r7 = Scope[1][1945]()
			r6 = WebAssembly[<invalid-map:706d6f63](r7)
			r5 = r0
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r0)
			if (!r6 === 0)
			{
				throw r5
				r2 = r5
				ACCU = r2
			}
		}
		catch
		{
			ACCU = null
			ACCU = r1
			if (!r1)
			{
				ACCU = Scope[1][1942]()
			}
			r7 = ACCU
			r6 = WebAssembly[<invalid-map:706d6f63](r7)
			r5 = r0
			r5 = await r6
			r6 = _GeneratorGetResumeMode(r0)
			if (!r6 === 0)
			{
				throw r5
			}
			r2 = r5
			ACCU = r2
		}
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_url"] = func_unknown_1180078
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_status"] = func_unknown_1180104
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_message_begin"] = func_unknown_1180224
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_header_field"] = func_unknown_1180288
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_header_value"] = func_unknown_1180412
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_headers_complete"] = func_unknown_1180540
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_body"] = func_unknown_1180616
		{"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}["wasm_on_message_complete"] = func_unknown_1180737
		{"env": <uninitialized_value}["env"] = {"wasm_on_url": <uninitialized_value, "wasm_on_status": <uninitialized_value, "wasm_on_message_begin": <uninitialized_value, "wasm_on_header_field": <uninitialized_value, "wasm_on_header_value": <uninitialized_value, "wasm_on_headers_complete": <uninitialized_value, "wasm_on_body": <uninitialized_value, "wasm_on_message_complete": <uninitialized_value}
		r5 = WebAssembly[<invalid-map:74736e69](r2, {"env": <uninitialized_value})
		r4 = r0
		r4 = await r5
		r5 = _GeneratorGetResumeMode(r0)
		if (!r5 === 0)
		{
			throw r4
		}
		r5 = r4
		r4 = r0
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1180737(a0)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	ACCU = Scope[1][2029]["onMessageComplete"]()
	if (!Scope[1][2029]["onMessageComplete"]())
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180616(a0, a1, a2)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	r1 = (a1 - Scope[1][2032])
	r0 = (r1 + Scope[1][2030]["byteOffset"])
	ACCU = Scope[1][2023]
	r5 = r0
	r6 = a2
	r3 = new Scope[1][2023](Scope[1][2030]["buffer"], r5, r6)
	ACCU = Scope[1][2029]["onBody"](r3)
	if (!Scope[1][2029]["onBody"](r3))
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180540(a0, a1, a2, a3)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	//ToBoolean
	r3 = a2
	//ToBoolean
	r4 = a3
	r2 = a1
	ACCU = Scope[1][2029]["onHeadersComplete"](r2, r3, r4)
	if (!Scope[1][2029]["onHeadersComplete"](r2, r3, r4))
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180412(a0, a1, a2)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	r1 = (a1 - Scope[1][2032])
	r0 = (r1 + Scope[1][2030]["byteOffset"])
	ACCU = Scope[1][2023]
	r5 = r0
	r6 = a2
	r3 = new Scope[1][2023](Scope[1][2030]["buffer"], r5, r6)
	ACCU = Scope[1][2029]["onHeaderValue"](r3)
	if (!Scope[1][2029]["onHeaderValue"](r3))
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180288(a0, a1, a2)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	r1 = (a1 - Scope[1][2032])
	r0 = (r1 + Scope[1][2030]["byteOffset"])
	ACCU = Scope[1][2023]
	r5 = r0
	r6 = a2
	r3 = new Scope[1][2023](Scope[1][2030]["buffer"], r5, r6)
	ACCU = Scope[1][2029]["onHeaderField"](r3)
	if (!Scope[1][2029]["onHeaderField"](r3))
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180224(a0)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	ACCU = Scope[1][2029]["onMessageBegin"]()
	if (!Scope[1][2029]["onMessageBegin"]())
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180104(a0, a1, a2)
{
	ACCU = Scope[1][1976](Scope[1][2029]["ptr"] === a0)
	r1 = (a1 - Scope[1][2032])
	r0 = (r1 + Scope[1][2030]["byteOffset"])
	ACCU = Scope[1][2023]
	r5 = r0
	r6 = a2
	r3 = new Scope[1][2023](Scope[1][2030]["buffer"], r5, r6)
	ACCU = Scope[1][2029]["onStatus"](r3)
	if (!Scope[1][2029]["onStatus"](r3))
	{
		ACCU = 0
	}
	return ACCU
}
function func_unknown_1180078(a0, a1, a2)
{
	return 0
}
function func_unknown_1174238()
{
	r3 = Scope[1]
	Scope[745][2] = null
	Scope[745][3] = null
	Scope[745][4] = null
	Scope[745][5] = null
	Scope[745][6] = null
	Scope[745][7] = null
	Scope[745][8] = null
	Scope[745][9] = null
	Scope[745][10] = null
	Scope[745][11] = null
	Scope[745][12] = null
	Scope[745][13] = null
	Scope[745][14] = null
	Scope[745][15] = null
	Scope[745][16] = null
	Scope[745][17] = null
	Scope[745][18] = null
	Scope[745][19] = null
	Scope[745][20] = null
	Scope[745][21] = null
	Scope[745][22] = func_unknown_1174644
	Scope[745][23] = null
	Scope[745][24] = null
	Scope[745][25] = func_unknown_1174888
	Scope[745][26] = func_unknown_1177461
	Scope[745][27] = func_unknown_1177554
	Scope[745][28] = func_unknown_1178359
	Scope[745][29] = func_unknown_1178645
	Scope[745][30] = func_unknown_1178736
	Scope[745][31] = func_unknown_1178774
	if (Scope[1][1974])
	{
		return Scope[1][1973]
	}
	Scope[1][1974] = 1
	Scope[745][2] = Scope[1][1876]
	r4 = Scope[1][1960]()
	Scope[745][3] = r4["ReadableStreamFrom"]
	Scope[745][4] = r4["isBlobLike"]
	Scope[745][5] = r4["isReadableStreamLike"]
	Scope[745][6] = r4["readableStreamClose"]
	Scope[745][7] = r4["createDeferredPromise"]
	Scope[745][8] = r4["fullyReadBody"]
	Scope[745][9] = r4["extractMimeType"]
	Scope[745][10] = r4["utf8DecodeBytes"]
	r4 = Scope[1][1969]()
	Scope[745][11] = r4[<undefined]
	r4 = Scope[1][1963]()
	Scope[745][12] = r4["kState"]
	r4 = Scope[1][1957]()
	Scope[745][13] = r4["webidl"]
	Scope[745][14] = Scope[1][45][<undefined]
	Scope[745][15] = Scope[1][40]
	Scope[745][16] = Scope[1][44]["isErrored"]
	Scope[745][17] = Scope[1][44]["isDisturbed"]
	Scope[745][18] = Scope[1][50]["isArrayBuffer"]
	r4 = Scope[1][1954]()
	Scope[745][19] = r4["serializeAMimeType"]
	r4 = Scope[1][1972]()
	Scope[745][20] = r4["multipartFormDataParser"]
	Scope[745][21] = new <undefined(func_unknown_1177166)
	ACCU = globalThis["FinalizationRegistry"]
	if (globalThis["FinalizationRegistry"])
	{
		r6 = "v18"
		r4 = process["version"][<invalid-map:65646e69](r6)
		ACCU = !(r4 === 0)
	}
	Scope[745][23] = ACCU
	Scope[745][24] = undefined
	if (Scope[745][23])
	{
		ACCU = FinalizationRegistry
		Scope[745][24] = new FinalizationRegistry(func_unknown_1174761)
	}
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["extractBody"] = Scope[745][25]
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["safelyExtractBody"] = func_unknown_1177166
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["cloneBody"] = func_unknown_1177326
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["mixinBody"] = func_unknown_1178307
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["streamRegistry"] = Scope[745][24]
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["hasFinalizationRegistry"] = Scope[745][23]
	{"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}["bodyUnusable"] = Scope[745][29]
	Scope[1][1973] = {"extractBody": <uninitialized_value, "safelyExtractBody": <uninitialized_value, "cloneBody": <uninitialized_value, "mixinBody": <uninitialized_value, "streamRegistry": <uninitialized_value, "hasFinalizationRegistry": <uninitialized_value, "bodyUnusable": <uninitialized_value}
	return Scope[1][1973]
}
function func_unknown_1174761(a0)
{
	r1 = a0[<invalid-map:65726564]
	r0 = r1()
	if (r1())
	{
		if (!(r0["locked"]))
		{
			if (!(Scope[745][17](r0)))
			{
				if (!(Scope[745][16](r0)))
				{
					r2 = r0["cancel"]
					r4 = "Response object has been garbage collected"
					r2 = r2(r4)
					r1 = r2[<invalid-map:63746163]
					ACCU = r1(Scope[745][22])
				}
			}
		}
	}
	return undefined
}
function func_unknown_1178774(a0)
{
	r2 = a0[Scope[745][12]]
	r0 = r2["headersList"]
	r1 = Scope[745][9](r0)
	ACCU = r1 === "failure"
	if (r1 === "failure")
	{
		ACCU = null
	}
	else
	{
		ACCU = r1
	}
	return ACCU
}
function func_unknown_1178736(a0)
{
	r2 = Scope[745][10](a0)
	return <invalid-map:4e4f534a[<invalid-map:73726170](r2)
}
function func_unknown_1178645(a0)
{
	r1 = a0[Scope[745][12]]
	r0 = r1[<undefined]
	ACCU = !(r1[<undefined] == null)
	if (!(r1[<undefined] == null))
	{
		r1 = r0["stream"]
		ACCU = r1["locked"]
		if (!r1["locked"])
		{
			r3 = r0["stream"]
			ACCU = Scope[745][2]["isDisturbed"](r3)
		}
	}
	return ACCU
}
async function func_unknown_1178359(a0, a1, a2)
{
	r2 = Scope[745]
	Scope[746][2] = a1
	r3 = <closure>
	r4 = this
	r0 = a1
	Scope[746][3] = null
	ACCU = null
	Scope[746][4] = null
	r3 = <context>
	try
	{
		ACCU = Scope[745][13]["brandCheck"](a0, a2)
		if (Scope[745][29](a0))
		{
			r5 = "Body is unusable: Body has already been read"
			ACCU = TypeError
			throw new TypeError(r5)
		}
		r5 = a0[Scope[745][12]]
		ACCU = Scope[745][26](r5)
		Scope[746][3] = Scope[745][7]()
		Scope[746][4] = func_unknown_1178483
		r4 = a0[Scope[745][12]]
		ACCU = r4[<undefined] == null
		if (r4[<undefined] == null)
		{
			r5 = Buffer["allocUnsafe"](0)
			ACCU = func_unknown_1178500(r5)
			ACCU = Scope[746][3]["promise"]
		}
		else
		{
			r5 = a0[Scope[745][12]]
			r5 = r5[<undefined]
			r5 = Scope[745][8](r5, func_unknown_1178500, Scope[746][4])
			r4 = r0
			r4 = await r5
			r5 = _GeneratorGetResumeMode(r0)
			if (!r5 === 0)
			{
				throw r4
			}
			ACCU = Scope[746][3]["promise"]
		}
		r5 = ACCU
		r4 = r0
		ACCU = r5
		return r5
	}
	catch {}
	r5 = ACCU
	r4 = r0
	return r5
}
function func_unknown_1178500(a0)
{
	r0 = <context>
	try
	{
		r3 = Scope[746][2](a0)
		ACCU = Scope[746][3]["resolve"](r3)
	}
	catch
	{
		r1 = ACCU
		ACCU = null
		r1 = Scope[746]
		ACCU = Scope[746][4](Scope[747][2])
		ACCU = Scope[746]
	}
	return undefined
}
function func_unknown_1178483(a0)
{
	return Scope[746][3]["reject"](a0)
}
function func_unknown_1178307(a0)
{
	r2 = a0["prototype"]
	r3 = Scope[745][27](a0)
	ACCU = Object[<invalid-map:69737361](r2, r3)
	return undefined
}
function func_unknown_1177554(a0)
{
	r0 = Scope[745]
	Scope[748][2] = a0
	{"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}["blob"] = func_unknown_1177569
	{"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}["arrayBuffer"] = func_unknown_1177673
	{"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}["text"] = func_unknown_1177726
	{"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}["json"] = func_unknown_1177753
	{"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}["formData"] = func_unknown_1177784
	{"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}["bytes"] = func_unknown_1178254
	return {"blob": <uninitialized_value, "arrayBuffer": <uninitialized_value, "text": <uninitialized_value, "json": <uninitialized_value, "formData": <uninitialized_value, "bytes": <uninitialized_value}
}
function func_unknown_1178254()
{
	r1 = this
	return Scope[745][28](r1, func_unknown_1178271, Scope[748][2])
}
function func_unknown_1178271(a0)
{
	ACCU = Uint8Array
	return new Uint8Array(Uint8Array)
}
function func_unknown_1177784()
{
	r0 = Scope[748]
	Scope[749][2] = this
	return Scope[745][28](Scope[749][2], func_unknown_1177801, Scope[748][2])
}
function func_unknown_1177801(a0)
{
	r10 = Scope[745][31]
	r11 = Scope[749][2]
	r0 = Scope[745][31](Scope[749][2])
	if (!Scope[745][31](Scope[749][2]) == null)
	{
		r10 = r0["essence"]
		CASE_1 = r10 === "application/x-www-form-urlencoded"
		switch ()
		case r10 === "multipart/form-data":
		{
			r8 = Scope[745][20](a0, r0)
			if (r8 === "failure")
			{
				r11 = "Failed to parse body as FormData."
				ACCU = TypeError
				throw new TypeError(r11)
			}
			r9 = new Scope[745][11](r0)
			r11 = Scope[745][12]
			r9[Scope[745][12]] = r8
			return r9
		}
		case CASE_1:
		{
			r11 = a0["toString"]
			r11 = r11()
			ACCU = <undefined
			r2 = new <undefined(r11)
			r3 = new Scope[745][11](r0)
			r11 = GetIterator(r2)
			r10 = r11["next"]
			r12 = false
			ACCU = null
			r15 = null
			r16 = <context>
			try
			{
				while (true)
				{
					r12 = true
					r17 = r10()
					if (r17["done"]) break
					r17 = r17["value"]
					r12 = false
					r1 = r17
					r19 = GetIterator(r1)
					r18 = r19["next"]
					r20 = false
					ACCU = null
					r23 = null
					r24 = <context>
					try
					{
						if (!false)
						r20 = true
						r25 = r18()
						ACCU = r25["done"]
							&& (!r25["done"])
						{
							r25 = r25["value"]
							r20 = false
							ACCU = r25
						}
						else
						{
							r6 = undefined
							if (!r20)
							r20 = true
							r25 = r18()
								&& (!r25["done"])
							{
								r25 = r25["value"]
								r20 = false
								ACCU = r25
							}
							else
							{
								r7 = undefined
								r22 = -1
								r21 = -1
							}
						}
					}
					catch
					{
						r22 = ACCU
						r21 = 0
						r23 = null
					}
					ACCU = r20
					if (!r20)
					{
						r26 = <context>
						try
						{
							if (!r19["return"] == undefined)
							{
								r27 = r19["return"]
								ACCU = r27()
							}
							catch {}
							if (!r21 === 0) continue
							ACCU = r23
							r13 = 0
							r15 = null
							r14 = r22
							break
							r17 = r3[<undefined]
							ACCU = r17(r6, r7)
						}
						r14 = -1
						r13 = -1
					}
				}
			}
			catch
			{
				r14 = ACCU
				r13 = 0
				r15 = null
			}
			if (!r12)
			{
				r17 = <context>
				try
				{
					if (!r11["return"] == undefined)
					{
						r18 = r11["return"]
						ACCU = r18()
					}
					catch {}
				}
			}
			if (r13 === 0)
			{
				ACCU = r15
				throw r14
			}
			return r3
		}
	}
	default:
	{}
	r11 = "Content-Type was not one of \"multipart/form-data\" or \"application/x-www-form-urlencoded\"."
	ACCU = TypeError
	throw new TypeError(r11)
}
function func_unknown_1177753()
{
	r1 = this
	return Scope[745][28](r1, Scope[745][30], Scope[748][2])
}
function func_unknown_1177726()
{
	r1 = this
	return Scope[745][28](r1, Scope[745][10], Scope[748][2])
}
function func_unknown_1177673()
{
	r1 = this
	return Scope[745][28](r1, func_unknown_1177690, Scope[748][2])
}
function func_unknown_1177690(a0)
{
	ACCU = Uint8Array
	r0 = new Uint8Array(Uint8Array)
	return r0["buffer"]
}
function func_unknown_1177569()
{
	r0 = Scope[748]
	Scope[750][2] = this
	return Scope[745][28](Scope[750][2], func_unknown_1177586, Scope[748][2])
}
function func_unknown_1177586(a0)
{
	r0 = Scope[745][31](Scope[750][2])
	if (Scope[745][31](Scope[750][2]) == null)
	{
		r0 = ""
	}
	else
	{
		if (r0)
		{
			r0 = Scope[745][19](r0)
		}
	}
	[0][0] = a0
	{"type": <uninitialized_value}["type"] = r0
	ACCU = Scope[745][14]
	return new Scope[745][14]([0], {"type": <uninitialized_value})
}
function func_unknown_1177461(a0)
{
	if (a0["aborted"])
	{
		r1 = "The operation was aborted."
		r2 = "AbortError"
		ACCU = <undefined
		throw new <undefined(r1, r2)
	}
	return undefined
}
function func_unknown_1177326(a0, a1)
{
	r3 = a1["stream"]
	r2 = r3["tee"]
	r2 = r2()
	r4 = GetIterator(r2)
	r3 = r4["next"]
	r5 = false
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		if (!false)
		r5 = true
		r10 = r3()
		ACCU = r10["done"]
			&& (!r10["done"])
		{
			r10 = r10["value"]
			r5 = false
			ACCU = r10
		}
		else
		{
			r0 = undefined
			if (!r5)
			r5 = true
			r10 = r3()
				&& (!r10["done"])
			{
				r10 = r10["value"]
				r5 = false
				ACCU = r10
			}
			else
			{
				r1 = undefined
				r7 = -1
				r6 = -1
			}
		}
	}
	catch
	{
		r7 = ACCU
		r6 = 0
		r8 = null
	}
	if (!r5)
	{
		r11 = <context>
		try
		{
			if (!r4["return"] == undefined)
			{
				r12 = r4["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r6 === 0)
	{
		ACCU = r8
		throw r7
	}
	if (Scope[745][23])
	{
		ACCU = WeakRef
		r5 = new WeakRef(r0)
		ACCU = Scope[745][24][<invalid-map:69676572](a0, r5)
	}
	a1["stream"] = r0
	{"stream": <uninitialized_value, "length": <uninitialized_value, "source": <uninitialized_value}["stream"] = r1
	{"stream": <uninitialized_value, "length": <uninitialized_value, "source": <uninitialized_value}["length"] = a1["length"]
	{"stream": <uninitialized_value, "length": <uninitialized_value, "source": <uninitialized_value}["source"] = a1["source"]
	return {"stream": <uninitialized_value, "length": <uninitialized_value, "source": <uninitialized_value}
}
function func_unknown_1177166(a0, a1)
{
	r0 = a0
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
	if (r0 instanceof <undefined)
	{
		r3 = !(Scope[745][2]["isDisturbed"](r0))
		r4 = "The body has already been consumed."
		ACCU = Scope[745][15](r3, r4)
		r3 = !(r0["locked"])
		r4 = "The stream is locked."
		ACCU = Scope[745][15](r3, r4)
	}
	return Scope[745][25](r0, r1)
}
function func_unknown_1174888(a0, a1)
{
	r17 = Scope[745]
	Scope[751][2] = null
	Scope[751][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = false
	}
	else
	{
		ACCU = a1
	}
	r0 = ACCU
	r18 = Scope[751]
	Scope[752][2] = null
	Scope[752][3] = null
	Scope[752][4] = null
	Scope[752][2] = null
	if (Scope[751][2] instanceof <undefined)
	{
		Scope[752][2] = Scope[751][2]
	}
	else
	{
		if (Scope[745][4](Scope[751][2]))
		{
			Scope[752][2] = Scope[751][2]["stream"]()
		}
		else
		{
			{"pull": <uninitialized_value, "start": <uninitialized_value, "type": "bytes"}["pull"] = func_unknown_1174990
			{"pull": <uninitialized_value, "start": <uninitialized_value, "type": "bytes"}["start"] = func_unknown_1175096
			ACCU = <undefined
			Scope[752][2] = new <undefined({"pull": <uninitialized_value, "start": <uninitialized_value, "type": "bytes"})
		}
	}
	r20 = Scope[745][5](Scope[752][2])
	ACCU = Scope[745][15](r20)
	Scope[752][3] = null
	Scope[752][4] = null
	r2 = null
	r3 = null
	if (typeof(Scope[751][2]) == "string")
	{
		Scope[752][4] = Scope[751][2]
		r3 = "text/plain;charset=UTF-8"
	}
	else
	{
		if (Scope[751][2] instanceof <undefined)
		{
			Scope[752][4] = Scope[751][2]["toString"]()
			r3 = "application/x-www-form-urlencoded;charset=UTF-8"
		}
		else
		{
			if (Scope[745][18](Scope[751][2]))
			{
				r20 = Scope[751][2][<invalid-map:63696c73]()
				ACCU = Uint8Array
				Scope[752][4] = new Uint8Array(r20)
			}
			else
			{
				if (ArrayBuffer[<invalid-map:69567369](Scope[751][2]))
				{
					r20 = Scope[751][2]["buffer"][<invalid-map:63696c73](Scope[751][2]["byteOffset"], (Scope[751][2]["byteOffset"] + Scope[751][2]["byteLength"]))
					ACCU = Uint8Array
					Scope[752][4] = new Uint8Array(r20)
				}
				else
				{
					r20 = Scope[745][2]
					r21 = Scope[751][2]
					if (Scope[745][2]["isFormDataLike"](Scope[751][2]))
					{
						r19 = Scope[752]
						Scope[753][2] = null
						r20 = "----formdata-undici-0"
						r25 = <invalid-map:6874614d[<invalid-map:646e6172]()
						r25 = (r25 * 100000000000.0)
						r22 = String(<invalid-map:6874614d["floor"](r25))
						r21 = r22[<invalid-map:53646170]
						r23 = 11
						r24 = "0"
						r4 = (r20 + String(r21(11, r24)))
						r20 = "--"
						r20 = (r20 + String(r4))
						r5 = (r20 + "\r\nContent-Disposition: form-data")
						r6 = func_unknown_1175718
						r7 = func_unknown_1175787
						Scope[753][2] = []
						ACCU = Uint8Array
						r8 = new Uint8Array([13, 10])
						r2 = 0
						r9 = false
						r21 = GetIterator(Scope[751][2])
						r20 = r21["next"]
						r22 = false
						ACCU = null
						r26 = <context>
						r25 = null
						try
						{
							while (true)
							{
								r22 = true
								r27 = r20()
								if (r27["done"]) break
								r27 = r27["value"]
								r22 = false
								r1 = r27
								r29 = GetIterator(r1)
								r28 = r29["next"]
								r30 = false
								ACCU = null
								r33 = null
								r34 = <context>
								try
								{
									if (!false)
									r30 = true
									r35 = r28()
									ACCU = r35["done"]
										&& (!r35["done"])
									{
										r35 = r35["value"]
										r30 = false
										ACCU = r35
									}
									else
									{
										r13 = undefined
										if (!r30)
										r30 = true
										r35 = r28()
											&& (!r35["done"])
										{
											r35 = r35["value"]
											r30 = false
											ACCU = r35
										}
										else
										{
											r14 = undefined
											r32 = -1
											r31 = -1
										}
									}
								}
								catch
								{
									r32 = ACCU
									r31 = 0
									r33 = null
								}
								ACCU = r30
								if (!r30)
								{
									r36 = <context>
									try
									{
										if (!r29["return"] == undefined)
										{
											r37 = r29["return"]
											ACCU = r37()
										}
										catch {}
										if (r31 === 0)
										{
											ACCU = r33
											r23 = 0
											r25 = null
											r24 = r32
											break
											if (typeof(r14) == "string")
											{
												r30 = "; name=\""
												r32 = r7(r13)
												r30 = (r30 + String(r6(r32)))
												r30 = (r30 + "\"\r\n\r\n")
												r30 = (r30 + String(r7(r14)))
												r29 = (r5 + (r30 + "\r\n"))
												r16 = Scope[None][21]["encode"](r29)
												ACCU = Scope[753][2][<invalid-map:68737570](r16)
												r27 = r2
												r2 = (r2 + r16["byteLength"])
												continue
												r29 = String(r5)
												r29 = (r29 + "; name=\"")
												r31 = r7(r13)
												r29 = (r29 + String(r6(r31)))
												r29 = (r29 + "\"")
												if (r14["name"])
												{
													r30 = "; filename=\""
													r32 = r14["name"]
													r30 = (r30 + String(r6(r32)))
													ACCU = (r30 + "\"")
												}
												else
												{
													r29 = (r29 + "")
													r30 = "\r\nContent-Type:"
													if (!r14["type"])
													{
														r30 = (r30 + String("application/octet-stream"))
														r29 = (r29 + (r30 + "\r\n\r\n"))
														r15 = Scope[None][21]["encode"](r29)
														r29 = r15
														r30 = r14
														r31 = r8
														ACCU = Scope[753][2][<invalid-map:68737570](r29, r30, r31)
														if (typeof(r14["size"]) == "number")
														{
															r28 = r15["byteLength"]
															r28 = (r28 + r14["size"])
															r27 = r2
															r2 = (r2 + (r28 + r8["byteLength"]))
															continue
															r9 = true
														}
														r24 = -1
														r23 = -1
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
							r24 = ACCU
							r23 = 0
							r25 = null
						}
						if (!r22)
						{
							r27 = <context>
							try
							{
								if (!r21["return"] == undefined)
								{
									r28 = r21["return"]
									ACCU = r28()
								}
								catch {}
							}
						}
						if (r23 === 0)
						{
							ACCU = r25
							throw r24
						}
						r22 = "--"
						r22 = (r22 + String(r4))
						r22 = (r22 + "--")
						r10 = Scope[745][21]["encode"](r22)
						ACCU = Scope[753][2][<invalid-map:68737570](r10)
						r20 = r2
						r2 = (r2 + r10["byteLength"])
						if (r9)
						{
							r2 = null
						}
						Scope[752][4] = Scope[751][2]
						Scope[752][3] = func_unknown_1176316
						r20 = "multipart/form-data; boundary="
						r3 = (r20 + String(r4))
						ACCU = Scope[752]
					}
					else
					{
						if (Scope[745][4](Scope[751][2]))
						{
							Scope[752][4] = Scope[751][2]
							r2 = Scope[751][2]["size"]
							if (Scope[751][2]["type"])
							{
								r3 = Scope[751][2]["type"]
							}
						}
						else
						{
							if (typeof(Scope[751][2][Symbol[<invalid-map:6e797361]]) == "function")
							{
								if (r0)
								{
									r21 = "keepalive"
									ACCU = TypeError
									throw new TypeError(r21)
								}
								if (Scope[745][2]["isDisturbed"](Scope[751][2]))
									|| (Scope[751][2]["locked"])
								{
									r21 = "Response body object should not be disturbed or locked"
									ACCU = TypeError
									throw new TypeError(r21)
								}
								ACCU = Scope[751][2] instanceof <undefined
								if (Scope[751][2] instanceof <undefined)
								{
									ACCU = Scope[751][2]
								}
								else
								{
									ACCU = Scope[745][3](Scope[751][2])
								}
								Scope[752][2] = ACCU
							}
						}
					}
				}
			}
		}
	}
	ACCU = typeof(Scope[752][4]) == "string"
	if (!typeof(Scope[752][4]) == "string")
	{
		ACCU = Scope[745][2]["isBuffer"](Scope[752][4])
	}
	if (ACCU)
	{
		r2 = Buffer["byteLength"](Scope[752][4])
	}
	if (!Scope[752][3] == null)
	{
		r19 = Scope[752]
		Scope[754][2] = null
		Scope[754][2] = undefined
		{"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"}["start"] = func_unknown_1176803
		{"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"}["pull"] = func_unknown_1176848
		{"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"}["cancel"] = func_unknown_1177079
		ACCU = <undefined
		Scope[752][2] = new <undefined({"start": <uninitialized_value, "pull": <uninitialized_value, "cancel": <uninitialized_value, "type": "bytes"})
		ACCU = Scope[752]
	}
	{"stream": <uninitialized_value, "source": <uninitialized_value, "length": <uninitialized_value}["stream"] = Scope[752][2]
	{"stream": <uninitialized_value, "source": <uninitialized_value, "length": <uninitialized_value}["source"] = Scope[752][4]
	{"stream": <uninitialized_value, "source": <uninitialized_value, "length": <uninitialized_value}["length"] = r2
	[0, 0][0] = {"stream": <uninitialized_value, "source": <uninitialized_value, "length": <uninitialized_value}
	[0, 0][1] = r3
	return [0, 0]
}
function func_unknown_1177079(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = Scope[754][2]["return"]()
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
function func_unknown_1176848(a0)
{
	r4 = Scope[754]
	ACCU = a0
	Scope[755][2] = a0
	r5 = <closure>
	r6 = this
	r0 = a0
	r5 = <context>
	try
	{
		r7 = Scope[754][2]["next"]()
		r6 = r0
		r6 = await r7
		r7 = _GeneratorGetResumeMode(r0)
		if (!r7 === 0)
		{
			throw r6
		}
		r1 = r6["value"]
		r2 = r6["done"]
		if (r6["done"])
		{
			ACCU = <undefined(func_unknown_1176910)
		}
		else
		{
			if (!Scope[745][16](Scope[752][2]))
			{
				ACCU = Uint8Array
				r3 = new Uint8Array(r1)
				if (r3["byteLength"])
				{
					ACCU = Scope[755][2]["enqueue"](r3)
				}
			}
		}
		r6 = r0
		ACCU = Scope[755][2]["desiredSize"] > 0
		return Scope[755][2]["desiredSize"] > 0
	}
	catch {}
	r7 = ACCU
	r6 = r0
	return r7
}
function func_unknown_1176910()
{
	ACCU = Scope[755][2][<undefined]()
	if (!Scope[755][2]["byobRequest"] == null)
	{
		ACCU = Scope[755][2]["byobRequest"]["respond"](0)
	}
	return undefined
}
