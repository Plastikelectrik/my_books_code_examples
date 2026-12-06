import json

data = {"volume": 0.6, "shake": True, "best_time": None,
        "spawn": (64, 448)}
text = json.dumps(data)
print(text)
back = json.loads(text)
print(back["spawn"], back["shake"])
