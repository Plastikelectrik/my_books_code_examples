from dataclasses import dataclass

@dataclass
class Film:
    title: str
    year: int
    minutes: int
    is_seen: bool = False

    def duration(self):
        return f"{self.minutes // 60}h {self.minutes % 60}m"

f = Film("Vertigo", 1958, 128)
print(f.duration(), f.is_seen)

other = f
other.is_seen = True
print(f.is_seen)
