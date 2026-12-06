con.execute("CREATE TABLE IF NOT EXISTS products "
            "(code TEXT PRIMARY KEY, price_cents INTEGER)")
sql = ("INSERT INTO products (code, price_cents) VALUES (?, ?) "
       "ON CONFLICT(code) DO UPDATE SET "
       "price_cents = excluded.price_cents")
con.executemany(sql, [("TAPE-48", 230), ("TAPE-48", 245)])
con.commit()
print([tuple(r) for r in con.execute("SELECT * FROM products")])
