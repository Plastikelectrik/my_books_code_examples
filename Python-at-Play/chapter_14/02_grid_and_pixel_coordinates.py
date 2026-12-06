TILE = 32


def to_pixels(col, row):
    return col * TILE, row * TILE


def to_grid(x, y):
    return int(x // TILE), int(y // TILE)


print(to_pixels(3, 15))
print(to_grid(100, 487))
