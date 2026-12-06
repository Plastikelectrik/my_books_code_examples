import pygame

court = pygame.Rect(10, 10, 780, 580)
paddle = pygame.Rect(30, 560, 12, 80)    # too low
paddle.clamp_ip(court)
print(paddle.bottom)
