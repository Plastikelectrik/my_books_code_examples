new_pickup = {
    "reference": "SH-0042",
    "address": {"line1": "12 Dock Road", "city": "Leeds"},
    "pallets": 8,
}
response = requests.post(f"{BASE}/pickups", json=new_pickup,
                         timeout=10)
if response.status_code == 201:
    print("Created pickup", response.json()["id"])
