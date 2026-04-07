function func_unknown_143653()
{
	return undefined
}
function func_unknown_143469(a0, a1)
{
	if (a1)
	{
		a0["super_"] = a1
		r3 = a1["prototype"]
		{"value": <uninitialized_value, "enumerable": <false, "writable": <true, "configurable": <true}["value"] = a0
		{"constructor": <uninitialized_value}["constructor"] = {"value": <uninitialized_value, "enumerable": <false, "writable": <true, "configurable": <true}
		r1 = Object[<invalid-map:61657263](r3, {"constructor": <uninitialized_value})
		a0["prototype"] = Object[<invalid-map:61657263](r3, {"constructor": <uninitialized_value})
		ACCU = r1
	}
	return undefined
}
function func_unknown_140166()
{
	r21 = Scope[1]
	Scope[1378][2] = null
	Scope[1378][3] = null
	Scope[1378][4] = null
	Scope[1378][5] = null
	Scope[1378][6] = null
	if (Scope[1][279])
	{
		return Scope[1][178][<invalid-map:6f707865]
	}
	Scope[1][279] = 1
	Scope[1378][2] = Scope[1][26]["Buffer"]
	r22 = Scope[1][181]()
	r0 = r22["ObjectDefineProperty"]
	r1 = r22["ObjectKeys"]
	Scope[1378][3] = r22["ReflectApply"]
	r22 = Scope[1][215]()
	r23 = r22["promisify"]
	r2 = r23["custom"]
	r22 = Scope[1][275]()
	r3 = r22["streamReturningOperators"]
	r4 = r22["promiseReturningOperators"]
	r22 = Scope[1][219]()
	r23 = r22["codes"]
	Scope[1378][4] = r23["ERR_ILLEGAL_CONSTRUCTOR"]
	r5 = Scope[1][273]()
	r22 = Scope[1][246]()
	r6 = r22["setDefaultHighWaterMark"]
	r7 = r22["getDefaultHighWaterMark"]
	r22 = Scope[1][270]()
	r8 = r22["pipeline"]
	r22 = Scope[1][234]()
	r9 = r22["destroyer"]
	r10 = Scope[1][231]()
	Scope[1378][5] = Scope[1][278]()
	r11 = Scope[1][229]()
	r23 = Scope[1][237]()
	ACCU = r23["Stream"]
	r23 = r23["Stream"]
	Scope[1][178][<invalid-map:6f707865] = ACCU
	Scope[1378][6] = r23
	Scope[1378][6]["isDestroyed"] = r11["isDestroyed"]
	Scope[1378][6]["isDisturbed"] = r11["isDisturbed"]
	Scope[1378][6]["isErrored"] = r11["isErrored"]
	Scope[1378][6]["isReadable"] = r11["isReadable"]
	Scope[1378][6]["isWritable"] = r11["isWritable"]
	Scope[1378][6]["Readable"] = Scope[1][252]()
	r24 = r1(r3)
	r23 = GetIterator(r24)
	r22 = r23["next"]
	r24 = false
	ACCU = null
	r27 = null
	r28 = <context>
	try
	{
		while (true)
		{
			r24 = true
			r29 = r22()
			if (r29["done"]) break
			r29 = r29["value"]
			r24 = false
			r12 = r29
			r19 = r12
			r29 = Scope[1378]
			Scope[1379][2] = null
			Scope[1379][2] = r3[r12]
			r32 = "name"
			{"value": <uninitialized_value}["value"] = Scope[1379][2]["name"]
			ACCU = r0(func_unknown_140738, r32, {"value": <uninitialized_value})
			r32 = "length"
			{"value": <uninitialized_value}["value"] = Scope[1379][2]["length"]
			ACCU = r0(func_unknown_140738, r32, {"value": <uninitialized_value})
			{"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true}["value"] = func_unknown_140738
			r32 = r12
			ACCU = r0(Scope[1378][6]["Readable"]["prototype"], r32, {"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true})
			ACCU = Scope[1378]
		}
		ACCU = -1
		r26 = -1
		r25 = -1
	}
	catch
	{
		r26 = ACCU
		r25 = 0
		r27 = null
	}
	if (!r24)
	{
		r29 = <context>
		try
		{
			if (!r23["return"] == undefined)
			{
				r30 = r23["return"]
				ACCU = r30()
			}
			catch {}
		}
	}
	if (r25 === 0)
	{
		ACCU = r27
		throw r26
	}
	r24 = r1(r4)
	r23 = GetIterator(r24)
	r22 = r23["next"]
	r24 = false
	ACCU = null
	r27 = null
	r28 = <context>
	try
	{
		while (true)
		{
			r24 = true
			r29 = r22()
			if (r29["done"]) break
			r29 = r29["value"]
			r24 = false
			r13 = r29
			r16 = r13
			r29 = Scope[1378]
			Scope[1380][2] = null
			Scope[1380][2] = r4[r13]
			r32 = "name"
			{"value": <uninitialized_value}["value"] = Scope[1380][2]["name"]
			ACCU = r0(func_unknown_141035, r32, {"value": <uninitialized_value})
			r32 = "length"
			{"value": <uninitialized_value}["value"] = Scope[1380][2]["length"]
			ACCU = r0(func_unknown_141035, r32, {"value": <uninitialized_value})
			{"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true}["value"] = func_unknown_141035
			r32 = r13
			ACCU = r0(Scope[1378][6]["Readable"]["prototype"], r32, {"value": <uninitialized_value, "enumerable": <false, "configurable": <true, "writable": <true})
			ACCU = Scope[1378]
		}
		ACCU = -1
		r26 = -1
		r25 = -1
	}
	catch
	{
		r26 = ACCU
		r25 = 0
		r27 = null
	}
	if (!r24)
	{
		r29 = <context>
		try
		{
			if (!r23["return"] == undefined)
			{
				r30 = r23["return"]
				ACCU = r30()
			}
			catch {}
		}
	}
	if (r25 === 0)
	{
		ACCU = r27
		throw r26
	}
	Scope[1378][6]["Writable"] = Scope[1][255]()
	Scope[1378][6]["Duplex"] = Scope[1][261]()
	Scope[1378][6]["Transform"] = Scope[1][264]()
	Scope[1378][6]["PassThrough"] = Scope[1][267]()
	Scope[1378][6]["pipeline"] = r8
	r22 = Scope[1][240]()
	r14 = r22["addAbortSignal"]
	Scope[1378][6]["addAbortSignal"] = r14
	Scope[1378][6]["finished"] = r10
	Scope[1378][6]["destroy"] = r9
	Scope[1378][6]["compose"] = r5
	Scope[1378][6]["setDefaultHighWaterMark"] = r6
	Scope[1378][6]["getDefaultHighWaterMark"] = r7
	r24 = "promises"
	{"configurable": <true, "enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_141571
	ACCU = r0(Scope[1378][6], r24, {"configurable": <true, "enumerable": <true, "get": <uninitialized_value})
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_141625
	r23 = r8
	r24 = r2
	ACCU = r0(r23, r24, {"enumerable": <true, "get": <uninitialized_value})
	{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_141688
	r23 = r10
	r24 = r2
	ACCU = r0(r23, r24, {"enumerable": <true, "get": <uninitialized_value})
	Scope[1378][6]["Stream"] = Scope[1378][6]
	Scope[1378][6]["_isUint8Array"] = func_unknown_141747
	Scope[1378][6]["_uint8ArrayToBuffer"] = func_unknown_141813
	return Scope[1][178][<invalid-map:6f707865]
}
function func_unknown_141813(a0)
{
	r2 = a0["buffer"]
	r3 = a0["byteOffset"]
	r4 = a0["byteLength"]
	return Scope[1378][2]["from"](r2, r3, r4)
}
function func_unknown_141747(a0)
{
	return a0 instanceof Uint8Array
}
function func_unknown_141688()
{
	return Scope[1378][5]["finished"]
}
function func_unknown_141625()
{
	return Scope[1378][5]["pipeline"]
}
function func_unknown_141571()
{
	return Scope[1378][5]
}
function func_unknown_141035()
{
	r2 = ...
	r1 = ...
	if (r0)
	{
		throw Scope[1378][4]()
	}
	r5 = this
	r6 = r1
	return Scope[1378][3](Scope[1380][2], r5, r6)
}
function func_unknown_140738()
{
	r2 = ...
	r1 = ...
	if (r0)
	{
		throw Scope[1378][4]()
	}
	r7 = this
	r8 = r1
	r5 = Scope[1378][3](Scope[1379][2], r7, r8)
	return Scope[1378][6]["Readable"]["from"](r5)
}
function func_unknown_139759()
{
	r2 = Scope[1]
	Scope[1381][2] = null
	Scope[1381][3] = null
	Scope[1381][4] = null
	Scope[1381][5] = null
	Scope[1381][6] = null
	Scope[1381][7] = null
	if (Scope[1][277])
	{
		return Scope[1][276]
	}
	Scope[1][277] = 1
	r3 = Scope[1][181]()
	Scope[1381][2] = r3["ArrayPrototypePop"]
	Scope[1381][3] = r3["Promise"]
	r3 = Scope[1][229]()
	Scope[1381][4] = r3["isIterable"]
	Scope[1381][5] = r3["isNodeStream"]
	Scope[1381][6] = r3["isWebStream"]
	r3 = Scope[1][270]()
	Scope[1381][7] = r3["pipelineImpl"]
	r3 = Scope[1][231]()
	r0 = r3["finished"]
	ACCU = Scope[1][280]()
	{"finished": <uninitialized_value, "pipeline": <uninitialized_value}["finished"] = r0
	{"finished": <uninitialized_value, "pipeline": <uninitialized_value}["pipeline"] = func_unknown_139929
	Scope[1][276] = {"finished": <uninitialized_value, "pipeline": <uninitialized_value}
	return Scope[1][276]
}
function func_unknown_139929()
{
	r1 = Scope[1381]
	r0 = ...
	Scope[1382][2] = null
	Scope[1382][2] = r0
	ACCU = Scope[1381][3]
	return new Scope[1381][3](func_unknown_139949)
}
function func_unknown_139949(a0, a1)
{
	r4 = Scope[1382]
	Scope[1383][3] = a0
	Scope[1383][2] = a1
	r0 = undefined
	r1 = undefined
	if (Scope[1382][2][(Scope[1382][2]["length"] - 1)])
	{
		if (typeof(Scope[1382][2][(Scope[1382][2]["length"] - 1)]) == "object")
		{
			if (!Scope[1381][5](Scope[1382][2][(Scope[1382][2]["length"] - 1)]))
			{
				if (!Scope[1381][4](Scope[1382][2][(Scope[1382][2]["length"] - 1)]))
				{
					if (!Scope[1381][6](Scope[1382][2][(Scope[1382][2]["length"] - 1)]))
					{
						r3 = Scope[1381][2](Scope[1382][2])
						r0 = r3["signal"]
						r1 = r3["end"]
					}
				}
			}
		}
	}
	{"signal": <uninitialized_value, "end": <uninitialized_value}["signal"] = r0
	{"signal": <uninitialized_value, "end": <uninitialized_value}["end"] = r1
	ACCU = Scope[1381][7](Scope[1382][2], func_unknown_140070, {"signal": <uninitialized_value, "end": <uninitialized_value})
	return undefined
}
function func_unknown_140070(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[1383][2](a0)
	}
	else
	{
		ACCU = Scope[1383][3](a1)
	}
	return undefined
}
function func_unknown_134488()
{
	r13 = Scope[1]
	Scope[1384][2] = null
	Scope[1384][3] = null
	Scope[1384][4] = null
	Scope[1384][5] = null
	Scope[1384][6] = null
	Scope[1384][7] = null
	Scope[1384][8] = null
	Scope[1384][9] = null
	Scope[1384][10] = null
	Scope[1384][11] = null
	Scope[1384][12] = null
	Scope[1384][13] = null
	Scope[1384][14] = null
	Scope[1384][15] = null
	Scope[1384][16] = null
	Scope[1384][17] = null
	Scope[1384][18] = null
	Scope[1384][19] = null
	Scope[1384][20] = null
	Scope[1384][21] = null
	Scope[1384][22] = null
	Scope[1384][23] = null
	Scope[1384][24] = null
	Scope[1384][25] = null
	Scope[1384][26] = null
	Scope[1384][27] = null
	Scope[1384][28] = func_unknown_135324
	Scope[1384][29] = func_unknown_136795
	Scope[1384][30] = func_unknown_137285
	Scope[1384][31] = null
	Scope[1384][32] = func_unknown_138682
	if (Scope[1][274])
	{
		return Scope[1][216]
	}
	Scope[1][274] = 1
	ACCU = globalThis[<undefined]
	if (!globalThis[<undefined])
	{
		ACCU = Scope[1][213][<undefined]
	}
	Scope[1384][2] = ACCU
	r14 = Scope[1][219]()
	r15 = r14["codes"]
	Scope[1384][3] = r15["ERR_INVALID_ARG_VALUE"]
	Scope[1384][4] = r15["ERR_INVALID_ARG_TYPE"]
	r0 = r15["ERR_MISSING_ARGS"]
	Scope[1384][5] = r15["ERR_OUT_OF_RANGE"]
	Scope[1384][6] = r14["AbortError"]
	r14 = Scope[1][222]()
	Scope[1384][7] = r14["validateAbortSignal"]
	Scope[1384][8] = r14["validateInteger"]
	Scope[1384][9] = r14["validateObject"]
	r15 = Scope[1][181]()
	r14 = r15["Symbol"]
	r16 = "kWeak"
	Scope[1384][10] = r14(r16)
	r15 = Scope[1][181]()
	r14 = r15["Symbol"]
	r16 = "kResistStopPropagation"
	Scope[1384][11] = r14(r16)
	r14 = Scope[1][231]()
	Scope[1384][12] = r14["finished"]
	Scope[1384][13] = Scope[1][273]()
	r14 = Scope[1][240]()
	Scope[1384][14] = r14["addAbortSignalNoValidate"]
	r14 = Scope[1][229]()
	Scope[1384][15] = r14["isWritable"]
	Scope[1384][16] = r14["isNodeStream"]
	r14 = Scope[1][215]()
	r1 = r14["deprecate"]
	r14 = Scope[1][181]()
	Scope[1384][17] = r14["ArrayPrototypePush"]
	Scope[1384][18] = r14["Boolean"]
	Scope[1384][19] = r14["MathFloor"]
	Scope[1384][20] = r14["Number"]
	Scope[1384][21] = r14["NumberIsNaN"]
	Scope[1384][22] = r14["Promise"]
	Scope[1384][23] = r14[<invalid-map:6d6f7250]
	Scope[1384][24] = r14[<invalid-map:6d6f7250]
	Scope[1384][25] = r14["PromisePrototypeThen"]
	r2 = r14["Symbol"]
	r15 = "kEmpty"
	Scope[1384][26] = r2(r15)
	r15 = "kEof"
	Scope[1384][27] = r2(r15)
	r15 = <ClassBoilerplate
	r17 = r0
	ACCU = DefineClass(r15, func_unknown_137468, r17)
	Scope[1384][31] = func_unknown_137468
	r18 = "readable.asIndexedPairs will be removed in a future version."
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["asIndexedPairs"] = r1(func_unknown_136490, r18)
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["drop"] = func_unknown_138768
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}[<invalid-map:746c6966] = Scope[1384][30]
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}[<invalid-map:74616c66] = func_unknown_138570
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}[<invalid-map:70616d] = Scope[1384][28]
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["take"] = func_unknown_139123
	{"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}["compose"] = func_unknown_135104
	Scope[1][216]["streamReturningOperators"] = {"asIndexedPairs": <uninitialized_value, "drop": <uninitialized_value, <invalid-map:746c6966: <uninitialized_value, <invalid-map:74616c66: <uninitialized_value, <invalid-map:70616d: <uninitialized_value, "take": <uninitialized_value, "compose": <uninitialized_value}
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:72657665] = func_unknown_136880
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:45726f66] = func_unknown_137107
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:75646572] = func_unknown_137571
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}["toArray"] = func_unknown_138309
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:656d6f73] = Scope[1384][29]
	{<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}[<invalid-map:646e6966] = func_unknown_137038
	Scope[1][216]["promiseReturningOperators"] = {<invalid-map:72657665: <uninitialized_value, <invalid-map:45726f66: <uninitialized_value, <invalid-map:75646572: <uninitialized_value, "toArray": <uninitialized_value, <invalid-map:656d6f73: <uninitialized_value, <invalid-map:646e6966: <uninitialized_value}
	return Scope[1][216]
}
function func_unknown_137468()
{
	r5 = <invalid-map:75646572
	//FindNonDefaultConstructorOrConstruct
	r3 = <closure>
	r6 = r0
	r4 = r8
	if (!r7)
	{
		ACCU = r6
		r4 = new r4(r5)
	}
	ACCU = this
	this = r4
	this["message"] = "Reduce of an empty stream requires an initial value"
	return this
}
function func_unknown_139123(a0, a1)
{
	r0 = Scope[1384]
	Scope[1385][2] = null
	Scope[1385][3] = null
	Scope[1385][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	Scope[1385][3] = ACCU
	if (!(Scope[1385][3] == null))
	{
		r3 = "options"
		ACCU = Scope[1384][9](Scope[1385][3], r3)
	}
	ACCU = Scope[1385][3] == null
	if (Scope[1385][3] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1385][3]["signal"]
	}
	if (!(ACCU == null))
	{
		r3 = "options.signal"
		ACCU = Scope[1384][7](Scope[1385][3]["signal"], r3)
	}
	Scope[1385][2] = Scope[1384][32](Scope[1385][2])
	return func_unknown_139252[<invalid-map:6c6c6163](this)
}
async function* func_unknown_139252()
{
	r6 = <closure>
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		r10 = <context>
		try
		{
			r11 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (2):
			{
				throw r11
			}
			case (1):
			{
				r6 = 1
				r7 = r11
				break
			}
			case (0):
			{
				if (!Scope[1385][3] == null)
				{
					if (!Scope[1385][3]["signal"] == null)
					{
						if (!Scope[1385][3]["signal"] == undefined)
						{
							if (Scope[1385][3]["signal"]["aborted"])
							{
								r11 = Scope[1384][6]
								throw new Scope[1384][6](r0)
								r13 = this
								if (!this[Symbol.asyncIterator] == undefined)
								{
									r14 = this[Symbol.asyncIterator]
									r12 = r14()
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
											r20 = r11()
											r19 = r0
											r19 = _AsyncGeneratorAwait(r19, r20)
											r20 = _GeneratorGetResumeMode(r0)
											ACCU = r20 === 0
											if (!r20 === 0)
											{
												throw r19
												ACCU = r19
												r18 = r19
												if (r18["done"]) break
												r18 = r18["value"]
												r13 = false
												r3 = r18
												r5 = r3
												if (!Scope[1385][3] == null)
												{
													r18 = Scope[1385][3]
													if (!Scope[1385][3]["signal"] == null)
													{
														if (!Scope[1385][3]["signal"] == undefined)
														{
															if (Scope[1385][3]["signal"]["aborted"])
															{
																throw new Scope[1384][6](r0)
																r18 = Number(Scope[1385][2])
																Number(Scope[1385][2])--
																Scope[1385][2] = Number(Scope[1385][2])
																if (r18 > 0)
																{
																	r18 = r0
																	r19 = r5
																	r18 = _AsyncGeneratorYieldWithAwait(r18, r19)
																	switch (_GeneratorGetResumeMode(r0))
																	default:
																	{
																		throw r18
																	}
																	case (2):
																	{
																		throw r18
																	}
																	case (1):
																	{
																		r14 = 1
																		r15 = r18
																		break
																	}
																	case (0):
																	{}
																	ACCU = r18
																	if (!Scope[1385][2] <= 0) continue
																	r15 = undefined
																	r14 = 1
																	break
																	r15 = -1
																	r14 = -1
																}
															}
														}
													}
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
													r21 = r19()
													r20 = r0
													r20 = _AsyncGeneratorAwait(r20, r21)
													r21 = _GeneratorGetResumeMode(r0)
													if (!r21 === 0)
													{
														throw r20
														ACCU = r20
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
														r6 = 1
														r7 = r15
														break
														r7 = undefined
														r6 = 1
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
			r11 = ACCU
			ACCU = null
			r11 = Scope[1385]
			r12 = r0
			ACCU = _AsyncGeneratorReject(r12, Scope[1386][2])
			r7 = Scope[1385]
			ACCU = 2
			r6 = 2
		}
		catch
		{
			r7 = ACCU
			r6 = 0
			r8 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r6)
	default:
	{
		ACCU = r8
		throw r7
	}
	case (1):
	{
		r10 = r0
		r11 = r7
		return _AsyncGeneratorResolve(r10, r11, true)
	}
	case (2):
	{}
	return r7
}
function func_unknown_138768(a0, a1)
{
	r0 = Scope[1384]
	Scope[1387][2] = null
	Scope[1387][3] = null
	Scope[1387][2] = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = a1
	}
	Scope[1387][3] = ACCU
	if (!(Scope[1387][3] == null))
	{
		r3 = "options"
		ACCU = Scope[1384][9](Scope[1387][3], r3)
	}
	ACCU = Scope[1387][3] == null
	if (Scope[1387][3] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1387][3]["signal"]
	}
	if (!(ACCU == null))
	{
		r3 = "options.signal"
		ACCU = Scope[1384][7](Scope[1387][3]["signal"], r3)
	}
	Scope[1387][2] = Scope[1384][32](Scope[1387][2])
	return func_unknown_138897[<invalid-map:6c6c6163](this)
}
async function* func_unknown_138897()
{
	r6 = <closure>
	r7 = this
	r0 = _CreateJSGeneratorObject(<closure>, r7)
	ACCU = null
	r8 = null
	r9 = <context>
	try
	{
		r10 = <context>
		try
		{
			r11 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r11
			}
			case (2):
			{
				throw r11
			}
			case (1):
			{
				r6 = 1
				r7 = r11
				break
			}
			case (0):
			{
				if (!Scope[1387][3] == null)
				{
					if (!Scope[1387][3]["signal"] == null)
					{
						if (!Scope[1387][3]["signal"] == undefined)
						{
							if (Scope[1387][3]["signal"]["aborted"])
							{
								r11 = Scope[1384][6]
								throw new Scope[1384][6](r0)
								r13 = this
								if (!this[Symbol.asyncIterator] == undefined)
								{
									r14 = this[Symbol.asyncIterator]
									r12 = r14()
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
											r20 = r11()
											r19 = r0
											r19 = _AsyncGeneratorAwait(r19, r20)
											r20 = _GeneratorGetResumeMode(r0)
											ACCU = r20 === 0
											if (!r20 === 0)
											{
												throw r19
												ACCU = r19
												r18 = r19
												if (r18["done"]) break
												r18 = r18["value"]
												r13 = false
												r3 = r18
												r5 = r3
												if (!Scope[1387][3] == null)
												{
													r18 = Scope[1387][3]
													if (!Scope[1387][3]["signal"] == null)
													{
														if (!Scope[1387][3]["signal"] == undefined)
														{
															if (Scope[1387][3]["signal"]["aborted"])
															{
																throw new Scope[1384][6](r0)
																r18 = Number(Scope[1387][2])
																Number(Scope[1387][2])--
																Scope[1387][2] = Number(Scope[1387][2])
																if (!r18 <= 0) continue
																r18 = r0
																r19 = r5
																r18 = _AsyncGeneratorYieldWithAwait(r18, r19)
																switch (_GeneratorGetResumeMode(r0))
																default:
																{
																	throw r18
																}
																case (2):
																{
																	throw r18
																}
																case (1):
																{
																	r14 = 1
																	r15 = r18
																	break
																}
																case (0):
																{}
																ACCU = r18
																r15 = -1
																r14 = -1
															}
														}
													}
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
													r21 = r19()
													r20 = r0
													r20 = _AsyncGeneratorAwait(r20, r21)
													r21 = _GeneratorGetResumeMode(r0)
													if (!r21 === 0)
													{
														throw r20
														ACCU = r20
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
														r6 = 1
														r7 = r15
														break
														r7 = undefined
														r6 = 1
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
			r11 = ACCU
			ACCU = null
			r11 = Scope[1387]
			r12 = r0
			ACCU = _AsyncGeneratorReject(r12, Scope[1388][2])
			r7 = Scope[1387]
			ACCU = 2
			r6 = 2
		}
		catch
		{
			r7 = ACCU
			r6 = 0
			r8 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r6)
	default:
	{
		ACCU = r8
		throw r7
	}
	case (1):
	{
		r10 = r0
		r11 = r7
		return _AsyncGeneratorResolve(r10, r11, true)
	}
	case (2):
	{}
	return r7
}
function func_unknown_138682(a0)
{
	a0 = Scope[1384][20](a0)
	if (Scope[1384][21](a0))
	{
		return 0
	}
	if (a0 < 0)
	{
		r1 = "number"
		r2 = ">= 0"
		ACCU = Scope[1384][5]
		r3 = a0
		throw new Scope[1384][5](r1, r2, r3)
	}
	return a0
}
function func_unknown_138570(a0, a1)
{
	r0 = Scope[1384]
	Scope[1389][2] = null
	r3 = this
	r4 = a0
	r5 = a1
	Scope[1389][2] = Scope[1384][28][<invalid-map:6c6c6163](r3, r4, r5)
	return func_unknown_138623[<invalid-map:6c6c6163](this)
}
async function* func_unknown_138623()
{
	r4 = <closure>
	r5 = this
	r0 = _CreateJSGeneratorObject(<closure>, r5)
	ACCU = null
	r6 = null
	r7 = <context>
	try
	{
		r8 = <context>
		try
		{
			r9 = r0
			ACCU = _GeneratorGetResumeMode(r0)
			switch (_GeneratorGetResumeMode(r0))
			default:
			{
				throw r9
			}
			case (2):
			{
				throw r9
			}
			case (1):
			{
				r4 = 1
				r5 = r9
				break
			}
			case (0):
			{
				if (!Scope[1389][2][Symbol.asyncIterator] == undefined)
				{
					r12 = Scope[1389][2][Symbol.asyncIterator]
					r10 = Scope[1389][2][Symbol.asyncIterator]()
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
							r18 = r9()
							r17 = r0
							r17 = _AsyncGeneratorAwait(r17, r18)
							r18 = _GeneratorGetResumeMode(r0)
							ACCU = r18 === 0
							if (!r18 === 0)
							{
								throw r17
								ACCU = r17
								r16 = r17
								if (r16["done"]) break
								r16 = r16["value"]
								r11 = false
								r1 = r16
								r3 = r1
								r21 = r16
								if (!r3[Symbol.asyncIterator] == undefined)
								{
									r22 = r3[Symbol.asyncIterator]
									r18 = r22()
									r20 = r18["next"]
									r19 = undefined
									r17 = 0
									while (true)
									{
										switch (r17)
										default:
										{
											ACCU = r20(r19)
											break
										}
										case (1):
										{
											if (!r18["return"] == undefined)
											{
												r21 = r18["return"]
												ACCU = r21(r19)
												break
												r21 = r0
												r22 = r19
												r21 = _AsyncGeneratorAwait(r21, r22)
												r22 = _GeneratorGetResumeMode(r0)
												if (!r22 === 0)
												{
													throw r21
													r12 = 1
													r13 = r21
													break
												}
												case (2):
												{
													if (!r18["throw"] == undefined)
													{
														r23 = r18["throw"]
														ACCU = r23(r19)
														break
														if (!r18["return"] == undefined)
														{
															r23 = r18["return"]
															r24 = r23()
															r23 = r0
															r23 = _AsyncGeneratorAwait(r23, r24)
															r24 = _GeneratorGetResumeMode(r0)
															if (!r24 === 0)
															{
																throw r23
																ACCU = r23
																r24 = ThrowThrowMethodMissing(r0)
																r23 = r0
																r23 = _AsyncGeneratorAwait(r23, r24)
																r24 = _GeneratorGetResumeMode(r0)
																if (!r24 === 0)
																{
																	throw r23
																	ACCU = r23
																	r16 = r23
																	if (r16["done"]) break
																	r26 = r16["value"]
																	r25 = r0
																	r19 = _AsyncGeneratorResolve(r25, r26, false)
																	r17 = _GeneratorGetResumeMode(r0)
																	r18 = r16["value"]
																	if (!r17 === 1) continue
																	r12 = 1
																	r13 = r18
																	break
																	ACCU = r18
																	r13 = -1
																	r12 = -1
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
									r19 = r17()
									r18 = r0
									r18 = _AsyncGeneratorAwait(r18, r19)
									r19 = _GeneratorGetResumeMode(r0)
									if (!r19 === 0)
									{
										throw r18
										ACCU = r18
									}
									catch {}
									switch (r12)
									default:
									{
										break
									}
									case (0):
									{
										ACCU = r14
										throw r13
									}
									case (1):
									{
										r4 = 1
										r5 = r13
										break
										r5 = undefined
										r4 = 1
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
			r9 = ACCU
			ACCU = null
			r9 = Scope[1389]
			r10 = r0
			ACCU = _AsyncGeneratorReject(r10, Scope[1390][2])
			r5 = Scope[1389]
			ACCU = 2
			r4 = 2
		}
		catch
		{
			r5 = ACCU
			r4 = 0
			r6 = null
		}
	}
	ACCU = _GeneratorClose(r0)
	switch (r4)
	default:
	{
		ACCU = r6
		throw r5
	}
	case (1):
	{
		r8 = r0
		r9 = r5
		return _AsyncGeneratorResolve(r8, r9, true)
	}
	case (2):
	{}
	return r5
}
async function func_unknown_138309(a0)
{
	r6 = <closure>
	r7 = this
	r0 = ACCU
	r6 = <context>
	try
	{
		if (!(a0 == null))
		{
			r9 = "options"
			ACCU = Scope[1384][9](a0, r9)
		}
		ACCU = a0 == null
		if (a0 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = a0["signal"]
		}
		if (!(ACCU == null))
		{
			r8 = a0["signal"]
			r9 = "options.signal"
			ACCU = Scope[1384][7](r8, r9)
		}
		r1 = []
		ACCU = this[Symbol.asyncIterator]
		r9 = this
		if (!this[Symbol.asyncIterator] == undefined)
		{
			r10 = this[Symbol.asyncIterator]
			ACCU = r10()
		}
		r8 = ACCU
		r7 = r8["next"]
		r9 = false
		ACCU = null
		r12 = null
		r13 = <context>
		try
		{
			while (true)
			{
				r9 = true
				r16 = r7()
				r15 = r0
				r15 = await r16
				r16 = _GeneratorGetResumeMode(r0)
				if (!r16 === 0)
				{
					throw r15
					ACCU = r15
					r14 = r15
					if (r14["done"]) break
					r14 = r14["value"]
					r9 = false
					r3 = r14
					r5 = r3
					if (a0 == null) continue
					r2 = a0["signal"]
					if (a0["signal"] == null) continue
					if (r2 == undefined) continue
					if (!r2["aborted"]) continue
					r15 = undefined
					r17 = a0["signal"]
					{"cause": <uninitialized_value}["cause"] = r17[<invalid-map:73616572]
					ACCU = Scope[1384][6]
					throw new Scope[1384][6](r15, {"cause": <uninitialized_value})
					ACCU = Scope[1384][17](r1, r5)
				}
				ACCU = -1
				r11 = -1
				r10 = -1
			}
		}
		catch
		{
			r11 = ACCU
			r10 = 0
			r12 = null
		}
		if (!r9)
		{
			r14 = <context>
			try
			{
				if (!r8["return"] == undefined)
				{
					r15 = r8["return"]
					r17 = r15()
					r16 = r0
					r16 = await r17
					r17 = _GeneratorGetResumeMode(r0)
					if (!r17 === 0)
					{
						throw r16
					}
					ACCU = r16
				}
				catch {}
			}
		}
		if (r10 === 0)
		{
			ACCU = r12
			throw r11
		}
		r7 = r0
		r8 = r1
		return r8
	}
	catch {}
	r8 = ACCU
	r7 = r0
	return r8
}
