import csv

summary = [
    {"city": "Leeds", "orders": 2, "revenue": "363.35"},
    {"city": "York", "orders": 1, "revenue": "48.00"},
]

with open("city_summary.csv", "w", newline="",
          encoding="utf-8") as f:
    writer = csv.DictWriter(
        f, fieldnames=["city", "orders", "revenue"])
    writer.writeheader()
    writer.writerows(summary)

print(open("city_summary.csv", encoding="utf-8").read())
