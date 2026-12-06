import pygame

paddle = pygame.Rect(30, 260, 12, 80)
ball = pygame.Rect(36, 300, 16, 16)
far_ball = pygame.Rect(400, 300, 16, 16)
print(paddle.colliderect(ball), paddle.colliderect(far_ball))
