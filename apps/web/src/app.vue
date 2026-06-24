<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";

import LayerPanel from "./components/layer-panel.vue";
import MapView from "./components/map-view.vue";
import UploadDropzone from "./components/upload-dropzone.vue";
import type { IFeatureCollection } from "./data/geojson.types";

const collection = shallowRef<IFeatureCollection>();
const layerName = ref("");
const isLayerVisible = ref(true);
const layerOpacity = ref(1);

const hasData = computed(() => !!collection.value);
const pointCount = computed(() => collection.value?.features.length ?? 0);

function handleLoaded(loaded: IFeatureCollection, name: string) {
  collection.value = loaded;
  layerName.value = name;
  isLayerVisible.value = true;
  layerOpacity.value = 1;
}
</script>

<template>
  <v-app>
    <v-main class="shell">
      <MapView
        :collection="collection"
        :visible="isLayerVisible"
        :opacity="layerOpacity" />

      <LayerPanel
        v-if="hasData"
        v-model:visible="isLayerVisible"
        v-model:opacity="layerOpacity"
        :name="layerName"
        :count="pointCount" />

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
