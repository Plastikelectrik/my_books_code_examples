def make_label(name, city, urgent=False, copies=1):
    tag = " [URGENT]" if urgent else ""
    for _ in range(copies):
        print(f"{name}, {city}{tag}")

make_label("Maria Lopez", "Leeds", urgent=True, copies=2)
