# Book: Port Anything to Rust — Example 136
import json
import os
import random

seed = int(os.environ["RUST_ANYTHING_SEED"])
count = int(os.environ["RUST_ANYTHING_CASES"])
rng = random.Random(seed)
seps = ["", "-", " ", "--"]

for _ in range(count):
    digits = [str(rng.randint(0, 9)) for _ in range(12)]
    body = "978" + "".join(digits[3:])
    sep = rng.choice(seps)
    raw = sep.join(body[i:i + 3] for i in range(0, 12, 3))
    raw += sep + rng.choice("0123456789Xx")
    print(json.dumps({"fn": "split_isbn", "args": [raw]}))
