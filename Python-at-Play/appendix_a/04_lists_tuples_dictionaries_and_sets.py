lives = [3, 2, 1]
lives.append(0)
spawn = (64, 448)                    # a tuple: fixed pair
settings = {"volume": 0.6, "shake": True}
settings["volume"] = 0.8
seen = {"patrol", "chase"}           # a set: unique items
print(lives[-1], spawn[0], settings["volume"], "chase" in seen)
