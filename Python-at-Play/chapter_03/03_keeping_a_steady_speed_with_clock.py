import pygame

pygame.init()
screen = pygame.display.set_mode((800, 600))
clock = pygame.time.Clock()

frames = 0
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    screen.fill("black")
    pygame.display.flip()
    clock.tick(60)          # at most 60 frames per second
    frames += 1

print("Frames drawn:", frames)
pygame.quit()
