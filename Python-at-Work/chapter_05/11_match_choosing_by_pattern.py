status = "delayed"

match status:
    case "new" | "processing":
        message = "We are preparing your order."
    case "shipped":
        message = "Your order is on the way."
    case "delayed":
        message = "Sorry, your order is delayed."
    case _:
        message = "Please contact support."

print(message)
