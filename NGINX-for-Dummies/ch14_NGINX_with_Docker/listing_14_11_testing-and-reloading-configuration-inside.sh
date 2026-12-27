# NGINX for Dummies: Listing 14.11
# Testing and reloading configuration inside a running container

docker exec my-nginx nginx -t
docker exec my-nginx nginx -s reload
