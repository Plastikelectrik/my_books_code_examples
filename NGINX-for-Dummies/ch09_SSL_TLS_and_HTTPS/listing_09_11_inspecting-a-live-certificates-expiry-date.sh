# NGINX for Dummies: Listing 9.11
# Inspecting a live certificate’s expiry date, subject, and issuer directly

echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -dates -subject -issuer
