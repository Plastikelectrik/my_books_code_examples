depots = ["Leeds", "York", "Hull"]
shifts = ["early", "late", "evening"]

# too clever: hard to read and to debug
pairs = [(d, s) for d in depots for s in shifts
         if d != "Hull" if s.startswith("e")]
