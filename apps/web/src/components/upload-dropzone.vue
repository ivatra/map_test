<script setup lang="ts">
defineProps<{
  hasData: boolean;
  isDragging: boolean;
  isLoading: boolean;
}>();
</script>

<template>
  <div
    v-if="!hasData || isDragging || isLoading"
    class="dropzone"
    :class="{ 'dropzone--active': isDragging }">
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
        <div class="dropzone__title">
          {{
            hasData
              ? "Drop a CSV to replace the layer"
              : "Drop a CSV file to map it"
          }}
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
}
</style>
