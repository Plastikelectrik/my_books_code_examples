import pygame

DOUBLE_TAP_MS = 250
last_tap = {}


def is_double_tap(key, now):
    previous = last_tap.get(key, -10_000)
    last_tap[key] = now
    return now - previous <= DOUBLE_TAP_MS


print(is_double_tap(pygame.K_RIGHT, 1000))
print(is_double_tap(pygame.K_RIGHT, 1180))
print(is_double_tap(pygame.K_RIGHT, 2000))
