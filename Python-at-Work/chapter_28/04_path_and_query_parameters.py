from fastapi import FastAPI

app = FastAPI()

TICKETS = {
    1: {"id": 1, "order_ref": "A-1042", "status": "open"},
    2: {"id": 2, "order_ref": "A-1077", "status": "closed"},
}

@app.get("/tickets/{ticket_id}")
def get_ticket(ticket_id: int):
    return TICKETS[ticket_id]

@app.get("/tickets")
def list_tickets(status: str | None = None, limit: int = 20):
    items = [t for t in TICKETS.values()
             if status is None or t["status"] == status]
    return items[:limit]
