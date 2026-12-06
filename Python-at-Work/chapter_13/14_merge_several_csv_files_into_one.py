import csv
from pathlib import Path

folder = Path("depots")
folder.mkdir(exist_ok=True)
(folder / "leeds.csv").write_text(
    "parcel,late\nP1,0\nP2,1\n", encoding="utf-8")
(folder / "york.csv").write_text(
    "parcel,late\nP3,1\n", encoding="utf-8")

with open("all_depots.csv", "w", newline="",
          encoding="utf-8") as out:
    writer = csv.DictWriter(
        out, fieldnames=["depot", "parcel", "late"])
    writer.writeheader()
    for path in sorted(folder.glob("*.csv")):
        with open(path, newline="", encoding="utf-8") as f:
            for row in csv.DictReader(f):
                writer.writerow({"depot": path.stem, **row})

print(Path("all_depots.csv").read_text(encoding="utf-8"))
