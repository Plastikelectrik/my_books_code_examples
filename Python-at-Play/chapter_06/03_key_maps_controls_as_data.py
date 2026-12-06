import pygame

CONTROLS = {
    "left": {"up": pygame.K_w, "down": pygame.K_s},
    "right": {"up": pygame.K_UP, "down": pygame.K_DOWN},
}


def axis(keys, controls):
    return keys[controls["down"]] - keys[controls["up"]]


for side, keys_for_side in CONTROLS.items():
    names = [pygame.key.name(k) for k in keys_for_side.values()]
    print(side, names)
