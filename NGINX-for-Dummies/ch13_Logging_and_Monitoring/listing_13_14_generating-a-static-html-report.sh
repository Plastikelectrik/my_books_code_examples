# NGINX for Dummies: Listing 13.14
# Generating a static HTML report

goaccess /var/log/nginx/access.log --log-format=COMBINED \
  -o /var/www/reports/traffic-report.html
