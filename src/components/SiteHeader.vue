<template>
  <header class="site-header glass-panel fade-up">
    <RouterLink to="/" class="brand">
      <span class="brand-mark">OC</span>
      <span>
        <strong>OpenCode Offline Hub</strong>
        <small>Agent / Skill / Plugin / Practice</small>
      </span>
    </RouterLink>

    <nav class="nav-links">
      <RouterLink
        v-for="item in navItems"
        :key="item.key"
        :to="`/${item.key}`"
        class="nav-link"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { categoryOrder, categoryConfig } from '@/config/categories'

const navItems = categoryOrder.map((key) => ({
  key,
  label: categoryConfig[key].label
}))
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 10px;
  z-index: 40;
  width: min(1180px, calc(100% - 2rem));
  margin: 0.75rem auto 0;
  border-radius: 18px;
  padding: 0.65rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.brand-mark {
  display: inline-grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(145deg, #1d6fff, #3cb8ff);
  box-shadow: 0 8px 22px rgba(35, 111, 255, 0.35);
}

.brand strong {
  display: block;
  letter-spacing: 0.02em;
}

.brand small {
  color: var(--text-2);
  font-size: 0.75rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.nav-link {
  padding: 0.45rem 0.7rem;
  border-radius: 11px;
  color: var(--text-2);
  border: 1px solid transparent;
  transition: all 0.25s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--accent);
  border-color: rgba(33, 108, 255, 0.28);
  background: rgba(231, 241, 255, 0.7);
}

@media (max-width: 900px) {
  .site-header {
    width: min(1180px, calc(100% - 1rem));
    margin-top: 0.4rem;
    flex-direction: column;
    align-items: stretch;
  }

  .nav-links {
    justify-content: space-between;
  }
}
</style>
