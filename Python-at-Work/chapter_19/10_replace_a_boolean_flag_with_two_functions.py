def _prepare(data):
    return sorted(data, key=lambda r: r["date"])

def export_csv(data, path):
    rows = _prepare(data)
    ...

def export_excel(data, path):
    rows = _prepare(data)
    ...
