def lerp(a, b, t):
    return a + (b - a) * t


def ease_out_quad(t):
    return 1 - (1 - t) ** 2


for t in (0, 0.25, 0.5, 1):
    print(t, lerp(0, 100, t), lerp(0, 100, ease_out_quad(t)))
