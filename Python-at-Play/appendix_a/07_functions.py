def clamp(value, low, high):
    """Keep value between low and high."""
    return max(low, min(value, high))


def spawn(kind="rock", *, speed=100):
    return f"{kind} at {speed}"


print(clamp(1200, 0, 960), spawn(), spawn("crate", speed=80))
