"""python -m study_coach NOTES.md : review cards, then the quiz."""

import sys
from pathlib import Path

from kit.model import Local

from .cards import lessons, make
from .quiz import right

if __name__ == "__main__":
    text = Path(sys.argv[1]).read_text(encoding="utf-8")
    model, score, total = Local(), 0, 0
    for lesson in lessons(text):
        cards, doubts = make(lesson, model)
        for card in cards:
            total += 1
            typed = input(f"{card.question} ")
            ok = right(typed, card.answer)
            score += ok
            print(
                "  right"
                if ok
                else f"  the answer is: {card.answer}"
            )
        for doubt in doubts:
            print(f"  (dropped: {doubt})")
    print(f"Score: {score} of {total}")
