GRAVITY = 1800      # pixels per second, per second
dt = 1 / 60
vy, y = 0.0, 100.0
for frame in range(3):
    vy += GRAVITY * dt
    y += vy * dt
    print(frame, round(vy), round(y, 2))
