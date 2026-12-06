from dataclasses import dataclass, field

@dataclass
class Route:
    driver: str
    stops: list[str] = field(default_factory=list)

r = Route("Sam")
r.stops.append("LS1 4DY")
print(r)
print(Route("Kai"))
