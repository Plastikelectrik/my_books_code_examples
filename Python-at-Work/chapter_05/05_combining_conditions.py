order_total = 300
is_priority = True
country = "UK"

if is_priority or order_total >= 500:
    print("Eligible for a discount")

if country == "UK" and order_total >= 50:
    print("Free UK shipping")

if not is_priority:
    print("Standard handling")
