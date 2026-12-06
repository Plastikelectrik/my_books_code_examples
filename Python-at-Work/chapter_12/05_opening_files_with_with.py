from pathlib import Path

log = Path("deliveries.log")
with log.open("w", encoding="utf-8") as f:
    f.write("08:02 Truck 4 left Leeds\n")
    f.write("08:15 Truck 7 left York\n")

with log.open("a", encoding="utf-8") as f:   # append
    f.write("09:40 Truck 4 delayed\n")

with log.open(encoding="utf-8") as f:
    for line in f:
        print(line.rstrip())
