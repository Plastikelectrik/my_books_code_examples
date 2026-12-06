# hello_window.py
import pygame

pygame.init()
screen = pygame.display.set_mode((640, 360))
pygame.display.set_caption("Hello, Lantern Pixel!")

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    screen.fill((40, 30, 80))
    pygame.display.flip()

pygame.quit()
