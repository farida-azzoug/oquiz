# Utilise une image officielle Node.js
FROM node:18-alpine

# Crée le dossier de l’application
WORKDIR /app

# Copie les fichiers package.json et package-lock.json
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie tout le reste du projet
COPY . .

# Expose le port utilisé par l’application
EXPOSE 3000

# Démarre l’application
CMD ["node", "index.js"]