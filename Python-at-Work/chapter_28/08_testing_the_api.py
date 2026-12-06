from fastapi.testclient import TestClient

client = TestClient(app)

def test_create_and_get_ticket():
    r = client.post("/tickets", json={
        "order_ref": "A-1042",
        "description": "Two boxes crushed",
        "units_damaged": 2,
    })
    assert r.status_code == 201
    ticket_id = r.json()["id"]
    assert client.get(f"/tickets/{ticket_id}").status_code == 200

def test_rejects_bad_order_ref():
    r = client.post("/tickets", json={
        "order_ref": "1042", "description": "Crushed box",
        "units_damaged": 1})
    assert r.status_code == 422
