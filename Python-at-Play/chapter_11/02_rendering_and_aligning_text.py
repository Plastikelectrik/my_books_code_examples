import pygame

pygame.init()
font = pygame.font.Font(None, 48)
title = font.render("STAR COURIER", True, (245, 245, 250))
rect = title.get_rect(midtop=(400, 40))
print(rect.centerx, rect.top)
pygame.quit()
