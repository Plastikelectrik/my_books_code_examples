from collections import Counter

log = [
    ("2026-03-02", "testing", "pytest fixtures for invoices"),
    ("2026-03-05", "data", "pivot tables in pandas"),
    ("2026-03-09", "testing", "monkeypatch for API calls"),
]
print(Counter(topic for _, topic, _ in log).most_common())
