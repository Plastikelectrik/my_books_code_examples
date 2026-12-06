# manage_users.py
import sys, db, auth, getpass

def create():
    username = input("Username: ")
    password = getpass.getpass("Password: ")
    with db.get_conn() as conn:
        conn.execute(
            "INSERT INTO users (username, password_hash) VALUES (?, ?)",
            (username, auth.hash_password(password)),
        )
    print(f"Created user: {username}")

def reset():
    username = input("Username to reset: ")
    password = getpass.getpass("New password: ")
    with db.get_conn() as conn:
        conn.execute(
            "UPDATE users SET password_hash = ? WHERE username = ?",
            (auth.hash_password(password), username),
        )
    print(f"Password updated for: {username}")

def list_users():
    with db.get_conn() as conn:
        for row in conn.execute("SELECT username FROM users"):
            print(row["username"])

commands = {"create": create, "reset": reset, "list": list_users}
commands[sys.argv[1]]()
