queue = ["P-104", "P-221"]
queue.append("P-310")           # new parcel at the end
queue.insert(0, "P-999")        # urgent parcel to the front
queue.extend(["P-400", "P-401"])  # a batch arrives
print(queue)
