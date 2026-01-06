# 1. Image de base Node.js
FROM node:20

# 2. Créer le dossier de travail dans le conteneur
WORKDIR /app

# 3. Copier package.json et package-lock.json
COPY package*.json ./

# 4. Installer les dépendances
RUN npm install

# 5. Copier tout le code source
COPY . .

# 6. Exposer le port du microservice
EXPOSE 5000

# 7. Commande pour démarrer le service
CMD ["npm", "start"]
