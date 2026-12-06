import json
from pathlib import Path

DEFAULTS = {"currency": "USD", "alert_rate": 0.05}

def load_settings(path=Path("settings.json")):
    try:
        user = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        user = {}
    return DEFAULTS | user

print(load_settings())
