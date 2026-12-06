import json
import os
from pathlib import Path


def save_atomic(path, data):
    path = Path(path)
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(data, indent=2), encoding="utf-8")
    os.replace(temporary, path)


save_atomic("demo.json", {"best_time": 41.3})
print(Path("demo.json").read_text(encoding="utf-8"))
