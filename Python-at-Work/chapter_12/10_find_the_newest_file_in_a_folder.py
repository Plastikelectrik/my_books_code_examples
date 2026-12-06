from pathlib import Path

exports = list(Path("Incoming").glob("*.csv"))
if exports:
    newest = max(exports, key=lambda p: p.stat().st_mtime)
    print("Using", newest.name)
else:
    print("No exports found")
