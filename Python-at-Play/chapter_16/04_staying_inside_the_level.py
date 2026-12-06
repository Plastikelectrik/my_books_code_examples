def clamp(value, low, high):
    return max(low, min(value, high))


LEVEL_W, SCREEN_W = 1920, 960
for hero_x in (100, 900, 1800):
    print(hero_x, clamp(hero_x - SCREEN_W // 2, 0, LEVEL_W - SCREEN_W))
