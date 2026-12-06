from enum import Enum

class Status(Enum):
    SHIPPED = "shipped"
    DELAYED = "delayed"

    @property
    def message(self) -> str:
        return {
            Status.SHIPPED: "Your order is on its way.",
            Status.DELAYED: "Sorry, your order is delayed.",
        }[self]

print(Status("delayed").message)
