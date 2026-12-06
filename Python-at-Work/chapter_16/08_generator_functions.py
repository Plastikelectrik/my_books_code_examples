def read_batches(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch          # the last, partial batch

for b in read_batches(range(1, 8), 3):
    print(b)
