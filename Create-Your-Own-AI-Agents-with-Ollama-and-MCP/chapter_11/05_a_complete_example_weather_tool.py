def get_weather(city: str) -> str:
    try:
        geo = requests.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={"name": city, "count": 1}, timeout=10,
        ).json()
        if not geo.get("results"):
            return f"Error: could not find location '{city}'"
        lat, lon = geo["results"][0]["latitude"], geo["results"][0]["longitude"]

        weather = requests.get(
            "https://api.open-meteo.com/v1/forecast",
            params={"latitude": lat, "longitude": lon, "current_weather": True},
            timeout=10,
        ).json()
        cw = weather["current_weather"]
        return f"{city}: {cw['temperature']}°C, wind {cw['windspeed']} km/h"
    except requests.exceptions.RequestException as e:
        return f"Error fetching weather: {e}"
