from fastapi import HTTPException

@app.get("/tickets/{ticket_id}")
def get_ticket(ticket_id: int) -> Ticket:
    ticket = TICKETS.get(ticket_id)
    if ticket is None:
        raise HTTPException(status_code=404,
                            detail=f"ticket {ticket_id} not found")
    return ticket
