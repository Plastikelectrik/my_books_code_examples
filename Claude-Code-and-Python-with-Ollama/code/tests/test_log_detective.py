from kit.model import Prepared, Trouble
from log_detective.cause import Cause, find
from log_detective.parse import ROW, errors, read, template

LOG = [
    "2026-12-03 13:58:45 WARN config: DB_POOL=0 read from the new file",
    "2026-12-03 14:01:12 ERROR shop: no connection for request 4411",
    "2026-12-03 14:01:12 ERROR shop: no connection for request 4412",
]


def entries(tmp_path, lines):
    path = tmp_path / "x.log"
    path.write_text("\n".join(lines) + "\n")
    return read(path)


def test_numbers_are_one_error_template():
    assert template(
        "no connection for request 4411"
    ) == template("no connection for request 4412")


def test_a_line_that_is_not_a_log_line_is_skipped(tmp_path):
    assert len(entries(tmp_path, ["hello", LOG[0]])) == 1


def test_the_cause_is_found_in_its_line(tmp_path):
    e = entries(tmp_path, LOG)
    line, quote = find(
        e, Prepared(Cause(line=1, quote="DB_POOL=0"))
    )
    assert line.number == 1 and quote == "DB_POOL=0"


def test_a_line_after_the_first_error_is_refused(tmp_path):
    e = entries(tmp_path, LOG)
    with pytest_raises("is not before the first error"):
        find(
            e,
            Prepared(Cause(line=2, quote="no connection")),
        )


def test_a_quote_not_in_the_line_is_refused(tmp_path):
    e = entries(tmp_path, LOG)
    with pytest_raises("not in that line"):
        find(
            e, Prepared(Cause(line=1, quote="pool size 0"))
        )


def test_no_error_is_a_doubt(tmp_path):
    e = entries(tmp_path, [LOG[0]])
    with pytest_raises("No error"):
        find(e, Prepared(Cause(line=1, quote="DB_POOL=0")))


def pytest_raises(text):
    import pytest

    return pytest.raises(Trouble, match=text)
