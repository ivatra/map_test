export type TFeatureProperties = Record<string, string | number>;

export interface IPointFeature {
  type: "Feature";
  geometry: { type: "Point"; coordinates: [number, number] };
  properties: TFeatureProperties;
}

export interface IFeatureCollection {
  type: "FeatureCollection";
  features: IPointFeature[];
}
