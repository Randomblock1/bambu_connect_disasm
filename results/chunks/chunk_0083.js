function func_unknown_174843(a0)
{
	r1 = "_parseByType: type: %s"
	ACCU = Scope[1][299](r1, a0)
	r0 = a0
	CASE_1 = r0 === "int8"
	CASE_2 = r0 === "int16"
	CASE_3 = r0 === "int32"
	CASE_4 = r0 === "var"
	CASE_5 = r0 === "string"
	CASE_6 = r0 === "pair"
	CASE_7 = r0 === "binary"
	switch ()
	case a0 === "byte":
	{
		r0 = this["_parseByte"]
		r0 = r0()
		return !(r0 === 0)
	}
	case CASE_1:
	{
		r0 = this["_parseByte"]
		return r0()
	}
	case CASE_2:
	{
		r0 = this["_parseNum"]
		return r0()
	}
	case CASE_3:
	{
		r0 = this["_parse4ByteNum"]
		return r0()
	}
	case CASE_4:
	{
		r0 = this["_parseVarByteNum"]
		return r0()
	}
	case CASE_5:
	{
		r0 = this["_parseString"]
		return r0()
	}
	case CASE_6:
	{
		r0 = this["_parseStringPair"]
		return r0()
	}
	case CASE_7:
	{
		r0 = this["_parseBuffer"]
		return r0()
	}
	default:
	{}
	return undefined
}
function func_unknown_174705()
{
	r0 = undefined
	r1 = this["_pos"]
	r2 = this["_list"]
	if (r1 < r2["length"])
	{
		r2 = this["_list"]
		r1 = r2["readUInt8"]
		r3 = this["_pos"]
		r0 = r1(r3)
		r2 = Number(this["_pos"])
		Number(this["_pos"])++
		r3 = Number(this["_pos"])
		this["_pos"] = Number(this["_pos"])
		ACCU = r2
	}
	r2 = "_parseByte: result: %o"
	ACCU = Scope[1][299](r2, r0)
	return r0
}
function func_unknown_174244(a0)
{
	r8 = "_parseVarByteNum"
	ACCU = Scope[1][299](r8)
	r1 = 0
	r2 = 1
	r3 = 0
	r4 = false
	r5 = undefined
	ACCU = this["_pos"]
	if (this["_pos"])
	{
		ACCU = this["_pos"]
	}
	else
	{
		ACCU = 0
	}
	r6 = ACCU
	while (true)
	{
		if (!r1 < r0) break
		r7 = (r6 + r1)
		r8 = this["_list"]
		if (!r7 < r8["length"]) break
		r8 = this["_list"]
		r7 = r8["readUInt8"]
		r10 = Number(r1)
		Number(r1)++
		r1 = Number(r1)
		r9 = (r6 + r10)
		r5 = r7(r9)
		r7 = r3
		r3 = (r3 + (r2 * (r5 & Scope[1][298]["VARBYTEINT_MASK"])))
		r2 = (r2 * 128)
		if (!(r5 & Scope[1][298]["VARBYTEINT_FIN_MASK"]))
		{
			r4 = true
			break
		}
		r7 = this["_list"]
		r7 = r7["length"]
		if (!r7 <= r1) continue
		break
	}
	if (!(r4))
	{
		if (r1 === 4)
		{
			r7 = this["_list"]
			r7 = r7["length"]
			if (r7 >= r1)
			{
				r7 = this["_emitError"]
				r10 = "Invalid variable byte integer"
				ACCU = Error
				r9 = new Error(r10)
				ACCU = r7(r9)
			}
		}
	}
	if (r6)
	{
		r8 = this["_pos"]
		r9 = (r8 + r1)
		this["_pos"] = (r8 + r1)
		ACCU = r9
	}
	if (r4)
	{
		if (a0)
		{
			{"bytes": <uninitialized_value, "value": <uninitialized_value}["bytes"] = r1
			{"bytes": <uninitialized_value, "value": <uninitialized_value}["value"] = r3
			r4 = {"bytes": <uninitialized_value, "value": <uninitialized_value}
			ACCU = {"bytes": <uninitialized_value, "value": <uninitialized_value}
		}
		else
		{
			r4 = r3
			ACCU = r4
		}
	}
	else
	{
		r4 = false
	}
	r8 = "_parseVarByteNum: result: %o"
	ACCU = Scope[1][299](r8, r4)
	return r4
}
function func_unknown_174083()
{
	r1 = this["_list"]
	r1 = r1["length"]
	r1 = (r1 - this["_pos"])
	if (r1 < 4)
	{
		return -1
	}
	r2 = this["_list"]
	r1 = r2["readUInt32BE"]
	r3 = this["_pos"]
	r0 = r1(r3)
	this["_pos"] = (this["_pos"] + 4)
	r2 = "_parse4ByteNum: result: %s"
	ACCU = Scope[1][299](r2, r0)
	return r0
}
function func_unknown_173929()
{
	r1 = this["_list"]
	r1 = r1["length"]
	r1 = (r1 - this["_pos"])
	if (r1 < 2)
	{
		return -1
	}
	r2 = this["_list"]
	r1 = r2["readUInt16BE"]
	r3 = this["_pos"]
	r0 = r1(r3)
	this["_pos"] = (this["_pos"] + 2)
	r2 = "_parseNum: result: %s"
	ACCU = Scope[1][299](r2, r0)
	return r0
}
function func_unknown_173720()
{
	r3 = this["_parseNum"]
	r0 = r3()
	r1 = (r0 + this["_pos"])
	if (r0 === -1)
	r4 = this["_list"]
		|| (r1 > r4["length"])
	r4 = this["packet"]
		|| (r1 > r4["length"])
	{
		return null
	}
	r4 = this["_list"]
	r3 = r4[<invalid-map:63696c73]
	r5 = this["_pos"]
	r2 = r3(r5, r1)
	r4 = this["_pos"]
	this["_pos"] = (r4 + r0)
	r4 = "_parseBuffer: result: %o"
	ACCU = Scope[1][299](r4, r2)
	return r2
}
function func_unknown_173622()
{
	r1 = "_parseStringPair"
	ACCU = Scope[1][299](r1)
	r1 = this["_parseString"]
	{"name": <uninitialized_value, "value": <uninitialized_value}["name"] = r1()
	r1 = this["_parseString"]
	{"name": <uninitialized_value, "value": <uninitialized_value}["value"] = r1()
	return {"name": <uninitialized_value, "value": <uninitialized_value}
}
function func_unknown_173395(a0)
{
	r3 = this["_parseNum"]
	r0 = r3()
	r1 = (r0 + this["_pos"])
	if (r0 === -1)
	r4 = this["_list"]
		|| (r1 > r4["length"])
	r4 = this["packet"]
		|| (r1 > r4["length"])
	{
		return null
	}
	r4 = this["_list"]
	r3 = r4["toString"]
	r5 = "utf8"
	r6 = this["_pos"]
	r7 = r1
	r2 = r3(r5, r6, r7)
	r4 = this["_pos"]
	this["_pos"] = (r4 + r0)
	r4 = "_parseString: result: %s"
	ACCU = Scope[1][299](r4, r2)
	return r2
}
function func_unknown_173187()
{
	r0 = this["packet"]
	r2 = this["_parseNum"]
	r0["messageId"] = r2()
	ACCU = r0["messageId"]
	if (r0["messageId"] == null)
	{
		r1 = this["_emitError"]
		r4 = "Cannot parse messageId"
		ACCU = Error
		r3 = new Error(r4)
		ACCU = r1(r3)
		ACCU = false
	}
	else
	{
		r2 = "_parseMessageId: packet.messageId %d"
		r3 = r0["messageId"]
		ACCU = Scope[1][299](r2, r3)
		ACCU = true
	}
	return ACCU
}
function func_unknown_172751()
{
	r3 = "_parseAuth"
	ACCU = Scope[1][299](r3)
	r0 = this["packet"]
	r2 = this["settings"]
	r2 = r2["protocolVersion"]
	if (!r2 === 5)
	{
		r2 = this["_emitError"]
		r5 = "Not supported auth packet for this version MQTT"
		ACCU = Error
		r4 = new Error(r5)
		return r2(r4)
	}
	r3 = this["_parseByte"]
	r0["reasonCode"] = r3()
	if (!Scope[1][298]["MQTT5_AUTH_CODES"][r0["reasonCode"]])
	{
		r2 = this["_emitError"]
		r5 = "Invalid auth reason code"
		ACCU = Error
		r4 = new Error(r5)
		return r2(r4)
	}
	r2 = this["_parseProperties"]
	r1 = r2()
	r2 = Object[<invalid-map:4f746567](r1)
	if (r2["length"])
	{
		r0["properties"] = r1
		ACCU = r1
	}
	r3 = "_parseAuth: result: true"
	ACCU = Scope[1][299](r3)
	return true
}
function func_unknown_172354()
{
	r0 = this["packet"]
	r3 = "_parseDisconnect"
	ACCU = Scope[1][299](r3)
	r2 = this["settings"]
	r2 = r2["protocolVersion"]
	if (r2 === 5)
	{
		r2 = this["_list"]
		r2 = r2["length"]
		if (r2 > 0)
		{
			r3 = this["_parseByte"]
			r0["reasonCode"] = r3()
			if (!Scope[1][298]["MQTT5_DISCONNECT_CODES"][r0["reasonCode"]])
			{
				r2 = this["_emitError"]
				r5 = "Invalid disconnect reason code"
				ACCU = Error
				r4 = new Error(r5)
				ACCU = r2(r4)
			}
		}
		else
		{
			r0["reasonCode"] = 0
			ACCU = 0
		}
		r2 = this["_parseProperties"]
		r1 = r2()
		r2 = Object[<invalid-map:4f746567](r1)
		if (r2["length"])
		{
			r0["properties"] = r1
			ACCU = r1
		}
	}
	r3 = "_parseDisconnect result: true"
	ACCU = Scope[1][299](r3)
	return true
}
function func_unknown_171617()
{
	r3 = "_parseConfirmation: packet.cmd: `%s`"
	r4 = this["packet"]
	r4 = r4["cmd"]
	ACCU = Scope[1][299](r3, r4)
	r0 = this["packet"]
	r2 = this["_parseMessageId"]
	ACCU = r2()
	r2 = this["settings"]
	r2 = r2["protocolVersion"]
	if (r2 === 5)
	{
		r2 = r0["length"]
		if (r2 > 2)
		{
			r3 = this["_parseByte"]
			r0["reasonCode"] = r3()
			r2 = this["packet"]
			r2 = r2["cmd"]
			CASE_2 = r2 === "pubrel"
			CASE_3 = r2 === "pubcomp"
			switch ()
			case r2 === "puback":
			case r2 === "pubrec":
			{
				if (!Scope[1][298]["MQTT5_PUBACK_PUBREC_CODES"][r0["reasonCode"]])
				{
					r2 = this["_emitError"]
					r5 = "Invalid"
					r6 = this["packet"]
					r5 = (r5 + r6["cmd"])
					r5 = (r5 + " reason code")
					ACCU = Error
					r4 = new Error(r5)
					return r2(r4)
				}
				break
			}
			case CASE_2:
			case CASE_3:
			{
				if (!Scope[1][298]["MQTT5_PUBREL_PUBCOMP_CODES"][r0["reasonCode"]])
				{
					r2 = this["_emitError"]
					r5 = "Invalid"
					r6 = this["packet"]
					r5 = (r5 + r6["cmd"])
					r5 = (r5 + " reason code")
					ACCU = Error
					r4 = new Error(r5)
					return r2(r4)
				}
			}
			default:
			{}
			r3 = "_parseConfirmation: packet.reasonCode `%d`"
			r4 = r0["reasonCode"]
			ACCU = Scope[1][299](r3, r4)
		}
		else
		{
			r0["reasonCode"] = 0
		}
		r2 = r0["length"]
		if (r2 > 3)
		{
			r2 = this["_parseProperties"]
			r1 = r2()
			r2 = Object[<invalid-map:4f746567](r1)
			if (r2["length"])
			{
				r0["properties"] = r1
				ACCU = r1
			}
		}
	}
	return true
}
function func_unknown_170870()
{
	r4 = "_parseUnsuback"
	ACCU = Scope[1][299](r4)
	r0 = this["packet"]
	r3 = this["_parseMessageId"]
	if (!r3())
	{
		r3 = this["_emitError"]
		r6 = "Cannot parse messageId"
		ACCU = Error
		r5 = new Error(r6)
		return r3(r5)
	}
	r3 = this["settings"]
	r3 = r3["protocolVersion"]
	if (r3 === 3)
	r3 = this["settings"]
	r3 = r3["protocolVersion"]
		|| (r3 === 4)
	{
		r3 = r0["length"]
		if (!r3 === 2)
		{
			r3 = this["_emitError"]
			r6 = "Malformed unsuback, payload length must be 2"
			ACCU = Error
			r5 = new Error(r6)
			return r3(r5)
		}
	}
	r3 = r0["length"]
	if (r3 <= 0)
	{
		r3 = this["_emitError"]
		r6 = "Malformed unsuback, no payload specified"
		ACCU = Error
		r5 = new Error(r6)
		return r3(r5)
	}
	r3 = this["settings"]
	r3 = r3["protocolVersion"]
	if (r3 === 5)
	{
		r3 = this["_parseProperties"]
		r1 = r3()
		r3 = Object[<invalid-map:4f746567](r1)
		if (r3["length"])
		{
			r0["properties"] = r1
			ACCU = r1
		}
		r0["granted"] = []
		while (true)
		{
			r3 = this["_pos"]
			r4 = this["packet"]
			if (!r3 < r4["length"]) break
			r4 = this["_list"]
			r3 = r4["readUInt8"]
			r6 = Number(this["_pos"])
			Number(this["_pos"])++
			r7 = Number(this["_pos"])
			this["_pos"] = Number(this["_pos"])
			r2 = r3(r6)
			if (!Scope[1][298]["MQTT5_UNSUBACK_CODES"][r2])
			{
				r3 = this["_emitError"]
				r6 = "Invalid unsuback code"
				ACCU = Error
				r5 = new Error(r6)
				return r3(r5)
			}
			r4 = this["packet"]
			r4 = r4["granted"]
			r3 = r4[<invalid-map:68737570]
			ACCU = r3(r2)
		}
	}
	return undefined
}
function func_unknown_170326()
{
	r4 = "_parseUnsubscribe"
	ACCU = Scope[1][299](r4)
	r0 = this["packet"]
	r0["unsubscriptions"] = []
	r3 = this["_parseMessageId"]
	if (r3())
	{
		r3 = this["settings"]
		r3 = r3["protocolVersion"]
		if (r3 === 5)
		{
			r3 = this["_parseProperties"]
			r2 = r3()
			r3 = Object[<invalid-map:4f746567](r2)
			if (r3["length"])
			{
				r0["properties"] = r2
				ACCU = r2
			}
		}
		r3 = r0["length"]
		if (r3 <= 0)
		{
			r3 = this["_emitError"]
			r6 = "Malformed unsubscribe, no payload specified"
			ACCU = Error
			r5 = new Error(r6)
			return r3(r5)
		}
		while (true)
		{
			r3 = this["_pos"]
			if (!r3 < r0["length"]) break
			r3 = this["_parseString"]
			r1 = r3()
			if (r3() == null)
			{
				r3 = this["_emitError"]
				r6 = "Cannot parse topic"
				ACCU = Error
				r5 = new Error(r6)
				return r3(r5)
			}
			r4 = "_parseUnsubscribe: push topic `%s` to unsubscriptions"
			ACCU = Scope[1][299](r4, r1)
			r4 = r0["unsubscriptions"]
			r3 = r4[<invalid-map:68737570]
			ACCU = r3(r1)
		}
	}
	return undefined
}
function func_unknown_169666()
{
	r4 = "_parseSuback"
	ACCU = Scope[1][299](r4)
	r0 = this["packet"]
	r3 = this["packet"]
	r3["granted"] = []
	r3 = this["_parseMessageId"]
	if (r3())
	{
		r3 = this["settings"]
		r3 = r3["protocolVersion"]
		if (r3 === 5)
		{
			r3 = this["_parseProperties"]
			r2 = r3()
			r3 = Object[<invalid-map:4f746567](r2)
			if (r3["length"])
			{
				r0["properties"] = r2
				ACCU = r2
			}
		}
		r3 = r0["length"]
		if (r3 <= 0)
		{
			r3 = this["_emitError"]
			r6 = "Malformed suback, no payload specified"
			ACCU = Error
			r5 = new Error(r6)
			return r3(r5)
		}
		while (true)
		{
			r3 = this["_pos"]
			r4 = this["packet"]
			if (!r3 < r4["length"]) break
			r4 = this["_list"]
			r3 = r4["readUInt8"]
			r6 = Number(this["_pos"])
			Number(this["_pos"])++
			r7 = Number(this["_pos"])
			this["_pos"] = Number(this["_pos"])
			r1 = r3(r6)
			r3 = this["settings"]
			r3 = r3["protocolVersion"]
			if (r3 === 5)
			{
				if (!Scope[1][298]["MQTT5_SUBACK_CODES"][r1])
				{
					r3 = this["_emitError"]
					r6 = "Invalid suback code"
					ACCU = Error
					r5 = new Error(r6)
					return r3(r5)
				}
			}
			else
			{
				if (r1 > 2)
				{
					if (!r1 === 128)
					{
						r3 = this["_emitError"]
						r6 = "Invalid suback QoS, must be 0, 1, 2 or 128"
						ACCU = Error
						r5 = new Error(r6)
						return r3(r5)
					}
				}
			}
			r4 = this["packet"]
			r4 = r4["granted"]
			r3 = r4[<invalid-map:68737570]
			ACCU = r3(r1)
		}
	}
	return undefined
}
function func_unknown_168237()
{
	r10 = "_parseSubscribe"
	ACCU = Scope[1][299](r10)
	r0 = this["packet"]
	r1 = undefined
	r2 = undefined
	r3 = undefined
	r4 = undefined
	r5 = undefined
	r6 = undefined
	r7 = undefined
	r0["subscriptions"] = []
	r9 = this["_parseMessageId"]
	if (r9())
	{
		r9 = this["settings"]
		r9 = r9["protocolVersion"]
		if (r9 === 5)
		{
			r9 = this["_parseProperties"]
			r8 = r9()
			r9 = Object[<invalid-map:4f746567](r8)
			if (r9["length"])
			{
				r0["properties"] = r8
				ACCU = r8
			}
		}
		r9 = r0["length"]
		if (r9 <= 0)
		{
			r9 = this["_emitError"]
			r12 = "Malformed subscribe, no payload specified"
			ACCU = Error
			r11 = new Error(r12)
			return r9(r11)
		}
		while (true)
		{
			r9 = this["_pos"]
			if (!r9 < r0["length"]) break
			r9 = this["_parseString"]
			r1 = r9()
			if (r9() == null)
			{
				r9 = this["_emitError"]
				r12 = "Cannot parse topic"
				ACCU = Error
				r11 = new Error(r12)
				return r9(r11)
			}
			r9 = this["_pos"]
			if (r9 >= r0["length"])
			{
				r9 = this["_emitError"]
				r12 = "Malformed Subscribe Payload"
				ACCU = Error
				r11 = new Error(r12)
				return r9(r11)
			}
			r9 = this["_parseByte"]
			r2 = r9()
			r9 = this["settings"]
			r9 = r9["protocolVersion"]
			if (r9 === 5)
			{
				if ((r2 & 192))
				{
					r9 = this["_emitError"]
					r12 = "Invalid subscribe topic flag bits, bits 7-6 must be 0"
					ACCU = Error
					r11 = new Error(r12)
					return r9(r11)
				}
			}
			else
			{
				if ((r2 & 252))
				{
					r9 = this["_emitError"]
					r12 = "Invalid subscribe topic flag bits, bits 7-2 must be 0"
					ACCU = Error
					r11 = new Error(r12)
					return r9(r11)
				}
			}
			r3 = (r2 & Scope[1][298]["SUBSCRIBE_OPTIONS_QOS_MASK"])
			if (r3 > 2)
			{
				r9 = this["_emitError"]
				r12 = "Invalid subscribe QoS, must be <= 2"
				ACCU = Error
				r11 = new Error(r12)
				return r9(r11)
			}
			r9 = (r2 >> Scope[1][298]["SUBSCRIBE_OPTIONS_NL_SHIFT"])
			r9 = (r9 & Scope[1][298]["SUBSCRIBE_OPTIONS_NL_MASK"])
			r6 = !(r9 === 0)
			r9 = (r2 >> Scope[1][298]["SUBSCRIBE_OPTIONS_RAP_SHIFT"])
			r9 = (r9 & Scope[1][298]["SUBSCRIBE_OPTIONS_RAP_MASK"])
			r5 = !(r9 === 0)
			r9 = (r2 >> Scope[1][298]["SUBSCRIBE_OPTIONS_RH_SHIFT"])
			r4 = (r9 & Scope[1][298]["SUBSCRIBE_OPTIONS_RH_MASK"])
			if (r4 > 2)
			{
				r9 = this["_emitError"]
				r12 = "Invalid retain handling, must be <= 2"
				ACCU = Error
				r11 = new Error(r12)
				return r9(r11)
			}
			{"topic": <uninitialized_value, "qos": <uninitialized_value}["topic"] = r1
			{"topic": <uninitialized_value, "qos": <uninitialized_value}["qos"] = r3
			r9 = this["settings"]
			r9 = r9["protocolVersion"]
			if (r9 === 5)
			{
				{"topic": <uninitialized_value, "qos": <uninitialized_value}["nl"] = r6
				{"topic": <uninitialized_value, "qos": <uninitialized_value}["rap"] = r5
				{"topic": <uninitialized_value, "qos": <uninitialized_value}["rh"] = r4
				ACCU = r4
			}
			else
			{
				r9 = this["settings"]
				if (r9["bridgeMode"])
				{
					{"topic": <uninitialized_value, "qos": <uninitialized_value}["rh"] = 0
					{"topic": <uninitialized_value, "qos": <uninitialized_value}["rap"] = true
					{"topic": <uninitialized_value, "qos": <uninitialized_value}["nl"] = true
					ACCU = true
				}
			}
			r10 = "_parseSubscribe: push subscription `%s` to subscription"
			ACCU = Scope[1][299](r10, {"topic": <uninitialized_value, "qos": <uninitialized_value})
			r10 = r0["subscriptions"]
			r9 = r10[<invalid-map:68737570]
			ACCU = r9({"topic": <uninitialized_value, "qos": <uninitialized_value})
		}
	}
	return undefined
}
function func_unknown_167804()
{
	r3 = "_parsePublish"
	ACCU = Scope[1][299](r3)
	r0 = this["packet"]
	r3 = this["_parseString"]
	r0["topic"] = r3()
	if (r0["topic"] == null)
	{
		r2 = this["_emitError"]
		r5 = "Cannot parse topic"
		ACCU = Error
		r4 = new Error(r5)
		return r2(r4)
	}
	r2 = r0["qos"]
	if (!r2 > 0)
	r2 = this["_parseMessageId"]
		|| (r2())
	{
		r2 = this["settings"]
		r2 = r2["protocolVersion"]
		if (r2 === 5)
		{
			r2 = this["_parseProperties"]
			r1 = r2()
			r2 = Object[<invalid-map:4f746567](r1)
			if (r2["length"])
			{
				r0["properties"] = r1
				ACCU = r1
			}
		}
		r4 = this["_list"]
		r3 = r4[<invalid-map:63696c73]
		r5 = this["_pos"]
		r6 = r0["length"]
		r0["payload"] = r3(r5, r6)
		r3 = "_parsePublish: payload from buffer list: %o"
		r4 = r0["payload"]
		ACCU = Scope[1][299](r3, r4)
	}
	return undefined
}
function func_unknown_167068()
{
	r4 = "_parseConnack"
	ACCU = Scope[1][299](r4)
	r0 = this["packet"]
	r3 = this["_list"]
	r3 = r3["length"]
	if (r3 < 1)
	{
		return null
	}
	r4 = this["_list"]
	r3 = r4["readUInt8"]
	r6 = Number(this["_pos"])
	Number(this["_pos"])++
	r7 = Number(this["_pos"])
	this["_pos"] = Number(this["_pos"])
	r1 = r3(r6)
	if (r1 > 1)
	{
		r3 = this["_emitError"]
		r6 = "Invalid connack flags, bits 7-1 must be set to 0"
		ACCU = Error
		r5 = new Error(r6)
		return r3(r5)
	}
	//ToBoolean
	r0["sessionPresent"] = (r1 & Scope[1][298]["SESSIONPRESENT_MASK"])
	r3 = this["settings"]
	r3 = r3["protocolVersion"]
	if (r3 === 5)
	{
		r3 = this["_list"]
		r3 = r3["length"]
		if (r3 >= 2)
		{
			r5 = this["_list"]
			r4 = r5["readUInt8"]
			r7 = Number(this["_pos"])
			Number(this["_pos"])++
			r8 = Number(this["_pos"])
			this["_pos"] = Number(this["_pos"])
			ACCU = r4(r7)
			r4 = r4(r7)
			r0["reasonCode"] = ACCU
			ACCU = r4
		}
		else
		{
			r0["reasonCode"] = 0
			ACCU = 0
		}
	}
	else
	{
		r3 = this["_list"]
		r3 = r3["length"]
		if (r3 < 2)
		{
			return null
		}
		r5 = this["_list"]
		r4 = r5["readUInt8"]
		r7 = Number(this["_pos"])
		Number(this["_pos"])++
		r8 = Number(this["_pos"])
		this["_pos"] = Number(this["_pos"])
		r0["returnCode"] = r4(r7)
	}
	r3 = r0["returnCode"]
	if (r3 === -1)
	r3 = r0["reasonCode"]
		|| (r3 === -1)
	{
		r3 = this["_emitError"]
		r6 = "Cannot parse return code"
		ACCU = Error
		r5 = new Error(r6)
		return r3(r5)
	}
	r3 = this["settings"]
	r3 = r3["protocolVersion"]
	if (r3 === 5)
	{
		r3 = this["_parseProperties"]
		r2 = r3()
		r3 = Object[<invalid-map:4f746567](r2)
		if (r3["length"])
		{
			r0["properties"] = r2
			ACCU = r2
		}
	}
	r4 = "_parseConnack: complete"
	ACCU = Scope[1][299](r4)
	return undefined
}
function func_unknown_164394()
{
	r13 = "_parseConnect"
	ACCU = Scope[1][299](r13)
	r0 = undefined
	r1 = undefined
	r2 = undefined
	r3 = undefined
	r4 = {}
	r5 = this["packet"]
	r12 = this["_parseString"]
	r6 = r12()
	if (r12() == null)
	{
		r12 = this["_emitError"]
		r15 = "Cannot parse protocolId"
		ACCU = Error
		r14 = new Error(r15)
		return r12(r14)
	}
	if (!r6 === "MQTT")
	{
		if (!r6 === "MQIsdp")
		{
			r12 = this["_emitError"]
			r15 = "Invalid protocolId"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
	}
	r5["protocolId"] = r6
	r12 = this["_pos"]
	r13 = this["_list"]
	if (r12 >= r13["length"])
	{
		r12 = this["_emitError"]
		r15 = "Packet too short"
		ACCU = Error
		r14 = new Error(r15)
		return r12(r14)
	}
	r14 = this["_list"]
	r13 = r14["readUInt8"]
	r15 = this["_pos"]
	r5["protocolVersion"] = r13(r15)
	r12 = r5["protocolVersion"]
	if (r12 >= 128)
	{
		r5["bridgeMode"] = true
		r13 = (r5["protocolVersion"] - 128)
		r5["protocolVersion"] = (r5["protocolVersion"] - 128)
		ACCU = r13
	}
	r12 = r5["protocolVersion"]
	if (!r12 === 3)
	{
		r12 = r5["protocolVersion"]
		if (!r12 === 4)
		{
			r12 = r5["protocolVersion"]
			if (!r12 === 5)
			{
				r12 = this["_emitError"]
				r15 = "Invalid protocol version"
				ACCU = Error
				r14 = new Error(r15)
				return r12(r14)
			}
		}
	}
	this["_pos"]++
	this["_pos"] = this["_pos"]
	r12 = this["_pos"]
	r13 = this["_list"]
	if (r12 >= r13["length"])
	{
		r12 = this["_emitError"]
		r15 = "Packet too short"
		ACCU = Error
		r14 = new Error(r15)
		return r12(r14)
	}
	r13 = this["_list"]
	r12 = r13["readUInt8"]
	r14 = this["_pos"]
	if ((r12(r14) & 1))
	{
		r12 = this["_emitError"]
		r15 = "Connect flag bit 0 must be 0, but got 1"
		ACCU = Error
		r14 = new Error(r15)
		return r12(r14)
	}
	r14 = this["_list"]
	r13 = r14["readUInt8"]
	r15 = this["_pos"]
	r13 = r13(r15)
	r4["username"] = (r13 & Scope[1][298]["USERNAME_MASK"])
	r14 = this["_list"]
	r13 = r14["readUInt8"]
	r15 = this["_pos"]
	r13 = r13(r15)
	r4["password"] = (r13 & Scope[1][298]["PASSWORD_MASK"])
	r14 = this["_list"]
	r13 = r14["readUInt8"]
	r15 = this["_pos"]
	r13 = r13(r15)
	r4["will"] = (r13 & Scope[1][298]["WILL_FLAG_MASK"])
	r13 = this["_list"]
	r12 = r13["readUInt8"]
	r14 = this["_pos"]
	r12 = r12(r14)
	//ToBoolean
	r7 = (r12 & Scope[1][298]["WILL_RETAIN_MASK"])
	r13 = this["_list"]
	r12 = r13["readUInt8"]
	r14 = this["_pos"]
	r12 = r12(r14)
	r12 = (r12 & Scope[1][298]["WILL_QOS_MASK"])
	r8 = (r12 >> Scope[1][298]["WILL_QOS_SHIFT"])
	if (r4["will"])
	{
		r5["will"] = {}
		r12 = r5["will"]
		r12["retain"] = r7
		r12 = r5["will"]
		r12["qos"] = r8
	}
	else
	{
		if (r7)
		{
			r12 = this["_emitError"]
			r15 = "Will Retain Flag must be set to zero when Will Flag is set to 0"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
		if (r8)
		{
			r12 = this["_emitError"]
			r15 = "Will QoS must be set to zero when Will Flag is set to 0"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
	}
	r14 = this["_list"]
	r13 = r14["readUInt8"]
	r15 = this["_pos"]
	r13 = r13(r15)
	r13 = (r13 & Scope[1][298]["CLEAN_SESSION_MASK"])
	r5["clean"] = !(r13 === 0)
	this["_pos"]++
	this["_pos"] = this["_pos"]
	r13 = this["_parseNum"]
	r5["keepalive"] = r13()
	r12 = r5["keepalive"]
	if (r12 === -1)
	{
		r12 = this["_emitError"]
		r15 = "Packet too short"
		ACCU = Error
		r14 = new Error(r15)
		return r12(r14)
	}
	r12 = r5["protocolVersion"]
	if (r12 === 5)
	{
		r12 = this["_parseProperties"]
		r11 = r12()
		r12 = Object[<invalid-map:4f746567](r11)
		if (r12["length"])
		{
			r5["properties"] = r11
			ACCU = r11
		}
	}
	r12 = this["_parseString"]
	r9 = r12()
	if (r12() == null)
	{
		r12 = this["_emitError"]
		r15 = "Packet too short"
		ACCU = Error
		r14 = new Error(r15)
		return r12(r14)
	}
	r5["clientId"] = r9
	r13 = "_parseConnect: packet.clientId: %s"
	r14 = r5["clientId"]
	ACCU = Scope[1][299](r13, r14)
	if (r4["will"])
	{
		r12 = r5["protocolVersion"]
		if (r12 === 5)
		{
			r12 = this["_parseProperties"]
			r10 = r12()
			r12 = Object[<invalid-map:4f746567](r10)
			if (r12["length"])
			{
				r12 = r5["will"]
				r12["properties"] = r10
				ACCU = r10
			}
		}
		r12 = this["_parseString"]
		r0 = r12()
		if (r12() == null)
		{
			r12 = this["_emitError"]
			r15 = "Cannot parse will topic"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
		r12 = r5["will"]
		r12["topic"] = r0
		r13 = "_parseConnect: packet.will.topic: %s"
		r14 = r5["will"]
		r14 = r14["topic"]
		ACCU = Scope[1][299](r13, r14)
		r12 = this["_parseBuffer"]
		r1 = r12()
		if (r12() == null)
		{
			r12 = this["_emitError"]
			r15 = "Cannot parse will payload"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
		r12 = r5["will"]
		r12["payload"] = r1
		r13 = "_parseConnect: packet.will.paylaod: %s"
		r14 = r5["will"]
		r14 = r14["payload"]
		ACCU = Scope[1][299](r13, r14)
	}
	if (r4["username"])
	{
		r12 = this["_parseString"]
		r3 = r12()
		if (r12() == null)
		{
			r12 = this["_emitError"]
			r15 = "Cannot parse username"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
		r5["username"] = r3
		r13 = "_parseConnect: packet.username: %s"
		r14 = r5["username"]
		ACCU = Scope[1][299](r13, r14)
	}
	if (r4["password"])
	{
		r12 = this["_parseBuffer"]
		r2 = r12()
		if (r12() == null)
		{
			r12 = this["_emitError"]
			r15 = "Cannot parse password"
			ACCU = Error
			r14 = new Error(r15)
			return r12(r14)
		}
		r5["password"] = r2
	}
	this["settings"] = r5
	r13 = "_parseConnect: complete"
	ACCU = Scope[1][299](r13)
	return r5
}
function func_unknown_163615()
{
	r2 = "_parsePayload: payload %O"
	r3 = this["_list"]
	ACCU = Scope[1][299](r2, r3)
	r0 = false
	r1 = this["packet"]
	r1 = r1["length"]
	if (r1 === 0)
	r1 = this["_list"]
	r1 = r1["length"]
	r2 = this["packet"]
		|| (r1 >= r2["length"])
	{
		this["_pos"] = 0
		r1 = this["packet"]
		r1 = r1["cmd"]
		CASE_1 = r1 === "connack"
		CASE_2 = r1 === "publish"
		CASE_3 = r1 === "puback"
		CASE_4 = r1 === "pubrec"
		CASE_5 = r1 === "pubrel"
		CASE_6 = r1 === "pubcomp"
		CASE_7 = r1 === "subscribe"
		CASE_8 = r1 === "suback"
		CASE_9 = r1 === "unsubscribe"
		CASE_10 = r1 === "unsuback"
		CASE_11 = r1 === "pingreq"
		CASE_12 = r1 === "pingresp"
		CASE_13 = r1 === "disconnect"
		CASE_14 = r1 === "auth"
		switch ()
		case r1 === "connect":
		{
			r1 = this["_parseConnect"]
			ACCU = r1()
			break
		}
		case CASE_1:
		{
			r1 = this["_parseConnack"]
			ACCU = r1()
			break
		}
		case CASE_2:
		{
			r1 = this["_parsePublish"]
			ACCU = r1()
			break
		}
		case CASE_3:
		case CASE_4:
		case CASE_5:
		case CASE_6:
		{
			r1 = this["_parseConfirmation"]
			ACCU = r1()
			break
		}
		case CASE_7:
		{
			r1 = this["_parseSubscribe"]
			ACCU = r1()
			break
		}
		case CASE_8:
		{
			r1 = this["_parseSuback"]
			ACCU = r1()
			break
		}
		case CASE_9:
		{
			r1 = this["_parseUnsubscribe"]
			ACCU = r1()
			break
		}
		case CASE_10:
		{
			r1 = this["_parseUnsuback"]
			ACCU = r1()
			break
		}
		case CASE_11:
		case CASE_12:
		{
			break
		}
		case CASE_13:
		{
			r1 = this["_parseDisconnect"]
			ACCU = r1()
			break
		}
		case CASE_14:
		{
			r1 = this["_parseAuth"]
			ACCU = r1()
			break
		}
		default:
		{
			r1 = this["_emitError"]
			r4 = "Not supported"
			ACCU = Error
			r3 = new Error(r4)
			ACCU = r1(r3)
		}
		r0 = true
	}
	r2 = "_parsePayload complete result: %s"
	ACCU = Scope[1][299](r2, r0)
	return r0
}
function func_unknown_163464()
{
	r1 = this["_parseVarByteNum"]
	r0 = r1(true)
	if (r1(true))
	{
		r1 = this["packet"]
		r1["length"] = r0["value"]
		r2 = this["_list"]
		r1 = r2["consume"]
		r3 = r0["bytes"]
		ACCU = r1(r3)
	}
	r2 = "_parseLength %d"
	r3 = r0["value"]
	ACCU = Scope[1][299](r2, r3)
	//ToBoolean
	return r0
}
function func_unknown_162962()
{
	r5 = this["_list"]
	r4 = r5["readUInt8"]
	r0 = r4(0)
	r1 = (r0 >> Scope[1][298]["CMD_SHIFT"])
	r4 = this["packet"]
	r4["cmd"] = Scope[1][298]["types"][r1]
	r2 = (r0 & 15)
	if (!Scope[1][298]["requiredHeaderFlags"][r1] == null)
	ACCU = r2 === Scope[1][298]["requiredHeaderFlags"][r1]
		&& (!r2 === Scope[1][298]["requiredHeaderFlags"][r1])
	{
		r4 = this["_emitError"]
		ACCU = Error
		r6 = new Error(Scope[1][298]["requiredHeaderFlagsErrors"][r1])
		ACCU = r4(r6)
	}
	else
	{
		r4 = this["packet"]
		r5 = (r0 & Scope[1][298]["RETAIN_MASK"])
		r4["retain"] = !(r5 === 0)
		r4 = this["packet"]
		r5 = (r0 >> Scope[1][298]["QOS_SHIFT"])
		r4["qos"] = (r5 & Scope[1][298]["QOS_MASK"])
		r4 = this["packet"]
		r4 = r4["qos"]
		ACCU = r4 > 2
		if (r4 > 2)
		{
			r4 = this["_emitError"]
			r7 = "Packet must not have both QoS bits set to 1"
			ACCU = Error
			r6 = new Error(r7)
			ACCU = r4(r6)
		}
		else
		{
			r4 = this["packet"]
			r5 = (r0 & Scope[1][298]["DUP_MASK"])
			r4["dup"] = !(r5 === 0)
			r5 = "_parseHeader: packet: %o"
			r6 = this["packet"]
			ACCU = Scope[1][299](r5, r6)
			r5 = this["_list"]
			r4 = r5["consume"]
			ACCU = r4(1)
			ACCU = true
		}
	}
	return ACCU
}
function func_unknown_162344(a0)
{
	if (this["error"])
	{
		r0 = this["_resetState"]
		ACCU = r0()
	}
	r1 = this["_list"]
	r0 = r1[<undefined]
	ACCU = r0(a0)
	r1 = "parse: current state: %s"
	r2 = this["_states"]
	r2 = r2[this["_stateCounter"]]
	ACCU = Scope[1][299](r1, r2)
	while (true)
	{
		r0 = this["packet"]
		r0 = r0["length"]
		if (r0 === -1)
		{
			r0 = this["_list"]
			r0 = r0["length"]
			if (!r0 > 0) break
		}
		r2 = this["_states"]
		r0 = this[r2[this["_stateCounter"]]]
		if (!r0()) break
		if (this["error"]) break
		this["_stateCounter"]++
		this["_stateCounter"] = this["_stateCounter"]
		r1 = "parse: state complete. _stateCounter is now: %d"
		r2 = this["_stateCounter"]
		ACCU = Scope[1][299](r1, r2)
		r1 = "parse: packet.length: %d, buffer list length: %d"
		r2 = this["packet"]
		r2 = r2["length"]
		r3 = this["_list"]
		r3 = r3["length"]
		ACCU = Scope[1][299](r1, r2, r3)
		r0 = this["_stateCounter"]
		r1 = this["_states"]
		if (!r0 >= r1["length"]) continue
		this["_stateCounter"] = 0
		ACCU = 0
	}
	r1 = "parse: exited while loop. packet: %d, buffer list length: %d"
	r2 = this["packet"]
	r2 = r2["length"]
	r3 = this["_list"]
	r3 = r3["length"]
	ACCU = Scope[1][299](r1, r2, r3)
	r0 = this["_list"]
	return r0["length"]
}
function func_unknown_162195()
{
	r1 = "_resetState: resetting packet, error, _list, and _stateCounter"
	ACCU = Scope[1][299](r1)
	this["packet"] = new Scope[1][297](Scope[1][299])
	this["error"] = null
	this["_list"] = Scope[1][296]()
	this["_stateCounter"] = 0
	return undefined
}
function func_unknown_162015(a0)
{
	ACCU = this instanceof Scope[3][2]
	if (this instanceof Scope[3][2])
	{
		r0 = this
		if (!a0)
		{
		}
		r0["settings"] = {}
		this["_states"] = ["_parseHeader", "_parseLength", "_parsePayload", "_newPacket"]
		r0 = this["_resetState"]
		ACCU = r0()
		ACCU = this
	}
	else
	{
		r1 = new Scope[3][2](r0)
		r0 = r1["parser"]
		ACCU = r0(a0)
	}
	return ACCU
}
