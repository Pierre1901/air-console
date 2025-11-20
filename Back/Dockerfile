FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY .. ./

# Expose le port du back
EXPOSE 3000

# Lancer ton serveur
CMD ["node", "launchServer.js"]
