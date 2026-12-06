# ui.py - shared interface helpers for Lantern Pixel games
import pygame

WHITE = (245, 245, 250)
GOLD = (250, 200, 70)
DIM = (130, 120, 170)
SHADOW = (10, 8, 25)


def draw_text(screen, font, text, color=WHITE, shadow=True,
              **anchor):
    surface = font.render(text, True, color)
    rect = surface.get_rect(**anchor)
    if shadow:
        screen.blit(font.render(text, True, SHADOW), rect.move(2, 2))
    screen.blit(surface, rect)
    return rect


class Hud:
    def __init__(self, font, life_icon):
        self.font = font
        self.icon = pygame.transform.scale_by(life_icon, 0.6)

    def draw(self, screen, score, lives, best=None):
        draw_text(screen, self.font, f"SCORE {score:>5}",
                  topleft=(16, 12))
        if best is not None:
            draw_text(screen, self.font, f"BEST {best:>5}", DIM,
                      topleft=(16, 44))
        width = screen.get_width()
        for i in range(lives):
            rect = self.icon.get_rect(
                topright=(width - 16 - i * 30, 12))
            screen.blit(self.icon, rect)


class Menu:
    def __init__(self, font, options, center):
        self.font = font
        self.options = options
        self.center = pygame.Vector2(center)
        self.selected = 0
        self.rects = []

    def handle(self, event):
        """Return the chosen option, or None."""
        if event.type == pygame.KEYDOWN:
            if event.key in (pygame.K_DOWN, pygame.K_s):
                self.selected = (self.selected + 1) % len(self.options)
            elif event.key in (pygame.K_UP, pygame.K_w):
                self.selected = (self.selected - 1) % len(self.options)
            elif event.key in (pygame.K_RETURN, pygame.K_SPACE):
                return self.options[self.selected]
        elif event.type == pygame.JOYHATMOTION:
            step = -event.value[1]
            self.selected = (self.selected + step) % len(self.options)
        elif event.type == pygame.JOYBUTTONDOWN and event.button == 0:
            return self.options[self.selected]
        elif event.type == pygame.MOUSEMOTION:
            for i, rect in enumerate(self.rects):
                if rect.collidepoint(event.pos):
                    self.selected = i
        elif (event.type == pygame.MOUSEBUTTONDOWN
              and event.button == 1):
            for i, rect in enumerate(self.rects):
                if rect.collidepoint(event.pos):
                    return self.options[i]
        return None

    def draw(self, screen):
        self.rects = []
        gap = self.font.get_linesize() + 12
        top = self.center.y - gap * (len(self.options) - 1) / 2
        for i, option in enumerate(self.options):
            chosen = i == self.selected
            label = f"> {option} <" if chosen else option
            rect = draw_text(screen, self.font, label,
                             GOLD if chosen else DIM,
                             center=(self.center.x, top + i * gap))
            self.rects.append(rect.inflate(40, 10))


if __name__ == "__main__":
    pygame.init()
    screen = pygame.display.set_mode((800, 600))
    clock = pygame.time.Clock()
    background = pygame.image.load("assets/images/starfield.png")
    ship = pygame.image.load("assets/images/ship.png")
    title_font = pygame.font.Font(None, 96)
    font = pygame.font.Font(None, 44)
    hud = Hud(pygame.font.Font(None, 32), ship)
    menu = Menu(font, ["Play", "Settings", "Quit"], (400, 340))

    running = True
    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            choice = menu.handle(event)
            if choice == "Quit":
                running = False
            elif choice:
                print("Chosen:", choice)
        screen.blit(background, (0, 0))
        hud.draw(screen, score=1250, lives=3, best=4800)
        draw_text(screen, title_font, "STAR COURIER", GOLD,
                  center=(400, 180))
        menu.draw(screen)
        pygame.display.flip()
        clock.tick(60)
    pygame.quit()
