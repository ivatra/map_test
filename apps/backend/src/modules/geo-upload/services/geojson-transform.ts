import { HttpError } from "../../../shared/errors";
import type {
  IFeatureCollection,
  IPointFeature,
  TFeatureProperties,
} from "../geo-upload.types";

const LAT_KEYS = ["lat", "latitude"];
const LNG_KEYS = ["lng", "lon", "longitude"];

export function rowsToGeoJson(rows: string[][], maxRows: number): IFeatureCollection {
  if (rows.length === 0) throw new HttpError(400, "CSV is empty");

  const [header, ...body] = rows;

  if (body.length > maxRows) {
    throw new HttpError(413, `Too many rows, limit is ${maxRows}`);
  }

  const latIndex = header.findIndex((key) => LAT_KEYS.includes(key.toLowerCase()));
  const lngIndex = header.findIndex((key) => LNG_KEYS.includes(key.toLowerCase()));

  if (latIndex < 0 || lngIndex < 0) {
    throw new HttpError(400, "CSV must contain lat and lng columns");
  }

  const features: IPointFeature[] = [];

  for (const cells of body) {
    const lat = toCoord(cells[latIndex]);
    const lng = toCoord(cells[lngIndex]);

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    features.push({
      type: "Feature",
      geometry: { type: "Point", coordinates: [lng, lat] },
      properties: toProperties(header, cells),
    });
  }

  return { type: "FeatureCollection", features };
}

function toCoord(cell: string | undefined): number {
  const raw = (cell ?? "").trim();

  return raw === "" ? NaN : Number(raw);
}

function toProperties(header: string[], cells: string[]): TFeatureProperties {
  const properties: TFeatureProperties = {};

  header.forEach((key, index) => {
    const raw = (cells[index] ?? "").trim();
    const num = Number(raw);

    properties[key] = raw !== "" && Number.isFinite(num) ? num : raw;
  });

  return properties;
}
