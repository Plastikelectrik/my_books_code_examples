from pathlib import Path

EXPECTED = ["leeds", "york", "hull"]

def check_inputs(folder: Path, week: str) -> list[Path]:
    paths = [folder / f"{week}_orders_{d}.csv" for d in EXPECTED]
    missing = [p.name for p in paths if not p.exists()]
    if missing:
        raise FileNotFoundError(f"missing: {', '.join(missing)}")
    return paths

print(len(check_inputs(Path("weekly"), "2026-W10")))
