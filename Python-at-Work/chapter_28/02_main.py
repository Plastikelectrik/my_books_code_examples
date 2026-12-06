# main.py
from fastapi import FastAPI

app = FastAPI(title="Brightline Tickets")

@app.get("/health")
def health():
    return {"status": "ok"}
