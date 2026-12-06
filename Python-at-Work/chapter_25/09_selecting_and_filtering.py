big_web = orders[(orders["amount"] > 1000)
                 & (orders["channel"] == "web")]
print(big_web[["order_id", "customer", "amount"]])
