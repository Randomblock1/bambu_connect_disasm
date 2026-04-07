function func_unknown_161955()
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
	r4 = r4["constructor"]
	this["parser"] = r4["parser"]
	return this
}
function func_unknown_149728(a0)
{
	r13 = Scope[1]
	Scope[547][2] = null
	Scope[547][3] = null
	Scope[547][2] = a0[<invalid-map:6f707865]
	Scope[547][3] = Scope[1][26]["Buffer"]
	Scope[547][2]["types"] = {0: "reserved", 1: "connect", 2: "connack", 3: "publish", 4: "puback", 5: "pubrec", 6: "pubrel", 7: "pubcomp", 8: "subscribe", 9: "suback", 10: "unsubscribe", 11: "unsuback", 12: "pingreq", 13: "pingresp", 14: "disconnect", 15: "auth"}
	Scope[547][2]["requiredHeaderFlags"] = {1: 0, 2: 0, 4: 0, 5: 0, 6: 2, 7: 0, 8: 2, 9: 0, 10: 2, 11: 0, 12: 0, 13: 0, 14: 0, 15: 0}
	Scope[547][2]["requiredHeaderFlagsErrors"] = {}
	r14 = Scope[547][2]
	if (!Scope[547][2]["requiredHeaderFlags"] == undefined)
	{
		r14 = Generator(ToObject(Scope[547][2]["requiredHeaderFlags"]))
		r18 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r14.next().value == undefined) continue
			r0 = r14.next().value
			r11 = r14.next().value
			r19 = Scope[547][2]["requiredHeaderFlags"]
			//GetEnumeratedKeyedProperty
			r12 = r0
			r21 = "Invalid header flag bits, must be 0x"
			r22 = r12["toString"]
			r21 = (r21 + r22(16))
			r21 = (r21 + " for")
			r22 = Scope[547][2]["types"]
			//GetEnumeratedKeyedProperty
			r21 = (r21 + r0)
			Scope[547][2]["requiredHeaderFlagsErrors"][r0] = (r21 + " packet")
			ACCU = GeneratorStep(r18)
		}
	}
	Scope[547][2]["codes"] = {}
	r14 = Scope[547][2]
	if (!Scope[547][2]["types"] == undefined)
	{
		r14 = Generator(ToObject(Scope[547][2]["types"]))
		r18 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r14.next().value == undefined) continue
			r1 = r14.next().value
			r8 = r14.next().value
			r19 = Scope[547][2]["types"]
			//GetEnumeratedKeyedProperty
			r9 = r1
			Scope[547][2]["codes"][r9] = r1
			ACCU = GeneratorStep(r18)
		}
	}
	Scope[547][2]["CMD_SHIFT"] = 4
	Scope[547][2]["CMD_MASK"] = 240
	Scope[547][2]["DUP_MASK"] = 8
	Scope[547][2]["QOS_MASK"] = 3
	Scope[547][2]["QOS_SHIFT"] = 1
	Scope[547][2]["RETAIN_MASK"] = 1
	Scope[547][2]["VARBYTEINT_MASK"] = 127
	Scope[547][2]["VARBYTEINT_FIN_MASK"] = 128
	Scope[547][2]["VARBYTEINT_MAX"] = 268435455
	Scope[547][2]["SESSIONPRESENT_MASK"] = 1
	[0][0] = Scope[547][2]["SESSIONPRESENT_MASK"]
	Scope[547][2]["SESSIONPRESENT_HEADER"] = Scope[547][3]["from"]([0])
	[0][0] = (Scope[547][2]["codes"]["connack"] << Scope[547][2]["CMD_SHIFT"])
	Scope[547][2]["CONNACK_HEADER"] = Scope[547][3]["from"]([0])
	Scope[547][2]["USERNAME_MASK"] = 128
	Scope[547][2]["PASSWORD_MASK"] = 64
	Scope[547][2]["WILL_RETAIN_MASK"] = 32
	Scope[547][2]["WILL_QOS_MASK"] = 24
	Scope[547][2]["WILL_QOS_SHIFT"] = 3
	Scope[547][2]["WILL_FLAG_MASK"] = 4
	Scope[547][2]["CLEAN_SESSION_MASK"] = 2
	[0][0] = (Scope[547][2]["codes"]["connect"] << Scope[547][2]["CMD_SHIFT"])
	Scope[547][2]["CONNECT_HEADER"] = Scope[547][3]["from"]([0])
	Scope[547][2]["properties"] = {"sessionExpiryInterval": 17, "willDelayInterval": 24, "receiveMaximum": 33, "maximumPacketSize": 39, "topicAliasMaximum": 34, "requestResponseInformation": 25, "requestProblemInformation": 23, "userProperties": 38, "authenticationMethod": 21, "authenticationData": 22, "payloadFormatIndicator": 1, "messageExpiryInterval": 2, <undefined: 3, "responseTopic": 8, "correlationData": 9, "maximumQoS": 36, "retainAvailable": 37, "assignedClientIdentifier": 18, "reasonString": 31, "wildcardSubscriptionAvailable": 40, "subscriptionIdentifiersAvailable": 41, "sharedSubscriptionAvailable": 42, "serverKeepAlive": 19, "responseInformation": 26, "serverReference": 28, "topicAlias": 35, "subscriptionIdentifier": 11}
	Scope[547][2]["propertiesCodes"] = {}
	r14 = Scope[547][2]
	if (!Scope[547][2]["properties"] == undefined)
	{
		r14 = Generator(ToObject(Scope[547][2]["properties"]))
		r18 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r14.next().value == undefined) continue
			r2 = r14.next().value
			r5 = r14.next().value
			r19 = Scope[547][2]["properties"]
			//GetEnumeratedKeyedProperty
			r6 = r2
			Scope[547][2]["propertiesCodes"][r6] = r2
			ACCU = GeneratorStep(r18)
		}
	}
	Scope[547][2]["propertiesTypes"] = {"sessionExpiryInterval": "int32", "willDelayInterval": "int32", "receiveMaximum": "int16", "maximumPacketSize": "int32", "topicAliasMaximum": "int16", "requestResponseInformation": "byte", "requestProblemInformation": "byte", "userProperties": "pair", "authenticationMethod": "string", "authenticationData": "binary", "payloadFormatIndicator": "byte", "messageExpiryInterval": "int32", <undefined: "string", "responseTopic": "string", "correlationData": "binary", "maximumQoS": "int8", "retainAvailable": "byte", "assignedClientIdentifier": "string", "reasonString": "string", "wildcardSubscriptionAvailable": "byte", "subscriptionIdentifiersAvailable": "byte", "sharedSubscriptionAvailable": "byte", "serverKeepAlive": "int16", "responseInformation": "string", "serverReference": "string", "topicAlias": "int16", "subscriptionIdentifier": "var"}
	r16 = "publish"
	Scope[547][2]["PUBLISH_HEADER"] = func_unknown_152327(r16)
	r16 = "subscribe"
	Scope[547][2]["SUBSCRIBE_HEADER"] = func_unknown_152327(r16)
	Scope[547][2]["SUBSCRIBE_OPTIONS_QOS_MASK"] = 3
	Scope[547][2]["SUBSCRIBE_OPTIONS_NL_MASK"] = 1
	Scope[547][2]["SUBSCRIBE_OPTIONS_NL_SHIFT"] = 2
	Scope[547][2]["SUBSCRIBE_OPTIONS_RAP_MASK"] = 1
	Scope[547][2]["SUBSCRIBE_OPTIONS_RAP_SHIFT"] = 3
	Scope[547][2]["SUBSCRIBE_OPTIONS_RH_MASK"] = 3
	Scope[547][2]["SUBSCRIBE_OPTIONS_RH_SHIFT"] = 4
	Scope[547][2]["SUBSCRIBE_OPTIONS_RH"] = [0, 16, 32]
	Scope[547][2]["SUBSCRIBE_OPTIONS_NL"] = 4
	Scope[547][2]["SUBSCRIBE_OPTIONS_RAP"] = 8
	Scope[547][2]["SUBSCRIBE_OPTIONS_QOS"] = [0, 1, 2]
	r16 = "unsubscribe"
	Scope[547][2]["UNSUBSCRIBE_HEADER"] = func_unknown_152327(r16)
	r17 = "unsuback"
	{"unsuback": <uninitialized_value, "puback": <uninitialized_value, "pubcomp": <uninitialized_value, "pubrel": <uninitialized_value, "pubrec": <uninitialized_value}["unsuback"] = func_unknown_152327(r17)
	r17 = "puback"
	{"unsuback": <uninitialized_value, "puback": <uninitialized_value, "pubcomp": <uninitialized_value, "pubrel": <uninitialized_value, "pubrec": <uninitialized_value}["puback"] = func_unknown_152327(r17)
	r17 = "pubcomp"
	{"unsuback": <uninitialized_value, "puback": <uninitialized_value, "pubcomp": <uninitialized_value, "pubrel": <uninitialized_value, "pubrec": <uninitialized_value}["pubcomp"] = func_unknown_152327(r17)
	r17 = "pubrel"
	{"unsuback": <uninitialized_value, "puback": <uninitialized_value, "pubcomp": <uninitialized_value, "pubrel": <uninitialized_value, "pubrec": <uninitialized_value}["pubrel"] = func_unknown_152327(r17)
	r17 = "pubrec"
	{"unsuback": <uninitialized_value, "puback": <uninitialized_value, "pubcomp": <uninitialized_value, "pubrel": <uninitialized_value, "pubrec": <uninitialized_value}["pubrec"] = func_unknown_152327(r17)
	Scope[547][2]["ACKS"] = {"unsuback": <uninitialized_value, "puback": <uninitialized_value, "pubcomp": <uninitialized_value, "pubrel": <uninitialized_value, "pubrec": <uninitialized_value}
	[0][0] = (Scope[547][2]["codes"]["suback"] << Scope[547][2]["CMD_SHIFT"])
	Scope[547][2]["SUBACK_HEADER"] = Scope[547][3]["from"]([0])
	Scope[547][2]["VERSION3"] = Scope[547][3]["from"]([3])
	Scope[547][2]["VERSION4"] = Scope[547][3]["from"]([4])
	Scope[547][2]["VERSION5"] = Scope[547][3]["from"]([5])
	Scope[547][2]["VERSION131"] = Scope[547][3]["from"]([131])
	Scope[547][2]["VERSION132"] = Scope[547][3]["from"]([132])
	Scope[547][2]["QOS"] = [0, 1, 2][<invalid-map:70616d](func_unknown_153227)
	[0, 0][0] = (Scope[547][2]["codes"]["pingreq"] << 4)
	{"pingreq": <uninitialized_value, "pingresp": <uninitialized_value, "disconnect": <uninitialized_value}["pingreq"] = Scope[547][3]["from"]([0, 0])
	[0, 0][0] = (Scope[547][2]["codes"]["pingresp"] << 4)
	{"pingreq": <uninitialized_value, "pingresp": <uninitialized_value, "disconnect": <uninitialized_value}["pingresp"] = Scope[547][3]["from"]([0, 0])
	[0, 0][0] = (Scope[547][2]["codes"]["disconnect"] << 4)
	{"pingreq": <uninitialized_value, "pingresp": <uninitialized_value, "disconnect": <uninitialized_value}["disconnect"] = Scope[547][3]["from"]([0, 0])
	Scope[547][2]["EMPTY"] = {"pingreq": <uninitialized_value, "pingresp": <uninitialized_value, "disconnect": <uninitialized_value}
	Scope[547][2]["MQTT5_PUBACK_PUBREC_CODES"] = {0: "Success", 16: "No matching subscribers", 128: "Unspecified error", 131: "Implementation specific error", 135: "Not authorized", 144: "Topic Name invalid", 145: "Packet identifier in use", 151: "Quota exceeded", 153: "Payload format invalid"}
	Scope[547][2]["MQTT5_PUBREL_PUBCOMP_CODES"] = {0: "Success", 146: "Packet Identifier not found"}
	Scope[547][2]["MQTT5_SUBACK_CODES"] = {0: "Granted QoS 0", 1: "Granted QoS 1", 2: "Granted QoS 2", 128: "Unspecified error", 131: "Implementation specific error", 135: "Not authorized", 143: "Topic Filter invalid", 145: "Packet Identifier in use", 151: "Quota exceeded", 158: "Shared Subscriptions not supported", 161: "Subscription Identifiers not supported", 162: "Wildcard Subscriptions not supported"}
	Scope[547][2]["MQTT5_UNSUBACK_CODES"] = {0: "Success", 17: "No subscription existed", 128: "Unspecified error", 131: "Implementation specific error", 135: "Not authorized", 143: "Topic Filter invalid", 145: "Packet Identifier in use"}
	Scope[547][2]["MQTT5_DISCONNECT_CODES"] = {0: "Normal disconnection", 4: "Disconnect with Will Message", 128: "Unspecified error", 129: "Malformed Packet", 130: "Protocol Error", 131: "Implementation specific error", 135: "Not authorized", 137: "Server busy", 139: "Server shutting down", 141: "Keep Alive timeout", 142: "Session taken over", 143: "Topic Filter invalid", 144: "Topic Name invalid", 147: "Receive Maximum exceeded", 148: "Topic Alias invalid", 149: "Packet too large", 150: "Message rate too high", 151: "Quota exceeded", 152: "Administrative action", 153: "Payload format invalid", 154: "Retain not supported", 155: "QoS not supported", 156: "Use another server", 157: "Server moved", 158: "Shared Subscriptions not supported", 159: "Connection rate exceeded", 160: "Maximum connect time", 161: "Subscription Identifiers not supported", 162: "Wildcard Subscriptions not supported"}
	Scope[547][2]["MQTT5_AUTH_CODES"] = {0: "Success", 24: "Continue authentication", 25: "Re-authenticate"}
	return undefined
}
function func_unknown_153227(a0)
{
	[0][0] = a0
	return Scope[547][3]["from"]([0])
}
function func_unknown_152327(a0)
{
	r0 = Scope[547]
	Scope[548][2] = a0
	return [0, 1, 2][<invalid-map:70616d](func_unknown_152349)
}
function func_unknown_152349(a0)
{
	r0 = Scope[548]
	Scope[549][2] = a0
	return [0, 1][<invalid-map:70616d](func_unknown_152362)
}
function func_unknown_152362(a0)
{
	r0 = Scope[549]
	Scope[550][2] = a0
	return [0, 1][<invalid-map:70616d](func_unknown_152375)
}
function func_unknown_152375(a0)
{
	r0 = Scope[547][3]["alloc"](1)
	r1 = r0["writeUInt8"]
	ACCU = Scope[550][2]
	r2 = r0
	if (Scope[550][2])
	{
		ACCU = Scope[547][2]["DUP_MASK"]
	}
	else
	{
		ACCU = 0
	}
	r3 = ((Scope[547][2]["codes"][Scope[548][2]] << Scope[547][2]["CMD_SHIFT"]) | ACCU)
	r3 = (r3 | (Scope[549][2] << Scope[547][2]["QOS_SHIFT"]))
	r3 = (r3 | a0)
	ACCU = r1(r3, 0, true)
	return r0
}
function func_unknown_149587()
{
	this["cmd"] = null
	this["retain"] = false
	this["qos"] = 0
	this["dup"] = false
	this["length"] = -1
	this["topic"] = null
	this["payload"] = null
	return undefined
}
function func_unknown_149378(a0)
{
	ACCU = a0 instanceof Scope[1][288]
	if (!a0 instanceof Scope[1][288])
	{
		ACCU = a0 instanceof Scope[1][287]
		if (!a0 instanceof Scope[1][287])
		{
			ACCU = Scope[1][288]["isBufferList"](a0)
		}
	}
	return ACCU
}
function func_unknown_149297(a0, a1)
{
	r0 = this["_bufs"]
	r0["length"] = 0
	this["length"] = 0
	ACCU = a1(a0)
	return undefined
}
function func_unknown_149160(a0)
{
	ACCU = Scope[1][286]["prototype"]["end"][<invalid-map:6c6c6163](this, a0)
	if (this["_callback"])
	{
		r0 = this["_callback"]
		r3 = this[<invalid-map:63696c73]
		r3 = r3()
		ACCU = r0(null, r3)
		this["_callback"] = null
		ACCU = null
	}
	return undefined
}
function func_unknown_149022(a0)
{
	if (!this["length"])
	{
		r0 = this[<invalid-map:68737570]
		return r0(null)
	}
	r3 = this["length"]
	a0 = <invalid-map:6874614d[<invalid-map:6e696d](a0, r3)
	r0 = this[<invalid-map:68737570]
	r2 = this[<invalid-map:63696c73]
	r2 = r2(0, a0)
	ACCU = r0(r2)
	r0 = this["consume"]
	ACCU = r0(a0)
	return undefined
}
function func_unknown_148938(a0, a1, a2)
{
	r0 = this["_appendBuffer"]
	ACCU = r0(a0)
	if (typeof(a2) == "function")
	{
		ACCU = a2()
	}
	return undefined
}
function func_unknown_148888(a0)
{
	ACCU = Scope[1][288]
	return new Scope[1][288](Scope[1][288])
}
function func_unknown_148407(a0)
{
	ACCU = !(a0 == null)
	if (!(a0 == null))
	{
		ACCU = a0[Scope[1][284]]
	}
	return ACCU
}
function func_unknown_148335(a0)
{
	ACCU = a0 instanceof Scope[1][285]
	if (!a0 instanceof Scope[1][285])
	{
		ACCU = Scope[1][285]["isBufferList"](a0)
	}
	return ACCU
}
function func_unknown_147778()
{
	r3 = Scope[1]
	Scope[551][2] = null
	Scope[551][2] = {"readDoubleBE": 8, "readDoubleLE": 8, "readFloatBE": 4, "readFloatLE": 4, "readBigInt64BE": 8, "readBigInt64LE": 8, "readBigUInt64BE": 8, "readBigUInt64LE": 8, "readInt32BE": 4, "readInt32LE": 4, "readUInt32BE": 4, "readUInt32LE": 4, "readInt16BE": 2, "readInt16LE": 2, "readUInt16BE": 2, "readUInt16LE": 2, "readInt8": 1, "readUInt8": 1, "readIntBE": null, "readIntLE": null, "readUIntBE": null, "readUIntLE": null}
	if (!Scope[551][2] == undefined)
	{
		r4 = Generator(ToObject(Scope[551][2]))
		r8 = 0
		while (true)
		{
			//JumpIfForInDone
			if (r4.next().value == undefined) continue
			r0 = r4.next().value
			r2 = r4.next().value
			ACCU = func_unknown_148146(r0)
			ACCU = GeneratorStep(r8)
		}
	}
	return undefined
}
function func_unknown_148146(a0)
{
	r0 = Scope[551]
	Scope[552][2] = a0
	if (Scope[551][2][Scope[552][2]] == null)
	{
		Scope[1][285]["prototype"][Scope[552][2]] = func_unknown_148186
		ACCU = func_unknown_148186
	}
	else
	{
		Scope[1][285]["prototype"][Scope[552][2]] = func_unknown_148250
		ACCU = func_unknown_148250
	}
	return undefined
}
function func_unknown_148250(a0)
{
	ACCU = a0
	if (a0 == undefined)
	{
		ACCU = 0
	}
	else
	{
		ACCU = a0
	}
	r0 = ACCU
	r2 = this[<invalid-map:63696c73]
	r5 = (r0 + Scope[551][2][Scope[552][2]])
	r2 = r2(r0, r5)
	r1 = r2[Scope[552][2]]
	return r1(0)
}
function func_unknown_148186(a0, a1)
{
	r1 = this[<invalid-map:63696c73]
	r4 = (a0 + a1)
	r1 = r1(a0, r4)
	r0 = r1[Scope[552][2]]
	return r0(0, a1)
}
function func_unknown_147658(a0, a1)
{
	r1 = this["length"]
	r1 = (r1 - a0)
	if (r1 < a1["length"])
	{
		return false
	}
	r0 = 0
	while (true)
	{
		if (!r0 < a1["length"]) break
		r1 = this["get"]
		r3 = (a0 + r0)
		r1 = r1(r3)
		if (r1 === a1[r0]) continue
		return false
		r0++
		r0 = r0
	}
	return true
}
function func_unknown_146795(a0, a1, a2)
{
	if (a2 === undefined)
	{
		if (typeof(a1) == "string")
		{
			a2 = a1
			a1 = undefined
		}
	}
	if (typeof(a0) == "function")
		|| (Array[<invalid-map:72417369](a0))
	{
		r7 = "The \"value\" argument must be one of type string, Buffer, BufferList, or Uint8Array."
		ACCU = TypeError
		throw new TypeError(r7)
	}
	if (typeof(a0) == "number")
	{
		[0][0] = a0
		a0 = Scope[1][283]["from"]([0])
	}
	else
	{
		if (typeof(a0) == "string")
		{
			a0 = Scope[1][283]["from"](a0, a2)
		}
		else
		{
			r6 = this["_isBufferList"]
			if (r6(a0))
			{
				r6 = a0[<invalid-map:63696c73]
				a0 = r6()
			}
			else
			{
				r8 = a0["buffer"]
				if (Array[<invalid-map:72417369](r8))
				{
					r8 = a0["buffer"]
					r9 = a0["byteOffset"]
					r10 = a0["byteLength"]
					a0 = Scope[1][283]["from"](r8, r9, r10)
				}
				else
				{
					if (!Scope[1][283]["isBuffer"](a0))
					{
						a0 = Scope[1][283]["from"](a0)
					}
				}
			}
		}
	}
	ACCU = a1
	if (!a1)
	{
		ACCU = 0
	}
	r7 = ACCU
	a1 = Number(r7)
	if (<invalid-map:614e7369(a1))
	{
		a1 = 0
	}
	if (a1 < 0)
	{
		r6 = this["length"]
		a1 = (r6 + a1)
	}
	if (a1 < 0)
	{
		a1 = 0
	}
	r6 = a0["length"]
	if (r6 === 0)
	{
		ACCU = a1 > this["length"]
		if (a1 > this["length"])
		{
			ACCU = this["length"]
		}
		else
		{
			ACCU = a1
		}
		return ACCU
	}
	r6 = this["_offset"]
	r0 = r6(a1)
	r1 = r0[0]
	r2 = r0[1]
	while (true)
	{
		r7 = this["_bufs"]
		if (!r1 < r7["length"]) break
		r6 = this["_bufs"]
		r3 = r6[r1]
		while (true)
		{
			if (!r2 < r3["length"]) break
			r6 = r3["length"]
			r6 = (r6 - r2)
			if (r6 >= a0["length"])
			{
				r6 = r3[<invalid-map:65646e69]
				r5 = r6(a0, r2)
				if (!r5 === -1)
				{
					r6 = this["_reverseOffset"]
					[0, 0][0] = r1
					[0, 0][1] = r5
					return r6([0, 0])
				}
				r6 = r3["length"]
				r2 = ((r6 - a0["length"]) + 1)
				continue
			}
			r6 = this["_reverseOffset"]
			[0, 0][0] = r1
			[0, 0][1] = r2
			r4 = r6([0, 0])
			r6 = this["_match"]
			if (!r6(r4, a0)) continue
			return r4
			r2++
			r2 = r2
		}
		r2 = 0
		r1++
		r1 = r1
	}
	return -1
}
function func_unknown_146720(a0)
{
	r1 = this["_bufs"]
	r0 = r1[<invalid-map:68737570]
	ACCU = r0(a0)
	r1 = this["length"]
	this["length"] = (r1 + a0["length"])
	return undefined
}
function func_unknown_146339(a0)
{
	if (a0 == null)
	{
		return this
	}
	if (a0["buffer"])
	{
		r2 = this["_appendBuffer"]
		r6 = a0["buffer"]
		r7 = a0["byteOffset"]
		r8 = a0["byteLength"]
		r4 = Scope[1][283]["from"](r6, r7, r8)
		ACCU = r2(r4)
	}
	else
	{
		if (Array[<invalid-map:72417369](a0))
		{
			r1 = 0
			while (true)
			{
				if (!r1 < a0["length"]) break
				r2 = this[<undefined]
				r4 = a0[r1]
				ACCU = r2(r4)
				r1++
				r1 = r1
			}
		}
		else
		{
			r2 = this["_isBufferList"]
			if (r2(a0))
			{
				r0 = 0
				while (true)
				{
					r3 = a0["_bufs"]
					if (!r0 < r3["length"]) break
					r2 = this[<undefined]
					r4 = a0["_bufs"]
					r4 = r4[r0]
					ACCU = r2(r4)
					r0++
					r0 = r0
				}
			}
			else
			{
				if (typeof(a0) == "number")
				{
					r2 = a0["toString"]
					a0 = r2()
				}
				r2 = this["_appendBuffer"]
				r4 = Scope[1][283]["from"](a0)
				ACCU = r2(r4)
			}
		}
	}
	return this
}
function func_unknown_146218()
{
	r2 = this["_new"]
	r0 = r2()
	r1 = 0
	while (true)
	{
		r3 = this["_bufs"]
		if (!r1 < r3["length"]) break
		r2 = r0[<undefined]
		r4 = this["_bufs"]
		r4 = r4[r1]
		ACCU = r2(r4)
		r1++
		r1 = r1
	}
	return r0
}
function func_unknown_145926(a0)
{
	a0 = <invalid-map:6874614d["trunc"](a0)
	if (Number[<invalid-map:614e7369](a0))
		|| (a0 <= 0)
	{
		return this
	}
	while (true)
	{
		r0 = this["_bufs"]
		if (!r0["length"]) break
		r1 = this["_bufs"]
		r1 = r1[0]
		if (a0 >= r1["length"])
		{
			r1 = this["_bufs"]
			r1 = r1[0]
			r0 = a0
			a0 = (a0 - r1["length"])
			r1 = this["length"]
			r2 = this["_bufs"]
			r2 = r2[0]
			this["length"] = (r1 - r2["length"])
			r1 = this["_bufs"]
			r0 = r1[<invalid-map:66696873]
			ACCU = r0()
			continue
		}
		r0 = this["_bufs"]
		r3 = this["_bufs"]
		r3 = r3[0]
		r2 = r3[<invalid-map:63696c73]
		r0[0] = r2(a0)
		r1 = this["length"]
		this["length"] = (r1 - a0)
		break
	}
	return this
}
function func_unknown_145853(a0, a1, a2)
{
	r1 = this[<invalid-map:63696c73]
	r1 = r1(a1, a2)
	r0 = r1["toString"]
	return r0(a0)
}
function func_unknown_145515(a0, a1)
{
	ACCU = a0
	if (!a0)
	{
		ACCU = 0
	}
	a0 = ACCU
	ACCU = typeof(a1) == "number"
	if (!typeof(a1) == "number")
	{
		ACCU = this["length"]
	}
	else
	{
		ACCU = a1
	}
	a1 = ACCU
	if (a0 < 0)
	{
		r3 = a0
		a0 = (a0 + this["length"])
	}
	if (a1 < 0)
	{
		r3 = a1
		a1 = (a1 + this["length"])
	}
	if (a0 === a1)
	{
		r3 = this["_new"]
		return r3()
	}
	r3 = this["_offset"]
	r0 = r3(a0)
	r3 = this["_offset"]
	r1 = r3(a1)
	r4 = this["_bufs"]
	r3 = r4[<invalid-map:63696c73]
	r5 = r0[0]
	r6 = (r1[0] + 1)
	r2 = r3(r5, r6)
	r3 = r1[1]
	if (r3 === 0)
	{
		r3 = r2[<invalid-map:706f70]
		ACCU = r3()
	}
	else
	{
		r4 = (r2["length"] - 1)
		r6 = r2[(r2["length"] - 1)]
		r5 = r6[<invalid-map:63696c73]
		r8 = r1[1]
		ACCU = r5(0, r8)
		r5 = r5(0, r8)
		r2[r4] = ACCU
		ACCU = r5
	}
	r3 = r0[1]
	if (!(r3 === 0))
	{
		r6 = r2[0]
		r5 = r6[<invalid-map:63696c73]
		r7 = r0[1]
		ACCU = r5(r7)
		r5 = r5(r7)
		r2[0] = ACCU
		ACCU = r5
	}
	r3 = this["_new"]
	return r3(r2)
}
function func_unknown_144743(a0, a1, a2, a3)
{
	ACCU = !(typeof(a2) == "number")
	if (!!(typeof(a2) == "number"))
	{
		ACCU = a2 < 0
	}
	if (ACCU)
	{
		a2 = 0
	}
	ACCU = !(typeof(a3) == "number")
	if (!!(typeof(a3) == "number"))
	{
		ACCU = a3 > this["length"]
	}
	if (ACCU)
	{
		a3 = this["length"]
	}
	if (a2 >= this["length"])
		|| (a3 <= 0)
	{
		ACCU = a0
		if (!a0)
		{
			ACCU = Scope[1][283]["alloc"](0)
		}
		return ACCU
	}
	//ToBoolean
	r0 = a0
	r9 = this["_offset"]
	r1 = r9(a2)
	r2 = (a3 - a2)
	r3 = (a3 - a2)
	ACCU = r0
	if (r0)
	{
		ACCU = a1
	}
	if (!ACCU)
	{
		ACCU = 0
	}
	r4 = ACCU
	r5 = r1[1]
	if (a2 === 0)
	{
		if (a3 === this["length"])
		{
			if (!r0)
			{
				r9 = this["_bufs"]
				r9 = r9["length"]
				ACCU = r9 === 1
				if (r9 === 1)
				{
					r9 = this["_bufs"]
					ACCU = r9[0]
				}
				else
				{
					r11 = this["_bufs"]
					r12 = this["length"]
					ACCU = Scope[1][283][<invalid-map:636e6f63](r11, r12)
				}
				return ACCU
			}
			r8 = 0
			while (true)
			{
				r10 = this["_bufs"]
				if (!r8 < r10["length"]) break
				r10 = this["_bufs"]
				r10 = r10[r8]
				r9 = r10["copy"]
				ACCU = r9(a0, r4)
				r10 = this["_bufs"]
				r10 = r10[r8]
				r9 = r4
				r4 = (r4 + r10["length"])
				r8++
				r8 = r8
			}
			return a0
		}
	}
	r10 = this["_bufs"]
	r10 = r10[r1[0]]
	r10 = r10["length"]
	if (r3 <= (r10 - r5))
	{
		ACCU = r0
		if (r0)
		{
			r10 = this["_bufs"]
			r10 = r10[r1[0]]
			r9 = r10["copy"]
			r14 = (r5 + r3)
			r11 = a0
			r12 = a1
			r13 = r5
			ACCU = r9(r11, r12, r13, r14)
		}
		else
		{
			r10 = this["_bufs"]
			r10 = r10[r1[0]]
			r9 = r10[<invalid-map:63696c73]
			r12 = (r5 + r3)
			ACCU = r9(r5, r12)
		}
		return ACCU
	}
	if (!r0)
	{
		a0 = Scope[1][283]["allocUnsafe"](r2)
	}
	r6 = r1[0]
	while (true)
	{
		r10 = this["_bufs"]
		if (!r6 < r10["length"]) break
		r9 = this["_bufs"]
		r9 = r9[r6]
		r9 = r9["length"]
		r7 = (r9 - r5)
		if (r3 > r7)
		{
			r10 = this["_bufs"]
			r10 = r10[r6]
			r9 = r10["copy"]
			r11 = a0
			r12 = r4
			r13 = r5
			ACCU = r9(r11, r12, r13)
			r9 = r4
			r4 = (r4 + r7)
		}
		else
		{
			r10 = this["_bufs"]
			r10 = r10[r6]
			r9 = r10["copy"]
			r14 = (r5 + r3)
			r11 = a0
			r12 = r4
			r13 = r5
			ACCU = r9(r11, r12, r13, r14)
			r9 = r4
			r4 = (r4 + r7)
			break
		}
		r9 = r3
		r3 = (r3 - r7)
		if (!r5) continue
		r5 = 0
		r6++
		r6 = r6
	}
	r9 = a0["length"]
	ACCU = r9 > r4
	if (r9 > r4)
	{
		r9 = a0[<invalid-map:63696c73]
		ACCU = r9(0, r4)
	}
	else
	{
		ACCU = a0
	}
	return ACCU
}
function func_unknown_144597(a0, a1)
{
	if (typeof(a0) == "number")
	{
		if (a0 < 0)
		{
			r0 = a0
			a0 = (a0 + this["length"])
		}
	}
	if (typeof(a1) == "number")
	{
		if (a1 < 0)
		{
			r0 = a1
			a1 = (a1 + this["length"])
		}
	}
	r0 = this["copy"]
	r1 = this
	r4 = a0
	r5 = a1
	return r0(null, 0, r4, r5)
}
function func_unknown_144482(a0)
{
	if (a0 > this["length"])
		|| (a0 < 0)
	{
		return undefined
	}
	r1 = this["_offset"]
	r0 = r1(a0)
	r1 = this["_bufs"]
	r1 = r1[r0[0]]
	return r1[r0[1]]
}
function func_unknown_144375(a0)
{
	r0 = a0[0]
	r1 = a0[1]
	r2 = 0
	while (true)
	{
		if (!r2 < r0) break
		r4 = this["_bufs"]
		r4 = r4[r2]
		r3 = r1
		r1 = (r1 + r4["length"])
		r2++
		r2 = r2
	}
	return r1
}
function func_unknown_144186(a0)
{
	if (a0 === 0)
	{
		return [0, 0]
	}
	r0 = 0
	r1 = 0
	while (true)
	{
		r4 = this["_bufs"]
		if (!r1 < r4["length"]) break
		r4 = this["_bufs"]
		r4 = r4[r1]
		r2 = (r0 + r4["length"])
		if (!a0 < r2)
		{
			r4 = this["_bufs"]
			if (!r1 === (r4["length"] - 1)) continue
		}
		[0, 0][0] = r1
		[0, 0][1] = (a0 - r0)
		return [0, 0]
		r0 = r2
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_144135(a0)
{
	ACCU = Scope[1][285]
	return new Scope[1][285](Scope[1][285])
}
function func_unknown_144016(a0)
{
	r2 = this
	ACCU = Object["defineProperty"](r2, Scope[1][284], {"value": <true})
	this["_bufs"] = []
	this["length"] = 0
	if (a0)
	{
		r0 = this[<undefined]
		ACCU = r0(a0)
	}
	return undefined
}
function func_unknown_141899(a0)
{
	if (Scope[1][25])
		&& (process["env"]["READABLE_STREAM"] === "disable")
	{
		r3 = Scope[1]
		Scope[553][2] = null
		Scope[553][2] = Scope[1][25]["promises"]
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
		{"configurable": <true, "enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_142555
		ACCU = Object["defineProperty"](Scope[1][25], r7, {"configurable": <true, "enumerable": <true, "get": <uninitialized_value})
		r4 = a0[<invalid-map:6f707865]
		r4["Stream"] = Scope[1][25]["Stream"]
		ACCU = Scope[1]
	}
	else
	{
		r4 = Scope[1]
		Scope[554][2] = null
		r1 = Scope[1][280]()
		Scope[554][2] = Scope[1][278]()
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
		{"configurable": <true, "enumerable": <true, "get": <uninitialized_value}["get"] = func_unknown_143258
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
function func_unknown_143258()
{
	return Scope[554][2]
}
function func_unknown_142555()
{
	return Scope[553][2]
}
function func_unknown_65672()
{
	r1 = Scope[1][212](this)
	ACCU = Scope[1][209](r1)
	return undefined
}
function func_unknown_65648()
{
	return Scope[1][212](this)
}
function func_unknown_65617()
{
	r3 = Scope[1][208]()
	ACCU = Scope[1][211]["set"](this, r3)
	return undefined
}
function func_unknown_64995()
{
	r0 = Scope[1][210]["get"](this)
	if (!typeof(Scope[1][210]["get"](this)) == "boolean")
	{
		r2 = "Expected 'this' to be an 'AbortSignal' object, but got"
		ACCU = this
		if (this == null)
		{
			ACCU = "null"
		}
		else
		{
			ACCU = typeof(this)
		}
		r2 = (r2 + String(ACCU))
		ACCU = TypeError
		throw new TypeError(r2)
	}
	return r0
}
function func_unknown_64907()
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
	r4 = "AbortSignal cannot be constructed directly"
	ACCU = TypeError
	throw new TypeError(r4)
}
function func_unknown_64112(a0)
{
	if (a0 == null)
		|| (!typeof(a0["type"]) == "string")
	{
		r6 = "\"event.type\" should be a string."
		ACCU = TypeError
		throw new TypeError(r6)
	}
	r0 = Scope[1][202](this)
	r1 = a0["type"]
	r5 = r0["get"]
	r2 = r5(r1)
	if (r5(r1) == null)
	{
		return true
	}
	r3 = Scope[1][192](this, a0)
	r4 = null
	while (true)
	{
		if (r2 == null) break
		if (r2["once"])
		{
			if (!r4 == null)
			{
				r6 = r2["next"]
				r4["next"] = r2["next"]
				ACCU = r6
			}
			else
			{
				if (!r2["next"] == null)
				{
					r5 = r0["set"]
					r8 = r2["next"]
					ACCU = r5(r1, r8)
				}
				else
				{
					r5 = r0[<invalid-map:656c6564]
					ACCU = r5(r1)
				}
			}
		}
		else
		{
			r4 = r2
			ACCU = r4
		}
		ACCU = r2["passive"]
		r6 = r3
		if (r2["passive"])
		{
			ACCU = r2["listener"]
		}
		else
		{
			ACCU = null
		}
		r7 = ACCU
		ACCU = Scope[1][196](r6, r7)
		if (typeof(r2["listener"]) == "function")
		{
			try
			{
				r7 = r2["listener"]
				r6 = r7[<invalid-map:6c6c6163]
				ACCU = r6(this, r3)
			}
			catch
			{
				ACCU = null
				ACCU = <context>
			}
		}
		else
		{
			r6 = r2["listenerType"]
			if (!(r6 === Scope[1][200]))
			{
				r6 = r2["listener"]
				if (typeof(r6["handleEvent"]) == "function")
				{
					r7 = r2["listener"]
					r6 = r7["handleEvent"]
					ACCU = r6(r3)
				}
			}
		}
		if (!Scope[1][193](r3)) continue
		break
		r2 = r2["next"]
	}
	ACCU = Scope[1][196](r3, null)
	ACCU = Scope[1][194](r3, 0)
	ACCU = Scope[1][195](r3, null)
	return !(r3["defaultPrevented"])
}
function func_unknown_63861(a0, a1, a2)
{
	if (a1 == null)
	{
		return undefined
	}
	r0 = Scope[1][202](this)
	ACCU = Scope[1][201](a2)
	if (Scope[1][201](a2))
	{
		ACCU = a2["capture"]
		//ToBoolean
	}
	else
	{
		ACCU = a2
		//ToBoolean
	}
	if (ACCU)
	{
		ACCU = Scope[1][198]
	}
	else
	{
		ACCU = Scope[1][199]
	}
	r1 = ACCU
	r2 = null
	r4 = r0["get"]
	r3 = r4(a0)
	while (true)
	{
		if (r3 == null) break
		r4 = r3["listener"]
		if (!r4 === a1) continue
		r4 = r3["listenerType"]
		if (!r4 === r1) continue
		if (!r2 == null)
		{
			r5 = r3["next"]
			r2["next"] = r3["next"]
			ACCU = r5
		}
		else
		{
			if (!r3["next"] == null)
			{
				r4 = r0["set"]
				r7 = r3["next"]
				ACCU = r4(a0, r7)
			}
			else
			{
				r4 = r0[<invalid-map:656c6564]
				ACCU = r4(a0)
			}
		}
		return undefined
		r2 = r3
		r3 = r2["next"]
	}
	return undefined
}
function func_unknown_63440(a0, a1, a2)
{
	if (a1 == null)
	{
		return undefined
	}
	if (!typeof(a1) == "function")
	{
		if (!Scope[1][201](a1))
		{
			r7 = "'listener' should be a function or an object."
			ACCU = TypeError
			throw new TypeError(r7)
		}
	}
	r0 = Scope[1][202](this)
	ACCU = Scope[1][201](a2)
	r1 = Scope[1][201](a2)
	if (Scope[1][201](a2))
	{
		ACCU = a2["capture"]
		//ToBoolean
	}
	else
	{
		ACCU = a2
		//ToBoolean
	}
	if (ACCU)
	{
		ACCU = Scope[1][198]
	}
	else
	{
		ACCU = Scope[1][199]
	}
	r2 = ACCU
	{"listener": <uninitialized_value, "listenerType": <uninitialized_value, "passive": <uninitialized_value, "once": <uninitialized_value, "next": null}["listener"] = a1
	{"listener": <uninitialized_value, "listenerType": <uninitialized_value, "passive": <uninitialized_value, "once": <uninitialized_value, "next": null}["listenerType"] = r2
	ACCU = r1
	if (r1)
	{
		ACCU = a2["passive"]
		//ToBoolean
	}
	{"listener": <uninitialized_value, "listenerType": <uninitialized_value, "passive": <uninitialized_value, "once": <uninitialized_value, "next": null}["passive"] = ACCU
	ACCU = r1
	if (r1)
	{
		ACCU = a2["once"]
		//ToBoolean
	}
	{"listener": <uninitialized_value, "listenerType": <uninitialized_value, "passive": <uninitialized_value, "once": <uninitialized_value, "next": null}["once"] = ACCU
	r6 = r0["get"]
	r4 = r6(a0)
	if (r6(a0) == undefined)
	{
		r6 = r0["set"]
		ACCU = r6(a0, {"listener": <uninitialized_value, "listenerType": <uninitialized_value, "passive": <uninitialized_value, "once": <uninitialized_value, "next": null})
		return undefined
	}
	r5 = null
	while (true)
	{
		if (r4 == null) break
		r6 = r4["listener"]
		if (!r6 === a1) continue
		r6 = r4["listenerType"]
		if (!r6 === r2) continue
		return undefined
		r5 = r4
		r4 = r5["next"]
	}
	r5["next"] = {"listener": <uninitialized_value, "listenerType": <uninitialized_value, "passive": <uninitialized_value, "once": <uninitialized_value, "next": null}
	return undefined
}
