function func_unknown_1003201(a0)
{
	r6 = Scope[1]
	Scope[52][2] = a0
	r10 = "__esModule"
	ACCU = Object["defineProperty"](Scope[52][2], r10, {"value": <true})
	r36 = undefined
	Scope[52][2]["ERROR"] = undefined
	Scope[52][2]["TYPE"] = r36
	Scope[52][2]["FLAGS"] = r36
	Scope[52][2]["LENIENT_FLAGS"] = r36
	Scope[52][2]["METHODS"] = r36
	Scope[52][2]["METHODS_HTTP"] = r36
	Scope[52][2]["METHODS_ICE"] = r36
	Scope[52][2]["METHODS_RTSP"] = r36
	Scope[52][2]["METHOD_MAP"] = r36
	Scope[52][2]["H_METHOD_MAP"] = r36
	Scope[52][2]["FINISH"] = r36
	Scope[52][2]["ALPHA"] = r36
	Scope[52][2]["NUM_MAP"] = r36
	Scope[52][2]["HEX_MAP"] = r36
	Scope[52][2]["NUM"] = r36
	Scope[52][2]["ALPHANUM"] = r36
	Scope[52][2]["MARK"] = r36
	Scope[52][2]["USERINFO_CHARS"] = r36
	Scope[52][2]["STRICT_URL_CHAR"] = r36
	Scope[52][2]["URL_CHAR"] = r36
	Scope[52][2]["HEX"] = r36
	Scope[52][2]["STRICT_TOKEN"] = r36
	Scope[52][2]["TOKEN"] = r36
	Scope[52][2]["HEADER_CHARS"] = r36
	Scope[52][2]["CONNECTION_TOKEN_CHARS"] = r36
	Scope[52][2]["MAJOR"] = r36
	Scope[52][2]["MINOR"] = r36
	Scope[52][2]["HEADER_STATE"] = r36
	Scope[52][2]["SPECIAL_HEADERS"] = r36
	ACCU = Scope[52][2]["ERROR"]
	if (!Scope[52][2]["ERROR"])
	{
		r9 = {}
		Scope[52][2]["ERROR"] = {}
		ACCU = r9
	}
	r8 = ACCU
	ACCU = func_unknown_1003627(r8)
	ACCU = Scope[52][2]["TYPE"]
	if (!Scope[52][2]["TYPE"])
	{
		r9 = {}
		Scope[52][2]["TYPE"] = {}
		ACCU = r9
	}
	r8 = ACCU
	ACCU = func_unknown_1004690(r8)
	ACCU = Scope[52][2]["FLAGS"]
	if (!Scope[52][2]["FLAGS"])
	{
		r9 = {}
		Scope[52][2]["FLAGS"] = {}
		ACCU = r9
	}
	r8 = ACCU
	ACCU = func_unknown_1004795(r8)
	ACCU = Scope[52][2]["LENIENT_FLAGS"]
	if (!Scope[52][2]["LENIENT_FLAGS"])
	{
		r9 = {}
		Scope[52][2]["LENIENT_FLAGS"] = {}
		ACCU = r9
	}
	r8 = ACCU
	ACCU = func_unknown_1005169(r8)
	ACCU = Scope[52][2]["METHODS"]
	if (!Scope[52][2]["METHODS"])
	{
		r9 = {}
		Scope[52][2]["METHODS"] = {}
		ACCU = r9
	}
	r1 = ACCU
	ACCU = func_unknown_1005323(r1)
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0] = r1["DELETE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][1] = r1["GET"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][2] = r1["HEAD"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][3] = r1["POST"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][4] = r1["PUT"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][5] = r1["CONNECT"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][6] = r1["OPTIONS"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][7] = r1["TRACE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][8] = r1["COPY"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][9] = r1["LOCK"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][10] = r1["MKCOL"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][11] = r1["MOVE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][12] = r1["PROPFIND"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][13] = r1["PROPPATCH"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][14] = r1["SEARCH"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][15] = r1["UNLOCK"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][16] = r1["BIND"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][17] = r1["REBIND"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][18] = r1["UNBIND"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][19] = r1["ACL"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][20] = r1["REPORT"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][21] = r1["MKACTIVITY"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][22] = r1["CHECKOUT"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][23] = r1["MERGE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][24] = r1["M-SEARCH"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][25] = r1["NOTIFY"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][26] = r1["SUBSCRIBE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][27] = r1["UNSUBSCRIBE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][28] = r1["PATCH"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][29] = r1["PURGE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][30] = r1["MKCALENDAR"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][31] = r1["LINK"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][32] = r1["UNLINK"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][33] = r1["PRI"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][34] = r1["SOURCE"]
	Scope[52][2]["METHODS_HTTP"] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
	[0][0] = r1["SOURCE"]
	Scope[52][2]["METHODS_ICE"] = [0]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0] = r1["OPTIONS"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][1] = r1["DESCRIBE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][2] = r1["ANNOUNCE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][3] = r1["SETUP"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][4] = r1["PLAY"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][5] = r1["PAUSE"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][6] = r1["TEARDOWN"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][7] = r1["GET_PARAMETER"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][8] = r1["SET_PARAMETER"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][9] = r1["REDIRECT"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][10] = r1["RECORD"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][11] = r1["FLUSH"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][12] = r1["GET"]
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][13] = r1["POST"]
	Scope[52][2]["METHODS_RTSP"] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
	Scope[52][2]["METHOD_MAP"] = Scope[1][1939]["enumToMap"](r1)
	Scope[52][2]["H_METHOD_MAP"] = {}
	r8 = Object["keys"](Scope[52][2]["METHOD_MAP"])
	r7 = r8[<invalid-map:45726f66]
	ACCU = r7(func_unknown_1007073)
	ACCU = Scope[52][2]["FINISH"]
	if (!Scope[52][2]["FINISH"])
	{
		r9 = {}
		Scope[52][2]["FINISH"] = {}
		ACCU = r9
	}
	r8 = ACCU
	ACCU = func_unknown_1007137(r8)
	Scope[52][2]["ALPHA"] = []
	r5 = 65
	while (true)
	{
		if (!r5 <= 90) break
		r9 = String[<invalid-map:6d6f7266](r5)
		ACCU = Scope[52][2]["ALPHA"][<invalid-map:68737570](r9)
		r11 = (r5 + 32)
		r9 = String[<invalid-map:6d6f7266](r11)
		ACCU = Scope[52][2]["ALPHA"][<invalid-map:68737570](r9)
		r5++
		r5 = r5
	}
	Scope[52][2]["NUM_MAP"] = {0: 1, 2: 3, 4: 5, 6: 7, 8: 9}
	Scope[52][2]["HEX_MAP"] = {0: 1, 2: 3, 4: 5, 6: 7, 8: 9, "A": 10, "B": 11, "C": 12, "D": 13, "E": 14, "F": 15, "a": 10, "b": 11, "c": 12, "d": 13, "e": 14, "f": 15}
	Scope[52][2]["NUM"] = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
	Scope[52][2]["ALPHANUM"] = Scope[52][2]["ALPHA"][<invalid-map:636e6f63](Scope[52][2]["NUM"])
	Scope[52][2]["MARK"] = ["-", "_", ".", "!", "~", "*", "'", "(", ")"]
	r9 = Scope[52][2]["ALPHANUM"][<invalid-map:636e6f63](Scope[52][2]["MARK"])
	r8 = r9[<invalid-map:636e6f63]
	Scope[52][2]["USERINFO_CHARS"] = r8(["%", ";", ":", "&", "=", "+", "$", ","])
	Scope[52][2]["STRICT_URL_CHAR"] = ["!", "\"", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", ":", ";", "<", "=", "", "@", "[", "\\", "]", "^", "_", "`", "{", "|", "}", "~"][<invalid-map:636e6f63](Scope[52][2]["ALPHANUM"])
	Scope[52][2]["URL_CHAR"] = Scope[52][2]["STRICT_URL_CHAR"][<invalid-map:636e6f63](["\x09", "\x0c"])
	r4 = 128
	while (true)
	{
		if (!r4 <= 255) break
		ACCU = Scope[52][2]["URL_CHAR"][<invalid-map:68737570](r4)
		r4++
		r4 = r4
	}
	Scope[52][2]["HEX"] = Scope[52][2]["NUM"][<invalid-map:636e6f63](["a", "b", "c", "d", "e", "f", "A", "B", "C", "D", "E", "F"])
	Scope[52][2]["STRICT_TOKEN"] = ["!", "#", "$", "%", "&", "'", "*", "+", "-", ".", "^", "_", "`", "|", "~"][<invalid-map:636e6f63](Scope[52][2]["ALPHANUM"])
	Scope[52][2]["TOKEN"] = Scope[52][2]["STRICT_TOKEN"][<invalid-map:636e6f63]([""])
	Scope[52][2]["HEADER_CHARS"] = ["\x09"]
	r3 = 32
	while (true)
	{
		if (!r3 <= 255) break
		if (!!(r3 === 127)) continue
		ACCU = Scope[52][2]["HEADER_CHARS"][<invalid-map:68737570](r3)
		r3++
		r3 = r3
	}
	Scope[52][2]["CONNECTION_TOKEN_CHARS"] = Scope[52][2]["HEADER_CHARS"][<invalid-map:746c6966](func_unknown_1008309)
	Scope[52][2]["MAJOR"] = Scope[52][2]["NUM_MAP"]
	Scope[52][2]["MINOR"] = Scope[52][2]["MAJOR"]
	ACCU = Scope[52][2]["HEADER_STATE"]
	if (!Scope[52][2]["HEADER_STATE"])
	{
		r9 = {}
		Scope[52][2]["HEADER_STATE"] = {}
		ACCU = r9
	}
	r2 = ACCU
	ACCU = func_unknown_1008369(r2)
	{"connection": <uninitialized_value, "content-length": <uninitialized_value, "proxy-connection": <uninitialized_value, "transfer-encoding": <uninitialized_value, "upgrade": <uninitialized_value}["connection"] = r2["CONNECTION"]
	{"connection": <uninitialized_value, "content-length": <uninitialized_value, "proxy-connection": <uninitialized_value, "transfer-encoding": <uninitialized_value, "upgrade": <uninitialized_value}["content-length"] = r2["CONTENT_LENGTH"]
	{"connection": <uninitialized_value, "content-length": <uninitialized_value, "proxy-connection": <uninitialized_value, "transfer-encoding": <uninitialized_value, "upgrade": <uninitialized_value}["proxy-connection"] = r2["CONNECTION"]
	{"connection": <uninitialized_value, "content-length": <uninitialized_value, "proxy-connection": <uninitialized_value, "transfer-encoding": <uninitialized_value, "upgrade": <uninitialized_value}["transfer-encoding"] = r2["TRANSFER_ENCODING"]
	{"connection": <uninitialized_value, "content-length": <uninitialized_value, "proxy-connection": <uninitialized_value, "transfer-encoding": <uninitialized_value, "upgrade": <uninitialized_value}["upgrade"] = r2["UPGRADE"]
	Scope[52][2]["SPECIAL_HEADERS"] = {"connection": <uninitialized_value, "content-length": <uninitialized_value, "proxy-connection": <uninitialized_value, "transfer-encoding": <uninitialized_value, "upgrade": <uninitialized_value}
	return undefined
}
function func_unknown_1008369(a0)
{
	a0["GENERAL"] = 0
	a0[0] = "GENERAL"
	a0["CONNECTION"] = 1
	a0[1] = "CONNECTION"
	a0["CONTENT_LENGTH"] = 2
	a0[2] = "CONTENT_LENGTH"
	a0["TRANSFER_ENCODING"] = 3
	a0[3] = "TRANSFER_ENCODING"
	a0["UPGRADE"] = 4
	a0[4] = "UPGRADE"
	a0["CONNECTION_KEEP_ALIVE"] = 5
	a0[5] = "CONNECTION_KEEP_ALIVE"
	a0["CONNECTION_CLOSE"] = 6
	a0[6] = "CONNECTION_CLOSE"
	a0["CONNECTION_UPGRADE"] = 7
	a0[7] = "CONNECTION_UPGRADE"
	a0["TRANSFER_ENCODING_CHUNKED"] = 8
	a0[8] = "TRANSFER_ENCODING_CHUNKED"
	return undefined
}
function func_unknown_1008309(a0)
{
	return !(a0 === 44)
}
function func_unknown_1007137(a0)
{
	a0["SAFE"] = 0
	a0[0] = "SAFE"
	a0["SAFE_WITH_CB"] = 1
	a0[1] = "SAFE_WITH_CB"
	a0["UNSAFE"] = 2
	a0[2] = "UNSAFE"
	return undefined
}
function func_unknown_1007073(a0)
{
	r1 = /^H/
	r0 = r1[<invalid-map:74736574]
	if (r0(a0))
	{
		Scope[52][2]["H_METHOD_MAP"][a0] = Scope[52][2]["METHOD_MAP"][a0]
		ACCU = Scope[52][2]["METHOD_MAP"][a0]
	}
	return undefined
}
function func_unknown_1005323(a0)
{
	a0["DELETE"] = 0
	a0[0] = "DELETE"
	a0["GET"] = 1
	a0[1] = "GET"
	a0["HEAD"] = 2
	a0[2] = "HEAD"
	a0["POST"] = 3
	a0[3] = "POST"
	a0["PUT"] = 4
	a0[4] = "PUT"
	a0["CONNECT"] = 5
	a0[5] = "CONNECT"
	a0["OPTIONS"] = 6
	a0[6] = "OPTIONS"
	a0["TRACE"] = 7
	a0[7] = "TRACE"
	a0["COPY"] = 8
	a0[8] = "COPY"
	a0["LOCK"] = 9
	a0[9] = "LOCK"
	a0["MKCOL"] = 10
	a0[10] = "MKCOL"
	a0["MOVE"] = 11
	a0[11] = "MOVE"
	a0["PROPFIND"] = 12
	a0[12] = "PROPFIND"
	a0["PROPPATCH"] = 13
	a0[13] = "PROPPATCH"
	a0["SEARCH"] = 14
	a0[14] = "SEARCH"
	a0["UNLOCK"] = 15
	a0[15] = "UNLOCK"
	a0["BIND"] = 16
	a0[16] = "BIND"
	a0["REBIND"] = 17
	a0[17] = "REBIND"
	a0["UNBIND"] = 18
	a0[18] = "UNBIND"
	a0["ACL"] = 19
	a0[19] = "ACL"
	a0["REPORT"] = 20
	a0[20] = "REPORT"
	a0["MKACTIVITY"] = 21
	a0[21] = "MKACTIVITY"
	a0["CHECKOUT"] = 22
	a0[22] = "CHECKOUT"
	a0["MERGE"] = 23
	a0[23] = "MERGE"
	a0["M-SEARCH"] = 24
	a0[24] = "M-SEARCH"
	a0["NOTIFY"] = 25
	a0[25] = "NOTIFY"
	a0["SUBSCRIBE"] = 26
	a0[26] = "SUBSCRIBE"
	a0["UNSUBSCRIBE"] = 27
	a0[27] = "UNSUBSCRIBE"
	a0["PATCH"] = 28
	a0[28] = "PATCH"
	a0["PURGE"] = 29
	a0[29] = "PURGE"
	a0["MKCALENDAR"] = 30
	a0[30] = "MKCALENDAR"
	a0["LINK"] = 31
	a0[31] = "LINK"
	a0["UNLINK"] = 32
	a0[32] = "UNLINK"
	a0["SOURCE"] = 33
	a0[33] = "SOURCE"
	a0["PRI"] = 34
	a0[34] = "PRI"
	a0["DESCRIBE"] = 35
	a0[35] = "DESCRIBE"
	a0["ANNOUNCE"] = 36
	a0[36] = "ANNOUNCE"
	a0["SETUP"] = 37
	a0[37] = "SETUP"
	a0["PLAY"] = 38
	a0[38] = "PLAY"
	a0["PAUSE"] = 39
	a0[39] = "PAUSE"
	a0["TEARDOWN"] = 40
	a0[40] = "TEARDOWN"
	a0["GET_PARAMETER"] = 41
	a0[41] = "GET_PARAMETER"
	a0["SET_PARAMETER"] = 42
	a0[42] = "SET_PARAMETER"
	a0["REDIRECT"] = 43
	a0[43] = "REDIRECT"
	a0["RECORD"] = 44
	a0[44] = "RECORD"
	a0["FLUSH"] = 45
	a0[45] = "FLUSH"
	return undefined
}
function func_unknown_1005169(a0)
{
	a0["HEADERS"] = 1
	a0[1] = "HEADERS"
	a0["CHUNKED_LENGTH"] = 2
	a0[2] = "CHUNKED_LENGTH"
	a0["KEEP_ALIVE"] = 4
	a0[4] = "KEEP_ALIVE"
	return undefined
}
function func_unknown_1004795(a0)
{
	a0["CONNECTION_KEEP_ALIVE"] = 1
	a0[1] = "CONNECTION_KEEP_ALIVE"
	a0["CONNECTION_CLOSE"] = 2
	a0[2] = "CONNECTION_CLOSE"
	a0["CONNECTION_UPGRADE"] = 4
	a0[4] = "CONNECTION_UPGRADE"
	a0["CHUNKED"] = 8
	a0[8] = "CHUNKED"
	a0["UPGRADE"] = 16
	a0[16] = "UPGRADE"
	a0["CONTENT_LENGTH"] = 32
	a0[32] = "CONTENT_LENGTH"
	a0["SKIPBODY"] = 64
	a0[64] = "SKIPBODY"
	a0["TRAILING"] = 128
	a0[128] = "TRAILING"
	a0["TRANSFER_ENCODING"] = 512
	a0[512] = "TRANSFER_ENCODING"
	return undefined
}
function func_unknown_1004690(a0)
{
	a0["BOTH"] = 0
	a0[0] = "BOTH"
	a0["REQUEST"] = 1
	a0[1] = "REQUEST"
	a0["RESPONSE"] = 2
	a0[2] = "RESPONSE"
	return undefined
}
function func_unknown_1003627(a0)
{
	a0["OK"] = 0
	a0[0] = "OK"
	a0["INTERNAL"] = 1
	a0[1] = "INTERNAL"
	a0["STRICT"] = 2
	a0[2] = "STRICT"
	a0["LF_EXPECTED"] = 3
	a0[3] = "LF_EXPECTED"
	a0["UNEXPECTED_CONTENT_LENGTH"] = 4
	a0[4] = "UNEXPECTED_CONTENT_LENGTH"
	a0["CLOSED_CONNECTION"] = 5
	a0[5] = "CLOSED_CONNECTION"
	a0["INVALID_METHOD"] = 6
	a0[6] = "INVALID_METHOD"
	a0["INVALID_URL"] = 7
	a0[7] = "INVALID_URL"
	a0["INVALID_CONSTANT"] = 8
	a0[8] = "INVALID_CONSTANT"
	a0["INVALID_VERSION"] = 9
	a0[9] = "INVALID_VERSION"
	a0["INVALID_HEADER_TOKEN"] = 10
	a0[10] = "INVALID_HEADER_TOKEN"
	a0["INVALID_CONTENT_LENGTH"] = 11
	a0[11] = "INVALID_CONTENT_LENGTH"
	a0["INVALID_CHUNK_SIZE"] = 12
	a0[12] = "INVALID_CHUNK_SIZE"
	a0["INVALID_STATUS"] = 13
	a0[13] = "INVALID_STATUS"
	a0["INVALID_EOF_STATE"] = 14
	a0[14] = "INVALID_EOF_STATE"
	a0["INVALID_TRANSFER_ENCODING"] = 15
	a0[15] = "INVALID_TRANSFER_ENCODING"
	a0["CB_MESSAGE_BEGIN"] = 16
	a0[16] = "CB_MESSAGE_BEGIN"
	a0["CB_HEADERS_COMPLETE"] = 17
	a0[17] = "CB_HEADERS_COMPLETE"
	a0["CB_MESSAGE_COMPLETE"] = 18
	a0[18] = "CB_MESSAGE_COMPLETE"
	a0["CB_CHUNK_HEADER"] = 19
	a0[19] = "CB_CHUNK_HEADER"
	a0["CB_CHUNK_COMPLETE"] = 20
	a0[20] = "CB_CHUNK_COMPLETE"
	a0["PAUSED"] = 21
	a0[21] = "PAUSED"
	a0["PAUSED_UPGRADE"] = 22
	a0[22] = "PAUSED_UPGRADE"
	a0["PAUSED_H2_UPGRADE"] = 23
	a0[23] = "PAUSED_H2_UPGRADE"
	a0["USER"] = 24
	a0[24] = "USER"
	return undefined
}
function func_unknown_1002493(a0, a1)
{
	r0 = Scope[1]
	Scope[53][3] = a0
	Scope[53][2] = a1
	Scope[53][4] = null
	Scope[53][5] = null
	if (!Scope[53][2]["timeout"])
	{
		return Scope[1][1934]
	}
	Scope[53][4] = null
	Scope[53][5] = Scope[1][1933]["setFastTimeout"](func_unknown_1002562, Scope[53][2]["timeout"])
	return func_unknown_1002623
}
function func_unknown_1002623()
{
	ACCU = Scope[1][1933]["clearFastTimeout"](Scope[53][5])
	ACCU = clearImmediate(Scope[53][4])
	return undefined
}
function func_unknown_1002562()
{
	r0 = setImmediate(func_unknown_1002582)
	ACCU = Scope[53][4]
	Scope[53][4] = r0
	return undefined
}
function func_unknown_1002582()
{
	r1 = Scope[53][3][<invalid-map:65726564]()
	ACCU = Scope[1][1938](r1, Scope[53][2])
	return undefined
}
function func_unknown_1002270(a0, a1)
{
	r0 = Scope[1]
	Scope[54][3] = a0
	Scope[54][2] = a1
	Scope[54][4] = null
	Scope[54][5] = null
	Scope[54][6] = null
	if (!Scope[54][2]["timeout"])
	{
		return Scope[1][1934]
	}
	Scope[54][4] = null
	Scope[54][5] = null
	Scope[54][6] = Scope[1][1933]["setFastTimeout"](func_unknown_1002346, Scope[54][2]["timeout"])
	return func_unknown_1002427
}
function func_unknown_1002427()
{
	ACCU = Scope[1][1933]["clearFastTimeout"](Scope[54][6])
	ACCU = clearImmediate(Scope[54][4])
	ACCU = clearImmediate(Scope[54][5])
	return undefined
}
function func_unknown_1002346()
{
	r0 = setImmediate(func_unknown_1002366)
	ACCU = Scope[54][4]
	Scope[54][4] = r0
	return undefined
}
function func_unknown_1002366()
{
	r0 = setImmediate(func_unknown_1002386)
	ACCU = Scope[54][5]
	Scope[54][5] = r0
	return undefined
}
function func_unknown_1002386()
{
	r1 = Scope[54][3][<invalid-map:65726564]()
	return Scope[1][1938](r1, Scope[54][2])
}
function func_unknown_1000832(a0, a1)
{
	r1 = this["_maxCachedSessions"]
	if (!r1 === 0)
	{
		r1 = this["_sessionCache"]
		r1 = r1["size"]
		if (r1 >= this["_maxCachedSessions"])
		{
			r3 = this["_sessionCache"]
			r2 = r3["keys"]
			r2 = r2()
			r1 = r2["next"]
			r1 = r1()
			r0 = r1["value"]
			r2 = this["_sessionCache"]
			r1 = r2[<invalid-map:656c6564]
			ACCU = r1(r0)
		}
		r2 = this["_sessionCache"]
		r1 = r2["set"]
		ACCU = r1(a0, a1)
	}
	return undefined
}
function func_unknown_1000792(a0)
{
	r1 = this["_sessionCache"]
	r0 = r1["get"]
	return r0(a0)
}
function func_unknown_1000732(a0)
{
	this["_maxCachedSessions"] = a0
	this["_sessionCache"] = new Map(r0)
	return undefined
}
function func_unknown_1000596(a0, a1)
{
	r0 = this["_maxCachedSessions"]
	if (!(r0 === 0))
	{
		r1 = this["_sessionCache"]
		r0 = r1["set"]
		ACCU = WeakRef
		r3 = new WeakRef(r1)
		ACCU = r0(a0, r3)
		r1 = this["_sessionRegistry"]
		r0 = r1[<invalid-map:69676572]
		ACCU = r0(a1, a0)
	}
	return undefined
}
function func_unknown_1000531(a0)
{
	r2 = this["_sessionCache"]
	r1 = r2["get"]
	ACCU = r1(a0)
	r0 = r1(a0)
	if (r1(a0))
	{
		r1 = r0[<invalid-map:65726564]
		ACCU = r1()
	}
	else
	{
		ACCU = null
	}
	return ACCU
}
function func_unknown_1000262(a0)
{
	Scope[55][2] = this
	Scope[55][2]["_maxCachedSessions"] = a0
	Scope[55][2]["_sessionCache"] = new Map(Scope[1])
	ACCU = Scope[1][68]["FinalizationRegistry"]
	Scope[55][2]["_sessionRegistry"] = new Scope[1][68]["FinalizationRegistry"](func_unknown_1000369)
	return undefined
}
function func_unknown_1000369(a0)
{
	if (Scope[55][2]["_sessionCache"]["size"] < Scope[55][2]["_maxCachedSessions"])
	{
		return undefined
	}
	r0 = Scope[55][2]["_sessionCache"]["get"](a0)
	if (!(Scope[55][2]["_sessionCache"]["get"](a0) === undefined))
	{
		r1 = r0[<invalid-map:65726564]
		if (r1() === undefined)
		{
			ACCU = Scope[55][2]["_sessionCache"][<invalid-map:656c6564](a0)
		}
	}
	return undefined
}
function func_unknown_999988()
{
	ACCU = Scope[1][1914]
	Scope[1][1914] = 0
	Scope[1][1919]["length"] = 0
	ACCU = <undefined(Scope[1][1917])
	Scope[1][1917] = null
	return undefined
}
function func_unknown_999955(a0)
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
	Scope[1][1914] = (Scope[1][1914] + ((r0 - Scope[1][1915]) + 1))
	ACCU = Scope[1][1924]()
	ACCU = Scope[1][1924]()
	return undefined
}
function func_unknown_999937()
{
	return Scope[1][1914]
}
function func_unknown_999919(a0)
{
	r0 = a0[<invalid-map:61656c63]
	ACCU = r0()
	return undefined
}
function func_unknown_999873(a0, a1, a2)
{
	ACCU = Scope[1][1927]
	r1 = a0
	r2 = a1
	r3 = a2
	return new Scope[1][1927](r1, r2, r3)
}
function func_unknown_999822(a0)
{
	if (a0[Scope[1][1918]])
	{
		r0 = a0[<invalid-map:61656c63]
		ACCU = r0()
	}
	else
	{
		ACCU = <undefined(a0)
	}
	return undefined
}
function func_unknown_999756(a0, a1, a2)
{
	ACCU = a1 <= Scope[1][1915]
	if (a1 <= Scope[1][1915])
	{
		r1 = a0
		r2 = a1
		r3 = a2
		ACCU = <undefined(r1, r2, r3)
	}
	else
	{
		ACCU = Scope[1][1927]
		r1 = a0
		r2 = a1
		r3 = a2
		ACCU = new Scope[1][1927](r1, r2, r3)
	}
	return ACCU
}
function func_unknown_999700()
{
	this["_state"] = Scope[1][1921]
	this["_idleStart"] = -1
	return undefined
}
function func_unknown_999618()
{
	r0 = this["_state"]
	if (r0 === Scope[1][1920])
	{
		ACCU = Scope[1][1919][<invalid-map:68737570](this)
	}
	ACCU = !(Scope[1][1917])
	if (!!(Scope[1][1917]))
	{
		ACCU = Scope[1][1919]["length"] === 1
	}
	if (ACCU)
	{
		ACCU = Scope[1][1925]()
	}
	this["_state"] = Scope[1][1922]
	return undefined
}
function func_unknown_999402(a0, a1, a2)
{
	r1 = this
	ACCU = Scope[1][7](r1, Scope[1][1926], true)
	r2 = "_state"
	r1 = this
	ACCU = Scope[1][7](r1, r2, Scope[1][1920])
	r2 = "_idleTimeout"
	r1 = this
	ACCU = Scope[1][7](r1, r2, -1)
	r2 = "_idleStart"
	r1 = this
	ACCU = Scope[1][7](r1, r2, -1)
	r2 = "_onTimeout"
	ACCU = Scope[1][7](this, r2)
	r2 = "_timerArg"
	ACCU = Scope[1][7](this, r2)
	this["_onTimeout"] = a0
	this["_idleTimeout"] = a1
	this["_timerArg"] = a2
	r0 = this["refresh"]
	ACCU = r0()
	return undefined
}
function func_unknown_998531(a0, a1)
{
	if (!a1)
	ACCU = typeof(a1) == "object"
		|| (!typeof(a1) == "object")
	{
		r1 = "handler must be an object"
		ACCU = Scope[1][1904]
		ACCU = new Scope[1][1904](r1)
		throw new Scope[1][1904](r1)
	}
	try
	{
		if (!a0)
			|| (!typeof(a0) == "object")
		{
			r2 = "opts must be an object."
			ACCU = Scope[1][1904]
			throw new Scope[1][1904](r2)
		}
		if (this[Scope[1][1908]])
			|| (this[Scope[1][1911]])
		{
			throw new Scope[1][1902](<context>)
		}
		if (this[Scope[1][1907]])
		{
			throw new Scope[1][1903](<context>)
		}
		r1 = this[Scope[1][1913]]
		ACCU = r1(a0, a1)
		return r1(a0, a1)
	}
	catch {}
	r1 = ACCU
	ACCU = null
	r1 = Scope[1]
	if (!typeof(a1["onError"]) == "function")
	{
		r3 = "invalid onError method"
		ACCU = Scope[1][1904]
		throw new Scope[1][1904](r3)
	}
	r2 = a1["onError"]
	ACCU = r2(Scope[56][2])
	return false
}
function func_unknown_998339(a0, a1)
{
	if (!this[Scope[1][1910]])
	r2 = this[Scope[1][1910]]
	r2 = r2["length"]
		|| (r2 === 0)
	{
		this[Scope[1][1913]] = this[Scope[1][1909]]
		r2 = this[Scope[1][1909]]
		return r2(a0, a1)
	}
	r3 = this[Scope[1][1909]]
	r2 = r3["bind"]
	r0 = r2(this)
	r2 = this[Scope[1][1910]]
	r1 = (r2["length"] - 1)
	while (true)
	{
		if (!r1 >= 0) break
		r3 = this[Scope[1][1910]]
		r2 = r3[r1]
		r0 = r2(r0)
		r1--
		r1 = r1
	}
	this[Scope[1][1913]] = r0
	return r0(a0, a1)
}
function func_unknown_997884(a0, a1)
{
	Scope[57][2] = this
	Scope[57][4] = a0
	Scope[57][3] = a1
	Scope[57][5] = null
	if (typeof(Scope[57][4]) == "function")
	{
		Scope[57][3] = Scope[57][4]
		Scope[57][4] = null
	}
	if (Scope[57][3] == undefined)
	{
		ACCU = Promise
		return new Promise(func_unknown_997958)
	}
	if (!typeof(Scope[57][3]) == "function")
	{
		r2 = "invalid callback"
		ACCU = Scope[1][1904]
		throw new Scope[1][1904](r2)
	}
	if (Scope[57][2][Scope[1][1908]])
	{
		if (Scope[57][2][Scope[1][1911]])
		{
			ACCU = Scope[57][2][Scope[1][1911]][<invalid-map:68737570](Scope[57][3])
		}
		else
		{
			ACCU = <undefined(func_unknown_998114)
		}
		return undefined
	}
	if (!Scope[57][4])
	{
		Scope[57][4] = new Scope[1][1902](Scope[1])
	}
	Scope[57][2][Scope[1][1908]] = true
	ACCU = Scope[57][2][Scope[1][1911]]
	if (!Scope[57][2][Scope[1][1911]])
	{
		ACCU = []
	}
	Scope[57][2][Scope[1][1911]] = ACCU
	ACCU = Scope[57][2][Scope[1][1911]][<invalid-map:68737570](Scope[57][3])
	Scope[57][5] = func_unknown_998212
	r2 = Scope[57][2][Scope[1][1905]](Scope[57][4])
	r1 = r2["then"]
	ACCU = r1(func_unknown_998310)
	return undefined
}
function func_unknown_998310()
{
	ACCU = <undefined(Scope[57][5])
	return undefined
}
function func_unknown_998212()
{
	r0 = Scope[57][2][Scope[1][1911]]
	Scope[57][2][Scope[1][1911]] = null
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		ACCU = r2(null, null)
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_998114()
{
	return Scope[57][3](null, null)
}
function func_unknown_997958(a0, a1)
{
	r0 = Scope[57]
	Scope[58][3] = a0
	Scope[58][2] = a1
	ACCU = Scope[57][2]["destroy"](Scope[57][4], func_unknown_997981)
	return undefined
}
function func_unknown_997981(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[58][2](a0)
	}
	else
	{
		ACCU = Scope[58][3](a1)
	}
	return ACCU
}
function func_unknown_997424(a0)
{
	r0 = Scope[1]
	Scope[59][2] = this
	Scope[59][3] = a0
	Scope[59][4] = null
	if (Scope[59][3] == undefined)
	{
		ACCU = Promise
		return new Promise(func_unknown_997461)
	}
	if (!typeof(Scope[59][3]) == "function")
	{
		r2 = "invalid callback"
		ACCU = Scope[1][1904]
		throw new Scope[1][1904](r2)
	}
	if (Scope[59][2][Scope[1][1908]])
	{
		ACCU = <undefined(func_unknown_997587)
		return undefined
	}
	if (Scope[59][2][Scope[1][1907]])
	{
		if (Scope[59][2][Scope[1][1912]])
		{
			ACCU = Scope[59][2][Scope[1][1912]][<invalid-map:68737570](Scope[59][3])
		}
		else
		{
			ACCU = <undefined(func_unknown_997668)
		}
		return undefined
	}
	Scope[59][2][Scope[1][1907]] = true
	ACCU = Scope[59][2][Scope[1][1912]][<invalid-map:68737570](Scope[59][3])
	Scope[59][4] = func_unknown_997730
	r3 = Scope[59][2][Scope[1][1906]]()
	r2 = r3["then"]
	r2 = r2(func_unknown_997827)
	r1 = r2["then"]
	ACCU = r1(func_unknown_997852)
	return undefined
}
function func_unknown_997852()
{
	ACCU = <undefined(Scope[59][4])
	return undefined
}
function func_unknown_997827()
{
	return Scope[59][2]["destroy"]()
}
function func_unknown_997730()
{
	r0 = Scope[59][2][Scope[1][1912]]
	Scope[59][2][Scope[1][1912]] = null
	r1 = 0
	while (true)
	{
		if (!r1 < r0["length"]) break
		r2 = r0[r1]
		ACCU = r2(null, null)
		r1++
		r1 = r1
	}
	return undefined
}
function func_unknown_997668()
{
	return Scope[59][3](null, null)
}
function func_unknown_997587()
{
	r1 = new Scope[1][1902](Scope[59][3])
	return Scope[59][3](r1, null)
}
function func_unknown_997461(a0, a1)
{
	r0 = Scope[59]
	Scope[60][3] = a0
	Scope[60][2] = a1
	ACCU = Scope[59][2][<undefined](func_unknown_997480)
	return undefined
}
function func_unknown_997480(a0, a1)
{
	ACCU = a0
	if (a0)
	{
		ACCU = Scope[60][2](a0)
	}
	else
	{
		ACCU = Scope[60][3](a1)
	}
	return ACCU
}
function func_unknown_997286(a0)
{
	if (a0)
	{
		r0 = (a0["length"] - 1)
		while (true)
		{
			if (!r0 >= 0) break
			r1 = this[Scope[1][1910]]
			if (typeof(r1[r0]) == "function") continue
			r2 = "interceptor must be an function"
			ACCU = Scope[1][1904]
			throw new Scope[1][1904](r2)
			r0--
			r0 = r0
		}
	}
	this[Scope[1][1910]] = a0
	return undefined
}
function func_unknown_997251()
{
	return this[Scope[1][1910]]
}
function func_unknown_997216()
{
	return this[Scope[1][1907]]
}
function func_unknown_997187()
{
	return this[Scope[1][1908]]
}
function func_unknown_997113()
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
	this[Scope[1][1908]] = false
	this[Scope[1][1911]] = null
	this[Scope[1][1907]] = false
	this[Scope[1][1912]] = []
	return this
}
function func_unknown_996743()
{
	r1 = ...
	r0 = ...
	r3 = Scope[1][10](this, Scope[1][1899])
	r2 = r3["destroy"]
	r4 = r1
	return r2.call(r3, ...r4)
}
function func_unknown_996699()
{
	r1 = ...
	r0 = ...
	r3 = Scope[1][10](this, Scope[1][1899])
	r2 = r3[<undefined]
	r4 = r1
	return r2.call(r3, ...r4)
}
function func_unknown_996660()
{
	r1 = ...
	r0 = ...
	r3 = Scope[1][10](this, Scope[1][1900])
	r2 = r3[<invalid-map:6c6c6163]
	r4 = this
	r5 = r1
	ACCU = r2.call(r3, r4, ...r5)
	return undefined
}
function func_unknown_996576(a0, a1)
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
	r4 = this
	ACCU = Scope[1][11](r4, Scope[1][1899], null)
	r4 = this
	ACCU = Scope[1][11](r4, Scope[1][1900], null)
	r4 = this
	r6 = a0
	ACCU = Scope[1][12](r4, Scope[1][1899], r6)
	r4 = this
	r6 = a1
	ACCU = Scope[1][12](r4, Scope[1][1900], r6)
	return this
}
function func_unknown_996203()
{
	r1 = ...
	r0 = ...
	r9 = r1[0]
	ACCU = Array[<invalid-map:72417369](r9)
	if (Array[<invalid-map:72417369](r9))
	{
		ACCU = r0[0]
	}
	else
	{
		ACCU = r0
	}
	r3 = ACCU
	r8 = this["dispatch"]
	r7 = r8["bind"]
	r4 = r7(this)
	r8 = GetIterator(r3)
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
			r14 = r7()
			if (r14["done"]) break
			r14 = r14["value"]
			r9 = false
			r2 = r14
			r6 = r2
			if (r6 == null) continue
			ACCU = typeof(r6) == "function"
			if (!typeof(r6) == "function")
			{
				r15 = "invalid interceptor, expected function received"
				r15 = (r15 + typeof(r6))
				ACCU = TypeError
				throw new TypeError(r15)
				ACCU = r6(r4)
				r4 = r6(r4)
				if (!ACCU == null)
				{
					if (typeof(r4) == "function")
					{
						r14 = r4["length"]
						if (r14 === 2) continue
						r15 = "invalid interceptor"
						ACCU = TypeError
						throw new TypeError(r15)
					}
					r11 = -1
					r10 = -1
				}
			}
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
				ACCU = r15()
			}
			catch {}
		}
	}
	if (r10 === 0)
	{
		ACCU = r12
		throw r11
	}
	ACCU = Scope[1][1901]
	r8 = this
	r9 = r4
	return new Scope[1][1901](r8, r9)
}
