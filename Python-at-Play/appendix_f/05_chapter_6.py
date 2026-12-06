def update(self, dt, keys):
    target = axis(keys, self.controls) * PADDLE_SPEED
    step = 3000 * dt
    if self.vy < target:
        self.vy = min(self.vy + step, target)
    else:
        self.vy = max(self.vy - step, target)
    self.y += self.vy * dt
