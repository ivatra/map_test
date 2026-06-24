<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from "vue";

import { useMap } from "../composables/use-map";
import { useVectorLayer } from "../composables/use-vector-layer";
import type { IFeatureCollection } from "../data/geojson.types";

const props = defineProps<{ collection?: IFeatureCollection }>();

const host = useTemplateRef<HTMLDivElement>("host");
const { map, mount } = useMap();
const { render } = useVectorLayer();

onMounted(() => {
  if (host.value) mount(host.value);
  if (map.value && props.collection) render(map.value, props.collection);
});

watch(
  () => props.collection,
  (collection) => {
    if (map.value && collection) render(map.value, collection);
  },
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
