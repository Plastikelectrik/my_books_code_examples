from kit.model import Prepared
from privacy_redactor.names import Quotes, find, hide
from privacy_redactor.rules import fixed


def test_an_email_keeps_the_full_stop_after_it():
    out, log = fixed("Write to jorge.lopez@office.example.")
    assert out == "Write to [EMAIL]."
    assert log == [("EMAIL", "jorge.lopez@office.example")]


def test_a_phone_and_an_id_are_labelled():
    out, _ = fixed("Phone +34 612 345 678, DNI 12345678Z.")
    assert out == "Phone [PHONE], DNI [ID]."


def test_an_iban_is_labelled():
    out, _ = fixed("IBAN ES91 2100 0418 4502 0005 1332.")
    assert out == "IBAN [IBAN]."


def test_a_name_is_hidden_but_a_label_is_not_touched():
    assert (
        hide(
            "Invoice for Marco Bellini. [IBAN]",
            ["Marco Bellini", "IBAN"],
        )
        == "Invoice for [PERSON]. [IBAN]"
    )


def test_a_full_name_wins_over_its_first_word():
    assert (
        hide(
            "Lucia Ferrer wrote.", ["Lucia", "Lucia Ferrer"]
        )
        == "[PERSON] wrote."
    )


def test_a_quote_that_is_not_in_the_text_is_a_doubt():
    model = Prepared(
        Quotes(items=["Marco Bellini", "Ana Gil"])
    )
    kept, doubts = find("Invoice for Marco Bellini.", model)
    assert kept == ["Marco Bellini"]
    assert doubts == ["not in the text: 'Ana Gil'"]
