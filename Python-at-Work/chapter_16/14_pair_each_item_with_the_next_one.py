from itertools import pairwise

readings = [410, 395, 402, 360]
changes = [b - a for a, b in pairwise(readings)]
print(changes)
