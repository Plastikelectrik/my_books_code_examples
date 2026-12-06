import pygame

is_ce = bool(getattr(pygame, "IS_CE", False))
print("Community Edition:", is_ce)
