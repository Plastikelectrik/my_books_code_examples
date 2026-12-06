import pygame

pygame.init()
screen = pygame.display.set_mode((400, 300))


class Dot(pygame.sprite.Sprite):
    def __init__(self, x, *groups):
        super().__init__(*groups)
        self.image = pygame.Surface((8, 8))
        self.image.fill("gold")
        self.rect = self.image.get_rect(center=(x, 150))

    def update(self, dt):
        self.rect.x += 10


all_sprites = pygame.sprite.Group()
for x in (50, 100, 150):
    Dot(x, all_sprites)
all_sprites.update(1 / 60)
all_sprites.draw(screen)
print(len(all_sprites), [d.rect.centerx for d in all_sprites])
pygame.quit()
