# bounce_duel.py - version 0.1
import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
COURT = (20, 18, 40)
LINE = (70, 60, 120)
BALL = (245, 245, 250)


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()
    ball_x = 0

    running = True
    while running:
        # 1. events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif (event.type == pygame.KEYDOWN
                  and event.key == pygame.K_ESCAPE):
                running = False

        # 2. update: 5 pixels per frame, wrap at the edge
        ball_x += 5
        if ball_x > WIDTH:
            ball_x = -16

        # 3. draw
        screen.fill(COURT)
        for y in range(0, HEIGHT, 40):
            pygame.draw.rect(screen, LINE, (WIDTH // 2 - 2, y,
                                            4, 20))
        pygame.draw.rect(screen, BALL, (ball_x, 292, 16, 16))

        # 4. show and wait
        pygame.display.flip()
        clock.tick(FPS)
        fps = clock.get_fps()
        pygame.display.set_caption(f"Bounce Duel - {fps:.0f} FPS")

    pygame.quit()


if __name__ == "__main__":
    main()
