import TileLayer from "ol/layer/Tile.js";
import Map from "ol/Map.js";
import { fromLonLat } from "ol/proj.js";
import OSM from "ol/source/OSM.js";
import View from "ol/View.js";
import { markRaw, onUnmounted, shallowRef } from "vue";

export function useMap() {
  const map = shallowRef<Map>();

  function mount(target: HTMLElement) {
    map.value = markRaw(
      new Map({
        target,
        layers: [new TileLayer({ source: new OSM() })],
        view: new View({ center: fromLonLat([0, 20]), zoom: 2 }),
      }),
    );
  }

  onUnmounted(() => {
    map.value?.setTarget(undefined);
  });

  return { map, mount };
}
