<template>
  <div id="app">
    <Header />
    <main class="main-content">
      <div class="container">
        <OmphalosSystem />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
import OmphalosSystem from './components/OmphalosSystem.vue'
</script>

<style scoped>
.main-content {
  padding: 20px 0;
  min-height: calc(100vh - 80px);
}
</style>
