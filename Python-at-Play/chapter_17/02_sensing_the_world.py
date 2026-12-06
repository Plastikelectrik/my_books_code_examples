TILE = 32


def ledge_ahead(cells, rect, direction, solid="01235"):
    x = rect.right + 1 if direction > 0 else rect.left - 1
    col, row = x // TILE, rect.bottom // TILE
    return cells.get((col, row), ".") not in solid


cells = {(c, 5): "0" for c in range(4)}       # floor, columns 0-3
import pygame
slime = pygame.Rect(90, 142, 26, 18)          # bottom is y = 160
print(ledge_ahead(cells, slime, 1))
slime.x = 102
print(ledge_ahead(cells, slime, 1))
