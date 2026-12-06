# clean_contact.py
raw_line = ("  mARIA lopez ; Maria.Lopez@Example.COM ;"
            "(0113) 496-0751 ")

name, email, phone = raw_line.split(";")

name = " ".join(name.split()).title()
email = email.strip().lower()
phone = "".join(ch for ch in phone if ch.isdigit())

print(f"{'Name:':<8}{name}")
print(f"{'Email:':<8}{email}")
print(f"{'Phone:':<8}{phone}")
