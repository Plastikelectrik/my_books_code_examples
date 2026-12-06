# main.py - jam starter kit: replace PlayScene with your game
import asyncio
import time
from pathlib import Path

import pygame

TITLE = "My Jam Game"
WIDTH, HEIGHT, FPS = 960, 540, 60
BG, FG, ACCENT = (24, 22, 48), (240, 240, 250), (250, 200, 70)


class Scene:
    def __init__(self, game):
        self.game = game

    def event(self, event): pass

    def update(self, dt): pass

    def draw(self, screen): pass


class TitleScene(Scene):
    def event(self, event):
        if event.type == pygame.KEYDOWN and event.key in (
                pygame.K_SPACE, pygame.K_RETURN):
            self.game.scene = PlayScene(self.game)

    def draw(self, screen):
        screen.fill(BG)
        self.game.text(TITLE, 80, ACCENT, (WIDTH // 2, 200))
        self.game.text("Press Space to start", 36, FG,
                       (WIDTH // 2, 320))


class PlayScene(Scene):
    def __init__(self, game):
        super().__init__(game)
        self.pos = pygame.Vector2(WIDTH / 2, HEIGHT / 2)
        self.time = 0.0

    def update(self, dt):
        keys = pygame.key.get_pressed()
        move = pygame.Vector2(
            keys[pygame.K_RIGHT] - keys[pygame.K_LEFT],
            keys[pygame.K_DOWN] - keys[pygame.K_UP])
        if move.length_squared():
            self.pos += move.normalize() * 300 * dt
        self.pos.x %= WIDTH
        self.time += dt
        if self.time > 30:
            self.game.scene = OverScene(self.game, int(self.time))

    def draw(self, screen):
        screen.fill(BG)
        pygame.draw.circle(screen, ACCENT, self.pos, 24)
        left = f"{30 - self.time:4.1f}"
        self.game.text(left, 36, FG, (WIDTH // 2, 30))


class OverScene(Scene):
    def __init__(self, game, score):
        super().__init__(game)
        self.score = score

    def event(self, event):
        if event.type == pygame.KEYDOWN and \
                event.key == pygame.K_RETURN:
            self.game.scene = TitleScene(self.game)

    def draw(self, screen):
        screen.fill(BG)
        self.game.text(f"Score: {self.score}", 64, ACCENT,
                       (WIDTH // 2, 220))
        self.game.text("Enter: back to title", 36, FG,
                       (WIDTH // 2, 320))


class Game:
    def __init__(self):
        pygame.init()
        self.screen = pygame.display.set_mode((WIDTH, HEIGHT),
                                              pygame.SCALED)
        pygame.display.set_caption(TITLE)
        self.clock = pygame.time.Clock()
        self.fonts = {}
        self.scene = TitleScene(self)

    def text(self, message, size, color, center):
        if size not in self.fonts:
            self.fonts[size] = pygame.font.Font(None, size)
        image = self.fonts[size].render(message, True, color)
        self.screen.blit(image, image.get_rect(center=center))

    def screenshot(self):
        Path("screenshots").mkdir(exist_ok=True)
        name = time.strftime("shot-%H%M%S.png")
        pygame.image.save(self.screen, Path("screenshots") / name)

    async def run(self):
        running = True
        while running:
            dt = min(self.clock.tick(FPS) / 1000, 0.05)
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False
                elif event.type == pygame.KEYDOWN and \
                        event.key == pygame.K_F2:
                    self.screenshot()
                else:
                    self.scene.event(event)
            self.scene.update(dt)
            self.scene.draw(self.screen)
            pygame.display.flip()
            await asyncio.sleep(0)
        pygame.quit()


if __name__ == "__main__":
    asyncio.run(Game().run())
