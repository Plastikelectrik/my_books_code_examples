class Animator:
    def __init__(self, animations, start):
        self.animations = animations
        self.state = start

    def set_state(self, state):
        if state != self.state:
            self.state = state
            self.animations[state].reset()

    def update(self, dt):
        self.animations[self.state].update(dt)

    @property
    def image(self):
        return self.animations[self.state].image
