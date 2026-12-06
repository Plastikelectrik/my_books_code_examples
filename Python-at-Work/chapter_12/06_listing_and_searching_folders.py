from pathlib import Path

folder = Path("Incoming")
folder.mkdir(exist_ok=True)
for name in ["a.csv", "b.CSV", "scan.pdf", "notes.txt"]:
    (folder / name).write_text("demo", encoding="utf-8")

for item in sorted(folder.iterdir()):
    print(item.name)

csv_files = [p for p in folder.glob("*")
             if p.suffix.lower() == ".csv"]
print(sorted(p.name for p in csv_files))
