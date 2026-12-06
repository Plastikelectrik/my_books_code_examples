from dataclasses import dataclass

@dataclass(frozen=True)
class ReportOptions:
    title: str
    currency: str = "USD"
    include_vat: bool = True
    decimals: int = 2

def build_report(rows, options: ReportOptions) -> str:
    return f"{options.title} ({options.currency})"

print(build_report([], ReportOptions("Weekly sales")))
