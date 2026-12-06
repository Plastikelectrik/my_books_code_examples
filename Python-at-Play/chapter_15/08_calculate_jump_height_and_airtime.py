GRAVITY, JUMP_SPEED, RUN_SPEED, TILE = 1800, 700, 220, 32

height = JUMP_SPEED ** 2 / (2 * GRAVITY)
airtime = 2 * JUMP_SPEED / GRAVITY
distance = RUN_SPEED * airtime
print(f"height {height:.0f}px = {height / TILE:.1f} tiles")
print(f"distance {distance:.0f}px = {distance / TILE:.1f} tiles")
