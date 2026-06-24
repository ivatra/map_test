<script setup lang="ts">
import { ref } from "vue";

import { useUpload } from "../composables/use-upload";
import type { IFeatureCollection } from "../data/geojson.types";

const emit = defineEmits<{ loaded: [collection: IFeatureCollection, name: string] }>();

const { isLoading, error, upload } = useUpload();
const isDragging = ref(false);

async function handleDrop(event: DragEvent) {
  isDragging.value = false;

  const file = event.dataTransfer?.files[0];

  if (!file) return;

  const collection = await upload(file);

  if (collection) emit("loaded", collection, file.name);
}
</script>

<template>
  <div
    class="dropzone"
    :class="{ 'dropzone--active': isDragging }"
    @dragover.prevent="isDragging = true"
    @dragleave.prevent="isDragging = false"
    @drop.prevent="handleDrop">
    <v-card
      class="dropzone__card"
      elevation="6">
      <v-progress-circular
        v-if="isLoading"
        indeterminate
        color="primary"
        size="40" />
      <template v-else>
        <v-icon
          size="48"
          color="primary"
          >mdi-cloud-upload-outline</v-icon
        >
        <div class="dropzone__title">Drop a CSV file to map it</div>
        <div
          v-if="error"
          class="dropzone__error">
          {{ error }}
        </div>
      </template>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
.dropzone {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.25);
  transition: background 0.15s ease;

  &--active {
    background: rgba(25, 118, 210, 0.35);
  }

  &__card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 2.5rem 3.5rem;
  }

  &__title {
    font-size: 1.05rem;
  }

  &__error {
    color: rgb(var(--v-theme-error));
    font-size: 0.85rem;
  }
}
</style>
