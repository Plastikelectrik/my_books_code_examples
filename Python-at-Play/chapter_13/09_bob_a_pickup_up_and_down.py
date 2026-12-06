import math


def bob_offset(time, height=4, speed=2.0):
    return round(height * math.sin(time * speed * math.tau))


print([bob_offset(t) for t in (0, 0.125, 0.25)])
