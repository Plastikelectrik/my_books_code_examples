# NGINX for Dummies: Listing 17.4
# Confirming all redirect paths behave correctly

curl -I https://myblog.com
curl -I https://www.myblog.com    # should redirect to the canonical domain
curl -I http://myblog.com          # should redirect to HTTPS
