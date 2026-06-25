import type { IFeatureCollection } from "./geojson.types";

export function numericProperties(collection: IFeatureCollection): string[] {
  const numeric = new Set<string>();
  const rejected = new Set<string>();

  for (const feature of collection.features) {
    for (const [key, value] of Object.entries(feature.properties)) {
      if (value === "") continue;

      if (typeof value === "number") numeric.add(key);
      else rejected.add(key);
    }
  }

  return [...numeric].filter((key) => !rejected.has(key));
}

export function numericExtent(
  collection: IFeatureCollection,
  property: string,
): { min: number; max: number } | null {
  let min = Infinity;
  let max = -Infinity;

  for (const feature of collection.features) {
    const value = feature.properties[property];

    if (typeof value !== "number") continue;

    if (value < min) min = value;
    if (value > max) max = value;
  }

  return min <= max ? { min, max } : null;
}
