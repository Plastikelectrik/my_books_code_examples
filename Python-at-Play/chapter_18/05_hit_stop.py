class HitStop:
    def __init__(self):
        self.time = 0.0

    def trigger(self, seconds=0.06):
        self.time = max(self.time, seconds)

    def filter(self, dt):
        """Return the dt the game should use this frame."""
        if self.time > 0:
            self.time -= dt
            return 0.0
        return dt


stop = HitStop()
stop.trigger()
print([stop.filter(1 / 60) for _ in range(5)])
