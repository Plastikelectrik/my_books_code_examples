from isbn_checker.isbn import Line, digits_of, find_line, valid_isbn13, verdict
from kit.model import Prepared, Trouble

ENTRY = "Smith, J. (2010). Practical Networks. ISBN 978-0-306-40615-7"


def test_hyphens_and_spaces_are_removed():
    assert digits_of("ISBN 978-0-306-40615-7") == "9780306406157"


def test_a_correct_check_digit_is_valid():
    assert valid_isbn13("9780306406157")


def test_a_wrong_check_digit_is_invalid():
    assert not valid_isbn13("9780306406158")


def test_a_short_number_is_invalid():
    assert not valid_isbn13("978030640615")


def test_the_verdict_reads_the_line():
    assert verdict("ISBN 978-0-306-40615-7") == "valid"
    assert verdict("ISBN 978-0-306-40615-8") == "invalid"


def test_the_isbn_line_is_kept():
    model = Prepared(Line(line="ISBN 978-0-306-40615-7"))
    assert find_line(ENTRY.replace("Practical Networks. ", "Practical Networks.\n"), model) == (
        "ISBN 978-0-306-40615-7", "")


def test_a_line_without_isbn_is_refused():
    model = Prepared(Line(line="Smith, J. (2010)."))
    line, reason = find_line(ENTRY, model)
    assert line is None
    assert "does not name an ISBN" in reason or "not one line" in reason


def test_a_failed_reply_is_refused():
    model = Prepared(Trouble("The form is not valid."))
    line, reason = find_line(ENTRY, model)
    assert line is None
    assert "not valid" in reason
