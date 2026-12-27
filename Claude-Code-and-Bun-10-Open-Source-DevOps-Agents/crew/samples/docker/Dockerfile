FROM node:latest
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY . .
RUN npm install
RUN apt-get update && apt-get install -y curl
RUN npm run build
EXPOSE 8080
CMD ["node", "dist/server.js"]
