"""python -m commit_scribe.exam: 16 changes, a real model"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .diff import read_diff
from .scribe import propose

KINDS = {
    "01": "fix",
    "02": "feat",
    "03": "refactor",
    "04": "fix",
    "05": "chore",
    "06": "docs",
    "07": "test",
    "08": "fix",
    "09": "feat",
    "10": "refactor",
    "11": "fix",
    "12": "feat",
    "13": "refactor",
    "14": "fix",
    "15": "refactor",
    "16": "chore",
}

if __name__ == "__main__":
    exam, model = Exam("commit scribe"), Local()
    folder = Path(__file__).parent / "samples"
    for file in sorted(folder.glob("[0-9]*.diff")):
        files = read_diff(file.read_text())
        message, doubts = propose(files, model)
        print(f"{file.stem:12}{message}")
        kind = message.split(":")[0]
        exam.check(
            "kind", file.stem, kind, KINDS[file.stem[:2]]
        )
        exam.check("no doubts", file.stem, doubts, [])
    sys.exit(not exam.report(kind=13))
