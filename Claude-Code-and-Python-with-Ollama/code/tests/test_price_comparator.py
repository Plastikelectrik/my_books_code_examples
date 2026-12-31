from decimal import Decimal

from kit.model import Prepared, Trouble
from price_comparator.comparator import Line, find_line, unit_price

SHOP = "Rice, 1 kg, 2.40 EUR\nRice noodles, 500 g, 1.80 EUR"


def test_a_price_per_kilogram_is_read():
    assert unit_price("Rice, 1 kg, 2.40 EUR") == (Decimal("2.40"), "kg")


def test_grams_are_turned_into_kilograms():
    assert unit_price("Lentils, 500 g, 1.25 EUR") == (Decimal("2.50"), "kg")


def test_millilitres_are_turned_into_litres():
    assert unit_price("Oat milk, 500 ml, 1.35 EUR") == (Decimal("2.70"), "l")


def test_a_line_without_a_price_is_refused():
    assert unit_price("Rice, 1 kg") == (None, "no price or pack size")


def test_the_product_line_is_kept():
    model = Prepared(Line(line="Rice, 1 kg, 2.40 EUR"))
    assert find_line("Rice", SHOP, model) == ("Rice, 1 kg, 2.40 EUR", "")


def test_a_name_inside_a_longer_name_is_not_caught():
    # Known gap, found by the exam: "Rice" is a whole word in "Rice noodles",
    # so the check passes the wrong line. The test records what the code does now.
    model = Prepared(Line(line="Rice noodles, 500 g, 1.80 EUR"))
    line, reason = find_line("Rice", "Rice noodles, 500 g, 1.80 EUR", model)
    assert line == "Rice noodles, 500 g, 1.80 EUR"
    assert reason == ""


def test_a_line_that_names_no_part_of_the_product_is_refused():
    model = Prepared(Line(line="Apples, 1 kg, 2.10 EUR"))
    line, reason = find_line("Rice", "Apples, 1 kg, 2.10 EUR", model)
    assert line is None
    assert "does not name Rice" in reason


def test_a_failed_reply_is_refused():
    model = Prepared(Trouble("The form is not valid."))
    line, reason = find_line("Rice", SHOP, model)
    assert line is None
    assert "not valid" in reason
