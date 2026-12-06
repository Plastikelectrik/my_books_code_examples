queue = ["P-999", "P-104", "P-221", "P-310"]
next_parcel = queue.pop(0)       # take from the front
queue.remove("P-221")            # cancelled
print(next_parcel)
print(queue)
