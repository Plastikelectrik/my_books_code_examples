from courier_fx import Animation

frames = ["a", "b", "c", "d"]
loop = Animation(frames, fps=10)
once = Animation(frames, fps=10, loop=False)
for t in (0.0, 0.15, 0.39, 0.45, 1.0):
    loop.time = once.time = t
    print(t, loop.image, once.image, once.done)
