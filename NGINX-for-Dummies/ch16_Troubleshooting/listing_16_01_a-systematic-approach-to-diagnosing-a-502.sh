# NGINX for Dummies: Listing 16.1
# A systematic approach to diagnosing a 502

# Step-by-step 502 diagnosis
sudo tail -20 /var/log/nginx/error.log
sudo ss -tlnp | grep <port>
curl http://127.0.0.1:<port>   # bypass NGINX, hit the backend directly
