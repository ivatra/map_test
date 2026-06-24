import type { FastifyInstance } from "fastify";

import { registerUploadRoute } from "./routes/upload.route";

export async function geoUploadModule(app: FastifyInstance) {
  registerUploadRoute(app);
}
