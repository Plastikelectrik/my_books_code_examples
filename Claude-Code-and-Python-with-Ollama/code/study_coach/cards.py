"""Review cards from the notes. The answer must be copied from the notes."""

import re

from pydantic import BaseModel, Field

from kit.lines import Lines
from kit.model import Trouble

RULES = """You write review questions from numbered lines of notes.
For each question, copy the answer exactly from one line, and give
the number of that line. Ask about facts that are written in the
lines. Do not use what you know from elsewhere."""


class Card(BaseModel):
    question: str = Field(max_length=200)
    answer: str = Field(
        max_length=200, description="copied from the line"
    )
    line: int = Field(
        ge=1, description="number of the line of the answer"
    )


def norm(text):
    """Lower case, no punctuation, single spaces."""
    return " ".join(
        re.findall(r"[a-z0-9]+", (text or "").lower())
    )


def grounded(card, lines):
    """Python checks the answer is in the line that the card points to."""
    line = lines.get(card.line)
    if line is None:
        raise Trouble(
            "The card points to a line that is not there."
        )
    if norm(card.answer) not in norm(line):
        raise Trouble("The answer is not in that line.")
    return card


def lessons(text):
    """Notes cut at their headings. Each lesson keeps its own line numbers."""
    parts = re.split(r"^## ", text, flags=re.M)
    return [p for p in parts if p.strip()]


class Pointer(BaseModel):
    line: int = Field(
        ge=1, description="number of the line to ask about"
    )


POINT = """You receive numbered lines of notes. Choose the number of the one
line that has a fact worth a question. Answer only with the number."""


def make(lesson_text, model, count=2, tries=4):
    """Cards for one lesson. Doubts are kept and counted.

    Step 1: the model points to a line that no card used yet.
    Step 2: the model writes a question about that one line only.
    Python checks the answer is in the line, and that the line is free.
    """
    body = (
        lesson_text.split("\n", 1)[1]
        if "\n" in lesson_text
        else ""
    )
    lines = Lines(
        [x for x in body.splitlines() if x.strip()]
    )
    cards, doubts, used = [], [], set()
    for _ in range(tries):
        if len(cards) == count:
            break
        left = {
            n: x
            for n, x in enumerate(lines.lines, 1)
            if n not in used
        }
        if not left:
            break
        shown = "\n".join(
            f"{n}. {x}" for n, x in left.items()
        )
        point = model.fill(
            Pointer, POINT, shown, longest=20
        )
        if point.line not in left:
            doubts.append(
                "the line was already used or is not there"
            )
            continue
        one = f"{point.line}. {left[point.line]}"
        card = model.fill(Card, RULES, one, longest=200)
        if norm(card.question) in {
            norm(c.question) for c in cards
        }:
            doubts.append("the question was already asked")
            continue
        if card.line != point.line:
            card = card.model_copy(
                update={"line": point.line}
            )
        try:
            cards.append(grounded(card, lines))
            used.add(point.line)
        except Trouble as error:
            doubts.append(str(error))
    return cards, doubts
