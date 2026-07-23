FROM node:24-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# type-checks (tsc) then builds with vite
RUN npm run build

FROM node:24-alpine AS runner

WORKDIR /app
RUN npm i -g serve
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist"]
