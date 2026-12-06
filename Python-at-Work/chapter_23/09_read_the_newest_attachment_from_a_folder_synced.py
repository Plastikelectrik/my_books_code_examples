import time
from pathlib import Path

def newest(folder: Path, pattern: str, max_age_days=8):
    files = list(folder.glob(pattern))
    if not files:
        return None
    best = max(files, key=lambda p: p.stat().st_mtime)
    age = (time.time() - best.stat().st_mtime) / 86400
    return best if age <= max_age_days else None

print(newest(Path("weekly"), "*.csv") is not None)
