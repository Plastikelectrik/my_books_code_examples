con.execute("CREATE INDEX IF NOT EXISTS idx_orders_customer "
            "ON orders(customer_id)")
plan = con.execute("EXPLAIN QUERY PLAN SELECT * FROM orders "
                   "WHERE customer_id = ?", (1,)).fetchall()
print(any("idx_orders_customer" in str(tuple(r)) for r in plan))
