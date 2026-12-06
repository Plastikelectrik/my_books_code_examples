import pytest


def band(score):
    if score >= 90:
        return "A"
    if score >= 75:
        return "B"
    if score >= 50:
        return "C"
    return "D"

@pytest.mark.parametrize(("score", "expected"), [
    (100, "A"), (90, "A"), (89, "B"), (75, "B"),
    (74, "C"), (50, "C"), (49, "D"), (0, "D"),
])
def test_band(score, expected):
    assert band(score) == expected
