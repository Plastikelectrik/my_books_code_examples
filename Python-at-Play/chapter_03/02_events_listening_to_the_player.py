import pygame

pygame.init()
screen = pygame.display.set_mode((800, 600))

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        elif event.type == pygame.KEYDOWN:
            print("Key pressed:", pygame.key.name(event.key))

    screen.fill("black")
    pygame.display.flip()

pygame.quit()
