def touching_wall(level, rect, side):
    probe = rect.move(side, 0)
    return bool(level.solids_near(probe))

# in update, when not on the ground:
# if direction and touching_wall(level, self.rect, direction):
#     self.vel.y = min(self.vel.y, 120)       # slow slide
#     if self.buffer > 0:                      # wall jump
#         self.vel.update(-direction * RUN_SPEED, -JUMP_SPEED)
