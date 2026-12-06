shipments = ["SH-01", "SH-02", "SH-03"]
wanted = "SH-09"

for shipment in shipments:
    if shipment == wanted:
        print("Found it")
        break
else:
    print(f"{wanted} not found")
