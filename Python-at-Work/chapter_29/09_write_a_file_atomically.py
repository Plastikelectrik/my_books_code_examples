import os
import tempfile
from pathlib import Path

def write_atomic(path: Path, text: str) -> None:
    fd, tmp = tempfile.mkstemp(dir=path.parent, suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(tmp, path)

write_atomic(Path("summary.txt"), "All depots OK\n")
print(Path("summary.txt").read_text(encoding="utf-8"), end="")
