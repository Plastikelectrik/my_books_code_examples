import pygame


def hit_side(mover, block):
    overlap = mover.clip(block)
    if overlap.width < overlap.height:
        return "left" if mover.centerx < block.centerx else "right"
    return "top" if mover.centery < block.centery else "bottom"


brick = pygame.Rect(100, 100, 60, 20)
print(hit_side(pygame.Rect(152, 104, 16, 16), brick))
print(hit_side(pygame.Rect(120, 90, 16, 16), brick))
