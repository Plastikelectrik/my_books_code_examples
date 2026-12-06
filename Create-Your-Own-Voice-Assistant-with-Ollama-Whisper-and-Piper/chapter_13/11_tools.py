# tools.py — complete, final version
import os, json, sqlite3, threading
from datetime import datetime
from zoneinfo import ZoneInfo
import requests

def get_time(timezone="UTC"):
    return datetime.now(ZoneInfo(timezone)).strftime("%I:%M %p")

def save_voice_note(content):
    os.makedirs("voice_notes", exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    with open(f"voice_notes/{ts}.txt", "w") as f:
        f.write(content)
    return "Note saved."

def list_voice_notes():
    os.makedirs("voice_notes", exist_ok=True)
    files = sorted(os.listdir("voice_notes"), reverse=True)[:5]
    if not files:
        return "You don't have any saved notes yet."
    notes = []
    for f in files:
        with open(f"voice_notes/{f}") as file:
            notes.append(file.read().strip())
    return "Here are your recent notes: " + "; ".join(notes)

def get_weather_spoken(city):
    try:
        geo = requests.get("https://geocoding-api.open-meteo.com/v1/search",
            params={"name": city, "count": 1}, timeout=10).json()
        if not geo.get("results"):
            return f"I couldn't find a place called {city}."
        lat, lon = geo["results"][0]["latitude"], geo["results"][0]["longitude"]
        w = requests.get("https://api.open-meteo.com/v1/forecast",
            params={"latitude": lat, "longitude": lon, "current_weather": True}, timeout=10).json()
        temp = w["current_weather"]["temperature"]
        return f"It's currently {temp} degrees Celsius in {city}."
    except requests.exceptions.RequestException:
        return "I couldn't check the weather right now."

TOOLS = {
    "get_time": get_time,
    "save_voice_note": save_voice_note,
    "list_voice_notes": list_voice_notes,
    "get_weather_spoken": get_weather_spoken,
}

TOOL_DEFS = [
    {"type": "function", "function": {"name": "get_time", "description": "Get the current time",
        "parameters": {"type": "object", "properties": {"timezone": {"type": "string"}}, "required": []}}},
    {"type": "function", "function": {"name": "save_voice_note", "description": "Save a spoken note",
        "parameters": {"type": "object", "properties": {"content": {"type": "string"}}, "required": ["content"]}}},
    {"type": "function", "function": {"name": "list_voice_notes", "description": "List recent saved notes",
        "parameters": {"type": "object", "properties": {}}}},
    {"type": "function", "function": {"name": "get_weather_spoken", "description": "Get current weather for a city",
        "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}},
]
