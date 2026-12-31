"""python -m privacy_redactor.exam: six lines, a real model.

A leak is an item that must be hidden and is still in the output. The
exam counts leaks, and it counts the names that the model missed.
"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .redact import propose, redact
from .truth import KEEP, TRUTH

if __name__ == "__main__":
    exam, model = Exam("privacy redactor"), Local()
    lines = (
        Path(__file__)
        .parent.joinpath("samples/letters.txt")
        .read_text(encoding="utf-8")
        .splitlines()
    )
    for number, line in enumerate(lines, 1):
        try:
            out, log, doubts = redact(line, model)
        except Trouble as error:
            sys.exit(f"Stopped: {error}")
        print(f"{number}: {out}")
        for item in TRUTH[number]:
            leaked = item in out
            exam.check(
                "no leak",
                f"line {number}: {item}",
                leaked,
                False,
            )
        for item in KEEP.get(number, []):
            exam.check(
                "kept",
                f"line {number}: {item}",
                item not in out,
                False,
            )
    # Second pass: a stand-in reviewer keeps visible what
    # KEEP lists.
    # It tests the workflow, not the model: a real person
    # decides in use.
    print(
        "With a reviewer who keeps the KEEP words visible:"
    )
    for number, line in enumerate(lines, 1):
        names = propose(line, model)[1]
        keep = [
            n
            for n in names
            if any(k in n for k in KEEP.get(number, []))
        ]
        out, _, _ = redact(line, model, keep=keep)
        for item in TRUTH[number]:
            exam.check(
                "reviewed: no leak",
                f"line {number}: {item}",
                item in out,
                False,
            )
        for item in KEEP.get(number, []):
            exam.check(
                "reviewed: kept",
                f"line {number}: {item}",
                item not in out,
                False,
            )
    total = sum(len(items) for items in TRUTH.values())
    kept = sum(len(items) for items in KEEP.values())
    sys.exit(
        not exam.report(
            **{
                "no leak": total,
                "kept": kept,
                "reviewed: no leak": total,
                "reviewed: kept": kept,
            }
        )
    )
