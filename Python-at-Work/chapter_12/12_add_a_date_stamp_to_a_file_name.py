from datetime import date
from pathlib import Path

src = Path("stock.csv")
stamped = src.with_name(f"{src.stem}_{date.today()}{src.suffix}")
print(stamped.name.startswith("stock_"))
