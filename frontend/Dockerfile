# Build stage
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build --if-present || npm run build:prod || true

# Runtime stage
FROM nginx:alpine AS runtime

# Security headers and SPA routing
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# Copy Angular dist - preserve directory structure based on outputPath in angular.json
COPY --from=build /app/dist/event-app /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK CMD wget --no-verbose --tries=1 --spider http://localhost || exit 1

