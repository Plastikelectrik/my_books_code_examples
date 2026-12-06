def make_minimap(level, colors):
    surface = pygame.Surface((level.cols, len(level.rows)))
    surface.set_colorkey((0, 0, 0))
    for (col, row), char in level.cells.items():
        surface.set_at((col, row), colors.get(char, (90, 90, 90)))
    return pygame.transform.scale_by(surface, 3)
