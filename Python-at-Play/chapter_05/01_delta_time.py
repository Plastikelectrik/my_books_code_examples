import pygame

pygame.init()
clock = pygame.time.Clock()
for _ in range(3):
    dt = clock.tick(60) / 1000
    print(f"{dt:.3f}")
pygame.quit()
