if ball.colliderect(left) and velocity.x < 0:
    velocity = bounce_off(left, pos, speed, direction=1)
    pos.x = left.right + ball.width / 2
