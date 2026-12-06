# watcher.py - notice when a file changes
from pathlib import Path


class FileWatcher:
    def __init__(self, path, interval=0.5):
        self.path, self.interval = Path(path), interval
        self.timer = 0.0
        self.stamp = self.read_stamp()

    def read_stamp(self):
        try:
            return self.path.stat().st_mtime_ns
        except FileNotFoundError:
            return None

    def changed(self, dt):
        self.timer -= dt
        if self.timer > 0:
            return False
        self.timer = self.interval
        stamp = self.read_stamp()
        if stamp != self.stamp:
            self.stamp = stamp
            return True
        return False
