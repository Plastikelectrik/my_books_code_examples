from kit.model import Prepared, Trouble
from timezone_converter.convert import Line, convert, find_line

INVITATION = "Team sync starts at 09:30 Europe/Madrid, room 4.\nBoard call at 08:00 Europe/London."


def test_a_madrid_time_is_converted_to_tokyo():
    assert convert("Team sync starts at 09:30 Europe/Madrid", "2027-03-15", "Asia/Tokyo") == ("17:30", "")


def test_a_line_without_a_zone_is_refused():
    assert convert("Team sync at 09:30", "2027-03-15", "Asia/Tokyo") == (None, "no time or no zone")


def test_an_unknown_zone_is_refused():
    line, reason = convert("Sync at 09:30 Mars/Olympus", "2027-03-15", "Asia/Tokyo")
    assert line is None
    assert "unknown zone" in reason


def test_the_invitation_line_is_kept():
    model = Prepared(Line(line="Team sync starts at 09:30 Europe/Madrid, room 4."))
    assert find_line(INVITATION, model) == ("Team sync starts at 09:30 Europe/Madrid, room 4.", "")


def test_a_line_not_in_the_invitation_is_refused():
    model = Prepared(Line(line="Team sync starts at 10:30 Europe/Madrid, room 4."))
    line, reason = find_line(INVITATION, model)
    assert line is None
    assert "not one line" in reason


def test_a_failed_reply_is_refused():
    model = Prepared(Trouble("The form is not valid."))
    line, reason = find_line(INVITATION, model)
    assert line is None
    assert "not valid" in reason
