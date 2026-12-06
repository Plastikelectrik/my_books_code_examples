import pygame

pygame.init()
screen = pygame.display.set_mode((960, 540))
zoom = 1.5
world_view = pygame.Surface((round(960 / zoom), round(540 / zoom)))
print(world_view.get_size())
# draw the world to world_view with the camera, then:
scaled = pygame.transform.scale(world_view, screen.get_size())
screen.blit(scaled, (0, 0))
pygame.quit()
