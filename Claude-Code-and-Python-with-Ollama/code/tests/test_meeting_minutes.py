import pytest

from kit.model import Prepared
from meeting_minutes.draft import draft, final
from meeting_minutes.finder import (
    agreements,
    open_points,
    promises,
)
from meeting_minutes.transcript import read_transcript

TEXT = """[00:01] Ana: The date is the 7th.
[00:05] Teo: No, the 14th
is better.
[00:09] Ana: The date is the 14th, then.
[00:12] Teo: I will tell the others.
[00:15] Ana: The price stays pending.
"""


@pytest.fixture
def turns():
    return read_transcript(TEXT)


def agreed(*points):
    return {
        "agreements": [
            {"turn": n, "what": w} for n, w in points
        ]
    }


def test_a_line_without_a_name_continues(turns):
    assert len(turns) == 5
    assert turns[1].text == "No, the 14th is better."


def test_another_type_of_file_is_refused():
    with pytest.raises(ValueError):
        read_transcript("Dear neighbor,\n")


def test_a_rule_finds_what_the_model_forgets(turns):
    model = Prepared({"promises": []})
    assert promises(turns, model) == {4: "rule"}


def test_an_invented_promise_is_ignored(turns):
    model = Prepared(
        {
            "promises": [
                {
                    "turn": 1,
                    "who": "Ana",
                    "what": "brings a cake",
                },
                {"turn": 40, "who": "Teo", "what": "sings"},
            ]
        }
    )
    assert list(promises(turns, model)) == [4]


def test_the_last_version_counts(turns):
    model = Prepared(
        agreed(
            (1, "The date is the 7th"),
            (3, "The date is the 14th"),
        )
    )
    assert agreements(turns, model) == [
        (3, "The date is the 14th")
    ]


def test_what_is_open_is_not_an_agreement(turns):
    assert open_points(turns) == [5]
    model = Prepared(agreed((5, "The price")))
    assert agreements(turns, model, taken=[5]) == []


def test_only_what_is_marked_arrives_at_the_final(turns):
    text = draft(
        turns,
        Prepared(
            {"promises": []},
            agreed((3, "The date is the 14th")),
        ),
    )
    assert "> 00:09 **Ana:**" in text
    assert "The date" not in final(text)
    marked = text.replace(
        "- [ ] The date", "- [x] The date"
    )
    assert "- The date is the 14th" in final(marked)
    assert "00:09" not in final(marked)
