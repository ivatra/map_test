<script setup lang="ts">
defineProps<{ name: string; count: number }>();

const visible = defineModel<boolean>("visible", { required: true });
const opacity = defineModel<number>("opacity", { required: true });
</script>

<template>
  <v-card
    class="layer-panel"
    elevation="4">
    <div class="layer-panel__head">
      <v-checkbox-btn
        v-model="visible"
        density="compact"
        hide-details />
      <div class="layer-panel__title">
        <span class="layer-panel__name">{{ name }}</span>
        <span class="layer-panel__count">{{ count }} points</span>
      </div>
    </div>

    <div class="layer-panel__opacity">
      <span class="layer-panel__label">Opacity</span>
      <v-slider
        v-model="opacity"
        :min="0"
        :max="1"
        :step="0.05"
        density="compact"
        hide-details />
    </div>
  </v-card>
</template>

<style scoped lang="scss">
.layer-panel {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 5;
  width: 264px;
  padding: 0.75rem 1rem;

  &__head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  &__title {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__name {
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  &__count {
    font-size: 0.75rem;
    opacity: 0.6;
  }

  &__opacity {
    margin-top: 0.25rem;
  }

  &__label {
    font-size: 0.75rem;
    opacity: 0.6;
  }
}
</style>
