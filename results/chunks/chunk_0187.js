function func_unknown_58739(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_58692(a0)
{
	r0 = a0[<invalid-map:70556f74]
	return r0()
}
function func_unknown_58638(a0)
{
	r0 = a0[<invalid-map:6f4c6f74]
	return r0()
}
function func_unknown_58583(a0, a1, a2)
{
	r0 = a0[<invalid-map:63696c73]
	return r0(a1, a2)
}
function func_unknown_58520(a0, a1)
{
	r0 = a0[<invalid-map:74736574]
	return r0(a1)
}
function func_unknown_58443(a0)
{
	return Promise["resolve"](a0)
}
function func_unknown_58399(a0)
{
	return Promise["reject"](a0)
}
function func_unknown_58358(a0, a1, a2)
{
	r0 = a0["then"]
	return r0(a1, a2)
}
function func_unknown_58313(a0, a1)
{
	r0 = a0[<invalid-map:63746163]
	return r0(a1)
}
function func_unknown_58243(a0, a1)
{
	return Object["setPrototypeOf"](a0, a1)
}
function func_unknown_58196(a0)
{
	return Object["keys"](a0)
}
function func_unknown_58135(a0, a1)
{
	return Object["getOwnPropertyDescriptor"](a0, a1)
}
function func_unknown_58060(a0, a1, a2)
{
	r2 = a0
	r3 = a1
	r4 = a2
	return Object["defineProperty"](r2, r3, r4)
}
function func_unknown_57997(a0, a1)
{
	return Object[<invalid-map:69666564](a0, a1)
}
function func_unknown_57701(a0, a1)
{
	return Function["prototype"][Symbol[<invalid-map:49736168]][<invalid-map:6c6c6163](a0, a1)
}
function func_unknown_57633(a0, a1)
{
	r3 = ...
	r0 = a0
	r1 = a1
	r2 = r3
	r4 = a0[<invalid-map:6c6c6163]
	r5 = a0
	r6 = a1
	r7 = r3
	return r4.call(r5, r6, ...r7)
}
function func_unknown_57577(a0, a1, a2)
{
	r0 = a0[<invalid-map:63696c73]
	return r0(a1, a2)
}
function func_unknown_57534(a0, a1)
{
	r0 = a0[<invalid-map:68737570]
	return r0(a1)
}
function func_unknown_57493(a0, a1)
{
	r0 = a0[<invalid-map:706f70]
	return r0(a1)
}
function func_unknown_57453(a0, a1)
{
	r0 = a0[<invalid-map:70616d]
	return r0(a1)
}
function func_unknown_57412(a0, a1)
{
	r0 = a0[<invalid-map:6e696f6a]
	return r0(a1)
}
function func_unknown_57367(a0, a1)
{
	r0 = a0[<invalid-map:65646e69]
	return r0(a1)
}
function func_unknown_57318(a0, a1)
{
	r0 = a0[<invalid-map:6c636e69]
	return r0(a1)
}
function func_unknown_57267(a0)
{
	return Array[<invalid-map:72417369](a0)
}
function func_unknown_50859()
{
	if (!Scope[1][171])
	{
		Scope[1][171] = 1
		ACCU = func_unknown_50887(Scope[1][164], Scope[1][164][<invalid-map:6f707865])
	}
	return Scope[1][164][<invalid-map:6f707865]
}
function func_unknown_50887(a0, a1)
{
	r8 = Scope[1]
	Scope[1494][3] = a0
	Scope[1494][2] = a1
	Scope[1494][4] = null
	Scope[1494][5] = null
	Scope[1494][6] = func_unknown_52165
	Scope[1494][4] = Scope[1][24]
	Scope[1494][5] = Scope[1][20]
	Scope[1494][2]["init"] = func_unknown_52429
	Scope[1494][2][<invalid-map:676f6c] = func_unknown_52240
	Scope[1494][2]["formatArgs"] = func_unknown_51921
	Scope[1494][2]["save"] = func_unknown_52330
	Scope[1494][2][<invalid-map:64616f6c] = func_unknown_52391
	Scope[1494][2]["useColors"] = func_unknown_51826
	r13 = "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
	Scope[1494][2]["destroy"] = Scope[1494][5]["deprecate"](func_unknown_50995, r13)
	Scope[1494][2]["colors"] = [6, 2, 3, 4, 5, 1]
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
					Scope[1494][2]["colors"] = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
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
	r11 = r11(func_unknown_51544)
	r10 = r11[<invalid-map:75646572]
	r13 = {}
	Scope[1494][2]["inspectOpts"] = r10(func_unknown_51574, r13)
	r10 = Scope[1][162]()
	Scope[1494][3][<invalid-map:6f707865] = r10(Scope[1494][2])
	Scope[1494][3][<invalid-map:6f707865]["formatters"]["o"] = func_unknown_52612
	Scope[1494][3][<invalid-map:6f707865]["formatters"]["O"] = func_unknown_52743
	return undefined
}
function func_unknown_52743(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r3 = this["inspectOpts"]
	return Scope[1494][5]["inspect"](a0, r3)
}
function func_unknown_52612(a0)
{
	r0 = this["inspectOpts"]
	r0["colors"] = this["useColors"]
	r6 = this["inspectOpts"]
	r3 = Scope[1494][5]["inspect"](a0, r6)
	r2 = r3[<invalid-map:696c7073]
	r4 = "\n"
	r2 = r2(r4)
	r1 = r2[<invalid-map:70616d]
	r1 = r1(func_unknown_52707)
	r0 = r1[<invalid-map:6e696f6a]
	r2 = ""
	return r0(r2)
}
function func_unknown_52707(a0)
{
	r0 = a0[<invalid-map:6d697274]
	return r0()
}
function func_unknown_51574(a0, a1)
{
	r4 = a1[<invalid-map:73627573]
	r4 = r4(6)
	r3 = r4[<invalid-map:6f4c6f74]
	r3 = r3()
	r2 = r3[<invalid-map:6c706572]
	r4 = /_([a-z])/g
	r0 = r2(r4, func_unknown_51639)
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
function func_unknown_51639(a0, a1)
{
	r0 = a1[<invalid-map:70556f74]
	return r0()
}
function func_unknown_51544(a0)
{
	r1 = /^debug_/i
	r0 = r1[<invalid-map:74736574]
	return r0(a0)
}
function func_unknown_50995()
{
	return undefined
}
function func_unknown_52429(a0)
{
	a0["inspectOpts"] = {}
	r0 = Object["keys"](Scope[1494][2]["inspectOpts"])
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = a0["inspectOpts"]
		r3 = r0[r1]
		r2[r3] = Scope[1494][2]["inspectOpts"][r0[r1]]
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_52391()
{
	return process["env"]["DEBUG"]
}
function func_unknown_52330(a0)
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
function func_unknown_52240()
{
	r1 = ...
	r0 = ...
	r7 = r1
	r4 = Scope[1494][5]["formatWithOptions"].call(Scope[1494][5], Scope[1494][2]["inspectOpts"], ...r7)
	r4 = (r4 + "\n")
	return process["stderr"][<undefined](r4)
}
function func_unknown_52165()
{
	ACCU = Scope[1494][2]["inspectOpts"]["hideDate"]
	if (Scope[1494][2]["inspectOpts"]["hideDate"])
	{
		ACCU = ""
	}
	else
	{
		r1 = new Date(Scope[1494][2]["inspectOpts"])
		r0 = r1[<invalid-map:53496f74]
		r0 = r0()
		ACCU = (r0 + "")
	}
	return ACCU
}
function func_unknown_51921(a0)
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
		r7 = (r7 + Scope[1494][3][<invalid-map:6f707865]["humanize"](r10))
		r7 = (r7 + "\x1b[0m")
		ACCU = r5(r7)
	}
	else
	{
		r7 = Scope[1494][6]()
		r7 = (r7 + r0)
		r7 = (r7 + "")
		a0[0] = (r7 + a0[0])
	}
	return undefined
}
function func_unknown_51826()
{
	r0 = "colors"
	ACCU = r0 in Scope[1494][2]["inspectOpts"]
	if (r0 in Scope[1494][2]["inspectOpts"])
	{
		ACCU = Scope[1494][2]["inspectOpts"]["colors"]
		//ToBoolean
	}
	else
	{
		ACCU = Scope[1494][4]["isatty"](process["stderr"]["fd"])
	}
	return ACCU
}
function func_unknown_49371()
{
	r2 = Scope[1]
	Scope[1495][2] = null
	Scope[1495][3] = null
	Scope[1495][4] = null
	Scope[1495][5] = null
	Scope[1495][6] = func_unknown_49733
	Scope[1495][7] = func_unknown_49809
	if (Scope[1][169])
	{
		return Scope[1][168]
	}
	Scope[1][169] = 1
	Scope[1495][2] = Scope[1][19]
	Scope[1495][3] = Scope[1][167]()
	Scope[1495][4] = process["env"]
	Scope[1495][5] = undefined
	r4 = "no-color"
	if (Scope[1495][3](r4))
	r4 = "no-colors"
		|| (Scope[1495][3](r4))
	r4 = "color=false"
		|| (Scope[1495][3](r4))
	r4 = "color=never"
		|| (Scope[1495][3](r4))
	{
		Scope[1495][5] = 0
	}
	else
	{
		r4 = <invalid-map:6f6c6f63
		ACCU = Scope[1495][3](r4)
		if (!Scope[1495][3](r4))
		{
			r4 = "colors"
			ACCU = Scope[1495][3](r4)
			if (!Scope[1495][3](r4))
			{
				r4 = "color=true"
				if (!Scope[1495][3](r4))
				{
					r4 = "color=always"
					ACCU = Scope[1495][3](r4)
				}
			}
		}
		if (ACCU)
		{
			Scope[1495][5] = 1
		}
	}
	r3 = "FORCE_COLOR"
	if (r3 in Scope[1495][4])
	{
		if (Scope[1495][4]["FORCE_COLOR"] === "true")
		{
			Scope[1495][5] = 1
		}
		else
		{
			if (Scope[1495][4]["FORCE_COLOR"] === "false")
			{
				Scope[1495][5] = 0
			}
			else
			{
				ACCU = Scope[1495][4]["FORCE_COLOR"]["length"] === 0
				if (Scope[1495][4]["FORCE_COLOR"]["length"] === 0)
				{
					ACCU = 1
				}
				else
				{
					r5 = <invalid-map:73726170(Scope[1495][4]["FORCE_COLOR"], 10)
					ACCU = <invalid-map:6874614d[<invalid-map:6e696d](r5, 3)
				}
				Scope[1495][5] = ACCU
			}
		}
	}
	{"supportsColor": <uninitialized_value, "stdout": <uninitialized_value, "stderr": <uninitialized_value}["supportsColor"] = func_unknown_50714
	r7 = Scope[1][24]["isatty"](1)
	r5 = Scope[1495][7](true, r7)
	{"supportsColor": <uninitialized_value, "stdout": <uninitialized_value, "stderr": <uninitialized_value}["stdout"] = Scope[1495][6](r5)
	r7 = Scope[1][24]["isatty"](2)
	r5 = Scope[1495][7](true, r7)
	{"supportsColor": <uninitialized_value, "stdout": <uninitialized_value, "stderr": <uninitialized_value}["stderr"] = Scope[1495][6](r5)
	Scope[1][168] = {"supportsColor": <uninitialized_value, "stdout": <uninitialized_value, "stderr": <uninitialized_value}
	return Scope[1][168]
}
function func_unknown_50714(a0)
{
	ACCU = a0
	r2 = a0
	if (a0)
	{
		ACCU = a0["isTTY"]
	}
	r3 = ACCU
	r0 = Scope[1495][7](r2, r3)
	return Scope[1495][6](r0)
}
function func_unknown_49809(a0, a1)
{
	if (Scope[1495][5] === 0)
	{
		return 0
	}
	r4 = "color=16m"
	if (Scope[1495][3](r4))
	r4 = "color=full"
		|| (Scope[1495][3](r4))
	r4 = "color=truecolor"
		|| (Scope[1495][3](r4))
	{
		return 3
	}
	r4 = "color=256"
	if (Scope[1495][3](r4))
	{
		return 2
	}
	if (a0)
	{
		if (!a1)
		{
			if (Scope[1495][5] == undefined)
			{
				return 0
			}
		}
	}
	ACCU = Scope[1495][5]
	if (!Scope[1495][5])
	{
		ACCU = 0
	}
	r0 = ACCU
	if (Scope[1495][4]["TERM"] === "dumb")
	{
		return r0
	}
	if (process["platform"] === "win32")
	{
		r4 = Scope[1495][2]["release"]()
		r3 = r4[<invalid-map:696c7073]
		r5 = "."
		r2 = r3(r5)
		r4 = r2[0]
		r3 = Number(r4)
		if (r3 >= 10)
		r4 = r2[2]
		r3 = Number(r4)
		ACCU = r3 >= 10586
			&& (r3 >= 10586)
		{
			r4 = r2[2]
			r3 = Number(r4)
			ACCU = r3 >= 14931
			if (r3 >= 14931)
			{
				ACCU = 3
			}
			else
			{
				ACCU = 2
			}
		}
		else
		{
			ACCU = 1
		}
		return ACCU
	}
	r3 = "CI"
	if (r3 in Scope[1495][4])
	{
		if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"][<invalid-map:656d6f73](func_unknown_50227))
		ACCU = Scope[1495][4]["CI_NAME"] === "codeship"
			|| (Scope[1495][4]["CI_NAME"] === "codeship")
		{
			ACCU = 1
		}
		else
		{
			ACCU = r0
		}
		return ACCU
	}
	r3 = "TEAMCITY_VERSION"
	if (r3 in Scope[1495][4])
	{
		r4 = /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/
		r3 = r4[<invalid-map:74736574]
		ACCU = r3(Scope[1495][4]["TEAMCITY_VERSION"])
		if (r3(Scope[1495][4]["TEAMCITY_VERSION"]))
		{
			ACCU = 1
		}
		else
		{
			ACCU = 0
		}
		return ACCU
	}
	if (Scope[1495][4]["COLORTERM"] === "truecolor")
	{
		return 3
	}
	r3 = "TERM_PROGRAM"
	if (r3 in Scope[1495][4])
	{
		ACCU = Scope[1495][4]["TERM_PROGRAM_VERSION"]
		if (!Scope[1495][4]["TERM_PROGRAM_VERSION"])
		{
			ACCU = ""
		}
		r5 = ACCU
		r4 = r5[<invalid-map:696c7073]
		r6 = "."
		r4 = r4(r6)
		r4 = r4[0]
		r1 = <invalid-map:73726170(r4, 10)
		switch ()
		case Scope[1495][4]["TERM_PROGRAM"] === "iTerm.app":
		{
			ACCU = r1 >= 3
			if (r1 >= 3)
			{
				ACCU = 3
			}
			else
			{
				ACCU = 2
			}
			return ACCU
		}
		case Scope[1495][4]["TERM_PROGRAM"] === "Apple_Terminal":
		{
			return 2
		}
	}
	default:
	{}
	r4 = /-256(color)?$/i
	r3 = r4[<invalid-map:74736574]
	ACCU = r3(Scope[1495][4]["TERM"])
	if (r3(Scope[1495][4]["TERM"]))
	{
		ACCU = 2
	}
	else
	{
		r4 = /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i
		r3 = r4[<invalid-map:74736574]
		if (r3(Scope[1495][4]["TERM"]))
		r3 = "COLORTERM"
		ACCU = r3 in Scope[1495][4]
			|| (r3 in Scope[1495][4])
		{
			ACCU = 1
		}
		else
		{
			ACCU = r0
		}
	}
	return ACCU
}
function func_unknown_50227(a0)
{
	return a0 in Scope[1495][4]
}
function func_unknown_49733(a0)
{
	ACCU = a0 === 0
	if (a0 === 0)
	{
		ACCU = false
	}
	else
	{
		{"level": <uninitialized_value, "hasBasic": <true, "has256": <uninitialized_value, "has16m": <uninitialized_value}["level"] = a0
		{"level": <uninitialized_value, "hasBasic": <true, "has256": <uninitialized_value, "has16m": <uninitialized_value}["has256"] = a0 >= 2
		{"level": <uninitialized_value, "hasBasic": <true, "has256": <uninitialized_value, "has16m": <uninitialized_value}["has16m"] = a0 >= 3
		ACCU = {"level": <uninitialized_value, "hasBasic": <true, "has256": <uninitialized_value, "has16m": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_49186()
{
	if (!Scope[1][166])
	{
		Scope[1][166] = 1
		Scope[1][165] = func_unknown_49209
	}
	return Scope[1][165]
}
function func_unknown_49209(a0, a1)
{
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = process["argv"]
	}
	else
	{
		ACCU = a1
	}
	r1 = ACCU
	r5 = r0[<invalid-map:72617473]
	r7 = "-"
	ACCU = r5(r7)
	if (r5(r7))
	{
		ACCU = ""
	}
	else
	{
		r5 = r0["length"]
		ACCU = r5 === 1
		if (r5 === 1)
		{
			ACCU = "-"
		}
		else
		{
			ACCU = "--"
		}
	}
	r2 = ACCU
	r5 = r1[<invalid-map:65646e69]
	r7 = (r2 + r0)
	r3 = r5(r7)
	r5 = r1[<invalid-map:65646e69]
	r7 = "--"
	r4 = r5(r7)
	ACCU = !(r3 === -1)
	if (!(r3 === -1))
	{
		ACCU = r4 === -1
		if (!r4 === -1)
		{
			ACCU = r3 < r4
		}
	}
	return ACCU
}
function func_unknown_46665()
{
	if (!Scope[1][163])
	{
		Scope[1][163] = 1
		ACCU = func_unknown_46693(Scope[1][156], Scope[1][156][<invalid-map:6f707865])
	}
	return Scope[1][156][<invalid-map:6f707865]
}
function func_unknown_46693(a0, a1)
{
	r6 = Scope[1]
	Scope[1496][3] = a0
	Scope[1496][2] = a1
	Scope[1496][2]["formatArgs"] = func_unknown_48314
	Scope[1496][2]["save"] = func_unknown_48690
	Scope[1496][2][<invalid-map:64616f6c] = func_unknown_48777
	Scope[1496][2]["useColors"] = func_unknown_47592
	Scope[1496][2]["storage"] = func_unknown_48935()
	Scope[1496][2]["destroy"] = func_unknown_46771()
	Scope[1496][2]["colors"] = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"]
	ACCU = console[<invalid-map:75626564]
	if (!console[<invalid-map:75626564])
	{
		ACCU = console[<invalid-map:676f6c]
		if (!console[<invalid-map:676f6c])
		{
			ACCU = func_unknown_48672
		}
	}
	Scope[1496][2][<invalid-map:676f6c] = ACCU
	r8 = Scope[1][162]()
	Scope[1496][3][<invalid-map:6f707865] = r8(Scope[1496][2])
	Scope[1496][3][<invalid-map:6f707865]["formatters"]["j"] = func_unknown_49030
	return undefined
}
function func_unknown_49030(a0)
{
	r0 = <context>
	try
	{
		return <invalid-map:4e4f534a[<invalid-map:69727473](a0)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1496]
	r2 = "[UnexpectedJSONParseError]:"
	return (r2 + Scope[1497][2]["message"])
}
function func_unknown_48672()
{
	return undefined
}
function func_unknown_46771()
{
	r0 = Scope[1496]
	Scope[1498][2] = null
	Scope[1498][2] = false
	return func_unknown_46791
}
function func_unknown_46791()
{
	if (!Scope[1498][2])
	{
		Scope[1498][2] = true
	}
	return undefined
}
function func_unknown_48935()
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
function func_unknown_48777()
{
	r0 = undefined
	try
	{
		r4 = <invalid-map:75626564
		if (!Scope[1496][2]["storage"]["getItem"](r4))
		{
			r4 = "DEBUG"
			r0 = Scope[1496][2]["storage"]["getItem"](r4)
		}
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
function func_unknown_48690(a0)
{
	try
	{
		if (a0)
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1496][2]["storage"]["setItem"](r3, a0)
		}
		else
		{
			r3 = <invalid-map:75626564
			ACCU = Scope[1496][2]["storage"]["removeItem"](r3)
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	return undefined
}
function func_unknown_48314(a0)
{
	r1 = Scope[1496]
	Scope[1499][2] = null
	Scope[1499][3] = null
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
	r2[0] = (r4 + Scope[1496][3][<invalid-map:6f707865]["humanize"](r7))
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
	Scope[1499][2] = 0
	Scope[1499][3] = 0
	r3 = a0[0]
	r2 = r3[<invalid-map:6c706572]
	r4 = /%[a-zA-Z%]/g
	ACCU = r2(r4, func_unknown_48583)
	r2 = a0[<invalid-map:696c7073]
	r3 = a0
	r6 = r0
	ACCU = r2(Scope[1499][3], 0, r6)
	return undefined
}
function func_unknown_48583(a0)
{
	if (!(a0 === "%%"))
	{
		Scope[1499][2]++
		Scope[1499][2] = Scope[1499][2]
		if (a0 === "%c")
		{
			ACCU = Scope[1499][3]
			Scope[1499][3] = Scope[1499][2]
		}
	}
	return undefined
}
function func_unknown_47592()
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
function func_unknown_44721()
{
	if (Scope[1][161])
	{
		return Scope[1][160]
	}
	Scope[1][161] = 1
	Scope[1][160] = func_unknown_44755
	return Scope[1][160]
}
function func_unknown_44755(a0)
{
	r6 = Scope[1]
	Scope[1500][2] = a0
	Scope[1500][3] = func_unknown_45084
	Scope[1500][4] = func_unknown_45808
	Scope[1500][5] = func_unknown_46115
	Scope[1500][3][<invalid-map:75626564] = Scope[1500][3]
	Scope[1500][3]["default"] = Scope[1500][3]
	Scope[1500][3]["coerce"] = func_unknown_46539
	Scope[1500][3]["disable"] = func_unknown_46341
	Scope[1500][3]["enable"] = func_unknown_45897
	Scope[1500][3]["enabled"] = func_unknown_46432
	Scope[1500][3]["humanize"] = Scope[1][159]()
	Scope[1500][3]["destroy"] = func_unknown_46600
	r8 = Object["keys"](Scope[1500][2])
	r7 = r8[<invalid-map:45726f66]
	ACCU = r7(func_unknown_44878)
	Scope[1500][3]["names"] = []
	Scope[1500][3]["skips"] = []
	Scope[1500][3]["formatters"] = {}
	Scope[1500][3]["selectColor"] = func_unknown_44942
	r9 = Scope[1500][3][<invalid-map:64616f6c]()
	ACCU = Scope[1500][3]["enable"](r9)
	return Scope[1500][3]
}
function func_unknown_44878(a0)
{
	Scope[1500][3][a0] = Scope[1500][2][a0]
	return undefined
}
function func_unknown_46600()
{
	return undefined
}
function func_unknown_46539(a0)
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
function func_unknown_46432(a0)
{
	r7 = GetIterator(Scope[1500][3]["skips"])
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r0 = r13
			r5 = r0
			if (!Scope[1500][5](a0, r0)) continue
			r10 = false
			ACCU = 1
			r9 = 1
			break
		}
		ACCU = -1
		r10 = -1
		r9 = -1
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r13 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r14 = r7["return"]
				ACCU = r14()
			}
			catch {}
		}
	}
	switch (r9)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r11
		throw r10
	}
	case (1):
	{
		return r10
	}
	r7 = GetIterator(Scope[1500][3]["names"])
	r6 = r7["next"]
	r8 = false
	ACCU = null
	r11 = null
	r12 = <context>
	try
	{
		while (true)
		{
			r8 = true
			r13 = r6()
			if (r13["done"]) break
			r13 = r13["value"]
			r8 = false
			r1 = r13
			r3 = r1
			if (!Scope[1500][5](a0, r1)) continue
			r10 = true
			ACCU = 1
			r9 = 1
			break
		}
		ACCU = -1
		r10 = -1
		r9 = -1
	}
	catch
	{
		r10 = ACCU
		r9 = 0
		r11 = null
	}
	if (!r8)
	{
		r13 = <context>
		try
		{
			if (!r7["return"] == undefined)
			{
				r14 = r7["return"]
				ACCU = r14()
			}
			catch {}
		}
	}
	switch (r9)
	default:
	{
		break
	}
	case (0):
	{
		ACCU = r11
		throw r10
	}
	case (1):
	{
		return r10
	}
	return false
}
function func_unknown_46341()
{
	r2 = Array.from(Scope[1500][3]["names"])
	r3 = r2["length"]
	r6 = Scope[1500][3]["skips"][<invalid-map:70616d](func_unknown_46379)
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
	ACCU = Scope[1500][3]["enable"](r3)
	return r0
}
function func_unknown_46379(a0)
{
	r0 = "-"
	return (r0 + a0)
}
function func_unknown_46115(a0, a1)
{
	r0 = 0
	r1 = 0
	r2 = -1
	r3 = 0
	while (true)
	{
		if (!r0 < a0["length"]) break
		if (r1 < a1["length"])
		{
			r4 = a1[r1]
			if (r4 === a0[r0])
			r4 = a1[r1]
				|| (r4 === "*")
			{
				r4 = a1[r1]
				if (r4 === "*")
				{
					r2 = r1
					r3 = r0
					r4 = Number(r2)
					Number(r2)++
					r1 = Number(r2)
					ACCU = r4
				}
				else
				{
					r0++
					r0 = r0
					r4 = Number(r1)
					Number(r1)++
					r1 = Number(r1)
					ACCU = r4
				}
				continue
			}
		}
		if (!r2 === -1)
		{
			r1 = (r2 + 1)
			ACCU = r3
			r3++
			r3 = r3
			r0 = ACCU
			continue
		}
		return false
	}
	while (true)
	{
		if (!r1 < a1["length"]) break
		r4 = a1[r1]
		if (!r4 === "*") break
		r1++
		r1 = r1
	}
	return r1 === a1["length"]
}
function func_unknown_45897(a0)
{
	ACCU = Scope[1500][3]["save"](a0)
	Scope[1500][3]["namespaces"] = a0
	Scope[1500][3]["names"] = []
	Scope[1500][3]["skips"] = []
	ACCU = typeof(a0) == "string"
	if (typeof(a0) == "string")
	{
		ACCU = a0
	}
	else
	{
		ACCU = ""
	}
	r8 = ACCU
	r7 = r8[<invalid-map:6d697274]
	r7 = r7()
	r6 = r7[<invalid-map:6c706572]
	r8 = /\s+/g
	r9 = ","
	r6 = r6(r8, r9)
	r5 = r6[<invalid-map:696c7073]
	r7 = ","
	r5 = r5(r7)
	r4 = r5[<invalid-map:746c6966]
	r0 = r4(Boolean)
	r5 = GetIterator(r0)
	r4 = r5["next"]
	r6 = false
	ACCU = null
	r9 = null
	r10 = <context>
	try
	{
		while (true)
		{
			r6 = true
			r11 = r4()
			if (r11["done"]) break
			r11 = r11["value"]
			r6 = false
			r1 = r11
			r3 = r1
			r11 = r11[0]
			if (r11 === "-")
			{
				r13 = r3[<invalid-map:63696c73]
				r13 = r13(1)
				ACCU = Scope[1500][3]["skips"][<invalid-map:68737570](r13)
				continue
				ACCU = Scope[1500][3]["names"][<invalid-map:68737570](r3)
			}
			ACCU = -1
			r8 = -1
			r7 = -1
		}
	}
	catch
	{
		r8 = ACCU
		r7 = 0
		r9 = null
	}
	if (!r6)
	{
		r11 = <context>
		try
		{
			if (!r5["return"] == undefined)
			{
				r12 = r5["return"]
				ACCU = r12()
			}
			catch {}
		}
	}
	if (r7 === 0)
	{
		ACCU = r9
		throw r8
	}
	return undefined
}
function func_unknown_45808(a0, a1)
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
	r0 = Scope[1500][3](r2)
	r0[<invalid-map:676f6c] = this[<invalid-map:676f6c]
	return r0
}
function func_unknown_45084(a0)
{
	r0 = Scope[1500]
	Scope[1501][2] = a0
	Scope[1501][3] = null
	Scope[1501][4] = null
	Scope[1501][5] = null
	Scope[1501][6] = null
	Scope[1501][7] = func_unknown_45115
	Scope[1501][3] = undefined
	Scope[1501][4] = null
	Scope[1501][5] = undefined
	Scope[1501][6] = undefined
	Scope[1501][7]["namespace"] = Scope[1501][2]
	Scope[1501][7]["useColors"] = Scope[1500][3]["useColors"]()
	Scope[1501][7][<invalid-map:6f6c6f63] = Scope[1500][3]["selectColor"](Scope[1501][2])
	Scope[1501][7]["extend"] = Scope[1500][4]
	Scope[1501][7]["destroy"] = Scope[1500][3]["destroy"]
	r4 = "enabled"
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["get"] = func_unknown_45675
	{"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value}["set"] = func_unknown_45748
	ACCU = Object["defineProperty"](Scope[1501][7], r4, {"enumerable": <true, "configurable": <false, "get": <uninitialized_value, "set": <uninitialized_value})
	if (typeof(Scope[1500][3]["init"]) == "function")
	{
		ACCU = Scope[1500][3]["init"](Scope[1501][7])
	}
	return Scope[1501][7]
}
function func_unknown_45748(a0)
{
	ACCU = Scope[1501][4]
	Scope[1501][4] = a0
	return undefined
}
function func_unknown_45675()
{
	ACCU = Scope[1501][4]
	if (!Scope[1501][4] == null)
	{
		ACCU = Scope[1501][4]
	}
	else
	{
		if (!(Scope[1501][5] === Scope[1500][3]["namespaces"]))
		{
			Scope[1501][5] = Scope[1500][3]["namespaces"]
			r0 = Scope[1500][3]["enabled"](Scope[1501][2])
			ACCU = Scope[1501][6]
			Scope[1501][6] = r0
		}
		ACCU = Scope[1501][6]
	}
	return ACCU
}
function func_unknown_45115()
{
	r3 = Scope[1501]
	r0 = ...
	Scope[1502][2] = null
	Scope[1502][2] = r0
	r4 = Scope[1502]
	Scope[1503][2] = null
	Scope[1503][3] = null
	if (!Scope[1501][7]["enabled"])
	{
		return undefined
	}
	Scope[1503][2] = Scope[1501][7]
	r6 = new Date(r0)
	r1 = Number(r6)
	ACCU = Scope[1501][3]
	r5 = r1
	if (!Scope[1501][3])
	{
		ACCU = r1
	}
	r2 = (r5 - ACCU)
	Scope[1503][2]["diff"] = r2
	Scope[1503][2]["prev"] = Scope[1501][3]
	Scope[1503][2]["curr"] = r1
	Scope[1501][3] = r1
	Scope[1502][2][0] = Scope[1500][3]["coerce"](Scope[1502][2][0])
	if (!(typeof(Scope[1502][2][0]) == "string"))
	{
		r7 = "%O"
		ACCU = Scope[1502][2][<invalid-map:68736e75](r7)
	}
	Scope[1503][3] = 0
	r9 = /%([a-zA-Z%])/g
	Scope[1502][2][0] = Scope[1502][2][0][<invalid-map:6c706572](r9, func_unknown_45315)
	ACCU = Scope[1500][3]["formatArgs"][<invalid-map:6c6c6163](Scope[1503][2], Scope[1502][2])
	ACCU = Scope[1503][2][<invalid-map:676f6c]
	if (!Scope[1503][2][<invalid-map:676f6c])
	{
		ACCU = Scope[1500][3][<invalid-map:676f6c]
	}
	r6 = ACCU
	r5 = r6["apply"]
	ACCU = r5(Scope[1503][2], Scope[1502][2])
	ACCU = Scope[1502]
	return undefined
}
function func_unknown_45315(a0, a1)
{
	if (a0 === "%%")
	{
		return "%"
	}
	Scope[1503][3]++
	Scope[1503][3] = Scope[1503][3]
	if (typeof(Scope[1500][3]["formatters"][a1]) == "function")
	{
		a0 = Scope[1500][3]["formatters"][a1][<invalid-map:6c6c6163](Scope[1503][2], Scope[1502][2][Scope[1503][3]])
		ACCU = Scope[1502][2][<invalid-map:696c7073](Scope[1503][3], 1)
		Scope[1503][3]--
		Scope[1503][3] = Scope[1503][3]
	}
	return a0
}
function func_unknown_44942(a0)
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
	return Scope[1500][3]["colors"][(r3 % Scope[1500][3]["colors"]["length"])]
}
function func_unknown_43345()
{
	r0 = Scope[1]
	Scope[1504][8] = func_unknown_43652
	Scope[1504][9] = func_unknown_44345
	Scope[1504][10] = func_unknown_44491
	Scope[1504][11] = func_unknown_44625
	if (Scope[1][158])
	{
		return Scope[1][157]
	}
	Scope[1][158] = 1
	Scope[1504][2] = 1000
	Scope[1504][3] = (Scope[1504][2] * 60)
	Scope[1504][4] = (Scope[1504][3] * 60)
	Scope[1504][5] = (Scope[1504][4] * 24)
	Scope[1504][6] = (Scope[1504][5] * 7)
	Scope[1504][7] = (Scope[1504][5] * 365.25)
	Scope[1][157] = func_unknown_43428
	return Scope[1][157]
}
function func_unknown_43428(a0, a1)
{
	if (!a1)
	{
	}
	a1 = {}
	r0 = typeof(a0)
	if (r0 === "string")
	{
		r1 = a0["length"]
		if (r1 > 0)
		{
			return Scope[1504][8](a0)
		}
	}
	if (r0 === "number")
	{
		if (<invalid-map:69467369(a0))
		{
			ACCU = a1["long"]
			if (a1["long"])
			{
				ACCU = Scope[1504][10](a0)
			}
			else
			{
				ACCU = Scope[1504][9](a0)
			}
			return ACCU
		}
	}
	r2 = "val is not a non-empty string or a valid number. val="
	r2 = (r2 + <invalid-map:4e4f534a[<invalid-map:69727473](a0))
	ACCU = Error
	throw new Error(r2)
}
function func_unknown_44625(a0, a1, a2, a3)
{
	r0 = a1 >= (a2 * 1.5)
	r3 = (a0 / a2)
	r1 = <invalid-map:6874614d[<invalid-map:6e756f72](r3)
	r1 = (r1 + "")
	r1 = (r1 + a3)
	ACCU = r0
	if (r0)
	{
		ACCU = "s"
	}
	else
	{
		ACCU = ""
	}
	return (r1 + ACCU)
}
function func_unknown_44491(a0)
{
	r0 = <invalid-map:6874614d[<invalid-map:736261](a0)
	ACCU = r0 >= Scope[1504][5]
	if (r0 >= Scope[1504][5])
	{
		r5 = "day"
		r2 = a0
		r3 = r0
		ACCU = Scope[1504][11](r2, r3, Scope[1504][5], r5)
	}
	else
	{
		ACCU = r0 >= Scope[1504][4]
		if (r0 >= Scope[1504][4])
		{
			r5 = "hour"
			r2 = a0
			r3 = r0
			ACCU = Scope[1504][11](r2, r3, Scope[1504][4], r5)
		}
		else
		{
			if (r0 >= Scope[1504][3])
			{
				r5 = "minute"
				r2 = a0
				r3 = r0
				ACCU = Scope[1504][11](r2, r3, Scope[1504][3], r5)
			}
			else
			{
				if (r0 >= Scope[1504][2])
				{
					r5 = "second"
					r2 = a0
					r3 = r0
					ACCU = Scope[1504][11](r2, r3, Scope[1504][2], r5)
				}
				else
				{
					ACCU = (a0 + " ms")
				}
			}
		}
	}
	return ACCU
}
