# bounce_duel.py - version 0.2
import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
COURT = (20, 18, 40)
LINE = (70, 60, 120)
VIOLET = (110, 80, 200)
CORAL = (240, 110, 60)
WHITE = (245, 245, 250)
MARGIN = 30


def draw_court(screen):
    screen.fill(COURT)
    pygame.draw.rect(screen, LINE, (10, 10, WIDTH - 20,
                                    HEIGHT - 20), width=2,
                     border_radius=8)
    for y in range(20, HEIGHT - 20, 30):
        pygame.draw.rect(screen, LINE, (WIDTH // 2 - 2, y, 4, 15))


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Bounce Duel")
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 72)

    left = pygame.Rect(0, 0, 12, 80)
    left.midleft = (MARGIN, HEIGHT // 2)
    right = pygame.Rect(0, 0, 12, 80)
    right.midright = (WIDTH - MARGIN, HEIGHT // 2 - 60)
    ball = pygame.Rect(0, 0, 16, 16)
    ball.center = (WIDTH // 2 - 120, HEIGHT // 2 + 40)
    scores = [3, 5]

    running = True
    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        draw_court(screen)
        pygame.draw.rect(screen, VIOLET, left, border_radius=5)
        pygame.draw.rect(screen, CORAL, right, border_radius=5)
        shadow = ball.move(4, 4)
        pygame.draw.ellipse(screen, (10, 8, 25), shadow)
        pygame.draw.ellipse(screen, WHITE, ball)

        for i, value in enumerate(scores):
            text = font.render(str(value), True, LINE)
            x = WIDTH // 2 + (-80 if i == 0 else 80)
            screen.blit(text, text.get_rect(midtop=(x, 30)))

        pygame.display.flip()
        clock.tick(FPS)

    pygame.quit()


if __name__ == "__main__":
    main()
