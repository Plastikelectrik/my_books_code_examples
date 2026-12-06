from pathlib import Path

def unique_path(path: Path) -> Path:
    candidate, n = path, 1
    while candidate.exists():
        candidate = path.with_stem(f"{path.stem} ({n})")
        n += 1
    return candidate

print(unique_path(Path("Archive") / "2026" / "scan.pdf"))
