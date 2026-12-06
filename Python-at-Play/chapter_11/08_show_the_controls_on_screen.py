import pygame

CONTROLS = {"Move": "Arrows / WASD", "Mute": "M",
            "Pause": "P"}
lines = [f"{action:<6} {keys}" for action, keys in CONTROLS.items()]
print("\n".join(lines))
