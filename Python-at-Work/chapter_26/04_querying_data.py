con.row_factory = sqlite3.Row
row = con.execute("SELECT * FROM customers WHERE id = ?",
                  (1,)).fetchone()
print(row["name"], row["email"])
print(dict(row))
