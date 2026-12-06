# level.py - loading and drawing Lantern Run levels
import pygame

from settings import HAZARD, IMAGES, LEVELS, SOLID, TILE, TILE_INDEX


def load_tileset():
    sheet = pygame.image.load(IMAGES / "tiles.png").convert_alpha()
    count = sheet.get_width() // TILE
    return [sheet.subsurface((i * TILE, 0, TILE, TILE))
            for i in range(count)]


class Level:
    def __init__(self, name, tileset):
        text = (LEVELS / name).read_text(encoding="utf-8")
        self.rows = text.splitlines()
        self.cols = max(len(row) for row in self.rows)
        self.rect = pygame.Rect(0, 0, self.cols * TILE,
                                len(self.rows) * TILE)
        self.cells = {}          # (col, row) -> tile character
        self.spawns = {"P": [], "L": [], "S": [], "E": []}
        self.tileset = tileset
        for r, line in enumerate(self.rows):
            for c, char in enumerate(line):
                if char in TILE_INDEX:
                    self.cells[(c, r)] = char
                elif char in self.spawns:
                    self.spawns[char].append((c * TILE, r * TILE))

    def kind_at(self, col, row):
        return self.cells.get((col, row), ".")

    def tile_rect(self, col, row):
        return pygame.Rect(col * TILE, row * TILE, TILE, TILE)

    def nearby(self, rect, kinds):
        """Rects of tiles of the given kinds that rect overlaps."""
        hits = []
        for col in range(rect.left // TILE, rect.right // TILE + 1):
            for row in range(rect.top // TILE,
                             rect.bottom // TILE + 1):
                if self.kind_at(col, row) in kinds:
                    tile = self.tile_rect(col, row)
                    if tile.colliderect(rect):
                        hits.append(tile)
        return hits

    def solids_near(self, rect):
        return self.nearby(rect, SOLID)

    def hazards_near(self, rect):
        return self.nearby(rect, HAZARD)

    def draw(self, surface, offset):
        view = surface.get_rect(topleft=offset)
        first_col, last_col = view.left // TILE, view.right // TILE
        first_row, last_row = view.top // TILE, view.bottom // TILE
        for row in range(first_row, last_row + 1):
            for col in range(first_col, last_col + 1):
                char = self.cells.get((col, row))
                if char is not None:
                    image = self.tileset[TILE_INDEX[char]]
                    pos = (col * TILE - offset[0],
                           row * TILE - offset[1])
                    surface.blit(image, pos)
