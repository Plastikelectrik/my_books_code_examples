# main.py - Lantern Run 1.1: title, options, and saving
import pygame

from effects import Sounds
from lantern_run import Game, make_backdrop
from settings import FPS, GOLD, HEIGHT, IMAGES, WIDTH
from storage import SaveFile
from ui import DIM, Menu, draw_text

JUMP_KEYS = (pygame.K_SPACE, pygame.K_UP, pygame.K_w)


class App:
    def __init__(self):
        pygame.init()
        self.save = SaveFile()
        flags = pygame.SCALED
        if self.save.settings["fullscreen"]:
            flags |= pygame.FULLSCREEN
        self.screen = pygame.display.set_mode((WIDTH, HEIGHT), flags)
        pygame.display.set_caption("Lantern Run")
        self.clock = pygame.time.Clock()
        self.font = pygame.font.Font(None, 36)
        self.big_font = pygame.font.Font(None, 96)
        self.backdrop = make_backdrop()
        lantern = pygame.image.load(IMAGES / "lantern.png")
        self.lantern = lantern.convert_alpha()
        self.sounds = Sounds(["jump", "coin", "hit", "explosion"])
        self.apply_settings()
        self.scene = TitleScene(self)
        self.running = True

    def apply_settings(self):
        volume = self.save.settings["volume"]
        for sound in self.sounds.sounds.values():
            sound.set_volume(volume)

    def run(self):
        while self.running:
            dt = min(self.clock.tick(FPS) / 1000, 0.05)
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    self.running = False
                else:
                    self.scene.handle_event(event)
            self.scene.update(dt)
            self.scene.draw(self.screen)
            pygame.display.flip()
        self.save.save()
        pygame.quit()


class TitleScene:
    def __init__(self, app):
        self.app = app
        self.menu = Menu(app.font, ["Play", "Options", "Quit"],
                         (WIDTH // 2, 340))
        self.scroll = 0.0

    def handle_event(self, event):
        choice = self.menu.handle(event)
        if choice == "Play":
            self.app.scene = PlayScene(self.app)
        elif choice == "Options":
            self.app.scene = OptionsScene(self.app)
        elif choice == "Quit":
            self.app.running = False

    def update(self, dt):
        self.scroll += 40 * dt

    def draw(self, screen):
        self.app.backdrop.draw(screen, (self.scroll, 0))
        draw_text(screen, self.app.big_font, "LANTERN RUN", GOLD,
                  center=(WIDTH // 2, 150))
        best = self.app.save.data["best_time"]
        text = (f"Best time: {best:.1f} s" if best
                else "No best time yet")
        draw_text(screen, self.app.font, text, DIM,
                  center=(WIDTH // 2, 220))
        self.menu.draw(screen)


class OptionsScene(TitleScene):
    def __init__(self, app):
        super().__init__(app)
        self.menu.options = self.labels()

    def labels(self):
        s = self.app.save.settings
        return [f"Volume: {round(s['volume'] * 100)}%",
                f"Screen shake: {'On' if s['shake'] else 'Off'}",
                f"Fullscreen: {'On' if s['fullscreen'] else 'Off'}",
                "Back"]

    def handle_event(self, event):
        s = self.app.save.settings
        choice = self.menu.handle(event)
        back = event.type == pygame.KEYDOWN and \
            event.key == pygame.K_ESCAPE
        if choice is None and not back:
            return
        if back or choice == "Back":
            self.app.save.save()
            self.app.scene = TitleScene(self.app)
            return
        if choice.startswith("Volume"):
            s["volume"] = round((s["volume"] + 0.2) % 1.2, 1)
        elif choice.startswith("Screen shake"):
            s["shake"] = not s["shake"]
        elif choice.startswith("Fullscreen"):
            s["fullscreen"] = not s["fullscreen"]
            pygame.display.toggle_fullscreen()
        self.app.apply_settings()
        self.app.sounds.play("coin")
        self.menu.options = self.labels()


class PlayScene:
    def __init__(self, app):
        self.app = app
        self.game = Game(app.sounds)
        self.game.camera.shake_enabled = app.save.settings["shake"]
        self.recorded = False
        self.new_best = False

    def handle_event(self, event):
        if event.type != pygame.KEYDOWN:
            return
        if event.key in JUMP_KEYS:
            self.game.player.press_jump()
        elif event.key == pygame.K_ESCAPE:
            self.app.scene = TitleScene(self.app)
        elif event.key == pygame.K_RETURN and \
                self.game.state != "playing":
            self.app.scene = PlayScene(self.app)

    def update(self, dt):
        self.game.update(dt, pygame.key.get_pressed())
        if self.game.state == "complete" and not self.recorded:
            self.record(self.game.time)

    def record(self, time):
        self.recorded = True
        data = self.app.save.data
        data["runs_completed"] += 1
        if data["best_time"] is None or time < data["best_time"]:
            data["best_time"] = round(time, 2)
            self.new_best = True
        self.app.save.save()

    def draw(self, screen):
        app = self.app
        self.game.draw(screen, app.backdrop, app.lantern, app.font,
                       app.big_font)
        if self.new_best:
            draw_text(screen, app.font, "NEW BEST TIME!", GOLD,
                      center=(WIDTH // 2, HEIGHT // 2 + 80))


if __name__ == "__main__":
    App().run()
