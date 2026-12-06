sudo nginx -t && sudo systemctl reload nginx && curl -I https://chat.yourdomain.com/health
# A clean 200 confirms the change didn’t break the live path;
# reload (not restart) means any in-flight requests weren’t dropped
