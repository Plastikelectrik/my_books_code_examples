import pygame

pygame.init()
default = pygame.font.Font(None, 36)          # built-in font
system = pygame.font.SysFont("arial", 24)     # installed font
print(default.get_height(), system.get_height() > 0)
pygame.quit()
