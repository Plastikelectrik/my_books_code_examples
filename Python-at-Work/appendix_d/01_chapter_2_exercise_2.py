pallets = 340
van_capacity = 26
full_vans = pallets // van_capacity
leftover = pallets % van_capacity
print(full_vans, "full vans,", leftover, "pallets left")
