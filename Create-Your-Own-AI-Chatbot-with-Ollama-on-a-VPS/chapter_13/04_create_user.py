# create_user.py — run once, manually, to create your own account
import db, auth, getpass
db.init_db()
username = input("Username: ")
password = getpass.getpass("Password: ")
with db.get_conn() as conn:
    conn.execute(
        "INSERT INTO users (username, password_hash) VALUES (?, ?)",
        (username, auth.hash_password(password)),
    )
print("User created.")
