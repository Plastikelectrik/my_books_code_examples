cur = con.execute(
    "INSERT INTO customers (name, email, city) VALUES (?, ?, ?)",
    ("Maria Lopez", "maria@example.com", "Leeds"),
)
maria_id = cur.lastrowid

con.executemany(
    "INSERT INTO customers (name, email, city) VALUES (?, ?, ?)",
    [("Tom Hughes", "tom@example.com", "York"),
     ("Ana Silva", "ana@example.com", "Leeds")],
)
con.commit()
print(maria_id)
