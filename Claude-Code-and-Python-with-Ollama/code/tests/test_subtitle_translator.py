import pytest

from kit.model import Prepared, Trouble
from subtitle_translator.srt import parse, write
from subtitle_translator.translate import (
    NBSP,
    WIDTH,
    problems,
    protect,
    restore,
    translate,
    wrap,
)
from subtitle_translator.srt import Cue

SRT = """1
00:00:01,000 --> 00:00:03,200
Welcome to the canal of Verel.

2
00:00:03,400 --> 00:00:06,000
It was opened in 1842.
"""


def test_the_file_comes_back_the_same():
    assert write(parse(SRT)) == SRT


def test_a_block_that_is_not_a_subtitle_is_refused():
    with pytest.raises(Trouble, match="not a subtitle"):
        parse("1\nwelcome\n")


def test_names_are_marked_and_restored():
    shielded, marks = protect(
        "Welcome to Verel.", ["Verel"]
    )
    assert "Verel" not in shielded
    assert restore(shielded, marks) == "Welcome to Verel."


def test_a_long_line_is_cut_at_a_word():
    text = "Boats wait at the lock called Old Gate near the sea."
    assert all(
        len(line) <= WIDTH
        for line in wrap(text).splitlines()
    )


def test_a_name_is_not_cut_by_the_wrap():
    text = ("x " * 20) + "Old" + NBSP + "Gate"
    assert "Old\nGate" not in wrap(text)


def test_a_missing_number_is_a_problem():
    assert "the numbers changed" in problems(
        "in 1842", "en 1812", []
    )


def test_a_name_that_disappears_is_a_problem():
    assert "the name Verel is missing" in problems(
        "canal of Verel", "canal", ["Verel"]
    )


def test_an_untranslated_line_is_a_problem():
    assert "not translated" in problems(
        "Hello.", "Hello.", []
    )


def test_a_failed_translation_keeps_the_original_and_the_doubts():
    cue = Cue(
        "1",
        "00:00:01,000 --> 00:00:02,000",
        ["Hello there."],
    )
    model = Prepared("Hello there.", "Hello there.")
    new, found = translate(cue, model, "Spanish", [])
    assert new.text == ["Hello there."]
    assert "not translated" in found


def test_a_good_translation_is_kept():
    cue = Cue(
        "1",
        "00:00:01,000 --> 00:00:02,000",
        ["It is 18 long."],
    )
    new, found = translate(
        cue, Prepared("Mide 18."), "Spanish", []
    )
    assert new.text == ["Mide 18."] and found == []
