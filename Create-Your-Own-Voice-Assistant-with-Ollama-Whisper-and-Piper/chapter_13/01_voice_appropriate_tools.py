from datetime import datetime
from zoneinfo import ZoneInfo

def get_time(timezone="UTC"):
    return datetime.now(ZoneInfo(timezone)).strftime("%I:%M %p")

def get_date():
    return datetime.now().strftime("%A, %B %d")

time_tool = {
    "type": "function",
    "function": {"name": "get_time", "description": "Get the current time in a timezone",
        "parameters": {"type": "object", "properties": {"timezone": {"type": "string"}}, "required": []}},
}
date_tool = {
    "type": "function",
    "function": {"name": "get_date", "description": "Get today's date", "parameters": {"type": "object", "properties": {}}},
}
