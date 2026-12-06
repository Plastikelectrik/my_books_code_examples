import pygame

MAX_ANGLE = 60


def bounce_off(paddle, ball_center, speed, direction):
    offset = (ball_center.y - paddle.centery) / (paddle.height / 2)
    offset = max(-1, min(1, offset))
    angle = offset * MAX_ANGLE
    return pygame.Vector2(direction * speed, 0).rotate(
        angle * direction)


paddle = pygame.Rect(30, 260, 12, 80)
for y in (300, 330, 270):
    v = bounce_off(paddle, pygame.Vector2(42, y), 300, 1)
    print(round(v.x), round(v.y))
