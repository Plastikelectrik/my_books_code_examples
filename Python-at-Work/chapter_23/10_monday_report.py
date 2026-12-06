# monday_report.py
import csv
import logging
import os
import zipfile
from email.message import EmailMessage
from pathlib import Path

logger = logging.getLogger("monday")
DEPOTS = ["leeds", "york", "hull"]
RECIPIENTS = ["maya@brightline.example",
              "tom@brightline.example"]
TEST_MODE = os.environ.get("TEST_MODE", "1") == "1"

def depot_files(folder: Path, week: str) -> list[Path]:
    paths = [folder / f"{week}_orders_{d}.csv" for d in DEPOTS]
    missing = [p.name for p in paths if not p.exists()]
    if missing:
        raise FileNotFoundError(", ".join(missing))
    return paths

def count_rows(path: Path) -> int:
    with open(path, newline="", encoding="utf-8") as f:
        return sum(1 for _ in csv.DictReader(f))

def make_zip(paths: list[Path], target: Path) -> Path:
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
        for p in paths:
            z.write(p, arcname=p.name)
    return target

def run(folder: Path, week: str) -> EmailMessage:
    paths = depot_files(folder, week)
    counts = {p.stem.split("_")[-1]: count_rows(p)
              for p in paths}
    body = "\n".join(f"{d.title():<6}{n:>5} orders"
                     for d, n in counts.items())
    archive = make_zip(paths, folder / f"{week}_orders.zip")
    msg = EmailMessage()
    msg["To"] = ", ".join(RECIPIENTS)
    msg["Subject"] = f"Weekly orders {week}"
    msg.set_content(body)
    msg.add_attachment(archive.read_bytes(),
                       maintype="application", subtype="zip",
                       filename=archive.name)
    logger.info("Report built: %s", counts)
    return msg

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO,
                        format="%(levelname)s %(message)s")
    folder = Path("weekly")
    for d in DEPOTS:                       # demo data
        (folder / f"2026-W10_orders_{d}.csv").write_text(
            "order_id\nA-1\nA-2\n", encoding="utf-8")
    msg = run(folder, "2026-W10")
    if TEST_MODE:
        print(msg["Subject"])
        print(msg.get_body().get_content())
    # else: send(msg) from the Sending Email section
