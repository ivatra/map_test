import type {
  IFeatureCollection,
  IPointFeature,
  TFeatureProperties,
} from "./geojson.types";

const LAT_KEYS = ["lat", "latitude"];
const LNG_KEYS = ["lng", "lon", "longitude"];

export async function uploadCsv(file: File): Promise<IFeatureCollection> {
  const text = await file.text();

  return parseCsvToGeoJson(text);
}

function parseCsvToGeoJson(text: string): IFeatureCollection {
  const rows = text.trim().split(/\r?\n/);
  const header = rows[0].split(",").map((cell) => cell.trim());
  const latIndex = header.findIndex((key) =>
    LAT_KEYS.includes(key.toLowerCase()),
  );
  const lngIndex = header.findIndex((key) =>
    LNG_KEYS.includes(key.toLowerCase()),
  );

  if (latIndex < 0 || lngIndex < 0)
    throw new Error("CSV must contain lat and lng columns");

  const features: IPointFeature[] = [];

  for (let i = 1; i < rows.length; i++) {
    const cells = rows[i].split(",");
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
  const props: TFeatureProperties = {};

  header.forEach((key, index) => {
    const raw = (cells[index] ?? "").trim();
    const num = Number(raw);

    props[key] = raw !== "" && Number.isFinite(num) ? num : raw;
  });

  return props;
}
