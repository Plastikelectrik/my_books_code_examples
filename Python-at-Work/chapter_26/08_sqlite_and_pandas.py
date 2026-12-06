import pandas as pd

df = pd.read_sql_query(
    "SELECT c.city, o.total FROM orders o "
    "JOIN customers c ON c.id = o.customer_id", con)
print(df.groupby("city")["total"].sum())
