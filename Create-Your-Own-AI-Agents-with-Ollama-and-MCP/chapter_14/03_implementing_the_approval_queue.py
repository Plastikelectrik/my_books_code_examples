pending_approvals = {}  # approval_id -> {"job_id":..., "tool":..., "args":..., "event": asyncio.Event(), "decision": None}

async def request_approval(job_id, tool_name, args):
    approval_id = str(uuid.uuid4())
    event = asyncio.Event()
    pending_approvals[approval_id] = {
        "job_id": job_id, "tool": tool_name, "args": args,
        "event": event, "decision": None,
    }
    await event.wait()  # blocks this job's execution, not the whole server
    decision = pending_approvals.pop(approval_id)["decision"]
    return decision

@app.get("/approvals")
def list_approvals():
    return {aid: {"job_id": a["job_id"], "tool": a["tool"], "args": a["args"]}
            for aid, a in pending_approvals.items()}

@app.post("/approvals/{approval_id}")
def resolve_approval(approval_id: str, approved: bool):
    if approval_id in pending_approvals:
        pending_approvals[approval_id]["decision"] = approved
        pending_approvals[approval_id]["event"].set()
    return {"resolved": approval_id, "approved": approved}
