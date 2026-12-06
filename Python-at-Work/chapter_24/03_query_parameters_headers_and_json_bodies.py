import requests

BASE = "https://api.carrier.example/v1"

response = requests.get(
    f"{BASE}/shipments",
    params={"status": "open", "depot": "LDS"},
    headers={"Accept": "application/json"},
    timeout=10,
)
print(response.url)
