# playtest.py - record deaths and runs to a CSV file
import csv
import time
from pathlib import Path

from lantern_run import Game

FIELDS = ["session", "level", "event", "x", "y", "cause", "time"]


class EventLog:
    def __init__(self, path):
        self.path = Path(path)
        self.session = time.strftime("%Y%m%d-%H%M%S")
        if not self.path.exists():
            with self.path.open("w", newline="") as file:
                csv.writer(file).writerow(FIELDS)

    def write(self, level, event, x, y, cause, seconds):
        with self.path.open("a", newline="") as file:
            csv.writer(file).writerow(
                [self.session, level, event, x, y, cause,
                 round(seconds, 2)])


class LoggedGame(Game):
    def __init__(self, sounds, level_name="level1.txt", log=None):
        super().__init__(sounds, level_name)
        self.level_name, self.log = level_name, log
        self.logged_complete = False

    def death_cause(self):
        rect = self.player.rect
        if rect.top > self.level.rect.bottom:
            return "pit"
        if self.level.hazards_near(rect):
            return "spikes"
        return "slime"

    def lose_life(self):
        if self.log:
            x, y = self.player.rect.center
            self.log.write(self.level_name, "death", x, y,
                           self.death_cause(), self.time)
        super().lose_life()

    def update(self, dt, keys):
        super().update(dt, keys)
        if self.state == "complete" and not self.logged_complete:
            self.logged_complete = True
            if self.log:
                x, y = self.player.rect.center
                self.log.write(self.level_name, "complete", x, y,
                               "", self.time)
