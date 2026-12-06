# studio_checkin.py
import pygame

pygame.init()
screen = pygame.display.set_mode((640, 360))
pygame.display.set_caption("Lantern Pixel check-in")
ship = pygame.image.load("assets/images/ship.png")
clock = pygame.time.Clock()

start = pygame.time.get_ticks()
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    if pygame.time.get_ticks() - start > 3000:
        running = False

    screen.fill((40, 30, 80))
    screen.blit(ship, (300, 160))
    pygame.display.flip()
    clock.tick(60)

pygame.quit()
print("Setup OK: window, image, and clock all work.")
