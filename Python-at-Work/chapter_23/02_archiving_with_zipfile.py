import zipfile
from pathlib import Path

files = sorted(Path("weekly").glob("*.csv"))
with zipfile.ZipFile("2026-W10_orders.zip", "w",
                     compression=zipfile.ZIP_DEFLATED) as zf:
    for f in files:
        zf.write(f, arcname=f.name)

with zipfile.ZipFile("2026-W10_orders.zip") as zf:
    for name in zf.namelist():
        print(name)
