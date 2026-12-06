con.execute("CREATE TABLE IF NOT EXISTS stock "
            "(depot TEXT PRIMARY KEY, units INTEGER "
            "CHECK (units >= 0))")
con.executemany("INSERT OR REPLACE INTO stock VALUES (?, ?)",
                [("Leeds", 100), ("York", 20)])
con.commit()

def transfer(con, src, dst, units):
    with con:   # one transaction
        con.execute("UPDATE stock SET units = units + ? "
                    "WHERE depot = ?", (units, dst))
        con.execute("UPDATE stock SET units = units - ? "
                    "WHERE depot = ?", (units, src))

try:
    transfer(con, "York", "Leeds", 50)   # York has only 20
except sqlite3.IntegrityError as err:
    print("Transfer refused:", err)
print([tuple(r) for r in con.execute("SELECT * FROM stock")])
