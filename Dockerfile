# -----------------------------
# Étape 1 : Builder Angular
# -----------------------------
FROM node:20 AS build

# Crée le répertoire de travail
WORKDIR /app

# Copie les fichiers de dépendances pour installer vite les packages
COPY package.json package-lock.json ./

# Installe les dépendances
RUN npm install

# Copie le reste du code source Angular
COPY . .

# Build de l'application pour la production
RUN npm run build --prod

# -----------------------------
# Étape 2 : Servir via Nginx
# -----------------------------
FROM nginx:alpine

# Copie les fichiers buildés depuis le conteneur précédent
COPY --from=build /app/dist/georef-frontend/browser /usr/share/nginx/html

# Copie le script d'environnement pour la configuration dynamique
COPY env.sh /docker-entrypoint.d/env.sh
RUN chmod +x /docker-entrypoint.d/env.sh

# Expose le port 80
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
