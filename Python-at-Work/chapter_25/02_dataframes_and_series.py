import pandas as pd

df = pd.DataFrame({
    "region": ["North", "South", "North", "East"],
    "month": ["Jan", "Jan", "Feb", "Feb"],
    "sales": [1200, 950, 1340, 780],
})
print(df)
