from kit.model import Prepared, Trouble
from ticket_router.router import Route, clean, route


def test_a_queue_from_the_list_is_kept():
    model = Prepared(Route(queue="billing"))
    assert route("I was charged twice.", model) == ("billing", "")


def test_case_spaces_and_a_full_stop_are_cleaned():
    assert clean("  Billing. ") == "billing"


def test_a_queue_outside_the_list_is_a_doubt():
    model = Prepared(Route(queue="sales"))
    queue, reason = route("Do you have a discount?", model)
    assert queue == "doubt"
    assert "sales" in reason


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    queue, reason = route("Do you have a discount?", model)
    assert queue == "doubt"
    assert "not valid" in reason


def test_the_rules_list_every_queue():
    model = Prepared(Route(queue="other"))
    route("Do you have an office in Valencia?", model)
    rules, text = model.asked[0]
    for word in ["billing", "technical", "account", "other"]:
        assert word in rules
    assert text == "Do you have an office in Valencia?"
