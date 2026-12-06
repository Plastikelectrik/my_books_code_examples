from collections import defaultdict

import pygame

CELL = 64


def build_grid(rects):
    grid = defaultdict(list)
    for index, rect in enumerate(rects):
        for cx in range(rect.left // CELL, rect.right // CELL + 1):
            for cy in range(rect.top // CELL, rect.bottom // CELL + 1):
                grid[(cx, cy)].append(index)
    return grid


def candidates(grid, rect):
    found = set()
    for cx in range(rect.left // CELL, rect.right // CELL + 1):
        for cy in range(rect.top // CELL, rect.bottom // CELL + 1):
            found.update(grid.get((cx, cy), ()))
    return found


enemies = [pygame.Rect(x * 37 % 960, x * 53 % 540, 20, 20)
           for x in range(100)]
grid = build_grid(enemies)
bullet = pygame.Rect(400, 300, 6, 6)
near = candidates(grid, bullet)
hits = [i for i in near if enemies[i].colliderect(bullet)]
print(len(enemies), "enemies,", len(near), "checked,",
      len(hits), "hit")
