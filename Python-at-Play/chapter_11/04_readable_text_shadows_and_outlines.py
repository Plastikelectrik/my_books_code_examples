def outlined(font, text, color, outline=(10, 8, 25), size=2):
    base = font.render(text, True, color)
    w, h = base.get_width() + size * 2, base.get_height() + size * 2
    result = pygame.Surface((w, h), pygame.SRCALPHA)
    edge = font.render(text, True, outline)
    for dx in (-size, 0, size):
        for dy in (-size, 0, size):
            result.blit(edge, (dx + size, dy + size))
    result.blit(base, (size, size))
    return result
