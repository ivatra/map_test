import GeoJSON from "ol/format/GeoJSON.js";
import VectorLayer from "ol/layer/Vector.js";
import type OlMap from "ol/Map.js";
import VectorSource from "ol/source/Vector.js";
import CircleStyle from "ol/style/Circle.js";
import Fill from "ol/style/Fill.js";
import Stroke from "ol/style/Stroke.js";
import Style from "ol/style/Style.js";
import { markRaw, shallowRef } from "vue";

import type { IFeatureCollection } from "../data/geojson.types";
import {
  bucketIndex,
  buildPalette,
  type IColorScale,
} from "../lib/color-scale";

const format = new GeoJSON();
const styleCache = new Map<string, Style>();

const mutedStyle = pointStyle("rgba(150, 150, 150, 0.6)");

export function useVectorLayer() {
  const layer = shallowRef<VectorLayer<VectorSource>>();

  function ensureLayer(map: OlMap) {
    if (layer.value) return layer.value;

    const created = markRaw(new VectorLayer({ source: new VectorSource() }));

    map.addLayer(created);
    layer.value = created;

    return created;
  }

  function render(map: OlMap, collection: IFeatureCollection) {
    const source = ensureLayer(map).getSource();

    if (!source) return;

    const features = format.readFeatures(collection, {
      dataProjection: "EPSG:4326",
      featureProjection: "EPSG:3857",
    });

    source.clear();
    source.addFeatures(features);

    const extent = source.getExtent();

    if (!features.length || !extent) return;

    map.getView().fit(extent, { padding: [48, 48, 48, 48], maxZoom: 12 });
  }

  function applyStyle(scale: IColorScale) {
    const target = layer.value;

    if (!target) return;

    const source = target.getSource();

    if (!source) return;

    const values = source
      .getFeatures()
      .map((feature) => feature.get(scale.property))
      .filter((value): value is number => typeof value === "number");

    if (!values.length) return;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const palette = buildPalette(scale.startColor, scale.endColor, scale.steps);

    target.setStyle((feature) => {
      const value: unknown = feature.get(scale.property);

      if (typeof value !== "number") return mutedStyle;

      return styleFor(palette[bucketIndex(value, min, max, scale.steps)]);
    });
  }

  return { layer, render, applyStyle };
}

function styleFor(color: string): Style {
  const cached = styleCache.get(color);

  if (cached) return cached;

  const style = pointStyle(color);

  styleCache.set(color, style);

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
