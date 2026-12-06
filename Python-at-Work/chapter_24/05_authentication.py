import os
import requests

token = os.environ["CARRIER_API_TOKEN"]
headers = {"Authorization": f"Bearer {token}"}
response = requests.get(f"{BASE}/shipments/SH-0042",
                        headers=headers, timeout=10)
