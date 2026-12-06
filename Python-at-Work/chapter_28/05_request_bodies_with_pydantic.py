from enum import Enum
from pydantic import BaseModel, Field

class Severity(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"

class TicketIn(BaseModel):
    order_ref: str = Field(pattern=r"^A-\d{4}$")
    description: str = Field(min_length=5, max_length=500)
    severity: Severity = Severity.medium
    units_damaged: int = Field(ge=1, le=1000)

class Ticket(TicketIn):
    id: int
    status: str = "open"
