def prerender(level):
    image = pygame.Surface(level.rect.size, pygame.SRCALPHA)
    level.draw(image, (0, 0))      # needs a view as big as the level
    return image

# each frame:
# screen.blit(level_image, (0, 0), area=pygame.Rect(offset, (W, H)))
