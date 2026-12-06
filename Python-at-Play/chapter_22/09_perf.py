# perf.py - an on-screen performance overlay (toggle with F3)
import time
from collections import deque

import pygame

BUDGET_MS = 1000 / 60


class PerfOverlay:
    def __init__(self, history=120):
        self.frames = deque(maxlen=history)
        self.timings = {}
        self.visible = False
        self.font = pygame.font.Font(None, 22)
        self._start = {}

    def begin(self, name):
        self._start[name] = time.perf_counter()

    def end(self, name):
        ms = (time.perf_counter() - self._start[name]) * 1000
        old = self.timings.get(name, ms)
        self.timings[name] = old * 0.9 + ms * 0.1     # smoothed

    def frame(self, dt):
        self.frames.append(dt * 1000)

    def handle(self, event):
        if event.type == pygame.KEYDOWN and event.key == pygame.K_F3:
            self.visible = not self.visible

    def draw(self, screen):
        if not self.visible or not self.frames:
            return
        panel = pygame.Rect(screen.get_width() - 250, 50, 234, 120)
        shade = pygame.Surface(panel.size, pygame.SRCALPHA)
        shade.fill((0, 0, 0, 170))
        screen.blit(shade, panel)
        worst = max(self.frames)
        average = sum(self.frames) / len(self.frames)
        lines = [f"FPS {1000 / average:.0f}   worst {worst:.1f} ms"]
        lines += [f"{name:8} {ms:5.2f} ms"
                  for name, ms in self.timings.items()]
        for i, line in enumerate(lines):
            image = self.font.render(line, True, (230, 230, 240))
            screen.blit(image, (panel.x + 10, panel.y + 8 + i * 18))
        base = panel.bottom - 8
        scale = 40 / (BUDGET_MS * 2)      # 2 budgets = 40 pixels
        budget_y = base - BUDGET_MS * scale
        pygame.draw.line(screen, (90, 200, 120),
                         (panel.x + 8, budget_y),
                         (panel.right - 8, budget_y))
        for i, ms in enumerate(self.frames):
            step = (panel.width - 16) / self.frames.maxlen
            x = panel.x + 8 + i * step
            top = base - min(ms, BUDGET_MS * 2) * scale
            late = ms > BUDGET_MS * 1.25
            color = (240, 90, 90) if late else (250, 200, 70)
            pygame.draw.line(screen, color, (x, base), (x, top))
