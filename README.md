# CSV Map

Drop a CSV with coordinates onto the map, render it as an OpenLayers layer, and
style the points by a numeric column with an interval color scale.

## Stack

- web: Vue 3, Vuetify 3, OpenLayers 10, Vite, TypeScript
- backend: Fastify 5, `@fastify/multipart`, `csv-parse`
- bun workspaces, ESLint + Prettier

## Layout

```
apps/web       map, panels, upload UI
apps/backend   POST /upload: csv -> geojson
samples        example csv
```

## Setup

```
bun install
```

## Run

```
bun run dev:api    # backend on :3000
bun run dev:web    # web on :5173, proxies /upload to the backend
```

Open http://localhost:5173 and drop `samples/cities.csv` onto the map.

## Docker

```
docker compose up --build
```

Web on http://localhost:8081, the backend stays internal and is reached through
the nginx proxy.

## Build

```
bun run build       # bundles the web app (the backend runs straight from source on bun)
cd apps/web && bun run typecheck
```

## CSV format

First row is the header. Latitude column is `lat` or `latitude`, longitude is
`lng`, `lon` or `longitude`. Every other column becomes a feature property;
columns that are numeric in every row can drive the color scale. Rows with an
invalid coordinate are skipped.

## Backend config (env)

```
PORT            default 3000
MAX_FILE_SIZE   bytes, default 10485760 (10 MB)
MAX_ROWS        default 100000
```

## Tests

```
cd apps/backend && bun test
```
