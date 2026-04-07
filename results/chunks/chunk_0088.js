function func_unknown_15231(a0)
{
	r1 = <context>
	try
	{
		r2 = this["electron"]
		r0 = r2["app"]
		ACCU = r2["app"] == null
		if (r2["app"] == null)
		{
			ACCU = undefined
		}
		else
		{
			r2 = r0["getPath"]
			ACCU = r2(a0)
		}
		return ACCU
	}
	catch {}
	ACCU = null
	return undefined
}
function func_unknown_15165()
{
	r0 = this["getPath"]
	r2 = "logs"
	ACCU = r0(r2)
	if (!r0(r2))
	{
		ACCU = Scope[2][2]["getElectronLogPath"](this)
	}
	return ACCU
}
function func_unknown_15037()
{
	r1 = undefined
	try
	{
		r3 = this["electron"]
		r0 = r3["app"]
		if (r3["app"] == null)
		{
			ACCU = undefined
		}
		else
		{
			r3 = r0["getVersion"]
			r1 = r3()
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	ACCU = r1
	if (!r1)
	{
		ACCU = Scope[2][2]["getAppVersion"](this)
	}
	return ACCU
}
function func_unknown_14959(a0)
{
	r0 = this["getPath"]
	r2 = "userData"
	ACCU = r0(r2)
	if (!r0(r2))
	{
		r1 = this
		r2 = a0
		ACCU = Scope[2][2]["getAppUserDataPath"](r1, r2)
	}
	return ACCU
}
function func_unknown_14774()
{
	r2 = undefined
	try
	{
		if (!this["appName"])
		{
			r4 = this["electron"]
			r0 = r4["app"]
			if (r4["app"] == null)
			{
				ACCU = undefined
			}
			else
			{
				if (!r0["name"])
				{
					r4 = this["electron"]
					r1 = r4["app"]
					if (r4["app"] == null)
					{
						ACCU = undefined
					}
					else
					{
						r4 = r1["getName"]
						r2 = r4()
					}
				}
			}
		}
	}
	catch
	{
		ACCU = null
		ACCU = <context>
	}
	ACCU = r2
	if (!r2)
	{
		ACCU = Scope[2][2]["getAppName"](this)
	}
	return ACCU
}
function func_unknown_14702(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a0
	}
	r4 = ACCU
	r2 = r4["electron"]
	//FindNonDefaultConstructorOrConstruct
	r4 = <closure>
	r6 = r0
	r5 = r8
	if (!r7)
	{
		ACCU = r6
		r5 = new r5(r0)
	}
	ACCU = this
	this = r5
	r6 = "electron"
	ACCU = Scope[1][7](this, r6)
	this["electron"] = r2
	return this
}
function func_unknown_14630(a0, a1)
{
	return undefined
}
function func_unknown_14611(a0, a1)
{
	return undefined
}
function func_unknown_14541(a0)
{
	r0 = a0["filePath"]
	ACCU = a0["includeFutureSession"]
	r3 = a0
	if (a0["includeFutureSession"] == undefined)
	{
		ACCU = true
	}
	r1 = ACCU
	ACCU = r3["getSessions"]
	if (r3["getSessions"] == undefined)
	{
		ACCU = func_unknown_14594
	}
	r2 = ACCU
	return undefined
}
function func_unknown_14594()
{
	return []
}
function func_unknown_14496(a0)
{
	this["platform"] = a0
	return undefined
}
function func_unknown_14466(a0)
{
	this["appName"] = a0
	return undefined
}
function func_unknown_14314(a0, a1)
{
	r2 = Scope[1]
	Scope[592][2] = null
	r0 = a0
	ACCU = a1
	if (a1 == undefined)
	{
		ACCU = console["error"]
	}
	else
	{
		ACCU = a1
	}
	Scope[592][2] = ACCU
	ACCU = {"darwin": <undefined, "win32": "start", "linux": "xdg-open"}[process["platform"]]
	if (!{"darwin": <undefined, "win32": "start", "linux": "xdg-open"}[process["platform"]])
	{
		ACCU = "xdg-open"
	}
	r1 = ACCU
	r5 = String(r1)
	r5 = (r5 + "")
	r5 = (r5 + String(r0))
	r6 = {}
	ACCU = Scope[1][75]["exec"](r5, r6, func_unknown_14442)
	return undefined
}
function func_unknown_14442(a0)
{
	if (a0)
	{
		ACCU = Scope[592][2](a0)
	}
	return undefined
}
function func_unknown_14300(a0, a1)
{
	return undefined
}
function func_unknown_14282(a0, a1)
{
	return undefined
}
function func_unknown_14270(a0, a1)
{
	return undefined
}
function func_unknown_14239(a0)
{
	ACCU = a0()
	return undefined
}
function func_unknown_14222(a0, a1)
{
	return undefined
}
function func_unknown_14175()
{
	//ToBoolean
	return process["versions"]["electron"]
}
function func_unknown_14083()
{
	ACCU = process["env"]["NODE_ENV"] === "development"
	if (!process["env"]["NODE_ENV"] === "development")
	{
		ACCU = process["env"]["ELECTRON_IS_DEV"] === "1"
	}
	return ACCU
}
function func_unknown_13977()
{
	r2 = this["getAppName"]
	r1 = String(r2())
	r1 = (r1 + "")
	r2 = this["getAppVersion"]
	{"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}["app"] = (r1 + String(r2()))
	{"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}["electron"] = undefined
	r1 = this["getOsVersion"]
	{"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}["os"] = r1()
	return {"app": <uninitialized_value, "electron": <uninitialized_value, "os": <uninitialized_value}
}
function func_unknown_13944()
{
	return Scope[1][76]["tmpdir"]()
}
function func_unknown_13853()
{
	ACCU = Scope[1][76]["homedir"] == null
	if (Scope[1][76]["homedir"] == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = Scope[1][76]["homedir"][<invalid-map:6c6c6163](Scope[1][76])
	}
	if (!ACCU)
	{
		ACCU = process["env"]["HOME"]
	}
	return ACCU
}
function func_unknown_13582()
{
	r1 = this["getSystemPathHome"]
	r0 = r1()
	r1 = this["platform"]
	CASE_1 = r1 === "win32"
	switch ()
	case r1 === "darwin":
	{
		r4 = "Library/Application Support"
		return Scope[1][77][<invalid-map:6e696f6a](r0, r4)
	}
	case CASE_1:
	{
		ACCU = process["env"]["APPDATA"]
		if (!process["env"]["APPDATA"])
		{
			r4 = "AppData/Roaming"
			ACCU = Scope[1][77][<invalid-map:6e696f6a](r0, r4)
		}
		return ACCU
	}
	default:
	{}
	ACCU = process["env"]["XDG_CONFIG_HOME"]
	if (!process["env"]["XDG_CONFIG_HOME"])
	{
		r4 = ".config"
		ACCU = Scope[1][77][<invalid-map:6e696f6a](r0, r4)
	}
	return ACCU
}
function func_unknown_13196()
{
	r2 = Scope[1]
	Scope[593][2] = null
	r3 = this["getAppName"]
	r0 = r3()
	r3 = this["getAppVersion"]
	r1 = r3()
	Scope[593][2] = this
	r4 = this["getSystemPathAppData"]
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["appData"] = r4()
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["appName"] = r0
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["appVersion"] = r1
	r4 = this["getSystemPathHome"]
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["home"] = r4()
	r4 = this["getAppLogPath"]
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["libraryDefaultDir"] = r4(r0)
	r4 = this["getAppLogPath"]
	r6 = "{appName}"
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["libraryTemplate"] = r4(r6)
	r4 = this["getSystemPathTemp"]
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["temp"] = r4()
	r4 = this["getAppUserDataPath"]
	{"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}["userData"] = r4(r0)
	r5 = "electronDefaultDir"
	ACCU = DefineAccessorPropertyUnchecked({"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}, r5, func_unknown_13343, null, 0)
	return {"appData": <uninitialized_value, "appName": <uninitialized_value, "appVersion": <uninitialized_value, "electronDefaultDir": <uninitialized_value, "home": <uninitialized_value, "libraryDefaultDir": <uninitialized_value, "libraryTemplate": <uninitialized_value, "temp": <uninitialized_value, "userData": <uninitialized_value}
}
function func_unknown_13343()
{
	return Scope[593][2]["getElectronLogPath"]()
}
function func_unknown_13059()
{
	r3 = Scope[1][76]["type"]()
	r2 = r3[<invalid-map:6c706572]
	r4 = "_"
	r5 = ""
	r0 = r2(r4, r5)
	r1 = Scope[1][76]["release"]()
	if (r0 === "Darwin")
	{
		r0 = "macOS"
		r2 = this["getMacOsVersion"]
		r1 = r2()
	}
	r2 = String(r0)
	r2 = (r2 + "")
	return (r2 + String(r1))
}
function func_unknown_12972()
{
	r3 = Scope[1][76]["release"]()
	r2 = r3[<invalid-map:696c7073]
	r4 = "."
	r2 = r2(r4)
	r2 = r2[0]
	r0 = Number(r2)
	ACCU = r0 <= 19
	if (r0 <= 19)
	{
		r1 = "10."
		ACCU = (r1 + String((r0 - 4)))
	}
	else
	{
		ACCU = (r0 - 9)
	}
	return ACCU
}
function func_unknown_12926()
{
	r0 = this["getAppLogPath"]
	return r0()
}
function func_unknown_12841()
{
	r1 = this["getAppPackageJson"]
	r0 = r1()
	ACCU = r1() == null
	if (r1() == null)
	{
		ACCU = undefined
	}
	else
	{
		ACCU = r0["version"]
	}
	return ACCU
}
function func_unknown_12751(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		r1 = this["getAppName"]
		ACCU = r1()
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	if (ACCU)
	{
		r3 = this["getSystemPathAppData"]
		r3 = r3()
		ACCU = Scope[1][77][<invalid-map:6e696f6a](r3, r0)
	}
	else
	{
		ACCU = undefined
	}
	return ACCU
}
function func_unknown_12615()
{
	if (!(typeof(this["appPackageJson"]) == "object"))
	{
		r1 = Scope[1][78]["findAndReadPackageJson"]()
		this["appPackageJson"] = Scope[1][78]["findAndReadPackageJson"]()
		ACCU = r1
	}
	return this["appPackageJson"]
}
function func_unknown_12266()
{
	ACCU = this["appName"]
	if (!this["appName"])
	{
		r2 = this["getAppPackageJson"]
		r0 = r2()
		ACCU = r2() == null
		if (r2() == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["name"]
		}
	}
	r1 = ACCU
	if (!ACCU)
	{
		r3 = "electron-log can't determine the app name. It tried these methods:\n1. Use `electron.app.name`\n2. Use productName or name from the nearest package.json`\nYou can also set it through log.transports.file.setAppName()"
		ACCU = Error
		throw new Error(r3)
	}
	return r1
}
function func_unknown_12108(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		r1 = this["getAppName"]
		ACCU = r1()
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r1 = this["platform"]
	ACCU = r1 === "darwin"
	if (r1 === "darwin")
	{
		r3 = this["getSystemPathHome"]
		r3 = r3()
		r4 = "Library/Logs"
		r5 = r0
		ACCU = Scope[1][77][<invalid-map:6e696f6a](r3, r4, r5)
	}
	else
	{
		r3 = this["getAppUserDataPath"]
		r3 = r3(r0)
		r4 = "logs"
		ACCU = Scope[1][77][<invalid-map:6e696f6a](r3, r4)
	}
	return ACCU
}
function func_unknown_12010()
{
	r2 = "appName"
	ACCU = Scope[1][7](this, r2)
	r2 = "appPackageJson"
	ACCU = Scope[1][7](this, r2)
	r2 = "platform"
	r1 = this
	ACCU = Scope[1][7](r1, r2, process["platform"])
	return undefined
}
function func_unknown_712(a0, a1, a2, a3)
{
	r0 = Scope[1]
	Scope[594][5] = a0
	Scope[594][4] = a1
	Scope[594][3] = a2
	Scope[594][2] = a3
	r3 = "_"
	ACCU = DefineAccessorPropertyUnchecked({"_": <uninitialized_value, "_": <uninitialized_value}, r3, func_unknown_752, func_unknown_730, 0)
	return {"_": <uninitialized_value, "_": <uninitialized_value}
}
function func_unknown_730(a0)
{
	r3 = a0
	ACCU = Scope[1][12](Scope[594][5], Scope[594][4], r3, Scope[594][3])
	return undefined
}
function func_unknown_752()
{
	return Scope[1][10](Scope[594][5], Scope[594][4], Scope[594][2])
}
function func_unknown_660(a0, a1, a2)
{
	r3 = "access private method"
	r1 = a0
	r2 = a1
	ACCU = Scope[1][8](r1, r2, r3)
	return a2
}
function func_unknown_584(a0, a1, a2, a3)
{
	r3 = "write to private field"
	r1 = a0
	r2 = a1
	ACCU = Scope[1][8](r1, r2, r3)
	if (a3)
	{
		r0 = a3[<invalid-map:6c6c6163]
		ACCU = r0(a0, a2)
	}
	else
	{
		r0 = a1["set"]
		ACCU = r0(a0, a2)
	}
	return a2
}
function func_unknown_466(a0, a1, a2)
{
	r0 = a1["has"]
	ACCU = r0(a0)
	if (r0(a0))
	{
		r1 = "Cannot add the same private member more than once"
		ACCU = Scope[1][5](r1)
	}
	else
	{
		ACCU = a1 instanceof WeakSet
		if (a1 instanceof WeakSet)
		{
			r0 = a1["add"]
			ACCU = r0(a0)
		}
		else
		{
			r0 = a1["set"]
			ACCU = r0(a0, a2)
		}
	}
	return ACCU
}
function func_unknown_397(a0, a1, a2)
{
	r3 = "read from private field"
	r1 = a0
	r2 = a1
	ACCU = Scope[1][8](r1, r2, r3)
	ACCU = a2
	if (a2)
	{
		r0 = a2[<invalid-map:6c6c6163]
		ACCU = r0(a0)
	}
	else
	{
		r0 = a1["get"]
		ACCU = r0(a0)
	}
	return ACCU
}
function func_unknown_316(a0, a1)
{
	r0 = Object(a1)
	ACCU = r0 === a1
	if (!r0 === a1)
	{
		r1 = "Cannot use the \"in\" operator on this value"
		ACCU = Scope[1][5](r1)
	}
	else
	{
		r0 = a0["has"]
		ACCU = r0(a1)
	}
	return ACCU
}
function func_unknown_278(a0, a1, a2)
{
	r0 = a1["has"]
	ACCU = r0(a0)
	if (!r0(a0))
	{
		r1 = "Cannot"
		r1 = (r1 + a2)
		ACCU = Scope[1][5](r1)
	}
	return ACCU
}
function func_unknown_232(a0, a1, a2)
{
	ACCU = typeof(a1) == "symbol"
	r1 = a0
	if (!typeof(a1) == "symbol")
	{
		ACCU = (a1 + "")
	}
	else
	{
		ACCU = a1
	}
	r2 = ACCU
	r3 = a2
	return Scope[1][6](r1, r2, r3)
}
function func_unknown_142(a0, a1, a2)
{
	ACCU = a1 in a0
	if (a1 in a0)
	{
		{"enumerable": <true, "configurable": <true, "writable": <true, "value": <uninitialized_value}["value"] = a2
		r1 = a0
		r2 = a1
		ACCU = Scope[1][4](r1, r2, {"enumerable": <true, "configurable": <true, "writable": <true, "value": <uninitialized_value})
	}
	else
	{
		a0[a1] = a2
		ACCU = a2
	}
	return ACCU
}
function func_unknown_111(a0)
{
	throw TypeError(a0)
}
async function func_unknown_1352449(a0)
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r3 = a0["headers"]
		r2 = r3["set"]
		r4 = "x-bbl-app-certification-id"
		r5 = process["report"]["CM"]["gscid"]()
		ACCU = r2(r4, r5)
		r3 = a0["headers"]
		r2 = r3["set"]
		r4 = "x-bbl-device-security-sign"
		r9 = new Date(r0)
		r8 = r9[<invalid-map:54746567]
		r7 = String(r8())
		r5 = process["report"]["CM"]["pe1"](r7)
		ACCU = r2(r4, r5)
		r2 = r0
		r3 = a0
		return r3
	}
	catch {}
	r3 = ACCU
	r2 = r0
	return r3
}
async function func_unknown_1352281(a0)
{
	r2 = <closure>
	r3 = this
	r0 = ACCU
	r2 = <context>
	try
	{
		r3 = a0[<invalid-map:74617473]
		if (!r3 === 200)
		{
			r3 = r0
			r4 = a0
			return r4
		}
		r3 = a0["json"]
		r4 = r3()
		r3 = r0
		r3 = await r4
		r4 = _GeneratorGetResumeMode(r0)
		if (!r4 === 0)
		{
			throw r3
		}
		r1 = r3
		ACCU = process["report"]["CM"]["up1"](r1)
		{"code": <uninitialized_value}["code"] = r1["code"]
		r4 = <invalid-map:4e4f534a[<invalid-map:69727473]({"code": <uninitialized_value})
		{"headers": <uninitialized_value}["headers"] = a0["headers"]
		ACCU = <undefined
		r4 = new <undefined(r4, {"headers": <uninitialized_value})
		r3 = r0
		return r4
	}
	catch {}
	r4 = ACCU
	r3 = r0
	return r4
}
async function func_unknown_1352091(a0)
{
	r4 = <closure>
	r5 = this
	r0 = ACCU
	r4 = <context>
	try
	{
		r5 = process["report"]["CM"]["eak"]()
		r1 = r5["encAppKey"]
		r2 = r5["aes256"]
		r7 = a0["url"]
		r6 = r7[<invalid-map:6c706572]
		r6 = r6(Scope[1][66], r1)
		ACCU = <undefined
		r3 = new <undefined(r6)
		r6 = r3["searchParams"]
		r5 = r6["set"]
		r7 = "aes256"
		ACCU = r5(r7, r2)
		r6 = r3["searchParams"]
		r5 = r6["set"]
		r7 = "ver"
		r8 = "1"
		ACCU = r5(r7, r8)
		ACCU = <undefined
		r6 = r3
		r7 = a0
		r6 = new <undefined(r6, r7)
		r5 = r0
		return r6
	}
	catch {}
	r6 = ACCU
	r5 = r0
	return r6
}
async function func_unknown_1351772(a0)
{
	r8 = <closure>
	r9 = this
	r0 = ACCU
	r8 = <context>
	try
	{
		r10 = a0["headers"]
		r9 = r10["get"]
		ACCU = r9(Scope[1][65])
		r2 = r9(Scope[1][65])
		if (r9(Scope[1][65]))
		{
			ACCU = Scope[1][2459][r2]
		}
		else
		{
			ACCU = undefined
		}
		r3 = ACCU
		if (!ACCU == null)
		ACCU = r3["request"]
			&& (r3["request"])
		{
			r9 = r3["request"]
			r10 = r9(a0)
			r9 = r0
			r9 = await r10
			r10 = _GeneratorGetResumeMode(r0)
			if (!r10 === 0)
			{
				throw r9
			}
			ACCU = r9
		}
		else
		{
			ACCU = a0
		}
		r4 = ACCU
		r5 = r4[<undefined]
		if (r4[<undefined])
		{
			r9 = r4["blob"]
			r10 = r9()
			r9 = r0
			r9 = await r10
			r10 = _GeneratorGetResumeMode(r0)
			if (!r10 === 0)
			{
				throw r9
			}
			r5 = r9
			ACCU = r5
		}
		{"method": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value}["method"] = r4["method"]
		{"method": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value}["headers"] = r4["headers"]
		{"method": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value}[<undefined] = r5
		if ({"method": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value}[<undefined])
		{
			r10 = "half"
			{"method": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value}["duplex"] = "half"
			ACCU = r10
		}
		r10 = r4["url"]
		r10 = Scope[1][2458](r10, {"method": <uninitialized_value, "headers": <uninitialized_value, <undefined: <uninitialized_value})
		r9 = r0
		r9 = await r10
		r10 = _GeneratorGetResumeMode(r0)
		if (!r10 === 0)
		{
			throw r9
		}
		r7 = r9
		ACCU = r3 == null
		if (r3 == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r3["response"]
		}
		r1 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			r9 = r1[<invalid-map:6c6c6163]
			ACCU = r9(r3, r7)
		}
		if (!ACCU)
		{
			ACCU = r7
		}
		r10 = ACCU
		r9 = r0
		return r10
	}
	catch {}
	r10 = ACCU
	r9 = r0
	return r10
}
function func_unknown_1350587(a0)
{
	r0 = Scope[1]
	Scope[595][2] = a0
	return func_unknown_1350597
}
function func_unknown_1350597(a0, a1, a2)
{
	if (typeof(a1) == "function")
	{
		a2 = a1
		a1 = null
	}
	if (!a0)
		|| (!typeof(a0) == "string")
		&& (!typeof(a0) == "object")
		&& (!a0 instanceof <undefined)
	{
		r4 = "invalid url"
		ACCU = Scope[1][2455]
		throw new Scope[1][2455](r4)
	}
	if (!a1 == null)
	{
		if (!typeof(a1) == "object")
		{
			r4 = "invalid opts"
			ACCU = Scope[1][2455]
			throw new Scope[1][2455](r4)
		}
	}
	if (a1)
		&& (!a1["path"] == null)
	{
		if (!typeof(a1["path"]) == "string")
		{
			r4 = "invalid opts.path"
			ACCU = Scope[1][2455]
			throw new Scope[1][2455](r4)
		}
		r2 = a1["path"]
		r4 = a1["path"]
		r3 = r4[<invalid-map:72617473]
		r5 = "/"
		if (!r3(r5))
		{
			r3 = "/"
			r2 = (r3 + String(r2))
		}
		r4 = Scope[1][2454]["parseOrigin"](a0)
		r4 = r4[<undefined]
		r4 = (r4 + r2)
		ACCU = <undefined
		a0 = new <undefined(r4)
	}
	else
	{
		if (!a1)
		{
			if (typeof(a0) == "object")
			{
				ACCU = a0
			}
			else
			{
			}
			a1 = {}
		}
		a0 = Scope[1][2454]["parseURL"](a0)
	}
	r0 = a1["agent"]
	ACCU = a1["dispatcher"]
	r3 = a1
	if (a1["dispatcher"] == undefined)
	{
		ACCU = Scope[1][2456]()
	}
	r1 = ACCU
	if (r0)
	{
		r4 = "unsupported opts.agent. Did you mean opts.client?"
		ACCU = Scope[1][2455]
		throw new Scope[1][2455](r4)
	}
	r6 = { ...a1 }
	r6[<undefined] = a0[<undefined]
	ACCU = a0[<invalid-map:72616573]
	r5 = r1
	if (a0[<invalid-map:72616573])
	{
		r7 = String(a0["pathname"])
		ACCU = (r7 + String(a0[<invalid-map:72616573]))
	}
	else
	{
		ACCU = a0["pathname"]
	}
	r6["path"] = ACCU
	ACCU = a1["method"]
	if (!a1["method"])
	{
		ACCU = a1[<undefined]
		if (a1[<undefined])
		{
			ACCU = "PUT"
		}
		else
		{
			ACCU = "GET"
		}
	}
	r6["method"] = ACCU
	r7 = a2
	return Scope[595][2][<invalid-map:6c6c6163](r5, r6, r7)
}
function func_unknown_1346088()
{
	r4 = Scope[1]
	Scope[596][13] = null
	Scope[596][14] = null
	Scope[596][15] = null
	Scope[596][16] = null
	Scope[596][17] = null
	Scope[596][18] = null
	Scope[596][19] = null
	Scope[596][20] = null
	Scope[596][21] = null
	Scope[596][22] = null
	Scope[596][23] = null
	Scope[596][24] = null
	Scope[596][25] = null
	Scope[596][26] = null
	Scope[596][27] = null
	Scope[596][28] = null
	Scope[596][29] = null
	if (Scope[1][2453])
	{
		return Scope[1][2452]
	}
	Scope[1][2453] = 1
	Scope[596][13] = Scope[1][44]["pipeline"]
	r5 = Scope[1][2380]()
	Scope[596][14] = r5["fetching"]
	r5 = Scope[1][2377]()
	Scope[596][15] = r5["makeRequest"]
	r5 = Scope[1][1957]()
	Scope[596][16] = r5["webidl"]
	r5 = Scope[1][2451]()
	Scope[596][17] = r5["EventSourceStream"]
	r5 = Scope[1][1954]()
	Scope[596][18] = r5["parseMIMEType"]
	r5 = Scope[1][2419]()
	Scope[596][19] = r5["createFastMessageEvent"]
	r5 = Scope[1][2371]()
	Scope[596][20] = r5["isNetworkError"]
	r5 = Scope[1][2448]()
	Scope[596][21] = r5["delay"]
	r5 = Scope[1][1960]()
	Scope[596][22] = r5["environmentSettingsObject"]
	Scope[596][23] = false
	Scope[596][24] = 3000
	Scope[596][25] = 0
	Scope[596][26] = 1
	Scope[596][27] = 2
	Scope[596][28] = "anonymous"
	Scope[596][29] = "use-credentials"
	r5 = Scope[596]
	Scope[597][2] = null
	r7 = <ClassBoilerplate
	ACCU = DefineClass(r7, func_unknown_1346508, <undefined, func_unknown_1347610, func_unknown_1347637, func_unknown_1347676, func_unknown_1347701, func_unknown_1347799, func_unknown_1347834, func_unknown_1348007, func_unknown_1348048, func_unknown_1348237, func_unknown_1348274)
	Scope[597][2] = func_unknown_1346508
	Scope[596][2] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][3] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][4] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][5] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][6] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][7] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][8] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][9] = new WeakMap(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][10] = new WeakSet(Scope[1][1876]["kEnumerableProperty"])
	Scope[596][11] = func_unknown_1348579
	Scope[596][12] = func_unknown_1349483
	r2 = Scope[596]
	{"configurable": <false, "enumerable": <true, "value": <uninitialized_value, "writable": <false}["value"] = Scope[596][25]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSED": <uninitialized_value}["CONNECTING"] = {"configurable": <false, "enumerable": <true, "value": <uninitialized_value, "writable": <false}
	{"configurable": <false, "enumerable": <true, "value": <uninitialized_value, "writable": <false}["value"] = Scope[596][26]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSED": <uninitialized_value}["OPEN"] = {"configurable": <false, "enumerable": <true, "value": <uninitialized_value, "writable": <false}
	{"configurable": <false, "enumerable": <true, "value": <uninitialized_value, "writable": <false}["value"] = Scope[596][27]
	{"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSED": <uninitialized_value}["CLOSED"] = {"configurable": <false, "enumerable": <true, "value": <uninitialized_value, "writable": <false}
	ACCU = Object[<invalid-map:69666564](Scope[596], {"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSED": <uninitialized_value})
	ACCU = Object[<invalid-map:69666564](Scope[596]["prototype"], {"CONNECTING": <uninitialized_value, "OPEN": <uninitialized_value, "CLOSED": <uninitialized_value})
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}["onopen"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}[<undefined] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}["url"] = Scope[1][1876]["kEnumerableProperty"]
	{<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value}["withCredentials"] = Scope[1][1876]["kEnumerableProperty"]
	ACCU = Object[<invalid-map:69666564](Scope[596]["prototype"], {<undefined: <uninitialized_value, <undefined: <uninitialized_value, <undefined: <uninitialized_value, "onopen": <uninitialized_value, <undefined: <uninitialized_value, "url": <uninitialized_value, "withCredentials": <uninitialized_value})
	{"key": "withCredentials", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["converter"] = Scope[596][16]["converters"]["boolean"]
	{"key": "withCredentials", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}["defaultValue"] = func_unknown_1350287
	[0, 0][0] = {"key": "withCredentials", "converter": <uninitialized_value, "defaultValue": <uninitialized_value}
	{"key": "dispatcher", "converter": <uninitialized_value}["converter"] = Scope[596][16]["converters"][<invalid-map:796e61]
	[0, 0][1] = {"key": "dispatcher", "converter": <uninitialized_value}
	Scope[596][16]["converters"]["EventSourceInitDict"] = Scope[596][16]["dictionaryConverter"]([0, 0])
	{<undefined: <uninitialized_value, "defaultReconnectionTime": <uninitialized_value}[<undefined] = Scope[596]
	{<undefined: <uninitialized_value, "defaultReconnectionTime": <uninitialized_value}["defaultReconnectionTime"] = Scope[596][24]
	Scope[1][2452] = {<undefined: <uninitialized_value, "defaultReconnectionTime": <uninitialized_value}
	return Scope[1][2452]
}
function func_unknown_1350287()
{
	return false
}
async function func_unknown_1349483()
{
	r1 = <closure>
	r2 = this
	r0 = ACCU
	r1 = <context>
	try
	{
		r2 = Scope[1][10](this, Scope[596][5])
		if (!(r2 === Scope[596][27]))
		{
			r3 = this
			ACCU = Scope[1][12](r3, Scope[596][5], Scope[596][25])
			r2 = this[<undefined]
			r5 = "error"
			ACCU = <undefined
			r4 = new <undefined(r5)
			ACCU = r2(r4)
			r3 = Scope[1][10](this, Scope[596][9])
			r3 = r3["reconnectionTime"]
			r3 = Scope[596][21](r3)
			r2 = r0
			r2 = await r3
			r3 = _GeneratorGetResumeMode(r0)
			if (!r3 === 0)
			{
				throw r2
			}
			r2 = Scope[1][10](this, Scope[596][5])
			if (r2 === Scope[596][25])
			{
				r2 = Scope[1][10](this, Scope[596][9])
				r2 = r2["lastEventId"]
				if (r2["length"])
				{
					r3 = Scope[1][10](this, Scope[596][6])
					r3 = r3["headersList"]
					r2 = r3["set"]
					r4 = "last-event-id"
					r5 = Scope[1][10](this, Scope[596][9])
					r5 = r5["lastEventId"]
					ACCU = r2(r4, r5, true)
				}
				r4 = this
				r3 = Scope[1][13](r4, Scope[596][10], Scope[596][11])
				r2 = r3[<invalid-map:6c6c6163]
				ACCU = r2(this)
			}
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
function func_unknown_1348579()
{
	r2 = Scope[596]
	Scope[598][2] = this
	r3 = Scope[1][10](Scope[598][2], Scope[596][5])
	if (r3 === Scope[596][27])
	{
		return undefined
	}
	ACCU = Scope[1][12](Scope[598][2], Scope[596][5], Scope[596][25])
	{"request": <uninitialized_value, "dispatcher": <uninitialized_value}["request"] = Scope[1][10](Scope[598][2], Scope[596][6])
	{"request": <uninitialized_value, "dispatcher": <uninitialized_value}["dispatcher"] = Scope[1][10](Scope[598][2], Scope[596][8])
	{"request": <uninitialized_value, "dispatcher": <uninitialized_value}["processResponseEndOfBody"] = func_unknown_1348670
	{"request": <uninitialized_value, "dispatcher": <uninitialized_value}["processResponse"] = func_unknown_1348807
	r6 = Scope[596][14]({"request": <uninitialized_value, "dispatcher": <uninitialized_value})
	ACCU = Scope[1][12](Scope[598][2], Scope[596][7], r6)
	return undefined
}
function func_unknown_1348807(a0)
{
	if (Scope[596][20](a0))
	{
		if (a0["aborted"])
		{
			ACCU = Scope[598][2][<undefined]()
			r7 = "error"
			ACCU = <undefined
			r6 = new <undefined(r7)
			ACCU = Scope[598][2][<undefined](r6)
			return undefined
		}
		r5 = Scope[1][13](Scope[598][2], Scope[596][10], Scope[596][12])
		r4 = r5[<invalid-map:6c6c6163]
		ACCU = r4(Scope[598][2])
		return undefined
	}
	r5 = a0["headersList"]
	r4 = r5["get"]
	r6 = "content-type"
	ACCU = r4(r6, true)
	r0 = r4(r6, true)
	if (!r4(r6, true) == null)
	{
		ACCU = Scope[596][18](r0)
	}
	else
	{
		ACCU = "failure"
	}
	r1 = ACCU
	ACCU = !(r1 === "failure")
	if (!(r1 === "failure"))
	{
		r4 = r1["essence"]
		ACCU = r4 === "text/event-stream"
	}
	r2 = ACCU
	r4 = a0[<invalid-map:74617473]
	if (!r4 === 200)
		|| (r2 === false)
	{
		ACCU = Scope[598][2][<undefined]()
		r7 = "error"
		ACCU = <undefined
		r6 = new <undefined(r7)
		ACCU = Scope[598][2][<undefined](r6)
		return undefined
	}
	ACCU = Scope[1][12](Scope[598][2], Scope[596][5], Scope[596][26])
	r7 = <undefined
	ACCU = <undefined
	r6 = new <undefined(r7)
	ACCU = Scope[598][2][<undefined](r6)
	r4 = Scope[1][10](Scope[598][2], Scope[596][9])
	r5 = a0["urlList"]
	r6 = a0["urlList"]
	r5 = r5[(r6["length"] - 1)]
	r4[<undefined] = r5[<undefined]
	{"eventSourceSettings": <uninitialized_value, <invalid-map:68737570: <uninitialized_value}["eventSourceSettings"] = Scope[1][10](Scope[598][2], Scope[596][9])
	{"eventSourceSettings": <uninitialized_value, <invalid-map:68737570: <uninitialized_value}[<invalid-map:68737570] = func_unknown_1349290
	ACCU = Scope[596][17]
	r3 = new Scope[596][17]({"eventSourceSettings": <uninitialized_value, <invalid-map:68737570: <uninitialized_value})
	r5 = a0[<undefined]
	r5 = r5["stream"]
	r6 = r3
	ACCU = Scope[596][13](r5, r6, func_unknown_1349355)
	return undefined
}
