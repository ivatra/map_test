import { buildApp } from "./app";
import { config } from "./shared/config";

const app = await buildApp();

app.listen({ port: config.port }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
