if ball.velocity.x > 0:              # coming towards the right paddle
    target = ball.rect.centery
else:
    target = HEIGHT / 2
if abs(target - paddle.rect.centery) > 10:
    direction = 1 if target > paddle.rect.centery else -1
    paddle.y += direction * AI_SPEED * dt
