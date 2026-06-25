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
      const hit = map.forEachFeatureAtPixel(event.pixel, (found) => found);

      if (!hit) return close();

      const members = hit.get("features");

      if (Array.isArray(members) && members.length > 1) {
        const view = map.getView();

        view.animate({
          center: event.coordinate,
          zoom: (view.getZoom() ?? 2) + 2,
          duration: 250,
        });

        return close();
      }

      const point = Array.isArray(members) ? members[0] : hit;
      const props: TFeatureProperties = {};

      for (const [key, value] of Object.entries(point.getProperties())) {
        if (key === "geometry") continue;

        props[key] = typeof value === "number" ? value : String(value);
      }

      selected.value = props;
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
