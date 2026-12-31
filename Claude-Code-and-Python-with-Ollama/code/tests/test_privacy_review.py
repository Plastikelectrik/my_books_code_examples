from privacy_redactor.review import review


def test_a_name_is_hidden_unless_the_person_says_no():
    answers = iter(["", "n"])
    assert review(
        ["Sevilla", "Lucia"], ask=lambda _: next(answers)
    ) == ["Lucia"]


def test_the_default_is_to_hide():
    assert review(["Marco"], ask=lambda _: "") == []
