from pathlib import Path

import pytest

from inbox_sorter.__main__ import show, sort_folder
from inbox_sorter.letters import domain, read_mail
from inbox_sorter.sorter import sentences, sort_mail, waits
from kit.model import Prepared, Trouble

SAMPLES = (
    Path(__file__).parent.parent / "inbox_sorter/samples"
)


def mail(number):
    return read_mail(
        (SAMPLES / f"{number}.eml").read_bytes()
    )


def types(*names):
    return {
        "sentences": [
            {"number": n, "type": t}
            for n, t in enumerate(names, 1)
        ]
    }


def test_the_old_message_is_not_read():
    assert "photos" in " ".join(mail("02").lines)
    assert "send me yours" not in " ".join(mail("02").lines)


def test_html_becomes_text():
    lines = mail("07").lines
    assert lines[0] == "Dear families,"
    assert not any("color" in line for line in lines)


@pytest.mark.parametrize(
    "text, expected",
    [
        ("www.bank.example", "bank.example"),
        (
            "http://a.b.bank.example/x?y=other.example",
            "bank.example",
        ),
        ("pavel.choir@help.example", "help.example"),
        ("Read more", ""),
    ],
)
def test_domains(text, expected):
    assert domain(text) == expected


def test_suspicious_messages_do_not_need_a_model():
    for number in ("06", "11", "21"):
        assert (
            sort_mail(mail(number), Prepared())[0]
            == "careful"
        )


def test_newsletters_do_not_need_a_model():
    assert (
        sort_mail(mail("03"), Prepared())[0]
        == "newsletters"
    )


@pytest.mark.parametrize(
    "sentence, kind, expected",
    [
        ("Can you come?", "news", True),
        ("It must arrive today.", "news", True),
        ("Send it.", "courtesy", False),
        ("Tell me your size.", "question", True),
        ("Marek", "question", False),
    ],
)
def test_who_waits(sentence, kind, expected):
    assert waits(sentence, kind) == expected


def test_a_short_sentence_brings_the_one_before():
    model = Prepared(
        types(
            "greeting",
            "news",
            "courtesy",
            "request",
            "greeting",
        )
    )
    group, text = sort_mail(mail("07"), model)
    assert group == "waiting"
    assert text.startswith("Every child needs the signed")


def test_a_forgotten_sentence_is_a_doubt():
    assert (
        sort_mail(mail("05"), Prepared(types("news")))[0]
        == "look"
    )


def test_no_message_disappears(tmp_path):
    for n in ("01", "05"):
        (tmp_path / f"{n}.eml").write_bytes(
            (SAMPLES / f"{n}.eml").read_bytes()
        )
    (tmp_path / "bad.eml").write_bytes(b"\xff\xfe\x00")
    groups = sort_folder(
        tmp_path,
        Prepared(
            Trouble("Ollama is not running."), Trouble("x")
        ),
    )
    assert sum(len(g) for g in groups.values()) == 3
    assert len(groups["look"]) == 3
    assert "LOOK AT THEM YOURSELF (3)" in show(groups)


def test_sentences():
    assert sentences(
        ["Hi. We meet at 9.30", "in May."]
    ) == ["Hi.", "We meet at 9.30 in May."]
