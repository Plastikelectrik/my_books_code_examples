import secrets

token = secrets.token_urlsafe(16)
print(len(token) > 0)
