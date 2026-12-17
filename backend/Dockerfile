# etapa 1: instalar dependências e compilar o TypeScript
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# etapa 2: rodar (só as dependências de produção + o código compilado)
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY banco ./banco
EXPOSE 8080
CMD ["node", "dist/main.js"]
