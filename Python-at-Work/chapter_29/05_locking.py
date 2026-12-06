import os
import sys
from pathlib import Path

LOCK = Path("import.lock")

try:
    fd = os.open(LOCK, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
except FileExistsError:
    print("Another run is in progress; exiting.",
          file=sys.stderr)
    sys.exit(0)
try:
    print("working...")          # the real job goes here
finally:
    os.close(fd)
    LOCK.unlink()
