import pygame

offset = pygame.Vector2(600, 0)          # camera's top-left
door = pygame.Vector2(1000, 450)         # world position
on_screen = door - offset
print(on_screen)
print(on_screen + offset)                # back to the world
