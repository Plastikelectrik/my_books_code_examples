# NGINX for Dummies: Listing 12.8
# A basic load test: 1,000 requests, 50 concurrent

sudo apt install apache2-utils -y
ab -n 1000 -c 50 http://example.com/
