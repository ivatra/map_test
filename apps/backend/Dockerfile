FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock ./
COPY apps/backend/package.json apps/backend/package.json
COPY apps/web/package.json apps/web/package.json
RUN bun install --frozen-lockfile

COPY apps/backend apps/backend

WORKDIR /app/apps/backend
EXPOSE 3000
CMD ["bun", "src/server.ts"]
