function func_unknown_388317()
{
	r5 = Scope[7]
	Scope[383][2] = this
	Scope[383][3] = null
	Scope[383][4] = null
	Scope[383][5] = null
	Scope[383][6] = null
	Scope[383][7] = null
	r1 = new Scope[1][589]["Writable"](r0)
	Scope[383][3] = Scope[1][588]["default"]["parser"](Scope[383][2]["options"])
	Scope[383][4] = null
	Scope[383][5] = []
	r8 = "connect :: calling method to clear reconnect"
	ACCU = Scope[383][2][<invalid-map:676f6c](r8)
	ACCU = Scope[383][2]["_clearReconnect"]()
	if (Scope[383][2]["disconnected"])
	{
		if (!(Scope[383][2]["reconnecting"]))
		{
			ACCU = Scope[383][2]["options"]["incomingStore"]
			if (!Scope[383][2]["options"]["incomingStore"])
			{
				ACCU = new Scope[1][593]["default"](r0)
			}
			Scope[383][2]["incomingStore"] = ACCU
			ACCU = Scope[383][2]["options"]["outgoingStore"]
			if (!Scope[383][2]["options"]["outgoingStore"])
			{
				ACCU = new Scope[1][593]["default"](r0)
			}
			Scope[383][2]["outgoingStore"] = ACCU
			Scope[383][2]["disconnecting"] = false
			Scope[383][2]["disconnected"] = false
			ACCU = false
		}
	}
	r8 = "connect :: using streamBuilder provided to client to create stream"
	ACCU = Scope[383][2][<invalid-map:676f6c](r8)
	Scope[383][2]["stream"] = Scope[383][2]["streamBuilder"](Scope[383][2])
	r8 = "packet"
	ACCU = Scope[383][3]["on"](r8, func_unknown_388824)
	Scope[383][6] = func_unknown_388903
	Scope[383][7] = func_unknown_389163
	r1["_write"] = func_unknown_389236
	r8 = "connect :: pipe stream to writable stream"
	ACCU = Scope[383][2][<invalid-map:676f6c](r8)
	ACCU = Scope[383][2]["stream"]["pipe"](r1)
	r8 = "error"
	ACCU = Scope[383][2]["stream"]["on"](r8, func_unknown_389320)
	r8 = <undefined
	ACCU = Scope[383][2]["stream"]["on"](r8, func_unknown_389590)
	r8 = "connect: sending packet `connect`"
	ACCU = Scope[383][2][<invalid-map:676f6c](r8)
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["protocolId"] = Scope[383][2]["options"]["protocolId"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["protocolVersion"] = Scope[383][2]["options"]["protocolVersion"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["clean"] = Scope[383][2]["options"]["clean"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["clientId"] = Scope[383][2]["options"]["clientId"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["keepalive"] = Scope[383][2]["options"]["keepalive"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["username"] = Scope[383][2]["options"]["username"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["password"] = Scope[383][2]["options"]["password"]
	{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["properties"] = Scope[383][2]["options"]["properties"]
	if (Scope[383][2]["options"]["will"])
	{
		r7 = { ...Scope[383][2]["options"]["will"] }
		ACCU = Scope[383][2]["options"]["will"] == null
		if (Scope[383][2]["options"]["will"] == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = Scope[383][2]["options"]["will"]["payload"]
		}
		r7["payload"] = ACCU
		{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["will"] = r7
		ACCU = r7
	}
	if (Scope[383][2]["topicAliasRecv"])
	{
		if (!{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["properties"])
		{
			r7 = {}
			{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["properties"] = {}
			ACCU = r7
		}
		if (Scope[383][2]["topicAliasRecv"])
		{
			{"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value}["properties"]["topicAliasMaximum"] = Scope[383][2]["topicAliasRecv"][<invalid-map:78616d]
			ACCU = Scope[383][2]["topicAliasRecv"][<invalid-map:78616d]
		}
	}
	ACCU = Scope[383][2]["_writePacket"]({"cmd": "connect", "protocolId": <uninitialized_value, "protocolVersion": <uninitialized_value, "clean": <uninitialized_value, "clientId": <uninitialized_value, "keepalive": <uninitialized_value, "username": <uninitialized_value, "password": <uninitialized_value, "properties": <uninitialized_value})
	r8 = "error"
	r12 = "error"
	r9 = Scope[383][2]["emit"]["bind"](Scope[383][2], r12)
	ACCU = Scope[383][3]["on"](r8, r9)
	if (Scope[383][2]["options"]["properties"])
	{
		if (!Scope[383][2]["options"]["properties"]["authenticationMethod"])
		{
			if (Scope[383][2]["options"]["properties"]["authenticationData"])
			{
				ACCU = Scope[383][2]["end"](func_unknown_390514)
				return Scope[383][2]
			}
		}
		if (Scope[383][2]["options"]["properties"]["authenticationMethod"])
		{
			if (Scope[383][2]["options"]["authPacket"])
			{
				if (typeof(Scope[383][2]["options"]["authPacket"]) == "object")
				{
					ACCU = _CopyDataProperties({"cmd": "auth", "reasonCode": 0}, Scope[383][2]["options"]["authPacket"])
					ACCU = Scope[383][2]["_writePacket"]({"cmd": "auth", "reasonCode": 0})
				}
			}
		}
	}
	ACCU = Scope[383][2]["stream"]["setMaxListeners"](1000)
	ACCU = <undefined(Scope[383][2]["connackTimer"])
	Scope[383][2]["connackTimer"] = <undefined(func_unknown_390892, Scope[383][2]["options"]["connectTimeout"])
	return Scope[383][2]
}
function func_unknown_390892()
{
	r2 = "!!connectTimeout hit!! Calling _cleanUp with force `true`"
	ACCU = Scope[383][2][<invalid-map:676f6c](r2)
	r2 = "error"
	r4 = "connack timeout"
	ACCU = Error
	r3 = new Error(r4)
	ACCU = Scope[383][2]["emit"](r2, r3)
	ACCU = Scope[383][2]["_cleanUp"](true)
	return undefined
}
function func_unknown_390514()
{
	r2 = "error"
	r4 = "Packet has no Authentication Method"
	ACCU = Error
	r3 = new Error(r4)
	return Scope[383][2]["emit"](r2, r3)
}
function func_unknown_389590()
{
	r2 = "(%s)stream :: on close"
	ACCU = Scope[383][2][<invalid-map:676f6c](r2, Scope[383][2]["options"]["clientId"])
	ACCU = Scope[383][2]["_flushVolatile"]()
	r2 = "stream: emit close to MqttClient"
	ACCU = Scope[383][2][<invalid-map:676f6c](r2)
	r2 = <undefined
	ACCU = Scope[383][2]["emit"](r2)
	return undefined
}
function func_unknown_389320(a0)
{
	r2 = "streamErrorHandler :: error"
	r3 = a0["message"]
	ACCU = Scope[383][2][<invalid-map:676f6c](r2, r3)
	if (a0["code"])
	{
		r2 = "streamErrorHandler :: emitting error"
		ACCU = Scope[383][2][<invalid-map:676f6c](r2)
		r2 = "error"
		ACCU = Scope[383][2]["emit"](r2, a0)
	}
	else
	{
		ACCU = Scope[383][2]["noop"](a0)
	}
	return undefined
}
function func_unknown_389236(a0, a1, a2)
{
	ACCU = Scope[383][4]
	Scope[383][4] = a2
	r2 = "writable stream :: parsing buffer"
	ACCU = Scope[383][2][<invalid-map:676f6c](r2)
	ACCU = Scope[383][3][<invalid-map:73726170](a0)
	ACCU = Scope[383][6]()
	return undefined
}
function func_unknown_389163()
{
	if (Scope[383][5]["length"])
	{
		ACCU = Scope[1][597]["nextTick"](Scope[383][6])
	}
	else
	{
		Scope[383][4] = null
		ACCU = Scope[383][4]()
	}
	return undefined
}
function func_unknown_388903()
{
	r4 = "work :: getting next packet in queue"
	ACCU = Scope[383][2][<invalid-map:676f6c](r4)
	r0 = Scope[383][5][<invalid-map:66696873]()
	if (Scope[383][5][<invalid-map:66696873]())
	{
		r4 = "work :: packet pulled from queue"
		ACCU = Scope[383][2][<invalid-map:676f6c](r4)
		r4 = r0
		ACCU = Scope[1][594]["default"](Scope[383][2], r4, Scope[383][7])
	}
	else
	{
		r4 = "work :: no packets in queue"
		ACCU = Scope[383][2][<invalid-map:676f6c](r4)
		Scope[383][4] = null
		r4 = "work :: done flag is %s"
		//ToBoolean
		ACCU = Scope[383][2][<invalid-map:676f6c](r4, Scope[383][4])
		if (Scope[383][4])
		{
			ACCU = Scope[383][4]()
		}
	}
	return undefined
}
function func_unknown_388824(a0)
{
	r2 = "parser :: on packet push to packets array."
	ACCU = Scope[383][2][<invalid-map:676f6c](r2)
	ACCU = Scope[383][5][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_388258()
{
	r1 = this["messageIdProvider"]
	r0 = r1["getLastAllocated"]
	return r0()
}
function func_unknown_388198()
{
	r1 = this["messageIdProvider"]
	r0 = r1["allocate"]
	return r0()
}
function func_unknown_388181(a0, a1)
{
	ACCU = a1()
	return undefined
}
function func_unknown_388158(a0, a1)
{
	ACCU = a1()
	return undefined
}
function func_unknown_388088()
{
	r0 = "mqttjs_"
	r3 = <invalid-map:6874614d[<invalid-map:646e6172]()
	r2 = r3["toString"]
	r2 = r2(16)
	r1 = r2[<invalid-map:73627573]
	return (r0 + String(r1(2, 8)))
}
function func_unknown_384388(a0, a1)
{
	r5 = Scope[7]
	Scope[384][2] = this
	//FindNonDefaultConstructorOrConstruct
	r7 = <closure>
	r9 = r0
	r8 = r11
	if (!r10)
	{
		ACCU = r9
		r8 = new r8(r0)
	}
	ACCU = Scope[384][2]
	Scope[384][2] = r8
	r9 = "connected"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "disconnecting"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "disconnected"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "reconnecting"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "incomingStore"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "outgoingStore"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "options"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "queueQoSZero"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_reconnectCount"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = <invalid-map:676f6c
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "messageIdProvider"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "outgoing"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "messageIdToTopic"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "noop"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "keepaliveManager"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "stream"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "queue"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "streamBuilder"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_resubscribeTopics"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "connackTimer"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "reconnectTimer"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_storeProcessing"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_packetIdsDuringStoreProcessing"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_storeProcessingQueue"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_firstConnection"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "topicAliasRecv"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "topicAliasSend"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "_deferredReconnect"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r9 = "connackPacket"
	ACCU = Scope[1][7](Scope[384][2], r9)
	r7 = Scope[384][2]
	if (!a1)
	{
	}
	Scope[384][2]["options"] = {}
	if (!Scope[1][601] == undefined)
	{
		r7 = Generator(ToObject(Scope[1][601]))
		r11 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r7.next().value == undefined) continue
			r2 = r7.next().value
			r4 = r7.next().value
			r12 = Scope[384][2]["options"]
			//GetEnumeratedKeyedProperty
			if (typeof(r2) == "undefined")
			{
				r14 = Scope[1][601]
				//GetEnumeratedKeyedProperty
				r14 = r4
				Scope[384][2]["options"][r4] = r4
				ACCU = r14
				continue
			}
			//GetEnumeratedKeyedProperty
			r14 = r4
			Scope[384][2]["options"][r4] = r4
			ACCU = r14
			ACCU = GeneratorStep(r11)
		}
	}
	ACCU = Scope[384][2]["options"][<invalid-map:676f6c]
	if (!Scope[384][2]["options"][<invalid-map:676f6c])
	{
		r9 = "mqttjs:client"
		ACCU = Scope[1][591]["default"](r9)
	}
	Scope[384][2][<invalid-map:676f6c] = ACCU
	Scope[384][2]["noop"] = Scope[384][2]["_noop"]["bind"](Scope[384][2])
	r9 = "MqttClient :: version:"
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, Scope[7][2]["VERSION"])
	if (Scope[1][599]["isWebWorker"])
	{
		r9 = "MqttClient :: environment"
		r10 = "webworker"
		ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	}
	else
	{
		r9 = "MqttClient :: environment"
		ACCU = Scope[1][599]["default"]
		if (Scope[1][599]["default"])
		{
			ACCU = "browser"
		}
		else
		{
			ACCU = "node"
		}
		r10 = ACCU
		ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	}
	r9 = "MqttClient :: options.protocol"
	r10 = a1["protocol"]
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	r9 = "MqttClient :: options.protocolVersion"
	r10 = a1["protocolVersion"]
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	r9 = "MqttClient :: options.username"
	r10 = a1["username"]
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	r9 = "MqttClient :: options.keepalive"
	r10 = a1["keepalive"]
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	r9 = "MqttClient :: options.reconnectPeriod"
	r10 = a1["reconnectPeriod"]
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	r9 = "MqttClient :: options.rejectUnauthorized"
	r10 = a1["rejectUnauthorized"]
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	r9 = "MqttClient :: options.properties.topicAliasMaximum"
	ACCU = a1["properties"]
	if (a1["properties"])
	{
		r10 = a1["properties"]
		ACCU = r10["topicAliasMaximum"]
	}
	else
	{
		ACCU = undefined
	}
	r10 = ACCU
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, r10)
	ACCU = typeof(a1["clientId"]) == "string"
	if (typeof(a1["clientId"]) == "string")
	{
		ACCU = a1["clientId"]
	}
	else
	{
		ACCU = Scope[7][2]["defaultId"]()
	}
	Scope[384][2]["options"]["clientId"] = ACCU
	r9 = "MqttClient :: clientId"
	ACCU = Scope[384][2][<invalid-map:676f6c](r9, Scope[384][2]["options"]["clientId"])
	r8 = a1["protocolVersion"]
	if (r8 === 5)
	ACCU = a1["customHandleAcks"]
		&& (a1["customHandleAcks"])
	{
		ACCU = a1["customHandleAcks"]
	}
	else
	{
		ACCU = func_unknown_386218
	}
	Scope[384][2]["options"]["customHandleAcks"] = ACCU
	if (!Scope[384][2]["options"]["writeCache"])
	{
		Scope[1][588]["default"]["writeToStream"]["cacheNumbers"] = false
		ACCU = false
	}
	Scope[384][2]["streamBuilder"] = a0
	ACCU = typeof(Scope[384][2]["options"]["messageIdProvider"]) == "undefined"
	if (typeof(Scope[384][2]["options"]["messageIdProvider"]) == "undefined")
	{
		ACCU = new Scope[1][595]["default"](r0)
	}
	else
	{
		ACCU = Scope[384][2]["options"]["messageIdProvider"]
	}
	Scope[384][2]["messageIdProvider"] = ACCU
	ACCU = a1["outgoingStore"]
	if (!a1["outgoingStore"])
	{
		ACCU = new Scope[1][593]["default"](r0)
	}
	Scope[384][2]["outgoingStore"] = ACCU
	ACCU = a1["incomingStore"]
	if (!a1["incomingStore"])
	{
		ACCU = new Scope[1][593]["default"](r0)
	}
	Scope[384][2]["incomingStore"] = ACCU
	ACCU = a1["queueQoSZero"]
	if (a1["queueQoSZero"] == undefined)
	{
		ACCU = true
	}
	else
	{
		ACCU = a1["queueQoSZero"]
	}
	Scope[384][2]["queueQoSZero"] = ACCU
	Scope[384][2]["_resubscribeTopics"] = {}
	Scope[384][2]["messageIdToTopic"] = {}
	Scope[384][2]["keepaliveManager"] = null
	Scope[384][2]["connected"] = false
	Scope[384][2]["disconnecting"] = false
	Scope[384][2]["reconnecting"] = false
	Scope[384][2]["queue"] = []
	Scope[384][2]["connackTimer"] = null
	Scope[384][2]["reconnectTimer"] = null
	Scope[384][2]["_storeProcessing"] = false
	Scope[384][2]["_packetIdsDuringStoreProcessing"] = {}
	Scope[384][2]["_storeProcessingQueue"] = []
	Scope[384][2]["outgoing"] = {}
	Scope[384][2]["_firstConnection"] = true
	if (a1["properties"])
	{
		r7 = a1["properties"]
		r7 = r7["topicAliasMaximum"]
		if (r7 > 0)
		{
			r7 = a1["properties"]
			r7 = r7["topicAliasMaximum"]
			if (r7 > 65535)
			{
				r9 = "MqttClient :: options.properties.topicAliasMaximum is out of range"
				ACCU = Scope[384][2][<invalid-map:676f6c](r9)
			}
			else
			{
				r9 = a1["properties"]
				r9 = r9["topicAliasMaximum"]
				ACCU = Scope[1][596]["default"]
				r8 = new Scope[1][596]["default"](r9)
				Scope[384][2]["topicAliasRecv"] = new Scope[1][596]["default"](r9)
				ACCU = r8
			}
		}
	}
	r9 = "connect"
	ACCU = Scope[384][2]["on"](r9, func_unknown_387193)
	r9 = <undefined
	ACCU = Scope[384][2]["on"](r9, func_unknown_387688)
	if (!Scope[384][2]["options"]["manualConnect"])
	{
		r9 = "MqttClient :: setting up stream"
		ACCU = Scope[384][2][<invalid-map:676f6c](r9)
		ACCU = Scope[384][2]["connect"]()
	}
	return Scope[384][2]
}
function func_unknown_387688()
{
	r2 = "close :: connected set to `false`"
	ACCU = Scope[384][2][<invalid-map:676f6c](r2)
	Scope[384][2]["connected"] = false
	r2 = "close :: clearing connackTimer"
	ACCU = Scope[384][2][<invalid-map:676f6c](r2)
	ACCU = <undefined(Scope[384][2]["connackTimer"])
	ACCU = Scope[384][2]["_destroyKeepaliveManager"]()
	if (Scope[384][2]["topicAliasRecv"])
	{
		ACCU = Scope[384][2]["topicAliasRecv"][<invalid-map:61656c63]()
	}
	r2 = "close :: calling _setupReconnect"
	ACCU = Scope[384][2][<invalid-map:676f6c](r2)
	ACCU = Scope[384][2]["_setupReconnect"]()
	return undefined
}
function func_unknown_387193()
{
	r0 = Scope[384]
	Scope[385][2] = null
	Scope[385][3] = null
	Scope[385][2] = Scope[384][2]["queue"]
	Scope[385][3] = func_unknown_387220
	r3 = "connect :: sending queued packets"
	ACCU = Scope[384][2][<invalid-map:676f6c](r3)
	ACCU = Scope[385][3]()
	return undefined
}
function func_unknown_387220()
{
	r2 = Scope[385]
	Scope[386][2] = null
	Scope[386][2] = Scope[385][2][<invalid-map:66696873]()
	r5 = "deliver :: entry %o"
	ACCU = Scope[384][2][<invalid-map:676f6c](r5, Scope[386][2])
	r0 = null
	if (!Scope[386][2])
	{
		ACCU = Scope[384][2]["_resubscribe"]()
		return undefined
	}
	r5 = "deliver :: call _sendPacket for %o"
	ACCU = Scope[384][2][<invalid-map:676f6c](r5, Scope[386][2]["packet"])
	r1 = true
	if (Scope[386][2]["packet"]["messageId"])
	{
		if (!(Scope[386][2]["packet"]["messageId"] === 0))
		{
			if (!Scope[384][2]["messageIdProvider"][<invalid-map:69676572](Scope[386][2]["packet"]["messageId"]))
			{
				r1 = false
			}
		}
	}
	if (r1)
	{
		ACCU = Scope[384][2]["_sendPacket"](Scope[386][2]["packet"], func_unknown_387497)
	}
	else
	{
		r5 = "messageId: %d has already used. The message is skipped and removed."
		ACCU = Scope[384][2][<invalid-map:676f6c](r5, Scope[386][2]["packet"]["messageId"])
		ACCU = Scope[385][3]()
	}
	return undefined
}
function func_unknown_387497(a0)
{
	if (Scope[386][2]["cb"])
	{
		ACCU = Scope[386][2]["cb"](a0)
	}
	ACCU = Scope[385][3]()
	return undefined
}
function func_unknown_386218()
{
	r1 = ...
	r0 = ...
	r2 = r0[3]
	ACCU = r2(null, 0)
	return undefined
}
function func_unknown_384079()
{
	r1 = Scope[1]
	r0 = ...
	Scope[387][2] = null
	Scope[387][2] = r0
	r2 = Scope[387]
	Scope[388][2] = null
	Scope[388][2] = Scope[387][2][<invalid-map:66696873]()
	ACCU = Scope[1][597]["nextTick"](func_unknown_384122)
	ACCU = Scope[387]
	return undefined
}
function func_unknown_384122()
{
	r1 = undefined
	ACCU = Scope[388][2].call(r1, ...Scope[387][2])
	return undefined
}
function func_unknown_383834(a0)
{
	if (a0)
	ACCU = a0["__esModule"]
		&& (a0["__esModule"])
	{
		ACCU = a0
	}
	else
	{
		{"default": <uninitialized_value}["default"] = a0
		ACCU = {"default": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_383477()
{
	r0 = Scope[1]
	Scope[389][2] = func_unknown_383494
	return func_unknown_383661
}
function func_unknown_383661(a0)
{
	if (a0)
	{
		if (a0["__esModule"])
		{
			return a0
		}
	}
	r0 = {}
	if (!a0 == null)
	{
		r1 = Scope[389][2](a0)
		r2 = 0
		while (true)
		{
			if (!r2 < r1["length"]) break
			r3 = r1[r2]
			if (!!(r3 === "default")) continue
			r6 = r1[r2]
			r4 = r0
			r5 = a0
			ACCU = Scope[1][586](r4, r5, r6)
			r2++
			r2 = r2
		}
	}
	ACCU = Scope[1][587](r0, a0)
	return r0
}
function func_unknown_383494(a0)
{
	ACCU = Object[<invalid-map:4f746567]
	if (!Object[<invalid-map:4f746567])
	{
		ACCU = func_unknown_383543
	}
	Scope[389][2] = ACCU
	return Scope[389][2](a0)
}
function func_unknown_383543(a0)
{
	r0 = []
	if (!a0 == undefined)
	{
		r3 = Generator(ToObject(a0))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r2 = r3.next().value
			r1 = r3.next().value
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r2)) continue
			r9 = r0["length"]
			r0[r9] = r1
			ACCU = r1
			ACCU = GeneratorStep(r7)
		}
	}
	return r0
}
function func_unknown_383425(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_383351(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_383258(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_383041(a0, a1, a2, a3)
{
	r1 = Scope[1]
	Scope[390][3] = a1
	Scope[390][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[390][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[390][3], Scope[390][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[390][3], Scope[390][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[390][3], Scope[390][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[390][3]["__esModule"])
		}
		else
		{
			if (!r0["writable"])
			{
				ACCU = r0["configurable"]
			}
		}
	}
	if (ACCU)
	{
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_383202
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_383202()
{
	return Scope[390][3][Scope[390][2]]
}
function func_unknown_382605()
{
	r1 = Scope[1]
	Scope[391][2] = this
	if (Scope[391][2]["destroyed"])
	{
		return undefined
	}
	ACCU = Scope[391][2][<invalid-map:61656c63]()
	Scope[391][2]["counter"] = 0
	r0 = <invalid-map:6874614d["ceil"]((Scope[391][2]["_keepalive"] * 1.5))
	r3 = Date[<invalid-map:776f6e]()
	Scope[391][2]["_keepaliveTimeoutTimestamp"] = (r3 + r0)
	Scope[391][2]["_intervalEvery"] = <invalid-map:6874614d["ceil"]((Scope[391][2]["_keepalive"] / 2))
	Scope[391][2]["timerId"] = Scope[391][2]["timer"]["set"](func_unknown_382822, Scope[391][2]["_intervalEvery"])
	return undefined
}
function func_unknown_382822()
{
	if (!Scope[391][2]["destroyed"])
	{
		Scope[391][2]["counter"] = (Scope[391][2]["counter"] + 1)
		if (Scope[391][2]["counter"] === 2)
		{
			ACCU = Scope[391][2]["client"]["sendPing"]()
		}
		else
		{
			if (Scope[391][2]["counter"] > 2)
			{
				ACCU = Scope[391][2]["client"]["onKeepaliveTimeout"]()
			}
		}
	}
	return undefined
}
function func_unknown_382561()
{
	r0 = this[<invalid-map:61656c63]
	ACCU = r0()
	this["destroyed"] = true
	return undefined
}
function func_unknown_382311(a0)
{
	a0 = (a0 * 1000)
	if (<invalid-map:614e7369(a0))
		|| (a0 <= 0)
		|| (a0 > 2147483647.0)
	{
		r1 = "Keepalive value must be an integer between 0 and 2147483647. Provided value is"
		r1 = (r1 + String(a0))
		ACCU = Error
		throw new Error(r1)
	}
	this["_keepalive"] = a0
	r0 = this["reschedule"]
	ACCU = r0()
	r1 = this["client"]
	r0 = r1[<invalid-map:676f6c]
	r2 = "KeepaliveManager: set keepalive to"
	r2 = (r2 + String(a0))
	r2 = (r2 + "ms")
	ACCU = r0(r2)
	return undefined
}
function func_unknown_382231()
{
	if (this["timerId"])
	{
		r1 = this["timer"]
		r0 = r1[<invalid-map:61656c63]
		r2 = this["timerId"]
		ACCU = r0(r2)
		this["timerId"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_382200()
{
	return this["_keepalive"]
}
function func_unknown_382157()
{
	return this["_intervalEvery"]
}
function func_unknown_382098()
{
	return this["_keepaliveTimeoutTimestamp"]
}
function func_unknown_381753(a0, a1)
{
	r2 = "_keepalive"
	ACCU = Scope[1][7](this, r2)
	r2 = "timerId"
	ACCU = Scope[1][7](this, r2)
	r2 = "timer"
	ACCU = Scope[1][7](this, r2)
	r2 = "destroyed"
	r1 = this
	ACCU = Scope[1][7](r1, r2, false)
	r2 = "counter"
	ACCU = Scope[1][7](this, r2)
	r2 = "client"
	ACCU = Scope[1][7](this, r2)
	r2 = "_keepaliveTimeoutTimestamp"
	ACCU = Scope[1][7](this, r2)
	r2 = "_intervalEvery"
	ACCU = Scope[1][7](this, r2)
	this["client"] = a0
	r0 = this
	if (typeof(a1) == "object")
	r1 = "set"
		&& (r1 in a1)
	r1 = <invalid-map:61656c63
	ACCU = r1 in a1
		&& (r1 in a1)
	{
		ACCU = a1
	}
	else
	{
		ACCU = Scope[1][585]["default"](a1)
	}
	r0["timer"] = ACCU
	r0 = this["setKeepalive"]
	r2 = a0["options"]
	r2 = r2["keepalive"]
	ACCU = r0(r2)
	return undefined
}
function func_unknown_381625(a0)
{
	if (a0)
	ACCU = a0["__esModule"]
		&& (a0["__esModule"])
	{
		ACCU = a0
	}
	else
	{
		{"default": <uninitialized_value}["default"] = a0
		ACCU = {"default": <uninitialized_value}
	}
	return ACCU
}
function func_unknown_381424(a0)
{
	r0 = a0
	switch ()
	case a0 === "native":
	{
		return Scope[1][584]
	}
	case r0 === "worker":
	{
		return Scope[1][583]
	}
	case r0 === "auto":
	default:
	{}
	if (Scope[1][582]["default"])
		&& (!Scope[1][582]["isWebWorker"])
	ACCU = Scope[1][582]["isReactNativeBrowser"]
		&& (!Scope[1][582]["isReactNativeBrowser"])
	{
		ACCU = Scope[1][583]
	}
	else
	{
		ACCU = Scope[1][584]
	}
	return ACCU
}
function func_unknown_381400(a0)
{
	return <undefined(a0)
}
function func_unknown_381370(a0, a1)
{
	return <undefined(a0, a1)
}
function func_unknown_380921()
{
	r0 = Scope[1]
	Scope[392][2] = func_unknown_380938
	return func_unknown_381105
}
function func_unknown_381105(a0)
{
	if (a0)
	{
		if (a0["__esModule"])
		{
			return a0
		}
	}
	r0 = {}
	if (!a0 == null)
	{
		r1 = Scope[392][2](a0)
		r2 = 0
		while (true)
		{
			if (!r2 < r1["length"]) break
			r3 = r1[r2]
			if (!!(r3 === "default")) continue
			r6 = r1[r2]
			r4 = r0
			r5 = a0
			ACCU = Scope[1][580](r4, r5, r6)
			r2++
			r2 = r2
		}
	}
	ACCU = Scope[1][581](r0, a0)
	return r0
}
function func_unknown_380938(a0)
{
	ACCU = Object[<invalid-map:4f746567]
	if (!Object[<invalid-map:4f746567])
	{
		ACCU = func_unknown_380987
	}
	Scope[392][2] = ACCU
	return Scope[392][2](a0)
}
function func_unknown_380987(a0)
{
	r0 = []
	if (!a0 == undefined)
	{
		r3 = Generator(ToObject(a0))
		r7 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r3.next().value == undefined) continue
			r2 = r3.next().value
			r1 = r3.next().value
			if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](a0, r2)) continue
			r9 = r0["length"]
			r0[r9] = r1
			ACCU = r1
			ACCU = GeneratorStep(r7)
		}
	}
	return r0
}
function func_unknown_380869(a0, a1)
{
	a0["default"] = a1
	return undefined
}
function func_unknown_380795(a0, a1)
{
	r3 = "default"
	{"enumerable": <true, "value": <uninitialized_value}["value"] = a1
	r2 = a0
	ACCU = Object["defineProperty"](r2, r3, {"enumerable": <true, "value": <uninitialized_value})
	return undefined
}
function func_unknown_380702(a0, a1, a2, a3)
{
	if (a3 === undefined)
	{
		a3 = a2
		ACCU = a3
	}
	a0[a3] = a1[a2]
	return undefined
}
function func_unknown_380485(a0, a1, a2, a3)
{
	r1 = Scope[1]
	Scope[393][3] = a1
	Scope[393][2] = a2
	if (a3 === undefined)
	{
		a3 = Scope[393][2]
	}
	r0 = Object["getOwnPropertyDescriptor"](Scope[393][3], Scope[393][2])
	ACCU = !(Object["getOwnPropertyDescriptor"](Scope[393][3], Scope[393][2]))
	if (!!(Object["getOwnPropertyDescriptor"](Scope[393][3], Scope[393][2])))
	{
		r2 = "get"
		ACCU = r2 in r0
		if (r2 in r0)
		{
			ACCU = !(Scope[393][3]["__esModule"])
		}
		else
		{
			if (!r0["writable"])
			{
				ACCU = r0["configurable"]
			}
		}
	}
	if (ACCU)
	{
		{"enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_380646
		r0 = {"enumerable": <true, "get": <uninitialized_value}
		ACCU = {"enumerable": <true, "get": <uninitialized_value}
	}
	r4 = a0
	r5 = a3
	r6 = r0
	ACCU = Object["defineProperty"](r4, r5, r6)
	return undefined
}
function func_unknown_380646()
{
	return Scope[393][3][Scope[393][2]]
}
function func_unknown_380288()
{
	r0 = typeof(<undefined)
	ACCU = r0 < "u"
	if (r0 < "u")
	{
		ACCU = <undefined["product"] === "ReactNative"
	}
	return ACCU
}
function func_unknown_380117()
{
	ACCU = typeof(<undefined) == "object"
	if (typeof(<undefined) == "object")
	{
		ACCU = <undefined == null
		if (<undefined == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = <undefined["constructor"]
		}
		r0 = ACCU
		ACCU = ACCU == null
		if (ACCU == null)
		{
			ACCU = undefined
		}
		else
		{
			ACCU = r0["name"]
		}
		r1 = ACCU
		ACCU = !(ACCU == null)
		if (!(ACCU == null))
		{
			r2 = r1[<invalid-map:6c636e69]
			r4 = "WorkerGlobalScope"
			ACCU = r2(r4)
		}
		if (ACCU)
		{
			ACCU = typeof(Deno) == "undefined"
		}
	}
	//ToBoolean
	return ACCU
}
