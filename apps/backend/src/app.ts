import multipart from "@fastify/multipart";
import Fastify from "fastify";

import { geoUploadModule } from "./modules/geo-upload/geo-upload.module";
import { config } from "./shared/config";
import { registerErrorHandler } from "./shared/error-handler";

export async function buildApp() {
  const app = Fastify({ logger: true, bodyLimit: config.maxFileSize });

  await app.register(multipart, {
    limits: { fileSize: config.maxFileSize },
    throwFileSizeLimit: true,
  });

  registerErrorHandler(app);

  await app.register(geoUploadModule);

  app.get("/health", async () => ({ status: "ok" }));

  return app;
}
