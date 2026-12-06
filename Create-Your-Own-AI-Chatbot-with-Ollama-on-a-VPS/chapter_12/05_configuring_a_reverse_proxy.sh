sudo ln -s /etc/nginx/sites-available/chatbot /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
# Should print "syntax is ok" and "test is successful"
sudo systemctl reload nginx
