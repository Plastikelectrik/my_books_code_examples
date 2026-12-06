from pathlib import Path

reports = Path("reports")
file = reports / "2026" / "q3_sales.xlsx"
print(file)
print(file.name, file.stem, file.suffix)
print(file.parent)
