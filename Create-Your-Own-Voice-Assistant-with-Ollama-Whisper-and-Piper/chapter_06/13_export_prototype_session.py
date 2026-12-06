# export_prototype_session.py
import json
from voice_loop import history

def export_session(path="session_export.json"):
    with open(path, "w") as f:
        json.dump(history, f, indent=2)
    print(f"Exported {len(history)} messages to {path}")

# Call after a testing session to save the full exchange for later review
