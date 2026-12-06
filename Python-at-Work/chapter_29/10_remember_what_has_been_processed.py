import json
from pathlib import Path

STATE = Path("processed.json")

def load_done() -> set[str]:
    if STATE.exists():
        return set(json.loads(STATE.read_text("utf-8")))
    return set()

def mark_done(done: set[str], name: str) -> None:
    done.add(name)
    STATE.write_text(json.dumps(sorted(done)), "utf-8")

done = load_done()
for name in ["a.csv", "b.csv"]:
    if name not in done:
        print("importing", name)
        mark_done(done, name)
