# weather_agent.py
import requests, json

def get_weather(city):
    try:
        geo = requests.get("https://geocoding-api.open-meteo.com/v1/search",
            params={"name": city, "count": 1}, timeout=10).json()
        if not geo.get("results"):
            return f"Error: could not find {city}"
        lat, lon = geo["results"][0]["latitude"], geo["results"][0]["longitude"]
        w = requests.get("https://api.open-meteo.com/v1/forecast",
            params={"latitude": lat, "longitude": lon, "current_weather": True}, timeout=10).json()
        cw = w["current_weather"]
        return f"{city}: {cw['temperature']}C, wind {cw['windspeed']} km/h"
    except requests.exceptions.RequestException as e:
        return f"Error: {e}"

weather_tool_def = {
    "type": "function",
    "function": {"name": "get_weather", "description": "Get current weather for a city",
        "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}},
}

# Reuse run_agent from Chapter 4, with TOOLS = {"get_weather": get_weather}
# and TOOL_DEFS = [weather_tool_def]:
# print(run_agent("Compare the weather in Oslo and Nairobi right now."))
