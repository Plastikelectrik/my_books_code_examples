from dataclasses import asdict, dataclass, field


@dataclass
class Snapshot:
    level: str
    player: list
    lives: int
    lanterns_left: list = field(default_factory=list)


snap = Snapshot("level1.txt", [412, 388], 2, [[960, 224]])
data = asdict(snap)
for key, value in data.items():
    print(key, value)
print(Snapshot(**data) == snap)
