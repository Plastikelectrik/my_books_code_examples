import pygame

pygame.init()
screen = pygame.display.set_mode((400, 300))
pos = pygame.Vector2(200, 150)
clock = pygame.time.Clock()

running = True
while running:
    dt = clock.tick(60) / 1000
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        elif event.type == pygame.KEYDOWN:     # once per press
            if event.key == pygame.K_SPACE:
                print("Jump!")

    keys = pygame.key.get_pressed()            # every frame
    if keys[pygame.K_LEFT]:
        pos.x -= 200 * dt
    if keys[pygame.K_RIGHT]:
        pos.x += 200 * dt

    screen.fill("black")
    pygame.draw.circle(screen, "white", pos, 10)
    pygame.display.flip()
pygame.quit()
