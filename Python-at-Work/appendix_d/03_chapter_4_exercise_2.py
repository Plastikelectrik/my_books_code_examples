seconds = 7384
hours, rest = divmod(seconds, 3600)
minutes, secs = divmod(rest, 60)
print(f"{hours} h {minutes} min {secs} s")
