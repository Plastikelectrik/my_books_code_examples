"""python -m attachment_checker.exam: eight emails, a real model.

The truth is written by us from the bodies: which names the body says are
attached, and which of those the header does not list.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .check import check

# the names the body says are attached, and the ones the header does not list
TRUTH = [
    (["budget.xlsx"], []),
    (["map.pdf", "photo.jpg"], ["map.pdf"]),
    (["contract.pdf"], []),
    (["slides.pptx"], ["slides.pptx"]),
    (["invoice.pdf", "report.xlsx"], ["invoice.pdf"]),
    ([], []),
    ([], []),
    (["minutes.pdf", "receipt.jpg"], ["receipt.jpg"]),
]

if __name__ == "__main__":
    exam, model = Exam("attachment checker"), Local()
    emails = (Path(__file__).parent / "samples" / "emails.txt").read_text(
        encoding="utf-8"
    ).split("\n---\n")
    for number, (email, (mentioned_truth, missing_truth)) in enumerate(
        zip(emails, TRUTH), start=1
    ):
        mentioned, missing, doubts = check(email, model)
        if any("Ollama" in doubt for doubt in doubts):
            raise SystemExit("Stopped: Ollama is not running.")
        for doubt in doubts:
            print(f"  doubt: email {number}: {doubt}")
        exam.check("mentions right", str(number), mentioned, mentioned_truth)
        exam.check("missing right", str(number), missing, missing_truth)
    ok = exam.report(**{"mentions right": 6, "missing right": 6})
    raise SystemExit(0 if ok else 1)
