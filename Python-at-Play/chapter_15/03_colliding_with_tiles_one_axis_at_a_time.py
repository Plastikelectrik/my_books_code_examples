def move_and_collide(rect, pos, vel, dt, solids_near):
    pos.x += vel.x * dt
    rect.x = round(pos.x)
    for tile in solids_near(rect):
        if vel.x > 0:
            rect.right = tile.left
        elif vel.x < 0:
            rect.left = tile.right
        vel.x = 0
        pos.x = rect.x

    on_ground = False
    pos.y += vel.y * dt
    rect.y = round(pos.y)
    for tile in solids_near(rect):
        if vel.y > 0:
            rect.bottom = tile.top
            on_ground = True
        elif vel.y < 0:
            rect.top = tile.bottom
        vel.y = 0
        pos.y = rect.y
    if not on_ground and vel.y >= 0:     # probe one pixel below
        on_ground = bool(solids_near(rect.move(0, 1)))
    return on_ground
