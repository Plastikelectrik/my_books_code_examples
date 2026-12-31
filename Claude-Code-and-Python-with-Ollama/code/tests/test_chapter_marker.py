from chapter_marker.markers import Chapter, Chapters, check, mark
from kit.model import Prepared, Trouble

TALK = "[00:00] Hello.\n[01:10] Next topic.\n[02:40] Install."


def test_a_chapter_at_a_real_time_is_kept():
    kept, doubts = check([Chapter(time="00:00", title="Intro")], TALK)
    assert kept == [("00:00", "Intro")]
    assert doubts == []


def test_a_time_not_in_the_transcript_is_a_doubt():
    kept, doubts = check([Chapter(time="00:30", title="Intro")], TALK)
    assert kept == []
    assert "time not in the transcript: 00:30" in doubts


def test_an_empty_title_is_a_doubt():
    kept, doubts = check([Chapter(time="01:10", title="  ")], TALK)
    assert kept == []
    assert "empty title at 01:10" in doubts[0]


def test_times_that_go_backwards_are_a_doubt():
    chapters = [Chapter(time="02:40", title="Install"), Chapter(time="01:10", title="Topic")]
    kept, doubts = check(chapters, TALK)
    assert kept == [("02:40", "Install")]
    assert "time does not rise: 01:10" in doubts


def test_mark_reads_the_model_answer():
    model = Prepared(Chapters(chapters=[Chapter(time="00:00", title="Intro")]))
    assert mark(TALK, model) == ([("00:00", "Intro")], [])


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    kept, doubts = mark(TALK, model)
    assert kept == []
    assert "not valid" in doubts[0]


def test_brackets_around_a_time_are_removed():
    kept, doubts = check([Chapter(time="[01:10]", title="Topic")], TALK)
    assert kept == [("01:10", "Topic")]
    assert doubts == []
