"""python -m log_detective.exam: one log, a real model, known answers."""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .cause import find
from .parse import errors, read
from .truth import (
    CAUSE_LINE,
    CAUSE_WORDS,
    ERRORS,
    FIRST_ERROR,
)

if __name__ == "__main__":
    exam, model = Exam("log detective"), Local()
    entries = read(
        Path(__file__).parent / "samples" / "app.log"
    )
    exam.check(
        "error count", "log", len(errors(entries)), ERRORS
    )
    exam.check(
        "first error",
        "log",
        errors(entries)[0].time,
        FIRST_ERROR,
    )
    try:
        line, quote = find(entries, model)
    except Trouble as error:
        if "Ollama" in str(error):
            sys.exit(f"Stopped: {error}")
        print(f"doubt: {error}")
        exam.check("cause line", "log", None, CAUSE_LINE)
    else:
        print(f"line {line.number}: {quote!r}")
        exam.check(
            "cause line", "log", line.number, CAUSE_LINE
        )
        exam.check(
            "cause words",
            "log",
            all(w in quote for w in CAUSE_WORDS),
            True,
        )
    sys.exit(
        not exam.report(
            **{
                "error count": 1,
                "first error": 1,
                "cause line": 1,
                "cause words": 1,
            }
        )
    )
