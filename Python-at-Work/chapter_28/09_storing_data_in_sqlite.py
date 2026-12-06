import sqlite3
from collections.abc import Iterator

from fastapi import Depends

DB_PATH = "tickets.db"

def get_db() -> Iterator[sqlite3.Connection]:
    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row
    try:
        yield con
    finally:
        con.close()

@app.get("/stats")
def stats(con: sqlite3.Connection = Depends(get_db)):
    row = con.execute("SELECT COUNT(*) AS n FROM tickets "
                      "WHERE status = 'open'").fetchone()
    return {"open_tickets": row["n"]}
