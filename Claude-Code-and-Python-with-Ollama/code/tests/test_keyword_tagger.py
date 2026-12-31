from keyword_tagger.tagger import Evidence, Tags, check, tag
from kit.model import Prepared, Trouble

NOTE = "Finish the report for the client and send it to Marta."


def test_a_tag_with_a_quote_from_the_note_is_kept():
    items = [Evidence(tag="Work", quote="Finish the report")]
    assert check(items, NOTE) == (["work"], [])


def test_a_tag_outside_the_list_is_a_doubt():
    items = [Evidence(tag="shopping", quote="send it to Marta")]
    tags, doubts = check(items, NOTE)
    assert tags == []
    assert "tag not in the list" in doubts[0]


def test_a_quote_not_in_the_note_is_a_doubt():
    items = [Evidence(tag="work", quote="Finish the slides")]
    tags, doubts = check(items, NOTE)
    assert tags == []
    assert "quote not in the note" in doubts[0]


def test_the_same_tag_is_kept_once_and_sorted():
    items = [
        Evidence(tag="work", quote="Finish the report"),
        Evidence(tag="family", quote="send it to Marta"),
        Evidence(tag="work", quote="the client"),
    ]
    assert check(items, NOTE) == (["family", "work"], [])


def test_tag_reads_the_model_answer():
    model = Prepared(Tags(tags=[Evidence(tag="work", quote="the client")]))
    assert tag(NOTE, model) == (["work"], [])


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    tags, doubts = tag(NOTE, model)
    assert tags == []
    assert "not valid" in doubts[0]
