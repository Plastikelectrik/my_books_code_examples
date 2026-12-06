# test_full_system.py
import requests, time

BASE_URL = "http://127.0.0.1:8000"

def test_health():
    r = requests.get(f"{BASE_URL}/health")
    assert r.status_code == 200
    assert r.json()["status"] in ("ok", "degraded")

def test_voice_endpoint():
    with open("test.wav", "rb") as f:
        r = requests.post(f"{BASE_URL}/api/voice", files={"audio": f})
    assert r.status_code == 200
    assert "transcript" in r.json()
