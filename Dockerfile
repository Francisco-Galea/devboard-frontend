# Etapa 1 — build
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json .
RUN npm ci

COPY . .
RUN npm run build -- --configuration=docker

# Etapa 2 — runtime con nginx
FROM nginx:alpine AS runtime

COPY --from=build /app/dist/devboard-frontend/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
