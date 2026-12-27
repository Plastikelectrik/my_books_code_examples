# NGINX for Dummies: Listing 15.9
# Accessing the Ingress Controller’s built-in metrics endpoint

kubectl port-forward -n ingress-nginx svc/ingress-nginx-controller-metrics 10254:10254
curl http://localhost:10254/metrics
