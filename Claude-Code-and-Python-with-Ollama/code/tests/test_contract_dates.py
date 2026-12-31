from datetime import date

from contract_dates.dates import days_left, first_date, read_date
from contract_dates.finder import Quotes, find
from kit.model import Prepared, Trouble


def test_the_three_formats_are_read():
    assert read_date("15 March 2027") == date(2027, 3, 15)
    assert read_date("2027-04-10") == date(2027, 4, 10)
    assert read_date("31/12/2027") == date(2027, 12, 31)


def test_an_impossible_date_is_none():
    assert read_date("31 February 2027") is None


def test_days_left_can_be_negative():
    assert days_left(date(2027, 3, 1), date(2027, 2, 27)) == 2
    assert days_left(date(2027, 2, 1), date(2027, 2, 27)) == -26


def test_the_first_date_of_a_sentence():
    assert first_date("Deliver by 15 March 2027, not later.") == date(2027, 3, 15)


def test_a_sentence_with_no_date_is_a_doubt():
    text = "The client pays within thirty days."
    model = Prepared(Quotes(quotes=[text]))
    deadlines, doubts = find(text, model)
    assert deadlines == []
    assert "no date read" in doubts[0]


def test_a_quote_not_in_the_text_is_refused():
    model = Prepared(Quotes(quotes=["Deliver by 1 May 2027."]))
    deadlines, doubts = find("The draft is due soon.", model)
    assert deadlines == []
    assert "not in the contract" in doubts[0]


def test_a_real_deadline_is_kept_with_its_date():
    text = "Notice by 1 September 2027.\nSignature on 3 February 2027."
    model = Prepared(Quotes(quotes=["Notice by 1 September 2027."]))
    deadlines, doubts = find(text, model)
    assert deadlines == [("Notice by 1 September 2027.", date(2027, 9, 1))]
    assert doubts == []


def test_a_model_outage_is_reported():
    model = Prepared(Trouble("Ollama is not running."))
    deadlines, doubts = find("Anything.", model)
    assert deadlines == []
    assert "Ollama" in doubts[0]
