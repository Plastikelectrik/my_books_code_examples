# tools.py — complete
import os, json
from datetime import datetime
from zoneinfo import ZoneInfo

def get_time(timezone="UTC"):
    return datetime.now(ZoneInfo(timezone)).strftime("%I:%M %p")

def save_voice_note(content):
    os.makedirs("voice_notes", exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    with open(f"voice_notes/{ts}.txt", "w") as f:
        f.write(content)
    return "Note saved."

TOOLS = {"get_time": get_time, "save_voice_note": save_voice_note}
TOOL_DEFS = [
    {"type": "function", "function": {"name": "get_time", "description": "Get the current time",
        "parameters": {"type": "object", "properties": {"timezone": {"type": "string"}}, "required": []}}},
    {"type": "function", "function": {"name": "save_voice_note", "description": "Save a spoken note",
        "parameters": {"type": "object", "properties": {"content": {"type": "string"}}, "required": ["content"]}}},
]
