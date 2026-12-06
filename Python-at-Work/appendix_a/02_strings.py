s = "  Maria Lopez "
s.strip()            # 'Maria Lopez'
s.lower(), s.upper(), s.title()
s.replace("a", "o")
s.split()            # ['Maria', 'Lopez']
"-".join(["a", "b"]) # 'a-b'
s.startswith("  M")  # True
"Lopez" in s         # True
s[0], s[-1], s[2:7]  # indexing and slicing
f"{price:,.2f}"      # '19.99' with separators
f"{0.153:.1%}"       # '15.3%'
f"{name:<12}|{count:>5}"   # alignment
