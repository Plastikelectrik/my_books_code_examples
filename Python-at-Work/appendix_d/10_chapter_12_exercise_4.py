from pathlib import Path

def big_logs(folder: Path, min_mb: float = 1.0):
    limit = min_mb * 1024 * 1024
    return [p for p in folder.rglob("*.log")
            if p.stat().st_size > limit]

print(big_logs(Path(".")))
