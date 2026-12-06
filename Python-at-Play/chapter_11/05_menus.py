options = ["Play", "Settings", "Quit"]
selected = 0
# Down arrow:
selected = (selected + 1) % len(options)
# Up arrow:
selected = (selected - 1) % len(options)
