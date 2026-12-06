# test_player.py - physics tests for the Lantern Run hero
import pygame
import pytest

from player import GRAVITY, JUMP_SPEED, Player

DT = 1 / 60

FLAT = """\
..........
..........
..........
..........
..P.......
0000000000
"""

WALL = """\
..........
......2...
......2...
..P...2...
0000000000
"""

LEDGE = """\
................
................
...P............
000000..........
"""


def simulate(player, level, held, frames):
    for _ in range(frames):
        player.update(DT, level, held)


def test_player_lands_on_the_floor(make_level, keys):
    level = make_level(FLAT)
    player = Player(level.spawns["P"][0])
    simulate(player, level, keys(), 60)
    assert player.on_ground
    assert player.rect.bottom == 5 * 32


def test_jump_reaches_expected_height(make_level, keys):
    level = make_level(FLAT)
    player = Player(level.spawns["P"][0])
    simulate(player, level, keys(), 30)
    start = player.rect.bottom
    player.press_jump()
    highest = start
    for _ in range(60):
        player.update(DT, level, keys(pygame.K_SPACE))
        highest = min(highest, player.rect.bottom)
    expected = JUMP_SPEED ** 2 / (2 * GRAVITY)
    assert start - highest == pytest.approx(expected, abs=12)


def test_wall_stops_running_player(make_level, keys):
    level = make_level(WALL)
    player = Player(level.spawns["P"][0])
    simulate(player, level, keys(pygame.K_RIGHT), 120)
    assert player.rect.right == 6 * 32
    assert player.on_ground


@pytest.mark.parametrize("frames_late, should_jump", [
    (0, True), (2, True), (4, True), (6, False), (20, False)])
def test_coyote_time(make_level, keys, frames_late, should_jump):
    level = make_level(LEDGE)
    player = Player(level.spawns["P"][0])
    run = keys(pygame.K_RIGHT)
    simulate(player, level, run, 20)
    while player.on_ground:              # run until we leave the ledge
        simulate(player, level, run, 1)
    simulate(player, level, run, frames_late)
    player.press_jump()
    simulate(player, level, run, 1)
    assert (player.vel.y < 0) == should_jump
