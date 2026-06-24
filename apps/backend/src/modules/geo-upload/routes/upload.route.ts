import type { FastifyInstance } from "fastify";

import { config } from "../../../shared/config";
import { HttpError } from "../../../shared/errors";
import { parseCsv } from "../services/csv-parser";
import { rowsToGeoJson } from "../services/geojson-transform";

export function registerUploadRoute(app: FastifyInstance) {
  app.post("/upload", async (request) => {
    const file = await request.file();

    if (!file) throw new HttpError(400, "No file uploaded");

    const buffer = await file.toBuffer();
    const rows = parseCsv(buffer, config.maxRows);

    return rowsToGeoJson(rows, config.maxRows);
  });
}
