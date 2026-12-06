# organize_inbox.py
from datetime import datetime
from pathlib import Path
import shutil

DRY_RUN = True
SOURCE = Path("Incoming")
TARGET = Path("Sorted")
TYPES = {
    ".pdf": "PDF", ".csv": "Data", ".xlsx": "Spreadsheets",
    ".docx": "Documents", ".jpg": "Images", ".png": "Images",
}

def destination_for(file: Path) -> Path:
    year = datetime.fromtimestamp(file.stat().st_mtime).year
    kind = TYPES.get(file.suffix.lower(), "Other")
    return TARGET / str(year) / kind / file.name

def main() -> None:
    moved = 0
    for file in sorted(SOURCE.iterdir()):
        if not file.is_file():
            continue
        dest = destination_for(file)
        if dest.exists():
            print(f"SKIP (exists): {file.name}")
            continue
        print(f"{file.name}  ->  {dest.parent}")
        if not DRY_RUN:
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(file, dest)
        moved += 1
    action = "would move" if DRY_RUN else "moved"
    print(f"{action} {moved} file(s)")

if __name__ == "__main__":
    main()
