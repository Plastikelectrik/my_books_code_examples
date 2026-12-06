COYOTE_TIME = 0.1
JUMP_BUFFER = 0.1

coyote = COYOTE_TIME if on_ground else coyote - dt
buffer = buffer - dt          # set to JUMP_BUFFER on key press
if buffer > 0 and coyote > 0:
    vel.y = -JUMP_SPEED
    buffer = coyote = 0
if vel.y < 0 and not jump_held:
    vel.y += GRAVITY * dt * (JUMP_CUT - 1)
