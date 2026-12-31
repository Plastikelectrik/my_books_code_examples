from attachment_checker.check import Names, check, header_files
from kit.model import Prepared, Trouble

EMAIL = "Attachments: budget.xlsx, notes.docx\nThe budget.xlsx is attached."


def test_the_header_lists_the_files():
    assert header_files(EMAIL) == ["budget.xlsx", "notes.docx"]


def test_none_means_no_files():
    assert header_files("Attachments: none\nHello.") == []


def test_a_mentioned_file_listed_in_the_header_is_not_missing():
    model = Prepared(Names(names=["budget.xlsx"]))
    assert check(EMAIL, model) == (["budget.xlsx"], [], [])


def test_a_mentioned_file_not_in_the_header_is_missing():
    email = "Attachments: notes.docx\nThe budget.xlsx is attached."
    model = Prepared(Names(names=["budget.xlsx"]))
    assert check(email, model) == (["budget.xlsx"], ["budget.xlsx"], [])


def test_a_name_not_in_the_body_is_a_doubt():
    model = Prepared(Names(names=["slides.pptx"]))
    mentioned, missing, doubts = check(EMAIL, model)
    assert mentioned == []
    assert "not in the body" in doubts[0]


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    mentioned, missing, doubts = check(EMAIL, model)
    assert doubts and "not valid" in doubts[0]


def test_a_phrase_is_not_a_file_name():
    model = Prepared(Names(names=["The agenda"]))
    mentioned, missing, doubts = check(EMAIL, model)
    assert mentioned == []
    assert "not a file name" in doubts[0]
