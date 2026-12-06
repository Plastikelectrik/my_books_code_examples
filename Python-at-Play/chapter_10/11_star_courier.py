# star_courier.py - version 0.2 (changes from 0.1)
import random
from pathlib import Path

import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
SHIP_SPEED = 320
HERE = Path(__file__).parent
IMAGES, SOUNDS = HERE / "assets" / "images", HERE / "assets" / "sounds"
SCREEN = pygame.Rect(0, 0, WIDTH, HEIGHT)


class SoundManager:
    def __init__(self, names):
        self.enabled = pygame.mixer.get_init() is not None
        self.muted = False
        self.sounds = {}
        if self.enabled:
            for name in names:
                sound = pygame.mixer.Sound(SOUNDS / f"{name}.wav")
                sound.set_volume(0.7)
                self.sounds[name] = sound
            pygame.mixer.music.load(SOUNDS / "music.wav")
            pygame.mixer.music.set_volume(0.35)
            pygame.mixer.music.play(loops=-1, fade_ms=1500)

    def play(self, name, x=None):
        if not self.enabled or self.muted:
            return
        channel = self.sounds[name].play()
        if channel is not None and x is not None:
            right = max(0.0, min(1.0, x / WIDTH))
            channel.set_volume(1.0 - right * 0.7, 0.3 + right * 0.7)

    def toggle_mute(self):
        self.muted = not self.muted
        if self.enabled:
            pygame.mixer.music.set_volume(0 if self.muted else 0.35)
