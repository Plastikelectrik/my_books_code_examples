FRAME_TIME = 0.1        # seconds per frame (10 frames per second)
frame_count = 6

for elapsed in (0.0, 0.05, 0.1, 0.35, 0.55, 0.65):
    frame = int(elapsed / FRAME_TIME) % frame_count
    print(elapsed, "->", frame)
