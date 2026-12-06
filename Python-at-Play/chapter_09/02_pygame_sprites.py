import pygame


class Crate(pygame.sprite.Sprite):
    def __init__(self, image, center):
        super().__init__()
        self.image = image
        self.rect = image.get_rect(center=center)

    def update(self, dt):
        self.rect.y += 1


crate = Crate(pygame.Surface((24, 24)), (100, 100))
print(crate.rect, crate.alive())
