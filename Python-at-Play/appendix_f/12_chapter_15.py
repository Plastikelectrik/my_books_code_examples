# in __init__:
self.air_jumps = 0

# in update(), replacing the jump check:
if self.on_ground:
    self.air_jumps = 1
if self.buffer > 0 and (self.coyote > 0 or self.air_jumps > 0):
    if self.coyote <= 0:
        self.air_jumps -= 1
    self.vel.y = -JUMP_SPEED
    self.buffer = self.coyote = 0
    self.just_jumped = True
