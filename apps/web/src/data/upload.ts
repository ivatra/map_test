import type { IFeatureCollection } from "./geojson.types";

export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024;

export function validateCsvFile(file: File): string | null {
  if (!/\.csv$/i.test(file.name)) return "Only .csv files are supported";
  if (file.size > MAX_UPLOAD_SIZE) return "File is larger than 10 MB";

  return null;
}

export async function uploadCsv(file: File): Promise<IFeatureCollection> {
  const form = new FormData();

  form.append("file", file);

  const response = await fetch("/upload", { method: "POST", body: form });

  if (!response.ok) throw new Error(await readError(response));

  return response.json();
}

async function readError(response: Response): Promise<string> {
  const body = await response.json().catch(() => null);

  return body?.error ?? `Upload failed (${response.status})`;
}
