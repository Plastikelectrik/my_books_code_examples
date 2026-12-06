title = "Q3 Sales Report: North & East!"
slug = "".join(c if c.isalnum() else "-"
               for c in title.lower())
slug = "-".join(part for part in slug.split("-") if part)
print(slug)
