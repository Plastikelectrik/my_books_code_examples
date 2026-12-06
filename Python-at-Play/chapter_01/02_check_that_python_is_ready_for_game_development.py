import sys

major, minor = sys.version_info[:2]
ok = (major, minor) >= (3, 10)
status = "ready" if ok else "please upgrade"
print(f"Python {major}.{minor}: {status}")
