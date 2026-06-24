import type { EventsKey } from "ol/events.js";
import type OlMap from "ol/Map.js";
import { unByKey } from "ol/Observable.js";
import Overlay from "ol/Overlay.js";
import { markRaw, onUnmounted, shallowRef } from "vue";

import type { TFeatureProperties } from "../data/geojson.types";

export function useFeaturePopup() {
  const selected = shallowRef<TFeatureProperties | null>(null);
  const overlay = shallowRef<Overlay>();

  let target: OlMap | undefined;
  let clickKey: EventsKey | undefined;

  function attach(map: OlMap, element: HTMLElement) {
    target = map;
    overlay.value = markRaw(
      new Overlay({
        element,
        positioning: "bottom-center",
        offset: [0, -12],
        autoPan: { animation: { duration: 200 } },
      }),
    );

    map.addOverlay(overlay.value);

    clickKey = map.on("singleclick", (event) => {
      const feature = map.forEachFeatureAtPixel(event.pixel, (found) => found);

      if (!feature) return close();

      const entries = Object.entries(feature.getProperties()).filter(
        ([key]) => key !== "geometry",
      );

      selected.value = Object.fromEntries(entries);
      overlay.value?.setPosition(event.coordinate);
    });
  }

  function close() {
    selected.value = null;
    overlay.value?.setPosition(undefined);
  }

  onUnmounted(() => {
    if (clickKey) unByKey(clickKey);
    if (target && overlay.value) target.removeOverlay(overlay.value);
  });

  return { selected, attach, close };
}
