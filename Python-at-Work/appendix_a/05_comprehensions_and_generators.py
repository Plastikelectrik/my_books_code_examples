[x * 2 for x in nums if x > 0]        # list
{k: v for k, v in pairs}               # dict
{x.lower() for x in names}             # set
sum(x * x for x in nums)               # generator expression

def batches(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch
