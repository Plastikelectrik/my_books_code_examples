import pygame

last_played = {}
COOLDOWN_MS = 60


def play_limited(sound, name, now):
    if now - last_played.get(name, -COOLDOWN_MS) >= COOLDOWN_MS:
        last_played[name] = now
        sound.play()
        return True
    return False


class Fake:
    def play(self):
        pass


print([play_limited(Fake(), "coin", t) for t in (0, 30, 70)])
