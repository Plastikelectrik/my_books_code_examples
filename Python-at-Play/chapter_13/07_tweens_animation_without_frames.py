import math

for t in (0.0, 0.25, 0.5, 0.75):
    pulse = 1 + 0.1 * math.sin(t * math.tau)
    print(t, round(pulse, 2))
