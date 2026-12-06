import pygame


class Explosion(pygame.sprite.Sprite):
    def __init__(self, frames, center, *groups):
        super().__init__(*groups)
        self.anim = Animation(frames, fps=16, loop=False)
        self.image = self.anim.image
        self.rect = self.image.get_rect(center=center)

    def update(self, dt):
        self.anim.update(dt)
        if self.anim.done:
            self.kill()
        else:
            self.image = self.anim.image
