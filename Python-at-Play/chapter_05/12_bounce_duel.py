# bounce_duel.py - version 0.3
import random

import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
COURT, LINE = (20, 18, 40), (70, 60, 120)
VIOLET, CORAL, WHITE = (110, 80, 200), (240, 110, 60), (245, 245, 250)
BALL_SPEED = 300
BALL_SIZE = 16


def serve(velocity, position):
    position.update(WIDTH / 2, HEIGHT / 2)
    side = random.choice([-1, 1])
    angle = random.uniform(-30, 30)
    velocity.update(pygame.Vector2(side * BALL_SPEED, 0)
                    .rotate(angle))


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Bounce Duel")
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 72)

    ball = pygame.Rect(0, 0, BALL_SIZE, BALL_SIZE)
    ball_pos = pygame.Vector2()
    ball_vel = pygame.Vector2()
    serve(ball_vel, ball_pos)
    scores = [0, 0]

    running = True
    while running:
        dt = min(clock.tick(FPS) / 1000, 0.05)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        # update
        ball_pos += ball_vel * dt
        half = BALL_SIZE / 2
        if ball_pos.y - half < 10:
            ball_pos.y = 10 + half
            ball_vel.y = abs(ball_vel.y)
        elif ball_pos.y + half > HEIGHT - 10:
            ball_pos.y = HEIGHT - 10 - half
            ball_vel.y = -abs(ball_vel.y)
        if ball_pos.x < -BALL_SIZE:
            scores[1] += 1
            serve(ball_vel, ball_pos)
        elif ball_pos.x > WIDTH + BALL_SIZE:
            scores[0] += 1
            serve(ball_vel, ball_pos)
        ball.center = (round(ball_pos.x), round(ball_pos.y))

        # draw
        screen.fill(COURT)
        pygame.draw.rect(screen, LINE, (10, 10, WIDTH - 20,
                                        HEIGHT - 20), 2, 8)
        for y in range(20, HEIGHT - 20, 30):
            pygame.draw.rect(screen, LINE, (WIDTH // 2 - 2, y, 4, 15))
        for i, value in enumerate(scores):
            text = font.render(str(value), True, LINE)
            x = WIDTH // 2 + (-80 if i == 0 else 80)
            screen.blit(text, text.get_rect(midtop=(x, 30)))
        pygame.draw.ellipse(screen, (10, 8, 25), ball.move(4, 4))
        pygame.draw.ellipse(screen, WHITE, ball)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
