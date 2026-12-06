# Confirm your certificate’s configuration directly:
echo | openssl s_client -connect chat.yourdomain.com:443 -tls1_2 2>&1 | grep "Cipher"
