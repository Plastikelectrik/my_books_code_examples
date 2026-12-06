camera_x = 0.0
goal = 100.0
for frame in range(5):
    camera_x += (goal - camera_x) * 0.2
    print(round(camera_x, 1))
