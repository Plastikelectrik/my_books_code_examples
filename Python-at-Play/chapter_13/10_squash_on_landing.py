import pygame


def squashed(image, amount):
    w, h = image.get_size()
    size = (round(w * (1 + amount)), round(h * (1 - amount)))
    return pygame.transform.scale(image, size)


frame = pygame.Surface((32, 32))
print(squashed(frame, 0.25).get_size())
