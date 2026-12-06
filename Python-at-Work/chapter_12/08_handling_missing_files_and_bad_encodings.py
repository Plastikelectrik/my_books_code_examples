from pathlib import Path

path = Path("missing_report.csv")
try:
    text = path.read_text(encoding="utf-8")
except FileNotFoundError:
    print(f"No such file: {path}")
except PermissionError:
    print(f"File is locked or protected: {path}")
