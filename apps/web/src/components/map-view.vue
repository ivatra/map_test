<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";

import { useMap } from "../composables/use-map";

const host = useTemplateRef<HTMLDivElement>("host");
const { mount } = useMap();

onMounted(() => {
  if (host.value) mount(host.value);
});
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
