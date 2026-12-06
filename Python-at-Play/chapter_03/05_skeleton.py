# skeleton.py
import pygame

WIDTH, HEIGHT = 800, 600
FPS = 60
BACKGROUND = (20, 18, 40)


def main():
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    clock = pygame.time.Clock()

    running = True
    while running:
        # 1. events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif (event.type == pygame.KEYDOWN
                  and event.key == pygame.K_ESCAPE):
                running = False
        # 2. update (nothing yet)
        # 3. draw
        screen.fill(BACKGROUND)
        # 4. show and wait
        pygame.display.flip()
        clock.tick(FPS)

    pygame.quit()


if __name__ == "__main__":
    main()
