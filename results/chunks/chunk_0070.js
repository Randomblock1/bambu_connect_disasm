function func_unknown_400423(a0, a1, a2)
{
	r2 = Scope[7]
	Scope[359][2] = this
	Scope[359][5] = a0
	Scope[359][4] = a1
	Scope[359][3] = a2
	r5 = "storeAndSend :: store packet with cmd %s to outgoingStore"
	ACCU = Scope[359][2][<invalid-map:676f6c](r5, Scope[359][5]["cmd"])
	r0 = Scope[359][5]
	r1 = undefined
	if (Scope[359][5]["cmd"] === "publish")
	{
		r0 = Scope[1][590]["default"](Scope[359][5])
		r1 = Scope[359][2]["_removeTopicAliasAndRecoverTopicName"](r0)
		if (Scope[359][2]["_removeTopicAliasAndRecoverTopicName"](r0))
		{
			ACCU = Scope[359][4]
			if (Scope[359][4])
			{
				ACCU = Scope[359][4](r1)
			}
			return ACCU
		}
	}
	ACCU = Scope[359][2]["outgoingStore"]["put"](r0, func_unknown_400650)
	return undefined
}
function func_unknown_400650(a0)
{
	if (a0)
	{
		ACCU = Scope[359][4]
		if (Scope[359][4])
		{
			ACCU = Scope[359][4](a0)
		}
		return ACCU
	}
	ACCU = Scope[359][3]()
	ACCU = Scope[359][2]["_writePacket"](Scope[359][5], Scope[359][4])
	return undefined
}
function func_unknown_399379(a0, a1, a2)
{
	r4 = Scope[7]
	Scope[360][2] = this
	r0 = a0
	r1 = a1
	ACCU = a2
	if (a2 == undefined)
	{
		ACCU = {}
	}
	else
	{
		ACCU = a2
	}
	r2 = ACCU
	if (r1)
	{
		r7 = "_cleanUp :: done callback provided for on stream close"
		ACCU = Scope[360][2][<invalid-map:676f6c](r7)
		r7 = <undefined
		ACCU = Scope[360][2]["stream"]["on"](r7, r1)
	}
	r7 = "_cleanUp :: forced? %s"
	ACCU = Scope[360][2][<invalid-map:676f6c](r7, r0)
	if (r0)
	{
		if (Scope[360][2]["options"]["reconnectPeriod"] === 0)
		{
			if (Scope[360][2]["options"]["clean"])
			{
				ACCU = Scope[360][2]["_flush"]()
			}
		}
		r7 = "_cleanUp :: (%s) :: destroying stream"
		ACCU = Scope[360][2][<invalid-map:676f6c](r7, Scope[360][2]["options"]["clientId"])
		ACCU = Scope[360][2]["stream"]["destroy"]()
	}
	else
	{
		r7 = r2
		ACCU = _CopyDataProperties({"cmd": "disconnect"}, r7)
		r7 = "_cleanUp :: (%s) :: call _sendPacket with disconnect packet"
		ACCU = Scope[360][2][<invalid-map:676f6c](r7, Scope[360][2]["options"]["clientId"])
		ACCU = Scope[360][2]["_sendPacket"]({"cmd": "disconnect"}, func_unknown_399842)
	}
	if (!(Scope[360][2]["disconnecting"]))
	{
		if (!(Scope[360][2]["reconnecting"]))
		{
			r7 = "_cleanUp :: client not disconnecting/reconnecting. Clearing and resetting reconnect."
			ACCU = Scope[360][2][<invalid-map:676f6c](r7)
			ACCU = Scope[360][2]["_clearReconnect"]()
			ACCU = Scope[360][2]["_setupReconnect"]()
		}
	}
	ACCU = Scope[360][2]["_destroyKeepaliveManager"]()
	if (r1)
	{
		if (!(Scope[360][2]["connected"]))
		{
			r7 = "_cleanUp :: (%s) :: removing stream `done` callback `close` listener"
			ACCU = Scope[360][2][<invalid-map:676f6c](r7, Scope[360][2]["options"]["clientId"])
			r7 = <undefined
			ACCU = Scope[360][2]["stream"]["removeListener"](r7, r1)
			ACCU = r1()
		}
	}
	return undefined
}
function func_unknown_399842()
{
	r2 = "_cleanUp :: (%s) :: destroying stream"
	ACCU = Scope[360][2][<invalid-map:676f6c](r2, Scope[360][2]["options"]["clientId"])
	ACCU = Scope[1][600](func_unknown_399922)
	return undefined
}
function func_unknown_399922()
{
	ACCU = Scope[360][2]["stream"]["end"](func_unknown_399943)
	return undefined
}
function func_unknown_399943()
{
	r2 = "_cleanUp :: (%s) :: stream destroyed"
	ACCU = Scope[360][2][<invalid-map:676f6c](r2, Scope[360][2]["options"]["clientId"])
	return undefined
}
function func_unknown_399230()
{
	r0 = this[<invalid-map:676f6c]
	r2 = "_clearReconnect : clearing reconnect timer"
	ACCU = r0(r2)
	if (this["reconnectTimer"])
	{
		r1 = this["reconnectTimer"]
		ACCU = <undefined(r1)
		this["reconnectTimer"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_398683()
{
	r0 = Scope[7]
	Scope[361][2] = this
	if (!Scope[361][2]["disconnecting"])
		&& (!Scope[361][2]["reconnectTimer"])
		&& (Scope[361][2]["options"]["reconnectPeriod"] > 0)
	{
		if (!Scope[361][2]["reconnecting"])
		{
			r3 = "_setupReconnect :: emit `offline` state"
			ACCU = Scope[361][2][<invalid-map:676f6c](r3)
			r3 = "offline"
			ACCU = Scope[361][2]["emit"](r3)
			r3 = "_setupReconnect :: set `reconnecting` to `true`"
			ACCU = Scope[361][2][<invalid-map:676f6c](r3)
			Scope[361][2]["reconnecting"] = true
			ACCU = true
		}
		r3 = "_setupReconnect :: setting reconnectTimer for %d ms"
		ACCU = Scope[361][2][<invalid-map:676f6c](r3, Scope[361][2]["options"]["reconnectPeriod"])
		r2 = <undefined(func_unknown_399061, Scope[361][2]["options"]["reconnectPeriod"])
		Scope[361][2]["reconnectTimer"] = <undefined(func_unknown_399061, Scope[361][2]["options"]["reconnectPeriod"])
		ACCU = r2
	}
	else
	{
		r3 = "_setupReconnect :: doing nothing..."
		ACCU = Scope[361][2][<invalid-map:676f6c](r3)
	}
	return undefined
}
function func_unknown_399061()
{
	r2 = "reconnectTimer :: reconnect triggered!"
	ACCU = Scope[361][2][<invalid-map:676f6c](r2)
	ACCU = Scope[361][2]["_reconnect"]()
	return undefined
}
function func_unknown_398425()
{
	r0 = Scope[7]
	Scope[362][2] = this
	r3 = "_reconnect: emitting reconnect to client"
	ACCU = Scope[362][2][<invalid-map:676f6c](r3)
	r3 = "reconnect"
	ACCU = Scope[362][2]["emit"](r3)
	if (Scope[362][2]["connected"])
	{
		ACCU = Scope[362][2]["end"](func_unknown_398529)
		r3 = "client already connected. disconnecting first."
		ACCU = Scope[362][2][<invalid-map:676f6c](r3)
	}
	else
	{
		r3 = "_reconnect: calling connect"
		ACCU = Scope[362][2][<invalid-map:676f6c](r3)
		ACCU = Scope[362][2]["connect"]()
	}
	return undefined
}
function func_unknown_398529()
{
	ACCU = Scope[362][2]["connect"]()
	return undefined
}
function func_unknown_398256(a0)
{
	if (this["disconnecting"])
	{
		if (a0)
			&& (!a0 === this["noop"])
		{
			r2 = "client disconnecting"
			ACCU = Error
			r1 = new Error(r2)
			ACCU = a0(r1)
		}
		else
		{
			r0 = this["emit"]
			r2 = "error"
			r4 = "client disconnecting"
			ACCU = Error
			r3 = new Error(r4)
			ACCU = r0(r2, r3)
		}
	}
	return this["disconnecting"]
}
function func_unknown_397861(a0)
{
	r0 = undefined
	if (a0["properties"])
	{
		r2 = a0["properties"]
		r0 = r2["topicAlias"]
	}
	r3 = a0["topic"]
	r2 = r3["toString"]
	r1 = r2()
	r2 = this[<invalid-map:676f6c]
	r4 = "_removeTopicAliasAndRecoverTopicName :: alias %d, topic %o"
	r3 = this
	r5 = r0
	r6 = r1
	ACCU = r2(r4, r5, r6)
	r2 = r1["length"]
	if (r2 === 0)
	{
		if (typeof(r0) == "undefined")
		{
			r3 = "Unregistered Topic Alias"
			ACCU = Error
			return new Error(r3)
		}
		r3 = this["topicAliasSend"]
		r2 = r3["getTopicByAlias"]
		r1 = r2(r0)
		if (typeof(r2(r0)) == "undefined")
		{
			r3 = "Unregistered Topic Alias"
			ACCU = Error
			return new Error(r3)
		}
		a0["topic"] = r1
	}
	if (r0)
	{
		r2 = a0["properties"]
		delete r2["topicAlias"]
	}
	return undefined
}
function func_unknown_397593()
{
	r0 = Scope[7]
	Scope[363][2] = this
	if (Scope[363][2]["outgoing"])
	{
		r3 = "_flush: queue exists? %b"
		//ToBoolean
		ACCU = Scope[363][2][<invalid-map:676f6c](r3, Scope[363][2]["outgoing"])
		r2 = Object["keys"](Scope[363][2]["outgoing"])
		r1 = r2[<invalid-map:45726f66]
		ACCU = r1(func_unknown_397700)
	}
	return undefined
}
function func_unknown_397700(a0)
{
	if (typeof(Scope[363][2]["outgoing"][a0]["cb"]) == "function")
	{
		r3 = "Connection closed"
		ACCU = Error
		r2 = new Error(r3)
		ACCU = Scope[363][2]["outgoing"][a0]["cb"](r2)
		delete Scope[363][2]["outgoing"][a0]
	}
	return undefined
}
function func_unknown_397263()
{
	r0 = Scope[7]
	Scope[364][2] = this
	if (Scope[364][2]["outgoing"])
	{
		r3 = "_flushVolatile :: deleting volatile messages from the queue and setting their callbacks as error function"
		ACCU = Scope[364][2][<invalid-map:676f6c](r3)
		r2 = Object["keys"](Scope[364][2]["outgoing"])
		r1 = r2[<invalid-map:45726f66]
		ACCU = r1(func_unknown_397435)
	}
	return undefined
}
function func_unknown_397435(a0)
{
	if (Scope[364][2]["outgoing"][a0]["volatile"])
	{
		if (typeof(Scope[364][2]["outgoing"][a0]["cb"]) == "function")
		{
			r3 = "Connection closed"
			ACCU = Error
			r2 = new Error(r3)
			ACCU = Scope[364][2]["outgoing"][a0]["cb"](r2)
			delete Scope[364][2]["outgoing"][a0]
		}
	}
	return undefined
}
function func_unknown_396751(a0)
{
	r1 = Scope[7]
	Scope[365][2] = this
	Scope[365][3] = a0
	r4 = "client reconnect"
	ACCU = Scope[365][2][<invalid-map:676f6c](r4)
	if (Scope[365][2]["disconnecting"])
		&& (!Scope[365][2]["disconnected"])
	{
		Scope[365][2]["_deferredReconnect"] = func_unknown_396792
		ACCU = func_unknown_396792
	}
	else
	{
		ACCU = func_unknown_396792()
	}
	return Scope[365][2]
}
function func_unknown_396792()
{
	if (Scope[365][3])
	{
		Scope[365][2]["options"]["incomingStore"] = Scope[365][3]["incomingStore"]
		Scope[365][2]["options"]["outgoingStore"] = Scope[365][3]["outgoingStore"]
		ACCU = Scope[365][3]["outgoingStore"]
	}
	else
	{
		Scope[365][2]["options"]["incomingStore"] = null
		Scope[365][2]["options"]["outgoingStore"] = null
		ACCU = null
	}
	ACCU = Scope[365][2]["options"]["incomingStore"]
	if (!Scope[365][2]["options"]["incomingStore"])
	{
		ACCU = new Scope[1][593]["default"](Scope[365][2])
	}
	Scope[365][2]["incomingStore"] = ACCU
	ACCU = Scope[365][2]["options"]["outgoingStore"]
	if (!Scope[365][2]["options"]["outgoingStore"])
	{
		ACCU = new Scope[1][593]["default"](Scope[365][2])
	}
	Scope[365][2]["outgoingStore"] = ACCU
	Scope[365][2]["disconnecting"] = false
	Scope[365][2]["disconnected"] = false
	Scope[365][2]["_deferredReconnect"] = null
	ACCU = Scope[365][2]["_reconnect"]()
	return undefined
}
function func_unknown_396599(a0)
{
	r0 = this["outgoing"]
	if (r0[a0])
	{
		r0 = Scope[7]
		Scope[366][2] = null
		r1 = this["outgoing"]
		r1 = r1[a0]
		Scope[366][2] = r1["cb"]
		r1 = this["_removeOutgoingAndStoreMessage"]
		ACCU = r1(a0, func_unknown_396691)
		ACCU = Scope[7]
	}
	return this
}
function func_unknown_396691()
{
	r2 = "Message removed"
	ACCU = Error
	r1 = new Error(r2)
	ACCU = Scope[366][2](r1)
	return undefined
}
function func_unknown_396513(a0, a1)
{
	r0 = Scope[7]
	Scope[367][2] = this
	Scope[367][4] = a0
	Scope[367][3] = a1
	ACCU = Promise
	return new Promise(func_unknown_396538)
}
function func_unknown_396538(a0, a1)
{
	r0 = Scope[367]
	Scope[368][3] = a0
	Scope[368][2] = a1
	ACCU = Scope[367][2]["end"](Scope[367][4], Scope[367][3], func_unknown_396559)
	return undefined
}
function func_unknown_396559(a0)
{
	if (a0)
	{
		ACCU = Scope[368][2](a0)
	}
	else
	{
		ACCU = Scope[368][3]()
	}
	return undefined
}
function func_unknown_395267(a0, a1, a2)
{
	r1 = Scope[7]
	Scope[369][2] = this
	Scope[369][5] = a0
	Scope[369][4] = a1
	Scope[369][3] = a2
	Scope[369][6] = null
	r4 = "end :: (%s)"
	ACCU = Scope[369][2][<invalid-map:676f6c](r4, Scope[369][2]["options"]["clientId"])
	ACCU = Scope[369][5] == null
	if (!Scope[369][5] == null)
	{
		ACCU = !(typeof(Scope[369][5]) == "boolean")
	}
	if (ACCU)
	{
		ACCU = Scope[369][3]
		if (!Scope[369][3])
		{
			ACCU = Scope[369][4]
		}
		Scope[369][3] = ACCU
		Scope[369][4] = Scope[369][5]
		Scope[369][5] = false
	}
	if (!(typeof(Scope[369][4]) == "object"))
	{
		ACCU = Scope[369][3]
		if (!Scope[369][3])
		{
			ACCU = Scope[369][4]
		}
		Scope[369][3] = ACCU
		Scope[369][4] = null
	}
	r4 = "end :: cb? %s"
	//ToBoolean
	ACCU = Scope[369][2][<invalid-map:676f6c](r4, Scope[369][3])
	ACCU = !(Scope[369][3])
	if (!!(Scope[369][3]))
	{
		ACCU = !(typeof(Scope[369][3]) == "function")
	}
	if (ACCU)
	{
		Scope[369][3] = Scope[369][2]["noop"]
	}
	Scope[369][6] = func_unknown_395487
	ACCU = Scope[369][2]["disconnecting"]
	if (Scope[369][2]["disconnecting"])
	{
		ACCU = Scope[369][3]()
		ACCU = Scope[369][2]
	}
	else
	{
		ACCU = Scope[369][2]["_clearReconnect"]()
		Scope[369][2]["disconnecting"] = true
		if (!Scope[369][5])
		r2 = Object["keys"](Scope[369][2]["outgoing"])
		r2 = r2["length"]
			&& (r2 > 0)
		{
			r4 = "end :: (%s) :: calling finish in 10ms once outgoing is empty"
			ACCU = Scope[369][2][<invalid-map:676f6c](r4, Scope[369][2]["options"]["clientId"])
			r4 = "outgoingEmpty"
			r5 = <undefined["bind"](null, func_unknown_395932, 10)
			ACCU = Scope[369][2]["once"](r4, r5)
		}
		else
		{
			r4 = "end :: (%s) :: immediately calling finish"
			ACCU = Scope[369][2][<invalid-map:676f6c](r4, Scope[369][2]["options"]["clientId"])
			ACCU = func_unknown_395932()
		}
		ACCU = Scope[369][2]
	}
	return ACCU
}
function func_unknown_395932()
{
	r2 = "end :: (%s) :: finish :: calling _cleanUp with force %s"
	ACCU = Scope[369][2][<invalid-map:676f6c](r2, Scope[369][2]["options"]["clientId"], Scope[369][5])
	ACCU = Scope[369][2]["_cleanUp"](Scope[369][5], func_unknown_396045, Scope[369][4])
	return undefined
}
function func_unknown_396045()
{
	r2 = "end :: finish :: calling process.nextTick on closeStores"
	ACCU = Scope[369][2][<invalid-map:676f6c](r2)
	ACCU = Scope[1][597]["nextTick"](Scope[369][6])
	return undefined
}
function func_unknown_395487()
{
	r2 = "end :: closeStores: closing incoming and outgoing stores"
	ACCU = Scope[369][2][<invalid-map:676f6c](r2)
	Scope[369][2]["disconnected"] = true
	ACCU = Scope[369][2]["incomingStore"][<undefined](func_unknown_395607)
	if (Scope[369][2]["_deferredReconnect"])
	{
		ACCU = Scope[369][2]["_deferredReconnect"]()
	}
	else
	{
		ACCU = Scope[369][2]["options"]["reconnectPeriod"] === 0
		if (!Scope[369][2]["options"]["reconnectPeriod"] === 0)
		{
			ACCU = Scope[369][2]["options"]["manualConnect"]
		}
		if (ACCU)
		{
			Scope[369][2]["disconnecting"] = false
			ACCU = false
		}
	}
	return undefined
}
function func_unknown_395607(a0)
{
	r0 = Scope[369]
	Scope[370][2] = a0
	ACCU = Scope[369][2]["outgoingStore"][<undefined](func_unknown_395636)
	return undefined
}
function func_unknown_395636(a0)
{
	r3 = "end :: closeStores: emitting end"
	ACCU = Scope[369][2][<invalid-map:676f6c](r3)
	r3 = "end"
	ACCU = Scope[369][2]["emit"](r3)
	if (Scope[369][3])
	{
		ACCU = Scope[370][2]
		if (!Scope[370][2])
		{
			ACCU = a0
		}
		r0 = ACCU
		r3 = "end :: closeStores: invoking callback with args"
		ACCU = Scope[369][2][<invalid-map:676f6c](r3)
		ACCU = Scope[369][3](r0)
	}
	return undefined
}
function func_unknown_395186(a0, a1)
{
	r0 = Scope[7]
	Scope[371][2] = this
	Scope[371][4] = a0
	Scope[371][3] = a1
	ACCU = Promise
	return new Promise(func_unknown_395211)
}
function func_unknown_395211(a0, a1)
{
	r0 = Scope[371]
	Scope[372][3] = a0
	Scope[372][2] = a1
	ACCU = Scope[371][2]["unsubscribe"](Scope[371][4], Scope[371][3], func_unknown_395240)
	return undefined
}
function func_unknown_395240(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[372][2](a0)
	}
	else
	{
		ACCU = Scope[372][3](a1)
	}
	return undefined
}
function func_unknown_394322(a0, a1, a2)
{
	r2 = Scope[7]
	Scope[373][2] = this
	Scope[373][5] = a0
	Scope[373][4] = a1
	Scope[373][3] = a2
	if (typeof(Scope[373][5]) == "string")
	{
		[0][0] = Scope[373][5]
		Scope[373][5] = [0]
	}
	if (typeof(Scope[373][4]) == "function")
	{
		Scope[373][3] = Scope[373][4]
	}
	ACCU = Scope[373][3]
	if (!Scope[373][3])
	{
		ACCU = Scope[373][2]["noop"]
	}
	Scope[373][3] = ACCU
	r0 = Scope[1][592]["validateTopics"](Scope[373][5])
	if (!Scope[1][592]["validateTopics"](Scope[373][5]) == null)
	{
		r6 = "Invalid topic"
		r6 = (r6 + String(r0))
		ACCU = Error
		r5 = new Error(r6)
		ACCU = Scope[1][600](Scope[373][3], r5)
		return Scope[373][2]
	}
	if (Scope[373][2]["_checkDisconnecting"](Scope[373][3]))
	{
		return Scope[373][2]
	}
	ACCU = Scope[373][2]["_storeProcessing"]
	if (!Scope[373][2]["_storeProcessing"])
	{
		ACCU = Scope[373][2]["_storeProcessingQueue"]["length"] > 0
		if (!Scope[373][2]["_storeProcessingQueue"]["length"] > 0)
		{
			ACCU = !(func_unknown_394543())
		}
	}
	if (ACCU)
	{
		{"invoke": <uninitialized_value, "callback": <uninitialized_value}["invoke"] = func_unknown_394543
		{"invoke": <uninitialized_value, "callback": <uninitialized_value}["callback"] = Scope[373][3]
		ACCU = Scope[373][2]["_storeProcessingQueue"][<invalid-map:68737570]({"invoke": <uninitialized_value, "callback": <uninitialized_value})
	}
	return Scope[373][2]
}
function func_unknown_394543()
{
	r0 = Scope[373][2]["_nextId"]()
	if (Scope[373][2]["_nextId"]() == null)
	{
		r4 = "No messageId left"
		ACCU = Scope[373][2][<invalid-map:676f6c](r4)
		return false
	}
	{"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []}["messageId"] = r0
	if (typeof(Scope[373][5]) == "string")
	{
		[0][0] = Scope[373][5]
		{"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []}["unsubscriptions"] = [0]
		ACCU = [0]
	}
	else
	{
		if (Array[<invalid-map:72417369](Scope[373][5]))
		{
			{"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []}["unsubscriptions"] = Scope[373][5]
			ACCU = Scope[373][5]
		}
	}
	if (Scope[373][2]["options"]["resubscribe"])
	{
		ACCU = {"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []}["unsubscriptions"][<invalid-map:45726f66](func_unknown_394822)
	}
	if (typeof(Scope[373][4]) == "object")
	{
		if (Scope[373][4]["properties"])
		{
			{"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []}["properties"] = Scope[373][4]["properties"]
			ACCU = Scope[373][4]["properties"]
		}
	}
	{"volatile": <true, "cb": <uninitialized_value}["cb"] = Scope[373][3]
	Scope[373][2]["outgoing"][{"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []}["messageId"]] = {"volatile": <true, "cb": <uninitialized_value}
	r4 = "unsubscribe: call _sendPacket"
	ACCU = Scope[373][2][<invalid-map:676f6c](r4)
	ACCU = Scope[373][2]["_sendPacket"]({"cmd": "unsubscribe", "messageId": <uninitialized_value, "unsubscriptions": []})
	return true
}
function func_unknown_394822(a0)
{
	delete Scope[373][2]["_resubscribeTopics"][a0]
	return undefined
}
function func_unknown_394235(a0, a1)
{
	r0 = Scope[7]
	Scope[374][2] = this
	Scope[374][4] = a0
	Scope[374][3] = a1
	ACCU = Promise
	return new Promise(func_unknown_394260)
}
function func_unknown_394260(a0, a1)
{
	r0 = Scope[374]
	Scope[375][3] = a0
	Scope[375][2] = a1
	ACCU = Scope[374][2]["subscribe"](Scope[374][4], Scope[374][3], func_unknown_394287)
	return undefined
}
function func_unknown_394287(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[375][2](a0)
	}
	else
	{
		ACCU = Scope[375][3](a1)
	}
	return undefined
}
function func_unknown_392119(a0, a1, a2)
{
	r4 = Scope[7]
	Scope[376][2] = this
	Scope[376][5] = a0
	Scope[376][4] = a1
	Scope[376][3] = a2
	Scope[376][6] = null
	Scope[376][7] = null
	Scope[376][8] = null
	Scope[376][9] = null
	Scope[376][10] = null
	Scope[376][11] = null
	Scope[376][6] = Scope[376][2]["options"]["protocolVersion"]
	if (typeof(Scope[376][4]) == "function")
	{
		Scope[376][3] = Scope[376][4]
	}
	ACCU = Scope[376][3]
	if (!Scope[376][3])
	{
		ACCU = Scope[376][2]["noop"]
	}
	Scope[376][3] = ACCU
	Scope[376][7] = false
	r0 = []
	if (typeof(Scope[376][5]) == "string")
	{
		[0][0] = Scope[376][5]
		Scope[376][5] = [0]
		r0 = Scope[376][5]
	}
	else
	{
		if (Array[<invalid-map:72417369](Scope[376][5]))
		{
			r0 = Scope[376][5]
		}
		else
		{
			if (typeof(Scope[376][5]) == "object")
			{
				Scope[376][7] = Scope[376][5]["resubscribe"]
				delete Scope[376][5]["resubscribe"]
				r0 = Object["keys"](Scope[376][5])
			}
		}
	}
	r1 = Scope[1][592]["validateTopics"](r0)
	if (!Scope[1][592]["validateTopics"](r0) == null)
	{
		r8 = "Invalid topic"
		r8 = (r8 + String(r1))
		ACCU = Error
		r7 = new Error(r8)
		ACCU = Scope[1][600](Scope[376][3], r7)
		return Scope[376][2]
	}
	if (Scope[376][2]["_checkDisconnecting"](Scope[376][3]))
	{
		r7 = "subscribe: discconecting true"
		ACCU = Scope[376][2][<invalid-map:676f6c](r7)
		return Scope[376][2]
	}
	if (Scope[376][6] === 5)
	{
		{"qos": 0}["nl"] = false
		{"qos": 0}["rap"] = false
		{"qos": 0}["rh"] = 0
		ACCU = 0
	}
	r5 = { ...{"qos": 0} }
	r6 = r5
	ACCU = _CopyDataProperties(r6, Scope[376][4])
	Scope[376][4] = r6
	Scope[376][8] = Scope[376][4]["properties"]
	Scope[376][9] = []
	Scope[376][10] = func_unknown_392617
	if (Array[<invalid-map:72417369](Scope[376][5]))
	{
		ACCU = Scope[376][5][<invalid-map:45726f66](func_unknown_392950)
	}
	else
	{
		r6 = Object["keys"](Scope[376][5])
		r5 = r6[<invalid-map:45726f66]
		ACCU = r5(func_unknown_393024)
	}
	if (!Scope[376][9]["length"])
	{
		r7 = []
		ACCU = Scope[376][3](null, r7)
		return Scope[376][2]
	}
	Scope[376][11] = func_unknown_393131
	ACCU = Scope[376][2]["_storeProcessing"]
	if (!Scope[376][2]["_storeProcessing"])
	{
		ACCU = Scope[376][2]["_storeProcessingQueue"]["length"] > 0
		if (!Scope[376][2]["_storeProcessingQueue"]["length"] > 0)
		{
			ACCU = !(func_unknown_393807())
		}
	}
	if (ACCU)
	{
		{"invoke": <uninitialized_value, "callback": <uninitialized_value}["invoke"] = func_unknown_393807
		{"invoke": <uninitialized_value, "callback": <uninitialized_value}["callback"] = Scope[376][3]
		ACCU = Scope[376][2]["_storeProcessingQueue"][<invalid-map:68737570]({"invoke": <uninitialized_value, "callback": <uninitialized_value})
	}
	return Scope[376][2]
}
function func_unknown_393807()
{
	ACCU = Scope[376][2]["options"]["subscribeBatchSize"]
	if (!Scope[376][2]["options"]["subscribeBatchSize"] == undefined)
	{
		ACCU = Scope[376][9]["length"]
	}
	r0 = ACCU
	r1 = []
	r2 = 0
	while (true)
	{
		if (!r2 < Scope[376][9]["length"]) break
		r8 = (r2 + r0)
		r3 = Scope[376][9][<invalid-map:63696c73](r2, r8)
		r4 = Scope[376][2]["_nextId"]()
		if (Scope[376][2]["_nextId"]() == null)
		{
			r7 = "No messageId left"
			ACCU = Scope[376][2][<invalid-map:676f6c](r7)
			return false
		}
		r5 = r1[<invalid-map:68737570]
		r7 = Scope[376][11](r3, r4)
		ACCU = r5(r7)
		r5 = r2
		r2 = (r2 + r0)
	}
	r7 = Promise[<invalid-map:6c6c61](r1)
	r6 = r7["then"]
	r6 = r6(func_unknown_394030)
	r5 = r6[<invalid-map:63746163]
	ACCU = r5(func_unknown_394061)
	return true
}
function func_unknown_394061(a0)
{
	r3 = a0["packet"]
	r1 = a0
	ACCU = Scope[376][3](r1, Scope[376][9], r3)
	return undefined
}
function func_unknown_394030(a0)
{
	r3 = a0[heap object (INTERNALIZED_TWO_BYTE_STRING_TYPE)]
	r3 = r3(-1)
	ACCU = Scope[376][3](null, Scope[376][9], r3)
	return undefined
}
function func_unknown_393131(a0, a1)
{
	r1 = Scope[376]
	Scope[377][2] = a0
	Scope[377][3] = null
	{"cmd": "subscribe", "subscriptions": <uninitialized_value, "messageId": <uninitialized_value}["subscriptions"] = Scope[377][2]
	{"cmd": "subscribe", "subscriptions": <uninitialized_value, "messageId": <uninitialized_value}["messageId"] = a1
	Scope[377][3] = {"cmd": "subscribe", "subscriptions": <uninitialized_value, "messageId": <uninitialized_value}
	if (Scope[376][8])
	{
		Scope[377][3]["properties"] = Scope[376][8]
		ACCU = Scope[376][8]
	}
	if (Scope[376][2]["options"]["resubscribe"])
	{
		r2 = Scope[377]
		Scope[378][2] = null
		r5 = "subscribe :: resubscribe true"
		ACCU = Scope[376][2][<invalid-map:676f6c](r5)
		Scope[378][2] = []
		ACCU = Scope[377][2][<invalid-map:45726f66](func_unknown_393305)
		Scope[376][2]["messageIdToTopic"][Scope[377][3]["messageId"]] = Scope[378][2]
		ACCU = Scope[377]
	}
	ACCU = Promise
	r0 = new Promise(func_unknown_393553)
	r4 = "subscribe :: call _sendPacket"
	ACCU = Scope[376][2][<invalid-map:676f6c](r4)
	ACCU = Scope[376][2]["_sendPacket"](Scope[377][3])
	return r0
}
function func_unknown_393553(a0, a1)
{
	r0 = Scope[377]
	Scope[379][3] = a0
	Scope[379][2] = a1
	{"volatile": <true, "cb": <uninitialized_value}["cb"] = func_unknown_393603
	Scope[376][2]["outgoing"][Scope[377][3]["messageId"]] = {"volatile": <true, "cb": <uninitialized_value}
	return undefined
}
function func_unknown_393603(a0, a1)
{
	if (!a0)
	{
		r0 = a1["granted"]
		r1 = 0
		while (true)
		{
			if (!r1 < r0["length"]) break
			Scope[377][2][r1]["qos"] = r0[r1]
			r1 = (r1 + 1)
		}
	}
	if (a0)
	{
		r4 = a0["message"]
		ACCU = Scope[1][597]["ErrorWithSubackPacket"]
		r5 = a1
		r3 = new Scope[1][597]["ErrorWithSubackPacket"](r4, r5)
		ACCU = Scope[379][2](r3)
	}
	else
	{
		ACCU = Scope[379][3](a1)
	}
	return undefined
}
function func_unknown_393305(a0)
{
	if (Scope[376][2]["options"]["reconnectPeriod"] > 0)
	{
		{"qos": <uninitialized_value}["qos"] = a0["qos"]
		if (Scope[376][6] === 5)
		{
			ACCU = a0["nl"]
			if (!a0["nl"])
			{
				ACCU = false
			}
			{"qos": <uninitialized_value}["nl"] = ACCU
			ACCU = a0["rap"]
			if (!a0["rap"])
			{
				ACCU = false
			}
			{"qos": <uninitialized_value}["rap"] = ACCU
			ACCU = a0["rh"]
			if (!a0["rh"])
			{
				ACCU = 0
			}
			{"qos": <uninitialized_value}["rh"] = ACCU
			r2 = a0["properties"]
			{"qos": <uninitialized_value}["properties"] = a0["properties"]
			ACCU = r2
		}
		r2 = a0["topic"]
		Scope[376][2]["_resubscribeTopics"][r2] = {"qos": <uninitialized_value}
		r3 = a0["topic"]
		ACCU = Scope[378][2][<invalid-map:68737570](r3)
	}
	return undefined
}
function func_unknown_393024(a0)
{
	r2 = "subscribe: object topic %s, %o"
	r3 = a0
	ACCU = Scope[376][2][<invalid-map:676f6c](r2, r3, Scope[376][5][a0])
	ACCU = Scope[376][10](a0, Scope[376][5][a0])
	return undefined
}
function func_unknown_392950(a0)
{
	r2 = "subscribe: array topic %s"
	ACCU = Scope[376][2][<invalid-map:676f6c](r2, a0)
	ACCU = Scope[376][10](a0)
	return undefined
}
function func_unknown_392617(a0, a1)
{
	ACCU = a1
	if (!a1)
	{
		ACCU = Scope[376][4]
	}
	a1 = ACCU
	if (!Object["prototype"][<invalid-map:4f736168][<invalid-map:6c6c6163](Scope[376][2]["_resubscribeTopics"], a0))
		|| (Scope[376][2]["_resubscribeTopics"][a0]["qos"] < a1["qos"])
		|| (Scope[376][7])
	{
		{"topic": <uninitialized_value, "qos": <uninitialized_value}["topic"] = a0
		{"topic": <uninitialized_value, "qos": <uninitialized_value}["qos"] = a1["qos"]
		if (Scope[376][6] === 5)
		{
			{"topic": <uninitialized_value, "qos": <uninitialized_value}["nl"] = a1["nl"]
			{"topic": <uninitialized_value, "qos": <uninitialized_value}["rap"] = a1["rap"]
			{"topic": <uninitialized_value, "qos": <uninitialized_value}["rh"] = a1["rh"]
			{"topic": <uninitialized_value, "qos": <uninitialized_value}["properties"] = Scope[376][8]
			ACCU = Scope[376][8]
		}
		r3 = "subscribe: pushing topic `%s` and qos `%s` to subs list"
		ACCU = Scope[376][2][<invalid-map:676f6c](r3, {"topic": <uninitialized_value, "qos": <uninitialized_value}["topic"], {"topic": <uninitialized_value, "qos": <uninitialized_value}["qos"])
		ACCU = Scope[376][9][<invalid-map:68737570]({"topic": <uninitialized_value, "qos": <uninitialized_value})
	}
	return undefined
}
function func_unknown_392032(a0, a1, a2)
{
	r0 = Scope[7]
	Scope[380][2] = this
	Scope[380][5] = a0
	Scope[380][4] = a1
	Scope[380][3] = a2
	ACCU = Promise
	return new Promise(func_unknown_392059)
}
function func_unknown_392059(a0, a1)
{
	r0 = Scope[380]
	Scope[381][3] = a0
	Scope[381][2] = a1
	ACCU = Scope[380][2]["publish"](Scope[380][5], Scope[380][4], Scope[380][3], func_unknown_392086)
	return undefined
}
function func_unknown_392086(a0, a1)
{
	if (a0)
	{
		ACCU = Scope[381][2](a0)
	}
	else
	{
		ACCU = Scope[381][3](a1)
	}
	return undefined
}
function func_unknown_391075(a0, a1, a2, a3)
{
	r1 = Scope[7]
	Scope[382][2] = this
	Scope[382][5] = a0
	Scope[382][4] = a1
	Scope[382][3] = a3
	Scope[382][6] = null
	Scope[382][7] = null
	Scope[382][8] = null
	Scope[382][9] = null
	Scope[382][10] = null
	Scope[382][11] = null
	r4 = "publish :: message `%s` to topic `%s`"
	ACCU = Scope[382][2][<invalid-map:676f6c](r4, Scope[382][4], Scope[382][5])
	Scope[382][6] = Scope[382][2]["options"]
	if (typeof(a2) == "function")
	{
		Scope[382][3] = a2
		a2 = null
	}
	if (!a2)
	{
	}
	a2 = {}
	r2 = { ...{"qos": 0, "retain": <false, "dup": <false} }
	r3 = r2
	r4 = a2
	ACCU = _CopyDataProperties(r3, r4)
	a2 = r3
	Scope[382][7] = r2["qos"]
	Scope[382][8] = r2["retain"]
	Scope[382][9] = r2["dup"]
	Scope[382][10] = r2["properties"]
	Scope[382][11] = r2["cbStorePut"]
	if (Scope[382][2]["_checkDisconnecting"](Scope[382][3]))
	{
		return Scope[382][2]
	}
	ACCU = Scope[382][2]["_storeProcessing"]
	if (!Scope[382][2]["_storeProcessing"])
	{
		ACCU = Scope[382][2]["_storeProcessingQueue"]["length"] > 0
		if (!Scope[382][2]["_storeProcessingQueue"]["length"] > 0)
		{
			ACCU = !(func_unknown_391348())
		}
	}
	if (ACCU)
	{
		{"invoke": <uninitialized_value, "cbStorePut": <uninitialized_value, "callback": <uninitialized_value}["invoke"] = func_unknown_391348
		{"invoke": <uninitialized_value, "cbStorePut": <uninitialized_value, "callback": <uninitialized_value}["cbStorePut"] = a2["cbStorePut"]
		{"invoke": <uninitialized_value, "cbStorePut": <uninitialized_value, "callback": <uninitialized_value}["callback"] = Scope[382][3]
		ACCU = Scope[382][2]["_storeProcessingQueue"][<invalid-map:68737570]({"invoke": <uninitialized_value, "cbStorePut": <uninitialized_value, "callback": <uninitialized_value})
	}
	return Scope[382][2]
}
function func_unknown_391348()
{
	r0 = 0
	if (Scope[382][7] === 1)
		|| (Scope[382][7] === 2)
	{
		r0 = Scope[382][2]["_nextId"]()
		if (Scope[382][2]["_nextId"]() == null)
		{
			r4 = "No messageId left"
			ACCU = Scope[382][2][<invalid-map:676f6c](r4)
			return false
		}
	}
	{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["topic"] = Scope[382][5]
	{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["payload"] = Scope[382][4]
	{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["qos"] = Scope[382][7]
	{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["retain"] = Scope[382][8]
	{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["messageId"] = r0
	{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["dup"] = Scope[382][9]
	if (Scope[382][6]["protocolVersion"] === 5)
	{
		{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["properties"] = Scope[382][10]
		ACCU = Scope[382][10]
	}
	r4 = "publish :: qos"
	ACCU = Scope[382][2][<invalid-map:676f6c](r4, Scope[382][7])
	if (Scope[382][7] === 1)
		|| (!Scope[382][7] === 2)
	{
		ACCU = Scope[382][3]
		if (!Scope[382][3])
		{
			ACCU = Scope[382][2]["noop"]
		}
		{"volatile": <false, "cb": <uninitialized_value}["cb"] = ACCU
		Scope[382][2]["outgoing"][{"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["messageId"]] = {"volatile": <false, "cb": <uninitialized_value}
		r4 = "MqttClient:publish: packet cmd: %s"
		ACCU = Scope[382][2][<invalid-map:676f6c](r4, {"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["cmd"])
		r5 = undefined
		ACCU = Scope[382][2]["_sendPacket"]({"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}, r5, Scope[382][11])
	}
	else
	{
		r4 = "MqttClient:publish: packet cmd: %s"
		ACCU = Scope[382][2][<invalid-map:676f6c](r4, {"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}["cmd"])
		ACCU = Scope[382][2]["_sendPacket"]({"cmd": "publish", "topic": <uninitialized_value, "payload": <uninitialized_value, "qos": <uninitialized_value, "retain": <uninitialized_value, "messageId": <uninitialized_value, "dup": <uninitialized_value}, Scope[382][3], Scope[382][11])
	}
	return true
}
