from kit.model import Prepared, Trouble
from meeting_conflicts.conflicts import Line, conflicts, find_line, overlaps, span

SCHEDULE = "Budget review: 09:00-10:00\nClient call: 09:30-10:15"


def test_a_time_range_is_read_in_minutes():
    assert span("Budget review: 09:00-10:00") == (540, 600)


def test_a_line_without_a_range_has_no_span():
    assert span("Budget review: nine o'clock") is None


def test_touching_meetings_do_not_overlap():
    assert not overlaps((540, 600), (600, 660))


def test_meetings_that_share_some_time_overlap():
    assert overlaps((540, 600), (570, 615))


def test_the_meeting_line_is_kept():
    model = Prepared(Line(line="Client call: 09:30-10:15"))
    assert find_line("Client call", SCHEDULE, model) == ("Client call: 09:30-10:15", "")


def test_a_line_for_another_meeting_is_refused():
    model = Prepared(Line(line="Budget review: 09:00-10:00"))
    line, reason = find_line("Client call", SCHEDULE, model)
    assert line is None
    assert "does not start with Client call" in reason


def test_a_failed_reply_is_refused():
    model = Prepared(Trouble("The form is not valid."))
    line, reason = find_line("Client call", SCHEDULE, model)
    assert line is None
    assert "not valid" in reason


def test_conflicts_list_each_pair_once_in_order():
    meetings = {"B": (600, 660), "A": (540, 610)}
    assert conflicts(meetings) == [("A", "B")]
