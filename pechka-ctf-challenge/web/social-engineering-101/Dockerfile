# --- build stage ---
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Bakes VITE_RCTF_API_BASE / VITE_RCTF_CHALL_ID from .env (or --build-arg,
# if you wire that up in your rcds/CI pipeline) into the static bundle.
RUN npm run build

# --- serve stage ---
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
