<script setup lang="ts">
import { computed } from "vue";

import type { TFeatureProperties } from "../data/geojson.types";

const props = defineProps<{ properties: TFeatureProperties | null }>();
const emit = defineEmits<{ close: [] }>();

const rows = computed(() =>
  props.properties ? Object.entries(props.properties) : [],
);
</script>

<template>
  <v-card
    v-if="properties"
    class="feature-popup"
    elevation="6">
    <div class="feature-popup__head">
      <span class="feature-popup__title">Properties</span>
      <v-btn
        icon="mdi-close"
        size="x-small"
        variant="text"
        @click="emit('close')" />
    </div>

    <div class="feature-popup__rows">
      <div
        v-for="[key, value] in rows"
        :key="key"
        class="feature-popup__row">
        <span class="feature-popup__key">{{ key }}</span>
        <span class="feature-popup__value">{{ value }}</span>
      </div>
    </div>
  </v-card>
</template>

<style scoped lang="scss">
.feature-popup {
  width: 220px;
  padding: 0.5rem 0.75rem;

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.25rem;
  }

  &__title {
    font-weight: 600;
    font-size: 0.85rem;
  }

  &__rows {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    font-size: 0.8rem;
  }

  &__key {
    opacity: 0.6;
  }

  &__value {
    font-weight: 500;
    text-align: right;
  }
}
</style>
