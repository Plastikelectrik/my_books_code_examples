import random

random.seed(4)
for attempt in range(1, 4):
    success = random.random() > 0.5
    result = "ok" if success else "failed"
    print(f"Attempt {attempt}: {result}")
    if success:
        break
else:
    print("Giving up after 3 attempts")
