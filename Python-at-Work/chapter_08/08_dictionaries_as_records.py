order = {
    "id": "A-1042",
    "customer": "Maria Lopez",
    "city": "Leeds",
    "items": ["wrap", "labels"],
    "total": 113.25,
    "paid": True,
}

print(order["customer"], "-", order["city"])
print(len(order["items"]), "items")
