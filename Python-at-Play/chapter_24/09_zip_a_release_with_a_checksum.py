import hashlib
import shutil
from pathlib import Path

folder = Path("release/LanternRun")
folder.mkdir(parents=True, exist_ok=True)
(folder / "README.txt").write_text("Double-click to play.\n")
archive = shutil.make_archive("LanternRun-1.1.0-windows", "zip",
                              root_dir="release")
digest = hashlib.sha256(Path(archive).read_bytes()).hexdigest()
print(Path(archive).name, len(digest), "hex digits")
