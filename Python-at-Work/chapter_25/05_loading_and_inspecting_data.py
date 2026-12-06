import pandas as pd

orders = pd.read_csv("q1_orders.csv", parse_dates=["date"])
print(orders.shape)
print(orders.dtypes)
