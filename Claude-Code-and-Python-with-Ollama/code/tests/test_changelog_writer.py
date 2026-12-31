from changelog_writer.writer import Section, clean, page, sort_one
from kit.model import Prepared, Trouble


def test_a_section_from_the_list_is_kept_in_its_form():
    model = Prepared(Section(section="fixed"))
    assert sort_one("Fix crash", model) == ("Fixed", "")


def test_a_full_stop_and_capitals_are_cleaned():
    assert clean("ADDED.") == "Added"


def test_a_word_outside_the_list_is_a_doubt():
    model = Prepared(Section(section="Removed"))
    section, reason = sort_one("Remove the API", model)
    assert section == "doubt"
    assert "Removed" in reason


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    section, reason = sort_one("Add a retry", model)
    assert section == "doubt"
    assert "not valid" in reason


def test_the_page_groups_in_order_and_keeps_each_subject():
    entries = [("Fixed", "a"), ("Added", "b"), ("Fixed", "c")]
    assert page(entries) == "## Added\n- b\n\n## Fixed\n- a\n- c\n"
