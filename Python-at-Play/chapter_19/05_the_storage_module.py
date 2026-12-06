import json
from pathlib import Path

from storage import SaveFile

path = Path("test_save") / "save.json"
first = SaveFile(path)
print(first.data["best_time"], first.settings["volume"])

first.data["best_time"] = 41.3
first.save()
print(SaveFile(path).data["best_time"])

path.write_text(json.dumps({"version": 1, "best": 55.0}))
print(SaveFile(path).data["best_time"])

path.write_text("{ this is not json")
print(SaveFile(path).data["best_time"])
print(path.with_suffix(".damaged").exists())
