function func_unknown_291497(a0, a1, a2, a3)
{
	if (a2)
		|| (a3)
	{
		r1 = "cannot set size without setting maxSize or maxEntrySize on cache"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	return 0
}
function func_unknown_291473(a0, a1, a2)
{
	return undefined
}
function func_unknown_291455(a0)
{
	return undefined
}
function func_unknown_291436()
{
	return false
}
function func_unknown_291417()
{
	return undefined
}
function func_unknown_291398()
{
	return undefined
}
function func_unknown_291379()
{
	return undefined
}
function func_unknown_290433()
{
	r0 = this["heap"]
	this["length"]--
	r2 = this["length"]
	this["length"] = this["length"]
	return r0[r2]
}
function func_unknown_290399(a0)
{
	r0 = this["heap"]
	r2 = Number(this["length"])
	Number(this["length"])++
	r3 = Number(this["length"])
	this["length"] = Number(this["length"])
	r0[r2] = a0
	return undefined
}
function func_unknown_290307(a0)
{
	r0 = Scope[1][446](a0)
	if (!Scope[1][446](a0))
	{
		return []
	}
	ACCU = Scope[1][12](Scope[1][448], Scope[1][449], true)
	ACCU = Scope[1][448]
	r3 = a0
	r4 = r0
	r1 = new Scope[1][448](r3, r4)
	ACCU = Scope[1][12](Scope[1][448], Scope[1][449], false)
	return r1
}
function func_unknown_290145(a0, a1)
{
	r2 = "heap"
	ACCU = Scope[1][7](this, r2)
	r2 = "length"
	ACCU = Scope[1][7](this, r2)
	r0 = Scope[1][10]
	if (!Scope[1][10](Scope[1][448], Scope[1][449]))
	{
		r0 = TypeError
		r1 = "instantiate Stack using Stack.create(n)"
		ACCU = TypeError
		throw new TypeError(r1)
	}
	ACCU = a1
	this["heap"] = new a1(r0)
	this["length"] = 0
	return undefined
}
function func_unknown_290080(a0)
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
	r3 = r4[<invalid-map:6c6c6966]
	ACCU = r3(0)
	return this
}
function func_unknown_289909(a0)
{
	ACCU = Scope[1][445](a0)
	if (Scope[1][445](a0))
	{
		ACCU = a0 <= <invalid-map:6874614d[<invalid-map:776f70](2, 8)
		if (a0 <= <invalid-map:6874614d[<invalid-map:776f70](2, 8))
		{
			ACCU = Uint8Array
		}
		else
		{
			if (a0 <= <invalid-map:6874614d[<invalid-map:776f70](2, 16))
			{
				ACCU = Uint16Array
			}
			else
			{
				if (a0 <= <invalid-map:6874614d[<invalid-map:776f70](2, 32))
				{
					ACCU = Uint32Array
				}
				else
				{
					if (a0 <= Number[<invalid-map:5f58414d])
					{
						ACCU = Scope[1][447]
					}
					else
					{
						ACCU = null
					}
				}
			}
		}
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_289864(a0)
{
	ACCU = a0
	if (a0)
	{
		ACCU = a0 === <invalid-map:6874614d["floor"](a0)
		if (a0 === <invalid-map:6874614d["floor"](a0))
		{
			if (a0 > 0)
			{
				ACCU = <invalid-map:69467369(a0)
			}
		}
	}
	return ACCU
}
function func_unknown_289847(a0)
{
	return !(Scope[1][439]["has"](a0))
}
function func_unknown_289365()
{
	if (Scope[6][2])
	{
		Scope[6][2] = false
		r1 = "AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env."
		r2 = "NO_ABORT_CONTROLLER"
		r3 = "ENOTSUP"
		ACCU = Scope[1][441](r1, r2, r3, Scope[6][3])
	}
	return undefined
}
function func_unknown_289115(a0)
{
	r5 = this["signal"]
	if (!r5["aborted"])
	{
		r5 = this["signal"]
		r5[<invalid-map:73616572] = a0
		r5 = this["signal"]
		r5["aborted"] = true
		r5 = this["signal"]
		r7 = r5["_onabort"]
		r6 = GetIterator(r7)
		r5 = r6["next"]
		r7 = false
		ACCU = null
		r10 = null
		r11 = <context>
		try
		{
			while (true)
			{
				r7 = true
				r12 = r5()
				if (r12["done"]) break
				r12 = r12["value"]
				r7 = false
				r2 = r12
				r4 = r2
				ACCU = r12(a0)
			}
			ACCU = -1
			r9 = -1
			r8 = -1
		}
		catch
		{
			r9 = ACCU
			r8 = 0
			r10 = null
		}
		if (!r7)
		{
			r12 = <context>
			try
			{
				if (!r6["return"] == undefined)
				{
					r13 = r6["return"]
					ACCU = r13()
				}
				catch {}
			}
		}
		if (r8 === 0)
		{
			ACCU = r10
			throw r9
		}
		r0 = this["signal"]
		r1 = r0[<undefined]
		if (!r0[<undefined] == null)
		{
			r5 = r1[<invalid-map:6c6c6163]
			ACCU = r5(r0, a0)
		}
	}
	return undefined
}
function func_unknown_289078()
{
	r2 = "signal"
	r3 = new Scope[1][443](Scope[1][7])
	r1 = this
	ACCU = Scope[1][7](r1, r2, r3)
	ACCU = Scope[6][3]()
	return undefined
}
function func_unknown_289028(a0, a1)
{
	r1 = this["_onabort"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a1)
	return undefined
}
function func_unknown_288927()
{
	r2 = <undefined
	ACCU = Scope[1][7](this, r2)
	r2 = "_onabort"
	r3 = []
	r1 = this
	ACCU = Scope[1][7](r1, r2, r3)
	r2 = <invalid-map:73616572
	ACCU = Scope[1][7](this, r2)
	r2 = "aborted"
	r1 = this
	ACCU = Scope[1][7](r1, r2, false)
	return undefined
}
function func_unknown_288750(a0, a1, a2, a3)
{
	if (typeof(Scope[1][440]["emitWarning"]) == "function")
	{
		r2 = a0
		r3 = a1
		r4 = a2
		r5 = a3
		ACCU = Scope[1][440]["emitWarning"](r2, r3, r4, r5)
	}
	return undefined
}
function func_unknown_288039(a0, a1)
{
	r3 = Scope[1]
	Scope[539][2] = a0
	Scope[539][3] = null
	ACCU = Scope[539][2]["options"]["protocolVersion"] === 5
	if (Scope[539][2]["options"]["protocolVersion"] === 5)
	{
		ACCU = a1["reasonCode"]
	}
	else
	{
		ACCU = a1["returnCode"]
	}
	Scope[539][3] = ACCU
	if (!Scope[539][2]["options"]["protocolVersion"] === 5)
	{
		r5 = "Protocol error: Auth packets are only supported in MQTT 5. Your version:"
		r5 = (r5 + String(Scope[539][2]["options"]["protocolVersion"]))
		ACCU = Scope[1][436]["ErrorWithReasonCode"]
		r2 = new Scope[1][436]["ErrorWithReasonCode"](r5, Scope[539][3])
		r6 = "error"
		ACCU = Scope[539][2]["emit"](r6, r2)
		return undefined
	}
	ACCU = Scope[539][2]["handleAuth"](a1, func_unknown_288287)
	return undefined
}
function func_unknown_288287(a0, a1)
{
	if (a0)
	{
		r3 = "error"
		ACCU = Scope[539][2]["emit"](r3, a0)
		return undefined
	}
	if (Scope[539][3] === 24)
	{
		Scope[539][2]["reconnecting"] = false
		ACCU = Scope[539][2]["_sendPacket"](a1)
	}
	else
	{
		r2 = "Connection refused:"
		r2 = (r2 + String(Scope[1][437]["ReasonCodes"][Scope[539][3]]))
		ACCU = Scope[1][436]["ErrorWithReasonCode"]
		r0 = new Scope[1][436]["ErrorWithReasonCode"](r2, Scope[539][3])
		r3 = "error"
		ACCU = Scope[539][2]["emit"](r3, r0)
	}
	return undefined
}
function func_unknown_285380(a0)
{
	r1 = Scope[1]
	Scope[540][2] = a0
	Scope[540][3] = null
	r5 = "__esModule"
	ACCU = Object["defineProperty"](Scope[540][2], r5, {"value": <true})
	Scope[540][2]["ReasonCodes"] = undefined
	Scope[540][3] = Scope[1][434]
	Scope[540][2]["ReasonCodes"] = {0: "", 1: "Unacceptable protocol version", 2: "Identifier rejected", 3: "Server unavailable", 4: "Bad username or password", 5: "Not authorized", 16: "No matching subscribers", 17: "No subscription existed", 128: "Unspecified error", 129: "Malformed Packet", 130: "Protocol Error", 131: "Implementation specific error", 132: "Unsupported Protocol Version", 133: "Client Identifier not valid", 134: "Bad User Name or Password", 135: "Not authorized", 136: "Server unavailable", 137: "Server busy", 138: "Banned", 139: "Server shutting down", 140: "Bad authentication method", 141: "Keep Alive timeout", 142: "Session taken over", 143: "Topic Filter invalid", 144: "Topic Name invalid", 145: "Packet identifier in use", 146: "Packet Identifier not found", 147: "Receive Maximum exceeded", 148: "Topic Alias invalid", 149: "Packet too large", 150: "Message rate too high", 151: "Quota exceeded", 152: "Administrative action", 153: "Payload format invalid", 154: "Retain not supported", 155: "QoS not supported", 156: "Use another server", 157: "Server moved", 158: "Shared Subscriptions not supported", 159: "Connection rate exceeded", 160: "Maximum connect time", 161: "Subscription Identifiers not supported", 162: "Wildcard Subscriptions not supported"}
	Scope[540][2]["default"] = func_unknown_286657
	return undefined
}
function func_unknown_286657(a0, a1)
{
	r13 = Scope[540]
	Scope[541][3] = a0
	Scope[541][2] = a1
	Scope[541][4] = null
	Scope[541][5] = null
	r2 = null
	ACCU = Scope[541][3]["outgoing"][Scope[541][2]["messageId"]]
	if (Scope[541][3]["outgoing"][Scope[541][2]["messageId"]])
	{
		ACCU = Scope[541][3]["outgoing"][Scope[541][2]["messageId"]]["cb"]
	}
	else
	{
		ACCU = null
	}
	Scope[541][4] = ACCU
	Scope[541][5] = null
	if (!Scope[541][4])
	{
		r16 = "_handleAck :: Server sent an ack in error. Ignoring."
		ACCU = Scope[541][3][<invalid-map:676f6c](r16)
		return undefined
	}
	r16 = "_handleAck :: packet type"
	ACCU = Scope[541][3][<invalid-map:676f6c](r16, Scope[541][2]["cmd"])
	switch ()
	case Scope[541][2]["cmd"] === "pubcomp":
	case Scope[541][2]["cmd"] === "puback":
	{
		if (Scope[541][2]["reasonCode"])
			&& (Scope[541][2]["reasonCode"] > 0)
			&& (!Scope[541][2]["reasonCode"] === 16)
		{
			r15 = "Publish error:"
			r15 = (r15 + String(Scope[540][2]["ReasonCodes"][Scope[541][2]["reasonCode"]]))
			ACCU = Scope[540][3]["ErrorWithReasonCode"]
			Scope[541][5] = new Scope[540][3]["ErrorWithReasonCode"](r15, Scope[541][2]["reasonCode"])
			ACCU = Scope[541][3]["_removeOutgoingAndStoreMessage"](Scope[541][2]["messageId"], func_unknown_287051)
		}
		else
		{
			ACCU = Scope[541][3]["_removeOutgoingAndStoreMessage"](Scope[541][2]["messageId"], Scope[541][4])
		}
		break
	}
	case Scope[541][2]["cmd"] === "pubrec":
	{
		{"cmd": "pubrel", "qos": 2, "messageId": <uninitialized_value}["messageId"] = Scope[541][2]["messageId"]
		if (Scope[541][2]["reasonCode"])
			&& (Scope[541][2]["reasonCode"] > 0)
			&& (!Scope[541][2]["reasonCode"] === 16)
		{
			r15 = "Publish error:"
			r15 = (r15 + String(Scope[540][2]["ReasonCodes"][Scope[541][2]["reasonCode"]]))
			ACCU = Scope[540][3]["ErrorWithReasonCode"]
			Scope[541][5] = new Scope[540][3]["ErrorWithReasonCode"](r15, Scope[541][2]["reasonCode"])
			ACCU = Scope[541][3]["_removeOutgoingAndStoreMessage"](Scope[541][2]["messageId"], func_unknown_287299)
		}
		else
		{
			ACCU = Scope[541][3]["_sendPacket"]({"cmd": "pubrel", "qos": 2, "messageId": <uninitialized_value})
		}
		break
	}
	case Scope[541][2]["cmd"] === "suback":
	{
		delete Scope[541][3]["outgoing"][Scope[541][2]["messageId"]]
		ACCU = Scope[541][3]["messageIdProvider"]["deallocate"](Scope[541][2]["messageId"])
		r6 = Scope[541][2]["granted"]
		r7 = 0
		r3 = 0
		r4 = 1
		while (true)
		{
			r8 = r3
			if (r4 == 1)
			{
				r4 = 0
			}
			else
			{
				r8++
				r8 = r8
			}
			r5 = 1
			if (r8 < r6["length"])
			{
				break
			}
			while (true)
			{
				if (!r5 == 1) continue
				r9 = r6[r8]
				if (!(r6[r8] & 128)) continue
				r15 = "Subscribe error:"
				r15 = (r15 + String(Scope[None][2]["ReasonCodes"][r9]))
				ACCU = Error
				Scope[541][5] = new Error(r15)
				Scope[541][5]["code"] = r9
				if (!Scope[541][3]["messageIdToTopic"][r0]) continue
				ACCU = Scope[541][3]["messageIdToTopic"][r0][<invalid-map:45726f66](func_unknown_287579)
				r5 = 0
				r3 = r8
				ACCU = r3
			}
			if (!r5 == 1) continue
			break
		}
		delete Scope[541][3]["messageIdToTopic"][Scope[541][2]["messageId"]]
		ACCU = Scope[541][3]["_invokeStoreProcessingQueue"]()
		ACCU = Scope[541][4](Scope[541][5], Scope[541][2])
		break
	}
	case Scope[541][2]["cmd"] === "unsuback":
	{
		delete Scope[541][3]["outgoing"][Scope[541][2]["messageId"]]
		ACCU = Scope[541][3]["messageIdProvider"]["deallocate"](Scope[541][2]["messageId"])
		ACCU = Scope[541][3]["_invokeStoreProcessingQueue"]()
		ACCU = Scope[541][4](null, Scope[541][2])
		break
	}
	default:
	{
		r16 = "error"
		r18 = "unrecognized packet type"
		ACCU = Error
		r17 = new Error(r18)
		ACCU = Scope[541][3]["emit"](r16, r17)
	}
	if (Scope[541][3]["disconnecting"])
	{
		r14 = Object["keys"](Scope[541][3]["outgoing"])
		r14 = r14["length"]
		if (r14 === 0)
		{
			r16 = "outgoingEmpty"
			ACCU = Scope[541][3]["emit"](r16)
		}
	}
	return undefined
}
function func_unknown_287579(a0)
{
	delete Scope[541][3]["_resubscribeTopics"][a0]
	return undefined
}
function func_unknown_287299()
{
	ACCU = Scope[541][4](Scope[541][5], Scope[541][2])
	return undefined
}
function func_unknown_287051()
{
	ACCU = Scope[541][4](Scope[541][5], Scope[541][2])
	return undefined
}
function func_unknown_285311(a0)
{
	ACCU = <undefined(a0, 0)
	return undefined
}
function func_unknown_284719(a0, a1)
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
	r5 = "packet"
	ACCU = Scope[1][7](this, r5)
	this["packet"] = a1
	ACCU = Object["setPrototypeOf"](this, Scope[5][2]["prototype"])
	r3 = Object["getPrototypeOf"](this)
	r3["name"] = "ErrorWithSubackPacket"
	return this
}
function func_unknown_284519(a0, a1)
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
	r5 = "code"
	ACCU = Scope[1][7](this, r5)
	this["code"] = a1
	ACCU = Object["setPrototypeOf"](this, Scope[4][2]["prototype"])
	r3 = Object["getPrototypeOf"](this)
	r3["name"] = "ErrorWithReasonCode"
	return this
}
function func_unknown_278622(a0, a1, a2)
{
	r4 = Scope[1]
	Scope[542][4] = a0
	Scope[542][3] = a1
	Scope[542][2] = a2
	Scope[542][5] = null
	Scope[542][6] = null
	Scope[542][7] = null
	r7 = "handlePublish: packet %o"
	ACCU = Scope[542][4][<invalid-map:676f6c](r7, Scope[542][3])
	r5 = typeof(Scope[542][2])
	ACCU = r5 < "u"
	if (r5 < "u")
	{
		ACCU = Scope[542][2]
	}
	else
	{
		ACCU = Scope[542][4]["noop"]
	}
	Scope[542][2] = ACCU
	Scope[542][5] = Scope[542][3]["topic"]["toString"]()
	Scope[542][6] = Scope[542][3]["payload"]
	Scope[542][7] = Scope[542][3]["messageId"]
	if (Scope[542][4]["options"]["protocolVersion"] === 5)
	{
		r2 = undefined
		if (Scope[542][3]["properties"])
		{
			r2 = Scope[542][3]["properties"]["topicAlias"]
		}
		r5 = typeof(r2)
		if (r5 < "u")
		{
			if (Scope[542][5]["length"] === 0)
			{
				if (r2 > 0)
					&& (r2 <= 65535)
				{
					r3 = Scope[542][4]["topicAliasRecv"]["getTopicByAlias"](r2)
					if (Scope[542][4]["topicAliasRecv"]["getTopicByAlias"](r2))
					{
						Scope[542][5] = r3
						r7 = "handlePublish :: topic complemented by alias. topic: %s - alias: %d"
						r9 = r2
						ACCU = Scope[542][4][<invalid-map:676f6c](r7, Scope[542][5], r9)
					}
					else
					{
						r7 = "handlePublish :: unregistered topic alias. alias: %d"
						ACCU = Scope[542][4][<invalid-map:676f6c](r7, r2)
						r7 = "error"
						r9 = "Received unregistered Topic Alias"
						ACCU = Error
						r8 = new Error(r9)
						ACCU = Scope[542][4]["emit"](r7, r8)
						return undefined
					}
				}
				else
				{
					r7 = "handlePublish :: topic alias out of range. alias: %d"
					ACCU = Scope[542][4][<invalid-map:676f6c](r7, r2)
					r7 = "error"
					r9 = "Received Topic Alias is out of range"
					ACCU = Error
					r8 = new Error(r9)
					ACCU = Scope[542][4]["emit"](r7, r8)
					return undefined
				}
			}
			else
			{
				if (Scope[542][4]["topicAliasRecv"]["put"](Scope[542][5], r2))
				{
					r7 = "handlePublish :: registered topic: %s - alias: %d"
					r9 = r2
					ACCU = Scope[542][4][<invalid-map:676f6c](r7, Scope[542][5], r9)
				}
				else
				{
					r7 = "handlePublish :: topic alias out of range. alias: %d"
					ACCU = Scope[542][4][<invalid-map:676f6c](r7, r2)
					r7 = "error"
					r9 = "Received Topic Alias is out of range"
					ACCU = Error
					r8 = new Error(r9)
					ACCU = Scope[542][4]["emit"](r7, r8)
					return undefined
				}
			}
		}
	}
	r7 = "handlePublish: qos %d"
	ACCU = Scope[542][4][<invalid-map:676f6c](r7, Scope[542][3]["qos"])
	switch ()
	case Scope[542][3]["qos"] === 2:
	{
		r6 = Scope[542][4]["options"]
		ACCU = Scope[542][4]["options"]["customHandleAcks"](Scope[542][5], Scope[542][6], Scope[542][3], func_unknown_279639)
		break
	}
	case Scope[542][3]["qos"] === 1:
	{
		r6 = Scope[542][4]["options"]
		ACCU = Scope[542][4]["options"]["customHandleAcks"](Scope[542][5], Scope[542][6], Scope[542][3], func_unknown_279970)
		break
	}
	case Scope[542][3]["qos"] === 0:
	{
		r7 = "message"
		ACCU = Scope[542][4]["emit"](r7, Scope[542][5], Scope[542][6], Scope[542][3])
		ACCU = Scope[542][4]["handleMessage"](Scope[542][3], Scope[542][2])
		break
	}
	default:
	{
		r7 = "handlePublish: unknown QoS. Doing nothing."
		ACCU = Scope[542][4][<invalid-map:676f6c](r7)
	}
	return undefined
}
function func_unknown_279970(a0, a1)
{
	r0 = Scope[542]
	Scope[543][2] = a1
	if (typeof(a0) == "number")
	{
		Scope[543][2] = a0
		a0 = null
	}
	if (a0)
	{
		r3 = "error"
		return Scope[542][4]["emit"](r3, a0)
	}
	r1 = Scope[1][433][<invalid-map:65646e69](Scope[543][2])
	if (r1 === -1)
	{
		r3 = "error"
		r5 = "Wrong reason code for puback"
		ACCU = Error
		r4 = new Error(r5)
		return Scope[542][4]["emit"](r3, r4)
	}
	if (!Scope[543][2])
	{
		r3 = "message"
		ACCU = Scope[542][4]["emit"](r3, Scope[542][5], Scope[542][6], Scope[542][3])
	}
	ACCU = Scope[542][4]["handleMessage"](Scope[542][3], func_unknown_280173)
	return undefined
}
function func_unknown_280173(a0)
{
	if (a0)
	{
		ACCU = Scope[542][2]
		if (Scope[542][2])
		{
			ACCU = Scope[542][2](a0)
		}
		return ACCU
	}
	{"cmd": "puback", "messageId": <uninitialized_value, "reasonCode": <uninitialized_value}["messageId"] = Scope[542][7]
	{"cmd": "puback", "messageId": <uninitialized_value, "reasonCode": <uninitialized_value}["reasonCode"] = Scope[543][2]
	ACCU = Scope[542][4]["_sendPacket"]({"cmd": "puback", "messageId": <uninitialized_value, "reasonCode": <uninitialized_value}, Scope[542][2])
	return undefined
}
function func_unknown_279639(a0, a1)
{
	if (typeof(a0) == "number")
	{
		a1 = a0
		a0 = null
	}
	if (a0)
	{
		r2 = "error"
		return Scope[542][4]["emit"](r2, a0)
	}
	r0 = Scope[1][433][<invalid-map:65646e69](a1)
	if (r0 === -1)
	{
		r2 = "error"
		r4 = "Wrong reason code for pubrec"
		ACCU = Error
		r3 = new Error(r4)
		return Scope[542][4]["emit"](r2, r3)
	}
	if (a1)
	{
		{"cmd": "pubrec", "messageId": <uninitialized_value, "reasonCode": <uninitialized_value}["messageId"] = Scope[542][7]
		{"cmd": "pubrec", "messageId": <uninitialized_value, "reasonCode": <uninitialized_value}["reasonCode"] = a1
		ACCU = Scope[542][4]["_sendPacket"]({"cmd": "pubrec", "messageId": <uninitialized_value, "reasonCode": <uninitialized_value}, Scope[542][2])
	}
	else
	{
		ACCU = Scope[542][4]["incomingStore"]["put"](Scope[542][3], func_unknown_279878)
	}
	return undefined
}
function func_unknown_279878()
{
	{"cmd": "pubrec", "messageId": <uninitialized_value}["messageId"] = Scope[542][7]
	ACCU = Scope[542][4]["_sendPacket"]({"cmd": "pubrec", "messageId": <uninitialized_value}, Scope[542][2])
	return undefined
}
function func_unknown_278440(a0)
{
	r0 = this["options"]
	if (r0["clean"])
	{
		this["_inflights"] = null
		ACCU = null
	}
	if (a0)
	{
		ACCU = a0()
	}
	return undefined
}
function func_unknown_278330(a0, a1)
{
	r2 = this["_inflights"]
	r1 = r2["get"]
	r3 = a0["messageId"]
	r0 = r1(r3)
	if (r1(r3))
	{
		ACCU = a1(null, r0)
	}
	else
	{
		if (a1)
		{
			r3 = "missing packet"
			ACCU = Error
			r2 = new Error(r3)
			ACCU = a1(r2)
		}
	}
	return this
}
function func_unknown_278184(a0, a1)
{
	r2 = this["_inflights"]
	r1 = r2["get"]
	r3 = a0["messageId"]
	r0 = r1(r3)
	if (r1(r3))
	{
		r2 = this["_inflights"]
		r1 = r2[<invalid-map:656c6564]
		r3 = a0["messageId"]
		ACCU = r1(r3)
		ACCU = a1(null, r0)
	}
	else
	{
		if (a1)
		{
			r3 = "missing packet"
			ACCU = Error
			r2 = new Error(r3)
			ACCU = a1(r2)
		}
	}
	return this
}
function func_unknown_277951()
{
	r0 = Scope[1]
	Scope[544][2] = null
	Scope[544][3] = null
	Scope[544][4] = null
	Scope[544][5] = null
	ACCU = Scope[1][430]["Readable"]
	Scope[544][2] = new Scope[1][430]["Readable"](Scope[1][431])
	Scope[544][3] = []
	Scope[544][4] = false
	Scope[544][5] = 0
	r2 = this["_inflights"]
	r1 = r2[<invalid-map:45726f66]
	ACCU = r1(func_unknown_278031)
	Scope[544][2]["_read"] = func_unknown_278059
	Scope[544][2]["destroy"] = func_unknown_278118
	return Scope[544][2]
}
function func_unknown_278118(a0)
{
	if (!Scope[544][4])
	{
		Scope[544][4] = true
		ACCU = <undefined(func_unknown_278151, 0)
		return Scope[544][2]
	}
	return undefined
}
function func_unknown_278151()
{
	r2 = <undefined
	ACCU = Scope[544][2]["emit"](r2)
	return undefined
}
function func_unknown_278059()
{
	if (!Scope[544][4])
		&& (Scope[544][5] < Scope[544][3]["length"])
	{
		r3 = Number(Scope[544][5])
		Number(Scope[544][5])++
		Scope[544][5] = Number(Scope[544][5])
		ACCU = Scope[544][2][<invalid-map:68737570](Scope[544][3][r3])
	}
	else
	{
		ACCU = Scope[544][2][<invalid-map:68737570](null)
	}
	return undefined
}
function func_unknown_278031(a0, a1)
{
	ACCU = Scope[544][3][<invalid-map:68737570](a0)
	return undefined
}
function func_unknown_277879(a0, a1)
{
	r1 = this["_inflights"]
	r0 = r1["set"]
	r2 = a0["messageId"]
	ACCU = r0(r2, a0)
	if (a1)
	{
		ACCU = a1()
	}
	return this
}
function func_unknown_277762(a0)
{
	r2 = "options"
	ACCU = Scope[1][7](this, r2)
	r2 = "_inflights"
	ACCU = Scope[1][7](this, r2)
	r0 = this
	if (!a0)
	{
	}
	r0["options"] = {}
	r1 = { ...Scope[1][432] }
	r2 = r1
	r3 = a0
	ACCU = _CopyDataProperties(r2, r3)
	this["options"] = r2
	this["_inflights"] = new Map(r0)
	return undefined
}
function func_unknown_272830(a0)
{
	if (Scope[1][25])
		&& (process["env"]["READABLE_STREAM"] === "disable")
	{
		r3 = Scope[1]
		Scope[545][2] = null
		Scope[545][2] = Scope[1][25]["promises"]
		r4 = a0[<invalid-map:6f707865]
		r4["_uint8ArrayToBuffer"] = Scope[1][25]["_uint8ArrayToBuffer"]
		r4 = a0[<invalid-map:6f707865]
		r4["_isUint8Array"] = Scope[1][25]["_isUint8Array"]
		r4 = a0[<invalid-map:6f707865]
		r4["isDisturbed"] = Scope[1][25]["isDisturbed"]
		r4 = a0[<invalid-map:6f707865]
		r4["isErrored"] = Scope[1][25]["isErrored"]
		r4 = a0[<invalid-map:6f707865]
		r4["isReadable"] = Scope[1][25]["isReadable"]
		r4 = a0[<invalid-map:6f707865]
		r4["Readable"] = Scope[1][25]["Readable"]
		r4 = a0[<invalid-map:6f707865]
		r4["Writable"] = Scope[1][25]["Writable"]
		r4 = a0[<invalid-map:6f707865]
		r4["Duplex"] = Scope[1][25]["Duplex"]
		r4 = a0[<invalid-map:6f707865]
		r4["Transform"] = Scope[1][25]["Transform"]
		r4 = a0[<invalid-map:6f707865]
		r4["PassThrough"] = Scope[1][25]["PassThrough"]
		r4 = a0[<invalid-map:6f707865]
		r4["addAbortSignal"] = Scope[1][25]["addAbortSignal"]
		r4 = a0[<invalid-map:6f707865]
		r4["finished"] = Scope[1][25]["finished"]
		r4 = a0[<invalid-map:6f707865]
		r4["destroy"] = Scope[1][25]["destroy"]
		r4 = a0[<invalid-map:6f707865]
		r4["pipeline"] = Scope[1][25]["pipeline"]
		r4 = a0[<invalid-map:6f707865]
		r4["compose"] = Scope[1][25]["compose"]
		r7 = "promises"
		{"configurable": <true, "enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_273486
		ACCU = Object["defineProperty"](Scope[1][25], r7, {"configurable": <true, "enumerable": <true, "get": <uninitialized_value})
		r4 = a0[<invalid-map:6f707865]
		r4["Stream"] = Scope[1][25]["Stream"]
		ACCU = Scope[1]
	}
	else
	{
		r4 = Scope[1]
		Scope[546][2] = null
		r1 = Scope[1][424]()
		Scope[546][2] = Scope[1][422]()
		r5 = r1["Readable"]
		r2 = r5["destroy"]
		a0[<invalid-map:6f707865] = r1["Readable"]
		r5 = a0[<invalid-map:6f707865]
		r5["_uint8ArrayToBuffer"] = r1["_uint8ArrayToBuffer"]
		r5 = a0[<invalid-map:6f707865]
		r5["_isUint8Array"] = r1["_isUint8Array"]
		r5 = a0[<invalid-map:6f707865]
		r5["isDisturbed"] = r1["isDisturbed"]
		r5 = a0[<invalid-map:6f707865]
		r5["isErrored"] = r1["isErrored"]
		r5 = a0[<invalid-map:6f707865]
		r5["isReadable"] = r1["isReadable"]
		r5 = a0[<invalid-map:6f707865]
		r5["Readable"] = r1["Readable"]
		r5 = a0[<invalid-map:6f707865]
		r5["Writable"] = r1["Writable"]
		r5 = a0[<invalid-map:6f707865]
		r5["Duplex"] = r1["Duplex"]
		r5 = a0[<invalid-map:6f707865]
		r5["Transform"] = r1["Transform"]
		r5 = a0[<invalid-map:6f707865]
		r5["PassThrough"] = r1["PassThrough"]
		r5 = a0[<invalid-map:6f707865]
		r5["addAbortSignal"] = r1["addAbortSignal"]
		r5 = a0[<invalid-map:6f707865]
		r5["finished"] = r1["finished"]
		r5 = a0[<invalid-map:6f707865]
		r5["destroy"] = r1["destroy"]
		r5 = a0[<invalid-map:6f707865]
		r5["destroy"] = r2
		r5 = a0[<invalid-map:6f707865]
		r5["pipeline"] = r1["pipeline"]
		r5 = a0[<invalid-map:6f707865]
		r5["compose"] = r1["compose"]
		r8 = "promises"
		{"configurable": <true, "enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_274189
		r7 = r1
		ACCU = Object["defineProperty"](r7, r8, {"configurable": <true, "enumerable": <true, "get": <uninitialized_value})
		r5 = a0[<invalid-map:6f707865]
		r5["Stream"] = r1["Stream"]
		ACCU = Scope[1]
	}
	r3 = a0[<invalid-map:6f707865]
	r3["default"] = a0[<invalid-map:6f707865]
	return undefined
}
function func_unknown_274189()
{
	return Scope[546][2]
}
function func_unknown_273486()
{
	return Scope[545][2]
}
function func_unknown_190538(a0)
{
	if (a0)
	{
		r0 = this["emit"]
		r2 = "error"
		ACCU = r0(r2, a0)
	}
	return undefined
}
function func_unknown_190202()
{
	r0 = 0
	r7 = this["_array"]
	r7 = r7["length"]
	ACCU = Array
	r1 = new Array(r7)
	r2 = this["_array"]
	r3 = 0
	r4 = undefined
	r4 = 0
	while (true)
	{
		if (!r4 < r2["length"]) break
		if (r2[r4] == undefined) break
		if (!typeof(r2[r4]) == "string")
		{
			r8 = r2[r4]
			ACCU = r8["length"]
			r8 = r8["length"]
			r1[r4] = ACCU
			ACCU = r8
		}
		else
		{
			r10 = r2[r4]
			r8 = Scope[1][345]["byteLength"](r10)
			r1[r4] = Scope[1][345]["byteLength"](r10)
			ACCU = r8
		}
		r6 = r0
		r0 = (r0 + r1[r4])
		r4++
		r4 = r4
	}
	r5 = Scope[1][345]["allocUnsafe"](r0)
	r4 = 0
	while (true)
	{
		if (!r4 < r2["length"]) break
		if (r2[r4] == undefined) break
		if (!typeof(r2[r4]) == "string")
		{
			r7 = r2[r4]
			r6 = r7["copy"]
			ACCU = r6(r5, r3)
			r6 = r3
			r3 = (r3 + r1[r4])
			continue
		}
		r6 = r5[<undefined]
		r8 = r2[r4]
		ACCU = r6(r8, r3)
		r6 = r3
		r3 = (r3 + r1[r4])
		r4++
		r4 = r4
	}
	return r5
}
function func_unknown_190157(a0)
{
	r0 = this["_array"]
	r2 = Number(this["_i"])
	Number(this["_i"])++
	r3 = Number(this["_i"])
	this["_i"] = Number(this["_i"])
	r0[r2] = a0
	return true
}
function func_unknown_190105()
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
	ACCU = Array
	this["_array"] = new Array(20)
	this["_i"] = 0
	return this
}
function func_unknown_178593(a0)
{
	if (a0)
	{
		ACCU = !(Scope[1][311])
		if (!!(Scope[1][311]))
		{
			r0 = Object["keys"](Scope[1][311])
			r0 = r0["length"]
			ACCU = r0 === 0
		}
		if (ACCU)
		{
			ACCU = Scope[1][317]
			Scope[1][317] = true
		}
		ACCU = Scope[1][316]
		Scope[1][316] = Scope[1][334]
	}
	else
	{
		ACCU = Scope[1][317]
		Scope[1][317] = false
		ACCU = Scope[1][316]
		Scope[1][316] = Scope[1][335]
	}
	return undefined
}
function func_unknown_178571()
{
	return Scope[1][316] === Scope[1][334]
}
function func_unknown_176341(a0)
{
	r1 = "_emitError"
	ACCU = Scope[1][299](r1, a0)
	this["error"] = a0
	r0 = this["emit"]
	r2 = "error"
	ACCU = r0(r2, a0)
	return undefined
}
function func_unknown_176008()
{
	r1 = "_newPacket"
	ACCU = Scope[1][299](r1)
	if (this["packet"])
	{
		r1 = this["_list"]
		r0 = r1["consume"]
		r2 = this["packet"]
		r2 = r2["length"]
		ACCU = r0(r2)
		r1 = "_newPacket: parser emit packet: packet.cmd: %s, packet.payload: %s, packet.length: %d"
		r2 = this["packet"]
		r2 = r2["cmd"]
		r3 = this["packet"]
		r3 = r3["payload"]
		r4 = this["packet"]
		r4 = r4["length"]
		ACCU = Scope[1][299](r1, r2, r3, r4)
		r0 = this["emit"]
		r2 = "packet"
		r3 = this["packet"]
		ACCU = r0(r2, r3)
	}
	r1 = "_newPacket: new packet"
	ACCU = Scope[1][299](r1)
	this["packet"] = new Scope[1][297](Scope[1][299])
	this["_pos"] = 0
	return true
}
function func_unknown_175221()
{
	r8 = "_parseProperties"
	ACCU = Scope[1][299](r8)
	r7 = this["_parseVarByteNum"]
	r0 = r7()
	r7 = this["_pos"]
	r1 = (r7 + r0)
	r2 = {}
	while (true)
	{
		r7 = this["_pos"]
		if (!r7 < r1) break
		r7 = this["_parseByte"]
		r3 = r7()
		if (!r7())
		{
			r7 = this["_emitError"]
			r10 = "Cannot parse property code type"
			ACCU = Error
			r9 = new Error(r10)
			ACCU = r7(r9)
			return false
		}
		if (!Scope[1][298]["propertiesCodes"][r3])
		{
			r7 = this["_emitError"]
			r10 = "Unknown property"
			ACCU = Error
			r9 = new Error(r10)
			ACCU = r7(r9)
			return false
		}
		if (Scope[1][298]["propertiesCodes"][r3] === "userProperties")
		{
			if (!r2[Scope[1][298]["propertiesCodes"][r3]])
			{
				r9 = Object[<invalid-map:61657263](null)
				r2[Scope[1][298]["propertiesCodes"][r3]] = Object[<invalid-map:61657263](null)
				ACCU = r9
			}
			r7 = this["_parseByType"]
			r5 = r7(Scope[1][298]["propertiesTypes"][Scope[1][298]["propertiesCodes"][r3]])
			r7 = r2[Scope[1][298]["propertiesCodes"][r3]]
			if (r7[r5["name"]])
			{
				r9 = r2[Scope[1][298]["propertiesCodes"][r3]]
				r9 = r9[r5["name"]]
				if (Array[<invalid-map:72417369](r9))
				{
					r8 = r2[Scope[1][298]["propertiesCodes"][r3]]
					r8 = r8[r5["name"]]
					r7 = r8[<invalid-map:68737570]
					r9 = r5["value"]
					ACCU = r7(r9)
				}
				else
				{
					r7 = r2[Scope[1][298]["propertiesCodes"][r3]]
					r6 = r7[r5["name"]]
					r7 = r2[Scope[1][298]["propertiesCodes"][r3]]
					r8 = r5["name"]
					[0][0] = r6
					r7[r8] = [0]
					r8 = r2[Scope[1][298]["propertiesCodes"][r3]]
					r8 = r8[r5["name"]]
					r7 = r8[<invalid-map:68737570]
					r9 = r5["value"]
					ACCU = r7(r9)
				}
			}
			else
			{
				r7 = r2[Scope[1][298]["propertiesCodes"][r3]]
				r8 = r5["name"]
				r7[r8] = r5["value"]
			}
			continue
		}
		if (r2[Scope[1][298]["propertiesCodes"][r3]])
		{
			r9 = r2[Scope[1][298]["propertiesCodes"][r3]]
			if (Array[<invalid-map:72417369](r9))
			{
				r8 = r2[Scope[1][298]["propertiesCodes"][r3]]
				r7 = r8[<invalid-map:68737570]
				r9 = this["_parseByType"]
				r9 = r9(Scope[1][298]["propertiesTypes"][Scope[1][298]["propertiesCodes"][r3]])
				ACCU = r7(r9)
			}
			else
			{
				[0][0] = r2[Scope[1][298]["propertiesCodes"][r3]]
				r2[Scope[1][298]["propertiesCodes"][r3]] = [0]
				r8 = r2[Scope[1][298]["propertiesCodes"][r3]]
				r7 = r8[<invalid-map:68737570]
				r9 = this["_parseByType"]
				r9 = r9(Scope[1][298]["propertiesTypes"][Scope[1][298]["propertiesCodes"][r3]])
				ACCU = r7(r9)
			}
			continue
		}
		r9 = this["_parseByType"]
		ACCU = r9(Scope[1][298]["propertiesTypes"][Scope[1][298]["propertiesCodes"][r3]])
		r9 = r9(Scope[1][298]["propertiesTypes"][Scope[1][298]["propertiesCodes"][r3]])
		r2[Scope[1][298]["propertiesCodes"][r3]] = ACCU
		ACCU = r9
	}
	return r2
}
