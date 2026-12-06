import math

def hover_y(home_y, time, height=12, speed=2.5):
    return home_y + math.sin(time * speed) * height

print([round(hover_y(100, t / 4)) for t in range(5)])
