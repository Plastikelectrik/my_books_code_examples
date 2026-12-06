import pygame


class Mover(pygame.sprite.Sprite):
    def __init__(self, image, pos, vel):
        super().__init__()
        self.image = image
        self.pos = pygame.Vector2(pos)
        self.vel = pygame.Vector2(vel)
        self.rect = image.get_rect(center=self.pos)

    def update(self, dt):
        self.pos += self.vel * dt
        self.rect.center = round(self.pos.x), round(self.pos.y)
