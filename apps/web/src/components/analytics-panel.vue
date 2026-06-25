<script setup lang="ts">
import ColorLegend from "./color-legend.vue";
import type { IColorScale, IScaleBucket } from "../lib/color-scale";

const props = defineProps<{
  scale: IColorScale | null;
  properties: string[];
  buckets: IScaleBucket[];
}>();
const emit = defineEmits<{ "update:scale": [scale: IColorScale] }>();

function patch(part: Partial<IColorScale>) {
  if (props.scale) emit("update:scale", { ...props.scale, ...part });
}

function handleColor(key: "startColor" | "endColor", event: Event) {
  const input = event.target;

  if (input instanceof HTMLInputElement) patch({ [key]: input.value });
}
</script>

<template>
  <v-card
    v-if="scale"
    class="analytics-panel"
    elevation="4">
    <v-select
      :model-value="scale.property"
      :items="properties"
      label="Color by"
      density="compact"
      hide-details
      @update:model-value="patch({ property: $event })" />

    <div class="analytics-panel__row">
      <span class="analytics-panel__label">Intervals: {{ scale.steps }}</span>
      <v-slider
        :model-value="scale.steps"
        :min="3"
        :max="10"
        :step="1"
        density="compact"
        hide-details
        @update:model-value="patch({ steps: $event })" />
    </div>

    <div class="analytics-panel__colors">
      <label class="analytics-panel__color">
        <span class="analytics-panel__label">From</span>
        <input
          type="color"
          :value="scale.startColor"
          @input="handleColor('startColor', $event)" />
      </label>
      <label class="analytics-panel__color">
        <span class="analytics-panel__label">To</span>
        <input
          type="color"
          :value="scale.endColor"
          @input="handleColor('endColor', $event)" />
      </label>
    </div>

    <ColorLegend
      v-if="buckets.length"
      :property="scale.property"
      :buckets="buckets" />
  </v-card>
</template>

<style scoped lang="scss">
.analytics-panel {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  z-index: 5;
  width: 264px;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  &__row {
    display: flex;
    flex-direction: column;
  }

  &__label {
    font-size: 0.75rem;
    opacity: 0.6;
  }

  &__colors {
    display: flex;
    gap: 1rem;
  }

  &__color {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    input {
      width: 48px;
      height: 32px;
      border: none;
      background: none;
      cursor: pointer;
    }
  }
}
</style>
