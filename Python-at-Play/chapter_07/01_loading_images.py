import pygame

pygame.init()
screen = pygame.display.set_mode((400, 300))
ball = pygame.image.load("assets/images/ball.png")
print(ball.get_size())
pygame.quit()
