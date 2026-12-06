import pygame


class Box(pygame.sprite.Sprite):
    def __init__(self, x, y, *groups):
        super().__init__(*groups)
        self.image = pygame.Surface((20, 20))
        self.rect = self.image.get_rect(topleft=(x, y))


crates = pygame.sprite.Group()
for x in (0, 30, 200):
    Box(x, 0, crates)
ship = Box(15, 5)
hits = pygame.sprite.spritecollide(ship, crates, dokill=True)
print(len(hits), "collected,", len(crates), "left")
