import pygame

pygame.init()
screen = pygame.display.set_mode((400, 60))
sheet = pygame.image.load("assets/images/explosion_sheet.png")
sheet = sheet.convert_alpha()
frames = [sheet.subsurface((x, 0, 48, 48))
          for x in range(0, sheet.get_width(), 48)]
for i, frame in enumerate(frames):
    screen.blit(frame, (i * 50, 6))
print(len(frames), frames[0].get_size())
pygame.quit()
