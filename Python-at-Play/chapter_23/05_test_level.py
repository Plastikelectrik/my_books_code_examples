# test_level.py - tests for loading and querying levels
import pygame

FLAT = """\
..........
..........
..P....L..
0000000000
"""


def test_spawns_are_in_pixels(make_level):
    level = make_level(FLAT)
    assert level.spawns["P"] == [(64, 64)]
    assert level.spawns["L"] == [(224, 64)]


def test_level_size_comes_from_text(make_level):
    level = make_level(FLAT)
    assert level.rect.size == (320, 128)


def test_floor_is_solid(make_level):
    level = make_level(FLAT)
    feet = pygame.Rect(70, 90, 18, 10)      # dips into the floor
    assert len(level.solids_near(feet)) == 1


def test_air_is_not_solid(make_level):
    level = make_level(FLAT)
    assert level.solids_near(pygame.Rect(70, 20, 18, 28)) == []


def test_outside_the_level_is_empty(make_level):
    level = make_level(FLAT)
    assert level.kind_at(-5, 99) == "."
