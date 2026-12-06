def lands_on_platform(prev_bottom, rect, vy, tile):
    return vy >= 0 and prev_bottom <= tile.top < rect.bottom
