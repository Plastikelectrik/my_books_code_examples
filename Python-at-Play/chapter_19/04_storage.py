# storage.py - safe JSON saving for settings and progress
import copy
import json
import os
import sys
from pathlib import Path

APP_NAME = "LanternRun"
SAVE_VERSION = 2
DEFAULTS = {
    "version": SAVE_VERSION,
    "settings": {"volume": 0.6, "shake": True, "fullscreen": False},
    "best_time": None,
    "runs_completed": 0,
}


def data_dir(app=APP_NAME):
    override = os.environ.get("LANTERN_RUN_DATA")
    if override:
        return Path(override)
    if sys.platform == "win32":
        base = Path(os.environ.get("APPDATA", Path.home()))
    elif sys.platform == "darwin":
        base = Path.home() / "Library" / "Application Support"
    else:
        base = Path(os.environ.get("XDG_DATA_HOME",
                                   Path.home() / ".local" / "share"))
    return base / app


def merge(defaults, loaded):
    result = {}
    for key, default in defaults.items():
        value = loaded.get(key, default)
        if isinstance(default, dict) and isinstance(value, dict):
            value = merge(default, value)
        result[key] = value
    return result


def migrate(data):
    if data.get("version", 1) < 2:
        # version 1 called the best time "best"
        data["best_time"] = data.pop("best", None)
    data["version"] = SAVE_VERSION
    return data


class SaveFile:
    def __init__(self, path=None):
        self.path = Path(path) if path else data_dir() / "save.json"
        self.data = self.load()

    def load(self):
        try:
            text = self.path.read_text(encoding="utf-8")
            loaded = json.loads(text)
            if not isinstance(loaded, dict):
                raise ValueError("save file is not a dictionary")
        except FileNotFoundError:
            return copy.deepcopy(DEFAULTS)
        except (OSError, ValueError) as error:
            kind = type(error).__name__
            print(f"Could not read {self.path.name} ({kind})")
            self.path.replace(self.path.with_suffix(".damaged"))
            return copy.deepcopy(DEFAULTS)
        return merge(DEFAULTS, migrate(loaded))

    def save(self):
        self.path.parent.mkdir(parents=True, exist_ok=True)
        temporary = self.path.with_suffix(".tmp")
        text = json.dumps(self.data, indent=2)
        temporary.write_text(text, encoding="utf-8")
        os.replace(temporary, self.path)

    @property
    def settings(self):
        return self.data["settings"]
