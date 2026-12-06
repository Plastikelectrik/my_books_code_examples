import pygame

sprite_rect = pygame.Rect(100, 100, 40, 40)
hitbox = sprite_rect.inflate(-12, -8)
print(hitbox)
