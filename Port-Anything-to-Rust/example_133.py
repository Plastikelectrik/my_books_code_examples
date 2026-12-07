# Book: Port Anything to Rust — Example 133
import json
import sys

seen = set()
for line in open(sys.argv[1], encoding="utf-8"):
    entry = json.loads(line)
    if entry.get("event") != "isbn_import":
        continue
    raw = entry["raw"]
    if raw in seen:
        continue
    seen.add(raw)
    case = {"fn": "split_isbn", "args": [raw]}
    print(json.dumps(case, ensure_ascii=False))
