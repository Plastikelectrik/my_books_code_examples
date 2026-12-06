class Animation:
    def __init__(self, frames, fps=10, loop=True):
        self.frames = frames
        self.frame_time = 1 / fps
        self.loop = loop
        self.time = 0.0

    def update(self, dt):
        self.time += dt

    def reset(self):
        self.time = 0.0

    @property
    def index(self):
        i = int(self.time / self.frame_time)
        if self.loop:
            return i % len(self.frames)
        return min(i, len(self.frames) - 1)

    @property
    def done(self):
        total = self.frame_time * len(self.frames)
        return not self.loop and self.time >= total

    @property
    def image(self):
        return self.frames[self.index]


anim = Animation(["a", "b", "c"], fps=10, loop=False)
for _ in range(5):
    anim.update(0.1)
print(anim.image, anim.done)
