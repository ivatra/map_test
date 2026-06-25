<script setup lang="ts">
import type { IScaleBucket } from "../lib/color-scale";

defineProps<{ property: string; buckets: IScaleBucket[] }>();

const numberFormat = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});
</script>

<template>
  <div class="legend">
    <span class="legend__title">{{ property }}</span>
    <div
      v-for="bucket in buckets"
      :key="bucket.from"
      class="legend__row">
      <span
        class="legend__swatch"
        :style="{ backgroundColor: bucket.color }" />
      <span class="legend__range">
        {{ numberFormat.format(bucket.from) }} –
        {{ numberFormat.format(bucket.to) }}
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.legend {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  &__title {
    font-size: 0.75rem;
    opacity: 0.6;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  &__swatch {
    width: 14px;
    height: 14px;
    border-radius: 3px;
    flex: none;
  }

  &__range {
    font-size: 0.75rem;
  }
}
</style>
