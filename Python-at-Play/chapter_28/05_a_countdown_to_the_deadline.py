from datetime import datetime, timedelta


def time_left(deadline, now):
    left = deadline - now
    hours, rest = divmod(int(left.total_seconds()), 3600)
    return f"{hours}h {rest // 60:02d}m left"


start = datetime(2026, 12, 4, 21, 0)
deadline = start + timedelta(hours=48)
print(time_left(deadline, datetime(2026, 12, 6, 15, 30)))
