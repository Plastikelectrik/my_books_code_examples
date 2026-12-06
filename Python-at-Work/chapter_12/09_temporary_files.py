import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    scratch = Path(tmp) / "work.txt"
    scratch.write_text("temporary data", encoding="utf-8")
    print(scratch.exists())
print(scratch.exists())
