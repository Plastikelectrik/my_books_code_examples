# tickets_api.py
import sqlite3
from collections.abc import Iterator

from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field

DB_PATH = "tickets.db"
app = FastAPI(title="Brightline Damaged-Goods Tickets")

class TicketIn(BaseModel):
    order_ref: str = Field(pattern=r"^A-\d{4}$")
    description: str = Field(min_length=5, max_length=500)
    units_damaged: int = Field(ge=1, le=1000)

class Ticket(TicketIn):
    id: int
    status: str

def get_db() -> Iterator[sqlite3.Connection]:
    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row
    con.execute("""CREATE TABLE IF NOT EXISTS tickets (
        id INTEGER PRIMARY KEY, order_ref TEXT NOT NULL,
        description TEXT NOT NULL, units_damaged INTEGER,
        status TEXT NOT NULL DEFAULT 'open')""")
    try:
        yield con
    finally:
        con.close()

@app.post("/tickets", status_code=201)
def create(data: TicketIn,
           con: sqlite3.Connection = Depends(get_db)) -> Ticket:
    with con:
        cur = con.execute(
            "INSERT INTO tickets (order_ref, description, "
            "units_damaged) VALUES (?, ?, ?)",
            (data.order_ref, data.description,
             data.units_damaged))
    return Ticket(id=cur.lastrowid, status="open",
                  **data.model_dump())

@app.get("/tickets/{ticket_id}")
def read(ticket_id: int,
         con: sqlite3.Connection = Depends(get_db)) -> Ticket:
    row = con.execute("SELECT * FROM tickets WHERE id = ?",
                      (ticket_id,)).fetchone()
    if row is None:
        raise HTTPException(404, f"ticket {ticket_id} not found")
    return Ticket(**dict(row))
