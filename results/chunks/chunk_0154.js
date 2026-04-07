function func_unknown_409503(a0)
{
	r11 = "prebuilds"
	r8 = Scope[1233][3][<invalid-map:6e696f6a](a0, r11)
	r7 = Scope[1233][14](r8)
	r6 = r7[<invalid-map:70616d]
	r0 = r6(Scope[1233][17])
	r7 = r0[<invalid-map:746c6966]
	r9 = Scope[1233][18](Scope[1233][9], Scope[1233][8])
	r7 = r7(r9)
	r6 = r7[<invalid-map:74726f73]
	r6 = r6(Scope[1233][19])
	r1 = r6[0]
	if (r6[0])
	{
		r9 = "prebuilds"
		r10 = r1["name"]
		r8 = a0
		r2 = Scope[1233][3][<invalid-map:6e696f6a](r8, r9, r10)
		r7 = Scope[1233][14](r2)
		r6 = r7[<invalid-map:70616d]
		r3 = r6(Scope[1233][20])
		r6 = r3[<invalid-map:746c6966]
		r8 = Scope[1233][21](Scope[1233][7], Scope[1233][6])
		r4 = r6(r8)
		r6 = r4[<invalid-map:74726f73]
		r8 = Scope[1233][23](Scope[1233][7])
		r6 = r6(r8)
		r5 = r6[0]
		if (r6[0])
		{
			r9 = r5["file"]
			return Scope[1233][3][<invalid-map:6e696f6a](r2, r9)
		}
	}
	return undefined
}
function func_unknown_411244(a0)
{
	ACCU = a0 === "linux"
	if (a0 === "linux")
	{
		r2 = "/etc/alpine-release"
		ACCU = Scope[1233][2]["existsSync"](r2)
	}
	return ACCU
}
function func_unknown_411075()
{
	if (process["versions"])
		&& (process["versions"]["electron"])
	ACCU = process["env"]["ELECTRON_RUN_AS_NODE"]
		|| (process["env"]["ELECTRON_RUN_AS_NODE"])
	{
		ACCU = true
	}
	else
	{
		r0 = typeof(<undefined)
		ACCU = r0 < "u"
		if (r0 < "u")
		{
			if (<undefined["process"])
			{
				ACCU = <undefined["process"]["type"] === "renderer"
			}
		}
	}
	return ACCU
}
function func_unknown_411014()
{
	ACCU = process["versions"]
	if (process["versions"])
	{
		ACCU = process["versions"]["nw"]
	}
	//ToBoolean
	return ACCU
}
function func_unknown_410840(a0)
{
	r0 = Scope[1233]
	Scope[1234][2] = a0
	return func_unknown_410859
}
function func_unknown_410859(a0, a1)
{
	r0 = a0["runtime"]
	ACCU = r0 === a1["runtime"]
	if (!r0 === a1["runtime"])
	{
		r0 = a0["runtime"]
		ACCU = r0 === Scope[1234][2]
		if (r0 === Scope[1234][2])
		{
			ACCU = -1
		}
		else
		{
			ACCU = 1
		}
	}
	else
	{
		r0 = a0["abi"]
		ACCU = r0 === a1["abi"]
		if (!r0 === a1["abi"])
		{
			if (a0["abi"])
			{
				ACCU = -1
			}
			else
			{
				ACCU = 1
			}
		}
		else
		{
			r0 = a0["specificity"]
			if (!r0 === a1["specificity"])
			{
				r0 = a0["specificity"]
				if (r0 > a1["specificity"])
				{
					ACCU = -1
				}
				else
				{
					ACCU = 1
				}
			}
			else
			{
				ACCU = 0
			}
		}
	}
	return ACCU
}
function func_unknown_410792(a0)
{
	r0 = a0["runtime"]
	ACCU = r0 === "node"
	if (r0 === "node")
	{
		ACCU = a0["napi"]
	}
	return ACCU
}
function func_unknown_410623(a0, a1)
{
	r0 = Scope[1233]
	Scope[1235][3] = a0
	Scope[1235][2] = a1
	return func_unknown_410644
}
function func_unknown_410644(a0)
{
	ACCU = a0 == null
	if (!a0 == null)
	{
		ACCU = a0["runtime"]
		if (a0["runtime"])
		{
			r0 = a0["runtime"]
			ACCU = !(r0 === Scope[1235][3])
			if (!(r0 === Scope[1235][3]))
			{
				ACCU = !(Scope[1233][22](a0))
			}
		}
		if (!ACCU)
		{
			ACCU = a0["abi"]
			if (a0["abi"])
			{
				r0 = a0["abi"]
				ACCU = !(r0 === Scope[1235][2])
				if (!(r0 === Scope[1235][2]))
				{
					ACCU = !(a0["napi"])
				}
			}
			if (!ACCU)
			{
				ACCU = a0["uv"]
				if (a0["uv"])
				{
					r0 = a0["uv"]
					ACCU = !(r0 === Scope[1233][12])
				}
				if (!ACCU)
				{
					ACCU = a0["armv"]
					if (a0["armv"])
					{
						r0 = a0["armv"]
						ACCU = !(r0 === Scope[1233][11])
					}
					if (!ACCU)
					{
						if (a0["libc"])
						{
							r0 = a0["libc"]
							ACCU = !(r0 === Scope[1233][10])
						}
					}
				}
			}
		}
	}
	return !(ACCU)
}
function func_unknown_410192(a0)
{
	r5 = a0[<invalid-map:696c7073]
	r7 = "."
	r0 = r5(r7)
	r5 = r0[<invalid-map:706f70]
	r1 = r5()
	{"file": <uninitialized_value, "specificity": 0}["file"] = a0
	if (r1 === "node")
	{
		r3 = 0
		while (true)
		{
			if (!r3 < r0["length"]) break
			r4 = r0[r3]
			if (r4 === "node")
				|| (r4 === "electron")
				|| (r4 === "node-webkit")
			{
				r2["runtime"] = r4
			}
			else
			{
				if (r4 === "napi")
				{
					r2["napi"] = true
				}
				else
				{
					r5 = r4[<invalid-map:63696c73]
					r5 = r5(0, 3)
					if (r5 === "abi")
					{
						r6 = r4[<invalid-map:63696c73]
						r2["abi"] = r6(3)
					}
					else
					{
						r5 = r4[<invalid-map:63696c73]
						r5 = r5(0, 2)
						if (r5 === "uv")
						{
							r6 = r4[<invalid-map:63696c73]
							r2["uv"] = r6(2)
						}
						else
						{
							r5 = r4[<invalid-map:63696c73]
							r5 = r5(0, 4)
							if (r5 === "armv")
							{
								r6 = r4[<invalid-map:63696c73]
								r2["armv"] = r6(4)
							}
							else
							{
								if (r4 === "glibc")
									|| (r4 === "musl")
								{
									r2["libc"] = r4
								}
								else
								{
									continue
								}
							}
						}
					}
				}
			}
			r2["specificity"]++
			r2["specificity"] = r2["specificity"]
			r3++
			r3 = r3
		}
		return {"file": <uninitialized_value, "specificity": 0}
	}
	return undefined
}
function func_unknown_410123(a0, a1)
{
	r0 = a0["architectures"]
	r0 = r0["length"]
	r1 = a1["architectures"]
	return (r0 - r1["length"])
}
function func_unknown_410025(a0, a1)
{
	r0 = Scope[1233]
	Scope[1236][3] = a0
	Scope[1236][2] = a1
	return func_unknown_410046
}
function func_unknown_410046(a0)
{
	if (a0 == null)
	r0 = a0["platform"]
	ACCU = r0 === Scope[1236][3]
		|| (!r0 === Scope[1236][3])
	{
		ACCU = false
	}
	else
	{
		r1 = a0["architectures"]
		r0 = r1[<invalid-map:6c636e69]
		ACCU = r0(Scope[1236][2])
	}
	return ACCU
}
function func_unknown_409870(a0)
{
	r3 = a0[<invalid-map:696c7073]
	r5 = "-"
	r0 = r3(r5)
	r3 = r0["length"]
	if (r3 === 2)
	{
		r1 = r0[0]
		r4 = r0[1]
		r3 = r4[<invalid-map:696c7073]
		r5 = "+"
		r2 = r3(r5)
		if (r1)
		{
			if (r2["length"])
			{
				r3 = r2[<invalid-map:72657665]
				if (r3(Boolean))
				{
					{"name": <uninitialized_value, "platform": <uninitialized_value, "architectures": <uninitialized_value}["name"] = a0
					{"name": <uninitialized_value, "platform": <uninitialized_value, "architectures": <uninitialized_value}["platform"] = r1
					{"name": <uninitialized_value, "platform": <uninitialized_value, "architectures": <uninitialized_value}["architectures"] = r2
					return {"name": <uninitialized_value, "platform": <uninitialized_value, "architectures": <uninitialized_value}
				}
			}
		}
	}
	return undefined
}
function func_unknown_409832(a0)
{
	r1 = /\.node$/
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_409767(a0, a1)
{
	r2 = Scope[1233][14](a0)
	r1 = r2[<invalid-map:746c6966]
	r0 = r1(a1)
	ACCU = r0[0]
	if (r0[0])
	{
		r4 = r0[0]
		ACCU = Scope[1233][3][<invalid-map:6e696f6a](a0, r4)
	}
	return ACCU
}
function func_unknown_409709(a0)
{
	r0 = <context>
	try
	{
		return Scope[1233][2]["readdirSync"](a0)
	}
	catch {}
	ACCU = null
	return []
}
function func_unknown_408747(a0)
{
	r1 = Scope[1233][13]["resolve"](a0)
	return Scope[1233][4](r1)
}
function func_unknown_407989(a0)
{
	r1 = "Could not dynamically require \""
	r1 = (r1 + a0)
	r1 = (r1 + "\". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.")
	ACCU = Error
	throw new Error(r1)
}
function func_unknown_407575()
{
	if (Scope[1][608])
	{
		return Scope[1][607]
	}
	Scope[1][608] = 1
	r2 = typeof(<undefined)
	r1 = r2 < "u"
	if (r2 < "u")
	{
		r4 = "blob"
		ACCU = ["nodebuffer", "arraybuffer", "fragments"][<invalid-map:68737570](r4)
	}
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["BINARY_TYPES"] = ["nodebuffer", "arraybuffer", "fragments"]
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["EMPTY_BUFFER"] = Buffer["alloc"](0)
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["hasBlob"] = r1
	r4 = "kIsForOnEventAttribute"
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["kForOnEventAttribute"] = Symbol(r4)
	r4 = "kListener"
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["kListener"] = Symbol(r4)
	r4 = "status-code"
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["kStatusCode"] = Symbol(r4)
	r4 = "websocket"
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["kWebSocket"] = Symbol(r4)
	{"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}["NOOP"] = func_unknown_407947
	Scope[1][607] = {"BINARY_TYPES": <uninitialized_value, "EMPTY_BUFFER": <uninitialized_value, "GUID": "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", "hasBlob": <uninitialized_value, "kForOnEventAttribute": <uninitialized_value, "kListener": <uninitialized_value, "kStatusCode": <uninitialized_value, "kWebSocket": <uninitialized_value, "NOOP": <uninitialized_value}
	return Scope[1][607]
}
function func_unknown_407947()
{
	return undefined
}
function func_unknown_366863(a0, a1)
{
	if (!this instanceof Scope[1][553])
	{
		ACCU = Scope[1][553]
		r1 = a0
		r2 = a1
		return new Scope[1][553](r1, r2)
	}
	this[<invalid-map:6e696d] = a0
	this[<invalid-map:78616d] = a1
	r2 = []
	ACCU = Scope[1][549]
	this["ss"] = new Scope[1][549](r2, func_unknown_366953)
	r1 = "Create"
	ACCU = Scope[1][550](r1)
	r0 = this[<invalid-map:61656c63]
	ACCU = r0()
	return undefined
}
function func_unknown_366953(a0, a1)
{
	r0 = a0["compare"]
	return r0(a1)
}
function func_unknown_366634(a0, a1)
{
	this["low"] = a0
	this["high"] = a1
	return undefined
}
function func_unknown_364409()
{
	if (!Scope[1][548])
	{
		Scope[1][548] = 1
		ACCU = func_unknown_364437(Scope[1][547], Scope[1][547][<invalid-map:6f707865])
	}
	return Scope[1][547][<invalid-map:6f707865]
}
function func_unknown_364437(a0, a1)
{
	r8 = Scope[1]
	Scope[1237][3] = a0
	Scope[1237][2] = a1
	Scope[1237][4] = null
	Scope[1237][5] = null
	Scope[1237][6] = func_unknown_365715
	Scope[1237][4] = Scope[1][24]
	Scope[1237][5] = Scope[1][20]
	Scope[1237][2]["init"] = func_unknown_365979
	Scope[1237][2][<invalid-map:676f6c] = func_unknown_365790
	Scope[1237][2]["formatArgs"] = func_unknown_365471
	Scope[1237][2]["save"] = func_unknown_365880
	Scope[1237][2][<invalid-map:64616f6c] = func_unknown_365941
	Scope[1237][2]["useColors"] = func_unknown_365376
	r13 = "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
	Scope[1237][2]["destroy"] = Scope[1237][5]["deprecate"](func_unknown_364545, r13)
	Scope[1237][2]["colors"] = [6, 2, 3, 4, 5, 1]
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
					Scope[1237][2]["colors"] = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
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
	r11 = r11(func_unknown_365094)
	r10 = r11[<invalid-map:75646572]
	r13 = {}
	Scope[1237][2]["inspectOpts"] = r10(func_unknown_365124, r13)
	r10 = Scope[1][545]()
	Scope[1237][3][<invalid-map:6f707865] = r10(Scope[1237][2])
	Scope[1237][3][<invalid-map:6f707865]["formatters"]["o"] = func_unknown_366162
	Scope[1237][3][<invalid-map:6f707865]["formatters"]["O"] = func_unknown_366293
	return undefined
}
function func_unknown_366293(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r3 = this["inspectOpts"]
	return Scope[1237][5]["inspect"](a0, r3)
}
function func_unknown_366162(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r6 = this["inspectOpts"]
	r3 = Scope[1237][5]["inspect"](a0, r6)
	r2 = r3[<invalid-map:696c7073]
	r4 = "\n"
	r2 = r2(r4)
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_366257)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ""
	return r0(r2)
}
function func_unknown_366257(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_365124(a0, a1)
{
	r4 = a1[<invalid-map:73627573]
	r4 = r4(6)
	r3 = r4[<invalid-map:6f4c6f74]
	r3 = r3()
	r2 = r3[<invalid-map:6c706572]
	r4 = /_([a-z])/g
	r0 = r2(r4, func_unknown_365189)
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
function func_unknown_365189(a0, a1)
{
	r0 = a1[<invalid-map:70556f74]
	return r0()
}
function func_unknown_365094(a0)
{
	r1 = /^debug_/i
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_364545()
{
	return undefined
}
function func_unknown_365979(a0)
{
	a0["inspectOpts"] = {}
	r0 = Object["keys"](Scope[1237][2]["inspectOpts"])
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = a0["inspectOpts"]
		r3 = r0[r1]
		r2[r3] = Scope[1237][2]["inspectOpts"][r0[r1]]
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_365941()
{
	return process["env"]["DEBUG"]
}
function func_unknown_365880(a0)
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
function func_unknown_365790()
{
	r1 = ...
	r0 = ...
	r7 = r1
	r4 = Scope[1237][5]["formatWithOptions"].call(Scope[1237][5], Scope[1237][2]["inspectOpts"], ...r7)
	r4 = (r4 + "\n")
	return process["stderr"][<undefined](r4)
}
function func_unknown_365715()
{
	ACCU = Scope[1237][2]["inspectOpts"]["hideDate"]
	if (Scope[1237][2]["inspectOpts"]["hideDate"])
	{
		ACCU = ""
	}
	else
	{
		r1 = new Date(Scope[1237][2]["inspectOpts"])
		r0 = r1[<invalid-map:53496f74]
		r0 = r0()
		ACCU = (r0 + "")
	}
	return ACCU
}
function func_unknown_365471(a0)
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
		r7 = (r7 + Scope[1237][3][<invalid-map:6f707865]["humanize"](r10))
		r7 = (r7 + "\x1b[0m")
		ACCU = r5(r7)
	}
	else
	{
		r7 = Scope[1237][6]()
		r7 = (r7 + r0)
		r7 = (r7 + "")
		a0[0] = (r7 + a0[0])
	}
	return undefined
}
function func_unknown_365376()
{
	r0 = "colors"
	ACCU = r0 in Scope[1237][2]["inspectOpts"]
	if (r0 in Scope[1237][2]["inspectOpts"])
	{
		ACCU = Scope[1237][2]["inspectOpts"]["colors"]
		//ToBoolean
	}
	else
	{
		ACCU = Scope[1237][4]["isatty"](process["stderr"]["fd"])
	}
	return ACCU
}
function func_unknown_361919()
{
	if (!Scope[1][546])
	{
		Scope[1][546] = 1
		ACCU = func_unknown_361947(Scope[1][542], Scope[1][542][<invalid-map:6f707865])
	}
	return Scope[1][542][<invalid-map:6f707865]
}
function func_unknown_361947(a0, a1)
{
	r6 = Scope[1]
	Scope[1238][3] = a0
	Scope[1238][2] = a1
	Scope[1238][2]["formatArgs"] = func_unknown_363568
	Scope[1238][2]["save"] = func_unknown_363944
	Scope[1238][2][<invalid-map:64616f6c] = func_unknown_364031
	Scope[1238][2]["useColors"] = func_unknown_362846
	Scope[1238][2]["storage"] = func_unknown_364161()
	Scope[1238][2]["destroy"] = func_unknown_362025()
	Scope[1238][2]["colors"] = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"]
	ACCU = console[<invalid-map:75626564]
	if (!console[<invalid-map:75626564])
	{
		ACCU = console[<invalid-map:676f6c]
		if (!console[<invalid-map:676f6c])
		{
			ACCU = func_unknown_363926
		}
	}
	Scope[1238][2][<invalid-map:676f6c] = ACCU
	r8 = Scope[1][545]()
	Scope[1238][3][<invalid-map:6f707865] = r8(Scope[1238][2])
	Scope[1238][3][<invalid-map:6f707865]["formatters"]["j"] = func_unknown_364256
	return undefined
}
function func_unknown_364256(a0)
{
	r0 = <context>
	try
	{
		return <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1238]
	r2 = "[UnexpectedJSONParseError]:"
	return (r2 + Scope[1239][2]["message"])
}
function func_unknown_363926()
{
	return undefined
}
function func_unknown_362025()
{
	r0 = Scope[1238]
	Scope[1240][2] = null
	Scope[1240][2] = false
	return func_unknown_362045
}
function func_unknown_362045()
{
	if (!Scope[1240][2])
	{
		Scope[1240][2] = true
	}
	return undefined
}
function func_unknown_364161()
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
function func_unknown_364031()
{
	r0 = undefined
	try
	{
		r4 = <invalid-map:75626564
		r0 = Scope[1238][2]["storage"]["getItem"](r4)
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
function func_unknown_363944(a0)
{
	try
	{
		if (a0)
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1238][2]["storage"]["setItem"](r3, a0)
		}
		else
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1238][2]["storage"]["removeItem"](r3)
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	return undefined
}
function func_unknown_363568(a0)
{
	r1 = Scope[1238]
	Scope[1241][2] = null
	Scope[1241][3] = null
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
	r2[0] = (r4 + Scope[1238][3][<invalid-map:6f707865]["humanize"](r7))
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
	Scope[1241][2] = 0
	Scope[1241][3] = 0
	r3 = a0[0]
	r2 = r3[<invalid-map:6c706572]
	r4 = /%[a-zA-Z%]/g
	ACCU = r2(r4, func_unknown_363837)
	r2 = a0[<invalid-map:696c7073]
	r3 = a0
	r6 = r0
	ACCU = r2(Scope[1241][3], 0, r6)
	return undefined
}
function func_unknown_363837(a0)
{
	if (!(a0 === "%%"))
	{
		Scope[1241][2]++
		Scope[1241][2] = Scope[1241][2]
		if (a0 === "%c")
		{
			ACCU = Scope[1241][3]
			Scope[1241][3] = Scope[1241][2]
		}
	}
	return undefined
}
function func_unknown_362846()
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
function func_unknown_359957()
{
	if (Scope[1][544])
	{
		return Scope[1][543]
	}
	Scope[1][544] = 1
	Scope[1][543] = func_unknown_359991
	return Scope[1][543]
}
function func_unknown_359991(a0)
{
	r6 = Scope[1]
	Scope[1242][2] = a0
	Scope[1242][3] = func_unknown_360320
	Scope[1242][4] = func_unknown_361044
	Scope[1242][5] = func_unknown_361701
	Scope[1242][3][<invalid-map:75626564] = Scope[1242][3]
	Scope[1242][3]["default"] = Scope[1242][3]
	Scope[1242][3]["coerce"] = func_unknown_361793
	Scope[1242][3]["disable"] = func_unknown_361405
	Scope[1242][3]["enable"] = func_unknown_361133
	Scope[1242][3]["enabled"] = func_unknown_361510
	Scope[1242][3]["humanize"] = Scope[1][159]()
	Scope[1242][3]["destroy"] = func_unknown_361854
	r8 = Object["keys"](Scope[1242][2])
	r7 = r8[<invalid-map:45726f66]
	ACCU = r7(func_unknown_360114)
	Scope[1242][3]["names"] = []
	Scope[1242][3]["skips"] = []
	Scope[1242][3]["formatters"] = {}
	Scope[1242][3]["selectColor"] = func_unknown_360178
	r9 = Scope[1242][3][<invalid-map:64616f6c]()
	ACCU = Scope[1242][3]["enable"](r9)
	return Scope[1242][3]
}
function func_unknown_360114(a0)
{
	Scope[1242][3][a0] = Scope[1242][2][a0]
	return undefined
}
function func_unknown_361854()
{
	return undefined
}
function func_unknown_361793(a0)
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
function func_unknown_361701(a0)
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
function func_unknown_361510(a0)
{
	r2 = a0[(a0["length"] - 1)]
	if (r2 === "*")
	{
		return true
	}
	r0 = undefined
	r1 = undefined
	r0 = 0
	r1 = Scope[1242][3]["skips"]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (!Scope[1242][3]["skips"][r0][<invalid-map:74736574](a0)) continue
		return false
		r0++
		r0 = r0
	}
	r0 = 0
	r1 = Scope[1242][3]["names"]["length"]
	while (true)
	{
		if (!r0 < r1) break
		if (!Scope[1242][3]["names"][r0][<invalid-map:74736574](a0)) continue
		return true
		r0++
		r0 = r0
	}
	return false
}
function func_unknown_361405()
{
	r2 = Array.from(Scope[1242][3]["names"][<invalid-map:70616d](Scope[1242][5]))
	r3 = r2["length"]
	r5 = Scope[1242][3]["skips"][<invalid-map:70616d](Scope[1242][5])
	r4 = r5[<invalid-map:70616d]
	r6 = r4(func_unknown_361457)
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
	ACCU = Scope[1242][3]["enable"](r3)
	return r0
}
function func_unknown_361457(a0)
{
	r0 = "-"
	return (r0 + a0)
}
function func_unknown_361133(a0)
{
	ACCU = Scope[1242][3]["save"](a0)
	Scope[1242][3]["namespaces"] = a0
	Scope[1242][3]["names"] = []
	Scope[1242][3]["skips"] = []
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
			ACCU = Scope[1242][3]["skips"][<invalid-map:68737570](r5)
			continue
		}
		r6 = "^"
		r6 = (r6 + a0)
		r6 = (r6 + "$")
		ACCU = RegExp
		r5 = new RegExp(r6)
		ACCU = Scope[1242][3]["names"][<invalid-map:68737570](r5)
		r0++
		r0 = r0
	}
	return undefined
}
function func_unknown_361044(a0, a1)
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
	r0 = Scope[1242][3](r2)
	r0[<invalid-map:676f6c] = this[<invalid-map:676f6c]
	return r0
}
function func_unknown_360320(a0)
{
	r0 = Scope[1242]
	Scope[1243][2] = a0
	Scope[1243][3] = null
	Scope[1243][4] = null
	Scope[1243][5] = null
	Scope[1243][6] = null
	Scope[1243][7] = func_unknown_360351
	Scope[1243][3] = undefined
	Scope[1243][4] = null
	Scope[1243][5] = undefined
	Scope[1243][6] = undefined
	Scope[1243][7]["namespace"] = Scope[1243][2]
	Scope[1243][7]["useColors"] = Scope[1242][3]["useColors"]()
	Scope[1243][7][<invalid-map:6f6c6f63] = Scope[1242][3]["selectColor"](Scope[1243][2])
	Scope[1243][7]["extend"] = Scope[1242][4]
	Scope[1243][7]["destroy"] = Scope[1242][3]["destroy"]
	r4 = "enabled"
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_360911
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_360984
	ACCU = Object["defineProperty"](Scope[1243][7], r4, {"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value})
	if (typeof(Scope[1242][3]["init"]) == "function")
	{
		ACCU = Scope[1242][3]["init"](Scope[1243][7])
	}
	return Scope[1243][7]
}
function func_unknown_360984(a0)
{
	ACCU = Scope[1243][4]
	Scope[1243][4] = a0
	return undefined
}
function func_unknown_360911()
{
	ACCU = Scope[1243][4]
	if (!Scope[1243][4] == null)
	{
		ACCU = Scope[1243][4]
	}
	else
	{
		if (!(Scope[1243][5] === Scope[1242][3]["namespaces"]))
		{
			Scope[1243][5] = Scope[1242][3]["namespaces"]
			r0 = Scope[1242][3]["enabled"](Scope[1243][2])
			ACCU = Scope[1243][6]
			Scope[1243][6] = r0
		}
		ACCU = Scope[1243][6]
	}
	return ACCU
}
function func_unknown_360351()
{
	r3 = Scope[1243]
	r0 = ...
	Scope[1244][2] = null
	Scope[1244][2] = r0
	r4 = Scope[1244]
	Scope[1245][2] = null
	Scope[1245][3] = null
	if (!Scope[1243][7]["enabled"])
	{
		return undefined
	}
	Scope[1245][2] = Scope[1243][7]
	r6 = new Date(r0)
	r1 = Number(r6)
	ACCU = Scope[1243][3]
	r5 = r1
	if (!Scope[1243][3])
	{
		ACCU = r1
	}
	r2 = (r5 - ACCU)
	Scope[1245][2]["diff"] = r2
	Scope[1245][2]["prev"] = Scope[1243][3]
	Scope[1245][2]["curr"] = r1
	Scope[1243][3] = r1
	Scope[1244][2][0] = Scope[1242][3]["coerce"](Scope[1244][2][0])
	if (!(typeof(Scope[1244][2][0]) == "string"))
	{
		r7 = "%O"
		ACCU = Scope[1244][2][<invalid-map:68736e75](r7)
	}
	Scope[1245][3] = 0
	r9 = /%([a-zA-Z%])/g
	Scope[1244][2][0] = Scope[1244][2][0][<invalid-map:6c706572](r9, func_unknown_360551)
	ACCU = Scope[1242][3]["formatArgs"][<invalid-map:6c6c6163](Scope[1245][2], Scope[1244][2])
	ACCU = Scope[1245][2][<invalid-map:676f6c]
	if (!Scope[1245][2][<invalid-map:676f6c])
	{
		ACCU = Scope[1242][3][<invalid-map:676f6c]
	}
	r6 = ACCU
	r5 = r6["apply"]
	ACCU = r5(Scope[1245][2], Scope[1244][2])
	ACCU = Scope[1244]
	return undefined
}
function func_unknown_360551(a0, a1)
{
	if (a0 === "%%")
	{
		return "%"
	}
	Scope[1245][3]++
	Scope[1245][3] = Scope[1245][3]
	if (typeof(Scope[1242][3]["formatters"][a1]) == "function")
	{
		a0 = Scope[1242][3]["formatters"][a1][<invalid-map:6c6c6163](Scope[1245][2], Scope[1244][2][Scope[1245][3]])
		ACCU = Scope[1244][2][<invalid-map:696c7073](Scope[1245][3], 1)
		Scope[1245][3]--
		Scope[1245][3] = Scope[1245][3]
	}
	return a0
}
function func_unknown_360178(a0)
{
	r0 = 0
	r1 = 0
	while (true)
	{
		if (!r1 < a0["length"]) break
		r2 = (r0 << 5)
		r2 = (r2 - r0)
		r3 = a0[<invalid-map:72616863]
		r0 = (r2 + r3(r1))
		r0 = ((r2 + r3(r1)) | 0)
		r1++
		r1 = r1
	}
	r3 = <invalid-map:6874614d[<invalid-map:736261](r0)
	return Scope[1242][3]["colors"][(r3 % Scope[1242][3]["colors"]["length"])]
}
