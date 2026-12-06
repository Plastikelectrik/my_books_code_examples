late_counts = [3, 0, 7, 2, 0, 5]

total_late = 0
depots_with_delays = 0
for count in late_counts:
    total_late += count
    if count > 0:
        depots_with_delays += 1

print(f"Late deliveries: {total_late}")
print(f"Depots affected: {depots_with_delays}")
