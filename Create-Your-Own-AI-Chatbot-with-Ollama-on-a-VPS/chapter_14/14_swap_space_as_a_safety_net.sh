swapon --show
vmstat 1 5
# The "si"/"so" columns show swap-in/swap-out activity; sustained
# non-zero values here mean genuine memory pressure, not just
# occasional safety-net usage
