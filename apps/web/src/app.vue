<script setup lang="ts">
import MapView from './components/map-view.vue'
</script>

<template>
  <v-app>
    <v-main class="shell">
      <MapView />
    </v-main>
  </v-app>
</template>

<style scoped lang="scss">
.shell {
  height: 100vh;
}
</style>
