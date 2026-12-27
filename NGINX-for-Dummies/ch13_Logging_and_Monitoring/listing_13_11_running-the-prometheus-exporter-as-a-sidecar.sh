# NGINX for Dummies: Listing 13.11
# Running the Prometheus exporter as a sidecar container

docker run -d --name nginx-exporter -p 9113:9113 \
  nginx/nginx-prometheus-exporter:latest \
  --nginx.scrape-uri=http://host.docker.internal:8080/nginx_status
