import math

angle = math.radians(30)
speed = 200
vx, vy = math.cos(angle) * speed, math.sin(angle) * speed
print(round(vx, 1), round(vy, 1))
print(round(math.degrees(math.atan2(vy, vx))))
