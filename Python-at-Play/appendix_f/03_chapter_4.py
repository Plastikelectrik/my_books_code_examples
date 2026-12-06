def lerp(a, b, t):
    return a + (b - a) * t


violet, white = (110, 80, 200), (245, 245, 250)
colors = []
for i in range(10):
    t = i / 9
    colors.append(tuple(round(lerp(a, b, t))
                        for a, b in zip(violet, white)))
print(colors[0], colors[4], colors[9])
