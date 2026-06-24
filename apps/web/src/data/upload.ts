import type { IFeatureCollection } from "./geojson.types";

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
