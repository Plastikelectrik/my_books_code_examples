from itertools import chain, islice, groupby, count

print(list(chain([1, 2], [3], [4, 5])))
print(list(islice(count(1001), 3)))

rows = [("Leeds", 3), ("Leeds", 5), ("York", 1)]
for city, group in groupby(rows, key=lambda r: r[0]):
    print(city, sum(n for _, n in group))
