import type Feature from "ol/Feature.js";
import GeoJSON from "ol/format/GeoJSON.js";
import VectorLayer from "ol/layer/Vector.js";
import type OlMap from "ol/Map.js";
import Cluster from "ol/source/Cluster.js";
import VectorSource from "ol/source/Vector.js";
import CircleStyle from "ol/style/Circle.js";
import Fill from "ol/style/Fill.js";
import Stroke from "ol/style/Stroke.js";
import Style from "ol/style/Style.js";
import Text from "ol/style/Text.js";
import { markRaw, shallowRef } from "vue";

import type { IFeatureCollection } from "../data/geojson.types";
import { bucketIndex, buildPalette, type IColorScale } from "../lib/color-scale";

const CLUSTER_DISTANCE = 44;

const format = new GeoJSON();
const styleCache = new Map<string, Style>();
const clusterCache = new Map<number, Style>();
const mutedStyle = pointStyle("rgba(150, 150, 150, 0.6)");

export function useVectorLayer() {
  const layer = shallowRef<VectorLayer<Cluster>>();
  const source = shallowRef<VectorSource>();

  function ensureLayer(map: OlMap) {
    if (layer.value) return layer.value;

    const raw = new VectorSource();
    const created = markRaw(
      new VectorLayer({
        source: new Cluster({ distance: CLUSTER_DISTANCE, source: raw }),
      }),
    );

    map.addLayer(created);
    layer.value = created;
    source.value = markRaw(raw);

    return created;
  }

  function render(map: OlMap, collection: IFeatureCollection) {
    ensureLayer(map);

    const raw = source.value;

    if (!raw) return;

    const features = format.readFeatures(collection, {
      dataProjection: "EPSG:4326",
      featureProjection: "EPSG:3857",
    });

    raw.clear();
    raw.addFeatures(features);

    const extent = raw.getExtent();

    if (!features.length || !extent) return;

    map.getView().fit(extent, { padding: [48, 48, 48, 48], maxZoom: 12 });
  }

  function applyStyle(scale: IColorScale) {
    const target = layer.value;
    const raw = source.value;

    if (!target || !raw) return;

    const values = raw
      .getFeatures()
      .map((feature) => feature.get(scale.property))
      .filter((value): value is number => typeof value === "number");

    if (!values.length) return;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const palette = buildPalette(scale.startColor, scale.endColor, scale.steps);

    target.setStyle((cluster) => {
      const members: Feature[] = cluster.get("features");

      if (members.length > 1) return clusterStyle(members.length);

      const value: unknown = members[0].get(scale.property);

      if (typeof value !== "number") return mutedStyle;

      return styleFor(palette[bucketIndex(value, min, max, scale.steps)]);
    });
  }

  return { layer, source, render, applyStyle };
}

function styleFor(color: string): Style {
  const cached = styleCache.get(color);

  if (cached) return cached;

  const style = pointStyle(color);

  styleCache.set(color, style);

  return style;
}

function clusterStyle(size: number): Style {
  const cached = clusterCache.get(size);

  if (cached) return cached;

  const style = new Style({
    image: new CircleStyle({
      radius: 12 + Math.min(size, 50) / 5,
      fill: new Fill({ color: "rgba(25, 118, 210, 0.85)" }),
      stroke: new Stroke({ color: "rgba(255, 255, 255, 0.9)", width: 2 }),
    }),
    text: new Text({
      text: String(size),
      font: "12px sans-serif",
      fill: new Fill({ color: "#fff" }),
    }),
  });

  clusterCache.set(size, style);

  return style;
}

function pointStyle(color: string): Style {
  return new Style({
    image: new CircleStyle({
      radius: 6,
      fill: new Fill({ color }),
      stroke: new Stroke({ color: "rgba(255, 255, 255, 0.7)", width: 1 }),
    }),
  });
}
