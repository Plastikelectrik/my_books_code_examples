from address_checker.checker import Line, find_line, verdict
from kit.model import Prepared, Trouble

ADDRESS = "Ana Ruiz\nCalle Mayor, 14\n41001 Sevilla"


def test_the_postal_line_is_kept():
    model = Prepared(Line(line="41001 Sevilla"))
    assert find_line(ADDRESS, model) == ("41001 Sevilla", "")


def test_a_line_not_in_the_address_is_refused():
    model = Prepared(Line(line="28013 Madrid"))
    line, reason = find_line(ADDRESS, model)
    assert line is None
    assert "not one line of the address" in reason


def test_a_span_of_several_lines_is_refused():
    model = Prepared(Line(line="Ana Ruiz Calle Mayor, 14 41001 Sevilla"))
    line, reason = find_line(ADDRESS, model)
    assert line is None
    assert "not one line of the address" in reason


def test_an_empty_answer_is_refused():
    model = Prepared(Line(line=""))
    assert find_line(ADDRESS, model) == (None, "no postal line")


def test_a_failed_reply_is_refused():
    model = Prepared(Trouble("The form is not valid."))
    line, reason = find_line(ADDRESS, model)
    assert line is None
    assert "not valid" in reason


def test_five_digits_with_a_real_province_are_valid():
    assert verdict("41001 Sevilla") == "valid"


def test_wrong_length_province_zero_and_letters_are_invalid():
    assert verdict("1234 Pueblo") == "invalid"
    assert verdict("00100 Ciudad") == "invalid"
    assert verdict("99999 Nowhere") == "invalid"
    assert verdict("4100A Sevilla") == "invalid"
