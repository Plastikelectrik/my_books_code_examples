# NGINX for Dummies: Listing 14.3
# A Dockerfile for a custom NGINX image

FROM nginx:1.25-alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY conf.d/ /etc/nginx/conf.d/
COPY dist/ /usr/share/nginx/html/

EXPOSE 80
