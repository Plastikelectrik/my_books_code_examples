def average_order(total, count):
    if count == 0:
        return 0.0
    return total / count

print(average_order(1500, 12))
print(average_order(0, 0))
