try:
    import openpyxl  # noqa: F401
    HAS_EXCEL = True
except ImportError:
    HAS_EXCEL = False

fmt = "xlsx" if HAS_EXCEL else "csv"
print(f"Saving report as {fmt}")
