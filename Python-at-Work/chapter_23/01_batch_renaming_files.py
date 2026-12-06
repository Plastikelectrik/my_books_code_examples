from pathlib import Path

folder = Path("weekly")
folder.mkdir(exist_ok=True)
for name in ["Orders Leeds.csv", "orders york .CSV",
             "ORDERS-hull.csv"]:
    (folder / name).write_text("x", encoding="utf-8")

def new_name(path: Path, week: str) -> str:
    depot = path.stem.lower().replace("orders", "")
    depot = depot.strip(" -_").replace(" ", "_")
    return f"{week}_orders_{depot}{path.suffix.lower()}"

DRY_RUN = False
for path in sorted(folder.glob("*")):
    target = path.with_name(new_name(path, "2026-W10"))
    print(f"{path.name!r:24} -> {target.name}")
    if not DRY_RUN:
        path.rename(target)
