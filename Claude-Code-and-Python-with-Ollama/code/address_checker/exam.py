"""python -m address_checker.exam: eight invented addresses, a real model.

The truth is written by us: four codes are valid, four are not.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .checker import find_line, verdict

# the postal line of each address, and whether its code is valid
TRUTH = [
    ("41001 Sevilla", "valid"),
    ("46001 Valencia", "valid"),
    ("1234 Pueblo Viejo", "invalid"),
    ("08001 Barcelona", "valid"),
    ("99999 Nowhere", "invalid"),
    ("28013 Madrid", "valid"),
    ("4100A Sevilla", "invalid"),
    ("00100 Ciudad Sur", "invalid"),
]

if __name__ == "__main__":
    exam, model = Exam("address checker"), Local()
    blocks = (Path(__file__).parent / "samples" / "addresses.txt").read_text(
        encoding="utf-8"
    ).split("\n---\n")
    for number, (block, (postal, truth)) in enumerate(zip(blocks, TRUTH), start=1):
        line, reason = find_line(block, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: address {number}: {reason}")
        label = verdict(line) if line else "doubt"
        exam.check("line found", str(number), line, postal)
        exam.check("verdict right", str(number), label, truth)
    ok = exam.report(**{"line found": 7, "verdict right": 7})
    raise SystemExit(0 if ok else 1)
