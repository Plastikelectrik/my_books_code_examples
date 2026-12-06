try:
    int("12 pallets")
except ValueError as err:
    print("Could not convert:", err)
