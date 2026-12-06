# test_full_system.py
import requests, time

BASE_URL = "http://127.0.0.1:8100"

def test_health():
    r = requests.get(f"{BASE_URL}/health")
    assert r.status_code == 200
    assert r.json()["status"] in ("ok", "degraded")

def test_simple_goal():
    r = requests.post(f"{BASE_URL}/goals", json={"goal": "What is 12 * 12?"})
    job_id = r.json()["job_id"]
    for _ in range(20):
        status = requests.get(f"{BASE_URL}/goals/{job_id}").json()
        if status["status"] in ("completed", "failed"):
            break
        time.sleep(2)
    assert status["status"] == "completed"
    assert "144" in status["result"]

def test_memory_persists():
    requests.post(f"{BASE_URL}/goals", json={"goal": "Remember that my favorite color is teal."})
    time.sleep(10)
    r = requests.post(f"{BASE_URL}/goals", json={"goal": "What is my favorite color?"})
    job_id = r.json()["job_id"]
    time.sleep(10)
    result = requests.get(f"{BASE_URL}/goals/{job_id}").json()
    assert "teal" in result["result"].lower()
