import math

ax, ay, bx, by = 100, 100, 400, 500
dx, dy = bx - ax, by - ay
distance = math.hypot(dx, dy)
direction = (dx / distance, dy / distance)
print(distance, direction)
