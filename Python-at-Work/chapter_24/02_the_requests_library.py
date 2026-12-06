import requests

response = requests.get(
    "https://api.github.com/repos/python/cpython",
    timeout=10,
)
print(response.status_code)
data = response.json()
print(data["full_name"], data["language"])
