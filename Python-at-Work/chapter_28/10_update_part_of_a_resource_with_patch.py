from pydantic import BaseModel

class TicketUpdate(BaseModel):
    status: str | None = None
    severity: Severity | None = None

@app.patch("/tickets/{ticket_id}")
def update_ticket(ticket_id: int, changes: TicketUpdate) -> Ticket:
    ticket = TICKETS.get(ticket_id)
    if ticket is None:
        raise HTTPException(404, "ticket not found")
    updated = ticket.model_copy(
        update=changes.model_dump(exclude_unset=True))
    TICKETS[ticket_id] = updated
    return updated
