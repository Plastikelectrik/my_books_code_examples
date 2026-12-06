# star_courier.py - version 0.3
import pygame

import ui
from courier_objects import (HEIGHT, WIDTH, Ship, SoundManager,
                             load, spawn_above)


class Scene:
    def __init__(self, game):
        self.game = game

    def handle_event(self, event):
        pass

    def update(self, dt):
        pass

    def draw(self, screen):
        pass


class TitleScene(Scene):
    def __init__(self, game):
        super().__init__(game)
        self.menu = ui.Menu(game.font, ["Play", "Quit"], (400, 360))

    def handle_event(self, event):
        choice = self.menu.handle(event)
        if choice == "Play":
            self.game.change(PlayScene(self.game))
        elif choice == "Quit":
            self.game.running = False

    def draw(self, screen):
        screen.blit(self.game.background, (0, 0))
        ui.draw_text(screen, self.game.big, "STAR COURIER", ui.GOLD,
                     center=(400, 200))
        self.menu.draw(screen)


class PlayScene(Scene):
    def __init__(self, game):
        super().__init__(game)
        self.all = pygame.sprite.Group()
        self.crates = pygame.sprite.Group()
        self.rocks = pygame.sprite.Group()
        self.ship = Ship(game.images["ship"], (400, 520), (0, 0),
                         self.all)
        self.score, self.lives = 0, 3
        self.crate_timer, self.rock_timer = 0.0, 0.0

    def handle_event(self, event):
        if event.type == pygame.KEYDOWN:
            if event.key in (pygame.K_p, pygame.K_ESCAPE):
                self.game.change(PauseScene(self.game, self))
            elif event.key == pygame.K_m:
                self.game.audio.toggle_mute()

    def update(self, dt):
        self.crate_timer -= dt
        self.rock_timer -= dt
        if self.crate_timer <= 0:
            self.crate_timer = 1.2
            spawn_above(self.game.images["crate"], 90, self.all,
                        self.crates)
        if self.rock_timer <= 0:
            self.rock_timer = max(0.35, 0.9 - self.score / 2000)
            spawn_above(self.game.images["rock"], 140, self.all,
                        self.rocks)
        self.all.update(dt)
        for _ in pygame.sprite.spritecollide(self.ship, self.crates,
                                             True):
            self.score += 10
            self.game.audio.play("coin")
        if pygame.sprite.spritecollide(self.ship, self.rocks, True,
                                       pygame.sprite.collide_mask):
            self.lives -= 1
            self.game.audio.play("explosion")
            if self.lives == 0:
                self.game.change(GameOverScene(self.game, self.score))

    def draw(self, screen):
        screen.blit(self.game.background, (0, 0))
        self.all.draw(screen)
        self.game.hud.draw(screen, self.score, self.lives,
                           self.game.best)


class PauseScene(Scene):
    def __init__(self, game, below):
        super().__init__(game)
        self.below = below
        self.menu = ui.Menu(game.font, ["Resume", "Quit to title"],
                            (400, 340))

    def handle_event(self, event):
        choice = self.menu.handle(event)
        resume = (event.type == pygame.KEYDOWN
                  and event.key in (pygame.K_p, pygame.K_ESCAPE))
        if choice == "Resume" or resume:
            self.game.change(self.below)
        elif choice == "Quit to title":
            self.game.change(TitleScene(self.game))

    def draw(self, screen):
        self.below.draw(screen)
        shade = pygame.Surface((WIDTH, HEIGHT), pygame.SRCALPHA)
        shade.fill((0, 0, 0, 150))
        screen.blit(shade, (0, 0))
        ui.draw_text(screen, self.game.big, "PAUSED",
                     center=(400, 220))
        self.menu.draw(screen)


class GameOverScene(Scene):
    def __init__(self, game, score):
        super().__init__(game)
        self.score = score
        self.new_best = score > game.best
        game.best = max(game.best, score)

    def handle_event(self, event):
        if event.type == pygame.KEYDOWN and event.key in (
                pygame.K_RETURN, pygame.K_SPACE):
            self.game.change(TitleScene(self.game))

    def draw(self, screen):
        screen.blit(self.game.background, (0, 0))
        ui.draw_text(screen, self.game.big, "GAME OVER", ui.GOLD,
                     center=(400, 200))
        ui.draw_text(screen, self.game.font, f"Score: {self.score}",
                     center=(400, 290))
        if self.new_best:
            ui.draw_text(screen, self.game.font, "New best!",
                         ui.GOLD, center=(400, 340))
        ui.draw_text(screen, self.game.font, "Press Enter",
                     ui.DIM, center=(400, 420))


class Game:
    def __init__(self):
        pygame.mixer.pre_init(44100, -16, 2, 512)
        pygame.init()
        self.screen = pygame.display.set_mode((WIDTH, HEIGHT))
        pygame.display.set_caption("Star Courier")
        self.clock = pygame.time.Clock()
        self.big = pygame.font.Font(None, 96)
        self.font = pygame.font.Font(None, 44)
        self.images = {"ship": load("ship.png"),
                       "crate": load("crate.png"),
                       "rock": load("asteroid.png")}
        self.background = load("starfield.png")
        self.hud = ui.Hud(pygame.font.Font(None, 32),
                          self.images["ship"])
        self.audio = SoundManager(["coin", "hit", "explosion"])
        self.best = 0
        self.running = True
        self.scene = PlayScene(self)    # TitleScene in the real game

    def change(self, scene):
        self.scene = scene

    def run(self):
        while self.running:
            dt = min(self.clock.tick(60) / 1000, 0.05)
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    self.running = False
                else:
                    self.scene.handle_event(event)
            self.scene.update(dt)
            self.scene.draw(self.screen)
            pygame.display.flip()
        pygame.quit()


if __name__ == "__main__":
    Game().run()
