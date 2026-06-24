<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from "vue";

import { useMap } from "../composables/use-map";
import { useVectorLayer } from "../composables/use-vector-layer";
import type { IFeatureCollection } from "../data/geojson.types";

const props = withDefaults(
  defineProps<{
    collection?: IFeatureCollection;
    visible?: boolean;
    opacity?: number;
  }>(),
  { visible: true, opacity: 1 },
);

const host = useTemplateRef<HTMLDivElement>("host");
const { map, mount } = useMap();
const { layer, render } = useVectorLayer();

function draw(collection: IFeatureCollection) {
  if (!map.value) return;

  render(map.value, collection);
  layer.value?.setVisible(props.visible);
  layer.value?.setOpacity(props.opacity);
}

onMounted(() => {
  if (host.value) mount(host.value);
  if (props.collection) draw(props.collection);
});

watch(
  () => props.collection,
  (collection) => {
    if (collection) draw(collection);
  },
);

watch(
  () => props.visible,
  (visible) => layer.value?.setVisible(visible),
);

watch(
  () => props.opacity,
  (opacity) => layer.value?.setOpacity(opacity),
);
</script>

<template>
  <div
    ref="host"
    class="map" />
</template>

<style scoped lang="scss">
.map {
  width: 100%;
  height: 100%;
}
</style>
