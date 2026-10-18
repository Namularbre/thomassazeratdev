FROM denoland/deno:2.9.7 AS builder

WORKDIR /app
COPY package*.json ./
# esbuild's postinstall must stay blocked: on Linux it swaps bin/esbuild for
# the native binary, which deno task then fails to run as JavaScript
RUN deno install
COPY . .
# type-checks and bundles the server with tsc + esbuild
RUN deno task build

FROM denoland/deno:2.9.7 AS runner

WORKDIR /app
ENV NODE_ENV=production
# package-lock.json makes deno install pull devDependencies even with --prod
COPY package.json ./
RUN deno install --prod
COPY --from=builder /app/dist ./dist
COPY views ./views
COPY public ./public

USER deno

EXPOSE 3000

CMD ["deno", "run", "--allow-net", "--allow-env", "--allow-read", "--allow-sys", "dist/main.js"]
