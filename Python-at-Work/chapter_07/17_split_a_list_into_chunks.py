labels = [f"L{n}" for n in range(1, 11)]
sheets = [labels[i:i + 4] for i in range(0, len(labels), 4)]
for sheet in sheets:
    print(sheet)
