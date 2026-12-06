import pygame

ship = pygame.Surface((40, 20))
print(pygame.transform.scale(ship, (80, 40)).get_size())
print(pygame.transform.scale_by(ship, 3).get_size())
print(pygame.transform.flip(ship, True, False).get_size())
print(pygame.transform.rotate(ship, 90).get_size())
