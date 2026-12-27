# NGINX for Dummies: Listing 14.2
# Mounting a custom configuration and static content

docker run --name my-nginx -p 8080:80 \
  -v $(pwd)/nginx.conf:/etc/nginx/nginx.conf:ro \
  -v $(pwd)/html:/usr/share/nginx/html:ro \
  -d nginx
