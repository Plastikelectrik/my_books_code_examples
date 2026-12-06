def import_batch(rows):
    print("Opening connection")
    try:
        total = sum(int(r) for r in rows)
    except ValueError as err:
        print("Batch rejected:", err)
    else:
        print("Batch imported, total", total)
    finally:
        print("Closing connection")

import_batch(["3", "5"])
print()
import_batch(["3", "five"])
