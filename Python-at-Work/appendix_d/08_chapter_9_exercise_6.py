def stats(numbers):
    if not numbers:
        return None
    return min(numbers), max(numbers), \
        sum(numbers) / len(numbers)

print(stats([4, 8, 6]))
print(stats([]))
