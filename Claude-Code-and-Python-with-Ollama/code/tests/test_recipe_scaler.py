from decimal import Decimal

from kit.model import Prepared, Trouble
from recipe_scaler.scaler import Line, find_line, scaled

RECIPE = "Flour: 250 g\nSugar: 100 g\nTopping: sugar 20 g"


def test_a_line_from_the_recipe_is_kept():
    model = Prepared(Line(line="Flour: 250 g"))
    assert find_line("Flour", RECIPE, model) == ("Flour: 250 g", "")


def test_an_empty_answer_means_not_listed():
    model = Prepared(Line(line=""))
    assert find_line("Salt", RECIPE, model) == (None, "not listed")


def test_a_line_not_in_the_recipe_is_refused():
    model = Prepared(Line(line="Flour: 300 g"))
    line, reason = find_line("Flour", RECIPE, model)
    assert line is None
    assert "not in the recipe" in reason


def test_a_line_that_does_not_name_the_ingredient_is_refused():
    model = Prepared(Line(line="Flour: 250 g"))
    line, reason = find_line("Eggs", RECIPE, model)
    assert line is None
    assert "does not name Eggs" in reason


def test_a_failed_reply_is_refused():
    model = Prepared(Trouble("The form is not valid."))
    line, reason = find_line("Flour", RECIPE, model)
    assert line is None
    assert "not valid" in reason


def test_scaling_keeps_the_unit_and_drops_trailing_zeros():
    assert scaled("Flour: 250 g", 4, 6) == "375 g"
    assert scaled("Eggs: 2", 4, 6) == "3"
    assert scaled("Salt: 1 tsp", 4, 6) == "1.5 tsp"


def test_a_line_without_an_amount_gives_none():
    assert scaled("Bake for the time given", 4, 6) is None
