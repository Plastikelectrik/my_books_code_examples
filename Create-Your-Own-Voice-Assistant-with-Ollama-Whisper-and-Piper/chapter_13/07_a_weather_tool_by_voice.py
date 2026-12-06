import requests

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

weather_tool = {
    "type": "function",
    "function": {"name": "get_weather_spoken", "description": "Get the current weather for a city, phrased for speech",
        "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}},
}
