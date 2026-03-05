<template>
  <div class="app-shell">
    <div class="ambient ambient-left"></div>
    <div class="ambient ambient-right"></div>

    <SiteHeader />

    <main class="main-container">
      <RouterView />
    </main>

    <footer class="site-footer glass-panel">
      <p>OpenCode Offline Hub · Vue + Git · Last Sync: {{ today }}</p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'

const today = computed(() => new Date().toISOString().slice(0, 10))
</script>
