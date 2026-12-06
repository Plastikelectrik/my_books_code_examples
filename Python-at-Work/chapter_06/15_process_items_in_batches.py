records = list(range(1, 1051))
BATCH_SIZE = 100

for start in range(0, len(records), BATCH_SIZE):
    batch = records[start:start + BATCH_SIZE]
    print(f"Uploading {len(batch)} records from {start}")
