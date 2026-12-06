import csv, json

def read_csv_summary(path):
    with open(path) as f:
        reader = csv.DictReader(f)
        rows = list(reader)
    if not rows:
        return "Empty CSV"
    return f"{len(rows)} rows, columns: {list(rows[0].keys())}. First row: {rows[0]}"

def read_json_summary(path):
    with open(path) as f:
        data = json.load(f)
    if isinstance(data, list):
        return f"JSON array of {len(data)} items. First item: {data[0] if data else None}"
    return f"JSON object with keys: {list(data.keys())}"
