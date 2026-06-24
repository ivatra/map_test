export const config = {
  host: process.env.HOST ?? "0.0.0.0",
  port: Number(process.env.PORT ?? 3000),
  maxFileSize: Number(process.env.MAX_FILE_SIZE ?? 10 * 1024 * 1024),
  maxRows: Number(process.env.MAX_ROWS ?? 100_000),
};
