import csv
import json

with open("orders.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

print(json.dumps(rows[0], indent=2))
