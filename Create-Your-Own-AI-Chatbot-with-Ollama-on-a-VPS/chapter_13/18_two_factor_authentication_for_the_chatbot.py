import pyotp
secret = pyotp.random_base32()  # generate once, store per user, show as a QR code to scan
totp = pyotp.TOTP(secret)
totp.verify(user_submitted_code)  # returns True/False
