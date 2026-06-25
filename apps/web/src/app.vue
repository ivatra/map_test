<script setup lang="ts">
import { computed, ref, shallowRef, watch } from "vue";

import AnalyticsPanel from "./components/analytics-panel.vue";
import LayerPanel from "./components/layer-panel.vue";
import MapView from "./components/map-view.vue";
import UploadDropzone from "./components/upload-dropzone.vue";
import { useFileDrop } from "./composables/use-file-drop";
import { useUpload } from "./composables/use-upload";
import type { IFeatureCollection } from "./data/geojson.types";
import { numericExtent, numericProperties } from "./data/properties";
import { buildBuckets, type IColorScale } from "./lib/color-scale";

const DEFAULT_START = "#ffe082";
const DEFAULT_END = "#bf360c";

const collection = shallowRef<IFeatureCollection>();
const scale = ref<IColorScale | null>(null);
const layerName = ref("");
const isLayerVisible = ref(true);
const layerOpacity = ref(1);
const showError = ref(false);

const { isLoading, error, upload } = useUpload();
const { isDragging, handleDragOver, handleDragLeave, handleDrop } =
  useFileDrop(load);

const hasData = computed(() => !!collection.value);
const pointCount = computed(() => collection.value?.features.length ?? 0);
const numericProps = computed(() =>
  collection.value ? numericProperties(collection.value) : [],
);
const buckets = computed(() => {
  if (!collection.value || !scale.value) return [];

  const extent = numericExtent(collection.value, scale.value.property);

  return extent ? buildBuckets(scale.value, extent.min, extent.max) : [];
});

watch(error, (message) => {
  if (message) showError.value = true;
});

async function load(file: File) {
  const loaded = await upload(file);

  if (!loaded) return;

  collection.value = loaded;
  layerName.value = file.name;
  isLayerVisible.value = true;
  layerOpacity.value = 1;

  const numeric = numericProperties(loaded);

  scale.value = numeric.length
    ? {
        property: numeric[0],
        steps: 5,
        startColor: DEFAULT_START,
        endColor: DEFAULT_END,
      }
    : null;
}
</script>

<template>
  <v-app>
    <v-main
      class="shell"
      @dragover.prevent="handleDragOver"
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop">
      <MapView
        :collection="collection"
        :scale="scale"
        :visible="isLayerVisible"
        :opacity="layerOpacity" />

      <LayerPanel
        v-if="hasData"
        v-model:visible="isLayerVisible"
        v-model:opacity="layerOpacity"
        :name="layerName"
        :count="pointCount" />

      <AnalyticsPanel
        v-if="hasData"
        v-model:scale="scale"
        :properties="numericProps"
        :buckets="buckets" />

      <UploadDropzone
        :has-data="hasData"
        :is-dragging="isDragging"
        :is-loading="isLoading" />

      <v-snackbar
        v-model="showError"
        color="error"
        :timeout="4000">
        {{ error }}
      </v-snackbar>
    </v-main>
  </v-app>
</template>

<style scoped lang="scss">
.shell {
  position: relative;
  height: 100vh;
}
</style>
