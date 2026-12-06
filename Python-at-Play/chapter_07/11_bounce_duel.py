# bounce_duel.py - version 0.5
import random
from functools import cache
from pathlib import Path

import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
COURT, LINE = (20, 18, 40), (70, 60, 120)
BALL_SPEED = 300
SPIN_SPEED = 360          # degrees per second
IMAGES = Path(__file__).parent / "assets" / "images"


@cache
def load_image(name):
    return pygame.image.load(IMAGES / name).convert_alpha()


def draw_background(screen):
    screen.fill(COURT)
    pygame.draw.rect(screen, LINE, (10, 10, WIDTH - 20,
                                    HEIGHT - 20), 2, 8)
    for y in range(20, HEIGHT - 20, 30):
        pygame.draw.rect(screen, LINE, (WIDTH // 2 - 2, y, 4, 15))


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Bounce Duel")
    clock = pygame.time.Clock()

    paddle_img = load_image("paddle.png")
    ball_img = load_image("ball.png")
    ball_img = pygame.transform.scale_by(ball_img, 1.5)
    left = paddle_img.get_rect(midleft=(30, HEIGHT // 2))
    right = paddle_img.get_rect(midright=(WIDTH - 30, HEIGHT // 2))

    ball_pos = pygame.Vector2(WIDTH / 2, HEIGHT / 2)
    ball_vel = pygame.Vector2(BALL_SPEED, 0).rotate(
        random.uniform(-30, 30))
    angle = 0.0

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        ball_pos += ball_vel * dt
        if not 20 < ball_pos.y < HEIGHT - 20:
            ball_vel.y = -ball_vel.y
        if not -20 < ball_pos.x < WIDTH + 20:
            ball_pos.update(WIDTH / 2, HEIGHT / 2)
        angle = (angle + SPIN_SPEED * dt) % 360

        # layer 1: background
        draw_background(screen)
        # layer 2: game objects
        screen.blit(paddle_img, left)
        screen.blit(paddle_img, right)
        spun = pygame.transform.rotate(ball_img, angle)
        screen.blit(spun, spun.get_rect(center=ball_pos))
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
