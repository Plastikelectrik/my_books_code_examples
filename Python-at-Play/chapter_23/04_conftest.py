# conftest.py - shared test setup for Lantern Run
import os

os.environ.setdefault("SDL_VIDEODRIVER", "dummy")
os.environ.setdefault("SDL_AUDIODRIVER", "dummy")

import pygame
import pytest

from level import Level


@pytest.fixture(scope="session", autouse=True)
def display():
    pygame.init()
    pygame.display.set_mode((1, 1))
    yield
    pygame.quit()


class Keys:
    """Pretend keyboard: the given keys are held down."""

    def __init__(self, *held):
        self.held = set(held)

    def __getitem__(self, key):
        return key in self.held


@pytest.fixture
def keys():
    return Keys


@pytest.fixture
def make_level(tmp_path):
    tiles = [pygame.Surface((32, 32)) for _ in range(6)]

    def build(text):
        path = tmp_path / "test_level.txt"
        path.write_text(text, encoding="utf-8")
        return Level(str(path), tiles)

    return build
