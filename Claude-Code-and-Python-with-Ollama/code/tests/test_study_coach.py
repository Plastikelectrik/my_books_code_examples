import pytest
from pydantic import BaseModel

from kit.lines import Lines
from kit.model import Prepared, Trouble
from study_coach.cards import (
    Card,
    Pointer,
    grounded,
    lessons,
    make,
)
from study_coach.quiz import key_words, right

NOTES = """## Lesson 1: The Canal
The canal was opened in 1842.
It is 18 kilometres long.
"""


def test_lessons_keep_their_headings_apart():
    parts = lessons(
        NOTES
        + "## Lesson 2: Tides\nThe tide rises twice.\n"
    )
    assert len(parts) == 2 and parts[1].startswith(
        "Lesson 2"
    )


def test_an_answer_in_its_line_is_grounded():
    lines = Lines(["The canal was opened in 1842."])
    card = Card(
        question="When?", answer="opened in 1842", line=1
    )
    assert grounded(card, lines) is card


def test_an_answer_not_in_its_line_is_a_doubt():
    lines = Lines(["The canal was opened in 1842."])
    with pytest.raises(Trouble, match="not in that line"):
        grounded(
            Card(question="When?", answer="1900", line=1),
            lines,
        )


def test_a_line_that_is_not_there_is_a_doubt():
    with pytest.raises(Trouble, match="not there"):
        grounded(
            Card(question="?", answer="x", line=9),
            Lines(["x"]),
        )


def test_the_quiz_needs_most_key_words():
    assert right(
        "it was opened in 1842",
        "The canal was opened in 1842.",
    )
    assert not right(
        "in 1900", "The canal was opened in 1842."
    )


def test_numbers_must_match_exactly():
    assert key_words("opened in 1842") == {"opened", "1842"}
    assert not right("1812", "1842")


def test_a_repeated_question_is_a_doubt_and_the_model_is_asked_again():
    model = Prepared(
        Pointer(line=1),
        Card(question="When?", answer="1842", line=1),
        Pointer(line=2),
        Card(question="When?", answer="18", line=2),
        Pointer(line=2),
        Card(question="How long?", answer="18", line=2),
    )
    cards, doubts = make(NOTES, model, count=2)
    assert [c.question for c in cards] == [
        "When?",
        "How long?",
    ]
    assert doubts == ["the question was already asked"]


def test_a_used_line_is_not_pointed_at_again():
    model = Prepared(
        Pointer(line=1),
        Card(question="When?", answer="1842", line=1),
        Pointer(line=1),
        Pointer(line=2),
        Card(question="How long?", answer="18", line=2),
    )
    cards, doubts = make(NOTES, model, count=2)
    assert len(cards) == 2
    assert "already used" in doubts[0]
