from glossary_builder.builder import Definition, define, defines
from kit.model import Prepared, Trouble

MANUAL = "A router is the device that sends packets.\nBandwidth is the data each second."


def test_a_term_followed_by_is_is_a_definition():
    assert defines("router", "A router is the device that sends packets.")


def test_a_term_with_no_verb_of_definition_is_not_one():
    assert not defines("router", "The router sends packets.")


def test_the_term_is_a_whole_word_in_any_case():
    assert not defines("net", "The Network is down.")
    assert defines("router", "ROUTER is the device.")


def test_a_sentence_from_the_manual_is_a_definition():
    model = Prepared(Definition(sentence="Bandwidth is the data each second."))
    assert define("Bandwidth", MANUAL, model) == ("defined", "Bandwidth is the data each second.")


def test_an_empty_answer_is_none():
    model = Prepared(Definition(sentence=""))
    assert define("VPN", MANUAL, model) == ("none", "")


def test_a_sentence_not_in_the_manual_is_a_doubt():
    model = Prepared(Definition(sentence="A VPN is a private tunnel."))
    answer, detail = define("VPN", MANUAL, model)
    assert answer == "doubt"
    assert "not in the manual" in detail


def test_a_sentence_that_does_not_define_the_term_is_a_doubt():
    model = Prepared(Definition(sentence="A router is the device that sends packets."))
    answer, detail = define("Bandwidth", MANUAL, model)
    assert answer == "doubt"
    assert "does not define Bandwidth" in detail


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    answer, detail = define("router", MANUAL, model)
    assert answer == "doubt"
    assert "not valid" in detail
