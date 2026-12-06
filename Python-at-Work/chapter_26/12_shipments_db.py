# shipments_db.py
import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS shipments (
    id        INTEGER PRIMARY KEY,
    reference TEXT UNIQUE NOT NULL,
    city      TEXT NOT NULL,
    promised  TEXT NOT NULL,
    delivered TEXT
);
"""

def connect(path: str = "shipments.db") -> sqlite3.Connection:
    con = sqlite3.connect(path)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys = ON")
    con.executescript(SCHEMA)
    return con

def record(con, reference, city, promised, delivered=None):
    with con:
        con.execute(
            "INSERT INTO shipments "
            "(reference, city, promised, delivered) "
            "VALUES (?, ?, ?, ?)",
            (reference, city, promised, delivered))

def late_by_city(con, year: str):
    return con.execute("""
        SELECT city, COUNT(*) AS late
        FROM shipments
        WHERE delivered > promised
          AND substr(promised, 1, 4) = ?
        GROUP BY city
        HAVING COUNT(*) >= 2
        ORDER BY late DESC
    """, (year,)).fetchall()

if __name__ == "__main__":
    con = connect(":memory:")       # demo: in-memory database
    data = [("SH-1", "Leeds", "2026-03-02", "2026-03-04"),
            ("SH-2", "Leeds", "2026-03-03", "2026-03-05"),
            ("SH-3", "York", "2026-03-03", "2026-03-03"),
            ("SH-4", "Leeds", "2026-03-09", "2026-03-08"),
            ("SH-5", "York", "2026-03-10", "2026-03-12")]
    for row in data:
        record(con, *row)
    for r in late_by_city(con, "2026"):
        print(r["city"], r["late"])
