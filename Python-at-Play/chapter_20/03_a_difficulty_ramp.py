def ramp(easy, hard, elapsed, ramp_time):
    t = min(elapsed / ramp_time, 1.0)
    return easy + (hard - easy) * t


for seconds in (0, 30, 60, 90, 120):
    print(seconds, round(ramp(1.2, 0.4, seconds, 90), 2))
