import json
import os
from pathlib import Path

SCORE_FILE = Path("best_score.json")


def load_best():
    try:
        return int(json.loads(SCORE_FILE.read_text())["best"])
    except (OSError, ValueError, KeyError, TypeError):
        return 0


def save_best(score):
    temporary = SCORE_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps({"best": score}))
    os.replace(temporary, SCORE_FILE)


print(load_best())
save_best(4800)
print(load_best())
