def format_time(seconds):
    minutes, seconds = divmod(int(seconds), 60)
    return f"{minutes:02d}:{seconds:02d}"


print(format_time(5), format_time(75.9), format_time(600))
