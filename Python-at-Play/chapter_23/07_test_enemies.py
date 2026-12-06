# test_enemies.py - state machine tests for slimes
import pygame

from enemies import GIVE_UP_TIME, Slime, load_slime_frames


class FakePlayer:
    def __init__(self, x, bottom):
        self.rect = pygame.Rect(0, 0, 18, 28)
        self.rect.midbottom = (x, bottom)


def make_slime():
    return Slime((320, 128), load_slime_frames())


def test_slime_starts_patrolling():
    assert make_slime().state == "patrol"


def test_slime_chases_a_nearby_player():
    slime = make_slime()
    slime.think(1 / 60, FakePlayer(400, 160))
    assert slime.state == "chase"


def test_slime_ignores_a_player_on_another_level():
    slime = make_slime()
    slime.think(1 / 60, FakePlayer(400, 40))
    assert slime.state == "patrol"


def test_slime_gives_up_and_returns_home():
    slime = make_slime()
    slime.think(1 / 60, FakePlayer(400, 160))
    far_away = FakePlayer(2000, 160)
    slime.think(GIVE_UP_TIME + 0.1, far_away)
    assert slime.state == "return"
