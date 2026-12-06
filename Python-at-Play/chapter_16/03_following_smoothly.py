import math


def smooth_factor(speed, dt):
    return 1 - math.exp(-speed * dt)


print(round(smooth_factor(8, 1 / 60), 3))
print(round(smooth_factor(8, 1 / 30), 3))
