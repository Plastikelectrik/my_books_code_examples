import csv

def export_metrics_csv(path="metrics_export.csv"):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute("SELECT * FROM job_metrics ORDER BY created_at").fetchall()
    columns = [d[0] for d in conn.execute("SELECT * FROM job_metrics LIMIT 0").description]
    conn.close()
    with open(path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(columns)
        writer.writerows(rows)
