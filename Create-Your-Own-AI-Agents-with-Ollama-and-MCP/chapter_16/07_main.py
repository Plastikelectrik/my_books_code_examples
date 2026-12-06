# main.py — complete structure
from fastapi import FastAPI, BackgroundTasks
from guardrails import check_kill_switch, detect_repetition, SAFE_SYSTEM_PROMPT, GUARDRAIL_POLICY
from memory import init_db, recall_all, remember, forget
from sandbox import read_file, write_file
from web_tools import web_search
from metrics import log_step, record_job_metrics
from orchestrator import make_subagent_tool
import uuid, asyncio, time

app = FastAPI()
jobs = {}
pending_approvals = {}
init_db()

@app.post("/goals")
async def submit_goal(req, background_tasks: BackgroundTasks):
    job_id = str(uuid.uuid4())
    jobs[job_id] = {"status": "queued", "result": None}
    background_tasks.add_task(lambda: asyncio.run(execute_job(job_id, req.goal)))
    return {"job_id": job_id, "status": "queued"}

@app.get("/health")
def health():
    return {"status": "ok", "pending_approvals": len(pending_approvals)}
