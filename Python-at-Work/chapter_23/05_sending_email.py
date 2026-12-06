import os
import smtplib

def send(msg):
    host = os.environ["SMTP_HOST"]
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ["SMTP_USER"]
    password = os.environ["SMTP_PASSWORD"]
    with smtplib.SMTP(host, port, timeout=30) as smtp:
        smtp.starttls()           # encrypt the connection
        smtp.login(user, password)
        smtp.send_message(msg)
