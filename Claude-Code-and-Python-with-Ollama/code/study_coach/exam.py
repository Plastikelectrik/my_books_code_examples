"""python -m study_coach.exam: nine facts, a real model, no typing.

Each lesson has key words, written by us. A card is right when its
answer holds the key word of its lesson.
"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .cards import lessons, make

KEY = {
    "Lesson 1": ["1842", "18", "old gate"],
    "Lesson 2": ["twice", "blue buoy", "new moon"],
    "Lesson 3": ["tuesday", "eleven", "42"],
}

if __name__ == "__main__":
    exam, model = Exam("study coach"), Local()
    text = (
        Path(__file__).parent / "samples" / "notes.md"
    ).read_text()
    for lesson in lessons(text):
        name = lesson.split(":")[0].strip()
        try:
            cards, doubts = make(lesson, model)
        except Trouble as error:
            sys.exit(
                f"Stopped: {error}"
            )  # the environment, not the model
        for _ in cards:
            exam.check("grounded", name, True, True)
        for _ in doubts:
            exam.check("grounded", name, False, True)
        hit = any(
            any(k in c.answer.lower() for k in KEY[name])
            for c in cards
        )
        for c in cards:
            print(
                f"{name}: {c.question} -> {c.answer} (line {c.line})"
            )
        for d in doubts:
            print(f"{name}: dropped, {d}")
        exam.check("key fact", name, hit, True)
    sys.exit(
        not exam.report(**{"grounded": 6, "key fact": 3})
    )
