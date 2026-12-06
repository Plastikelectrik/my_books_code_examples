# dispatch_queue.py
parcels = [
    ("P-104", "LS2 7AB", False),
    ("P-221", "YO1 9QL", True),
    ("P-087", "LS1 4DY", False),
    ("P-310", "HU1 2AA", False),
    ("P-415", "LS6 3QG", True),
]

cancelled = ["P-310"]
parcels = [p for p in parcels if p[0] not in cancelled]

# urgent first (True sorts after False, so negate it),
# then by postcode
parcels.sort(key=lambda p: (not p[2], p[1]))

print(f"{'#':>2}  {'Parcel':<7}{'Postcode':<9}Urgent")
for position, (parcel_id, postcode, urgent) in enumerate(
        parcels, start=1):
    mark = "YES" if urgent else ""
    print(f"{position:>2}  {parcel_id:<7}{postcode:<9}{mark}")
