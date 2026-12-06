import csv
from decimal import Decimal, InvalidOperation
from pathlib import Path

Path("messy.csv").write_text(
    "order_id,total\nA-1,10.50\nA-2,\nA-3,ten\nA-4,7.25\n",
    encoding="utf-8")

good, bad = [], []
with open("messy.csv", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for row in reader:
        try:
            row["total"] = Decimal(row["total"])
            good.append(row)
        except InvalidOperation:
            bad.append((reader.line_num, row["total"]))

print(len(good), "good rows")
print("bad:", bad)
