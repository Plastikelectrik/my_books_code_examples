# test_math_helpers.py
from player import approach


def test_approach_moves_towards_target():
    assert approach(0, 220, 40) == 40


def test_approach_never_overshoots():
    assert approach(200, 220, 40) == 220
    assert approach(10, 0, 40) == 0
