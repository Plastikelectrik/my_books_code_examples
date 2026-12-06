# tuning.py - load tuning values from tuning.json
import json
from pathlib import Path

import enemies
import lantern_run
import player

TUNING_FILE = Path(__file__).parent / "tuning.json"
TARGETS = {
    ("player", "gravity"): (player, "GRAVITY"),
    ("player", "jump_speed"): (player, "JUMP_SPEED"),
    ("player", "run_speed"): (player, "RUN_SPEED"),
    ("player", "coyote_time"): (player, "COYOTE_TIME"),
    ("slime", "chase_speed"): (enemies, "CHASE_SPEED"),
    ("slime", "sight"): (enemies, "SIGHT"),
    ("light", "base"): (lantern_run, "BASE_LIGHT"),
    ("light", "per_lantern"): (lantern_run, "LIGHT_PER_LANTERN"),
}


def current_values():
    values = {}
    for (group, name), (module, attribute) in TARGETS.items():
        values.setdefault(group, {})[name] = getattr(module, attribute)
    return values


def apply(values):
    changed = []
    for (group, name), (module, attribute) in TARGETS.items():
        value = values.get(group, {}).get(name)
        if isinstance(value, (int, float)) and \
                value != getattr(module, attribute):
            setattr(module, attribute, value)
            changed.append(f"{group}.{name} = {value}")
    return changed


def load(path=TUNING_FILE):
    try:
        values = json.loads(Path(path).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return []
    except ValueError as error:
        print(f"Ignoring {path}: {error}")
        return []
    return apply(values)


def write_defaults(path=TUNING_FILE):
    text = json.dumps(current_values(), indent=2)
    Path(path).write_text(text, encoding="utf-8")
