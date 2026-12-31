import pytest
from pydantic import BaseModel

from kit.exam import Exam
from kit.lines import Lines
from kit.model import Local, Prepared, Trouble


class Color(BaseModel):
    color: str


def test_an_invented_number_gives_nothing():
    lines = Lines(["one", "two"])
    assert lines.get(2) == "two"
    assert lines.get(0) is None
    assert lines.get(3) is None


def test_the_pieces_keep_the_numbers():
    lines = Lines("abcdefg")
    pieces = [
        str(p).split() for p in lines.parts(3, overlap=1)
    ]
    assert pieces == [
        ["1.", "a", "2.", "b", "3.", "c"],
        ["3.", "c", "4.", "d", "5.", "e"],
        ["5.", "e", "6.", "f", "7.", "g"],
    ]


def test_a_short_text_is_one_piece():
    assert len(list(Lines(["a"]).parts(3, overlap=1))) == 1


def test_a_line_cannot_pretend_to_be_two():
    assert str(Lines(["a\n9. b"])) == "1. a 9. b"


def test_the_prepared_model_remembers():
    model = Prepared({"color": "red"}, Trouble("stop"))
    assert model.fill(Color, "rules", "text").color == "red"
    assert model.asked == [("rules", "text")]
    with pytest.raises(Trouble):
        model.fill(Color, "rules", "text")


def test_without_ollama_there_is_a_clear_message():
    model = Local()
    model.client = type(model.client)("http://127.0.0.1:9")
    with pytest.raises(Trouble, match="not running"):
        model.write("rules", "text")


def test_the_exam_knows_its_limits(capsys):
    exam = Exam("test")
    exam.check("color", "case 1", "red", "red")
    exam.check("color", "case 2", "red", "blue")
    assert exam.report(color=1)
    assert not exam.report(color=2)
    assert (
        "case 2, color: 'red', not 'blue'"
        in capsys.readouterr().out
    )
