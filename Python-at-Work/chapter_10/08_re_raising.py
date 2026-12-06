try:
    int("oops")
except ValueError:
    print("Logging the problem, then passing it on")
    raise
