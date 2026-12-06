from datetime import datetime
from zoneinfo import ZoneInfo

def get_time(timezone="UTC"):
    try:
        return datetime.now(ZoneInfo(timezone)).strftime("%Y-%m-%d %H:%M:%S %Z")
    except Exception as e:
        return f"Error: {e}"

time_tool = {
    "type": "function",
    "function": {
        "name": "get_time",
        "description": "Get the current date and time in a given IANA timezone, e.g. 'America/New_York'.",
        "parameters": {
            "type": "object",
            "properties": {"timezone": {"type": "string"}},
            "required": [],
        },
    },
}

TOOLS["get_time"] = get_time
TOOL_DEFS.append(time_tool)
