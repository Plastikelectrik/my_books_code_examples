GRAVITY, TILE = 1800, 32
for jump_speed in (700, 600):
    height = jump_speed ** 2 / (2 * GRAVITY)
    print(jump_speed, round(height), round(height / TILE, 1))
