import pygame


class Thing(pygame.sprite.Sprite):
    def __init__(self, name, layer):
        self._layer = layer
        super().__init__()
        self.name = name
        self.image = pygame.Surface((4, 4))
        self.rect = self.image.get_rect()


group = pygame.sprite.LayeredUpdates()
group.add(Thing("ship", 2), Thing("crate", 1), Thing("star", 0))
print([s.name for s in group.sprites()])
