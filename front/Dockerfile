# syntax=docker/dockerfile:1

# =============================================================================
# Build
# =============================================================================
FROM node:22-alpine AS build

WORKDIR /app

# Instala dependÃªncias de forma reproduzÃ­vel antes de copiar o cÃ³digo.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# As variÃ¡veis do Supabase precisam existir em tempo de build porque o Vite
# substitui `import.meta.env.*` durante o bundle.
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_GA_MEASUREMENT_ID
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY
ENV VITE_GA_MEASUREMENT_ID=$VITE_GA_MEASUREMENT_ID

RUN npm run build

# =============================================================================
# Runtime (Nginx)
# =============================================================================
FROM nginx:alpine AS runtime

RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]

