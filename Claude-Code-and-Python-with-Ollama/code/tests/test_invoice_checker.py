from decimal import Decimal

from kit.model import Prepared, Trouble
from invoice_checker.checker import Total, amounts, find_total, items_of, verdict

INVOICE = "Design = 100.00\nStock photos = 19.99\nTotal to pay: 119.99 EUR"


def test_comma_and_dot_are_both_decimal_marks():
    assert amounts("Pens = 3,50 and paper = 4.25") == [Decimal("3.50"), Decimal("4.25")]


def test_a_discount_keeps_its_minus_sign():
    discount = "Consulting = 100.00\nDiscount = -10.00\nTotal to pay: 90.00 EUR"
    assert items_of(discount) == [Decimal("100.00"), Decimal("-10.00")]
    assert verdict(discount, Decimal("90.00")) == "adds up"


def test_items_skip_the_header_and_the_total():
    assert items_of(INVOICE) == [Decimal("100.00"), Decimal("19.99")]


def test_items_that_add_up_are_confirmed():
    assert verdict(INVOICE, Decimal("119.99")) == "adds up"


def test_items_that_do_not_add_up_are_reported():
    assert verdict(INVOICE, Decimal("120.00")) == "does not add up"


def test_a_line_copied_from_the_invoice_gives_the_total():
    model = Prepared(Total(line="Total to pay: 119.99 EUR"))
    assert find_total(INVOICE, model) == (Decimal("119.99"), "")


def test_a_line_not_in_the_invoice_is_a_doubt():
    model = Prepared(Total(line="Total to pay: 999.00 EUR"))
    total, reason = find_total(INVOICE, model)
    assert total is None
    assert "not in the invoice" in reason


def test_an_empty_answer_is_a_doubt():
    model = Prepared(Total(line=""))
    total, reason = find_total(INVOICE, model)
    assert total is None
    assert reason == "no total line"


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    total, reason = find_total(INVOICE, model)
    assert total is None
    assert "not valid" in reason
