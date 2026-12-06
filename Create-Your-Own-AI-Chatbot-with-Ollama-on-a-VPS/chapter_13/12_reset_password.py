# reset_password.py — run manually on the server when needed
import db, auth, getpass

username = input("Username to reset: ")
new_password = getpass.getpass("New password: ")

with db.get_conn() as conn:
    conn.execute(
        "UPDATE users SET password_hash = ? WHERE username = ?",
        (auth.hash_password(new_password), username),
    )
print("Password updated.")
