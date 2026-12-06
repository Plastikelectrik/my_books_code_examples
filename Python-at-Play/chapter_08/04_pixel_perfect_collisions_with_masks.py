import pygame

pygame.init()
pygame.display.set_mode((100, 100))
rock = pygame.image.load("assets/images/asteroid.png").convert_alpha()
ship = pygame.image.load("assets/images/ship.png").convert_alpha()
rock_mask = pygame.mask.from_surface(rock)
ship_mask = pygame.mask.from_surface(ship)

offset = (40, 0)     # ship position minus rock position
print(rock_mask.overlap(ship_mask, offset))
print(rock_mask.overlap(ship_mask, (0, 0)) is not None)
pygame.quit()
