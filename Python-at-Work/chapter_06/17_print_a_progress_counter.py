rows = range(1, 2501)
for i, row in enumerate(rows, start=1):
    # ... process the row here ...
    if i % 1000 == 0:
        print(f"{i} rows done")
print("Finished")
