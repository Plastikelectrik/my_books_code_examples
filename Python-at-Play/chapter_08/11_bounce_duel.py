# bounce_duel.py - version 1.0
import random
from pathlib import Path

import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
COURT, LINE = (20, 18, 40), (70, 60, 120)
WHITE = (245, 245, 250)
PADDLE_SPEED, CPU_SPEED = 420, 300
BALL_SPEED, MAX_SPEED, SPEED_UP = 320, 900, 1.05
MAX_ANGLE, WIN_SCORE = 60, 7
IMAGES = Path(__file__).parent / "assets" / "images"


class Paddle:
    def __init__(self, image, x, up, down):
        self.image = image
        self.rect = image.get_rect(center=(x, HEIGHT // 2))
        self.y = float(self.rect.centery)
        self.up, self.down = up, down

    def move(self, direction, speed, court, dt):
        self.y += direction * speed * dt
        self.rect.centery = round(self.y)
        self.rect.clamp_ip(court)
        self.y = float(self.rect.centery)


class Ball:
    def __init__(self, image):
        self.image = image
        self.rect = image.get_rect()
        self.pos = pygame.Vector2()
        self.vel = pygame.Vector2()
        self.serve(random.choice([-1, 1]))

    def serve(self, side):
        self.pos.update(WIDTH / 2, HEIGHT / 2)
        angle = random.uniform(-25, 25)
        self.vel = pygame.Vector2(side * BALL_SPEED, 0).rotate(angle)

    def bounce(self, paddle, direction):
        offset = (self.pos.y - paddle.rect.centery) / 40
        angle = max(-1, min(1, offset)) * MAX_ANGLE * direction
        speed = min(self.vel.length() * SPEED_UP, MAX_SPEED)
        self.vel = pygame.Vector2(direction * speed, 0).rotate(angle)
        edge = paddle.rect.right if direction > 0 else paddle.rect.left
        self.pos.x = edge + direction * (self.rect.width / 2 + 1)

    def update(self, dt, left, right, court):
        steps = int(self.vel.length() * dt // 8) + 1
        for _ in range(steps):
            self.pos += self.vel * (dt / steps)
            self.rect.center = (round(self.pos.x), round(self.pos.y))
            if self.rect.top < court.top and self.vel.y < 0:
                self.vel.y = -self.vel.y
            if self.rect.bottom > court.bottom and self.vel.y > 0:
                self.vel.y = -self.vel.y
            if self.rect.colliderect(left.rect) and self.vel.x < 0:
                self.bounce(left, 1)
            if self.rect.colliderect(right.rect) and self.vel.x > 0:
                self.bounce(right, -1)
        if self.pos.x < 0:
            return 1          # right player scores
        if self.pos.x > WIDTH:
            return 0          # left player scores
        return None


def draw_text(screen, font, text, center, color=WHITE):
    surface = font.render(text, True, color)
    screen.blit(surface, surface.get_rect(center=center))


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Bounce Duel")
    clock = pygame.time.Clock()
    big, small = pygame.font.Font(None, 96), pygame.font.Font(None, 36)
    court = pygame.Rect(10, 10, WIDTH - 20, HEIGHT - 20)
    paddle_img = pygame.image.load(IMAGES / "paddle.png")
    paddle_img = paddle_img.convert_alpha()
    ball_img = pygame.image.load(IMAGES / "ball.png").convert_alpha()

    left = Paddle(paddle_img, 36, pygame.K_w, pygame.K_s)
    right = Paddle(paddle_img, WIDTH - 36, pygame.K_UP, pygame.K_DOWN)
    ball = Ball(ball_img)
    scores = [0, 0]
    mode, cpu, winner = "play", True, None    # demo starts playing

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if mode == "title" and event.key in (pygame.K_1,
                                                     pygame.K_2):
                    cpu = event.key == pygame.K_1
                    scores, mode = [0, 0], "play"
                    ball.serve(random.choice([-1, 1]))
                elif mode == "over" and event.key == pygame.K_SPACE:
                    mode = "title"

        if mode == "play":
            keys = pygame.key.get_pressed()
            for paddle in (left, right):
                if paddle is right and cpu:
                    gap = ball.pos.y - paddle.rect.centery
                    direction = max(-1, min(1, gap / 30))
                    paddle.move(direction, CPU_SPEED, court, dt)
                else:
                    direction = keys[paddle.down] - keys[paddle.up]
                    paddle.move(direction, PADDLE_SPEED, court, dt)
            scorer = ball.update(dt, left, right, court)
            if scorer is not None:
                scores[scorer] += 1
                if scores[scorer] >= WIN_SCORE:
                    winner, mode = scorer, "over"
                ball.serve(1 if scorer == 0 else -1)

        screen.fill(COURT)
        pygame.draw.rect(screen, LINE, court, 2, 8)
        for y in range(20, HEIGHT - 20, 30):
            pygame.draw.rect(screen, LINE, (WIDTH // 2 - 2, y, 4, 15))
        draw_text(screen, big, str(scores[0]), (WIDTH // 2 - 80, 70),
                  LINE)
        draw_text(screen, big, str(scores[1]), (WIDTH // 2 + 80, 70),
                  LINE)
        screen.blit(left.image, left.rect)
        screen.blit(right.image, right.rect)
        if mode == "play":
            screen.blit(ball.image, ball.rect)
        elif mode == "title":
            draw_text(screen, big, "BOUNCE DUEL", (WIDTH // 2, 250))
            draw_text(screen, small, "1: vs computer   2: two players",
                      (WIDTH // 2, 340))
        else:
            name = "Left" if winner == 0 else "Right"
            draw_text(screen, big, f"{name} wins!", (WIDTH // 2, 260))
            draw_text(screen, small, "Space: back to title",
                      (WIDTH // 2, 340))
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
