from email.message import EmailMessage
from html import escape

msg = EmailMessage()
msg.set_content("Leeds: 412 orders")
msg.add_alternative(
    f"<p><b>Leeds</b>: {escape('412')} orders</p>",
    subtype="html")
print(msg.get_content_type())
