email = "maria@example.com"
age = 34

if not email:
    print("Error: email is required")
elif "@" not in email:
    print("Error: email looks invalid")
elif age < 18:
    print("Error: account holder must be an adult")
else:
    print("Account created")
