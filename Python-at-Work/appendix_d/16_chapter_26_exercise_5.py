import sqlite3

con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY,
                     customer_id INTEGER, total REAL);
INSERT INTO customers (name) VALUES ('Ana'), ('Ben');
INSERT INTO orders (customer_id, total) VALUES (1, 50);
""")
sql = """SELECT c.name, COUNT(o.id) FROM customers c
         LEFT JOIN orders o ON o.customer_id = c.id
         GROUP BY c.id ORDER BY c.name"""
print(con.execute(sql).fetchall())
