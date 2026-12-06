curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
docker run hello-world
docker ps
docker logs open-webui --tail 30
ssh -L 8080:localhost:8080 chatops@YOUR_SERVER_IP
