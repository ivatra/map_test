import GeoJSON from "ol/format/GeoJSON.js";
import VectorLayer from "ol/layer/Vector.js";
import type Map from "ol/Map.js";
import VectorSource from "ol/source/Vector.js";
import { markRaw, shallowRef } from "vue";

import type { IFeatureCollection } from "../data/geojson.types";

const format = new GeoJSON();

export function useVectorLayer() {
  const layer = shallowRef<VectorLayer<VectorSource>>();

  function ensureLayer(map: Map) {
    if (layer.value) return layer.value;

    const created = markRaw(new VectorLayer({ source: new VectorSource() }));

    map.addLayer(created);
    layer.value = created;

    return created;
  }

  function render(map: Map, collection: IFeatureCollection) {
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

  return { layer, render };
}
