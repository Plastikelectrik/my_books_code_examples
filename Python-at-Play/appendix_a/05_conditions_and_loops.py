for i, kind in enumerate(["rock", "crate", "rock"]):
    if kind == "crate":
        print(i, "collect")
    elif kind == "rock":
        print(i, "avoid")

countdown = 3
while countdown > 0:
    countdown -= 1
print("go!")
