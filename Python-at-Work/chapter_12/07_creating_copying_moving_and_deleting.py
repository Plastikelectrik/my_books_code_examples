from pathlib import Path
import shutil

archive = Path("Archive") / "2026"
archive.mkdir(parents=True, exist_ok=True)

src = Path("Incoming") / "scan.pdf"
shutil.copy2(src, archive / "scan.pdf")          # copy
(Path("Incoming") / "notes.txt").rename(
    Path("Incoming") / "notes_old.txt")           # rename
shutil.move(src, archive / "scan_moved.pdf")      # move
(Path("Incoming") / "notes_old.txt").unlink()     # delete
print(sorted(p.name for p in archive.iterdir()))
