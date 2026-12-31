from kit.model import Prepared, Trouble
from resume_matcher.matcher import Line, match, shows

CV = "Built dashboards in Python.\nNo experience with Kubernetes yet."


def test_a_skill_is_a_whole_word_in_any_case():
    assert shows("Python", "built dashboards in python")
    assert not shows("Go", "Gopher project")


def test_a_line_that_names_the_skill_is_a_yes():
    model = Prepared(Line(line="Built dashboards in Python."))
    assert match("Python", CV, model) == ("yes", "")


def test_an_empty_answer_is_a_no():
    model = Prepared(Line(line=""))
    assert match("Rust", CV, model) == ("no", "")


def test_a_line_not_in_the_cv_is_a_doubt():
    model = Prepared(Line(line="Expert in Python for ten years."))
    answer, reason = match("Python", CV, model)
    assert answer == "doubt"
    assert "not in the CV" in reason


def test_a_line_without_the_skill_is_a_doubt():
    model = Prepared(Line(line="Built dashboards in Python."))
    answer, reason = match("Rust", CV, model)
    assert answer == "doubt"
    assert "does not name Rust" in reason


def test_a_failed_reply_is_a_doubt():
    model = Prepared(Trouble("The form is not valid."))
    answer, reason = match("Python", CV, model)
    assert answer == "doubt"
    assert "not valid" in reason


def test_the_prompt_names_the_skill_and_the_cv():
    model = Prepared(Line(line=""))
    match("Kubernetes", CV, model)
    rules, text = model.asked[0]
    assert "Skill: Kubernetes" in text
    assert "No experience with Kubernetes" in text
    assert "does not show the skill" in rules
