import pygame

walls = [pygame.Rect(0, 0, 800, 10), pygame.Rect(0, 590, 800, 10)]
ball = pygame.Rect(100, 585, 16, 16)
print(ball.collidelist(walls))
print(ball.clip(walls[1]))
