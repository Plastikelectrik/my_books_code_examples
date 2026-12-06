from dataclasses import dataclass

@dataclass
class DepotWeek:
    depot: str
    orders: int
    revenue: float
    late: int

def text_report(rows: list[DepotWeek], week: str) -> str:
    lines = [f"Weekly summary {week}", ""]
    lines.append(f"{'Depot':<8}{'Orders':>7}{'Revenue':>12}"
                 f"{'Late':>6}")
    for r in rows:
        lines.append(f"{r.depot:<8}{r.orders:>7}"
                     f"{r.revenue:>12,.2f}{r.late:>6}")
    total = sum(r.revenue for r in rows)
    lines.append(f"{'Total':<15}{total:>12,.2f}")
    return "\n".join(lines)

rows = [DepotWeek("Leeds", 412, 48210.5, 9),
        DepotWeek("York", 288, 31877.0, 21)]
print(text_report(rows, "2026-W10"))
