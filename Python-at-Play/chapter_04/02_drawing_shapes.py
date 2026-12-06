import pygame

pygame.init()
screen = pygame.display.set_mode((400, 300))
screen.fill((20, 18, 40))

pygame.draw.rect(screen, (110, 80, 200), (20, 20, 120, 60))
pygame.draw.rect(screen, "gold", (160, 20, 120, 60), width=3)
pygame.draw.rect(screen, "tomato", (300, 20, 80, 60),
                 border_radius=12)
pygame.draw.circle(screen, "white", (60, 160), 30)
pygame.draw.ellipse(screen, "skyblue", (120, 130, 100, 60))
pygame.draw.line(screen, "white", (240, 130), (380, 190), 4)
pygame.draw.polygon(screen, "orange",
                    [(60, 280), (100, 220), (140, 280)])
pygame.draw.lines(screen, "lime", False,
                  [(180, 280), (220, 230), (260, 270), (300, 220)],
                  3)
pygame.image.save(screen, "shapes.png")
pygame.quit()
