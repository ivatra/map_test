<script setup lang="ts">
import { computed, shallowRef } from "vue";

import MapView from "./components/map-view.vue";
import UploadDropzone from "./components/upload-dropzone.vue";
import type { IFeatureCollection } from "./data/geojson.types";

const collection = shallowRef<IFeatureCollection>();
const hasData = computed(() => !!collection.value);

function handleLoaded(loaded: IFeatureCollection) {
  collection.value = loaded;
}
</script>

<template>
  <v-app>
    <v-main class="shell">
      <MapView :collection="collection" />
      <UploadDropzone
        v-if="!hasData"
        @loaded="handleLoaded" />
    </v-main>
  </v-app>
</template>

<style scoped lang="scss">
.shell {
  position: relative;
  height: 100vh;
}
</style>
