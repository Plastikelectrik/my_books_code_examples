rows = con.execute(
    "SELECT id, name, city FROM customers "
    "WHERE city = ? ORDER BY name",
    ("Leeds",),
).fetchall()
for row in rows:
    print(row)
