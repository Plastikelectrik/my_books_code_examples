import pygame

pygame.init()
font = pygame.font.Font(None, 64)
score = font.render("3   5", True, (245, 245, 250))
print(score.get_size()[1] > 0)
pygame.quit()
