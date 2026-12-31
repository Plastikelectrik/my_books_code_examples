"""python -m invoice_checker.exam: eight invoices, a real model.

The truth is written by us from the invoices, before the run.
The model only points at the total line. Python reads the amount and adds
the items. A total is right when it equals the truth. A verdict is right when
it equals the truth, and a doubt is never right.
"""

from decimal import Decimal
from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .checker import find_total, verdict

TRUTH = [
    (Decimal("252.50"), "adds up"),
    (Decimal("119.99"), "adds up"),
    (Decimal("120.00"), "does not add up"),
    (Decimal("45.50"), "adds up"),
    (Decimal("333.00"), "adds up"),
    (Decimal("47.00"), "does not add up"),
    (Decimal("1350.25"), "adds up"),
    (Decimal("19.80"), "adds up"),
]

if __name__ == "__main__":
    exam, model = Exam("invoice checker"), Local()
    text = (Path(__file__).parent / "samples" / "invoices.txt").read_text(
        encoding="utf-8"
    )
    blocks = [block for block in text.split("\n---\n") if block.strip()]
    for number, (block, (total_truth, verdict_truth)) in enumerate(
        zip(blocks, TRUTH), start=1
    ):
        total, reason = find_total(block, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: invoice {number}: {reason}")
        exam.check("total found", str(number), total, total_truth)
        exam.check("sum verdict", str(number), verdict(block, total), verdict_truth)
    ok = exam.report(**{"total found": 7, "sum verdict": 8})
    raise SystemExit(0 if ok else 1)
