from importlib.metadata import version, PackageNotFoundError

for name in ["pip", "requests", "openpyxl"]:
    try:
        print(f"{name:<10}{version(name)}")
    except PackageNotFoundError:
        print(f"{name:<10}not installed")
