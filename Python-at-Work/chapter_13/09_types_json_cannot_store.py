import json
from datetime import date
from decimal import Decimal

record = {"day": date(2026, 3, 2), "total": Decimal("113.25")}
print(json.dumps(record, default=str))
