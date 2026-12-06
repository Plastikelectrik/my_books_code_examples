con.executemany(
    "INSERT INTO orders (customer_id, total, created) "
    "VALUES (?, ?, ?)",
    [(1, 113.25, "2026-03-01"), (1, 250.10, "2026-03-04"),
     (2, 48.00, "2026-03-02"), (3, 980.00, "2026-03-05")],
)
con.commit()

sql = """
SELECT c.name, COUNT(o.id) AS orders, SUM(o.total) AS revenue
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id
ORDER BY revenue DESC
"""
for row in con.execute(sql):
    print(f"{row['name']:<12}{row['orders']:>3}"
          f"{row['revenue']:>10.2f}")
