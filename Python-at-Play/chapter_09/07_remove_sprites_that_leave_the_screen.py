import pygame

SCREEN = pygame.Rect(0, 0, 800, 600)


class Rock(pygame.sprite.Sprite):
    def __init__(self, *groups):
        super().__init__(*groups)
        self.image = pygame.Surface((40, 40))
        self.rect = self.image.get_rect(center=(400, 700))

    def update(self):
        if not self.rect.colliderect(SCREEN.inflate(100, 100)):
            self.kill()


rocks = pygame.sprite.Group()
Rock(rocks)
rocks.update()
print(len(rocks))
