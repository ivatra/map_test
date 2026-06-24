import { pointerMove } from "ol/events/condition.js";
import type { EventsKey } from "ol/events.js";
import Select from "ol/interaction/Select.js";
import type OlMap from "ol/Map.js";
import { unByKey } from "ol/Observable.js";
import CircleStyle from "ol/style/Circle.js";
import Fill from "ol/style/Fill.js";
import Stroke from "ol/style/Stroke.js";
import Style from "ol/style/Style.js";
import { onUnmounted } from "vue";

const highlightStyle = new Style({
  image: new CircleStyle({
    radius: 8,
    fill: new Fill({ color: "rgba(255, 255, 255, 0.4)" }),
    stroke: new Stroke({ color: "#1976d2", width: 2 }),
  }),
});

export function useHover() {
  let target: OlMap | undefined;
  let select: Select | undefined;
  let moveKey: EventsKey | undefined;

  function attach(map: OlMap) {
    target = map;
    select = new Select({ condition: pointerMove, style: highlightStyle });
    map.addInteraction(select);

    moveKey = map.on("pointermove", (event) => {
      if (event.dragging) return;

      map.getViewport().style.cursor = map.hasFeatureAtPixel(event.pixel)
        ? "pointer"
        : "";
    });
  }

  onUnmounted(() => {
    if (moveKey) unByKey(moveKey);
    if (target && select) target.removeInteraction(select);
  });

  return { attach };
}
