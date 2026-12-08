# Book: Claude Code for DevOps — Example 125
"""Minimal alert webhook receiver (Flask)."""
import json
import subprocess
import threading

from flask import Flask, request

app = Flask(__name__)
PROMPT = open("enrich/prompt.md").read()


def enrich(alert: dict) -> None:
    prompt = PROMPT.replace(
        "{{ALERT}}", json.dumps(alert, indent=1))
    result = subprocess.run(
        ["claude", "--bare", "-p", prompt,
         "--mcp-config", "enrich/mcp.json",
         "--settings", "enrich/settings.json",
         "--permission-mode", "dontAsk",
         "--max-turns", "15",
         "--max-budget-usd", "0.50",
         "--model", "sonnet",
         "--output-format", "json"],
        capture_output=True, text=True, timeout=240)
    summary = json.loads(result.stdout)["result"]
    post_to_incident_channel(alert, summary)


def post_to_incident_channel(alert, summary):
    # Replace with your chat or paging API call.
    print(alert["labels"]["alertname"], summary)


@app.post("/alert")
def receive():
    payload = request.get_json(force=True)
    for alert in payload.get("alerts", []):
        if alert.get("status") == "firing":
            threading.Thread(target=enrich,
                             args=(alert,)).start()
    return {"queued": True}
