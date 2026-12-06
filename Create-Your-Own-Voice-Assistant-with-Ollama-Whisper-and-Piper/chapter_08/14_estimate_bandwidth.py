# estimate_bandwidth.py
def estimate_monthly_bandwidth(avg_turns_per_day, avg_audio_seconds=4, opus_kbps=32):
    bytes_per_turn_up = (avg_audio_seconds * opus_kbps * 1000) / 8
    bytes_per_turn_down = bytes_per_turn_up * 1.5  # reply audio often slightly longer
    daily_bytes = avg_turns_per_day * (bytes_per_turn_up + bytes_per_turn_down)
    monthly_mb = (daily_bytes * 30) / (1024 * 1024)
    return round(monthly_mb, 1)

print(f"{estimate_monthly_bandwidth(20)} MB/month for 20 turns/day")
print(f"{estimate_monthly_bandwidth(100)} MB/month for 100 turns/day")
