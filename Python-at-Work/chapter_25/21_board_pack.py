# board_pack.py
import pandas as pd

def load(path: str) -> pd.DataFrame:
    df = pd.read_csv(path, parse_dates=["date"])
    df["customer"] = df["customer"].str.strip().str.title()
    df = df.dropna(subset=["amount"])
    df["month"] = df["date"].dt.to_period("M").astype(str)
    return df

def build(df: pd.DataFrame) -> dict[str, pd.DataFrame]:
    return {
        "Region x month": df.pivot_table(
            index="region", columns="month", values="amount",
            aggfunc="sum", fill_value=0, margins=True,
            margins_name="Total"),
        "Top customers": (df.groupby("customer")["amount"]
                          .sum().nlargest(10).to_frame()),
        "By channel": df.groupby("channel").agg(
            orders=("order_id", "count"),
            avg_order=("amount", "mean")).round(2),
        "Check": df[df["amount"] > 2 * df["amount"].median()],
    }

if __name__ == "__main__":
    tables = build(load("q1_orders.csv"))
    with pd.ExcelWriter("board_pack_q1.xlsx") as xl:
        for name, table in tables.items():
            table.to_excel(xl, sheet_name=name)
    print(tables["Top customers"])
