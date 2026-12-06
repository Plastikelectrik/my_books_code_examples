from itertools import chain

per_depot = [["P1", "P2"], ["P3"], ["P4", "P5"]]
combined = list(chain.from_iterable(per_depot))
print(combined)
