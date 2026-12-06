from email.message import EmailMessage
from pathlib import Path

def build_message(sender, recipients, subject, body,
                  attachments=()):
    msg = EmailMessage()
    msg["From"] = sender
    msg["To"] = ", ".join(recipients)
    msg["Subject"] = subject
    msg.set_content(body)
    for path in attachments:
        path = Path(path)
        msg.add_attachment(path.read_bytes(),
                           maintype="application",
                           subtype="octet-stream",
                           filename=path.name)
    return msg

msg = build_message("reports@brightline.example",
                    ["maya@brightline.example"],
                    "Weekly summary 2026-W10",
                    "Please find this week's files attached.",
                    ["2026-W10_orders.zip"])
print(msg["Subject"], "|", len(list(msg.iter_attachments())))
