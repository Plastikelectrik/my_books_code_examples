# NGINX for Dummies: Listing 14.4
# Building and running the custom image

docker build -t my-site-nginx:1.0 .
docker run -p 8080:80 -d my-site-nginx:1.0
