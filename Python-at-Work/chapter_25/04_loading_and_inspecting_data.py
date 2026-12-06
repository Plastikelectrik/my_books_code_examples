from pathlib import Path

Path("q1_orders.csv").write_text(
    "order_id,date,customer,region,channel,amount\n"
    "1001,2026-01-04,Acme Ltd,North,web,1200.00\n"
    "1002,2026-01-09,Bolt & Co,South,phone,450.50\n"
    "1003,2026-01-15,Acme Ltd,North,web,980.00\n"
    "1004,2026-02-02,Crane plc,East,web,\n"
    "1005,2026-02-11,Delta Inc,South,web,2310.00\n"
    "1006,2026-02-20,Bolt & Co,South,phone,610.00\n"
    "1007,2026-03-03,acme ltd ,North,phone,1500.00\n"
    "1008,2026-03-18,Crane plc,East,web,720.00\n",
    encoding="utf-8")
