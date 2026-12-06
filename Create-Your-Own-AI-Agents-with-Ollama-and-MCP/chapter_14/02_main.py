# main.py
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
import uuid, asyncio

app = FastAPI()
jobs = {}  # job_id -> {"status": ..., "result": ...}

class GoalRequest(BaseModel):
    goal: str

async def execute_job(job_id, goal):
    jobs[job_id]["status"] = "running"
    try:
        result = await run_guarded_agent(goal, "~/mcp-server/server.py")
        jobs[job_id]["status"] = "completed"
        jobs[job_id]["result"] = result
    except Exception as e:
        jobs[job_id]["status"] = "failed"
        jobs[job_id]["result"] = str(e)

@app.post("/goals")
async def submit_goal(req: GoalRequest, background_tasks: BackgroundTasks):
    job_id = str(uuid.uuid4())
    jobs[job_id] = {"status": "queued", "result": None}
    background_tasks.add_task(lambda: asyncio.run(execute_job(job_id, req.goal)))
    return {"job_id": job_id, "status": "queued"}

@app.get("/goals/{job_id}")
def get_job(job_id: str):
    if job_id not in jobs:
        return {"error": "job not found"}
    return jobs[job_id]
