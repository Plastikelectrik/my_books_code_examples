def approach(current, target, step):
    if current < target:
        return min(current + step, target)
    return max(current - step, target)


vx = 0.0
for _ in range(4):
    vx = approach(vx, 220, 2400 / 60)
print(round(vx))
