region = "Leeds"

# clumsy
if region == "Leeds" or region == "York" or region == "Hull":
    print("Northern depot")

# clear
if region in ("Leeds", "York", "Hull"):
    print("Northern depot")
