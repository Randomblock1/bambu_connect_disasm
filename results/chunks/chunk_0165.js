function func_unknown_209425(a0)
{
	ACCU = a0
	if (a0)
	{
		r5 = a0[Scope[1350][5]]
		if (!a0[Scope[1350][5]] == null)
		ACCU = r5
			&& (!r5 == undefined)
		{
			ACCU = r5
		}
		else
		{
			ACCU = a0["readableErrored"]
		}
		r4 = ACCU
		if (!ACCU == null)
		ACCU = r4
			&& (!r4 == undefined)
		{
			ACCU = r4
		}
		else
		{
			ACCU = a0["writableErrored"]
		}
		r3 = ACCU
		if (!ACCU == null)
		ACCU = r3
			&& (!r3 == undefined)
		{
			ACCU = r3
		}
		else
		{
			r6 = a0["_readableState"]
			if (a0["_readableState"] == null)
			ACCU = r6
				|| (r6 == undefined)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = r6["errorEmitted"]
			}
		}
		r2 = ACCU
		if (!ACCU == null)
		ACCU = r2
			&& (!r2 == undefined)
		{
			ACCU = r2
		}
		else
		{
			r7 = a0["_writableState"]
			if (a0["_writableState"] == null)
			ACCU = r7
				|| (r7 == undefined)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = r7["errorEmitted"]
			}
		}
		r1 = ACCU
		if (!ACCU == null)
		ACCU = r1
			&& (!r1 == undefined)
		{
			ACCU = r1
		}
		else
		{
			r8 = a0["_readableState"]
			if (a0["_readableState"] == null)
			ACCU = r8
				|| (r8 == undefined)
			{
				ACCU = undefined
			}
			else
			{
				ACCU = r8["errored"]
			}
		}
		r0 = ACCU
		if (!ACCU == null)
		ACCU = r0
			&& (!r0 == undefined)
		{
			ACCU = r0
		}
		else
		{
			r9 = a0["_writableState"]
			ACCU = a0["_writableState"] === null
			if (!a0["_writableState"] === null)
			{
				ACCU = r9 === undefined
			}
			if (!(ACCU))
			{
				ACCU = r9["errored"]
			}
		}
	}
	//ToBoolean
	return ACCU
}
