import pygame

pygame.init()
image = pygame.Surface((8, 8), pygame.SRCALPHA)
pygame.draw.circle(image, (60, 200, 120), (4, 4), 3)
flash = pygame.mask.from_surface(image).to_surface(
    setcolor=(255, 255, 255, 255), unsetcolor=(0, 0, 0, 0))
print(flash.get_at((4, 4)), flash.get_at((0, 0)))
pygame.quit()
