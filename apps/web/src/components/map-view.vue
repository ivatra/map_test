<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from "vue";

import FeaturePopup from "./feature-popup.vue";
import { useFeaturePopup } from "../composables/use-feature-popup";
import { useHover } from "../composables/use-hover";
import { useMap } from "../composables/use-map";
import { useVectorLayer } from "../composables/use-vector-layer";
import type { IFeatureCollection } from "../data/geojson.types";
import type { IColorScale } from "../lib/color-scale";

const props = withDefaults(
  defineProps<{
    collection?: IFeatureCollection;
    scale?: IColorScale | null;
    visible?: boolean;
    opacity?: number;
  }>(),
  { visible: true, opacity: 1 },
);

const host = useTemplateRef<HTMLDivElement>("host");
const popup = useTemplateRef<HTMLDivElement>("popup");
const { map, mount } = useMap();
const { layer, render, applyStyle } = useVectorLayer();
const { selected, attach, close } = useFeaturePopup();
const { attach: attachHover } = useHover();

function paint() {
  if (props.scale) applyStyle(props.scale);
}

function draw(collection: IFeatureCollection) {
  if (!map.value) return;

  render(map.value, collection);
  layer.value?.setVisible(props.visible);
  layer.value?.setOpacity(props.opacity);
  paint();
}

onMounted(() => {
  if (host.value) mount(host.value);
  if (map.value && popup.value) attach(map.value, popup.value);
  if (map.value) attachHover(map.value);
  if (props.collection) draw(props.collection);
});

watch(
  () => props.collection,
  (collection) => {
    if (collection) draw(collection);
  },
);

watch([() => props.visible, () => props.opacity], ([visible, opacity]) => {
  layer.value?.setVisible(visible);
  layer.value?.setOpacity(opacity);
});

watch(() => props.scale, paint, { deep: true });
</script>

<template>
  <div
    ref="host"
    class="map" />

  <div ref="popup">
    <FeaturePopup
      :properties="selected"
      @close="close" />
  </div>
</template>

<style scoped lang="scss">
.map {
  width: 100%;
  height: 100%;
}
</style>
