rows = ["12", "7", "twelve", "3", "-"]
good, errors = [], []
for line_no, text in enumerate(rows, start=1):
    try:
        good.append(int(text))
    except ValueError:
        errors.append((line_no, text))

print("Imported:", good)
print("Errors:", errors)
