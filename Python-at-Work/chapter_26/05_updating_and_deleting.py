con.execute("UPDATE customers SET city = ? WHERE id = ?",
            ("Harrogate", 3))
cur = con.execute("DELETE FROM customers WHERE email = ?",
                  ("nobody@example.com",))
print(cur.rowcount, "rows deleted")
con.commit()
