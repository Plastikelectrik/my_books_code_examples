from pathlib import Path

Path("orders.csv").write_text(
    "order_id,customer,city,total\n"
    "A-1001,Maria Lopez,Leeds,113.25\n"
    'A-1002,"Hughes, Tom",York,48.00\n'
    "A-1003,Ana Silva,Leeds,250.10\n",
    encoding="utf-8",
)
