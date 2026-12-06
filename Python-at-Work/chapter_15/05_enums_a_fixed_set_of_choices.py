from enum import Enum

class Status(Enum):
    NEW = "new"
    PROCESSING = "processing"
    SHIPPED = "shipped"
    DELIVERED = "delivered"

status = Status.SHIPPED
print(status)
print(status.value)
print(status == Status.SHIPPED)
print(Status("delivered"))
