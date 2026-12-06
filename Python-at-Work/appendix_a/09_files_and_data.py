from pathlib import Path
p = Path("data") / "orders.csv"
p.read_text(encoding="utf-8")
p.write_text("text", encoding="utf-8")
with p.open(encoding="utf-8") as f:
    for line in f: ...

import csv, json
with open(p, newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
data = json.loads(text); text = json.dumps(data, indent=2)
