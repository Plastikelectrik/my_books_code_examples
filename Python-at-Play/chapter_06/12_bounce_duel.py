# bounce_duel.py - version 0.4
import random

import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
COURT, LINE = (20, 18, 40), (70, 60, 120)
VIOLET, CORAL, WHITE = (110, 80, 200), (240, 110, 60), (245, 245, 250)
PADDLE_SPEED = 420
BALL_SPEED = 300
DEAD_ZONE = 0.2
CONTROLS = {
    "left": {"up": pygame.K_w, "down": pygame.K_s},
    "right": {"up": pygame.K_UP, "down": pygame.K_DOWN},
}


class Paddle:
    def __init__(self, x, color, controls):
        self.rect = pygame.Rect(0, 0, 12, 80)
        self.rect.center = (x, HEIGHT // 2)
        self.y = float(self.rect.centery)
        self.color = color
        self.controls = controls

    def update(self, keys, pad, court, dt):
        move = keys[self.controls["down"]] - keys[self.controls["up"]]
        if pad is not None and abs(pad.get_axis(1)) > DEAD_ZONE:
            move = pad.get_axis(1)
        self.y += move * PADDLE_SPEED * dt
        self.rect.centery = round(self.y)
        self.rect.clamp_ip(court)
        self.y = float(self.rect.centery)

    def draw(self, screen):
        pygame.draw.rect(screen, self.color, self.rect,
                         border_radius=5)


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Bounce Duel")
    clock = pygame.time.Clock()
    court = pygame.Rect(10, 10, WIDTH - 20, HEIGHT - 20)
    left = Paddle(36, VIOLET, CONTROLS["left"])
    right = Paddle(WIDTH - 36, CORAL, CONTROLS["right"])
    pad = None

    ball = pygame.Rect(0, 0, 16, 16)
    ball_pos = pygame.Vector2(WIDTH / 2, HEIGHT / 2)
    ball_vel = pygame.Vector2(BALL_SPEED, 0).rotate(
        random.uniform(-30, 30))

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.JOYDEVICEADDED:
                pad = pygame.joystick.Joystick(event.device_index)
            elif event.type == pygame.JOYDEVICEREMOVED:
                pad = None

        keys = pygame.key.get_pressed()
        left.update(keys, pad, court, dt)
        right.update(keys, None, court, dt)

        ball_pos += ball_vel * dt
        if ball_pos.y < 18 or ball_pos.y > HEIGHT - 18:
            ball_vel.y = -ball_vel.y
            ball_pos.y = max(18, min(HEIGHT - 18, ball_pos.y))
        if not -20 < ball_pos.x < WIDTH + 20:
            ball_pos.update(WIDTH / 2, HEIGHT / 2)
        ball.center = (round(ball_pos.x), round(ball_pos.y))

        screen.fill(COURT)
        pygame.draw.rect(screen, LINE, court, 2, 8)
        for y in range(20, HEIGHT - 20, 30):
            pygame.draw.rect(screen, LINE, (WIDTH // 2 - 2, y, 4, 15))
        left.draw(screen)
        right.draw(screen)
        pygame.draw.ellipse(screen, WHITE, ball)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
