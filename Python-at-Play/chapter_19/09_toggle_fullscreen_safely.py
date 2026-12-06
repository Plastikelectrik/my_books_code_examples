import pygame

pygame.init()
screen = pygame.display.set_mode((960, 540), pygame.SCALED)
print(screen.get_size())
# when the player chooses fullscreen:
# pygame.display.toggle_fullscreen()
pygame.quit()
