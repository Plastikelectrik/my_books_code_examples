"""python -m contract_dates.exam: a contract with five deadlines.

The deadlines and the two dates that are not deadlines are written
by us from the contract, before the run.
"""

from datetime import date
from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .finder import find

DEADLINES = [
    date(2027, 3, 15),
    date(2027, 4, 10),
    date(2027, 6, 30),
    date(2027, 9, 1),
    date(2027, 12, 31),
]
NOT_DEADLINES = [date(2027, 1, 1), date(2027, 2, 3)]

if __name__ == "__main__":
    text = (Path(__file__).parent / "samples" / "contract.txt").read_text(
        encoding="utf-8"
    )
    exam, model = Exam("contract dates"), Local()
    deadlines, doubts = find(text, model)
    if any("Ollama" in doubt for doubt in doubts):
        raise SystemExit("Stopped: Ollama is not running.")
    found = [day for _, day in deadlines]
    for doubt in doubts:
        print("doubt:", doubt)
    for day in DEADLINES:
        exam.check("deadline found", str(day), day in found, True)
    for day in NOT_DEADLINES:
        exam.check("no false deadline", str(day), day not in found, True)
    ok = exam.report(**{"deadline found": 5, "no false deadline": 2})
    raise SystemExit(0 if ok else 1)
