import { parse } from "csv-parse/sync";

import { HttpError } from "../../../shared/errors";

export function parseCsv(buffer: Buffer, maxRows: number): string[][] {
  try {
    return parse(buffer, {
      skip_empty_lines: true,
      trim: true,
      to: maxRows + 2,
    });
  } catch {
    throw new HttpError(400, "Malformed CSV");
  }
}
