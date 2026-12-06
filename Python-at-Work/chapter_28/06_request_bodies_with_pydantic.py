from fastapi import FastAPI

app = FastAPI()
TICKETS: dict[int, Ticket] = {}

@app.post("/tickets", status_code=201)
def create_ticket(data: TicketIn) -> Ticket:
    ticket = Ticket(id=len(TICKETS) + 1, **data.model_dump())
    TICKETS[ticket.id] = ticket
    return ticket
