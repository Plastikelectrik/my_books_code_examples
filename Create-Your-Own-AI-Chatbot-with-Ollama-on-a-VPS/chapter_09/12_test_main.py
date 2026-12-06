# test_main.py
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_chat_rejects_empty_message():
    response = client.post("/chat", json={"message": ""})
    assert response.status_code == 400

def test_chat_returns_reply_field():
    response = client.post("/chat", json={"message": "Say OK and nothing else."})
    assert response.status_code == 200
    assert 'reply' in response.json()
