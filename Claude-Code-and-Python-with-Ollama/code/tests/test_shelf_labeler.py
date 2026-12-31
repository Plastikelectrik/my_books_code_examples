from kit.model import Prepared, Trouble
from shelf_labeler.labeler import Label, clean, label


def test_a_word_from_the_list_is_kept():
    model = Prepared(Label(category="dairy"))
    assert label("Whole milk 1 L", model) == ("dairy", "")


def test_case_and_spaces_are_cleaned():
    assert clean("  Dairy ") == "dairy"


def test_a_word_outside_the_list_is_a_doubt():
    model = Prepared(Label(category="snacks"))
    category, reason = label("Crisps", model)
    assert category == "doubt"
    assert "snacks" in reason


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    category, reason = label("Crisps", model)
    assert category == "doubt"
    assert "not valid" in reason


def test_the_rules_list_every_category():
    model = Prepared(Label(category="other"))
    label("Stapler", model)
    rules, text = model.asked[0]
    for word in ["fruit", "dairy", "bakery", "drinks", "other"]:
        assert word in rules
    assert text == "Stapler"
