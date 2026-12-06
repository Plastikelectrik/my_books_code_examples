# test_tickets_api.py
from fastapi.testclient import TestClient

import tickets_api

def test_ticket_lifecycle(tmp_path, monkeypatch):
    monkeypatch.setattr(tickets_api, "DB_PATH",
                        str(tmp_path / "test.db"))
    client = TestClient(tickets_api.app)

    r = client.post("/tickets", json={
        "order_ref": "A-1042",
        "description": "Pallet dropped at gate 3",
        "units_damaged": 4})
    assert r.status_code == 201
    new_id = r.json()["id"]

    r = client.get(f"/tickets/{new_id}")
    assert r.json()["status"] == "open"
    assert client.get("/tickets/999").status_code == 404
