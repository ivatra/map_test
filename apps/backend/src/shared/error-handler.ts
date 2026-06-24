import type {
  FastifyError,
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
} from "fastify";

import { HttpError } from "./errors";

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler(
    (error: FastifyError, _request: FastifyRequest, reply: FastifyReply) => {
      if (error instanceof HttpError) {
        return reply.status(error.status).send({ error: error.message });
      }

      const status = error.statusCode ?? 500;

      if (status >= 500) app.log.error(error);

      return reply
        .status(status)
        .send({ error: status >= 500 ? "Internal error" : error.message });
    },
  );
}
