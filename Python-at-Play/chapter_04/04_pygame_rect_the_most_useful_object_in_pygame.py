import pygame

ball = pygame.Rect(0, 0, 16, 16)
ball.center = (400, 300)
print(ball.topleft)

right_paddle = pygame.Rect(0, 0, 12, 80)
right_paddle.midright = (800 - 30, 300)
print(right_paddle.topleft)
