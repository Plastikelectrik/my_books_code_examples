import pygame

right = [pygame.Surface((32, 32)) for _ in range(6)]
left = [pygame.transform.flip(f, True, False) for f in right]
print(len(left))
