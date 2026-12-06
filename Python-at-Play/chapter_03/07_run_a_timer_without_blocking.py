import pygame

pygame.init()
screen = pygame.display.set_mode((200, 200))
SPAWN = pygame.event.custom_type()
pygame.time.set_timer(SPAWN, 50)    # every 50 ms for the demo
clock = pygame.time.Clock()

spawned = 0
while spawned < 3:
    for event in pygame.event.get():
        if event.type == SPAWN:
            spawned += 1
            print("spawn", spawned)
    clock.tick(60)
pygame.quit()
